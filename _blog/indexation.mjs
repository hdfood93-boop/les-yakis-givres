// Après publication : prévient les moteurs et vérifie l'état d'indexation (lancé par GitHub Actions).
//
//   node _blog/indexation.mjs nouveaux <url> <url> ...   attend la mise en ligne, IndexNow, soumission du sitemap, inspection
//   node _blog/indexation.mjs suivi                     inspection de tous les articles des 30 derniers jours
//
// Variables d'environnement :
//   GSC_SA_JSON  clé JSON du compte de service Google (secret GitHub). Sans elle, la partie Google est sautée.
//   GSC_SITE     propriété Search Console (par défaut « sc-domain:lesyakisgivres.fr »)
//   RAPPORT      fichier où écrire le rapport Markdown (par défaut rapport-indexation.md)
//
// Google ne propose aucune API pour « demander l'indexation » d'un article de blog : on soumet le sitemap
// (API Search Console) et on consulte l'état des pages (API URL Inspection). Voir le compte rendu du 2026-12-15.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = 'https://www.lesyakisgivres.fr';
const HOST = 'www.lesyakisgivres.fr';
const SITEMAP = `${BASE}/sitemap.xml`;
const GSC_SITE = process.env.GSC_SITE || 'sc-domain:lesyakisgivres.fr';
const RAPPORT = process.env.RAPPORT || 'rapport-indexation.md';
const INDEXNOW_KEY = fs.readFileSync(path.join(HERE, 'indexnow-cle.txt'), 'utf8').trim();
const lignes = [];
const log = s => { console.log(s); lignes.push(s); };
const pause = ms => new Promise(r => setTimeout(r, ms));

async function attendreEnLigne(url, minutes = 15) {
  const fin = Date.now() + minutes * 60000;
  while (Date.now() < fin) {
    try { const r = await fetch(url, { method: 'GET', redirect: 'manual', cache: 'no-store' }); if (r.status === 200) return true; } catch {}
    await pause(20000);
  }
  return false;
}

async function indexNow(urls) {
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${BASE}/${INDEXNOW_KEY}.txt`, urlList: urls }),
  });
  log(`- IndexNow (Bing, Yandex…) : réponse ${r.status} ${r.status === 200 || r.status === 202 ? '(accepté)' : '(à vérifier)'}`);
}

async function jetonGoogle() {
  const sa = JSON.parse(process.env.GSC_SA_JSON);
  const now = Math.floor(Date.now() / 1000);
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const corps = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/webmasters', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`;
  const sig = crypto.createSign('RSA-SHA256').update(corps).sign(sa.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${corps}.${sig}` }),
  });
  const j = await r.json();
  if (!j.access_token) throw new Error(`authentification Google refusée : ${JSON.stringify(j)}`);
  return j.access_token;
}

// Le compte de service, propriétaire validé du domaine (API Site Verification),
// doit ajouter lui-même la propriété à sa liste Search Console. Sans effet si c'est déjà fait.
async function ajouterPropriete(token) {
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) log(`- ⚠️ Ajout de la propriété ${GSC_SITE} dans la Search Console : ÉCHEC ${r.status} ${(await r.text()).slice(0, 300)}`);
}

async function soumettreSitemap(token) {
  const u = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/sitemaps/${encodeURIComponent(SITEMAP)}`;
  const r = await fetch(u, { method: 'PUT', headers: { Authorization: `Bearer ${token}` } });
  log(`- Sitemap soumis à Google Search Console : ${r.ok ? 'OK' : `ÉCHEC ${r.status} ${await r.text()}`}`);
}

async function inspecter(token, urls) {
  log('');
  log('| Page | État Google | Dernier passage de Google |');
  log('|---|---|---|');
  for (const url of urls) {
    const r = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inspectionUrl: url, siteUrl: GSC_SITE, languageCode: 'fr-FR' }),
    });
    const j = await r.json();
    const s = j.inspectionResult?.indexStatusResult;
    const etat = s ? `${s.verdict === 'PASS' ? '✅' : '⏳'} ${s.coverageState || s.verdict}` : `erreur ${r.status}${j.error?.message ? ` (${j.error.message.slice(0, 120)})` : ''}`;
    log(`| ${url.replace(BASE, '')} | ${etat} | ${s?.lastCrawlTime ? s.lastCrawlTime.slice(0, 10) : 'pas encore'} |`);
    await pause(1500);
  }
}

function articlesRecents(jours) {
  const lim = new Date(Date.now() - jours * 86400000).toISOString().slice(0, 10);
  return fs.readdirSync(path.join(HERE, 'articles')).filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(HERE, 'articles', f), 'utf8')))
    .filter(a => a.date >= lim).sort((a, b) => b.date.localeCompare(a.date))
    .map(a => `${BASE}/blog/${a.slug}.html`);
}

const [mode, ...args] = process.argv.slice(2);
let token = null;
if (process.env.GSC_SA_JSON) {
  try { token = await jetonGoogle(); await ajouterPropriete(token); } catch (e) { log(`- ⚠️ ${e.message}`); }
}

if (mode === 'nouveaux') {
  const urls = args.filter(Boolean);
  log(`## Nouveaux articles publiés (${new Date().toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' })})`);
  log('');
  for (const u of urls) log(`- ${(await attendreEnLigne(u)) ? '✅ en ligne' : '❌ pas en ligne après 15 min'} : ${u}`);
  log('');
  log('### Signalement aux moteurs');
  await indexNow([...urls, `${BASE}/blog/`]);
  if (token) { await soumettreSitemap(token); await inspecter(token, urls); }
  else log('- Google Search Console : accès pas encore configuré (secret GSC_SA_JSON absent). Google découvrira les pages par le sitemap déclaré dans robots.txt.');
} else if (mode === 'suivi') {
  const urls = articlesRecents(30);
  log(`## Suivi d'indexation des articles des 30 derniers jours (${urls.length})`);
  if (!urls.length) log('Aucun article récent.');
  else if (token) await inspecter(token, urls);
  else log('- Google Search Console : accès pas encore configuré (secret GSC_SA_JSON absent).');
} else {
  console.error('usage : node _blog/indexation.mjs nouveaux <url>... | suivi');
  process.exit(2);
}
fs.writeFileSync(RAPPORT, lignes.join('\n') + '\n');

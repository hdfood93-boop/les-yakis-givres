// Blog des Yakis Givrés : contrôle des articles et génération des pages.
//
//   node _blog/build.mjs          contrôle TOUS les articles puis génère blog/, la page liste et le sitemap
//   node _blog/build.mjs --check  contrôle seulement (code de sortie 1 si un article est refusé)
//   node _blog/build.mjs --plan   dit combien d'articles écrire aujourd'hui et propose les sujets suivants
//
// Les articles sources sont dans _blog/articles/AAAA-MM-JJ-<slug>.json (voir LISEZ-MOI.md).
// Fonctionne avec Node 18+ (cloud, GitHub Actions) et Deno (deno run -A _blog/build.mjs).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(HERE, '..');
const BASE = 'https://www.lesyakisgivres.fr';
const ART_DIR = path.join(HERE, 'articles');
const OUT_DIR = path.join(SITE, 'blog');
const config = JSON.parse(fs.readFileSync(path.join(HERE, 'config.json'), 'utf8'));
const sujets = JSON.parse(fs.readFileSync(path.join(HERE, 'sujets.json'), 'utf8'));

// ── Référentiels ──────────────────────────────────────────────────────────────
const PRODUITS = {
  '/produits/yakitori-poulet.html': { nom: 'Brochettes Yakitori Poulet', photo: 'Brochettes poulet.jpg' },
  '/produits/yakitori-boulette-poulet.html': { nom: 'Yakitori Boulette Poulet', photo: 'Yakitori BoulettePoulet.jpg' },
  '/produits/yakitori-boeuf-fromage.html': { nom: 'Yakitori Bœuf Fromage', photo: 'Yakitori Boeuf Fromage.jpg' },
  '/produits/yakitoris-boeuf-thai.html': { nom: 'Yakitoris Bœuf Thaï', photo: 'Yakitoris Boeuf Thai.jpg' },
  '/produits/mix-givres.html': { nom: 'Les Mix Givrés', photo: 'Mix Givres.jpg' },
  '/produits/nems-poulet.html': { nom: 'Nems Poulet', photo: 'Nems Poulet.jpg', nouveau: true },
};
const IMAGES = Object.values(PRODUITS).map(p => p.photo);
const LIENS_LIBRES = ['/', '/#points-de-vente', '/#produits', '/#concept', '/#pros', '/blog/'];
const BALISES = new Set(['h2', 'h3', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'blockquote', 'br']);

const sansAccents = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Chaque règle : [motif sur le texte sans accents et en minuscules, raison]
const INTERDITS = [
  [/\b(carrefour|auchan|leclerc|intermarche|systeme u|super u|hyper u|u express|lidl|aldi|casino|geant casino|monoprix|franprix|cora|metro|promocash|transgourmet|pro a pro|h ?market|khadispal|isla food|maxi market|hal discount|leader price|picard|grand frais|dps)\b/, "nom d'enseigne ou de magasin"],
  [/\bsatay\b/, 'Poulet Satay (produit arrêté)'],
  [/\bcrevettes?\b/, 'nems crevettes (réservés au B2B)'],
  [/\bgyozas?\b/, 'gyozas (réservés au B2B)'],
  [/\bsam(o|ou)u?ssas?\b|\bsamosas?\b/, 'samoussas (réservés au B2B)'],
  [/170 points? de vente en france|170 magasins en france/, '« 170 points de vente en France » : écrire « 170 points de vente » (3 sont hors de France)'],
  [/\+ ?de 170|170 ?\+|plus de 170/, 'écrire exactement « 170 points de vente »'],
  [/100 ?% ?halal/, '« 100 % halal » : écrire « Certifiés halal Achahada »'],
  [/intelligence artificielle|chatgpt|\bgpt\b|genere par|redige par une/, "mention de l'IA ou d'un outil de rédaction"],
  [/\b(le|la|les) meilleur(e)?s?\b|\bn ?° ?1\b|numero 1|numero un|\bleader\b|\binegal/, 'superlatif non prouvé'],
  [/\d+ ?(°|degres?\b|deg\b)/, 'température : renvoyer à la fiche produit'],
  [/\d+ ?(min\b|mn\b|minutes?|secondes?|sec\b|heures?\b|h\b)/, 'durée (cuisson ou préparation) : renvoyer à la fiche produit'],
  [/\d+ ?%/, 'pourcentage ou statistique non sourcé'],
  [/\d+ ?(€|euros?\b)|€ ?\d/, 'prix'],
  [/\b\d+ ?(millions?|milliards?)\b/, 'statistique non sourcée'],
  [/\b(19|20)\d\d\b/, 'année ou date chiffrée non fournie'],
  [/(minceur|maigrir|regime|bon pour la sante|sain\b|saine\b|riche en proteines|faible en calories|calories|proteine|vitamine|nutri-?score)/, 'allégation santé ou nutrition'],
  [/avis client|nos clients disent|temoignage/, 'avis ou témoignage client (interdit sans source)'],
  [/alcool|\bmirin\b|\bsake\b|\bvins?\b|\bbieres?\b|spiritueux|liqueur/, "alcool (décision direction 2026-12-15 : ne jamais en parler, même pour dire « sans alcool »)"],
];

function texte(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
}

// ── Contrôle d'un article ─────────────────────────────────────────────────────
function controler(a, fichier, tous) {
  const err = [];
  const champs = ['date', 'slug', 'titre', 'description', 'mot_cle', 'image', 'image_alt', 'chapeau', 'corps'];
  for (const c of champs) if (typeof a[c] !== 'string' || !a[c].trim()) err.push(`champ « ${c} » manquant`);
  if (err.length) return err;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date)) err.push('date au format AAAA-MM-JJ');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug) || a.slug.length > 80) err.push('slug : minuscules, chiffres et tirets, 80 caractères max');
  if (path.basename(fichier) !== `${a.date}-${a.slug}.json`) err.push(`nom du fichier attendu : ${a.date}-${a.slug}.json`);
  if (a.titre.length > 70) err.push(`titre trop long (${a.titre.length} > 70)`);
  if (a.description.length < 110 || a.description.length > 170) err.push(`description : 110 à 170 caractères (${a.description.length})`);
  if (!IMAGES.includes(a.image)) err.push(`image non autorisée : choisir parmi ${IMAGES.join(', ')}`);

  // Balises et attributs
  for (const m of a.corps.matchAll(/<\/?([a-zA-Z0-9]+)([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    if (!BALISES.has(tag)) err.push(`balise interdite <${tag}>`);
    const attrs = m[2].trim();
    if (attrs && !(tag === 'a' && /^href="[^"]*"$/.test(attrs))) err.push(`attribut interdit dans <${tag} ${attrs}>`);
  }
  if (/[<>]/.test(a.chapeau + a.titre + a.description + a.image_alt)) err.push('pas de HTML dans titre, description, chapeau ou image_alt');

  // Liens
  const liens = [...a.corps.matchAll(/href="([^"]*)"/g)].map(m => m[1]);
  for (const l of liens) {
    const ok = PRODUITS[l] || LIENS_LIBRES.includes(l) || /^\/blog\/[a-z0-9-]+\.html$/.test(l);
    if (!ok) err.push(`lien non autorisé : ${l}`);
    const art = l.match(/^\/blog\/([a-z0-9-]+)\.html$/);
    if (art && !tous.some(x => x.slug === art[1])) err.push(`lien vers un article inexistant : ${l}`);
  }
  const liensProduits = new Set(liens.filter(l => PRODUITS[l]));
  if (liensProduits.size < 2) err.push('au moins 2 liens vers 2 fiches produits différentes');

  // Longueur
  const mots = texte(a.chapeau + ' ' + a.corps).split(' ').filter(Boolean).length;
  if (mots < 650) err.push(`article trop court (${mots} mots, minimum 650)`);
  if (mots > 1500) err.push(`article trop long (${mots} mots, maximum 1500)`);
  if ((a.corps.match(/<h2>/g) || []).length < 3) err.push('au moins 3 intertitres <h2>');

  // Contenu
  const tout = sansAccents([a.titre, a.description, a.chapeau, a.image_alt, texte(a.corps), ...(a.faq || []).flatMap(q => [q.q, q.r])].join(' \n '));
  for (const [re, raison] of INTERDITS) {
    const m = tout.match(re);
    if (m) err.push(`interdit : ${raison} (« ${m[0]} »)`);
  }
  if (/elabore(e)?s? en france|fabrique(e)?s? en france/.test(tout) && !/origine ue|origine de l.?ue|origine union europeenne/.test(tout))
    err.push('« élaborés en France » doit être accompagné de « viandes origine UE »');
  if (/\b(IA|I\.A\.)\b/.test([a.titre, a.description, a.chapeau, texte(a.corps)].join(' '))) err.push("mention « IA »");

  // FAQ
  if (/<h2>[^<]*(questions? fr[eé]quentes|faq)[^<]*<\/h2>/i.test(a.corps)) err.push('pas de section « Questions fréquentes » dans le corps : utiliser le champ faq');
  if (a.faq !== undefined) {
    if (!Array.isArray(a.faq) || a.faq.some(q => typeof q.q !== 'string' || typeof q.r !== 'string' || /[<>]/.test(q.q + q.r))) err.push('faq : liste de { "q": "...", "r": "..." } en texte simple');
  }

  // Doublons
  for (const b of tous) {
    if (b === a) continue;
    if (b.slug === a.slug) err.push(`slug déjà utilisé (${b.date})`);
    if (sansAccents(b.mot_cle) === sansAccents(a.mot_cle)) err.push(`mot-clé déjà traité le ${b.date} (${b.slug})`);
    if (sansAccents(b.titre) === sansAccents(a.titre)) err.push(`titre déjà utilisé le ${b.date}`);
  }
  return err;
}

// ── Gabarits ──────────────────────────────────────────────────────────────────
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const photoUrl = f => `/Photo/${encodeURIComponent(f)}`;
const dateFr = d => new Date(d + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const METRICOOL = '<script>function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"137c81fca48dae8d3c705980683b7e8e"})});</script>';

function head({ titre, description, canonical, image, jsonld, type = 'website' }) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="${canonical}" />
<meta property="og:type" content="${type}" />
<meta property="og:locale" content="fr_FR" />
<meta property="og:site_name" content="Les Yakis Givrés" />
<meta property="og:title" content="${esc(titre)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${BASE}${image}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#0C0809" />
<link rel="alternate" type="application/rss+xml" title="Blog des Yakis Givrés" href="${BASE}/blog/rss.xml" />
<link rel="icon" type="image/jpeg" href="/logo-yakis.jpg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/fiche.css" />
<link rel="stylesheet" href="/blog/blog.css" />
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header class="top">
  <a href="/" class="top-logo"><img src="/logo-yakis.jpg" alt="Les Yakis Givrés" /><span>Les Yakis<br>Givrés</span></a>
  <div class="top-right"><a href="/" class="back">← Retour au site</a></div>
</header>
`;
}

const FOOTER = `<footer class="bfoot">
  <div class="bfoot-grid">
    <div>
      <a href="/" class="bfoot-brand"><img src="/logo-yakis.jpg" alt="" /><span>Les Yakis Givrés</span></a>
      <p>Yakitori halal surgelés, certifiés halal Achahada, élaborés en France avec des viandes origine UE.</p>
    </div>
    <div>
      <h2>Produits</h2>
      <ul>
${Object.entries(PRODUITS).map(([u, p]) => `        <li><a href="${u}">${p.nom}</a></li>`).join('\n')}
      </ul>
    </div>
    <div>
      <h2>À propos</h2>
      <ul>
        <li><a href="/#concept">Notre histoire</a></li>
        <li><a href="/#concept">Certification halal</a></li>
        <li><a href="/#concept">Nos engagements</a></li>
        <li><a href="mailto:yakisgivres.fr@gmail.com">Presse</a></li>
        <li><a href="/blog/">Blog</a></li>
      </ul>
    </div>
    <div>
      <h2>Contact</h2>
      <ul>
        <li><a href="/#points-de-vente">Trouver un magasin</a></li>
        <li><a href="/mentions-legales.html">Mentions légales</a></li>
        <li><a href="/cgv.html">CGV</a></li>
      </ul>
    </div>
  </div>
  <p class="bfoot-copy">© ${new Date().getFullYear()} Les Yakis Givrés — HD FOOD SAS</p>
</footer>
${METRICOOL}
</body>
</html>
`;

function pageArticle(a, tous) {
  const url = `${BASE}/blog/${a.slug}.html`;
  const liens = [...new Set([...a.corps.matchAll(/href="([^"]*)"/g)].map(m => m[1]).filter(l => PRODUITS[l]))];
  const autres = tous.filter(b => b.slug !== a.slug).slice(0, 3);
  const jsonld = [{
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: a.titre, description: a.description, datePublished: a.date, dateModified: a.date,
    image: BASE + photoUrl(a.image), mainEntityOfPage: url, inLanguage: 'fr-FR',
    author: { '@type': 'Organization', name: 'Les Yakis Givrés', url: BASE + '/' },
    publisher: { '@type': 'Organization', name: 'Les Yakis Givrés', logo: { '@type': 'ImageObject', url: BASE + '/logo-yakis.jpg' } },
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: BASE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: BASE + '/blog/' },
      { '@type': 'ListItem', position: 3, name: a.titre, item: url },
    ],
  }];
  if (a.faq && a.faq.length) jsonld.push({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: a.faq.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.r } })),
  });
  return head({ titre: `${a.titre} | Les Yakis Givrés`, description: a.description, canonical: url, image: photoUrl(a.image), jsonld, type: 'article' }) + `<main class="post">
  <p class="crumb"><a href="/">Accueil</a> › <a href="/blog/">Blog</a></p>
  <article>
    <h1>${esc(a.titre)}</h1>
    <p class="post-date"><time datetime="${a.date}">${dateFr(a.date)}</time></p>
    <figure class="post-img"><img src="${photoUrl(a.image)}" alt="${esc(a.image_alt)}" width="1200" height="900" /></figure>
    <p class="post-lead">${esc(a.chapeau)}</p>
    <div class="post-body">
${a.corps.trim()}
    </div>
${a.faq && a.faq.length ? `    <section class="post-faq">
      <h2>Questions fréquentes</h2>
${a.faq.map(q => `      <details><summary>${esc(q.q)}</summary><p>${esc(q.r)}</p></details>`).join('\n')}
    </section>
` : ''}  </article>
  <aside class="post-cta">
    <p class="post-cta-title">Les Yakis Givrés près de chez vous</p>
    <p>Certifiés halal Achahada, au rayon surgelés : trouvez le magasin le plus proche de chez vous.</p>
    <a class="btn btn-light" href="/#points-de-vente">Trouver un point de vente</a>
  </aside>
${liens.length ? `  <section class="post-products">
    <h2>Les produits de cet article</h2>
    <ul class="cards">
${liens.map(l => `      <li><a href="${l}"><img src="${photoUrl(PRODUITS[l].photo)}" alt="" loading="lazy" /><span>${PRODUITS[l].nom}${PRODUITS[l].nouveau ? ' <b>Nouveau</b>' : ''}</span></a></li>`).join('\n')}
    </ul>
  </section>
` : ''}${autres.length ? `  <section class="post-more">
    <h2>À lire aussi</h2>
    <ul>
${autres.map(b => `      <li><a href="/blog/${b.slug}.html">${esc(b.titre)}</a></li>`).join('\n')}
    </ul>
  </section>
` : ''}</main>
` + FOOTER;
}

function pageListe(tous) {
  const url = `${BASE}/blog/`;
  const jsonld = { '@context': 'https://schema.org', '@type': 'Blog', name: 'Le blog des Yakis Givrés', url, inLanguage: 'fr-FR',
    blogPost: tous.slice(0, 20).map(a => ({ '@type': 'BlogPosting', headline: a.titre, url: `${BASE}/blog/${a.slug}.html`, datePublished: a.date })) };
  return head({ titre: 'Blog — Les Yakis Givrés : yakitori halal, idées repas et street food japonaise', description: 'Idées repas, apéro, accompagnements et culture street food japonaise autour des yakitoris halal surgelés Les Yakis Givrés, certifiés halal Achahada.', canonical: url, image: '/logo-yakis.jpg', jsonld }) + `<main class="blog">
  <p class="crumb"><a href="/">Accueil</a> › Blog</p>
  <h1>Le blog des <span>Yakis Givrés</span></h1>
  <p class="blog-intro">Idées repas, apéro, accompagnements et culture street food japonaise : tout pour profiter de vos yakitoris halal.</p>
${tous.length ? `  <ul class="blog-list">
${tous.map(a => `    <li>
      <a href="/blog/${a.slug}.html">
        <img src="${photoUrl(a.image)}" alt="" loading="lazy" />
        <span class="blog-date"><time datetime="${a.date}">${dateFr(a.date)}</time></span>
        <span class="blog-title">${esc(a.titre)}</span>
        <span class="blog-desc">${esc(a.description)}</span>
      </a>
    </li>`).join('\n')}
  </ul>` : '  <p class="blog-empty">Premiers articles très bientôt.</p>'}
</main>
` + FOOTER;
}

function rss(tous) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Blog des Yakis Givrés</title><link>${BASE}/blog/</link><description>Yakitori halal, idées repas et street food japonaise</description><language>fr-fr</language>
${tous.slice(0, 30).map(a => `<item><title>${esc(a.titre)}</title><link>${BASE}/blog/${a.slug}.html</link><guid>${BASE}/blog/${a.slug}.html</guid><pubDate>${new Date(a.date + 'T07:00:00Z').toUTCString()}</pubDate><description>${esc(a.description)}</description></item>`).join('\n')}
</channel></rss>
`;
}

function majSitemap(tous) {
  const f = path.join(SITE, 'sitemap.xml');
  let xml = fs.readFileSync(f, 'utf8');
  xml = xml.replace(/\s*<!-- BLOG DEBUT -->[\s\S]*<!-- BLOG FIN -->/, '');
  const derniere = tous.length ? tous[0].date : aujourdHui();
  const bloc = `  <!-- BLOG DEBUT -->
  <url><loc>${BASE}/blog/</loc><lastmod>${derniere}</lastmod></url>
${tous.map(a => `  <url><loc>${BASE}/blog/${a.slug}.html</loc><lastmod>${a.date}</lastmod></url>\n`).join("")}
  <!-- BLOG FIN -->`;
  xml = xml.replace(/\s*<\/urlset>\s*$/, `\n${bloc}\n</urlset>\n`);
  fs.writeFileSync(f, xml);
}

// ── Plan du jour ─────────────────────────────────────────────────────────────
const aujourdHui = () => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(new Date());
function quota(jour) {
  if (config.pause) return 0;
  if (jour < config.debut) return 0;
  const j = Math.floor((Date.parse(jour) - Date.parse(config.debut)) / 86400000);
  return j < config.jours_phase_1 ? config.articles_par_jour_phase_1 : config.articles_par_jour_ensuite;
}

// ── Programme ────────────────────────────────────────────────────────────────
const mode = process.argv[2] || '--build';
fs.mkdirSync(ART_DIR, { recursive: true });
const fichiers = fs.readdirSync(ART_DIR).filter(f => f.endsWith('.json')).sort();
const tous = [];
const erreurs = {};
for (const f of fichiers) {
  try {
    const a = JSON.parse(fs.readFileSync(path.join(ART_DIR, f), 'utf8'));
    a._fichier = f;
    tous.push(a);
  } catch (e) { erreurs[f] = [`JSON illisible : ${e.message}`]; }
}
tous.sort((x, y) => (y.date + y.slug).localeCompare(x.date + x.slug));
for (const a of tous) {
  const e = controler(a, a._fichier, tous);
  if (e.length) erreurs[a._fichier] = e;
}

if (mode === '--plan') {
  const jour = aujourdHui();
  const fait = tous.filter(a => a.date === jour).length;
  const utilises = new Set(tous.map(a => sansAccents(a.mot_cle)));
  const libres = sujets.filter(s => !utilises.has(sansAccents(s.mot_cle))).sort((x, y) => x.priorite - y.priorite);
  console.log(JSON.stringify({
    date: jour, pause: !!config.pause, quota: quota(jour), deja_publies_aujourdhui: fait,
    a_ecrire: Math.max(0, quota(jour) - fait),
    articles_existants: tous.map(a => ({ date: a.date, titre: a.titre, mot_cle: a.mot_cle, slug: a.slug })),
    sujets_suivants: libres.slice(0, 8),
    sujets_restants: libres.length,
  }, null, 2));
  process.exit(0);
}

if (Object.keys(erreurs).length) {
  console.error('ARTICLES REFUSÉS :');
  for (const [f, e] of Object.entries(erreurs)) console.error(`\n✗ ${f}\n  - ${e.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ ${tous.length} article(s) conformes.`);
if (mode === '--check') process.exit(0);

// Génération : on supprime les anciennes pages d'articles pour refléter exactement _blog/articles.
fs.mkdirSync(OUT_DIR, { recursive: true });
for (const f of fs.readdirSync(OUT_DIR)) if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT_DIR, f));
for (const a of tous) fs.writeFileSync(path.join(OUT_DIR, `${a.slug}.html`), pageArticle(a, tous));
fs.writeFileSync(path.join(OUT_DIR, 'index.html'), pageListe(tous));
fs.writeFileSync(path.join(OUT_DIR, 'rss.xml'), rss(tous));
majSitemap(tous);
console.log(`✓ blog/ généré : ${tous.length} article(s), page liste, flux RSS et sitemap à jour.`);

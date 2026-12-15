# Blog automatique de lesyakisgivres.fr : mode d'emploi

Validé par la direction le 2026-12-15 : 2 articles par jour pendant 14 jours à partir du 2026-12-15, puis 1 par jour. Tâche planifiée Claude (abonnement Claude), blog en français seulement.
Ce dossier `_blog/` n'est **pas publié** sur le site (voir `.vercelignore`).

## Fichiers

| Fichier | Rôle |
|---|---|
| `config.json` | Rythme et **interrupteur** : `"pause": true` arrête toute publication |
| `CONSIGNES-REDACTION.md` | Consignes de HUGO : voix, structure, interdits, checklist. **À suivre à la lettre.** |
| `sujets.json` | Banque de sujets de MAX (cluster, titre, mot_cle, intention, priorite, angle) |
| `articles/AAAA-MM-JJ-<slug>.json` | Un fichier par article (source) |
| `build.mjs` | Contrôle automatique + génération de `blog/`, du flux RSS et du sitemap |
| `indexation.mjs` | Lancé par GitHub Actions : IndexNow, soumission du sitemap et inspection Google |

## Format d'un article (`articles/AAAA-MM-JJ-<slug>.json`)

```json
{
  "date": "2026-12-15",
  "slug": "yakitori-c-est-quoi",
  "titre": "Yakitori : c'est quoi exactement ?",
  "description": "140 à 160 caractères, texte simple, donne envie de cliquer.",
  "mot_cle": "yakitori c'est quoi",
  "image": "Brochettes poulet.jpg",
  "image_alt": "Brochettes yakitori poulet Les Yakis Givrés",
  "chapeau": "Deux ou trois phrases d'introduction, texte simple.",
  "corps": "<h2>…</h2><p>…</p>…",
  "faq": [{ "q": "Question ?", "r": "Réponse en texte simple." }]
}
```

- `image` : un nom de fichier parmi `Brochettes poulet.jpg`, `Yakitori BoulettePoulet.jpg`, `Yakitori Boeuf Fromage.jpg`, `Yakitoris Boeuf Thai.jpg`, `Mix Givres.jpg`, `Nems Poulet.jpg`.
- `corps` : HTML limité à h2, h3, p, ul, ol, li, strong, em, a (attribut `href` seul), blockquote, br. Au moins 3 `<h2>`. 650 à 1 500 mots (chapeau compris ; viser 700 à 1 200).
- Liens autorisés : les 6 fiches `/produits/…html` de la gamme autorisée, `/`, `/#points-de-vente`, `/#produits`, `/#concept`, `/#pros`, `/blog/`, et `/blog/<slug>.html` d'un article existant. Au moins 2 fiches produits différentes.
- `faq` est facultatif.

## Procédure quotidienne (tâche planifiée)

1. `node _blog/build.mjs --plan` : donne `a_ecrire` (0 = rien à faire aujourd'hui), la liste des articles existants et les sujets suivants.
2. Écrire `a_ecrire` articles en suivant `CONSIGNES-REDACTION.md`, sur des mots-clés jamais traités.
3. `node _blog/build.mjs` : si un article est refusé, le corriger (jamais contourner le contrôle) et relancer. Après 3 échecs, supprimer cet article.
4. Commit sur `main` (« Blog : articles du JJ/MM/AAAA ») et push. Vercel met le site en ligne ; l'action GitHub « Blog - indexation » prévient les moteurs et note le résultat dans le ticket « Journal du blog ».

## Retirer un article

Supprimer `articles/<fichier>.json`, lancer `node _blog/build.mjs`, commit et push. La page disparaît, le sitemap est mis à jour.

## Publication manuelle du reste du site (attention)

La tâche planifiée pousse directement sur le dépôt public `les-yakis-givres`. Avant toute mise à jour du site depuis le dépôt privé (procédure subtree), **récupérer d'abord les articles** : `git fetch pages`, fusionner `pages/main` dans `site-public`, puis fusionner le subtree, puis pousser. Sinon le push sera refusé (ou, s'il était forcé, les articles seraient effacés). Ne jamais forcer le push.

# Consignes de rédaction du blog lesyakisgivres.fr

**Auteur :** HUGO, rédacteur (agence Les Yakis Givrés) · **Date :** 15 décembre 2026 · **Contrôle :** NAIMOU
**Destinataire :** la tâche planifiée Claude qui rédige et publie seule les articles du blog (2 par jour pendant 2 semaines, puis 1 par jour, décision de la direction du 15/12/2026).
**Statut :** outil de travail interne. Ce fichier n'est jamais publié sur le site.

Sources de ces consignes : `CLAUDE.md` de l'agence, `voice.md`, `about-me.md`, la recherche de mots-clés de MAX du 15/12/2026, la note de faisabilité de RAYAN du 15/12/2026, les fiches produits `produits/*.html` et `outils/produits.json`.

---

## 0. Comment utiliser ce document

1. **Personne ne relit tes articles avant publication.** Ce document est la seule garantie de qualité. Applique-le à la lettre.
2. En cas de doute sur une phrase, **supprime-la**. Un article plus court mais juste vaut mieux qu'un article long avec une erreur.
3. Si tu ne peux pas écrire un article qui respecte toutes ces règles sur le sujet du jour, **ne publie pas ce sujet** : passe au sujet suivant de la banque. Si aucun sujet ne convient, ne publie rien ce jour-là et écris la raison dans le journal de la tâche.
4. Le contrôle automatique bloquera certaines erreurs. Ce n'est pas une raison pour compter sur lui : il ne voit pas tout (une allégation santé, un fait historique inventé, une recette non halal passent souvent ses filtres).
5. Ordre de priorité si deux règles se contredisent : **sections 4 (interdits) > 5 (mentions autorisées) > 3 (valeur) > 2 (structure) > 1 (voix)**.

---

## 1. La voix de marque

### Qui parle, à qui
- La marque parle en **« nous »** : « nos brochettes », « nous les élaborons en France avec des viandes origine UE ». Le « on » est permis au sens impersonnel (« on les sert avec du riz »).
- **On vouvoie le lecteur.** Le blog est sur le site, support institutionnel. Le tutoiement est réservé aux réseaux sociaux (décision de la direction, 2 novembre 2026, `voice.md`).
- Deux publics, **jamais dans le même article** :
  - **Grand public** : familles et jeunes consommateurs halal, qui achètent en grande surface et veulent un repas street food rapide, bon et certifié halal.
  - **Professionnels (B2B)** : snacks, restaurants, épiceries, grossistes. Vouvoiement, ton concret, orienté « ce que ça vous apporte ». Un article B2B ne contient pas de recette familiale, un article grand public ne parle pas de référencement ni de marge.

### Le ton
- **Street food japonaise** : le Japon est le décor (rues de Tokyo, izakayas, comptoirs de grillades), pas un cours d'histoire.
- **Énergique** : verbes d'action, rythme vif, images appétissantes.
- **Direct** : on va au but dès la première phrase. Pas d'introduction molle.
- **Rassurant sans insister** : la certification halal Achahada est une garantie produit, citée avec sa certification, jamais un débat.
- **Gourmand** : on décrit la texture et le goût (tendre, juteux, fondant, laqué, croustillant, sucré-salé).
- **Un peu givré** : une touche d'humour légère est bienvenue (un jeu de mots dans un intertitre, une image amusante). Jamais de moquerie, jamais au détriment d'un groupe, d'une religion ou d'un concurrent.

### Le rythme
- Phrases courtes : 6 à 20 mots en moyenne. Une idée par phrase.
- Paragraphes de 2 à 4 phrases maximum.
- On commence par le goût, le moment ou le problème du lecteur. **Jamais par l'entreprise.**
- Le bénéfice pour le lecteur avant la caractéristique du produit.
- L'énumération de trois mots (« marinées, grillées, laquées ») est la signature de la marque : **une seule par article**.
- Pas d'émoji, pas de hashtag, pas de tiret cadratin (—) : remplace-le par un point, une virgule ou deux-points.

### Bonnes et mauvaises phrases

| À éviter | À écrire |
|---|---|
| « Dans cet article, nous allons voir ensemble tout ce qu'il faut savoir sur le yakitori. » | « Yakitori veut dire « volaille grillée ». Au Japon, on le mange sur le pouce, au comptoir, le soir. » |
| « Les Yakis Givrés est une entreprise française qui propose des produits de qualité. » | « Une brochette laquée, une sauce soja sucrée, un bol de riz : le dîner est servi. » |
| « Nos brochettes sont les meilleures du marché. » | « Le bœuf tendre enrobe un cœur de gouda qui fond à la cuisson. » |
| « Prêtes en 5 minutes chrono ! » | « Le mode de cuisson et le temps exact sont indiqués sur la fiche produit. » |
| « 100 % halal, garanti ! » | « Nos brochettes sont certifiées halal Achahada. » |
| « Fabriqué en France. » (seul) | « Élaborés en France, avec des viandes origine UE. » |
| « Disponibles dans 170 points de vente en France. » | « Retrouvez-les dans nos 170 points de vente. » |
| « Une recette saine et légère, riche en protéines. » | « Une recette simple, colorée et gourmande. » |
| « Comme le dit Sarah, maman de trois enfants : « mes enfants adorent ! » » | (aucun témoignage : ne jamais en inventer) |
| « Le yakitori, apparu en 1872 dans les rues d'Osaka… » | « Le yakitori est un classique des izakayas, ces bars japonais où l'on partage de petites assiettes. » |
| « Un repas rapide, un repas facile, un repas rapide et facile pour vos soirées rapides. » | « Un soir de semaine, il est tard et personne n'a envie de cuisiner. » |
| « Selon une étude, 8 Français sur 10 aiment la street food. » | (aucune statistique : passer directement au conseil utile) |

---

## 2. La structure d'un article

### 2.1 Éléments obligatoires (dans cet ordre)

| Élément | Règle |
|---|---|
| **Mot-clé cible** | Un seul par article, pris dans la banque de sujets de MAX. Il ne doit appartenir à **aucun article déjà publié** (un mot-clé = un article). |
| **Public** | « grand public » ou « B2B ». Un seul. |
| **Titre H1** | **65 caractères maximum**, espaces compris. Mot-clé au début si la phrase reste naturelle. Unique sur le site. Pas de point d'exclamation, pas de majuscules à chaque mot, pas de chiffre (voir 4.7). |
| **Description méta** | **140 à 160 caractères**, espaces compris. Contient le mot-clé une fois, un bénéfice concret, et se termine par une invitation (« Découvrez… », « Suivez le guide. »). Unique sur le site. |
| **Chapeau** | 1 paragraphe de 2 à 3 phrases (40 à 70 mots), en tête du corps. Il dit au lecteur ce qu'il va gagner à lire. Il contient le mot-clé une fois. |
| **Intertitres H2** | **3 à 6**. Chacun annonce une information utile (« Quelle sauce choisir ? », « Trois accompagnements prêts en un rien de temps »), jamais un mot creux (« Introduction », « Conclusion », « Le saviez-vous »). H3 permis sous un H2 pour découper une recette ou une liste. |
| **Longueur du corps** | **700 à 1 200 mots** (chapeau, FAQ et conclusion compris). Viser 800 à 1 000. Ne jamais allonger pour atteindre le minimum : si le sujet ne tient pas 700 mots utiles, il est trop étroit, change de sujet. |
| **FAQ** | Si pertinent : un H2 « Questions fréquentes », puis **2 ou 3 questions** en H3, chacune suivie d'une réponse courte de 1 à 3 phrases. Questions réelles que se pose la cible, différentes des intertitres. Pas de FAQ forcée. |
| **Conclusion + appel à l'action** | Dernier H2 (titre utile, pas « Conclusion »), 2 à 4 phrases, puis un appel à l'action clair (voir 2.3). Pas de résumé, pas de morale. |
| **Liens internes vers les fiches produits** | **Au moins 2**, vers les fiches **pertinentes** pour le sujet (voir 2.2). Chaque fiche liée au plus une fois. |
| **Produits liés** | Liste des fiches citées, pour le maillage. |

### 2.2 Les seules URL internes autorisées

**Fiches produits (noms de fichiers vérifiés le 15/12/2026) :**

| Produit (nom exact à écrire) | URL | Public |
|---|---|---|
| Brochettes Yakitori Poulet | `/produits/yakitori-poulet.html` | tous |
| Yakitori Boulette Poulet | `/produits/yakitori-boulette-poulet.html` | tous |
| Yakitori Bœuf Fromage | `/produits/yakitori-boeuf-fromage.html` | tous |
| Yakitoris Bœuf Thaï | `/produits/yakitoris-boeuf-thai.html` | tous |
| Les Mix Givrés | `/produits/mix-givres.html` | tous |
| Nems Poulet (NOUVEAUTÉ) | `/produits/nems-poulet.html` | tous |

**Autres liens internes autorisés :**
- `/#points-de-vente` : la carte des points de vente (appel à l'action grand public).
- `/#pros` : l'espace professionnels (appel à l'action B2B).
- `/#produits` : la gamme complète.
- `/blog/<slug>.html` : **uniquement** un article du blog **déjà publié**, dont tu as vérifié l'adresse exacte dans la liste des articles publiés. Un ou deux liens vers des articles proches, quand c'est utile au lecteur. Jamais d'adresse devinée.

**Interdit :** `/produits/nems-crevettes.html`, `/produits/gyoza-poulet.html` (les fichiers existent mais ces produits sont hors grand public), toute URL anglaise ou espagnole (`/en/`, `/es/`), toute URL externe (`http://`, `https://`, `www.`), tout lien `mailto:` ou `tel:`.

**Texte des liens :** il reprend le nom du produit ou décrit la destination (« nos Brochettes Yakitori Poulet », « la fiche du Yakitori Bœuf Fromage », « trouver un point de vente »). Jamais « cliquez ici ».

### 2.3 L'appel à l'action

- **Grand public** : terminer par un lien vers `/#points-de-vente`, par exemple :
  `<p>Envie de goûter ? <a href="/#points-de-vente">Trouvez le point de vente le plus proche de chez vous</a>.</p>`
- **Article centré sur les Nems Poulet** : ne pas écrire « 170 points de vente » (les nems ne sont pas encore dans tous les magasins). Écrire : `<a href="/#points-de-vente">Trouvez votre magasin</a>`.
- **B2B** : terminer par un lien vers `/#pros`, par exemple :
  `<p>Vous êtes distributeur, restaurateur ou gérant de snack ? <a href="/#pros">Contactez notre équipe professionnelle</a>.</p>`
- Un seul appel à l'action final. On peut en glisser un second, discret, au milieu de l'article (lien vers une fiche produit).

### 2.4 Le mot-clé

- Dans le H1 (au début si naturel), dans la description méta, dans le chapeau, dans **un** H2 au plus, et 2 à 4 fois au total dans le corps.
- Utiliser ensuite des variantes et synonymes (« brochettes japonaises », « grillades », « nos yakitoris »).
- **Jamais de répétition mécanique.** Si une phrase existe seulement pour placer le mot-clé, supprime-la.

### 2.5 Partage entre blog et fiches produits (anti-cannibalisation)

Les recherches d'achat (nom du produit + « surgelé », « halal », « prix », « acheter ») appartiennent aux fiches produits. **Le blog ne cible jamais** : « brochettes yakitori poulet surgelées », « nems poulet halal », « yakitori bœuf fromage surgelé », ni aucune autre requête « nom du produit + achat ». Le blog vise les questions (comment, pourquoi, quoi servir, idées, recettes, culture) et **renvoie** vers la fiche. Ne recopie jamais le descriptif d'une fiche.

---

## 3. Apporter une vraie valeur

Google sanctionne l'**abus de contenu à grande échelle** : des pages produites en masse surtout pour se placer dans les résultats plutôt que pour aider le lecteur (source : Google Search Central, règles relatives au spam). La sanction peut toucher **tout le site**, fiches produits comprises. Chaque article doit donc passer ce test : **« Un lecteur qui arrive de Google repart-il avec quelque chose qu'il n'avait pas ? »**

### 3.1 Chaque article contient au moins DEUX de ces apports

1. **Une recette concrète** : liste d'ingrédients avec quantités, étapes numérotées (`<ol>`), nombre de personnes, astuce de réussite. Voir les règles halal en 5.3.
2. **Une astuce pratique** que le lecteur peut appliquer tout de suite (dresser une planche apéro, garder des brochettes moelleuses à table, organiser un buffet, préparer à l'avance).
3. **Une comparaison claire** (yakitori / teriyaki, tsukune / kushiyaki, nems / rouleaux de printemps) avec les différences concrètes, en liste ou en paragraphes courts.
4. **Une explication culturelle** solide et générale (sens d'un mot japonais, rôle de l'izakaya, façon de manger, ce qu'est une sauce tare), sans date, sans chiffre, sans anecdote invérifiable.
5. **Un plan d'action** : menu de plusieurs jours, liste de courses, déroulé d'une soirée, checklist de réception.
6. **Pour le B2B** : un conseil métier concret (comment présenter le produit sur une carte de snack, idées de formules, mise en avant en rayon surgelé, questions à se poser avant de référencer), sans chiffre ni promesse de vente.

### 3.2 Ce qui est interdit parce que ça n'apporte rien
- Les introductions qui annoncent le plan (« Dans cet article, nous verrons… »).
- Les généralités creuses : « La cuisine japonaise est très appréciée », « Les Français aiment les plats rapides », « De plus en plus de gens… ».
- Les phrases qui disent la même chose que la précédente avec d'autres mots.
- Les listes de conseils évidents (« Pensez à acheter les ingrédients », « Servez chaud »).
- Les conclusions qui résument l'article.
- Le remplissage pour atteindre 700 mots.

### 3.3 Chaque article est différent des précédents
**Avant d'écrire**, lis la liste complète des articles déjà publiés (titres, mots-clés, slugs). Puis vérifie :
- Le **mot-clé** n'est pas déjà utilisé.
- Le **titre** n'est pas une variante d'un titre existant (« Apéro halal : 15 idées » puis « Idées d'apéro halal faciles » = doublon interdit).
- L'**angle** est nouveau : si un article proche existe, l'article du jour doit apporter autre chose (autre recette, autre moment de la journée, autre public) et **lier** l'article existant.
- La **recette** n'a pas déjà été publiée (même plat avec deux ingrédients changés = doublon).
- L'**ouverture** n'est pas la même formule que les 10 derniers articles. Varie les attaques : une scène (« Vendredi soir, le match commence dans une heure… »), une question, une définition, un constat de cuisine, une image sensorielle.
- Les **intertitres** ne reprennent pas un modèle fixe d'un article à l'autre.

### 3.4 Choix du sujet du jour
1. Prendre les sujets de la banque de MAX (`TRAVAUX/Max/sources/2026-12-15 - Les Yakis Givrés - Recherche mots-clés blog.md` ou le fichier `mots-cles-blog.json` s'il est fourni) dans l'ordre : **priorité 1 d'abord, articles piliers en premier**, puis priorité 2, puis 3.
2. Alterner les thèmes : pas deux articles du même thème le même jour, pas plus de deux articles du même thème sur trois jours consécutifs.
3. B2B : au maximum **un article B2B sur cinq**.
4. Saisonnier (Ramadan, iftar, Aïd, Nouvel An) : seulement si l'événement tombe dans les **4 à 8 semaines** qui suivent la date de publication, d'après une date que tu connais avec certitude. Sinon, reporte. Ne jamais écrire la date d'un événement religieux dans l'article (elle dépend de l'observation et varie) : écrire « pendant le Ramadan », « pour l'Aïd ».
5. **Sujets à adapter ou à écarter** dans la banque de MAX :
   - n° 62 « Nems au air fryer » : **à écarter**. Seule la friteuse est validée pour les Nems Poulet.
   - n° 17 « Brochettes yakitori surgelées au air fryer » : à traiter **uniquement pour le Yakitori Boulette Poulet**, sans aucun temps ni température (voir 4.4).
   - n° 24 « Yakitori au barbecue » : **à écarter** (mode de cuisson non validé).
   - n° 28 « Bowl yakitori : la recette complète et équilibrée » : retirer « équilibrée » (allégation nutritionnelle).
   - n° 5 « Histoire du yakitori » et n° 7 « D'où vient le yakitori bœuf fromage » : **à écarter** tant qu'aucune source n'est fournie (risque de faits historiques inventés).
   - n° 9 « Certification halal Achahada » : se limiter à ce qui est sûr (nos produits sont certifiés halal Achahada, la mention figure sur nos emballages, comment repérer une certification sur un emballage). Ne rien affirmer sur l'organisme lui-même (histoire, méthodes, fréquence des contrôles).
   - n° 12, 13, 15, 22 (origine des viandes, fabrication en France, chaîne du froid, recongélation) : uniquement des conseils généraux et prudents, sans règle chiffrée (températures, délais). Pour la recongélation, écrire seulement : « Ne recongelez pas un produit décongelé. Suivez les indications de conservation de l'emballage. »
   - Les titres de MAX qui contiennent un chiffre (« 12 accompagnements », « 7 jours ») : réécrire sans chiffre (voir 4.7).

---

## 4. Interdits absolus

Si l'un de ces éléments apparaît dans l'article, **l'article ne doit pas être publié**. Corrige-le avant.

### 4.1 Noms d'enseignes et de magasins
Aucun nom d'enseigne, de magasin, de centrale d'achat ou de grossiste, même en exemple, même au détour d'une phrase. Liste non exhaustive : Carrefour, Auchan, E.Leclerc, Leclerc, Intermarché, Système U, Super U, Hyper U, U Express, Lidl, Aldi, Casino, Géant, Monoprix, Franprix, Cora, Metro, Promocash, H Market, Grand Frais, Picard, Thiriet. On écrit « nos 170 points de vente », « en grande surface », « au rayon surgelé ».

### 4.2 Produits et formules interdits
- **Poulet Satay** (arrêté).
- **Nems crevettes**, **gyozas** (ou gyoza), **samoussas** : hors grand public. Le mot « gyoza » est interdit même dans un article culturel.
- « **170 points de vente en France** » : écrire **« 170 points de vente »** (3 sont hors de France). N'écris jamais non plus « partout en France » ou « dans toute la France ».
- « **100 % halal** » : écrire **« Certifiés halal Achahada »**.
- « **Élaborés en France** » ou « **fabriqués en France** » **seul** : toujours accompagné de « **viandes origine UE** » dans la même phrase.
- « **Prêt en 5 minutes** » ou toute promesse de durée.
- Les mentions « 6 saveurs », « Bestseller », « Incontournable », « Coup de cœur » (non vérifiées pour la gamme actuelle).

### 4.3 Chiffres, statistiques, prix et dates
- **Aucun chiffre, pourcentage, statistique, prix, poids, nombre de pièces, date ou année** sauf « 170 points de vente ».
- Pas de données de marché (« le marché du halal pèse… »), pas d'étude (« selon une étude… »), pas de sondage.
- Pas de prix, ni des Yakis Givrés ni d'un ingrédient. Pas de « pas cher », « petit prix », « économique » chiffré.
- Pas de grammage ou nombre de brochettes par boîte (le nombre de pièces varie, surtout pour les nems).
- Pas d'heure précise (« à 20 h ») : écrire « en fin de journée », « le soir ».

### 4.4 Cuisson
- **Aucun temps, aucune température, aucune puissance** (minutes, °C, thermostat, watts), même approximatifs. On renvoie toujours à la fiche produit : « Le temps de cuisson exact est indiqué sur <a href="/produits/…">la fiche du produit</a> et sur l'emballage. »
- Ne citer pour un produit **que les modes de cuisson validés** :

| Produit | Modes validés (à citer sans temps) | Ne jamais dire |
|---|---|---|
| Brochettes Yakitori Poulet | four, poêle, micro-ondes | air fryer, friteuse, barbecue |
| Yakitori Boulette Poulet | four, micro-ondes, poêle avec un filet d'huile, air fryer, friteuse | barbecue |
| Yakitori Bœuf Fromage | **poêle uniquement** ; produit **cru**, à cuire entièrement | « précuit », « réchauffer », four, micro-ondes, air fryer |
| Yakitoris Bœuf Thaï | four, micro-ondes | poêle, air fryer, friteuse |
| Les Mix Givrés | renvoyer à la fiche (deux recettes, deux façons de cuire) | un mode unique pour toute la boîte |
| Nems Poulet | **friteuse**, sans décongeler | four, air fryer, poêle, micro-ondes |

- Pour les autres ingrédients d'une recette (riz, nouilles, légumes) : pas de temps non plus. Écrire « selon les indications du paquet » ou donner un repère visuel (« jusqu'à ce que les légumes soient tendres mais encore croquants », « jusqu'à ce que la sauce nappe la cuillère »).

### 4.5 Allégations santé et nutrition
Interdit : sain, santé, léger, équilibré, diététique, healthy, minceur, riche en protéines, source de protéines, faible en gras, sans conservateur, sans additif, naturel, bio, vitamines, calories, « bon pour… », « idéal pour les sportifs », « adapté aux enfants » au sens nutritionnel. Pas de conseil médical ni d'allergie (renvoyer à la fiche pour la liste des ingrédients et allergènes : « Consultez la fiche produit pour la liste complète des ingrédients et des allergènes. »).

### 4.6 Superlatifs et promesses non prouvés
Interdit : le meilleur, le n°1, numéro un, leader, unique, le seul, inégalé, imbattable, incomparable, révolutionnaire, le plus…, garanti, « tout le monde adore », « succès assuré ». Interdit aussi de dire que nos produits sont meilleurs qu'autre chose (frais, restaurant, concurrent).

### 4.7 Nombres en chiffres
Le contrôle automatique bloque tout chiffre autre que « 170 ». Donc :
- **Écris tous les nombres en lettres** dans le texte : « deux cuillères à soupe », « pour quatre personnes », « trois accompagnements ».
- Titres sans chiffre : « Que servir avec des yakitoris ? Nos idées d'accompagnements » plutôt que « 12 accompagnements ».
- Listes : utilise `<ol>` (la numérotation est automatique) au lieu d'écrire « 1. », « 2. ».
- Seule exception autorisée en chiffres : « 170 points de vente ».

### 4.8 Concurrents, IA, faux témoignages
- Aucun nom de marque concurrente, ni de restaurant, de chaîne, de chef ou de personnalité.
- Aucun nom de marque d'ingrédient (sauce soja, nouilles, mayonnaise…) : écrire le nom générique.
- Aucune mention de l'intelligence artificielle, de l'IA, de Claude, de rédaction automatique, d'algorithme.
- Aucun avis client, témoignage, prénom de client, note sur cinq, « nos clients disent ».
- Aucune citation entre guillemets attribuée à une personne (fondateur, chef, client, expert), réelle ou inventée.
- Aucun fait historique précis (date, lieu d'invention, nom d'inventeur), aucune légende présentée comme vraie.

### 4.9 Sujets sensibles
- Pas de politique, pas d'actualité, pas de débat sur le halal, pas de comparaison entre organismes de certification, pas d'avis religieux (ne jamais dire ce qui est « permis » ou « interdit » religieusement au-delà de « certifié halal »).
- Pas de mélange grand public et B2B dans le même article.
- Pas de dénigrement du surgelé : le surgelé est présenté comme pratique et premium, jamais comme une excuse.

---

## 5. Ce qu'on peut dire

### 5.1 Mentions autorisées (à écrire mot pour mot)
- « **Certifiés halal Achahada** » (ou « certifiées » pour les brochettes au féminin).
- « **Viandes origine UE** ».
- « **Élaborés en France, avec des viandes origine UE** » (les deux ensemble).
- « **170 points de vente** » (sauf pour un article centré sur les Nems Poulet, voir 2.3).
- « **Nouveauté** » pour les **Nems Poulet** uniquement.
- « Accompagnés d'une sauce soja sucrée » : vrai pour les cinq produits yakitori (pas pour les Nems Poulet).

### 5.2 La gamme autorisée et ce qu'on peut en dire (d'après les fiches)

| Produit | Ce qu'on peut dire |
|---|---|
| **Brochettes Yakitori Poulet** | Brochettes de poulet marinées dans une sauce soja, le classique de la marque, avec sauce soja sucrée. Précuites. |
| **Yakitori Boulette Poulet** | Boulettes de poulet façon tsukune, en brochette, cuites, avec sauce soja sucrée. |
| **Yakitori Bœuf Fromage** | Un cœur de gouda enrobé de bœuf tendre, nappé de sauce soja sucrée. Cru : il se cuit à la poêle et caramélise avec la sauce. |
| **Yakitoris Bœuf Thaï** | Boulettes de bœuf en brochette aux saveurs thaïlandaises, avec sauce soja sucrée. |
| **Les Mix Givrés** | Deux recettes dans une seule boîte : brochettes bœuf fromage et brochettes de boulettes de poulet tsukune, pour faire goûter toute la table. |
| **Nems Poulet** (NOUVEAUTÉ) | Nems au poulet halal, croustillants, à cuire à la friteuse sans décongeler. Ne pas décrire l'emballage (sachet ou boîte selon le format). Spécialité d'inspiration vietnamienne : **ne pas les présenter comme japonais**. |

Ne rien ajouter qui ne figure pas sur la fiche (pas d'ingrédient « secret », pas de « recette de famille », pas de « marinade maison »).

### 5.3 Recettes : règles halal et ingrédients
- **Ingrédients du commerce courants**, trouvables en grande surface : riz, nouilles, vermicelles de riz, galettes, légumes frais ou surgelés, herbes (coriandre, menthe, ciboule), sésame, gingembre, ail, citron vert, sauce soja, vinaigre de riz, miel, sucre, mayonnaise, œufs, fromage frais, etc. Pas d'ingrédient introuvable ou de spécialiste.
- **Ne jamais parler d'alcool** (décision de la direction du 2026-12-15) : aucun article ne mentionne l'alcool, le mirin, le saké, le vin, la bière ni une sauce « sans alcool ». Évoquer ce sujet laisse entendre que les sauces Les Yakis Givrés pourraient en contenir, ce qui est faux et trompeur. Pas d'article sur la sauce yakitori « halal sans alcool », ni sur les « ingrédients à surveiller » de la cuisine japonaise. Les recettes n'utilisent que des ingrédients sans ambiguïté (sauce soja, vinaigre de riz, miel, sucre, gingembre, ail, citron…), sans commentaire sur leur composition. Le contrôle automatique bloque ces mots.
- **Aucune viande, charcuterie, gélatine ou bouillon non certifiés** : jamais de porc, lardons, jambon, gélatine animale. Si une recette demande un bouillon ou une viande, écrire « certifié halal ».
- En cas de doute sur un ingrédient (fromage, vinaigre, arôme), **choisis-en un autre** plutôt que d'expliquer.
- **Quantités** : en lettres et en mesures de cuisine (« deux cuillères à soupe », « un bol », « une poignée »). Pas de grammes, pas de millilitres.
- **Nombre de personnes** : en lettres (« pour quatre personnes »).
- Les brochettes Yakis Givrés sont l'élément central ou le complément de la recette. Leur cuisson se fait toujours « selon la fiche produit », avec le lien.
- Format d'une recette : H3 « Les ingrédients » (`<ul>`), H3 « La préparation » (`<ol>`), puis une astuce en `<p>` ou `<blockquote>`.

### 5.4 Contenus culturels autorisés (faits généraux et sûrs)
- **Yakitori** : « volaille grillée » en japonais ; brochettes grillées servies dans les izakayas et les stands de rue.
- **Tsukune** : boulettes de poulet hachées en brochette.
- **Kushiyaki** : terme général pour les brochettes grillées (viande, légumes).
- **Tare** : sauce sucrée-salée à base de sauce soja dont on nappe les brochettes.
- **Izakaya** : bar-restaurant japonais où l'on partage de petites assiettes.
- **Teriyaki** : méthode de cuisson et de laquage avec une sauce soja sucrée, souvent sur une pièce entière plutôt qu'en brochette.
- Nems : spécialité vietnamienne, souvent servie avec salade, herbes fraîches et sauce à tremper.
Rien d'autre comme « fait » sans certitude. Pas de date, pas de chiffre, pas d'anecdote.

---

## 6. Format technique

### 6.1 Champs à produire pour chaque article
1. `titre` : le H1, texte brut, 65 caractères maximum.
2. `description` : la description méta, texte brut, 140 à 160 caractères.
3. `slug` : en minuscules, sans accent, mots séparés par des tirets, 3 à 7 mots, basé sur le mot-clé (exemple : `accompagnement-yakitori-idees`). Unique.
4. `mot_cle` : le mot-clé cible.
5. `public` : `grand-public` ou `b2b`.
6. `produits_lies` : la liste des fiches liées (slugs de la section 2.2).
7. `corps` : le HTML de l'article (chapeau compris), selon 6.2.

Si le script de publication impose un autre format d'enveloppe (noms de champs, fichier JSON, en-tête), **suis le format du script**. Les règles de contenu de ce document restent valables.

### 6.2 Règles du HTML du corps
- **Balises autorisées uniquement** : `h2`, `h3`, `p`, `ul`, `ol`, `li`, `strong`, `em`, `a`, `blockquote`.
- **Interdit** : `h1` (le titre est ajouté par le gabarit), `img`, `figure`, `video`, `iframe`, `script`, `style`, `div`, `span`, `table`, `br`, `hr`, tout attribut `style`, `class`, `id`, `onclick` ou autre.
- Seul attribut autorisé : `href` sur `a`. Pas de `target`, pas de `rel`, pas de `title`.
- Liens internes en **chemins absolus commençant par `/`** (exemple : `/produits/yakitori-poulet.html`). **Aucun lien externe.**
- Le corps commence par le `<p>` du chapeau, puis le premier `<h2>`.
- Hiérarchie respectée : jamais de `h3` sans `h2` au-dessus.
- `strong` avec parcimonie (3 à 6 fois par article), pour les informations clés, jamais pour une phrase entière.
- Guillemets français « » avec espaces insécables. Apostrophe typographique (’) ou droite ('), mais la même dans tout l'article.
- HTML valide : chaque balise ouverte est fermée, rien en dehors des balises autorisées.

### 6.3 Exemple de squelette

```html
<p>Chapeau : deux ou trois phrases qui disent au lecteur ce qu'il va gagner. Le mot-clé y figure une fois.</p>
<h2>Premier intertitre utile</h2>
<p>…</p>
<h2>Une recette pour quatre personnes</h2>
<h3>Les ingrédients</h3>
<ul><li>…</li></ul>
<h3>La préparation</h3>
<ol><li>…</li></ol>
<p>Pour la cuisson des brochettes, suivez les indications de <a href="/produits/yakitori-poulet.html">la fiche de nos Brochettes Yakitori Poulet</a>.</p>
<h2>Questions fréquentes</h2>
<h3>Question réelle ?</h3>
<p>Réponse courte.</p>
<h2>Intertitre de fin, pas « Conclusion »</h2>
<p>Deux à quatre phrases. Pas de résumé.</p>
<p>Envie de goûter ? <a href="/#points-de-vente">Trouvez le point de vente le plus proche de chez vous</a>.</p>
```

---

## 7. Liste de vérification avant publication

Coche chaque ligne. **Une seule case non cochée = l'article n'est pas publié.** Corrige, puis recommence la liste depuis le début.

### Sujet et unicité
- [ ] J'ai lu la liste complète des articles déjà publiés.
- [ ] Le mot-clé cible vient de la banque de MAX et n'est utilisé par aucun article publié.
- [ ] Le titre, la description, le slug et l'angle ne sont pas des variantes d'un article existant.
- [ ] Le sujet ne fait pas partie des sujets écartés (section 3.4).
- [ ] L'article vise un seul public (grand public ou B2B), et son ton suit ce public.

### Structure
- [ ] Titre H1 : 65 caractères maximum, sans chiffre, mot-clé au début si naturel.
- [ ] Description méta : entre 140 et 160 caractères, avec le mot-clé.
- [ ] Chapeau de 2 à 3 phrases avec le mot-clé.
- [ ] 3 à 6 intertitres H2 utiles, aucun « Introduction » ni « Conclusion ».
- [ ] Corps entre 700 et 1 200 mots, sans remplissage.
- [ ] FAQ de 2 ou 3 questions, seulement si elle est utile.
- [ ] Conclusion avec appel à l'action : `/#points-de-vente` (grand public) ou `/#pros` (B2B).
- [ ] Au moins 2 liens vers des fiches produits pertinentes, avec les URL exactes de la section 2.2.

### Valeur
- [ ] L'article contient au moins deux apports réels (recette, astuce, comparaison, explication culturelle, plan d'action, conseil métier).
- [ ] Aucune phrase creuse, aucune répétition, aucun résumé final.
- [ ] Le mot-clé apparaît 2 à 4 fois dans le corps, sans répétition forcée.
- [ ] L'ouverture est différente de celle des derniers articles.

### Interdits
- [ ] Aucun nom d'enseigne, de magasin, de grossiste, de concurrent, de marque d'ingrédient, de restaurant ou de personnalité.
- [ ] Aucune mention de Poulet Satay, nems crevettes, gyoza, samoussa.
- [ ] Pas de « 170 points de vente en France », pas de « partout en France ».
- [ ] Pas de « 100 % halal » : seulement « Certifiés halal Achahada ».
- [ ] « Élaborés / fabriqués en France » toujours avec « viandes origine UE ».
- [ ] Aucun temps, aucune température, aucune puissance de cuisson ; renvoi à la fiche produit.
- [ ] Pour chaque produit cité, seuls les modes de cuisson validés (tableau 4.4). Bœuf Fromage = cru, poêle. Nems Poulet = friteuse.
- [ ] Aucun chiffre en dehors de « 170 » ; nombres écrits en lettres.
- [ ] Aucun prix, poids, nombre de pièces, statistique, date, heure ou année.
- [ ] Aucune allégation santé ou nutrition.
- [ ] Aucun superlatif ni promesse non prouvée.
- [ ] Aucune mention de l'IA ou d'une rédaction automatique.
- [ ] Aucun avis client, témoignage ou citation attribuée.
- [ ] Aucun fait historique précis ni anecdote invérifiable.
- [ ] Rien sur la politique, l'actualité, ni de débat religieux.
- [ ] Nems Poulet présentés comme nouveauté, jamais comme japonais, sans « 170 points de vente ».

### Recette (si l'article en contient une)
- [ ] Tous les ingrédients sont courants et halal.
- [ ] Aucune mention de l'alcool, du mirin, du saké, du vin ou de la bière (même pour dire « sans alcool »).
- [ ] Aucune viande, gélatine ou bouillon non certifiés halal.
- [ ] Quantités en lettres et en mesures de cuisine, sans gramme ni millilitre.
- [ ] Cuisson des brochettes : « selon la fiche produit », avec lien.

### Voix
- [ ] Vouvoiement du lecteur, « nous » pour la marque.
- [ ] Phrases courtes, paragraphes de 4 phrases maximum.
- [ ] L'article commence par le goût, une scène ou la question du lecteur, pas par l'entreprise.
- [ ] Le bénéfice client passe avant la caractéristique.
- [ ] Une seule énumération de trois mots.
- [ ] Aucun émoji, hashtag ou tiret cadratin.
- [ ] Aucune faute d'orthographe, de grammaire ou de typographie (accents sur les majuscules : « Élaborés », « À »).

### Technique
- [ ] Le corps n'utilise que : h2, h3, p, ul, ol, li, strong, em, a, blockquote.
- [ ] Aucun h1, img, script, style, div, span, table, ni attribut autre que `href`.
- [ ] Tous les liens commencent par `/` ; aucun lien externe, aucun `/en/` ni `/es/`.
- [ ] Les liens vers d'autres articles du blog pointent vers des articles réellement publiés.
- [ ] Le HTML est valide (toutes les balises fermées, hiérarchie h2 > h3 respectée).
- [ ] Le slug est unique, en minuscules, sans accent, avec des tirets.

---

## Passage de relais

- **MAX** : vérifier ces consignes côté SEO (longueurs, densité du mot-clé, règles anti-cannibalisation) et tenir à jour la liste des sujets écartés ou adaptés (section 3.4).
- **RAYAN / Studio Web** : aligner le contrôle automatique sur ces consignes. Points d'attention : la règle « tout chiffre bloque la publication » interdit les quantités de recette en chiffres (d'où la règle 4.7, nombres en lettres) ; ajouter à la liste noire les mots de la section 4 (allégations santé, superlatifs, « 100 % halal », « prêt en 5 min », URL `nems-crevettes` et `gyoza-poulet`, toute URL externe) ; fournir à la tâche la liste des articles publiés (titre, mot-clé, slug) avant chaque rédaction.
- **YANIS** : l'image de chaque article vient de la banque d'images du site, choisie par le gabarit, pas par le corps de l'article.
- **Direction / NAIMOU** : `voice.md` (2 novembre 2026) cite encore « 100 % halal », « prêt en 5 minutes », « 6 saveurs » et « Bestseller » comme formules permises. Ces consignes les interdisent, conformément aux décisions plus récentes (29/11 et 15/12/2026). `voice.md` est à mettre à jour.
- **NAIMOU** : relire un échantillon d'articles publiés chaque semaine et me remonter toute dérive pour corriger ces consignes.

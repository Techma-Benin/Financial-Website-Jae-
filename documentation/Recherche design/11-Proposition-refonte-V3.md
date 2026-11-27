# Proposition de refonte V3 · Jae O Financial

27 novembre 2026. Ce document est une proposition à valider. Aucun fichier de code n'a été modifié. Il fait suite au retour très critique sur la V2 (accueil, services, publications, contact et GH2 EDGE). Cette proposition repart des deux sites de référence, mesurés cette fois en mouvement, et non à partir de captures statiques.

**Règle de direction.** Primefold est le modèle à reproduire au plus près : structure des pages, rythme, taille du texte, survols, révélations au scroll, fond animé du dernier appel à l'action, pictogrammes animés et illustrations HTML. Datalign apporte trois choses précises : le **chargement du hero**, **l'identité visuelle** (clarté, photos lumineuses, sobriété) et le **footer**. Le brief de Jae fixe le contenu : « we are nice / behind the scenes, heavy lifting », « modern not wild », beaucoup de services sans surcharger l'accueil. [Note client](../Notes/First%20discussion%20with%20client%2026-11.txt) · [Primefold](https://primefold.ai/) · [Datalign](https://datalign.com/)

---

## 1. Ce qui ne va pas dans la V2, mesuré

| Problème signalé | Constat mesuré à 1 440 × 900 | Référence |
| --- | --- | --- |
| Le texte est énorme | Tous les H2 de l'accueil font **79 px** avec un interlettrage de **−5,1 px**. Le titre final fait 94 px. | Primefold : H2 en **48/56 px** avec **+0,96 px**, H1 en **64/72 px**. Datalign : H1 de 61 px, H2 de 48 px. Notre texte est donc **65 % plus grand**, et l'interlettrage très serré donne l'effet « affiche IA ». |
| La section n'entre pas dans l'écran | Avec des titres de 79 px et un paragraphe à côté, l'illustration ou les cartes sont repoussées sous la ligne de flottaison. | Sur Primefold, l'**eyebrow, le titre et le visuel** tiennent ensemble dans un écran (captures `primefold-accueil-parcours`). |
| Le hero ne charge pas comme Datalign | Image de 1 389 × 650 px, texte aligné à gauche, trois onglets « Perspective / Priorities / Decisions » sous l'image. Aucune animation d'entrée. | Datalign : l'image démarre **plein écran à environ 155 %**, puis se rétracte en **1,6 s** vers un cadre de **1 392 × 804 px**, avec 24 px de marge latérale, 72 px en haut pour la barre et un rayon de 16 px. Le texte **centré** apparaît ensuite avec un flou et une montée, puis la barre de navigation entre en fondu (section 3.1). |
| La barre de navigation | Opaque, toujours visible, sans changement d'état. | Demande de l'utilisateur : la barre **se cache au défilement vers le bas et réapparaît vers le haut**, en **pilule translucide floutée** comme celle de Primefold. |
| Les onglets du bas du hero | Ils imitent les panneaux de Primefold sans leur fonction : Primefold y change de **produit**, avec une scène et un titre différents. Chez Jae, ces onglets ne changent qu'un mot. | Les supprimer. La rotation d'images reste, avec un indicateur discret. |
| « Our approach » éclaté | La carte de dossier bleue, la liste de trois étapes et la flèche du dernier slide ne mènent nulle part. L'illustration est un bloc bleu avec des feuilles. | Primefold : un grand cadre sombre avec une **illustration HTML animée** : sources → assistant au travail → réponse, avec des points qui circulent sur les lignes. |
| Services | Le clic sur une carte fait descendre le détail dans une carte blanche séparée. Les trois cartes mènent à la même page. | Primefold : au **survol**, la carte s'élargit de **416 à 714 px** et ses voisines se réduisent à 267 px. Le résumé et le bouton « Explore » apparaissent **dans la carte**. Un clic ouvre directement la page. |
| Publications | Une seule des trois cartes a une image. La page index est mal composée. | Blog Primefold : grille de 4 colonnes. Chaque carte a une **vignette, une date, un titre et un auteur avec avatar**. L'article a un vrai gabarit éditorial (section 4.4). |
| Contact | Page avec un brouillon à copier, sans formulaire. | Contact Primefold : à gauche, titre, phrase et trois cartes de canal. À droite, un formulaire carte avec cinq champs (section 4.5). |
| GH2 EDGE et espace client | Page vide sans mise en forme. | Prévoir une page d'attente soignée : visuel, deux boutons centrés et une phrase d'explication (section 4.6). |
| Rendu « IA » | Bleu cobalt + encre, Instrument Sans serré, flèches ↗ partout, « 01 / 02 / 03 », filets fins. Ce sont les marqueurs génériques des sites générés. | Primefold n'a **aucune** flèche décorative. Il utilise des pastilles de couleur par produit, un **spinner braille** devant chaque eyebrow, des boutons qui **s'illuminent** au survol et des photos réelles partout. |

Captures de la V2 : [accueil](captures/v3/jae-v2-accueil.jpg) · [services](captures/v3/jae-v2-services.jpg)

---

## 2. Ce que font réellement les références (relevé en mouvement)

Méthode : Chromium à 1 440 × 900, enregistrement vidéo du chargement et du défilement, mesure image par image des boîtes et des styles calculés, survol programmé de chaque élément interactif, lecture du DOM livré par Framer (états initiaux des animations). Vidéos : [Datalign](captures/v3/datalign-hero-et-scroll.webm) · [Primefold](captures/v3/primefold-hero-et-scroll.webm). Les scripts de mesure sont dans [`outils/`](outils/).

### 2.1 Primefold

| Élément | Comportement mesuré | Capture |
| --- | --- | --- |
| Polices | Titres en **Stack Sans Headline 400**. Texte courant en **Inter 400/500**, 16 à 18 px. Les petits libellés utilisent ABC Favorit, une police payante. Les spinners sont en monospace. | — |
| Hero | Photo plein écran assombrie. Le texte est à gauche, avec un H1 de 64 px, une phrase de 18 px et deux pilules : une blanche et une translucide à 24 %. Quatre panneaux de produit en bas : le survol ou le clic change **la scène, le titre et les boutons ensemble**, et une barre de progression montre la rotation automatique. | [parcours](captures/v3/primefold-accueil-parcours.jpg) |
| Sortie du hero | Le contenu du hero monte à environ **40 % de la vitesse** du défilement. La section claire suivante, aux **coins supérieurs arrondis**, remonte par-dessus. Elle porte une bande de logos en défilement lent. | vidéo |
| Barre de navigation | Elle est fixe. Sur le hero, les liens sont blancs sur fond transparent. Hors du hero, elle devient une **pilule blanche translucide floutée** de 1 280 px de large avec des liens sombres. Elle ne se cache pas au défilement vers le bas : c'est une demande propre à Jae (section 3.2). | parcours |
| Eyebrow animé | Chaque section commence par un petit libellé gris, par exemple « Ask. Understand. Act. ». Il est précédé d'un **caractère braille qui tourne** (⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏), en monospace 16 px gris `#616161`. C'est le « spinner » remarqué par l'utilisateur. | DOM relevé |
| Illustration « How a question becomes a next move » | Cadre sombre de 1 280 px de large avec un dégradé teal et cuivre flou. À gauche, six puces de sources (Surveys, Reviews, Email…) reçoivent une coche teal l'une après l'autre. Des **lignes en coude** les relient à une fenêtre d'assistant. Des **points lumineux** circulent sur les lignes. La fenêtre affiche « Working… » puis des étapes qui s'ajoutent (« Reading 6 sources », « Analyzed 212 responses »…). Enfin, une ligne cuivre part vers un panneau de réponse qui se remplit. La boucle dure environ 6 s et elle est en **HTML/CSS**, pas en vidéo. | [illustration](captures/v3/primefold-illustration-question.jpg) |
| Cartes produits | Rail de 3 cartes de 416 × 560 px. Chaque carte a un en-tête clair avec une pastille de couleur, un corps sombre avec un visuel et un pied blanc avec un titre et deux lignes de texte. **Au survol**, la carte passe à 714 px et les autres à 267 px. L'en-tête affiche un statut (« Live today · CX · HR »), le pied montre le texte complet et un bouton « Explore ». La transition dure environ 300 ms. | [survols](captures/v3/primefold-survols-cartes.jpg) |
| Carrousel de témoignages | Grandes cartes photo de 1 280 px. Les cartes voisines débordent sur les bords. Elles portent une citation en H2, un nom, une fonction et le logo du client. Des flèches rondes et des points accompagnent la rotation. | parcours |
| « Built for every team » | Rail horizontal de cartes photo (métiers), avec un titre, une ligne de texte et une pilule « Explore XI › ». Des flèches de navigation sont placées en haut à droite. | survols |
| « Trust, built into every layer » | Section en deux colonnes. À gauche, trois engagements avec une barre verticale active. À droite, un visuel en **canvas** (WebGL). L'élément actif change pendant le défilement. | [CTA et trust](captures/v3/primefold-cta-shader-et-trust.jpg) |
| Résultats | Mosaïque de cartes photo. Chacune porte **un grand chiffre** (« 5x », « 150 customers », « 1 hour »), une phrase, un nom et le logo du client. | parcours |
| Dernier appel à l'action | Cadre noir arrondi de **1 280 × 388 px**. Le fond est un **canvas WebGL** : des traînées de lumière floues teal et cuivre bougent lentement, même quand le pointeur est immobile. Le titre est centré sur deux lignes, avec une phrase et **un seul bouton**. | CTA et trust |
| Boutons | Au survol, un **halo coloré** teal et cuivre apparaît sous la pilule. Il s'agit d'un petit canvas de 104 × 36 px par bouton. | [halo](captures/v3/primefold-bouton-halo.jpg) |
| Révélations au scroll | Les états initiaux relevés dans le DOM sont `opacity:0; translateY(20px)`, `filter: blur(5px)`, `translateX(±56px)` et `scale(0)` pour les pastilles. Seules les nouvelles sections apparaissent, avec un décalage d'environ 0,1 s entre les enfants. | DOM relevé |
| Footer | Bloc blanc arrondi qui **se soulève** au-dessus d'un **wordmark géant** « Primefold » révélé dessous. À gauche, une phrase de marque et un champ d'abonnement. Il compte 4 colonnes de liens et une ligne légale fine avec les icônes sociales. | parcours |

### 2.2 Datalign

| Élément | Comportement mesuré | Capture |
| --- | --- | --- |
| **Chargement du hero** | De **0 à 0,7 s**, l'écran est blanc. De **0,7 à 1 s**, la vidéo apparaît **plein cadre**, sans barre ni texte, à environ 155 % de sa taille finale (boîte de 2 227 × 1 286 px). De **0,5 à 1,8 s**, elle **se rétracte** de façon continue (ease-in-out) jusqu'à 1 392 × 804 px en x = 24, y = 72, avec un rayon de 16 px. De **1,8 à 2,6 s**, le titre centré apparaît avec un flou, une opacité qui monte et une légère montée, suivi de la phrase puis du bouton. Vers **2,3 s**, la barre de navigation entre en fondu. | [séquence](captures/v3/datalign-hero-sequence-complete.jpg) · [transition](captures/v3/datalign-hero-chargement.jpg) |
| Texte du hero | Le H1 fait 61 px sur deux lignes et 900 px de large, **centré**, placé dans la moitié basse de l'image (y = 484). La phrase fait 26 px sur 660 px de large, centrée. Un seul bouton pilule blanc de 259 px est centré. | séquence |
| Révélation du texte | 285 éléments démarrent à `opacity:0.001; translateY(20px)` : apparition **mot par mot** pour les titres (0,9 s) et **ligne par ligne** pour les paragraphes (0,4 s). Cette mesure a déjà été relevée dans la [note 08](08-Audit-V1-et-plan-de-refonte.md). | DOM relevé |
| Identité | Fond blanc, cartes crème ou gris très clair, photos lumineuses et naturelles, une seule couleur d'action (cyan), police Degular (payante), petits libellés en **monospace** (Chivo Mono, Fragment Mono). | [parcours](captures/v3/datalign-accueil-parcours.jpg) |
| How it works | La liste d'étapes reste fixe à gauche et l'étape active est mise en évidence. À droite, un grand panneau visuel change à chaque étape : questionnaire, mosaïque de visages, calendrier. | parcours |
| Footer | **Noir** plein. Il contient un badge de prix, trois colonnes (Discover, Learn, Compliance), le logo en blanc, les icônes sociales, une ligne légale et un **long texte réglementaire en monospace gris**. C'est le modèle du « footer réglementaire » demandé par Jae. | [contact et footer](captures/v3/datalign-contact-footer.jpg) |

---

## 3. Le système V3

### 3.1 Hero : chargement façon Datalign, comportement façon Primefold

1. **Chargement.** La première photo occupe tout l'écran à `scale(1.12)`, avec un recadrage plein cadre. Après environ 0,5 s, le cadre se **rétracte** en 1,2 à 1,4 s (`cubic-bezier(.65,0,.35,1)`) jusqu'à `inset: 72px 24px 24px` avec un rayon de 16 px, en même temps que l'image revient à `scale(1)`. On anime `clip-path` ou `transform`, jamais `width`/`height`, pour rester fluide.
2. **Texte.** Il est **centré**, dans la moitié basse. Le H1 fait 56–64 px (Stack Sans Headline 400) et 2 lignes au maximum. La phrase fait 18 px, sur 2 lignes au maximum, en blanc à 80 %. Deux pilules sont centrées : « Get in touch » en blanc et « See our approach » en translucide. Entrée : titre mot par mot (flou 8 px → 0, +20 px → 0, 0,9 s), puis la phrase, puis les boutons, décalés de 0,15 s chacun.
3. **Barre de navigation.** Elle entre en fondu à la fin de la séquence.
4. **Rotation.** Trois à quatre photos, avec **titre et phrase propres à chacune**, changent toutes les 7 s. Fondu enchaîné de 1,2 s et léger zoom lent (1,0 → 1,05) sur la photo active. Le titre sort vers le haut avec un flou et le suivant entre mot par mot. L'indicateur est discret : 3 ou 4 traits fins centrés sous les boutons, avec une progression qui se remplit. Le survol met en pause et le clic sur un trait change de scène. Il n'y a **plus** d'onglets « Perspective / Priorities / Decisions ».
5. **Après le chargement (Primefold).** Au défilement, le contenu du hero monte à 40 % de la vitesse. La section claire suivante, aux **coins supérieurs arrondis de 24 px**, remonte par-dessus.
6. **Mobile.** Même séquence, avec un recadrage vertical, un cadre en `inset: 64px 12px 12px` et un texte à 40 px.
7. **Mouvement réduit.** Le cadre est directement final, le texte est visible et il n'y a pas de rotation automatique.

### 3.2 Barre de navigation

- Sur le hero, elle est transparente, avec les liens et le logo en blanc. Les actions de droite sont « Client access » en pilule bordée et « Get in touch » en pilule blanche.
- Au défilement **vers le bas** au-delà de 120 px, elle **glisse vers le haut** (`translateY(-110%)`, 300 ms).
- Au défilement **vers le haut**, elle redescend sous la forme d'une **pilule centrée de 1 280 px maximum**, avec `background: rgb(255 255 255 / .72)`, `backdrop-filter: blur(16px) saturate(140%)`, un rayon de 14 px, une bordure `rgb(0 0 0 / .06)` et des liens sombres.
- Menus déroulants : Services liste les familles avec une ligne de description, comme le menu « Products » de Primefold. Le menu « Company » regroupe Who we are, Publications et Contact.

### 3.3 Typographie, couleurs, icônes

| Jeton | Proposition | Justification |
| --- | --- | --- |
| Titres | **Stack Sans Headline 400** (Google Fonts, licence OFL). H1 64/72 avec +0,02 em, H2 48/56 avec +0,02 em. Sur mobile, H1 40/48 et H2 32/40. | C'est la police exacte de Primefold, et elle est gratuite. Elle remplace Instrument Sans serré. |
| Texte | **Inter** 400/500, 16/24. Lede de 18/26. Libellés de 14 px. | Même couple que Primefold. |
| Eyebrows, chiffres et mentions légales | **Fragment Mono** 400, 12–13 px, en majuscules pour les mentions. | Rappel du monospace de Datalign et du spinner de Primefold. |
| Fond | `#FFFFFF` pour la page, `#FAF9F8` pour les sections douces, `#F4F2EE` pour les cartes. | Clarté de Datalign et blanc cassé de Primefold. |
| Encre | `#1C1C1C` pour le texte et `#616161` pour le texte secondaire. | Contraste de 15:1. |
| Panneaux sombres | `#17181A` | Cadres d'illustration, corps des cartes de service, CTA. |
| Accents | **Un accent par famille de service**, comme les pastilles de Primefold. Proposition : vert sapin `#2F7D6D`, bleu ciel `#3BA7D9` et sable cuivré `#C98A5B`. Ils servent aux pastilles, aux points animés, au halo des boutons et au shader du CTA. | Les couleurs différencient les services sans couleur d'action criarde. |
| Footer | **Noir** `#0B0B0C`, comme chez Datalign. | Demande de l'utilisateur. |
| Icônes | **Phosphor Icons**, graisse *Light* (licence MIT, dessinées par Helena Zhang et Tobias Fried). Pastilles carrées de 20 px colorées pour les familles. **Aucune flèche ↗ décorative**. Les liens utilisent « › » dans les pilules, comme chez Primefold. | Elles remplacent Majesticons et l'effet « kit IA ». |

### 3.4 Catalogue des effets à implémenter

| Effet | Où | Spécification |
| --- | --- | --- |
| Rétraction du hero | Accueil | Section 3.1. |
| Révélation de titre mot par mot | Chaque H1 et H2 | Flou 6 px → 0, translation +20 px → 0, 0,8 s, décalage de 0,04 s par mot, une seule fois à l'entrée dans la vue (seuil de 20 %). |
| Révélation de bloc | Paragraphes, cartes | Opacité 0 → 1, translation +20 px → 0, 0,6 s, décalage de 0,08 s entre les éléments frères. |
| Glissement latéral | Colonnes en deux parties | Translation ±56 px → 0, 0,7 s. |
| Spinner braille | Devant chaque eyebrow | Cycle `⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏` à 80 ms par image, en monospace gris. Il s'arrête hors de la vue et en mouvement réduit. |
| Halo de bouton | Boutons principaux | Au survol, un dégradé radial flou des accents apparaît sous la pilule (opacité 0 → 1, 250 ms) et suit légèrement le pointeur. Une version en CSS (`radial-gradient` + `filter: blur`) suffit, sans canvas. |
| Rail de cartes extensibles | Services | Section 4.1, bloc 4. Animation `flex-grow` : la carte active passe à 1,7 et les autres à 0,65, 300 ms. Le contenu supplémentaire apparaît en fondu à 150 ms. Le focus clavier produit le même effet. Sur mobile, tout est visible sans survol. |
| Illustration HTML animée | Démarche | Section 4.1, bloc 3. SVG pour les lignes, HTML pour les puces et les fenêtres. Les points circulent avec `offset-path` ou en suivant la longueur du tracé SVG. L'illustration démarre à l'entrée dans la vue et se met en pause hors de la vue. |
| Liste pilotée au scroll | Méthode, trust | La liste de gauche est fixe (`sticky`) et l'étape active est déterminée par la position. Le visuel de droite change par fondu enchaîné. C'est le modèle « How it works » de Datalign et « Trust » de Primefold. |
| Carrousel avec débordement | Témoignages et situations | La carte active est centrée et les voisines débordent sur les bords. Flèches rondes, glissement au doigt, défilement par aimantation. |
| Fond shader | Dernier appel à l'action | Section 4.1, bloc 8. Traînées de lumière lentes dans les accents, sur fond noir. |
| Footer qui se soulève | Toutes les pages | Le footer passe par-dessus un wordmark géant « Jae O Financial » fixé en dessous, révélé à la fin du défilement. |
| Barre de navigation masquée et réaffichée | Toutes les pages | Section 3.2. |

**Mouvement réduit :** chaque effet a un état final immédiat. Le shader affiche une image fixe, et le spinner et le carrousel sont arrêtés.

### 3.5 Bibliothèques (écrites par des humains, maintenues)

| Besoin | Choix | Pourquoi |
| --- | --- | --- |
| Base | **Astro** (on garde le dépôt) + Tailwind 4 | Pages statiques modulaires, déjà en place. |
| Animations au scroll, découpe de texte, timeline du hero | **GSAP 3** + **ScrollTrigger** + **SplitText** | Ces modules sont gratuits depuis 2025, y compris pour un usage commercial. C'est la référence des studios et l'outil le plus fiable pour la séquence du hero et le découpage mot par mot. |
| Défilement doux | **Lenis** (darkroom.engineering) | L'inertie douce que l'on ressent chez Primefold. Elle se désactive en mouvement réduit. |
| Fond animé du CTA | **@paper-design/shaders** (« Mesh Gradient » ou « Warp ») ou un fragment shader écrit sur mesure (environ 60 lignes de WebGL) | Ce sont des shaders d'auteur, prêts à l'emploi et légers, qui reproduisent les traînées de Primefold avec nos accents. |
| Carrousels | **Embla Carousel** | Léger, accessible, au doigt, avec un débordement naturel des cartes voisines. |
| Icônes | **Phosphor Icons** (Light) | Section 3.3. |
| Spinner | Liste `dots` de **cli-spinners** (sindresorhus) | Ce sont exactement les caractères braille utilisés par Primefold. |

Les composants HyperUI et Majesticons de la V2 sont retirés. Les effets du tableau 3.4 sont écrits en composants Astro propres, à partir de ces bibliothèques, sans gabarits générés.

---

## 4. Pages

### 4.1 Accueil : 9 blocs, environ 30 secondes de lecture

L'ordre suit le parcours Primefold, avec la séquence demandée par Jae (hero, expertise, services, FAQ, contact). Chaque bloc respecte **un eyebrow, un titre de 48 px sur 2 lignes au maximum, une phrase, puis un visuel**, le tout visible dans un même écran.

| # | Bloc | Contenu (copie de travail à valider) | Modèle exact |
| --- | --- | --- | --- |
| 1 | **Hero** | 3 ou 4 scènes. Exemple : « Calm advice. Serious groundwork. » / « One person who sees the whole picture. » Phrase : « Financial planning for the decisions that change what comes next. » Boutons « Get in touch » et « See our approach ». | Section 3.1 |
| 2 | **Bande de confiance** | Section claire aux coins arrondis qui recouvre le hero. On y place des **repères vérifiables** fournis par Jae : années d'expérience, désignations, domaines couverts, en Fragment Mono. Les logos de clients vont ici s'il en existe, sinon on supprime cette bande. | Bande de logos de Primefold |
| 3 | **Démarche (illustration HTML)** | Eyebrow « Listen. Untangle. Decide. » H2 : « How a question becomes a plan. » **Illustration animée** : à gauche, les « sources » d'un client (Income, Pension, Property, Taxes, Insurance, Family) reçoivent une coche. Les lignes mènent à un **dossier de Jae** qui affiche « Reviewing 6 documents… », « Modelled 3 scenarios », « Retirement date holds if… ». Une ligne cuivre part ensuite vers une **réponse** : « Your next step ». C'est la traduction directe du « heavy lifting behind the scenes ». | « How a question becomes a next move » |
| 4 | **Services (rail extensible)** | Eyebrow « One adviser. Different situations. » H2 : « Turn financial questions into clear decisions. » **Trois cartes**, une par famille de services, avec une pastille de couleur et une photo dans le corps sombre. Le titre et une ligne apparaissent au repos. Le survol élargit la carte et affiche le statut (« For individuals · Families »), deux lignes de texte et le bouton « Explore ». Le **clic ouvre directement** la page du service. Il n'y a plus de détail qui descend dans un bloc blanc. | Cartes produits |
| 5 | **Pour qui (rail photo)** | Eyebrow « Who we help ». H2 : « Built around your situation. » Rail de 4 à 6 cartes photo : *Approaching retirement*, *Business owners*, *Growing families*, *Inheritance & transitions*… Chacune a une phrase et une pilule « Explore › » vers l'ancre du service. C'est ce bloc qui permet de « montrer beaucoup de services sans surcharger ». | « Built for every team » |
| 6 | **Méthode et engagements (piloté au scroll)** | H2 : « Advice you can follow, step by step. » Liste fixe à gauche avec 3 ou 4 engagements (*Fiduciary mindset*, *Everything explained*, *Your data stays yours*, *One point of contact*). À droite, le visuel change à chaque étape. | « Trust » de Primefold et « How it works » de Datalign |
| 7 | **Publications** | Eyebrow « Perspective ». H2 : « Notes from the desk. » Trois cartes, **toutes avec une vignette**, une date, un titre et un auteur avec un avatar. Un lien « All publications › » en haut à droite. | Blog Primefold |
| 8 | **FAQ courte et CTA shader** | FAQ de 5 ou 6 questions en accordéon « + », en deux colonnes : titre à gauche, questions à droite, **sans lien dans les réponses**. Puis un cadre noir arrondi de 1 280 × 388 px avec un **shader animé**. Titre centré : « Bring us the decision. / We'll do the groundwork. » Une phrase et **un seul bouton centré** « Get in touch ». | CTA « Ask your data » |
| 9 | **Footer** | Section 4.7. | — |

Supprimés : le bloc « A little more perspective » dans sa forme actuelle, les flèches inactives, les liens ajoutés dans la FAQ, le pré-footer vert et le titre géant de 94 px.

### 4.2 Services : une page par famille, illustrée

Modèle : la **page produit Primefold XI**. [Capture](captures/v3/primefold-page-produit.jpg)

1. **Hero sombre en deux colonnes.** À gauche, la pastille de la famille, un H1 de 48 px, une phrase et deux pilules. À droite, une **fenêtre illustrée** : un exemple de dossier ou de question client, avec trois chiffres d'exemple marqués comme illustratifs.
2. **« From question to plan in a conversation »**, en 3 cartes illustrées : *Ask* (la question), *Understand* (un schéma orbital animé des sources), *Decide* (la recommandation).
3. **Liste typographique pilotée au scroll.** À gauche, « Who it's for » ; à droite, les prestations en grand texte gris, dont l'élément actif passe en noir au défilement. Exemples : *Retirement income planning*, *Tax-aware investing*, *Estate coordination*. C'est la meilleure façon de **montrer beaucoup de services** sans cartes.
4. **Ce que vous recevez**, en 4 cartes avec icône : livrables, rythme de suivi, documents, interlocuteurs.
5. Rail « Situations » en cartes photo, puis le CTA shader.

Avec trois familles, cela fait **trois pages** (`/services/planning`, `/services/decisions`, `/services/coordination`, noms à valider). La page `/services` devient une vue d'ensemble courte : le rail de l'accueil et la liste typographique de toutes les prestations.

### 4.3 Who we are

Modèle : **Company** de Primefold. [Capture](captures/v3/primefold-company.jpg)
Hero photo plein écran : architecture ou ville, avec le H1 « From the right question to the right decision. » à gauche. **Quatre cartes de chiffres translucides** sur la photo : année de fondation, territoire, années d'expérience, désignation. Ensuite « How we work » en 4 engagements avec icône, puis « Who you'll be working with » : portrait de Jae et de l'équipe en cartes photo, avec un nom et un rôle. On termine par le CTA shader.

### 4.4 Publications

Modèle : **Blog** et **article** de Primefold. [Index](captures/v3/primefold-blog.jpg) · [Article](captures/v3/primefold-article.jpg)
- **Index.** H1 court dans l’esprit de « Stay curious. », avec une phrase et un champ d'abonnement. Grille de 4 colonnes de cartes, toutes avec une vignette de couleur ou une photo, une date, un titre et un auteur avec un avatar.
- **Article.** Colonne de lecture de 720 px avec un titre de 40 px, un auteur, une date et une grande image de couverture. Intertitres de 28 px, texte de 17/27, des **visuels intégrés** (graphique, encadré « Key takeaway »), un bouton noir pleine largeur « Get in touch » en fin d'article, puis le CTA shader.
- Les **articles de la V2 ne sont pas conservés tels quels**. Il faut soit des textes fournis par Jae, soit trois articles de travail réécrits avec un vrai angle et une structure d'article (problème, exemple chiffré marqué comme illustratif, ce qu'il faut faire, quand consulter).

### 4.5 Contact

Modèle exact : **Contact** de Primefold. [Capture](captures/v3/primefold-contact.jpg)
- À gauche : eyebrow « Contact », H1 « Let's start with your question. », la phrase « Tell us what you're working on. A person will get back to you. », puis **trois cartes de canal** : e-mail, « Book a 20-minute call » et téléphone ou LinkedIn.
- À droite : une **carte formulaire**. Champs : name, email, phone (optionnel), topic (sélecteur avec les familles de services) et message. Case de consentement liée à la page de confidentialité et bouton pleine largeur. Gérer les états chargement, succès et erreur.
- Le bouton « copy draft » est supprimé. Envoi technique à choisir : Formspree, Web3Forms ou un e-mail transactionnel. Prise de rendez-vous possible avec Cal.com.

### 4.6 GH2 EDGE et Client access

Une page d'attente soignée, construite sur le modèle du CTA shader : hero sombre avec **fond shader**, eyebrow « GH2 EDGE », titre centré, une phrase d'explication fournie par Jae et **deux boutons centrés** (« Get in touch » et « Explore services »). Même gabarit pour Client access : « Client access is coming », avec le canal actuel. Ces pages ne doivent plus ressembler à une erreur.

### 4.7 Footer (Datalign)

Fond noir. À gauche : logo blanc, phrase de marque et champ « Stay in the loop » (repris de Primefold). Colonnes : *Services* (familles), *Company* (Who we are, Publications, Contact), *Clients* (Client access, GH2 EDGE) et *Legal* (Privacy, Disclosures). Ligne avec le copyright et les icônes sociales. **Bloc réglementaire en Fragment Mono gris, 11 px**. Le wordmark géant « Jae O Financial » apparaît sous le footer qui se soulève, en clair sur noir.

---

## 5. Médias nécessaires

Primefold s'appuie sur des **photos partout** : hero, cartes, métiers, études de cas, équipe. C'est ce qui manque le plus à la V2.

| Usage | Nombre | Brief photo |
| --- | --- | --- |
| Scènes du hero | 3–4 | Lumière naturelle, tons clairs et chauds comme chez Datalign. Situations réelles : couple à la retraite, entrepreneur, famille, rendez-vous de conseil. Zone calme au centre-bas pour le texte. |
| Cartes services | 3 | Une ambiance par famille, cohérente avec sa pastille de couleur. |
| Rail « Who we help » | 4–6 | Portraits en situation, au même cadrage vertical. |
| Who we are | 1 hero + portraits | Portrait réel de Jae à obtenir. En attendant, une photo d'architecture. |
| Publications | 1 par article | Photo ou vignette graphique aux couleurs des pastilles. |

Sources : Unsplash ou Pexels (photographes crédités dans `docs/sources.md`), à remplacer par les photos de Jae dès qu'elles sont disponibles.

---

## 6. Ordre d'implémentation proposé (après validation)

1. **Fondations.** Polices, jetons, barre de navigation masquée et réaffichée, footer noir qui se soulève, Lenis, révélations GSAP, spinner et halo des boutons.
2. **Hero.** Séquence de chargement et rotation. **Contrôle : vidéo comparée à côté de celle de Datalign, image par image, aux mêmes instants (0,7 s, 1,2 s, 1,8 s, 2,6 s).**
3. **Accueil, blocs 2 à 8**, dont l'illustration HTML et le CTA shader. Contrôle : chaque bloc comparé à sa capture Primefold à 1 440 et 390 px.
4. **Contact**, puis une **page service** complète. Les deux autres services ne seront dupliqués qu'après validation de la première.
5. Who we are, Publications (index et article), GH2 EDGE et Client access.
6. Vérifications : mouvement réduit, clavier, mobile à 390 px, LCP ≤ 2,5 s malgré le hero (première photo prioritaire, shader chargé seulement à l'approche).

Un livrable à la fois sur la branche, avec une vidéo de comparaison par étape plutôt que des captures.

---

## 7. Décisions à valider

1. **Primefold comme modèle principal** pour la structure et les effets, et Datalign pour le chargement du hero, l'identité claire et le footer noir. Confirmé par l'utilisateur, à garder tel quel ?
2. **Police Stack Sans Headline + Inter + Fragment Mono**, la même famille que Primefold. L'alternative est Instrument Sans, mais en 48 px avec un interlettrage normal.
3. **Accents par famille** (vert sapin, bleu ciel, sable cuivré) au lieu du bleu cobalt.
4. **Une page par famille de service** (trois pages) ou une seule page Services longue avec des ancres.
5. **Copie de travail.** Est-ce que je réécris les textes en anglais selon la structure ci-dessus, en les marquant comme provisoires, ou est-ce qu'on attend la matière de Jae (services, biographie, chiffres) ?
6. **Envoi du formulaire de contact** : Formspree ou Web3Forms (gratuit, sans serveur), ou e-mail du cabinet à fournir.

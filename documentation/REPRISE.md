# Reprendre Jae O Financial

> **27 novembre 2026 · V3 en préparation.** La V2 a été jugée insuffisante (texte trop grand, hero, services, publications, contact). La proposition de refonte, fondée sur un relevé en mouvement de Primefold et Datalign, est dans [11 · Proposition de refonte V3](Recherche%20design/11-Proposition-refonte-V3.md). Rien n’est implémenté avant validation.

La deuxième proposition est disponible dans `financial-website-jae/` sur la branche locale `design/premiere-vitrine`. Consulter le [relevé de la refonte](../financial-website-jae/docs/v2-design.md) et [l’aperçu local](http://127.0.0.1:4328/). Tout nouvel envoi sur GitHub demande l’accord explicite de l’utilisateur.

L’accueil comprend trois scènes photo, un dossier de décision qui évolue au défilement, des panneaux de services, un choix de publications, une FAQ et une invitation au contact. Chaque section peut être déplacée depuis [index.astro](../financial-website-jae/src/pages/index.astro). La direction utilise Instrument Sans, des surfaces claires, le bleu encre et le cobalt, avec des photographies créditées. [Crédits de la V2](../financial-website-jae/docs/sources.md#deuxième-proposition)

Pour relancer l’aperçu, lancer `npm run build`, puis `npm run preview -- --host 127.0.0.1 --port 4328` depuis le dépôt avec Node.js 24. Le mode de développement avec rechargement automatique utilise `npm run dev`.

## Historique de la première proposition

La V1 est identifiable par le commit `57a23a3`. Le [parcours comparatif](Recherche%20design/09-Parcours-comparatif-integral.md), le [film des interactions](Recherche%20design/captures/comparaison-parcours-mouvement.mp4) et le [premier plan de refonte](Recherche%20design/08-Audit-V1-et-plan-de-refonte.md) décrivent cet état. Les mesures suivantes concernent cette première proposition. [Accueil bureau](Recherche%20design/captures/jae-v1-accueil-bureau.jpg) · [Accueil mobile](Recherche%20design/captures/jae-v1-accueil-mobile.jpg)

## Décisions mises en œuvre

- La composition part de la note client, de Primefold et des panneaux de Datalign. Le dépôt contient les cinq photographies, les polices et les icônes utilisées. Replit reste une destination d’hébergement possible. La réalisation est indépendante du brouillon personnel de Jae. [Crédits et composants](../financial-website-jae/docs/sources.md) · [Étude Primefold](Recherche%20design/02-Primefold.md) · [Références client](Recherche%20design/01-References-client-et-secteur.md)
- L’accueil s’ouvre sur une scène de réunion. Il enchaîne avec la démarche, les trois panneaux des services, une sélection d’articles, la FAQ et le contact. Les panneaux réagissent au scroll et dévoilent le détail à la demande. Le cadrage mobile conserve les deux interlocuteurs. [Sections de l’accueil](../financial-website-jae/src/components/home/)
- Les onze pages sont compilées en HTML. L’ordre des sections, le catalogue des services et les articles s’éditent indépendamment. La note du 19 novembre à 16 h 03 contient la phrase « simple static page(s) i think that i can build, what is an add-on charge? » à la ligne 16. Le 24 novembre, Jae relie la modularité au besoin de changer de direction. Le périmètre d’une éventuelle interface d’édition reste à discuter. [Note client](Notes/First%20discussion%20with%20client%2026-11.txt)
- Le premier écran, les cartes et la FAQ s’appuient sur des structures HyperUI de Mark Mead. Les icônes proviennent de Majesticons et les polices sont Instrument Sans et Newsreader. Les recherches Aura, 21st.dev et Figma restent disponibles pour les variantes. [Registre des ressources de la version](../financial-website-jae/docs/sources.md) · [Bibliothèque pour les itérations](Recherche%20design/07-Bibliotheque-et-iterations.md)

## Vérifications réalisées

Le contrôle Astro/TypeScript a terminé avec zéro erreur, avertissement ou indication. Un build local isolé avec cache d’images vide et sitemap actif a pris **3,17 s au total**, hors installation des dépendances. Le test du domaine utilisait une origine réservée à la vérification. Les onze routes, leurs 282 liens et ancres internes, les sept entrées du sitemap et la désindexation de l’aperçu ont été vérifiés.

L’accueil a été testé en Chromium à 320, 390, 768, 1 000 et 1 440 pixels, les pages intérieures à 320, 390, 1 000 et 1 440 pixels. Les contrôles couvraient le débordement horizontal, le menu mobile et Échap, l’ouverture exclusive des services, le clavier dans la FAQ, le mouvement réduit et les trois issues de la copie du brouillon de contact. La prochaine mesure côté hébergement se fera sur la machine retenue.

## Points à valider avec Jae

1. Confirmer le nom à publier, les services réellement proposés et les clients concernés. Les trois thèmes et articles affichés sont des textes de travail. Les photos sont des illustrations d’ambiance. Demander les biographies, qualifications et preuves que le cabinet souhaite publier.
2. Confirmer la destination de « Say hello ». La page actuelle prépare et copie le message localement. L’envoi pourra être activé une fois le canal choisi.
3. Préciser la destination et le contenu de GH2 EDGE. Pour l’espace client, définir les comptes, droits d’accès, documents et flux Stripe ou PayPal. Les deux entrées de navigation mènent actuellement à des pages d’attente. [Périmètre évoqué par Jae](Notes/First%20discussion%20with%20client%2026-11.txt)
4. Valider les informations de confidentialité, les mentions réglementaires et le domaine. Configurer `SITE_URL` pour le build de publication lorsque les textes seront approuvés. [Configuration SEO](../financial-website-jae/README.md#référencement-au-déploiement)

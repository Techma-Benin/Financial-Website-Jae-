# Jae O Financial

Première proposition de vitrine en anglais pour Jae. L’accueil, les services, la présentation du cabinet, les publications et le contact sont prérendus avec Astro, TypeScript et Tailwind CSS 4. Le projet part de la discussion client et des références visuelles. Ses sources et ses photographies sont incluses dans le dépôt.

## Lancer le site

Utiliser Node.js 24 et npm 10.8.2 ou plus récent.

```sh
npm ci
npm run dev
```

La commande de développement recharge la page pendant les modifications. Pour un aperçu sur Replit, lancer `npm run dev -- --host 0.0.0.0 --port 4321`. Le projet se lance depuis un clone de ce dépôt.

```sh
npm run check
npm run build
npm run preview
```

Le site statique compilé se trouve dans `dist/`. Le budget de build est de 60 secondes hors installation. La durée sur la machine Replit de destination reste à mesurer.

## Modifier la vitrine

| Modification | Point d’entrée |
| --- | --- |
| Déplacer, retirer ou ajouter une section d’accueil | Modifier l’ordre des six composants dans [index.astro](src/pages/index.astro). Chaque section possède son fichier dans [components/home](src/components/home/). |
| Changer un service, sa photo ou ses questions | Modifier [editorial.ts](src/data/editorial.ts). Les trois premières entrées alimentent les panneaux de l’accueil. La page Services reprend la liste entière. Conserver l’identifiant pour préserver les liens existants. |
| Publier un article | Ajouter un fichier Markdown dans [content/publications](src/content/publications/). Le nom du fichier détermine l’URL. Le champ `order` règle l’ordre et `heroPick: true` désigne la lecture mise en avant dans le premier écran. |
| Ajuster la typographie, les couleurs et la navigation | Consulter [global.css](src/styles/global.css), [SiteHeader](src/components/SiteHeader.astro) et [SiteFooter](src/components/SiteFooter.astro). Les mises en page de l’accueil et des pages intérieures ont leurs propres feuilles de style. |
| Remplacer un visuel ou une icône | Remplacer la ressource dans [assets](src/assets/), vérifier les recadrages bureau/mobile et mettre à jour les [crédits](docs/sources.md). |

## Périmètre de la revue

Les trois sujets de services et les trois articles sont des propositions éditoriales pour rendre le parcours testable. Jae doit confirmer ses services, ses publics, ses qualifications et le nom commercial à publier. Les photos illustrent des situations de travail.

La page Contact prépare un texte dans le navigateur et peut le copier. Il reste à choisir le destinataire et le canal avant d’activer l’envoi. Les routes GH2 EDGE et Client site existent dans le menu. Le contenu de GH2 EDGE, les comptes clients, les permissions, les paiements et le dépôt de documents demandent un cadrage distinct. La page Privacy décrit le fonctionnement de cet aperçu. Les mentions applicables doivent venir du cabinet avant la mise en ligne.

## Référencement au déploiement

En prévisualisation, chaque page porte `noindex, follow`. Une fois les contenus approuvés, renseigner `SITE_URL` avec l’origine HTTPS définitive dans l’environnement du build. Astro émet alors les URL canoniques, les métadonnées de partage et le sitemap référencé par `robots.txt`.

Les quatre destinations encore provisoires sont listées dans [indexing.mjs](src/data/indexing.mjs). Retirer une route de cette liste quand son contenu ou son intégration est prêt. Le sitemap et la directive d’indexation de la page suivent ce même réglage.

La [fiche des sources](docs/sources.md) rassemble les composants d’origine, les licences et les choix de design pour les prochaines itérations.

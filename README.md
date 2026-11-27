# Jae O Financial

Socle de la vitrine publique avec Astro, TypeScript et Tailwind CSS. Les pages sont prérendues dans `dist/`.

## Développement

Utiliser Node.js 24 et npm depuis la racine du dépôt.

```sh
npm ci
npm run dev
```

Sur Replit, lancer l’aperçu de développement avec `npm run dev -- --host 0.0.0.0 --port 4321`. Le serveur de développement met à jour l’aperçu quand les fichiers changent.

```sh
npm run check
npm run build
npm run preview
```

Le build de la vitrine vise moins de 60 secondes sur Replit, hors installation des dépendances. Mesurer le temps avec les images et composants du site lorsqu’ils seront intégrés.

## Structure

- `src/pages/` contient les routes et l’ordre des sections de chaque page.
- `src/layouts/` contient la structure HTML commune.
- `src/styles/global.css` charge Tailwind et accueille les styles et variables partagés.

Dans un fichier `.astro`, préparer les données entre les délimiteurs `---`, puis écrire le balisage. Les styles propres à un bloc vont dans `<style>`. Les petites interactions navigateur utilisent un `<script>` dédié. Ajouter React ou Motion au moment d’intégrer un bloc qui en dépend.

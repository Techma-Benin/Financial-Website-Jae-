# Scripts de relevé des références

Scripts Playwright utilisés le 27 novembre 2026 pour mesurer Primefold et Datalign en mouvement. Lancer depuis un dossier hors du dépôt avec `node <script> …`. Le réseau doit autoriser `primefold.ai`, `datalign.com` et `framerusercontent.com`.

| Script | Usage |
| --- | --- |
| `shots.js <dossier> <largeur> <hauteur> nom=url …` | Captures écran par écran après défilement, pour déclencher les révélations. |
| `rec.js <dossier> <url> <px>` | Vidéo du chargement, d'un défilement vers le bas puis d'un retour vers le haut. Extraire les images avec `ffmpeg -i rec.webm -vf fps=8 f/%03d.jpg`. |
| `heroprobe.js` | Boîte du média du hero Datalign toutes les 100 ms (rétraction plein écran → cadre). |
| `pfprobe2.js` | Canvas WebGL de Primefold et structure de l'eyebrow avec spinner braille. |
| `pfinteract.js <dossier>` | Survols des boutons, cartes produits, rails, illustration animée et CTA shader de Primefold. |
| `appear.js <url>` | États initiaux des animations Framer (opacité, translation, flou) sous la ligne de flottaison. |

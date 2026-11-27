# Sources de la première proposition

## Direction visuelle

L’ouverture reprend de Primefold le principe d’une scène photographique sombre où le texte se lit immédiatement. L’image de réunion et son point de vue latéral donnent de la place au titre à gauche. Les accents en Newsreader italique distinguent la voix éditoriale du texte de navigation. Les rangées de Datalign ont guidé le passage de l’offre générale à trois sujets que l’on peut ouvrir individuellement. La FAQ à dévoilement progressif reprend le comportement que Jae avait relevé chez Creative Planning. [Primefold](https://primefold.ai/) · [Datalign](https://datalign.com/) · [Creative Planning](https://creativeplanning.com/)

Les panneaux s’inclinent légèrement à l’entrée dans la fenêtre lorsque le navigateur prend en charge les animations pilotées par le défilement. Le lecteur ouvre le détail par clic, au toucher ou au clavier et garde un lien direct vers le service. La préférence de mouvement réduit conserve une présentation fixe. Les textes restent dans le HTML initial.

## Composants, icônes et typographies

| Ressource d’auteur | Adaptation dans le projet | Origine |
| --- | --- | --- |
| HyperUI, Mark Mead | Composition du premier écran à partir de la bannière photographique, cadre de carte illustrée et structure HTML de la FAQ. Les couleurs, la grille, les recadrages et les mouvements sont adaptés à la vitrine. | [Bannière](https://github.com/markmead/hyperui/blob/25dbdea1c9612bc4143695a1dd39148f3f25c0a4/public/components/marketing-banners/3.html) · [Carte](https://github.com/markmead/hyperui/blob/25dbdea1c9612bc4143695a1dd39148f3f25c0a4/public/components/marketing-cards/2.html) · [FAQ](https://github.com/markmead/hyperui/blob/25dbdea1c9612bc4143695a1dd39148f3f25c0a4/public/components/marketing-faqs/2.html) · [MIT](licenses/hyperui.txt) |
| Majesticons Line, Gerrit Halfmann | Six pictogrammes SVG locaux pour les actions de l’accueil et de la navigation. | [Source des icônes](https://github.com/halfmage/majesticons/tree/c4b63e565fd03be0bdc9da578da1e52efbcd8856) · [MIT](licenses/majesticons.txt) |
| Instrument Sans | Police variable principale pour les titres, les libellés et le corps de texte. | [Projet Instrument](https://github.com/Instrument/instrument-sans) · [SIL Open Font License](licenses/instrument-sans.txt) |
| Newsreader, Production Type | Romain pour la signature et les textes éditoriaux, italique pour les mots accentués. | [Projet Newsreader](https://github.com/productiontype/Newsreader) · [SIL Open Font License](licenses/newsreader.txt) |

Les fichiers WOFF2 et SVG sont servis depuis le site. Les écrans, animations et fichiers graphiques de Primefold et Datalign restent des références d’observation.

## Photographies

| Fichier | Sujet et usage | Photographie |
| --- | --- | --- |
| `hero-office.webp` | Conversation à contre-jour devant des baies vitrées, ouverture de l’accueil. | [Werner Pfennig, Pexels 6950120](https://www.pexels.com/photo/6950120/) |
| `planning.webp` | Deux personnes examinant un ordinateur, sujet Financial planning et sélection des publications. | [Edmond Dantès, Pexels 4345109](https://www.pexels.com/photo/4345109/) |
| `consultation.webp` | Discussion autour de documents, sujet Coordination et présentation de la démarche. | [Anna Shvets, Pexels 3727509](https://www.pexels.com/photo/3727509/) |
| `architecture.webp` | Immeubles vus en contre-plongée, sujet Major decisions. | [Sean Pollock, fiche et licence](https://commons.wikimedia.org/wiki/File:Low_angle_view_of_skyscrapers.jpg) |
| `city.webp` | Deux personnes examinent un dossier en ville, introduction aux publications. | [Ketut Subiyanto, Pexels 4964768](https://www.pexels.com/photo/man-and-woman-in-formal-attire-looking-at-the-papers-4964768/) |

Les photographies de stock illustrent les situations évoquées. Lors d’une prochaine itération, un portrait ou une photographie des bureaux remis par le cabinet pourra prendre la place d’une scène d’ambiance. Les images sont stockées en WebP et Astro en génère plusieurs largeurs au build. [Licence Pexels](https://www.pexels.com/license/)

## Deuxième proposition

Le [relevé des choix de la V2](v2-design.md) décrit les interactions développées pour Jae et les limites de l’aperçu. Instrument Sans assure désormais toute la hiérarchie typographique. Les photographies et les icônes créditées ci-dessus sont réutilisées. Le dossier de décision est composé en HTML et CSS.

| Fichier | Sujet et usage | Photographie |
| --- | --- | --- |
| `near-window.webp` | Deux personnes devant un ordinateur près d’une baie vitrée, scène Priorities. | [Pexels 3865843](https://www.pexels.com/photo/3865843/) |
| `work-table.webp` | Conversation autour d’une table éclairée, scène Decisions. | [Pexels 6248968](https://www.pexels.com/photo/6248968/) |
| `street-conversation.webp` | Deux personnes en conversation dans la rue, publication mise en avant. | [Pexels 4963375](https://www.pexels.com/photo/4963375/) |

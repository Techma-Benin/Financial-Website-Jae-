# Jae O Financial · direction proposée pour le site

Recherche et cadrage du 26–27 novembre 2026. [Point de reprise](../REPRISE.md)

## Le parti pris

**Un accueil éditorial qui montre le travail derrière chaque service.** Ouvrir sur une idée claire, un contact visible et une photographie réelle. Faire ensuite comprendre l’expertise et l’étendue de l’offre avec quelques panneaux que l’on parcourt naturellement. Le détail distinctif est une carte à deux faces. La première présente une situation reconnue par un prospect. La seconde, ouverte sur demande, montre ce que Jae fait dans cette situation. Cette structure explique le « heavy lifting » dont il parle et laisse la place à beaucoup de services sans les lister tous à l’accueil. [Note client](../Notes/First%20discussion%20with%20client%2026-11.txt)

Primefold donne le rythme visuel. Son ouverture associe une image de situation, un grand titre, un bouton principal et des panneaux. À l’écran, le contraste entre le hero sombre et les sections claires rend la suite facile à parcourir. Datalign apporte une façon d’associer une idée à un visuel dans des rangées modulaires. Creative Planning apporte le principe d’une réponse courte dans le contexte de la page. Ritholtz montre comment placer les personnes et les publications derrière le discours d’expertise. Leur secteur oriente les exemples de structure. Les services, les audiences et les preuves de Jae restent à établir avec sa matière. [Primefold](https://primefold.ai/) · [Datalign](https://datalign.com/) · [Creative Planning](https://creativeplanning.com/private-wealth-management/taxes/) · [Ritholtz](https://www.ritholtzwealth.com/)

En complément, Mercury rend visibles les portes d’entrée « offre », « à qui cela s’adresse » et « ressources ». Wealthsimple distingue la connexion d’un client existant du démarrage d’une nouvelle relation. Ces deux repères soutiennent une navigation qui offre à Jae un lien **Client site** séparé du contact prospect, avec un menu public de taille raisonnable. [Mercury](https://mercury.com/) · [Wealthsimple](https://www.wealthsimple.com/en-ca/invest)

## L’accueil, dans l’ordre de lecture

| Bloc | Contenu et action | Comportement envisagé |
| --- | --- | --- |
| En-tête | Logo vers l’accueil, Services, Publications, Who we are, GH2 EDGE. Client site en lien distinct. « Say hello » est l’action principale et ouvre la page Contact. Libellés provisoires en anglais, à valider avec Jae. | Lors de la lecture, un fond sobre et opaque rend la navigation lisible au-dessus des sections. Sur mobile, un menu compact donne accès aux mêmes destinations. |
| Ouverture | Un titre qui nomme la clientèle ou la situation traitée, une phrase qui précise l’aide apportée, puis « Say hello » et « Explore services ». Une photo documentaire montre Jae ou une situation de travail pertinente. | Composition asymétrique. Le texte est sur aplat sombre, la photo est cadrée à côté et plus bas sur mobile. Une lisière ou un cadre légèrement décalé donne de la profondeur avec un visuel fixe. |
| Expertise | Un portrait ou un détail du travail, l’expertise formulée en une phrase et un fait vérifiable. Lien vers Who we are. Si un bon article existe, il peut servir de preuve et rejoindre ce bloc. | Un seul panneau clair, lisible en défilement normal. La vue étroite conserve l’ordre titre, preuve, lien. |
| Aperçu des services | Trois familles au départ si l’inventaire le justifie. Pour chacune, une situation et une phrase courte visibles, un contrôle « How we help » qui dévoile la démarche et un lien vers la famille correspondante dans Services. | Sur grand écran, une colonne pour le contenu et un cadre visuel qui accompagne la progression sur la seule section. Une légère rotation puis une ouverture sur action volontaire donnent l’effet de carte. Sur mobile, une liste de panneaux et une ouverture juste sous le titre. |
| FAQ et contact | Quatre à six questions approuvées qui aident à savoir si l’offre convient et à quoi ressemble un premier échange. Une seule invitation finale à la même page Contact que le hero. | Accordéon simple. Le contact intermédiaire de la liste du client est absorbé dans le bloc final, afin de garder une fin de page plus courte. |
| Pied de page | Navigation secondaire, contact, espace client, politique de confidentialité et mentions approuvées. | Composant commun aux pages publiques. |

La carte est le point à essayer en premier lorsque le contenu de trois familles est disponible. Le défilement normal amène chaque famille et peut faire changer le cadre visuel. Le bouton ouvre ou referme la précision au clic, au toucher et au clavier. Les intitulés, descriptions courtes et liens vers Services restent toujours affichés. Le survol ne sert qu’à signaler l’interactivité, par exemple un changement de bordure et une légère élévation. Le focus se voit de façon distincte. Avec mouvement réduit, le cadre devient fixe et le détail apparaît instantanément. [Modèle WAI pour l’accordéon](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) · [Guide des animations de web.dev](https://web.dev/articles/animations-guide)

## Arborescence et contenu à réunir

| Destination | Contenu minimum pour une première version publiable |
| --- | --- |
| Accueil | La proposition de valeur, les familles de services et une preuve issue de Jae. Un contact approuvé. |
| Services | Une page avec ancres partageables. Par famille, une situation, les personnes concernées, la prestation, la démarche et le livrable. Un détail justifie une page propre quand il dispose d’un contenu substantiel ou répond à une intention distincte. |
| Publications | Un index avec titre, auteur, date et sujet. Chaque publication a sa propre adresse. Prévoir une sélection à l’accueil lorsqu’un texte concret est prêt. |
| Who we are | Personne ou équipe, parcours vérifié, façon de travailler, photographie et qualifications que Jae souhaite afficher. |
| Say hello to us | Un court formulaire ou le canal que Jae choisit. Exemple de base à confirmer avec lui : nom, réponse par courriel, motif et message. Une destination commune pour les appels au contact. |
| Client site | La note prévoit paiement Stripe/PayPal et dépôt de fichiers. L’architecture du site lui réserve un lien séparé. Avant de définir le parcours, confirmer ce qui est payé, les modalités, les utilisateurs qui y accèdent, les documents attendus et les personnes qui doivent y avoir accès. |
| GH2 EDGE | Entrée de premier niveau demandée. Confirmer le libellé public, la destination et le contenu avant mise en ligne. Si le second mandat se confirme, le cadrer indépendamment. |
| Mentions et confidentialité | Identité commerciale, territoire d’activité et textes à faire confirmer par Jae pour le pied de page. |

**Données métier à confirmer lors de la revue.** Demander une phrase du type « Nous aidons [public réel] à [résoudre telle situation] grâce à [prestation réelle] », puis le descriptif de trois services, une preuve et un sujet de publication. Rédiger une copie de travail à partir de la note pour le premier aperçu. Confirmer cette matière avec Jae lors de la revue. Les sites américains orientent la présentation, sans établir une localisation ou un statut pour Jae. [Note client](../Notes/First%20discussion%20with%20client%2026-11.txt) · [Analyse des références métier](01-References-client-et-secteur.md)

**Modularité du site.** Créer un projet neuf avec Astro, TypeScript et Tailwind CSS. Garder un inventaire commun de services, des modules d’accueil ordonnables et des collections Markdown pour les articles. Les ressources HTML et React peuvent cohabiter, avec des interactions ciblées. Concevoir les composants de la vitrine pour le projet. Replit reste une option pour l’hébergement. Le portail client se cadre séparément. [Note client](../Notes/First%20discussion%20with%20client%2026-11.txt) · [Stack et Replit](06-Stack-et-Replit.md)

## Direction visuelle et choix de composants

| Choix | Règle proposée et source |
| --- | --- |
| Rythme | Garder le passage fort d’une ouverture sombre à un corps de page clair, et l’alternance de grands cadres et de bandes plus aérées. Limiter la photo grand format et les changements de fond à quelques points de lecture. [Primefold](https://primefold.ai/) |
| Couleurs | Base de travail à évaluer sur le premier aperçu. Encre bleutée #14222B pour l’ouverture, blanc minéral #F5F4F0 pour le fond, #17242B pour le texte, blanc pour les cartes, #D9DEDD pour les filets et vert profond #1C614F pour les actions sur fond clair. Dans le hero, bouton blanc et texte encre. Le texte courant sur fond clair atteint 14,4:1, le blanc sur bouton vert 7,3:1 et le blanc sur aplat sombre 16,2:1. Ces rapports portent sur les aplats. [Critère de contraste W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Typographie | Instrument Sans comme premier essai. Newsreader avec Source Sans 3 donne une variante éditoriale. ABC Diatype offre une variante payante. Comparer les trois sur le même contenu, à 1 440 et 390 px. [Spécimens, réglages et licences](05-Selection-et-variantes.md#typographie) |
| Surfaces | Bords fins et coins peu arrondis, autour de 12 px pour les cartes. Ombre courte concentrée sur le cadre de la photo ou la carte active. Les trois rangées de services partagent les mêmes proportions et la même grille. [Primefold](https://primefold.ai/) · [Datalign](https://datalign.com/) |
| Médias | Pour le premier aperçu, choisir des photos réelles d’ambiance auprès de photographes identifiés. Intégrer un portrait ou une photo du cabinet après validation avec Jae. Les cartes partent d’un document autorisé ou d’une situation réelle. Une forme de Pawel Olek peut donner du relief si elle soutient l’explication. Essayer Majesticons Line pour les contrôles, avec Iconoir Regular et Radix Icons comme autres options. [Sélection de médias et d’icônes](05-Selection-et-variantes.md#photographies-illustrations-et-icônes) |
| Animation et retour d’action | Concentrer le mouvement de défilement sur le cadre de services. Donner aux boutons un curseur pointeur et un survol qui change franchement leur apparence, avec des états pressé et focus visibles. Pour toute attente asynchrone, afficher dès l’action un indicateur de chargement accompagné d’un libellé. Tester une transition autour de 120 ms au survol et 200–250 ms à l’ouverture. [Guide des animations de web.dev](https://web.dev/articles/animations-guide) · [États annoncés selon W3C](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) |
| Composants | Partir du hero photographique Preline, des panneaux et de la FAQ HyperUI. Les blocs éditoriaux de 21st.dev donnent des variantes React. Les kits Preline, Relume et Untitled UI proposent des alternatives de maquette. Aura et Scrolltide donnent des repères de rythme et de mouvement. [Inventaire initial](05-Selection-et-variantes.md#blocs-à-assembler) · [Bibliothèque complémentaire](07-Bibliotheque-et-iterations.md) |

## Variantes étudiées

- **Accueil cinématique avec plusieurs scènes plein écran.** Très proche du premier effet de Primefold. Chaque scène demande un média convaincant et une proposition métier. Le contact et l’identité de Jae risqueraient de changer de place ou de sens au cours de la lecture. Le cadrage fixe proposé conserve le meilleur de cette piste, avec une ouverture facile à éditer. [Primefold](https://primefold.ai/)
- **Catalogue de services en rangées visibles.** Bonne alternative si l’offre se révèle large et difficile à réduire à trois familles. Les descriptions sont immédiatement accessibles et le mouvement peut être limité à une image. Cette solution est aussi le repli pour mobile. [Datalign](https://datalign.com/) · [Grille Aura](https://www.aura.build/component/24497)
- **Accueil et FAQ en une seule page longue.** Pertinent pour répondre à des questions sans multiplier les sous-pages. Si Jae a des articles ou des services qui méritent d’être partagés directement, l’index et les ancres du plan proposé gardent les accès directs. [Creative Planning](https://creativeplanning.com/private-wealth-management/taxes/)

## Validation à la prochaine étape

Le premier montage utile serait un écran d’ouverture et **une seule rangée de service** avec la copie de travail et des photos réelles. Elle doit rester compréhensible avec le mouvement désactivé. Examiner la présence des liens quand l’animation se charge, le focus, l’ouverture par toucher et au clavier, le redimensionnement, la stabilité du contenu et le contraste. Comparer une version sans effet à la version animée sur ordinateur et mobile ralenti, en mesurant le coût du JavaScript et des médias. Sur un appareil modeste, parcourir plusieurs fois la section, changer de page et revenir, puis vérifier si la mémoire continue à monter. Retenir un bloc isolé avant d’envisager une scène avec vidéo ou WebGL. Les seuils usuels de terrain sont LCP ≤ 2,5 s, INP ≤ 200 ms et CLS ≤ 0,1 au 75e percentile. Ce sont des objectifs pour le futur site, pas des mesures des démos. [Core Web Vitals](https://web.dev/articles/vitals) · [Animation et mouvement réduit](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

## Notes de recherche

- [01 · Références client et secteur](01-References-client-et-secteur.md)
- [02 · Primefold, structure et interactions](02-Primefold.md)
- [03 · Composants et médias](03-Composants-et-medias.md)
- [04 · Aura, fiches vérifiées et limites](04-Aura.md)
- [05 · Sélection de ressources et variantes à assembler](05-Selection-et-variantes.md)
- [06 · Stack, SEO, Replit et portail](06-Stack-et-Replit.md)
- [07 · Kits Figma, nouveaux composants et matrice d’itérations](07-Bibliotheque-et-iterations.md)
- [Point de reprise pour une nouvelle discussion](../REPRISE.md)

La recherche visuelle s’appuie sur les pages officielles, leurs démonstrations et la documentation des bibliothèques. La recherche par styles dans Refero a renvoyé un abonnement inactif. La méthode de comparaison et les guides de son skill ont servi à structurer les choix, avec les sites publics et les observations navigateur comme preuves.

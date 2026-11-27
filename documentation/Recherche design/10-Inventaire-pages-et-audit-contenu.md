# Inventaire des pages et audit du contenu

Revue du 27 novembre 2026. Analyse des fichiers du site et de la discussion client, avant toute correction du code. Les recommandations ci-dessous sont des propositions à discuter, pas des décisions validées par le client.

## Intention de la revue

Le résultat actuel reste insuffisamment abouti selon le retour utilisateur : trop de liens, une impression de texte dispersé, un layout peu propre et des destinations presque vides. La priorité est de clarifier et corriger le contenu avec l'utilisateur avant de reprendre l'implémentation. Cette revue ne constitue pas un nouvel audit visuel exhaustif du rendu.

Les deux références retenues par l'utilisateur sont [Primefold](https://primefold.ai/) et [Datalign](https://datalign.com/). Primefold fournit une direction de présentation ; Datalign est une référence partagée initialement par le client. Le nom exact dans la discussion est Datalign, et non « Data Line ».

## Ce que le client a demandé

Source : [première discussion client](../Notes/First%20discussion%20with%20client%2026-11.txt).

- Six destinations initiales : accueil, services, publications/articles, espace client, présentation et contact « Say hello to us ».
- Espace client avec paiements Stripe/PayPal et dépôt de fichiers ; fonctionnement à préciser.
- Pied de page global pour les informations réglementaires et la confidentialité.
- Ajout explicite de GH2 EDGE au menu ; périmètre et contenu à préciser.
- Présenter une offre étendue sans surcharger l'accueil, notamment avec des « flipcard scrollart ».
- Donner une impression d'accessibilité tout en montrant une expertise approfondie en arrière-plan.
- Exploiter les rangées multi-panneaux de Datalign et les réponses dépliables observées chez Creative Planning.
- Conserver une construction modulaire, « modern not wild ».
- Séquence d'accueil provisoire : hero, expertise, services au défilement, contact simple, FAQ, contact. Le client lui-même envisage de l'alléger.

## Inventaire : 11 pages

Le total vient des six destinations initiales, de GH2 EDGE, de la confidentialité et de trois articles individuels. Les ancres de services ne sont pas des pages supplémentaires. Le nombre de pages seul n'explique donc pas les difficultés de navigation.

| Page et route | Rôle attendu | Contenu actuel | Évaluation |
| --- | --- | --- | --- |
| Accueil `/` | Présenter le cabinet, donner confiance, montrer l'expertise et orienter vers les services et le contact. | Hero tournant, méthode, trois sujets, publications, FAQ, invitation finale. | Structure globalement compatible avec le brief, mais nombreux renvois vers des contenus faibles ou provisoires. L'expertise repose surtout sur une méthode générique. |
| Services `/services/` | Expliquer l'offre réelle, les publics, les besoins traités et les résultats ou livrables de l'accompagnement. | Financial planning, Major decisions, Coordination : explications, questions de départ et liens vers les articles. | Des thèmes de conversation plutôt qu'un catalogue de prestations. On comprend peu ce que l'on confie concrètement à Jae. |
| Présentation `/about/` | Répondre à « Who we are » et établir la crédibilité de la personne ou de l'équipe. | Photo illustrative, philosophie et méthode en trois étapes. Libellé du menu : Our approach. | Absence de parcours, qualifications et présentation de l'équipe. Répète la méthode de l'accueil. |
| Publications `/publications/` | Rassembler les contenus et rendre l'expertise accessible. | Un article mis en avant et deux autres articles. | Rôle clair ; valeur conditionnée à la qualité et à la validation des textes. |
| What a financial plan needs to answer `/publications/what-a-plan-needs-to-answer/` | Apporter un éclairage sur la planification. | Priorités, hypothèses et moment de revoir le plan. | Proposition courte et générale ; faible démonstration d'une expertise distinctive. |
| Before a big financial decision `/publications/before-a-big-financial-decision/` | Préparer une décision importante. | Comparer les options, rendre les incertitudes visibles et documenter un choix. | Compréhensible mais peu spécifique à Jae. |
| A better conversation with your advisers `/publications/a-better-conversation-with-your-advisers/` | Faciliter la coordination entre conseillers. | Préparer une synthèse commune et suivre les questions ouvertes. | Sujet pertinent, mais la valeur propre de Jae dans cette coordination reste à expliquer. |
| Contact `/contact/` | Permettre une prise de contact effective. | Zone de texte et copie d'un brouillon local ; coordonnées annoncées comme manquantes. | Aucun message transmis. Les CTA Get in touch aboutissent à une impasse fonctionnelle. |
| Espace client `/client-site/` | Accès client, paiements et transmission de documents selon le périmètre convenu. | Client access is pending et invitation à utiliser le canal habituel. | Page d'attente ; aucun accès, paiement ou dépôt disponible. |
| GH2 EDGE `/gh2-edge/` | Porter l'entrée explicitement demandée et expliquer cette offre ou initiative. | Message de préparation, liens vers Services et Publications. | Présence au menu conforme ; aucune explication de GH2 EDGE. |
| Confidentialité `/privacy/` | Porter la politique de confidentialité et les informations officielles appropriées. | Deux blocs sur le brouillon local et les informations client. | Description de l'aperçu, pas le contenu de confidentialité et de mentions attendu pour la version finale. |

Le [README du projet](../../README.md) indique explicitement que les trois sujets de services et les trois articles sont des propositions éditoriales à valider. Ils ne doivent pas être traités comme une offre ou une parole approuvée par Jae. Les photos sont illustratives.

## Cohérence avec les références

Les analyses précédentes sont conservées dans [Primefold](02-Primefold.md) et [Références client et secteur](01-References-client-et-secteur.md). Les pages publiques des deux références ont aussi été consultées lors de cette revue.

- **Primefold** : promesse, démonstration concrète puis offres identifiables. Le site Jae reprend une démonstration de méthode, mais manque d'éléments propres au cabinet pour lui donner de la substance. La référence guide la présentation ; elle ne définit pas l'offre de Jae.
- **Datalign** : présentation progressive du service et action centrale identifiable. Son métier de mise en relation avec des conseillers diffère de celui que Jae doit confirmer. Adapter les principes de présentation au cabinet sans importer son modèle commercial.
- **Brief client** : réduire la surcharge et dévoiler les détails dans leur contexte. Une réponse courte dépliable peut éviter un changement de page sans valeur ajoutée.

## Diagnostic sur les liens et les répétitions

Le problème principal est le faible gain d'information après certains clics : l'accueil expose une méthode, la présentation répète cette méthode, les services proposent des questions et les articles développent ces mêmes questions. Le vocabulaire est cohérent, mais l'identité, l'offre et les preuves d'expertise restent insuffisamment concrètes.

Exemples observés dans les composants de l'accueil :

- Le hero, l'en-tête, l'invitation finale et le footer renvoient au contact ; la FAQ y renvoie également. La répétition d'une action principale peut être utile, mais sa destination doit fonctionner.
- Les trois panneaux de services renvoient chacun vers une ancre de la même page Services ; un lien global vers Services s'ajoute à ces liens.
- Les publications proposent trois liens d'articles et un lien vers l'index, également présent dans la navigation.
- Chaque réponse de FAQ contient un lien supplémentaire, alors que le client souhaitait notamment obtenir des réponses sur place.
- Les entrées GH2 EDGE et Client access sont répétées dans la navigation et le footer malgré leur état d'attente.

Ces exemples décrivent les sources du sentiment de multiplication des liens ; ils ne constituent pas un comptage des liens visibles à une largeur d'écran donnée.

## Ordre de travail proposé, à discuter

1. Clarifier **Services** : offre réelle, publics, besoins, périmètre et livrables. Faire confirmer les trois familles actuelles ou les remplacer.
2. Clarifier **Who we are** : identité, parcours, qualifications et preuves autorisées. Distinguer ces contenus de la simple description de méthode.
3. Revoir l'accueil section par section à partir de ces contenus : promesse, expertise, aperçu des services, utilité des publications, FAQ et contact.
4. Pour chaque lien, préciser ce que sa destination apporte. Conserver sur place les réponses courtes et éviter les renvois sans information supplémentaire.
5. Définir la présentation des destinations provisoires, notamment GH2 EDGE et l'espace client, en respectant les demandes explicites du client.
6. Définir un vrai canal de contact et obtenir les contenus de confidentialité et de mentions avant publication.
7. Transformer ensuite les décisions éditoriales en changements de code. Aucune de ces propositions n'est encore une décision d'implémentation.

## Copie documentaire

Le dossier `documentation` a été copié depuis le dossier parent dans le dépôt sur la branche `docs/audit-contenu-et-references`. Les documents et captures préexistants sont conservés dans cette copie. Le dossier source extérieur au dépôt n'a pas été déplacé ni modifié. Ce fichier ajoute la présente revue à la copie versionnée.

# 01 — Sprint 01 : cadrage et exigences

## Synthèse

S01 a produit un **socle documentaire** : une référence officielle, une lecture des écarts, une matrice de traçabilité et un paquet de décision. Il n’a ni développé ni testé la plateforme. Les 36 exigences ont été reliées aux 36 scénarios T13, mais tous ces scénarios sont restés **NON EXÉCUTÉS**. Les livrables archivés portent le statut « soumis / en attente de revue humaine » ; aucune revue n’est transformée ici en approbation technique.

## Mandat et sous-étapes

Le sprint est organisé en quatre sous-sprints et quatre livrables conservés dans [`Livrables-SS-01/`](../../Sprints/Sprint-01/Livrables-SS-01/).

| Sous-étape | Travail documenté | Source |
|---|---|---|
| S01.1 | Établir l’état de référence, la chronologie et le registre des décisions attestées vs. ouvertes. | [État et décisions](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-1-ETAT-DECISIONS.md) |
| S01.2 | Examiner le cahier officiel v3 et distinguer les écarts documentaires des exigences de réalisation futures. | [Revue du cahier](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-2-CAHIER-ECARTS.md) |
| S01.3 | Relier 36 exigences à 36 scénarios T13 et noter les critères négatifs ainsi que les seuils encore à définir. | [Matrice](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-3-MATRICE-EXIGENCES.md) |
| S01.4 | Assembler les décisions, réserves et questions à transmettre à S02. | [Paquet de décision et bilan](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-4-PAQUET-DECISION-BILAN.md) |

## Référence retenue

Le cahier v3.0 daté du 1er novembre 2026 est la référence active indiquée par les livrables. Son SHA-256 est `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf`. La revue de S01.2 rapporte 10 critères de contrôle satisfaits et 11 écarts recensés. Ces écarts visent des documents historiques, absences ou clarifications futures ; le bilan précise qu’aucun défaut bloquant n’a été trouvé dans le cahier lui-même. Le PDF n’a pas été réécrit.

Les documents P18, roadmap, gouvernance et brief décisionnel sont consultés comme matériaux de préparation, pas comme remplaçants du cahier approuvé. Les mentions `PROPOSED` de ces pièces sont gardées dans leur contexte historique. Une décision de direction, un mandat, un financement ou une application cliente ne sont pas déduits d’un plan.

## Résultat de traçabilité

Le livrable S01.3 indique un contrôle des identifiants et une correspondance **36 REQ ↔ 36 T13**. La matrice marque chaque scénario `NON EXÉCUTÉ`, décrit un comportement négatif et laisse des paramètres ou seuils `À DÉFINIR` quand aucune valeur approuvée n’est disponible. La couverture documentaire n’équivaut donc ni à une couverture de tests exécutés, ni à une validation des exigences.

Les règles test-first sont préparées pour les sprints ultérieurs ; S01 ne rapporte aucun test produit écrit ou lancé. Plus généralement, pas de système, compte, application, client réel, dépense ou déploiement dans le périmètre de S01.

## Décisions, portes et réserves

Les livrables séparent explicitement les décisions attribuées à une source identifiable des sujets encore ouverts : portes G1–G5, J0, client/application, budget, opérateurs, seuils et critères d’acceptation. Les familles technologiques prévues ou acceptées dans le cahier ne fixent pas automatiquement les versions exactes, les déploiements ni les contrôles de sécurité.

Le paquet S01.4 transmet à S02 des sujets tels que le seuil de retrait par cible, la politique MFA, la fraîcheur des preuves, les objectifs RTO/RPO/SLO, le support, le juridique et le coût total. Il n’autorise pas à les remplir par des hypothèses.

## Évaluation rétrospective

**Acquis :** référence documentaire contrôlée ; 11 écarts tracés sans modification des sources ; matrice exhaustive à l’échelle des identifiants ; questions de gouvernance et de critères rendues visibles.

**Non acquis :** validation des 36 scénarios, preuve de fonctionnement, porte technique, acceptation de risques, conformité, disponibilité d’un client ou préparation du pilote.

**Statut à rapporter :** sprint documentaire exécuté et paquet soumis selon les pièces ; les décisions techniques et tests restent séparés. La date du 4 novembre inscrite aux livrables est postérieure à la date de référence de la présente session (3 novembre 2026) ; voir la réserve de chronologie du [guide 00](00-GUIDE-GENERAL-ET-FONDATIONS.md).

## Sources et méthode

Sources primaires : les quatre livrables ci-dessus et leur [index](../../Sprints/Sprint-01/Livrables-SS-01/00-INDEX.md), le cahier v3, la notice de référence et le paquet de risques/documentation auquel les livrables renvoient. Les statuts ci-dessus sont reproduits de ces pièces ; l’historique des versions et la date inscrite aux documents ne sont pas une vérification indépendante de calendrier.

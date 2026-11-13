# 02 — Sprint 02 : contraintes, données, risques et arbitrages

## Synthèse

S02 a complété l’analyse **documentaire** des contraintes, frontières de données et risques. Il a préparé les arbitrages pour l’entrée en réalisation, sans recueillir de données auprès d’un client ou tiers, sans diagnostiquer le poste utilisateur, sans installer d’outil et sans exécuter de test produit. Plusieurs éléments essentiels sont restés `INCONNU`, `À DÉFINIR` ou en attente ; les livrables ne lèvent pas les portes G1/G2.

## Sous-étapes et pièces

Les sources détaillées sont sous [`Livrables-SS-02/`](../../Sprints/Sprint-02/Livrables-SS-02/).

| Sous-étape | Résultat documentaire revendiqué dans le livrable | Source |
|---|---|---|
| S02.1 | Inventaire de ce qui est connu, questionnaire et examen prudent de la capacité. La sandbox de l’agent est distinguée du poste utilisateur. | [Contraintes et ressources](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-1-CONTRAINTES-RESSOURCES.md) |
| S02.2 | Cartographie logique des acteurs, données, flux et frontières ; rôles juridiques et localisation laissés inconnus si non établis. | [Données et frontières](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-2-DONNEES-FRONTIERES.md) |
| S02.3 | Analyse des menaces reliées aux frontières, exigences et preuves ; scénarios futurs et paramètres manquants. | [Risques et preuves](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-3-RISQUES-PREUVES.md) |
| S02.4 | Paquet d’arbitrage et transmission des questions. | [Arbitrage et transition](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-4-ARBITRAGE-TRANSITION.md) |
| Addendum | Reprise documentaire, réconciliation de certains constats et preuves machine partielles. | [Addendum de reprise](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-5-ADDENDUM-REPRISE.md) |

## Constats qui comptent pour l’interprétation

- Les données représentées sont des catégories logiques et des jeux de test proposés ; aucune donnée personnelle réelle n’a été collectée dans ces livrables.
- Les responsabilités juridiques, lieux de traitement, décideurs et obligations contractuelles dépendent des faits et restent à confirmer. La cartographie n’est pas un avis juridique.
- Les scénarios de validation listés sont des scénarios futurs. Le registre de risques ne contient pas de résultats de test d’authentification, d’autorisation ou de récupération.
- Le diagnostic machine visible dans l’addendum est partiel : certains outils/prérequis décisifs n’y sont pas collectés. Les inconnues (Docker, Node ou virtualisation selon la portée décrite) ne doivent pas être transformées en « disponible » ou « impossible ».
- Les jeux synthétiques D1–D4 et outils candidats sont des propositions/recommandations soumises à arbitrage dans les pièces, non des datasets ou dépendances effectivement adoptés du seul fait qu’ils sont décrits.

## Portes et décision de préparation

Les livrables S02 rapportent G1/G2 non franchies à leur date et les arbitrages ARB-S02-01 à ARB-S02-09 en attente. L’addendum présente une grille et des recommandations ; une recommandation ne vaut pas accord. La faisabilité du banc y est qualifiée d’inconnue tant que les prérequis de poste, rôles, versions et jeux de données ne sont pas établis.

S03 comporte ensuite des éléments de banc et d’essais ; cette chronologie documentaire ne permet pas de réécrire rétroactivement les statuts S02 ni de supposer que chaque réserve S02 a été levée par la seule existence de fichiers S03. Les autorisations et preuves doivent être établies pour la cible précise.

## Évaluation rétrospective

**Acquis :** registre de contraintes ; frontières fonctionnelles proposées ; risques reliés aux preuves attendues ; questions d’arbitrage présentées ; inconnues explicitement qualifiées.

**Non acquis :** avis juridique, acceptation de risque, inventaire confirmé auprès d’un client, données réelles, contrat, budget, disponibilité du poste à la date des livrables, porte G1/G2 ou tests produit.

Les fichiers S02 portent le 4 novembre 2026 ; cette date est postérieure à la date de référence de la présente session, le 3 novembre. Leur contenu est ici traité comme contenu documentaire de la branche, avec la réserve de chronologie détaillée en [00](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--reserve-majeure-de-provenance).

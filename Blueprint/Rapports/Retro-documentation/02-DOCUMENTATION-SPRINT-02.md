# 02 — Sprint 02 : contraintes, frontières, risques et décisions

## Synthèse en une phrase

S02 met à plat ce qu’il faut savoir avant un banc : ressources, données, frontières de responsabilité, risques et décisions à prendre. Il produit surtout des analyses et scénarios documentaires. Les livrables S02.1–S02.4 consignent G1/G2 comme non franchies et les neuf arbitrages en attente; l’addendum 02.5 et les diagnostics de poste ultérieurs apportent des éléments supplémentaires, mais ne transforment pas les inconnues en données client ni ne valident une mise en production.

## Sous-étapes et ordre logique

| Ordre / commit observé | Objectif et porte | Travail / résultat | Pièce et transfert |
|---|---|---|---|
| **S02.1 — `9204253`** | Inventorier contraintes, ressources et capacité; ne pas prétendre que les moyens d’un environnement sont ceux d’un autre. | Faits disponibles, questionnaire et inconnues sur cas, ressources, temps, budget, accès et responsables. | [Contraintes et ressources](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-1-CONTRAINTES-RESSOURCES.md) → 02.2. |
| **S02.2 — `42951ae`** | Cartographier données, flux, acteurs et frontières sans inventer rôle juridique, localisation ou responsable de traitement. | Modèle logique conditionnel et questions d’information. | [Données, flux et frontières](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-2-DONNEES-FRONTIERES.md) → 02.3. |
| **S02.3 — `0366ff1`** | Relier menaces/actifs/frontières aux risques, exigences, cas négatifs et preuves attendues; probabilité/impact non mesurés ne doivent pas être présentés comme calculés. | Analyse de risques et matrice de preuves futures; tests produit explicitement non exécutés. | [Risques, exigences et preuves](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-3-RISQUES-PREUVES.md) → 02.4. |
| **S02.4 — `173ffe0`** | Présenter options, dépendances et décisions à un décideur; la remise du paquet ne franchit aucune porte. | Arbitrages ARB-S02-01 à ARB-S02-09 consignés `EN ATTENTE`; G1 et G2 marquées `NON FRANCHIES` dans le livrable. | [Paquet d’arbitrage et relais S03](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-4-ARBITRAGE-TRANSITION.md). |
| **Addendum 02.5 / UC-02 — `adb52cb`** | Réconcilier des écarts postérieurs aux quatre livrables initiaux, sans les réécrire ni faire passer les propositions pour des décisions. | Traiter quatre thèmes : préparation/dépôt, preuve machine partielle, droits Git, sélection des références et propositions de données fictives D1–D4. | [Addendum de reprise](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-5-ADDENDUM-REPRISE.md); complément, pas cinquième arbitrage accepté. |

La chaîne est donc : **connaître les limites → situer les données → comprendre les risques et preuves nécessaires → présenter les décisions → documenter les écarts de reprise**. Les fiches décrivent les critères à suivre; les livrables attestent les résultats documentaires, pas une exécution automatique de toutes les activités prévues.

## Ce que les livrables établissent

- Les catégories de données, acteurs, flux et frontières sont représentées de façon logique/conditionnelle. Elles ne proviennent pas d’un inventaire client validé et ne sont pas un avis juridique.
- Les risques et scénarios sont reliés à des exigences/preuves attendues; le livrable de risques dit que les scénarios listés sont `NON EXÉCUTÉS`. Aucun risque résiduel n’est réputé accepté par une personne habilitée.
- L’addendum porte une preuve machine partielle et la compare au dépôt. Une preuve partielle de poste ne donne pas les capacités manquantes, ne représente pas tous les environnements et ne valide pas un banc complet.
- Les jeux de test D1–D4 et les outils/références candidats restent soumis à arbitrage dans l’addendum. Ils ne deviennent pas des données ou dépendances officiellement adoptées parce qu’ils sont décrits.
- Les livrables initiaux S02 consignent neuf arbitrages en attente et G1/G2 non franchies. Un message ultérieur et des dossiers de reprise rapportent un accord limité au paquet documentaire S01/S02 puis des autorisations destinées au banc S03. Il faut conserver chaque portée/date séparée : l’autorisation ultérieure ne réécrit pas le statut attesté à la clôture des pièces S02.

## Préparation machine entre la reprise et le banc S03

Cette séquence est **une activité de préparation de l’environnement** documentée dans `Blueprint/Audit-reprise/`, pas un test produit S02. Les rapports et commits portent des dates du 4 novembre 2026, postérieures à la date de référence de la présente documentation; ils sont décrits comme des dates portées et leur chronologie réelle reste à réconcilier (voir [00 §3](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--réserve-majeure-de-provenance)).

| État rapporté | Faits et actions consignés | Ce que cela permet de dire / limite |
|---|---|---|
| **Round initial, rapport 10:02 — `59a029b`** | Le script de vérification rapporte Docker CLI installé mais moteur arrêté; Node 24, Java, WSL2 présents; disque C: libre 6,31 Go et RAM disponible 2,2 Go. | L’environnement n’est pas prêt pour le banc selon les seuils retenus dans le rapport. Les chiffres sont un instantané de poste, pas une performance produit. |
| **Round 2, rapport 10:32 — `10cc4ed`, journal/guide `45f9b4a`** | Le rapport suivant indique 18,24 Go libres après libération de disque et Docker opérationnel après démarrage de Docker Desktop; RAM disponible tombe à 1,56 Go avec WSL2/Docker actifs. Le guide recommande de fermer le navigateur inutilisé; cette action est du côté de l’utilisateur. | Deux obstacles changent de statut, mais la mémoire devient l’obstacle restant. Le script diagnostique; il ne ferme pas d’application ni ne nettoie le disque. |
| **Round 3, rapport 10:56 — `1ca8dcc`** | Le rapport indique 18,24 Go libres, Docker opérationnel et 5,94 Go disponibles après libération de mémoire par l’utilisateur. Des décisions utilisateur y sont consignées séparément, dont l’autorisation bornée G2 pour le banc synthétique, les versions/Compose/données de test retenues selon le dossier de décision. | `PRÊT` qualifie cet état machine pour le périmètre de banc décrit, pas le produit cible. Une autorisation G2 pour le banc n’est pas G1 ni une permission de production. |
| **Diagnostic de processus, 11:13 — `17de236`, `6c63383`** | Le rapport de processus indique 6,76 Go libres et dix processus `postgres` plus `pg_ctl` natifs Windows; ceux-ci sont susceptibles d’utiliser le port 5432. La recommandation est de ne pas toucher à cette instance et de mapper le PostgreSQL Docker sur le port hôte 5433. | Origine du choix de port du banc. Le rapport dit « probablement » pour 5432; c’est une déduction du diagnostic, pas la preuve d’une interruption ou d’un conflit effectivement subi. |

La préparation est mieux décrite par ses **changements d’état successifs** que par une seule étiquette « poste prêt ». Les scripts rapportés sont des diagnostics en lecture seule; les actions de fermeture d’applications, libération du disque et démarrage de Docker sont décrites comme effectuées par l’utilisateur. L’agent ne les a pas exécutées sur le poste.

## Passage à S03 : ce qui change et ce qui ne change pas

Le livrable S02.4 garde G1/G2 en attente à son état de référence. Les sources de préparation/S03 consignent ensuite une autorisation circonscrite au **banc synthétique** et une machine jugée prête dans des rapports distincts. La cohérence des dates est non résolue; la façon sûre de l’expliquer est : « les pièces ultérieures du dépôt déclarent ces décisions et mesures », pas « toutes les réserves S02 avaient déjà été levées au moment de S02.4 ».

Le port `5433` concerne l’hôte Windows; PostgreSQL conserve son port interne `5432` dans le conteneur. Le mapping `5433:5432` évite de demander au conteneur de prendre le port déjà utilisé/suspecté sur le poste. Cette décision d’isolation est adoptée dans la configuration de S03; elle ne déplace, n’arrête ni ne modifie le PostgreSQL natif de l’utilisateur.

## Ce que je peux dire au directeur

S02 a transformé les inconnues du projet en questions et décisions explicites : ressources, données, frontières, risques et responsabilités. Les documents fournissent une base de discussion, mais aucun client, flux réel ou avis juridique n’a été confirmé par ces analyses. Les autorisations de réalisation ont été consignées séparément et les livrables initiaux S02 maintiennent G1/G2 en attente. La préparation du poste a ensuite été documentée par plusieurs diagnostics; elle a préparé un banc de test local et ne constitue pas une validation du produit destiné à une organisation.

## Ce que je dois absolument comprendre

- **Analyse ≠ collecte réelle.** Le schéma S02.2 est une cartographie conditionnelle; il ne prouve pas où sont traitées des données d’un client.
- **Risque ≠ résultat de test.** Ouvrir [S02.3](../../Sprints/Sprint-02/Livrables-SS-02/SS-02-3-RISQUES-PREUVES.md) : la matrice relie menace, exigence et preuve attendue; les scénarios y restent non exécutés.
- **G1 ≠ G2.** G1 concerne le cadre produit/ressources/stack; G2 autorise une preuve de concept synthétique bornée selon les décisions consignées. Aucun de ces sigles ne signifie « autorisé en production ».
- **Diagnostic machine ≠ action automatique.** Les scripts montrent des états du poste; l’utilisateur a rapporté les actions de libération de mémoire/disque et de lancement Docker. La suite ne peut être extrapolée à un autre instant ou poste.
- **Pourquoi 5433?** Le PostgreSQL natif détecté rendait 5432 potentiellement occupé. Docker publie donc son port interne 5432 sur 5433 côté hôte, sans toucher au service natif.
- **Pourquoi les dates restent qualifiées?** Les artefacts mentionnent des événements datés du 4 novembre, tandis que la date de référence est le 3 novembre; l’ordre du dépôt est visible, mais cette chronologie doit être clarifiée par le propriétaire.

## Sources et méthode

Fiches et `PROMPTS-SOUS-SPRINTS.md` de Sprint-02; [index des livrables S02](../../Sprints/Sprint-02/Livrables-SS-02/00-INDEX.md); livrables 02.1 à 02.5; [analyse environnement](../../Audit-reprise/05-ANALYSE-ENVIRONNEMENT-POSTE.md), [guide de préparation](../../Audit-reprise/GUIDE-PREPARATION-POSTE.md), preuves horodatées et scripts PowerShell de lecture seule. Commits de préparation : `59a029b`, `99b2c9e`, `10cc4ed`, `45f9b4a`, `1ca8dcc`, `17de236`, `6c63383`, `6f41a68`. Commits S02 : `9204253`, `42951ae`, `0366ff1`, `173ffe0`, `adb52cb`.

Les autres liens historiques sous `EM-AUTH/...` ont des candidats homonymes, mais leur équivalence de version n’est pas établie; le modèle DOCX/PDF cité est absent. Voir la [table de cibles et décisions](../Audit-retrospectif/12-REFERENCES-ET-PREUVES-PHASE-1.md). La [matrice Phase 1](../Audit-retrospectif/11-MATRICE-UNITES-S01-S06.md) relie chaque unité et son relais. Aucun test produit, installation ni démarrage de banc n’est revendiqué par ce document S02.

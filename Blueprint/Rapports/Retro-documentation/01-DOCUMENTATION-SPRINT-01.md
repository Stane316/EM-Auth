# 01 — Sprint 01 : cadrage, cahier et exigences

## Synthèse en une phrase

S01 construit un **dossier pour décider quoi faire**, pas une application : état de référence, revue du cahier, matrice d’exigences et paquet de questions. Les 36 exigences sont reliées à 36 scénarios T13 dans la matrice, mais ces scénarios sont tous `NON EXÉCUTÉS`; aucune fonctionnalité, validation technique ou conformité ne peut en être déduite.

## Mandat, ordre des travaux et pièces

Les quatre unités s’enchaînent : d’abord savoir ce qui est connu et quelle version est examinée; ensuite vérifier le cahier; puis préparer comment les exigences seraient vérifiées; enfin transmettre les décisions ouvertes. Les sources de planification décrivent l’intention; les fichiers de livrables et leurs statuts ci-dessous établissent ce qui a été documenté.

| Ordre / commit observable | Travail et porte de contrôle | Livrable et résultat consigné | Passage suivant |
|---|---|---|---|
| **S01.1 — `fe68e31`** | Inventorier versions et états, construire une chronologie, distinguer décision, proposition et inconnue. Le plan interdit d’inférer approbation du cahier ou droit de réaliser un autre travail. | [État initial et décisions](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-1-ETAT-DECISIONS.md) : roadmap qualifiée validée par sa source, cahier soumis/non approuvé, stack à confirmer, tests non exécutés, client/budget inconnus; décisions et portes à tracer. | Les critères et écarts sont l’entrée de S01.2. |
| **S01.2 — `b0ed4bc`** | Revoir la version exacte du cahier v3 par rapport aux sources et au modèle éditorial, sans importer de contenu MLOps ni convertir une revue en approbation. | [Revue du cahier](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-2-CAHIER-ECARTS.md) : 10 critères de contrôle satisfaits, 11 écarts recensés; le bilan ne relève pas d’écart bloquant dans le cahier lui-même. | La version et les écarts alimentent la matrice S01.3. |
| **S01.3 — `3f49f9f`** | Relier les 36 exigences à leurs scénarios, définir critères positifs/négatifs, préconditions, preuve et seuil; ne pas inventer les seuils absents. | [Matrice d’exigences](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-3-MATRICE-EXIGENCES.md) : correspondance 36/36 REQ↔T13 consignée; statuts `NON EXÉCUTÉ` et plusieurs critères `À DÉFINIR`. | Les besoins d’arbitrage et validations futures alimentent S01.4. |
| **S01.4 — `0b5847c`** | Assembler les résultats et questions, identifier le décideur habilité (à confirmer), préparer le transfert sans décider à sa place. | [Paquet de décision / bilan](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-4-PAQUET-DECISION-BILAN.md) et [index](../../Sprints/Sprint-01/Livrables-SS-01/00-INDEX.md); journal/index également actualisé par `5aa2878`. | Relais documentaire vers S02; une question en attente ne devient pas une autorisation implicite. |

## Ce que le dossier de référence permet de dire

Le cahier officiel v3.0, daté du 1er novembre 2026 dans le document, porte l’empreinte `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf`. La notice de référence identifie cette copie comme le cahier officiel. Les fichiers de S01 la traitent comme référence à examiner; la revue de S01.2 ne la remplace pas et n’en crée pas une version approuvée.

Les 36 lignes REQ↔T13 sont une **carte de vérification future**. Une ligne signifie « il existe un scénario prévu pour examiner cette exigence », pas « le scénario a réussi ». La matrice conserve les négatifs, conditions d’exécution et seuils ouverts; l’absence d’une valeur approuvée est notée, pas comblée par une supposition.

## Décisions, portes et chronologie de transmission

Les pièces S01 séparent plusieurs niveaux :

- **État documentaire :** le cahier a été relu et le paquet préparé.
- **Décision d’approbation :** l’approbation du cahier n’est pas déduite de la revue éditoriale.
- **Porte technique :** G1–G5 demandent chacune leurs propres éléments et permissions; la fin d’un dossier documentaire ne franchit pas une porte technique.
- **Tests :** tous les T13 restent `NON EXÉCUTÉS` dans les livrables S01.
- **À définir / inconnu :** client, budget, responsables, politique définitive, seuil de retrait par cible, fraîcheur, RTO/RPO/SLO et critères d’acceptation demeurent ouverts selon les pièces.

Un livrable S02 ultérieur consigne qu’un message utilisateur validait le paquet documentaire S01 et autorisait la poursuite de l’analyse documentaire S02. Ce même dossier précise que le « Sprint 01 détaillé » n’est pas réputé exécuté et que G1/G2, client, budget et seuils demeurent en attente. Cette trace aval **ne vaut ni approbation technique du cahier ni levée rétroactive des portes**. Les dates de ces éléments sont à lire avec la réserve de provenance du [guide 00 §3](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--réserve-majeure-de-provenance).

## Ce qui a été fait / ce qui n’a pas été fait

**Documenté :** état de référence, revue du cahier, inventaire de 11 écarts, relation des 36 identifiants aux 36 T13 et paquet de décision/transmission.

**Non établi par S01 :** validation effective de 36 scénarios, test d’authentification, intégration, implémentation, environnement, décision de risque, client disponible, budget, conformité ou préparation d’un pilote. Aucun test produit n’est décrit comme lancé dans les livrables S01.

## Ce que je peux dire au directeur

S01 a organisé les décisions à prendre avant de construire EM Auth et a rendu visibles les informations qui manquent. Le cahier a été examiné et 11 écarts documentaires ont été relevés, sans qu’un défaut bloquant du cahier soit rapporté. Les 36 exigences disposent d’un scénario de vérification correspondant sur le papier, mais aucun de ces scénarios n’a été exécuté dans S01. La suite peut donc s’appuyer sur un dossier mieux structuré, sans annoncer que le produit est construit, approuvé ou validé.

## Ce que je dois absolument comprendre

- **Une exigence n’est pas une fonction livrée.** Ouvrir la [matrice](../../Sprints/Sprint-01/Livrables-SS-01/SS-01-3-MATRICE-EXIGENCES.md) : chaque REQ associée à T13 reste `NON EXÉCUTÉ`; les seuils qui manquent restent `À DÉFINIR`.
- **Une revue de document n’est pas un test technique.** Le livrable S01.2 porte sur cohérence, structure et écarts du cahier, pas sur une API ou une authentification en fonctionnement.
- **Une décision doit avoir une portée.** Lire les registres S01 et la précision aval S02 : l’accord sur le paquet documentaire n’autorise pas automatiquement une dépense, une intégration client, une action de sécurité ou le franchissement de G1/G2.
- **La chronologie est qualifiée, pas corrigée par intuition.** Les commits S01 portent la séquence `fe68e31 → b0ed4bc → 3f49f9f → 0b5847c`; leurs dates déclarées et celles des livrables restent à réconcilier avec la date de référence. Voir [l’audit Git](../Audit-retrospectif/03-AUDIT-HISTORIQUE-GIT-ET-COMMITS.md).

## Sources et limites

Fiches de plan : `Blueprint/Sprints/Sprint-01/SS-01-1…SS-01-4`; prompts et `README.md` du sprint. Livrables : [index](../../Sprints/Sprint-01/Livrables-SS-01/00-INDEX.md), SS-01.1 à SS-01.4. Référence principale : [cahier officiel v3](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) et [notice](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md). Les fichiers source citent aussi le modèle DOCX/PDF historique, qui est absent du checkout; il n’est pas remplacé silencieusement par le cahier v3. Voir la [table des liens/candidats](../Audit-retrospectif/12-REFERENCES-ET-PREUVES-PHASE-1.md).

Les commits et dates sont des traces Git/documentaires. La lecture des sources montre le contenu du dossier, mais ne peut pas prouver l’exhaustivité de la consultation faite par l’auteur antérieur. La [matrice de phase 1](../Audit-retrospectif/11-MATRICE-UNITES-S01-S06.md) relie l’unité S01 aux sources, sorties et commits examinés.

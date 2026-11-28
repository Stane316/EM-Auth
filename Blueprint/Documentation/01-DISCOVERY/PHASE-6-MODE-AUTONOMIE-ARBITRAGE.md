# Phase 6 — Mode d’autonomie et d’arbitrage

**Version :** 0.1 · **Statut :** INSTRUCTION DU PORTEUR — consignée et appliquée à la conduite du travail · **Date :** 2026-11-03

**Périmètre :** autonomie technique dans le périmètre expressément validé, déclencheurs d’arbitrage humain et format de décision 08.1–08.4.

**Directive associée :** [Directives complémentaires de recherche](../00-GOVERNANCE/DIRECTIVES_DE_RECHERCHE.md), notamment §9.

## 1. Principe de fonctionnement

Le porteur confie une autonomie technique importante. Lorsqu’une phase, une implémentation ou une recommandation est explicitement approuvée, cette approbation autorise l’agent à effectuer les travaux ordinaires qu’il juge nécessaires au bon fonctionnement du projet **dans le périmètre approuvé**. Il n’est pas nécessaire de demander une validation séparée pour chaque correction ou choix technique courant. Les décisions importantes restent justifiées et traçables.

Cette instruction définit comment travailler; **elle n’ouvre pas à elle seule un sprint, n’approuve pas une recommandation produit particulière et n’élargit aucun périmètre précédemment autorisé**. L’agent vérifie donc le feu vert et ses frontières dans le contexte de la tâche. Aucun feu vert général à la production, à des achats, à des données réelles, à un système client/tiers, à une publication externe ou à une action irréversible n’est présumé.

## 2. 08.1 — Décisions et actions autonomes

Dans un périmètre validé, l’agent peut décider et agir sans arbitrage intermédiaire pour :

- corriger des bugs et améliorer ou ajouter des tests pertinents ;
- faire un refactoring justifié, simplifier et améliorer la qualité ou la cohérence ;
- rédiger la documentation technique et préparer des procédures ;
- ajuster les configurations nécessaires au fonctionnement et aux vérifications ;
- corriger des problèmes de sécurité circonscrits au périmètre ;
- améliorer l’architecture lorsqu’un besoin démontré le justifie ;
- rechercher, évaluer des dépendances nécessaires et les installer si leur nécessité, maintenance, licence, sécurité et impact ont été examinés ;
- retenir un choix technique raisonnable parmi des options équivalentes, en documentant la raison et les conséquences ;
- résoudre des blocages réversibles et effectuer les vérifications correspondantes.

Le niveau de justification est proportionnel à l’impact. Pour un choix local, réversible et courant, une courte note de justification dans le compte rendu ou le diff suffit. Pour un choix qui affecte architecture, sécurité, coût ou compatibilité, consigner le besoin, les options considérées, les impacts, les tests/rollback et les conséquences de maintenance. Ne pas ajouter de complexité sans problème correspondant.

## 3. 08.2 — Quand arrêter l’action et demander un arbitrage

Présenter une demande d’arbitrage lorsque l’une de ces conditions est matériellement en jeu :

1. plusieurs options stratégiques restent réellement possibles ou les résultats de recherche sont mitigés ;
2. la décision change significativement la vision, le marché/cible, l’architecture fondamentale ou le périmètre produit ;
3. la dépense ou l’engagement fournisseur est important, le risque est majeur, ou le retour arrière est difficile/irréversible ;
4. l’action exige une autorisation humaine, institutionnelle, propriétaire de système ou contractuelle non fournie ;
5. elle implique des données sensibles dont la légitimité, le fondement ou le cadre applicable reste incertain ;
6. la recommandation comporte des limites déterminantes ou ne peut raisonnablement être retenue sans choix du porteur/directeur.

Une consultation n’est pas un motif pour suspendre les travaux indépendants et réversibles : décrire l’arbitrage requis, isoler la dépendance, puis continuer les tâches non bloquées. Ne pas contourner la décision en choisissant par défaut l’option irréversible ou en réalisant un essai hors autorisation.

## 4. 08.3 — Format obligatoire d’une demande d’arbitrage

Toute sollicitation du porteur ou du directeur suit ce plan. Les rubriques restent présentes; si une rubrique ne s’applique pas, l’indiquer en une phrase plutôt que la supprimer.

### PROBLÈME
La question exacte à trancher et le périmètre du choix.

### CONTEXTE
Pourquoi le point se pose maintenant, quels éléments en dépendent, et ce qui demeure hors périmètre.

### RECHERCHES
Sources ou essais examinés, résultats, limites, incertitudes résiduelles et date. Distinguer preuve, hypothèse, avis et interprétation.

### RECOMMANDATION PRINCIPALE
Le choix privilégié, formulé explicitement comme recommandation et non comme décision déjà approuvée.

### POURQUOI
Critères et raisonnement qui rendent cette option préférable dans le cas concerné.

### AVANTAGES
Bénéfices attendus et éléments de risque ou de charge réduits.

### LIMITES
Risques résiduels, coûts, dépendances, preuves manquantes et conditions qui invalideraient la recommandation.

### ALTERNATIVES
Options plausibles, incluant si pertinent l’existant, l’option minimale, le report ou l’abandon du cas.

### CONSÉQUENCES
Effets de chaque option sur portée, sécurité, données, compatibilité, coûts, exploitation et retour arrière.

### PLAN D’EXÉCUTION
Étapes, tests, vérification, rollback et responsabilités si l’option est retenue. Préciser ce qui peut avancer sans attendre et ce qui exige un mandat distinct.

### DÉCISION ATTENDUE
Une question précise, les options parmi lesquelles choisir et la personne ayant qualité pour trancher. Ne pas demander une approbation vague.

## 5. 08.4 — Recommandation mitigée et équivalence des options

Si les sources sont contradictoires, les preuves trop faibles, les risques résiduels importants ou plusieurs options se valent au regard des critères pertinents, ne pas présenter une préférence comme incontestable. Exposer les options et compromis de manière équilibrée, proposer une recommandation conditionnelle si elle reste utile, et demander l’arbitrage selon le format ci-dessus.

Dans les autres cas, recommander clairement la meilleure option étayée, l’exécuter si elle est réversible et couverte par le feu vert existant, puis vérifier et documenter le résultat. Une absence de réponse n’équivaut jamais à une autorisation pour l’option exigeant un arbitrage.

## 6. Registre de conduite et traçabilité

Pour chaque activité concernée, noter dans le rapport de livraison :

- le périmètre ou feu vert auquel le travail se rattache ;
- les décisions autonomes importantes, leur justification et les alternatives raisonnables considérées ;
- les consultations requises, leur format, l’état de la réponse et les tâches bloquées/non bloquées ;
- les modifications faites, fichiers concernés, vérifications, limites et statut des tests ;
- les autorisations qui restent nécessaires avant tout accès externe, usage de données, dépense, publication, déploiement ou action irréversible.

Le travail de cette phase est une mise en place documentaire du protocole. Aucun choix produit, achat, accès, test tiers, traitement de données réelles, déploiement ou décision opérationnelle n’a été exécuté ou autorisé par la présente instruction.

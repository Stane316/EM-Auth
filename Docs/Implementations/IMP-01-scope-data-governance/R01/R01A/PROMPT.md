# PROMPT — R01-A: Désigner la cible, son propriétaire et les frontières de mandat

## 1. Identité de mission

- ID: **R01-A**; sprint: **R01**; implémentation(s) liées aux AC: **IMP-01**.
- Version: 1.0; finalisation: 2026-11-03; statut: PROMPT FINALISÉ et R01-A exécutée pour le cadrage borné (rapport d’exécution du 2026-11-03). Cela ne signifie ni acceptation d’AC, ni autorisation client/production, ni lancement d’une autre sous-phase.
- **Addendum d’autorité postérieur à la génération :** le porteur identifie EM AUTH comme produit réel, Web d’abord puis mobile ultérieurement; il se désigne owner technique, métier et applicatif d’EM AUTH. Il autorise la lecture de tout le dépôt, la recherche documentaire et les tests sur ce dépôt/fixtures synthétiques. Ces instructions remplacent les restrictions antérieures du prompt uniquement pour le travail local et synthétique ainsi borné. Aucun contact, décision au nom d’EM Consulting, scan ou accès à un système tiers, donnée réelle, dépense ou déploiement n’est autorisé par cet addendum.
- **Distinction de cible :** EM AUTH (produit en construction) n’est pas une application métier cliente/RP. Le cahier des charges officiel prescrit un banc synthétique d’abord; le porteur valide le nom de travail **`EMAUTH-SYNTH-WEB-01`** pour ce scénario. `app/` et `/api/notes` sont un laboratoire/ressource fictifs, pas une intégration client complète. L’application cliente réelle, son owner et ses routes restent INCONNUS; aucune couverture client ni acceptation AC-US001-01 n’est revendiquée. Voir [`CADRAGE-CIBLE-R01-A-2026-11-03.md` §10](CADRAGE-CIBLE-R01-A-2026-11-03.md) et [`RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md`](RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md).
- **Revue :** selon le porteur, le directeur effectuera l’audit global à une étape avancée/finale; ne pas le présenter comme approbateur d’un artefact local courant. Les décisions produit dépassant l’autorité du porteur restent des recommandations à lui soumettre, puis à relayer au directeur si nécessaire.

## 2. Contexte de l’implémentation

AC attribués par la source Phase 3 à: IMP-01. Masters: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`. Les groupes actuels E00/Ixx ne remplacent pas les IDs d’implémentation.

## 3. Contexte du sprint

R01 — Qualification de la cible, des chemins et des données. Master: `Docs/Implementations/IMP-01-scope-data-governance/R01/SPRINT-MASTER.md`. Le sprint demeure une proposition Phase 5; le preflight initial R01-A est consigné dans `PREFLIGHT-REPORT-2026-11-03.md` et l’exécution locale/synthétique autorisée est consignée dans `RAPPORT-EXECUTION-R01-A-2026-11-03.md`. Cela ne change pas le statut d’acceptation ni n’ouvre le sprint complet R01.

## 4. Objectif précis et observable

Rendre explicites la cible étudiée, l'autorité de revue et les limites d'investigation.

Résultat attendu: Fiche de cadrage traçable ou statut BLOCKED explicite; aucune couverture globale revendiquée.

## 5. Périmètre, exclusions et mandat

- Périmètre: Recueillir candidat/version/environnements, owners techniques et métier, approbateur, finalité d'étude, actifs exclus et règles d'arrêt. Aucun accès ou contact externe n'est induit par cette fiche.
- Capacités Phase 5: CF-01
- Limite: Mandat de planification autorisé; si le candidat ou l'owner manque, inscrire INCONNU/BLOCKED avec responsable attendu.
- Travail documentaire/préparation permis par ce prompt uniquement; changement ou accès de cible demeure conditionné à mandat et readiness explicites. Pas d’action destructive, production, donnée réelle ou dépense implicite.

## 6. User stories concernées

- US-001 — Qualifier une application et son périmètre; guide exact: `Docs/Product-Management/Verification-Guides/US-001.md` *(présent au commit de préparation)*

## 7. AC concernés

- **AC-US001-01** (US-001, primaire) — Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Les traces distinguent AC primaires/appui; responsabilité Phase 3 par AC: AC-US001-01: IMP-01. Texte issu du crosswalk actuel et à confronter au backlog avant emploi.

## 8. Documents obligatoires à consulter

Ordre de consultation des chemins ci-dessous (commencer par les sources d’autorité, puis le travail ciblé):
1. Workflow de travail: `WORKFLOW_DE_TRAVAIL.md`.
2. Master d’implémentation: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.
3. Master de sprint: `Docs/Implementations/IMP-01-scope-data-governance/R01/SPRINT-MASTER.md`.
4. Baseline, backlog et statuts pertinents: `Docs/Product-Management/PRODUCT_BACKLOG.md`, `Docs/Product-Management/STORY_STATUS_REGISTER.csv`, `Docs/Product-Management/ACCEPTANCE_REGISTER.md`, `Docs/Product-Management/PRODUCT_BASELINE.md`.
5. Crosswalks et trace AC/sous-phase: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
6. Fiche et registre de sous-phase: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md`.
7. Guides US concernés: `Docs/Product-Management/Verification-Guides/US-001.md`.
8. Stratégie et matrice de vérification: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`.
9. Références obligatoires/complémentaires propres à cette phase (Blueprint en dernier, historique uniquement): `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`.
Lire les sections liées à l’AC et à l’objectif; ne pas imposer une lecture approfondie sans rapport. Les fichiers et tests du dépôt sont inspectés après les sources de planification, juste avant le travail autorisé. Toute référence Blueprint ci-dessus est ancienne et ne prévaut jamais sur `Docs/`.

- `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-01-scope-data-governance/R01/SPRINT-MASTER.md` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-001.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md` *(présent au commit de préparation)*

Toute référence sous `Blueprint/` est une pièce historique/corroborative uniquement: elle ne remplace pas les sources actuelles de `Docs/`, ne met pas à jour une décision et ne vaut pas preuve rejouée. En cas d’écart, signaler l’écart et s’appuyer sur les sources actuelles, sans déduire une approbation.

## 9. Documents complémentaires et raison

Ces références sont conditionnelles à la raison indiquée : lire uniquement celles qui ont un lien direct avec l’objectif, les dépendances ou une vérification de cette sous-phase. Pour un document sans rapport, ne pas imposer sa lecture approfondie et noter `N/A` avec raison.

- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` *(présent au commit de préparation)* — source des IDs, groupes et AC Phase 3
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)* — contexte fonctionnel et décisions Phase 3
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)* — objectif, dépendances et sortie du sprint
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)* — registre opératoire Phase 5
- `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` *(présent au commit de préparation)* — décisions/risques actuels à requalifier
- `Docs/Product-Management/IMPLEMENTATION-PLAN/README.md` *(présent au commit de préparation)* — index et statut du plan

## 10. Fichiers et composants

Probables selon fiche Phase 5: Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md; Blueprint/Documentation/00-GOVERNANCE/OPEN_QUESTIONS.md; aucun registre produit de cible n'est présumé.

Réexaminer existence, branche, contenu, rôle actuel et tests avant de toucher; un fichier probable n’est ni cible confirmée ni mandat. Aucun composant absent ne doit être inventé.

## 11. État initial à vérifier

Inspecter branche courante, HEAD/commit, statut Git, diff et travaux préexistants; versions/manifests/scripts; tests; architecture réelle; cible/environnement; acteurs, approbations et jeu de données synthétique. Les faits actuels ne sont pas déduits des snapshots historiques ou du commit documentaire. Cible/owner non établi = `BLOCKED` pour toute action de cible.

## 12. Tests à préparer

- Exigence Phase 5: Relecture croisée des sources; vérifier qu'une donnée manquante n'est pas remplacée par une hypothèse. Aucun test runtime attendu.
- Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
- Pour toute modification de comportement, écrire tests avant code, avec cas nominal, refus/négatif et limite/non-mutation, par AC; test isolé/double étiqueté comme tel.
- Exception si tâche documentaire/inspection uniquement: expliquer pourquoi aucun comportement produit ne change; ne pas écrire faux test runtime.

## 13. Travail autorisé, borné et séquencé

1. Vérifier les références; **BLOCKED** si source nécessaire absente (absentes constatées à cette génération: aucune dans les chemins inclus).
2. Réconcilier IDs/AC/versions au backlog, crosswalk et fiche; relever faits, hypothèses et inconnues séparément.
3. Effectuer seulement la préparation autorisée et les tests nécessaires à cette sous-phase après preflight; séquence spécifique: Créer une fiche cible avec identifiant/version/environnements, propriétaires, approbateur, flux couverts/exclus, source/date de chaque fait, questions et conditions d'arrêt.
4. S’arrêter à la condition de sortie de la sous-phase; ne pas anticiper la suivante.

## 14. Architecture, sécurité, qualité, données et secrets

Recueillir candidat/version/environnements, owners techniques et métier, approbateur, finalité d'étude, actifs exclus et règles d'arrêt. Aucun accès ou contact externe n'est induit par cette fiche.

Réutiliser seulement composants confirmés; minimiser données; utiliser synthétique; ne pas exposer mot de passe, codes, cookie, jetons ou secrets; préserver les changements préexistants. Toute décision d’architecture/sécurité non couverte devient une question bloquante et suit le workflow.

## 15. Vérifications techniques et preuves

Vérifier sources, dates, approbateur et distinction fait/hypothèse/inconnu; contrôler qu'aucune portée ne s'étend à une cible tierce.

Preuves minimales: commandes et sorties, diff, version/commit, état avant/après, artefacts expurgés et lien AC; ne pas confondre preuve de test avec acceptation.

## 16. Vérifications fonctionnelles liées aux AC

Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.

Évaluer chaque AC ci-dessus séparément. Comparer l’observable à la formulation canonique, y compris refus, non-mutation et limites, sans revendiquer une couverture supérieure à celle réellement testée.

## 17. Vérifications visuelles / UX / navigateur

Sans objet sauf si une surface de gouvernance existe déjà; ne pas concevoir de maquette fictive.

Si une surface identifiable existe, tester navigateur, clavier/AT, focus, erreurs, zoom et parcours pertinentes selon stratégie; sinon marquer non applicable avec raison ou `BLOCKED` faute de cible, sans inventer de maquette.

## 18. Commandes / procédure manuelle

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `git diff --check`
- `python scripts/phase5/check_phase5_plan.py`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

Vérifications techniques Phase 5: Vérifier sources, dates, approbateur et distinction fait/hypothèse/inconnu; contrôler qu'aucune portée ne s'étend à une cible tierce.

## 19. Résultat attendu et classification

Fiche de cadrage traçable ou statut BLOCKED explicite; aucune couverture globale revendiquée.

Classer le résultat de vérification selon les preuves: `BLOCKED` (précondition/source/mandat manquant), `INCONNU` (non observé), `ÉCHEC` (vérification échouée), `PASS` (test documenté passé, sans acceptation implicite). Reporter séparément les statuts de réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et d’acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`) pour chaque story/AC; une preuve/test PASS ne fixe pas le statut d’acceptation.

## 20. Preuves et expurgation

Rattacher chaque preuve à l’AC/story/sous-phase exact et fournir chemin/ID de l’artefact, commit/version, date, environnement/cible, méthode/commande et résultat attendu/réel, puis niveau et limites. Les preuves applicables peuvent être résultats de tests, sorties de commandes, captures/vidéos, réponses API, traces d’exécution, vérifications de données, rapports d’accessibilité ou résultats responsive. Expurger valeurs secrètes, données personnelles réelles et identifiants sensibles; ne joindre aucun secret/session/cookie/token. Sans autorisation de stocker une preuve, utiliser la voie approuvée ou classer `BLOCKED`.

## 21. Conditions de sortie

Candidat/version, owner et périmètre sont sourcés, ou l'absence est enregistrée sans décision inventée.

Clôture: vérifier les stories/AC, capacités/parcours concernés, contrôles techniques et visuels applicables, démonstrations, anomalies bloquantes, risques résiduels et documentation à jour. Sortie: résultat observé ou blocage explicite; AC séparément tracés par preuve; diff/revue et aucune revendication globale non prouvée.

## 22. Initiative technique et gestion des problèmes

Les instructions, tests et commandes ci-dessus sont des références préparées, pas une exécution mécanique. Revalider leur pertinence face au code, aux versions, à l’architecture, aux outils et aux preuves réellement observés.

En cas d’obstacle ou de première approche en échec : décrire précisément le problème, examiner les causes possibles et les éléments du dépôt, consulter la documentation disponible, rechercher des solutions si nécessaire, comparer alternatives (avantages, limites, risques, coût, compatibilité, maintenabilité et réversibilité), puis recommander la solution la plus pertinente. Ne pas abandonner la sous-phase au premier obstacle; continuer les tâches indépendantes et sûres.

Si une meilleure stratégie de test, commande, dépendance ou organisation est disponible et vérifiée, l’adopter dans l’autorité accordée. Avant ou avec le changement, expliquer ce qui varie, pourquoi, les conséquences et les options considérées; mettre à jour le master, ce prompt, les tests/commandes, rapports ou registres concernés et préserver la traçabilité. Ne jamais abaisser les AC, les exigences de sécurité/conformité ou le niveau de preuve; aucune déviation silencieuse ni commande devinée.

Prendre autonomement les décisions techniques ordinaires, réversibles et dans le périmètre, sans solliciter l’utilisateur pour chaque détail. Si une option structure l’architecture, change le périmètre fonctionnel, crée un risque important de dépendance, touche une décision produit ou implique une action majeure/irréversible, préparer une recommandation argumentée et obtenir l’arbitrage compétent avant l’action. Justifier les outils/dépendances importants et leurs impacts sécurité/coût/maintenance. Suivre le protocole et les autorisations de `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5; préserver le workspace. Si une source ou autorité nécessaire manque, poursuivre les tâches indépendantes et classer seulement l’action dépendante `BLOCKED`.

## 23. Compte rendu requis

Inclure état initial (branche/HEAD/statut), version des sources, portée/mandat, AC, actions, commandes exactes + sorties, tests, résultats, fichiers/diff, preuves expurgées, erreurs, écarts, blocages/inconnues, risques et statut. Indiquer distinctement, par story/AC, statut d’implémentation et statut d’acceptation; lier chaque preuve à l’observable précis. Aucune assertion non observée; ne pas modifier registre d’acceptation sans mandat.

## 24. Condition de passage

Sous-phase suivante indiquée par Phase 5: **R01-B**. Le passage est permis seulement après revue de la sortie et vérification des prérequis de la suivante par l’autorité compétente. Ce prompt n’autorise automatiquement ni sous-phase suivante, ni sprint suivant, ni acceptation de l’AC.

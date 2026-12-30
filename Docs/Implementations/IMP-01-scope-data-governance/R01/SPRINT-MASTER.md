# SPRINT-MASTER — R01: Qualification de la cible, des chemins et des données

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-01. Hôte documentaire source unique: IMP-01. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Établir une cible explicitement bornée, ses propriétaires et ses flux/finalités avant toute affirmation de couverture ou traitement réel.

- Capacités Phase 5: CF-01; CF-18.
- Stories: US-001; US-023.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US001-01** (IMP-01; primaire dans R01-A) — Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US001-02** (IMP-01; primaire dans R01-B) — Étant donné un chemin d'accès direct non maîtrisé, lorsque la qualification est revue, alors ce chemin est déclaré hors couverture et l'application n'est pas présentée comme entièrement protégée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US023-01** (IMP-01; primaire dans R01-C) — Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US023-02** (IMP-01; primaire dans R01-C) — Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: Mandat d'étude documentaire; candidat réel désigné ou scénario synthétique explicitement nommé. Si aucun candidat/owner n'est disponible, conserver les inconnues et ne pas substituer une cible implicite. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: Mandat d'étude documentaire; candidat réel désigné ou scénario synthétique explicitement nommé. Si aucun candidat/owner n'est disponible, conserver les inconnues et ne pas substituer une cible implicite.
- Dépendances: Aucun; peut avancer en parallèle de R02 sur les seules sources disponibles.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R03/R04/R07 consomment l'inventaire et les décisions de rôles/flux. Une readiness partielle permet uniquement la partie synthétique/documentaire; elle ne vaut pas accès réel.

## Ordre des sous-phases

- **R01-A — Désigner la cible, son propriétaire et les frontières de mandat**: `Docs/Implementations/IMP-01-scope-data-governance/R01/R01A/PROMPT.md`
- **R01-B — Recenser les entrées, routes, API et chemins directs**: `Docs/Implementations/IMP-01-scope-data-governance/R01/R01B/PROMPT.md`
- **R01-C — Qualifier flux, finalités et décisions sur les données**: `Docs/Implementations/IMP-01-scope-data-governance/R01/R01C/PROMPT.md`

Les sous-phases sont séquencées; commencer uniquement par la première prête et autorisée. Les sous-phases composites de sprint suivent l’attribution AC exacte de la trace, sans redistribution implicite.

## Documents obligatoires / complémentaires

- `Docs/Product-Management/IMPLEMENTATION-PLAN/SPRINT-ORGANIZATION.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-001.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-023.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R01-A: Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md; Blueprint/Documentation/00-GOVERNANCE/OPEN_QUESTIONS.md; aucun registre produit de cible n'est présumé.
- R01-B: app/server.mjs et app/lib/authz.mjs uniquement comme exemple/labo; fichiers de déploiement ou inventaire cible à localiser, non identifiés à ce jour.
- R01-C: Blueprint/Documentation/01-DISCOVERY/; app/fixtures/ uniquement pour les exemples synthétiques; schéma de données cible non identifié.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Inventaire versionné des entrées/API/chemins, owners et exclusions; registre des flux, finalités et décisions ouvertes; aucune donnée réelle requise pour produire le cadrage.
- Tests/vérifications catalogue: Contrôle de complétude et échantillonnage de routes/configuration; vérifier le refus d'un claim de couverture sur chemin non maîtrisé. Pas de test produit si seule la documentation est disponible.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `git diff --check`
- `python scripts/phase5/check_phase5_plan.py`
- `node --test app/tests/04-authz-dependency.test.mjs`

**Conditions / procédures manuelles non exécutables comme commandes:**
- si l'inventaire s'appuie sur le labo; ne prouve pas la cible

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: Les deux US-001 et US-023 ont des résultats traçables pour chaque AC; owners/approbateurs, exclusions et inconnues sont visibles; toute décision hors autorité reste ouverte et aucune cible réelle n'est testée.
- Résultats attendus: Inventaire versionné des entrées/API/chemins, owners et exclusions; registre des flux, finalités et décisions ouvertes; aucune donnée réelle requise pour produire le cadrage.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.

## Addendum de gouvernance — directive du porteur (2026-11-03)

Le porteur est l’unique owner/décideur produit/métier/technique d’EM AUTH. Le directeur intervient pour les décisions monétaires/budgétaires concernant une dépense de service et la revue-cadrage finale/avancée seulement. Les décisions projet internes ne lui sont pas routées en approbation courante. Le porteur a validé Voie A synthétique prioritaire; Voie B réelle demeure distincte et conditionnée à la cible et au mandat propres. Cette clarification ne modifie pas les AC canoniques et ne confère aucun accès externe.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R03/R04/R07 consomment l'inventaire et les décisions de rôles/flux. Une readiness partielle permet uniquement la partie synthétique/documentaire; elle ne vaut pas accès réel. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-01 (AC-US001-01, AC-US001-02, AC-US023-01, AC-US023-02).

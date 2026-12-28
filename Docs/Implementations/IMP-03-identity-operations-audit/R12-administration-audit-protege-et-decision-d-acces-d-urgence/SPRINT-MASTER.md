# SPRINT-MASTER — R12: Administration, audit protégé et décision d'accès d'urgence

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-03 / IMP-05. Hôte documentaire source unique: IMP-03. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md`, `Docs/Implementations/IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Définir l'applicabilité de l'accès d'urgence, verrouiller les rôles administratifs et protéger l'audit complet sans confondre la trace minimale R03.

- Capacités Phase 5: CF-02; CF-04; CF-10.
- Stories: US-012; US-016; US-017.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US012-01** (IMP-05; primaire dans R12-A) — Étant donné l'indisponibilité de la dépendance concernée, lorsque l'accès d'urgence est invoqué par un rôle autorisé, alors il utilise une preuve distincte et produit une trace vérifiable. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US012-02** (IMP-05; primaire dans R12-A) — Étant donné un rôle, une preuve ou une approbation insuffisante, lorsque l'accès d'urgence est tenté, alors il est refusé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US016-01** (IMP-03; primaire dans R12-B) — Étant donné un opérateur non habilité, lorsque celui-ci tente de créer, élever ou modifier un compte, alors l'opération est refusée et tracée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US016-02** (IMP-03; primaire dans R12-B) — Étant donné une opération sensible nécessitant approbation, lorsque l'approbateur est absent ou non distinct selon la politique, alors l'opération n'est pas exécutée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US017-01** (IMP-03; primaire dans R12-C) — Étant donné une opération sensible, lorsque l'événement est journalisé, alors acteur, type, cible, horodatage et résultat sont conservés sans mot de passe, code, cookie, jeton ou secret. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US017-02** (IMP-03; primaire dans R12-C) — Étant donné un rôle non autorisé, lorsque le journal est consulté ou modifié, alors l'accès est refusé et l'essai est lui-même signalé conformément à la politique. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: R03 roles/orders; R01 authority/data scope; owner risk/retention; US-012 applicability adjudicator; R10/R11 context for any emergency operational effect. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R03 roles/orders; R01 authority/data scope; owner risk/retention; US-012 applicability adjudicator; R10/R11 context for any emergency operational effect.
- Dépendances: R03 first. R12-01 decision is a gate; R12 admin and audit can proceed with synthetic test data. Emergency implementation only if authorized decision says applicable.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R13 consumes incident/audit responsibilities and independent source; any emergency path remains separate gate with explicit approval.

## Ordre des sous-phases

- **R12-A — Décider l'applicabilité et l'autorité de l'accès d'urgence**: `Docs/Implementations/IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-A-decider-l-applicabilite-et-l-autorite-de-l-acces-d-urgence/PROMPT.md`
- **R12-B — Autoriser les opérations d'administration et borner les rôles**: `Docs/Implementations/IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-B-autoriser-les-operations-d-administration-et-borner-les-roles/PROMPT.md`
- **R12-C — Protéger l'audit complet, l'accès et la rétention**: `Docs/Implementations/IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-C-proteger-l-audit-complet-l-acces-et-la-retention/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-012.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-016.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-017.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R12-A: app/lib/mfa/recovery.mjs comme modèle seulement; emergency access implementation not identified; decision register/authority.
- R12-B: app/lib/authz.mjs; app/lib/lifecycle/order.mjs; app/server.mjs; admin console product not identified.
- R12-C: Audit module/storage/access path not identified; app/server.mjs and tests boundaries are inspection points, not assumed complete audit.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Décision US-012 motivée; rôles admin/revocation of admin rights; audit events minimal, access controlled, secret-free, integrity/retention decided.
- Tests/vérifications catalogue: Role boundary, audit filter, access, tamper, retention, event completeness; emergency scenario only if scope/authority approved.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `python scripts/phase5/check_phase5_plan.py`
- `git diff --check`
- `node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs`
- `node --test app/tests/07-http-security-boundaries.test.mjs`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US-012 accepted only after human decision and proof or motivated non-applicability; US016/017 tested separately; audit minimal R03 not overclaimed.
- Résultats attendus: Décision US-012 motivée; rôles admin/revocation of admin rights; audit events minimal, access controlled, secret-free, integrity/retention decided.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R13 consumes incident/audit responsibilities and independent source; any emergency path remains separate gate with explicit approval. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-03 (AC-US016-01, AC-US016-02, AC-US017-01, AC-US017-02), IMP-05 (AC-US012-01, AC-US012-02).

# SPRINT-MASTER — R07: Demande de données et minimisation

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-01. Hôte documentaire source unique: IMP-01. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Permettre une demande de données bornée, identifiée et acheminée au rôle autorisé sans divulguer les données au mauvais acteur.

- Capacités Phase 5: CF-19.
- Stories: US-024.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US024-01** (IMP-01; primaire dans R07-A; appui dans R07-C) — Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US024-02** (IMP-01; primaire dans R07-B; appui dans R07-C) — Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: R01 flux/finalités et champs; R03 identifiant/roles; responsables et canal connus. Utiliser cas synthétiques si canal réel absent. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 flux/finalités et champs; R03 identifiant/roles; responsables et canal connus. Utiliser cas synthétiques si canal réel absent.
- Dépendances: R01, R03; R07 peut être planifié tôt mais exécution d'une demande réelle exige identité/owner/canal.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R09 réutilise le parcours accessible; R14 consomme classification/format de données. Toute action d'effacement/export réel requiert une décision distincte.

## Ordre des sous-phases

- **R07-A — Définir le catalogue minimal de données demandables**: `Docs/Implementations/IMP-01-scope-data-governance/R07/R07A/PROMPT.md`
- **R07-B — Autoriser le demandeur et acheminer vers le bon responsable**: `Docs/Implementations/IMP-01-scope-data-governance/R07/R07B/PROMPT.md`
- **R07-C — Vérifier la réponse minimale et tracer la décision**: `Docs/Implementations/IMP-01-scope-data-governance/R07/R07C/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-024.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R07-A: Schémas de data et app/fixtures synthetic; formulaire ou API de demande produit non identifié.
- R07-B: app/lib/authz.mjs seulement comme brique à inspecter; support/canal/application cible non identifié.
- R07-C: Système de stockage/export cible non identifié; fixtures synthétiques éventuelles; registre canonique d'acceptation en lecture.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Demande minimisée traçable; contrôle d'identité/autorisation; refus ou transfert contrôlé si rôle/canal inconnu.
- Tests/vérifications catalogue: Tests de champ allowlist/minimisation, identité/role, demande partielle, refus mauvais rôle et tabletop du canal.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `python scripts/phase5/check_phase5_plan.py`
- `git diff --check`
- `node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs`
- `node scripts/phase6/Check-StoryTracking.mjs`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: Les AC-US024-01/02 possèdent preuve séparée; aucun export réel ou divulgation n'a lieu sans mandat.
- Résultats attendus: Demande minimisée traçable; contrôle d'identité/autorisation; refus ou transfert contrôlé si rôle/canal inconnu.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R09 réutilise le parcours accessible; R14 consomme classification/format de données. Toute action d'effacement/export réel requiert une décision distincte. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-01 (AC-US024-01, AC-US024-02).

## Addendum — gouvernance et décision de route du porteur (2026-11-03)

Le porteur est l’unique propriétaire et décideur de produit/technique d’EM AUTH. Le directeur intervient pour les dépenses/services payants et la revue-cadrage finale; les formulations générales de ce master sur une « autorité compétente » ne désignent pas le directeur comme approbateur projet. Les obligations externes restent à qualifier uniquement si une cible ou un traitement réel est envisagé.

Voie A locale/synthétique prioritaire; mini-allowlist de la démo approuvée : `subject` + `email`, rôles et secrets exclus. Voie B cliente réelle ultérieure et distincte, sans accès réel autorisé pour l’instant. R07-B peut avancer en tabletop avec le porteur comme destinataire logique; la préparation est décrite dans `R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md`. Aucun workflow UI/API, canal réel ou acceptation AC-US024-02 n’en est déduit.

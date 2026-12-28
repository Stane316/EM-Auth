# SPRINT-MASTER — R11: Retrait par cible, mesure et décision fail-closed

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-06. Hôte documentaire source unique: IMP-06. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Définir un protocole acyclique, observer chaque cible puis agréger les délais et refuser l'action lorsque l'état requis est inconnu.

- Capacités Phase 5: CF-12; CF-13.
- Stories: US-014; US-015; US-019.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US014-01** (IMP-06; primaire dans R11-C) — Étant donné un ordre autorisé horodaté t0, lorsque chaque cible répond aux sondes prévues, alors les résultats et bornes d'observation sont enregistrés par cible, séparément. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US014-02** (IMP-06; primaire dans R11-C) — Étant donné une cible inaccessible ou non testée, lorsque le bilan est produit, alors cette cible est `INCONNU`/`BLOCKED` selon la cause et aucun succès global n'est revendiqué. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US014-03** (IMP-06; primaire dans R11-C) — Étant donné aucun seuil métier approuvé, lorsque le résultat technique est publié, alors aucune conclusion d'acceptation métier ou délai garanti n'est produite. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US015-01** (IMP-06; primaire dans R11-B; appui dans R11-A) — Étant donné une session BFF existante avec `writer`, lorsque le rôle est retiré côté IdP, alors l'accès à l'API est essayé sur la session existante et le résultat observé est reporté sans présumer le refus instantané. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US015-02** (IMP-06; primaire dans R11-B) — Étant donné une nouvelle session après le retrait, lorsque l'utilisateur demande une ressource nécessitant le rôle, alors le résultat de nouvelle autorisation est observé séparément. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US015-03** (IMP-06; primaire dans R11-B) — Étant donné aucun refus stable dans la fenêtre, lorsque la mesure est close, alors le délai reste INCONNU/non borné et l'écart reste visible. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US019-01** (IMP-06; primaire dans R11-D) — Étant donné un contrôle d'état requis indisponible, lorsque l'action sensible est demandée, alors l'action est refusée avec une indication utilisable et un verdict technique distinct. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US019-02** (IMP-06; primaire dans R11-D) — Étant donné que la panne ou l'état n'a pas été observé, lorsque le bilan est produit, alors le résultat est BLOCKED/INCONNU selon la cause et jamais compté comme PASS. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: R10 distinction suspension/session; liste cibles/API/RP autorisées; clock, test accounts, threshold owner, probes and rollback. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R10 distinction suspension/session; liste cibles/API/RP autorisées; clock, test accounts, threshold owner, probes and rollback.
- Dépendances: R10 plus R05 routes/sessions and R01 scope. Ordre interne: protocole → probes US-015 → agrégation US-014 → fail-closed US-019.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R12/R13 consume source of truth, audit and measures; any unknown target blocks only claims/actions dependent on it.

## Ordre des sous-phases

- **R11-A — Fixer un protocole de retrait et d'observation acyclique**: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-A-fixer-un-protocole-de-retrait-et-d-observation-acyclique/PROMPT.md`
- **R11-B — Exercer les sondes de retrait US-015 par cible**: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-B-exercer-les-sondes-de-retrait-us-015-par-cible/PROMPT.md`
- **R11-C — Agrégation et mesure temporelle US-014**: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-C-agregation-et-mesure-temporelle-us-014/PROMPT.md`
- **R11-D — Appliquer fail-closed US-019 sur état invérifiable**: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-D-appliquer-fail-closed-us-019-sur-etat-inverifiable/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-014.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-015.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-019.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R11-A: app/lib/lifecycle/measure.mjs; app/lib/lifecycle/withdrawal.mjs; target inventory and probes only after scope approval.
- R11-B: app/lib/lifecycle/withdrawal.mjs; app/lib/lifecycle/revocation.mjs; app/tests-s06/03-retrait-droits.test.mjs; 05-rejeu-cibles.test.mjs; actual target adapters unknown.
- R11-C: app/lib/lifecycle/measure.mjs; app/tests-s06/06-mesure.test.mjs; observation ledger from R11-B.
- R11-D: app/lib/lifecycle/measure.mjs; app/lib/lifecycle/withdrawal.mjs; app/tests-s06/07-refus-deja-effectifs.test.mjs; model-boundaries.test.mjs.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Observations timestampées par target/session; délai calculé de façon transparente; cible non observée demeure INCONNU; action dépendante échoue en sécurité.
- Tests/vérifications catalogue: Tests pure models, fault injection isolated, HTTP/API/IdP/RP each separate; verify negative evidence and no mutation on unknown.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `node --test app/tests-s06/06-mesure.test.mjs app/tests-s06/05-rejeu-cibles.test.mjs`
- `node --test app/tests-s06/03-retrait-droits.test.mjs app/tests-s06/05-rejeu-cibles.test.mjs`
- `node --test app/tests-s06/06-mesure.test.mjs`
- `node --test app/tests-s06/07-refus-deja-effectifs.test.mjs app/tests-s06/09-model-boundaries.test.mjs`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: 8 AC par cible et niveau de preuve; test state restored; no threshold or target coverage extrapolated; US-019 verdict distinct from functional failure.
- Résultats attendus: Observations timestampées par target/session; délai calculé de façon transparente; cible non observée demeure INCONNU; action dépendante échoue en sécurité.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R12/R13 consume source of truth, audit and measures; any unknown target blocks only claims/actions dependent on it. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-06 (AC-US014-01, AC-US014-02, AC-US014-03, AC-US015-01, AC-US015-02, AC-US015-03, AC-US019-01, AC-US019-02).

# SPRINT-MASTER — R13: Incident, support, continuité et objectifs de service

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-08 / IMP-09. Hôte documentaire source unique: IMP-08. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-08-incident-and-support/IMPLEMENTATION-MASTER.md`, `Docs/Implementations/IMP-09-continuity-and-service-levels/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Séparer la réponse humaine au support/incident des mécanismes de restauration/mesure, en qualifiant owners, source d'état et limites.

- Capacités Phase 5: CF-14; CF-15; CF-16; CF-17.
- Stories: US-018; US-020; US-021; US-022.
- Périmètre AC: - **AC-US018-01** (US-018, selon trace Phase 5) — Étant donné un incident fictif, lorsque l'opérateur le qualifie, alors l'événement, la cible, les éléments expurgés et la décision sont conservés avec accès limité. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US018-02** (US-018, selon trace Phase 5) — Étant donné un acteur ou délai réglementaire inconnu, lorsque l'escalade est nécessaire, alors le système n'invente aucune notification ni échéance et dirige le cas vers le responsable identifié. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US020-01** (US-020, selon trace Phase 5) — Étant donné une sauvegarde autorisée, lorsque la restauration est répétée en environnement isolé, alors l'intégrité et le résultat sont vérifiés sans modifier la production ou un système réel. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US020-02** (US-020, selon trace Phase 5) — Étant donné un retrait postérieur au point de sauvegarde, lorsque l'environnement restauré est évalué avant ouverture, alors le retrait est réconcilié et l'accès reste fermé tant que l'état est inconnu. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US021-01** (US-021, selon trace Phase 5) — Étant donné un cas nécessitant une assistance, lorsque l'utilisateur suit le canal documenté, alors le destinataire et les responsabilités sont identifiés. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US021-02** (US-021, selon trace Phase 5) — Étant donné l'absence de relais habilité, lorsque le service ne peut poursuivre sûrement, alors la capacité est signalée indisponible plutôt que de confier l'opération à un acteur non autorisé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US022-01** (US-022, selon trace Phase 5) — Étant donné chaque fonction critique, lorsque le service est proposé pour usage réel, alors indicateur, méthode, fenêtre, responsable et seuil convenu sont documentés. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US022-02** (US-022, selon trace Phase 5) — Étant donné un seuil absent, lorsque les mesures sont présentées, alors la conclusion métier reste INCONNUE et aucun SLA n'est annoncé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: R01 owners/flows, R03/R12 roles/audit, R10/R11 lifecycle/measure; persistence and independent revocation source for restore; BIA decision-maker and support actors. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 owners/flows, R03/R12 roles/audit, R10/R11 lifecycle/measure; persistence and independent revocation source for restore; BIA decision-maker and support actors.
- Dépendances: IMP-08 and IMP-09 share the R13 planning increment but have separate owners, evidence and closure. R11 state source precedes restore exercise.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R14 can consume support/service scope; deployment or G4 remains a distinct human gate.

## Ordre des sous-phases

- **R13-A — Qualifier les scénarios d'incident et les limites de preuve**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/PROMPT.md`
- **R13-B — Exercer support, relais et absence de canal habilité**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-B-exercer-support-relais-et-absence-de-canal-habilite/PROMPT.md`
- **R13-C — Restaurer isolément sans réactiver un retrait post-snapshot**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/PROMPT.md`
- **R13-D — Définir mesures de service, objectifs et portée de conclusion**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/PROMPT.md`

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
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-018.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-020.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-021.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-022.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R13-A: Blueprint/Documentation/08-OPERATIONS/; app/tests/07-http-security-boundaries.mjs as test reference; incident-management product tooling not identified.
- R13-B: Runbooks in Blueprint/Documentation/08-OPERATIONS; support UI/ticketing/roster not identified.
- R13-C: bench/compose.yaml as local lab only; app/lib/lifecycle/measure.mjs and app/tests-s06 are models; product persistence/backup not identified.
- R13-D: Blueprint/Documentation/08-OPERATIONS/; bench/ diagnostics only as local exercise; production SLI source not identified.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Tabletop incident/escalade sans promesse de canal; support availability/absence explicitly represented; isolated restore reconciles post-snapshot revoke; service objectives based on approved method or unknown.
- Tests/vérifications catalogue: Tabletop with named roles; restore isolated synthetic only under mandate; checksum, access denied after restore; metric calculations/threshold review.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

Commandes agrégées uniquement depuis les fiches Phase 5:
- (Tabletop checklist
- (no product restore command identified)
- docker compose -f bench/compose.yaml config only as lab config validation
- git diff --check
- no automated command exists until channel identified)
- node --test app/tests-s06/06-mesure.test.mjs
- python scripts/phase5/check_phase5_plan.py

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: 8 AC independently covered; named operators/channel/backup/thresholds or INCONNU; never claim 24/7, SLA, G4 or production readiness from plan.
- Résultats attendus: Tabletop incident/escalade sans promesse de canal; support availability/absence explicitly represented; isolated restore reconciles post-snapshot revoke; service objectives based on approved method or unknown.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: R14 can consume support/service scope; deployment or G4 remains a distinct human gate. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-08 (AC-US018-01, AC-US018-02, AC-US021-01, AC-US021-02), IMP-09 (AC-US020-01, AC-US020-02, AC-US022-01, AC-US022-02).

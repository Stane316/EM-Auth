# SPRINT-MASTER — R14: Réversibilité, export sous mandat et comparaison économique

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-10. Hôte documentaire source unique: IMP-10. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-10-exit-and-total-cost/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Préparer une sortie contrôlée et une comparaison TCO de périmètres équivalents avant tout engagement fournisseur.

- Capacités Phase 5: CF-22; CF-23.
- Stories: US-027; US-028.
- Périmètre AC: - **AC-US027-01** (US-027, selon trace Phase 5) — Étant donné un mandat de sortie et un format approuvé, lorsque l'export est exécuté, alors seules les données autorisées sont exportées et le résultat est contrôlé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US027-02** (US-027, selon trace Phase 5) — Étant donné des identifiants, rôles ou facteurs non mappés, lorsque la sortie est évaluée, alors elle n'est pas déclarée réussie avant réconciliation et ré-enrôlement requis. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US028-01** (US-028, selon trace Phase 5) — Étant donné des options de solution, lorsque l'étude est validée, alors mêmes fonctions, horizon, volumes et niveaux de service sont comparés et les hypothèses sont visibles. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US028-02** (US-028, selon trace Phase 5) — Étant donné un tarif ou poste de coût manquant, lorsque le total est présenté, alors le coût reste incomplet/inconnu et n'est pas présenté comme budget approuvé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: R01 inventory, R03 identity/roles, R07 data, R13 support/capability; export scope/formats/mandate and dated comparable offers/cost sources. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 inventory, R03 identity/roles, R07 data, R13 support/capability; export scope/formats/mandate and dated comparable offers/cost sources.
- Dépendances: Pré-screen may start earlier; full exit/export and comparative decision depend on R01/R03/R07/R13 evidence.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: Pack supports human decision G5/contract; agent stops before purchasing, migration of real users or production cutover.

## Ordre des sous-phases

- **R14-A — Fixer mandat de sortie, périmètre et formats cibles**: `Docs/Implementations/IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-A-fixer-mandat-de-sortie-perimetre-et-formats-cibles/PROMPT.md`
- **R14-B — Tester intégrité d'export et écarts de portabilité d'identité**: `Docs/Implementations/IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-B-tester-integrite-d-export-et-ecarts-de-portabilite-d-identite/PROMPT.md`
- **R14-C — Comparer le TCO sur des offres et hypothèses équivalentes**: `Docs/Implementations/IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-C-comparer-le-tco-sur-des-offres-et-hypotheses-equivalentes/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-027.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-028.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R14-A: Export service/schema not identified; app/fixtures synthetic only; source/destination systems to locate.
- R14-B: Export/mapping module not identified; app fixture patterns may be reused only for synthetic data.
- R14-C: TCO model/documentation available; live vendor quote/source not presumed; decision workbook source to inspect.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Export fictif allowlisted and reconciled, non-portable factors flagged/re-enrollment steps, TCO comparison with equivalent scope/horizon and explicit unknowns.
- Tests/vérifications catalogue: Allowlist, checksum, mapping, import/reconciliation fixture; formula/source and sensitivity review; no real export or purchase.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

Commandes agrégées uniquement depuis les fiches Phase 5:
- (no authoritative price fetch command
- (no export command exists
- define after component discovery)
- git diff --check
- python scripts/phase5/check_phase5_plan.py
- use source documents only)

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US027 and US028 separately evidenced; export only under mandate; missing cost not zero; no vendor, budget or G5 decision implied.
- Résultats attendus: Export fictif allowlisted and reconciled, non-portable factors flagged/re-enrollment steps, TCO comparison with equivalent scope/horizon and explicit unknowns.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: Pack supports human decision G5/contract; agent stops before purchasing, migration of real users or production cutover. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-10 (AC-US027-01, AC-US027-02, AC-US028-01, AC-US028-02).

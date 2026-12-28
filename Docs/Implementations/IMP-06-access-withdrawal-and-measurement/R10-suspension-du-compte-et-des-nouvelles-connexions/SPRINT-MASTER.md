# SPRINT-MASTER — R10: Suspension du compte et des nouvelles connexions

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-06. Hôte documentaire source unique: IMP-06. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Démontrer la suspension autorisée et distinguer son effet sur nouvelles connexions, sessions existantes et restauration.

- Capacités Phase 5: CF-11.
- Stories: US-013.
- Périmètre AC: - **AC-US013-01** (US-013, selon trace Phase 5) — Étant donné un ordre autorisé et le compte cible vérifié, lorsque l'état est passé à désactivé, alors une nouvelle authentification réelle contre l'IdP de test est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US013-02** (US-013, selon trace Phase 5) — Étant donné une nouvelle connexion refusée, lorsque les sessions existantes sont examinées, alors leur état est mesuré séparément et n'est pas déclaré fermé par extrapolation. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US013-03** (US-013, selon trace Phase 5) — Étant donné la fin de la mesure, lorsque le mandat prévoit la restauration, alors le même compte est réactivé et son état initial vérifié; aucune suppression n'est faite. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: R03 identité/role, R04/R05 login/session, cible/IdP de test, compte fictif, autorisation et rollback; protocole de mesure préparé depuis R01. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R03 identité/role, R04/R05 login/session, cible/IdP de test, compte fictif, autorisation et rollback; protocole de mesure préparé depuis R01.
- Dépendances: R03-R05 et R01. Ne pas substituer une révocation multi-cible (R11) à la suspension.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R11 prend protocole et constat des sessions existantes pour mesures de retrait par cible.

## Ordre des sous-phases

- **R10-A — Contrôler l'autorité et l'effet sur les nouvelles connexions**: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/R10-A-controler-l-autorite-et-l-effet-sur-les-nouvelles-connexions/PROMPT.md`
- **R10-B — Séparer sessions en cours, fenêtre d'effet et rétablissement**: `Docs/Implementations/IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/R10-B-separer-sessions-en-cours-fenetre-d-effet-et-retablissement/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-013.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R10-A: app/lib/lifecycle/suspension.mjs; app/lib/lifecycle/order.mjs; app/tests-s06/02-suspension.test.mjs; IdP adapter only if present.
- R10-B: app/lib/lifecycle/suspension.mjs; app/lib/lifecycle/measure.mjs; app/tests-s06/04-sessions-jetons.test.mjs; target session records if authorized.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Nouvelles connexions bloquées selon le contrat; sessions déjà actives évaluées séparément; restauration testée après état initial.
- Tests/vérifications catalogue: Rejouer tests S06 model; exercer sur simulateur puis IdP de test autorisé; comparer avant/après/new/existing session.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

Commandes agrégées uniquement depuis les fiches Phase 5:
- node --test app/tests-s06/02-suspension.test.mjs
- node --test app/tests-s06/02-suspension.test.mjs app/tests-s06/04-sessions-jetons.test.mjs app/tests-s06/06-mesure.test.mjs
- npm --prefix app run test:s06

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US-013-01/02/03 séparés et preuves par surface; rollback/restore état initial attesté; cibles absentes restent inconnues.
- Résultats attendus: Nouvelles connexions bloquées selon le contrat; sessions déjà actives évaluées séparément; restauration testée après état initial.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: R11 prend protocole et constat des sessions existantes pour mesures de retrait par cible. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-06 (AC-US013-01, AC-US013-02, AC-US013-03).

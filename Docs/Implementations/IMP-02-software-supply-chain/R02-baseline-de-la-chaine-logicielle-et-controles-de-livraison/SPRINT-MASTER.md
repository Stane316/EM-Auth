# SPRINT-MASTER — R02: Baseline de la chaîne logicielle et contrôles de livraison

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-02. Hôte documentaire source unique: IMP-02. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-02-software-supply-chain/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Qualifier la chaîne réellement présente et établir des contrôles reproductibles de build/dépendances sans reconstruire les artefacts déjà existants.

- Capacités Phase 5: CF-24.
- Stories: US-029.
- Périmètre AC: - **AC-US029-01** (US-029, selon trace Phase 5) — Étant donné un candidat livré, lorsque les dépendances sont contrôlées, alors versions, licence et advisories sont associés au build et les éléments bloquants ont un correctif ou une exception autorisée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US029-02** (US-029, selon trace Phase 5) — Étant donné une mise à jour de dépendance, lorsque le changement est intégré, alors les tests concernés et l'inventaire sont rejoués et versionnés. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: Accès local au dépôt et versions d'outils identifiées; disponibilité de forge/CI non présumée. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: Accès local au dépôt et versions d'outils identifiées; disponibilité de forge/CI non présumée.
- Dépendances: Aucun; activités locales peuvent avancer en parallèle de R01. Les exigences découvertes deviennent garde de fini transversal.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: Ajouter les gates pertinentes à chaque Rxx; une chaîne de livraison insuffisante n'autorise ni service réel ni déploiement.

## Ordre des sous-phases

- **R02-A — Établir la baseline reproductible du dépôt**: `Docs/Implementations/IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-A-etablir-la-baseline-reproductible-du-depot/PROMPT.md`
- **R02-B — Qualifier les dépendances et les règles de mise à jour**: `Docs/Implementations/IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-B-qualifier-les-dependances-et-les-regles-de-mise-a-jour/PROMPT.md`
- **R02-C — Exercer un cycle de mise à jour et de non-régression**: `Docs/Implementations/IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-C-exercer-un-cycle-de-mise-a-jour-et-de-non-regression/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-029.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R02-A: app/package.json et package-lock.json; bench/package.json; .github/workflows/ci.yml; tests app/tests, tests-s05, tests-s06 et bench/tests.
- R02-B: app/package-lock.json; bench lockfiles; .github/workflows/ci.yml; configuration forge à localiser et à examiner en lecture.
- R02-C: Lockfiles et tests existants; configuration CI réellement trouvée; aucun nouveau fichier applicatif nécessaire sauf gap autorisé distinct.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Baseline reproductible, inventaire de lockfiles/workflows et écarts, stratégie de mise à jour testée sur environnement sûr, état CI observé ou BLOCKED.
- Tests/vérifications catalogue: Replay du banc/tests existants, audit lockfiles et exécution contrôlée des workflows accessibles; toute indisponibilité externe rapportée comme BLOCKED.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

Commandes agrégées uniquement depuis les fiches Phase 5:
- (commande d'audit de forge uniquement si le workflow configuré la documente)
- git diff --check
- node --version
- npm --prefix app audit --package-lock-only
- npm --prefix app ls --depth=0
- npm --prefix app run test:s05
- npm --prefix app run test:s06
- npm --prefix app test
- npm --version

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US-029-01/02 ont références de build/version/commande/résultat; les contrôles couvrent au moins la baseline et le cycle de mise à jour; aucun scan non exécuté n'est revendiqué.
- Résultats attendus: Baseline reproductible, inventaire de lockfiles/workflows et écarts, stratégie de mise à jour testée sur environnement sûr, état CI observé ou BLOCKED.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: Ajouter les gates pertinentes à chaque Rxx; une chaîne de livraison insuffisante n'autorise ni service réel ni déploiement. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-02 (AC-US029-01, AC-US029-02).

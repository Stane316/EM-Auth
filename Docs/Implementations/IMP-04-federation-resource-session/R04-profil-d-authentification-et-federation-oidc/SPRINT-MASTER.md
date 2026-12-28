# SPRINT-MASTER — R04: Profil d'authentification et fédération OIDC

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-04. Hôte documentaire source unique: IMP-04. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-04-federation-resource-session/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Qualifier le contrat de profil, puis démontrer la fédération et le refus d'accès suivant les AC sans assimiler login et autorisation métier.

- Capacités Phase 5: CF-05.
- Stories: US-004; US-006.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US004-01** (IMP-04; primaire dans R04-C) — Étant donné une politique de profil explicitement définie, lorsque l'utilisateur fournit une authentification conforme, alors une session authentifiée est créée sans lui accorder à elle seule des droits métier. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US004-02** (IMP-04; primaire dans R04-C) — Étant donné une politique inconnue ou un échec d'authentification, lorsque l'utilisateur tente l'accès, alors l'accès est refusé sans révéler l'existence d'un autre compte. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US006-01** (IMP-04; primaire dans R04-A) — Étant donné une transaction OIDC valide, lorsque le code revient sur le callback attendu et que les paramètres/jetons sont valides, alors une session est créée pour le sujet attendu. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US006-02** (IMP-04; primaire dans R04-B) — Étant donné state/nonce/issuer/audience/signature/redirect incorrect, expiré ou rejoué, lorsque le callback est traité, alors aucune session n'est accordée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US006-03** (IMP-04; primaire dans R04-B) — Étant donné une URL ou un host non approuvé, lorsque la redirection est évaluée, alors aucun open redirect ni substitution de destination n'est accepté. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: R01 profil/target décision disponible; R03 sujet/order; IdP/RP de test et redirect allowlist décidés pour toute intégration réelle, sinon doubles/synthétique. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 profil/target décision disponible; R03 sujet/order; IdP/RP de test et redirect allowlist décidés pour toute intégration réelle, sinon doubles/synthétique.
- Dépendances: R03; décision de profil R01; sous-phases strictement contrat → OIDC → comportement profil/refus.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R05 peut qualifier routes/session; R06 utilise le niveau de session identifié. Profil inconnu bloque le cas réel sans bloquer l'analyse locale.

## Ordre des sous-phases

- **R04-A — Décider le contrat de profil et les claims requis**: `Docs/Implementations/IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-A-decider-le-contrat-de-profil-et-les-claims-requis/PROMPT.md`
- **R04-B — Exécuter la transaction fédérée avec validation stricte**: `Docs/Implementations/IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-B-executer-la-transaction-federee-avec-validation-stricte/PROMPT.md`
- **R04-C — Vérifier la connexion par profil et le refus sûr**: `Docs/Implementations/IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-C-verifier-la-connexion-par-profil-et-le-refus-sur/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-004.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-006.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R04-A: app/lib/oidc.mjs et app/lib/keycloak.mjs comme implémentations labo; profile policy/claim config cible à localiser.
- R04-B: app/lib/oidc.mjs; app/server.mjs; app/tests/01-oidc-transaction.test.mjs; app/tests/02-token-validation.test.mjs; Keycloak labo.
- R04-C: app/server.mjs; app/lib/oidc.mjs; app/lib/session.mjs; app/tests/02-token-validation.test.mjs.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Contrat de claims/profil explicite; transaction OIDC validée et erreurs traitées; sessions seulement pour authentification conforme et refus non-éloquent.
- Tests/vérifications catalogue: Suites OIDC transaction/token, redirect/state/nonce/issuer/audience; intégration réelle isolée des tests à doubles; refus et non-énumération.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `python scripts/phase5/check_phase5_plan.py`
- `git diff --check`
- `node --test app/tests/01-oidc-transaction.test.mjs app/tests/02-token-validation.test.mjs`
- `npm --prefix app run test:stable`
- `node --test app/tests/02-token-validation.test.mjs`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US-006 et US-004 tracées individuellement; aucun droit métier implicite; tout test nécessitant IdP cible absent reste BLOCKED.
- Résultats attendus: Contrat de claims/profil explicite; transaction OIDC validée et erreurs traitées; sessions seulement pour authentification conforme et refus non-éloquent.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R05 peut qualifier routes/session; R06 utilise le niveau de session identifié. Profil inconnu bloque le cas réel sans bloquer l'analyse locale. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-04 (AC-US004-01, AC-US004-02, AC-US006-01, AC-US006-02, AC-US006-03).

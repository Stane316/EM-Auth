# SPRINT-MASTER — R06: Facteur fort et fraîcheur des actions sensibles

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-05. Hôte documentaire source unique: IMP-05. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Protéger une action classée sensible par preuve conforme, liée à l'action/session et suffisamment fraîche selon une décision approuvée.

- Capacités Phase 5: CF-08.
- Stories: US-005; US-009.
- Périmètre AC: - **AC-US005-01** (US-005, selon trace Phase 5) — Étant donné une action classée sensible, lorsque la preuve forte requise est absente, invalide ou trop ancienne, alors l'action est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US005-02** (US-005, selon trace Phase 5) — Étant donné une cérémonie WebAuthn requise, lorsque la preuve est valide et satisfait l'exigence de vérification utilisateur définie, alors la décision est liée à l'action et à la session attendues. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US005-03** (US-005, selon trace Phase 5) — Étant donné une indisponibilité du facteur, lorsque l'utilisateur demande une alternative, alors aucune désactivation globale de MFA ni substitution silencieuse par OTP n'est faite. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US009-01** (US-009, selon trace Phase 5) — Étant donné une preuve fraîche conforme à la politique et liée à l'action demandée, lorsque l'action est évaluée, alors elle peut être autorisée sous réserve des autres droits. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US009-02** (US-009, selon trace Phase 5) — Étant donné une preuve absente, ancienne ou remplacée seulement par un refresh silencieux, lorsque l'action est demandée, alors elle est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: R03-05; classe d'action, force facteur, UV/fraîcheur et niveau décidés; navigateur/authenticator de test si cérémonie demandée. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R03-05; classe d'action, force facteur, UV/fraîcheur et niveau décidés; navigateur/authenticator de test si cérémonie demandée.
- Dépendances: R03, R04 et R05. Les politiques/acteurs manquants sont blockers, pas des defaults agents.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R08 reprend la récupération sous les mêmes critères; R09 évalue l'utilisabilité et accessibilité du parcours.

## Ordre des sous-phases

- **R06-A — Classer l'action sensible et fixer la politique de preuve**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-A-classer-l-action-sensible-et-fixer-la-politique-de-preuve/PROMPT.md`
- **R06-B — Lier la cérémonie WebAuthn au sujet, à l'action et à la session**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-B-lier-la-ceremonie-webauthn-au-sujet-a-l-action-et-a-la-session/PROMPT.md`
- **R06-C — Appliquer la fraîcheur et fermer les échecs sans contournement**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-C-appliquer-la-fraicheur-et-fermer-les-echecs-sans-contournement/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-005.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-009.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R06-A: app/lib/mfa/sensitive-action.mjs; app/lib/mfa/_contrat.mjs; policy fixture synthétique; UI d'action cible à qualifier.
- R06-B: app/lib/mfa/webauthn-ceremony.mjs; app/lib/mfa/enrolment.mjs; app/tests-s05/03-action-sensible.test.mjs; browser lab seulement comme prototype.
- R06-C: app/lib/mfa/sensitive-action.mjs; app/lib/mfa/webauthn-ceremony.mjs; app/tests-s05/03-action-sensible.test.mjs; 07-niveaux-preuve.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Action sensible refusée si preuve absente/faible/ancienne; cérémonie valide liée au bon challenge et à la bonne action; audit des refus.
- Tests/vérifications catalogue: Réutiliser tests S05; unitaires liaison/replay/fraîcheur; cérémonie WebAuthn réelle uniquement sur RP/appareil qualifié; vérification UX d'alternative sûre.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

Commandes agrégées uniquement depuis les fiches Phase 5:
- node --test app/tests-s05/03-action-sensible.test.mjs app/tests-s05/07-niveaux-preuve.test.mjs
- npm --prefix app run test:s05

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US-005/009 prouvées séparément, niveaux assurance distingués; aucun facteur weak/old/replay permet mutation.
- Résultats attendus: Action sensible refusée si preuve absente/faible/ancienne; cérémonie valide liée au bon challenge et à la bonne action; audit des refus.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: R08 reprend la récupération sous les mêmes critères; R09 évalue l'utilisabilité et accessibilité du parcours. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-05 (AC-US005-01, AC-US005-02, AC-US005-03, AC-US009-01, AC-US009-02).

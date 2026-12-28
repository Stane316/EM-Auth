# SPRINT-MASTER — R03: Ordres d'accès, identité et liaison de compte

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-03. Hôte documentaire source unique: IMP-03. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Gouverner la demande/approbation d'accès et lier une personne au bon sujet sans collision, rejeu ni privilège implicite.

- Capacités Phase 5: CF-02; CF-03.
- Stories: US-002; US-003.
- Périmètre AC: - **AC-US002-01** (US-002, selon trace Phase 5) — Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US002-02** (US-002, selon trace Phase 5) — Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US003-01** (US-003, selon trace Phase 5) — Étant donné deux identités dont l'adresse e-mail coïncide, lorsque le rapprochement est ambigu, alors aucune liaison automatique n'est faite et le cas est suspendu/escaladé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US003-02** (US-003, selon trace Phase 5) — Étant donné une invitation valable destinée au compte attendu, lorsque le destinataire l'accepte après autorisation, alors seul ce compte est activé; invitation expirée, rejouée ou destinée à un autre sujet ne crée aucun accès. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: R01 fournit cible/owner si disponible; source de vérité, rôles d'approbation et identifiants doivent être qualifiés. Sinon, rester sur données synthétiques. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 fournit cible/owner si disponible; source de vérité, rôles d'approbation et identifiants doivent être qualifiés. Sinon, rester sur données synthétiques.
- Dépendances: R01 (périmètre/owners); R02 en garde de livraison. Événement minimal R03 ne dépend pas de l'audit complet R12.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R04/R05 s'appuient sur le sujet et l'ordre; R12 peut augmenter la trace vers audit complet.

## Ordre des sous-phases

- **R03-A — Définir source d'identité, rôle et contrat d'ordre**: `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-A-definir-source-d-identite-role-et-contrat-d-ordre/PROMPT.md`
- **R03-B — Lier identité et invitation sans collision ni rejeu**: `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-B-lier-identite-et-invitation-sans-collision-ni-rejeu/PROMPT.md`
- **R03-C — Attribuer des rôles limités et tracer l'opération minimale**: `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-C-attribuer-des-roles-limites-et-tracer-l-operation-minimale/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-002.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-003.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R03-A: app/lib/lifecycle/order.mjs; app/lib/authz.mjs; app/fixtures/s06-contract.json; API/console cible non identifiée.
- R03-B: app/lib/lifecycle/order.mjs; app/lib/keycloak.mjs uniquement comme intégration labo; stockage/invitation métier à identifier.
- R03-C: app/lib/authz.mjs; app/lib/lifecycle/order.mjs; app/server.mjs; rôle admin produit cible non identifié.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Ordre valide accepté/refusé avec id/horodatage; liaison au sujet contrôlée; invitation expirée/rejouée/étrangère refusée; trace minimale des opérations.
- Tests/vérifications catalogue: Tests positifs/négatifs de rôle, collision, invitation expirée/rejeu, non-mutation sur refus; acteur humain réel seulement si explicitement mandaté.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

Commandes agrégées uniquement depuis les fiches Phase 5:
- node --test app/tests/02-token-validation.test.mjs
- npm --prefix app run test:s06
- npm --prefix app run test:s06 -- --test-name-pattern='contrat|ordre|suspension'
- npm --prefix app test
- python scripts/phase5/check_phase5_plan.py

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: Les quatre AC de R03 ont tests/preuves distincts et aucun effet de droits n'est induit par l'authentification seule; audit minimal reste séparé de US-017.
- Résultats attendus: Ordre valide accepté/refusé avec id/horodatage; liaison au sujet contrôlée; invitation expirée/rejouée/étrangère refusée; trace minimale des opérations.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: R04/R05 s'appuient sur le sujet et l'ordre; R12 peut augmenter la trace vers audit complet. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-03 (AC-US002-01, AC-US002-02, AC-US003-01, AC-US003-02).

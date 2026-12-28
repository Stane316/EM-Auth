# SPRINT-MASTER — R07: Demande de données et minimisation

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-01. Hôte documentaire source unique: IMP-01. Hôte physique n’est pas une fusion/autorité supplémentaire.

Masters d’implémentation concernés: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Permettre une demande de données bornée, identifiée et acheminée au rôle autorisé sans divulguer les données au mauvais acteur.

- Capacités Phase 5: CF-19.
- Stories: US-024.
- Périmètre AC: - **AC-US024-01** (US-024, selon trace Phase 5) — Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US024-02** (US-024, selon trace Phase 5) — Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- Exclusions / limites: R01 flux/finalités et champs; R03 identifiant/roles; responsables et canal connus. Utiliser cas synthétiques si canal réel absent. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 flux/finalités et champs; R03 identifiant/roles; responsables et canal connus. Utiliser cas synthétiques si canal réel absent.
- Dépendances: R01, R03; R07 peut être planifié tôt mais exécution d'une demande réelle exige identité/owner/canal.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R09 réutilise le parcours accessible; R14 consomme classification/format de données. Toute action d'effacement/export réel requiert une décision distincte.

## Ordre des sous-phases

- **R07-A — Définir le catalogue minimal de données demandables**: `Docs/Implementations/IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-A-definir-le-catalogue-minimal-de-donnees-demandables/PROMPT.md`
- **R07-B — Autoriser le demandeur et acheminer vers le bon responsable**: `Docs/Implementations/IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-B-autoriser-le-demandeur-et-acheminer-vers-le-bon-responsable/PROMPT.md`
- **R07-C — Vérifier la réponse minimale et tracer la décision**: `Docs/Implementations/IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-C-verifier-la-reponse-minimale-et-tracer-la-decision/PROMPT.md`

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

Commandes agrégées uniquement depuis les fiches Phase 5:
- git diff --check
- node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs
- node scripts/phase6/Check-StoryTracking.mjs
- python scripts/phase5/check_phase5_plan.py

Vérifier que la commande/config de référence existe et reste adaptée avant exécution; si absente/inadaptée, diagnostiquer, comparer et adopter au besoin une alternative vérifiée avec justification, impacts et mise à jour des références. Procédures manuelles clairement nommées; ne jamais deviner. La commande ne constitue pas autorisation.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: Les AC-US024-01/02 possèdent preuve séparée; aucun export réel ou divulgation n'a lieu sans mandat.
- Résultats attendus: Demande minimisée traçable; contrôle d'identité/autorisation; refus ou transfert contrôlé si rôle/canal inconnu.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Transition: R09 réutilise le parcours accessible; R14 consomme classification/format de données. Toute action d'effacement/export réel requiert une décision distincte. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-01 (AC-US024-01, AC-US024-02).

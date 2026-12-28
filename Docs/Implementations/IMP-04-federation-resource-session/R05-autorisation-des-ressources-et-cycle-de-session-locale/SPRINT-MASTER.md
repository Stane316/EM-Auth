# SPRINT-MASTER — R05: Autorisation des ressources et cycle de session locale

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-04. Hôte documentaire source unique: IMP-04. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-04-federation-resource-session/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Relier chaque route/API qualifiée à des droits explicites et sécuriser session BFF, CSRF et fermeture locale.

- Capacités Phase 5: CF-06; CF-07.
- Stories: US-007; US-008.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US007-01** (IMP-04; primaire dans R05-A) — Étant donné une session sans rôle requis ou un objet hors périmètre, lorsque la ressource est demandée, alors l'API refuse l'action. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US007-02** (IMP-04; primaire dans R05-A) — Étant donné un jeton de mauvais type, mauvaise audience, expiré ou invalide, lorsque l'API le reçoit, alors il est refusé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US007-03** (IMP-04; primaire dans R05-B) — Étant donné un en-tête d'identité falsifié ou une voie directe non autorisée, lorsque la requête atteint la ressource, alors aucune identité n'est accordée par simple confiance à cet en-tête. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US008-01** (IMP-04; primaire dans R05-B) — Étant donné une authentification réussie, lorsque la session est établie, alors son identifiant est renouvelé et le navigateur ne reçoit pas les jetons OIDC. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US008-02** (IMP-04; primaire dans R05-B) — Étant donné une mutation protégée, lorsque le jeton CSRF manque ou est invalide, alors la mutation est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US008-03** (IMP-04; primaire dans R05-C) — Étant donné un logout local, lorsque la session RP est invalidée, alors le cookie rejoué est refusé et l'interface ne prétend pas que l'IdP ou les autres RP sont déconnectés sans observation. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: R01 inventaire route, R03 identité/rôles, R04 profil/session; cible réelle ou labo explicitement borné. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R01 inventaire route, R03 identité/rôles, R04 profil/session; cible réelle ou labo explicitement borné.
- Dépendances: R04 et route list R01. Session/logout local n'attestent pas la fermeture des sessions IdP ou autres RP.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R06/R10/R11/R09 consomment les modèles de session et frontières de ressources; intégration supplémentaire doit être autorisée.

## Ordre des sous-phases

- **R05-A — Mapper les droits à chaque ressource et accès direct**: `Docs/Implementations/IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-A-mapper-les-droits-a-chaque-ressource-et-acces-direct/PROMPT.md`
- **R05-B — Protéger session locale, cookie et requêtes mutantes**: `Docs/Implementations/IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-B-proteger-session-locale-cookie-et-requetes-mutantes/PROMPT.md`
- **R05-C — Fermer la session locale et qualifier les frontières de logout**: `Docs/Implementations/IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-C-fermer-la-session-locale-et-qualifier-les-frontieres-de-logout/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-007.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-008.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R05-A: app/lib/authz.mjs; app/server.mjs; app/tests/04-authz-dependency.test.mjs; routes cible non identifiées hors labo.
- R05-B: app/lib/session.mjs; app/lib/csrf.mjs; app/server.mjs; app/tests/03-session-csrf.test.mjs.
- R05-C: app/lib/session.mjs; app/server.mjs; app/tests/03-session-csrf.test.mjs; browser app/lab si pertinent.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Matrice route→rôle vérifiable, accès direct refusé pour route non autorisée, cookie/session protégé et logout local confirmé.
- Tests/vérifications catalogue: Tests authz API/direct, rôles et ressource, CSRF, rotation cookie, expiration/logout local et non-regression.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs`
- `node --test app/tests/03-session-csrf.test.mjs app/tests/07-http-security-boundaries.test.mjs`
- `node --test app/tests/03-session-csrf.test.mjs`
- `npm --prefix app test`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: Toutes routes du périmètre sont classées; AC-US007/008 prouvés par scénario, états externes distincts et limites communiquées.
- Résultats attendus: Matrice route→rôle vérifiable, accès direct refusé pour route non autorisée, cookie/session protégé et logout local confirmé.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R06/R10/R11/R09 consomment les modèles de session et frontières de ressources; intégration supplémentaire doit être autorisée. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-04 (AC-US007-01, AC-US007-02, AC-US007-03, AC-US008-01, AC-US008-02, AC-US008-03).

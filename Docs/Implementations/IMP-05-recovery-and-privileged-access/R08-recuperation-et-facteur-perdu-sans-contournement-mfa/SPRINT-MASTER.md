# SPRINT-MASTER — R08: Récupération et facteur perdu sans contournement MFA

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-05. Hôte documentaire source unique: IMP-05. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Restaurer l'accès après perte selon une preuve indépendante et un processus autorisé, retirer l'ancien facteur et notifier via un canal vérifié.

- Capacités Phase 5: CF-09.
- Stories: US-010; US-011.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US010-01** (IMP-05; primaire dans R08-A) — Étant donné une preuve indépendante insuffisante ou absente, lorsque la récupération est demandée, alors le dossier reste suspendu/refusé et aucun facteur n'est remplacé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US010-02** (IMP-05; primaire dans R08-A) — Étant donné que l'initiateur et approbateur sont le même compte (même ou autre session), lorsque la reprise est approuvée, alors elle est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US010-03** (IMP-05; primaire dans R08-B) — Étant donné preuve suffisante et approbateur distinct mandaté, lorsque les étapes sont achevées, alors la reprise autorisée est tracée sans exposer le facteur. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US011-01** (IMP-05; primaire dans R08-B) — Étant donné un facteur perdu confirmé, lorsque le retrait est autorisé, alors ce facteur n'est plus accepté par le mécanisme d'authentification. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US011-02** (IMP-05; primaire dans R08-C) — Étant donné une notification impossible, lorsque le changement est enregistré, alors l'échec est tracé et escaladé; le système ne prétend pas que la notification a abouti. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: R03 identité/rôles; R04-05 parcours/session; R06 politique force/fraîcheur; deux rôles ou exception décidés, canal de test autorisé. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: R03 identité/rôles; R04-05 parcours/session; R06 politique force/fraîcheur; deux rôles ou exception décidés, canal de test autorisé.
- Dépendances: R03-R06; R07 request scope only if support/request channel applies. Recovery cannot bypass action policy.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: R09 vérifie l'accessibilité du recours; IMP-06 vérifie répercussions sur session/retrait si scope.

## Ordre des sous-phases

- **R08-A — Définir les preuves et rôles indépendants de récupération**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-A-definir-les-preuves-et-roles-independants-de-recuperation/PROMPT.md`
- **R08-B — Exécuter une récupération et retirer l'ancien facteur**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-B-executer-une-recuperation-et-retirer-l-ancien-facteur/PROMPT.md`
- **R08-C — Vérifier la notification, la livraison et les scénarios de panne**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-C-verifier-la-notification-la-livraison-et-les-scenarios-de-panne/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-010.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-011.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R08-A: app/lib/mfa/recovery.mjs; app/tests-s05/04-recuperation.test.mjs; acteurs réels/canal non identifiés dans le labo.
- R08-B: app/lib/mfa/recovery.mjs; lifecycle.mjs; enrolment.mjs; app/tests-s05/04-recuperation.test.mjs et 05-cycle-vie.
- R08-C: Module notification à localiser; app fixture/messages synthétiques si appropriés; canal externe absent tant que non autorisé.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Cas valide récupère le sujet attendu; preuves insuffisantes, acteurs non distincts, replay et channel absent bloqués; ancien facteur invalidé.
- Tests/vérifications catalogue: Rejouer tests recovery S05; négatifs preuve, approbateur, replay; test notification mock vs réelle distinct; vérification facteur précédent ne s'authentifie plus.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `node --test app/tests-s05/04-recuperation.test.mjs`
- `node --test app/tests-s05/04-recuperation.test.mjs app/tests-s05/05-cycle-vie.test.mjs`
- `npm --prefix app run test:s05`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: US-010/011 chacune prouvée par niveau; aucune story acceptée en l'absence de preuve humaine/canal quand les AC l'exigent.
- Résultats attendus: Cas valide récupère le sujet attendu; preuves insuffisantes, acteurs non distincts, replay et channel absent bloqués; ancien facteur invalidé.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: R09 vérifie l'accessibilité du recours; IMP-06 vérifie répercussions sur session/retrait si scope. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-05 (AC-US010-01, AC-US010-02, AC-US010-03, AC-US011-01, AC-US011-02).

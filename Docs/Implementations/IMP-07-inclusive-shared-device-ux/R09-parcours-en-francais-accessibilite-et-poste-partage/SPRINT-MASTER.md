# SPRINT-MASTER — R09: Parcours en français, accessibilité et poste partagé

Version 1.0 — préparé 2026-11-03. **Statut: proposition Phase 5, non lancé.** Implementation ID(s) du catalogue: IMP-07. Hôte documentaire source unique: IMP-07. Hôte physique n’est pas une fusion/autorité supplémentaire. Statut de réalisation initial : `Non commencée`; statut d’acceptation initial : `Non vérifiée`. Les listes contrôlées et mises à jour par story/AC sont au master d’implémentation; les deux états ne se confondent pas. Les registres canoniques restent `NON EXÉCUTÉ` / `NON ACCEPTÉE`; aucune baseline n’est modifiée ici.

Masters d’implémentation concernés: `Docs/Implementations/IMP-07-inclusive-shared-device-ux/IMPLEMENTATION-MASTER.md`.

## Objectif et périmètre

Vérifier l'utilisabilité et la confidentialité contextuelle des parcours critiques sur interfaces et appareils effectivement identifiés.

- Capacités Phase 5: CF-20; CF-21.
- Stories: US-025; US-026.
- Périmètre AC — responsabilité primaire/appui selon la trace Phase 5:
- **AC-US025-01** (IMP-07; primaire dans R09-A) — Étant donné les parcours critiques, lorsque l'utilisateur navigue au clavier et avec les technologies retenues, alors les contrôles, erreurs et actions sont identifiables et utilisables. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US025-02** (IMP-07; primaire dans R09-B) — Étant donné un obstacle, lorsque l'utilisateur demande de l'aide, alors une alternative sûre et accessible existe sans désactiver un contrôle essentiel. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US026-01** (IMP-07; primaire dans R09-C) — Étant donné une session fermée, lorsque le second utilisateur ouvre un nouveau contexte, alors aucune donnée/session du premier n'est accessible via les parcours couverts. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- **AC-US026-02** (IMP-07; primaire dans R09-C) — Étant donné un cookie rejoué après invalidation locale, lorsque l'API est sollicitée, alors l'accès est refusé; l'état des autres sessions est rapporté séparément. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md`; attribution: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- Exclusions / limites: UI/parcours client et versions de navigateur/AT réels identifiés; R04/R05 et R06/R08 parcours disponibles; participants réels soumis au consentement/mandat applicable. Aucun sprint ne vaut mandat ou décision d’applicabilité.

## Dépendances, prérequis et readiness

- Prérequis: UI/parcours client et versions de navigateur/AT réels identifiés; R04/R05 et R06/R08 parcours disponibles; participants réels soumis au consentement/mandat applicable.
- Dépendances: Conception commence avec R04/R06/R08; preuve finale dépend d'une interface, appareils et support disponibles. R07 fournit le canal éventuel.
- Preflight actuel: **non effectué; readiness INCONNUE**. Revalider branche/commit, autorisation, owner, cible, données, sources, outils, tests et portes avant toute action.
- Dépendances amont/aval et transition: Porte de qualité transversale UI pour IMP-04/05; anomalies fonctionnelles retournent à l'IMP propriétaire, pas de sous-phase de rework indéfinie.

## Ordre des sous-phases

- **R09-A — Vérifier la langue française et la navigation clavier**: `Docs/Implementations/IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-A-verifier-la-langue-francaise-et-la-navigation-clavier/PROMPT.md`
- **R09-B — Exercer les technologies d'assistance et le responsive pertinent**: `Docs/Implementations/IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-B-exercer-les-technologies-d-assistance-et-le-responsive-pertinent/PROMPT.md`
- **R09-C — Vérifier l'isolation d'un poste partagé entre deux sujets**: `Docs/Implementations/IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-C-verifier-l-isolation-d-un-poste-partage-entre-deux-sujets/PROMPT.md`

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
- `Docs/Product-Management/Verification-Guides/US-025.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-026.md` *(présent au commit de préparation)*

Les documents listés dans `Required_Documents` de chaque fiche sont également inclus dans le PROMPT correspondant, chemin exact et statut de présence contrôlés. Les sources `Blueprint/` restent historiques uniquement.

## Fichiers, composants et état à inspecter

Sources Phase 5 « Likely_Files_or_Components » de chaque sous-phase:
- R09-A: app/lab/ et HTML minimal comme prototype seulement; UI produit et fichiers d'internationalisation non identifiés.
- R09-B: UI files à identifier; app/lab n'est pas l'application finale; styles/ARIA components existent seulement s'ils sont trouvés.
- R09-C: app/lib/session.mjs; app/server.mjs; browser storage; app/lab uniquement synthétique.

Les fichiers probables ne sont pas une affirmation d’état actuel; inspecter leur existence et pertinence avant usage. Aucune UI/cible n’est supposée.

## Tests et vérifications

- Résultat prévu catalogue: Constats français/accessibilité bornés aux parcours/appareils testés; second utilisateur ne voit pas l'état précédent; défauts actionnables.
- Tests/vérifications catalogue: Tests automatiques si disponibles plus clavier, zoom, lecteur d'écran/AT, focus, messages d'erreur et isolation poste partagé; ne pas inférer conformité globale.
- Chaque AC est vérifié séparément par type/niveau pertinent; préparer les tests avant changement comportemental; tester positifs, négatifs et non-mutation. Tests avec doubles n’établissent pas intégration réelle.
- Vérifications techniques/fonctionnelles/UX/E2E/sécurité selon chaque PROMPT et la stratégie: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`.

## Commandes et procédures

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `npm --prefix app test`
- `git diff --check`
- `node --test app/tests/03-session-csrf.test.mjs`

**Conditions / procédures manuelles non exécutables comme commandes:**
- commande de lancement à confirmer dans `app/README.md`
- revue manuelle
- si code UI existant
- commandes de vérification à documenter à partir des outils réellement présents
- parcours navigateur manuel si UI et browser disponibles

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

## Preuves, blocages et clôture

- Conditions de clôture du catalogue: Les quatre AC US-025/026 sont couverts par parcours et appareils; toute couverture manquante explicitement reportée, sans claim WCAG généralisé.
- Résultats attendus: Constats français/accessibilité bornés aux parcours/appareils testés; second utilisateur ne voit pas l'état précédent; défauts actionnables.
- Conserver diff, sortie complète des commandes, environnement, cible/données synthétiques, preuve expurgée et résultat par AC; marquer chaque absence `BLOCKED` ou `INCONNU`.
- État historique ne vaut pas preuve rejouée; acceptation exige l’autorité du registre.
- Lier chaque preuve à son AC/story/sous-phase : ID et chemin d’artefact, version/commit, date, cible/environnement, méthode/commande, attendu/réel, résultat et limites. Types possibles selon pertinence : tests, sorties commandes, captures/vidéos, réponses API, traces, vérifications de données, rapports d’accessibilité et responsive.
- Reporter séparément, par AC, réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`).
- Clôturer le sprint seulement avec AC/story couverts, vérifications techniques/fonctionnelles/UX applicables, démonstrations, anomalies bloquantes résolues ou qualifiées, risques résiduels documentés et documents/rapports à jour; aucune clôture produit ne se déduit d’un test vert seul.
- Transition: Porte de qualité transversale UI pour IMP-04/05; anomalies fonctionnelles retournent à l'IMP propriétaire, pas de sous-phase de rework indéfinie. Le passage au sprint suivant n’est jamais automatique.

## Référence source et cross-implementation

`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. AC par implémentation Phase 3: IMP-07 (AC-US025-01, AC-US025-02, AC-US026-01, AC-US026-02).

# IMPLEMENTATION-LAUNCH-PROMPT — IMP-03: Gouverne le cycle de vie des identités, opérations et traces

**Statut de ce prompt: préparé / non exécuté. Il ne constitue pas un mandat.**

## Mission

Préparer, sous les autorisations de la session et du dépôt, les unités planifiées de IMP-03. Commencer par un preflight documentaire et de sécurité; ne pas lancer automatiquement tous les sprints. Aucun AC n’est présumé accepté.

## Lectures obligatoires — chemins exacts

- `Docs/Implementations/IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/FUNCTIONAL-CAPABILITY-MAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/USER-JOURNEY-MAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/COVERAGE-AND-DECISIONS.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-002.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-003.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-016.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-017.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-06/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-05/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Documentation/06-ARCHITECTURE/` *(présent au commit de préparation)*
- `Blueprint/Documentation/07-ENGINEERING/` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

## Procédure bornée

1. Vérifier existence et lire chaque référence ci-dessus; une absence ou ambiguïté rend le travail dépendant `BLOCKED`. Inspecter l’état Git réel, branche, HEAD, modifications préexistantes, outils, fichiers, manifestes, tests, architecture et cible avant tout changement.
2. Revalider les AC et groupes récents par `AC_ID`, capacités, stories, preuves et statuts contre backlog et crosswalks. Ne jamais traiter E00/Ixx comme des alias d’IMP.
3. Parcourir les sprints liés dans l’ordre proposé, faire un preflight séparé pour chacun et vérifier dépendances, mandat, approbateur, cible, données, outils, readiness et preuves. Pour R12/R13, utiliser leur source unique liée depuis les masters concernés; travailler seulement les AC de la tranche autorisée.
4. Distinguer fait observé, hypothèse, résultat historique, test réellement exécuté, inconnu et acceptation. Requalifier les références historiques; une répétition d’un résultat n’est pas acceptation.
5. Respecter le workflow du dépôt. Arrêter avant accès externe, production, données réelles, opération destructive, dépense, changement de sécurité, ou décision métier/humaine non mandatés. N’utiliser que données synthétiques autorisées.
6. Ne préparer ou exécuter que la première sous-phase dont prérequis, autorisations et critères sont satisfaits. Chaque transition est une porte distincte; ce prompt ne lance ni les autres sous-phases ni le sprint suivant.
7. Consigner état initial, unités traitées, commandes exactes, résultats et sorties, tests, diff, preuves expurgées, AC touchés, écarts, inconnues, blocages et approbations. Ne déclarer PASS/ACCEPTÉ qu’avec preuve et décision requises.

## Unités planifiées associées

- R03: `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/SPRINT-MASTER.md` — Ordres d'accès, identité et liaison de compte
- R12: `Docs/Implementations/IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/SPRINT-MASTER.md` — Administration, audit protégé et décision d'accès d'urgence

**Fin obligatoire:** s’arrêter à la sortie de l’unité effectivement autorisée; rapporter `BLOCKED`/`INCONNU` sans combler les lacunes. La clôture du prompt ne vaut pas acceptation d’AC, de sprint ou d’implémentation.

# IMPLEMENTATION-LAUNCH-PROMPT — IMP-05: Protège les actions privilégiées et les parcours de récupération

**Statut : PROMPT FINALISÉ le 2026-11-03 — PRÊT À OUVRIR POUR LE PRÉFLIGHT DE CETTE UNITÉ; NON EXÉCUTÉ. Ce statut ne vaut pas mandat d’implémentation ni autorisation de test produit, cible réelle, accès externe, dépense ou déploiement. Appliquer les portes du workflow et classer BLOCKED toute action sans autorité requise.**

## Mission

Préparer, sous les autorisations de la session et du dépôt, les unités planifiées de IMP-05. Commencer par un preflight documentaire et de sécurité; ne pas lancer automatiquement tous les sprints. Aucun AC n’est présumé accepté.

## Lectures obligatoires — chemins exacts

Ordre de lecture — sections adaptées à cette implémentation; chemins exacts ci-dessous. Lire le workflow et master, puis les éléments produit dans cet ordre; ignorer les sections sans relation directe et consigner `N/A` avec raison.
1. `WORKFLOW_DE_TRAVAIL.md` → `Docs/Implementations/IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md`.
2. `Docs/Product-Management/PRODUCT_BASELINE.md` → sections de besoin pertinentes; `Docs/Product-Management/PRODUCT_BACKLOG.md` → epics/stories/AC concernés; `Docs/Product-Management/ACCEPTANCE_REGISTER.md` et `Docs/Product-Management/STORY_STATUS_REGISTER.csv` → état actuel des AC.
3. `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/FUNCTIONAL-CAPABILITY-MAP.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/USER-JOURNEY-MAP.md`; suivre les identifiants AC/capacités/parcours concernés.
4. Guides de vérification exacts : `Docs/Product-Management/Verification-Guides/US-005.md`, `Docs/Product-Management/Verification-Guides/US-009.md`, `Docs/Product-Management/Verification-Guides/US-010.md`, `Docs/Product-Management/Verification-Guides/US-011.md`, `Docs/Product-Management/Verification-Guides/US-012.md`.
5. Lire `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`, puis `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` et `AC-TO-SUBPHASE-TRACE.csv` uniquement pour les sprints liés; lire chaque prompt de sous-phase à son preflight, pas ceux d’unités non concernées.
6. Consulter `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` et les documents complémentaires uniquement lorsqu’ils conditionnent la portée, la dépendance ou la vérification; ensuite inspecter manifests, code et tests actuels de l’unité prête.
7. Les chemins `Blueprint/` se consultent en dernier, à titre historique seulement; `Docs/` reste la référence actuelle.

- `Docs/Implementations/IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/FUNCTIONAL-CAPABILITY-MAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/USER-JOURNEY-MAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/COVERAGE-AND-DECISIONS.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-005.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-009.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-010.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-011.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-012.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-05/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

## Initiative technique et adaptation

Ces plans, tests et commandes sont des références de préparation, pas une séquence mécanique. Réévaluer le contexte réel, les versions, outils et architecture au lancement. Face à un obstacle : décrire le symptôme, examiner les causes et les sources, consulter la documentation disponible et rechercher si nécessaire, comparer les solutions (bénéfices, limites, risques, coûts, compatibilité, maintenance, réversibilité), puis recommander et appliquer la meilleure option dans l’autorité déjà donnée. Ne pas s’arrêter au premier échec; continuer les travaux indépendants et sûrs.

Si une commande, un test, une dépendance ou une organisation devient inadapté, adopter une alternative vérifiée pertinente en explicitant l’écart, le motif, les conséquences et les options comparées. Mettre à jour les documents, tests, commandes et traces touchés; garder des exigences et preuves au moins équivalentes. Aucune substitution silencieuse ni commande devinée. Les choix techniques ordinaires et réversibles se prennent sans sollicitation mineure. Pour architecture structurante, périmètre, dépendance à risque, décision produit, dépense, juridique ou action irréversible/majeure, présenter une recommandation argumentée et obtenir l’arbitrage requis avant d’agir. Justifier les outils/dépendances importants et leurs impacts de sécurité, coût et maintenance, selon `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5.

## Procédure bornée

1. Vérifier existence et lire chaque référence ci-dessus; une absence ou ambiguïté rend le travail dépendant `BLOCKED`. Inspecter l’état Git réel, branche, HEAD, modifications préexistantes, outils, fichiers, manifestes, tests, architecture et cible avant tout changement.
2. Revalider les AC et groupes récents par `AC_ID`, capacités, stories, preuves et statuts contre backlog et crosswalks. Ne jamais traiter E00/Ixx comme des alias d’IMP.
3. Parcourir les sprints liés dans l’ordre proposé, faire un preflight séparé pour chacun et vérifier dépendances, mandat, approbateur, cible, données, outils, readiness et preuves. Réévaluer les approches et commandes au contexte réel; adapter si nécessaire avec justification, comparaison, impacts et mise à jour des documents, sans réduire les critères. Pour R12/R13, utiliser leur source unique liée depuis les masters concernés; travailler seulement les AC de la tranche autorisée.
4. Distinguer fait observé, hypothèse, résultat historique, test réellement exécuté, inconnu et acceptation. Requalifier les références historiques; une répétition d’un résultat n’est pas acceptation.
5. Respecter le workflow du dépôt. Arrêter avant accès externe, production, données réelles, opération destructive, dépense, changement de sécurité, ou décision métier/humaine non mandatés. Les décisions techniques ordinaires restent autonomes; soumettre une recommandation pour les décisions structurantes ou sensibles. N’utiliser que données synthétiques autorisées.
6. Ne préparer ou exécuter que la première sous-phase dont prérequis, autorisations et critères sont satisfaits. Chaque transition est une porte distincte; ce prompt ne lance ni les autres sous-phases ni le sprint suivant.
7. Consigner état initial, unités traitées, commandes exactes, résultats et sorties, tests, diff, preuves expurgées, AC touchés, écarts, inconnues, blocages et approbations. Pour chaque story/AC, enregistrer séparément le statut d’implémentation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et le statut d’acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`). Ne déclarer PASS/CONFORME/ACCEPTÉ qu’avec preuves et décision requises.

## Unités planifiées associées

- R06: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/SPRINT-MASTER.md` — Facteur fort et fraîcheur des actions sensibles
- R08: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/SPRINT-MASTER.md` — Récupération et facteur perdu sans contournement MFA
- R12: `Docs/Implementations/IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/SPRINT-MASTER.md` — Administration, audit protégé et décision d'accès d'urgence

**Fin obligatoire:** s’arrêter à la sortie de l’unité effectivement autorisée; rapporter `BLOCKED`/`INCONNU` sans combler les lacunes. La clôture du prompt ne vaut pas acceptation d’AC, de sprint ou d’implémentation.

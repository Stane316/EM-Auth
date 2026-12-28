# SPRINT-LAUNCH-PROMPT — R01: Qualification de la cible, des chemins et des données

**Préparé / non exécuté. Aucun lancement n’est autorisé par ce fichier.**

## Avant toute action

Lire et confirmer l’existence des chemins obligatoires exacts ci-dessous; en cas d’absence, ambiguïté ou version incohérente, classer `BLOCKED` et s’arrêter avant l’action dépendante.

- `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/SPRINT-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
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
- `Docs/Product-Management/Verification-Guides/US-001.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-023.md` *(présent au commit de préparation)*

## Preflight et séquence

1. Inspecter branche/session, commit, statut Git et modifications préexistantes; préserver tout travail non lié. Vérifier source/mandat, cible, propriétaire, approbateur, données, accès, outils, dépendances, décisions et readiness; rien n’est présumé prêt.
2. Relire les fiches Phase 5 et le mapping exact des AC; les IDs de groupes E00/Ixx et les IMP ne sont pas alias. Ce sprint est lié aux implémentations IMP-01 selon AC. Source documentaire: IMP-01.
3. Parcourir les sous-phases dans l’ordre du master. Commencer seulement la première prête et autorisée. Vérifier les conditions de sortie avant toute progression; aucun sprint suivant n’est lancé.
4. Utiliser uniquement les commandes présentes dans le master et vérifiées contre scripts/manifestes présents; sinon procédure manuelle documentée ou `BLOCKED`, jamais d’invention.
5. Distinguer planification, historique, observation courante, tests exécutés et acceptation. Suivre workflow et limites de sécurité. Arrêter avant production, données réelles, dépenses, accès externe, action destructive ou décision non déléguée.
6. Rapporter état initial, AC, actions, commandes, sorties, preuves expurgées, diff, blocages et décision de clôture par unité. Ne pas écrire PASS/ACCEPTÉ sans preuves/approbation correspondantes.

Sous-phases incluses:
- **R01-A — Désigner la cible, son propriétaire et les frontières de mandat**: `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-A-designer-la-cible-son-proprietaire-et-les-frontieres-de-mandat/PROMPT.md`
- **R01-B — Recenser les entrées, routes, API et chemins directs**: `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-B-recenser-les-entrees-routes-api-et-chemins-directs/PROMPT.md`
- **R01-C — Qualifier flux, finalités et décisions sur les données**: `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-C-qualifier-flux-finalites-et-decisions-sur-les-donnees/PROMPT.md`

Arrêter à la sortie du sprint R01. Le transfert d’information vers un sprint ultérieur n’est pas une autorisation de le commencer.

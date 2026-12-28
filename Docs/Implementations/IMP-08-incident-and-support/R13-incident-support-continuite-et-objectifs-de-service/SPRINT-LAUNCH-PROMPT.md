# SPRINT-LAUNCH-PROMPT — R13: Incident, support, continuité et objectifs de service

**Préparé / non exécuté. Aucun lancement n’est autorisé par ce fichier.**

## Avant toute action

Lire et confirmer l’existence des chemins obligatoires exacts ci-dessous; en cas d’absence, ambiguïté ou version incohérente, classer `BLOCKED` et s’arrêter avant l’action dépendante.

- `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/SPRINT-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-08-incident-and-support/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-09-continuity-and-service-levels/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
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
- `Docs/Product-Management/Verification-Guides/US-018.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-020.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-021.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-022.md` *(présent au commit de préparation)*

## Preflight et séquence

1. Inspecter branche/session, commit, statut Git et modifications préexistantes; préserver tout travail non lié. Vérifier source/mandat, cible, propriétaire, approbateur, données, accès, outils, dépendances, décisions et readiness; rien n’est présumé prêt.
2. Relire les fiches Phase 5 et le mapping exact des AC; les IDs de groupes E00/Ixx et les IMP ne sont pas alias. Ce sprint est lié aux implémentations IMP-08, IMP-09 selon AC. Source documentaire: IMP-08.
3. Parcourir les sous-phases dans l’ordre du master. Commencer seulement la première prête et autorisée. Vérifier les conditions de sortie avant toute progression; aucun sprint suivant n’est lancé.
4. Utiliser uniquement les commandes présentes dans le master et vérifiées contre scripts/manifestes présents; sinon procédure manuelle documentée ou `BLOCKED`, jamais d’invention.
5. Distinguer planification, historique, observation courante, tests exécutés et acceptation. Suivre workflow et limites de sécurité. Arrêter avant production, données réelles, dépenses, accès externe, action destructive ou décision non déléguée.
6. Rapporter état initial, AC, actions, commandes, sorties, preuves expurgées, diff, blocages et décision de clôture par unité. Ne pas écrire PASS/ACCEPTÉ sans preuves/approbation correspondantes.

Sous-phases incluses:
- **R13-A — Qualifier les scénarios d'incident et les limites de preuve**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/PROMPT.md`
- **R13-B — Exercer support, relais et absence de canal habilité**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-B-exercer-support-relais-et-absence-de-canal-habilite/PROMPT.md`
- **R13-C — Restaurer isolément sans réactiver un retrait post-snapshot**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/PROMPT.md`
- **R13-D — Définir mesures de service, objectifs et portée de conclusion**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/PROMPT.md`

Arrêter à la sortie du sprint R13. Le transfert d’information vers un sprint ultérieur n’est pas une autorisation de le commencer.

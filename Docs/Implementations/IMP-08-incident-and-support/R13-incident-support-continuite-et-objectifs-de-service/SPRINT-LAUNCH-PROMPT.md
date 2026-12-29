# SPRINT-LAUNCH-PROMPT — R13: Incident, support, continuité et objectifs de service

**Statut : PROMPT FINALISÉ le 2026-11-03 — PRÊT À OUVRIR POUR LE PRÉFLIGHT DE CETTE UNITÉ; NON EXÉCUTÉ. Ce statut ne vaut pas mandat d’implémentation ni autorisation de test produit, cible réelle, accès externe, dépense ou déploiement. Appliquer les portes du workflow et classer BLOCKED toute action sans autorité requise.**

## Avant toute action

Ordre de lecture documentaire — sections AC/sprint pertinentes; chemins exacts ci-dessous.
1. `WORKFLOW_DE_TRAVAIL.md` → `Docs/Implementations/IMP-08-incident-and-support/IMPLEMENTATION-MASTER.md` → `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/SPRINT-MASTER.md`.
2. `Docs/Product-Management/PRODUCT_BASELINE.md`; sections des stories/AC concernés dans `Docs/Product-Management/PRODUCT_BACKLOG.md`; états dans `Docs/Product-Management/ACCEPTANCE_REGISTER.md` et `Docs/Product-Management/STORY_STATUS_REGISTER.csv`; puis crosswalk exact.
3. Sources Phase 5, dans l’ordre : `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; chaque fiche/prompt de sous-phase se lit dans l’ordre, juste avant son preflight.
4. Guides US exacts du sprint : `Docs/Product-Management/Verification-Guides/US-018.md`, `Docs/Product-Management/Verification-Guides/US-020.md`, `Docs/Product-Management/Verification-Guides/US-021.md`, `Docs/Product-Management/Verification-Guides/US-022.md`.
5. Lire `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` selon leur pertinence; lire les références obligatoires d’une sous-phase à son tour. Ne pas approfondir des sources sans rapport; noter `N/A` avec raison.
6. Inspecter seulement ensuite les fichiers, manifests, code/tests actuels de l’unité prête. Les sources `Blueprint/` sont historiques, consultées en dernier et seulement si utiles.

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
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-018.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-020.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-021.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-022.md` *(présent au commit de préparation)*

## Initiative technique et adaptation

Ces plans, tests et commandes sont des références de préparation, pas une séquence mécanique. Réévaluer le contexte réel, les versions, outils et architecture au lancement. Face à un obstacle : décrire le symptôme, examiner les causes et les sources, consulter la documentation disponible et rechercher si nécessaire, comparer les solutions (bénéfices, limites, risques, coûts, compatibilité, maintenance, réversibilité), puis recommander et appliquer la meilleure option dans l’autorité déjà donnée. Ne pas s’arrêter au premier échec; continuer les travaux indépendants et sûrs.

Si une commande, un test, une dépendance ou une organisation devient inadapté, adopter une alternative vérifiée pertinente en explicitant l’écart, le motif, les conséquences et les options comparées. Mettre à jour les documents, tests, commandes et traces touchés; garder des exigences et preuves au moins équivalentes. Aucune substitution silencieuse ni commande devinée. Les choix techniques ordinaires et réversibles se prennent sans sollicitation mineure. Pour architecture structurante, périmètre, dépendance à risque, décision produit, dépense, juridique ou action irréversible/majeure, présenter une recommandation argumentée et obtenir l’arbitrage requis avant d’agir. Justifier les outils/dépendances importants et leurs impacts de sécurité, coût et maintenance, selon `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5.

## Preflight et séquence

1. Inspecter branche/session, commit, statut Git et modifications préexistantes; préserver tout travail non lié. Vérifier source/mandat, cible, propriétaire, approbateur, données, accès, outils, dépendances, décisions et readiness; rien n’est présumé prêt.
2. Relire les fiches Phase 5 et le mapping exact des AC; les IDs de groupes E00/Ixx et les IMP ne sont pas alias. Ce sprint est lié aux implémentations IMP-08, IMP-09 selon AC. Source documentaire: IMP-08.
3. Parcourir les sous-phases dans l’ordre du master. Commencer seulement la première prête et autorisée. Vérifier les conditions de sortie avant toute progression; aucun sprint suivant n’est lancé.
4. Vérifier que les commandes de référence sont adaptées au contexte et existent dans scripts/manifestes. Si elles sont absentes ou inadaptées, diagnostiquer, rechercher et comparer des alternatives vérifiées; adopter une meilleure option si elle reste dans le mandat, documenter écart/motif/impacts et mettre à jour les références. Sans option sûre vérifiée ou en cas d’arbitrage réservé, `BLOCKED`; ne jamais deviner une commande.
5. Distinguer planification, historique, observation courante, tests exécutés et acceptation. Ajuster les tests et la méthode aux constats réels lorsque nécessaire, tracer le changement et maintenir le niveau de preuve ou l’augmenter. Suivre workflow et limites de sécurité. Arrêter avant production, données réelles, dépenses, accès externe, action destructive ou décision non déléguée.
6. Rapporter état initial, AC, actions, commandes, sorties, preuves expurgées, diff, blocages et décision de clôture par unité. Pour chaque story/AC, reporter séparément statut d’implémentation et d’acceptation selon les valeurs du master; lier chaque pièce au résultat précis. Ne pas écrire PASS/CONFORME/ACCEPTÉ sans preuves/approbation correspondantes.

Sous-phases incluses:
- **R13-A — Qualifier les scénarios d'incident et les limites de preuve**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/PROMPT.md`
- **R13-B — Exercer support, relais et absence de canal habilité**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-B-exercer-support-relais-et-absence-de-canal-habilite/PROMPT.md`
- **R13-C — Restaurer isolément sans réactiver un retrait post-snapshot**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/PROMPT.md`
- **R13-D — Définir mesures de service, objectifs et portée de conclusion**: `Docs/Implementations/IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/PROMPT.md`

Arrêter à la sortie du sprint R13. Le transfert d’information vers un sprint ultérieur n’est pas une autorisation de le commencer.

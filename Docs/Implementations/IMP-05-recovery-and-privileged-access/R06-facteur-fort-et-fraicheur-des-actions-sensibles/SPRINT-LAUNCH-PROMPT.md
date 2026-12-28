# SPRINT-LAUNCH-PROMPT — R06: Facteur fort et fraîcheur des actions sensibles

**Préparé / non exécuté. Aucun lancement n’est autorisé par ce fichier.**

## Avant toute action

Lire et confirmer l’existence des chemins obligatoires exacts ci-dessous; en cas d’absence, ambiguïté ou version incohérente, classer `BLOCKED` et s’arrêter avant l’action dépendante.

- `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/SPRINT-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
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
- `Docs/Product-Management/Verification-Guides/US-005.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-009.md` *(présent au commit de préparation)*

## Initiative technique et adaptation

Ces plans, tests et commandes sont des références de préparation, pas une séquence mécanique. Réévaluer le contexte réel, les versions, outils et architecture au lancement. Face à un obstacle : décrire le symptôme, examiner les causes et les sources, consulter la documentation disponible et rechercher si nécessaire, comparer les solutions (bénéfices, limites, risques, coûts, compatibilité, maintenance, réversibilité), puis recommander et appliquer la meilleure option dans l’autorité déjà donnée. Ne pas s’arrêter au premier échec; continuer les travaux indépendants et sûrs.

Si une commande, un test, une dépendance ou une organisation devient inadapté, adopter une alternative vérifiée pertinente en explicitant l’écart, le motif, les conséquences et les options comparées. Mettre à jour les documents, tests, commandes et traces touchés; garder des exigences et preuves au moins équivalentes. Aucune substitution silencieuse ni commande devinée. Les choix techniques ordinaires et réversibles se prennent sans sollicitation mineure. Pour architecture structurante, périmètre, dépendance à risque, décision produit, dépense, juridique ou action irréversible/majeure, présenter une recommandation argumentée et obtenir l’arbitrage requis avant d’agir. Justifier les outils/dépendances importants et leurs impacts de sécurité, coût et maintenance, selon `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5.

## Preflight et séquence

1. Inspecter branche/session, commit, statut Git et modifications préexistantes; préserver tout travail non lié. Vérifier source/mandat, cible, propriétaire, approbateur, données, accès, outils, dépendances, décisions et readiness; rien n’est présumé prêt.
2. Relire les fiches Phase 5 et le mapping exact des AC; les IDs de groupes E00/Ixx et les IMP ne sont pas alias. Ce sprint est lié aux implémentations IMP-05 selon AC. Source documentaire: IMP-05.
3. Parcourir les sous-phases dans l’ordre du master. Commencer seulement la première prête et autorisée. Vérifier les conditions de sortie avant toute progression; aucun sprint suivant n’est lancé.
4. Vérifier que les commandes de référence sont adaptées au contexte et existent dans scripts/manifestes. Si elles sont absentes ou inadaptées, diagnostiquer, rechercher et comparer des alternatives vérifiées; adopter une meilleure option si elle reste dans le mandat, documenter écart/motif/impacts et mettre à jour les références. Sans option sûre vérifiée ou en cas d’arbitrage réservé, `BLOCKED`; ne jamais deviner une commande.
5. Distinguer planification, historique, observation courante, tests exécutés et acceptation. Ajuster les tests et la méthode aux constats réels lorsque nécessaire, tracer le changement et maintenir le niveau de preuve ou l’augmenter. Suivre workflow et limites de sécurité. Arrêter avant production, données réelles, dépenses, accès externe, action destructive ou décision non déléguée.
6. Rapporter état initial, AC, actions, commandes, sorties, preuves expurgées, diff, blocages et décision de clôture par unité. Ne pas écrire PASS/ACCEPTÉ sans preuves/approbation correspondantes.

Sous-phases incluses:
- **R06-A — Classer l'action sensible et fixer la politique de preuve**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-A-classer-l-action-sensible-et-fixer-la-politique-de-preuve/PROMPT.md`
- **R06-B — Lier la cérémonie WebAuthn au sujet, à l'action et à la session**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-B-lier-la-ceremonie-webauthn-au-sujet-a-l-action-et-a-la-session/PROMPT.md`
- **R06-C — Appliquer la fraîcheur et fermer les échecs sans contournement**: `Docs/Implementations/IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-C-appliquer-la-fraicheur-et-fermer-les-echecs-sans-contournement/PROMPT.md`

Arrêter à la sortie du sprint R06. Le transfert d’information vers un sprint ultérieur n’est pas une autorisation de le commencer.

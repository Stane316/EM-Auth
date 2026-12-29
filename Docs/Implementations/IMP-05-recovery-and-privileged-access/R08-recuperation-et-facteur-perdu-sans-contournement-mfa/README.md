# R08 — Récupération et facteur perdu sans contournement MFA
[← Remonter au dossier parent — IMP 05 recovery and privileged access](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R08-A, R08-B, R08-C. Implementation IDs catalogués: IMP-05.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R08** au sein de IMP-05. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Restaurer l'accès après perte selon une preuve indépendante et un processus autorisé, retirer l'ancien facteur et notifier via un canal vérifié.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R08-A-definir-les-preuves-et-roles-independants-de-recuperation/`](R08-A-definir-les-preuves-et-roles-independants-de-recuperation/README.md) — **R08-A — Définir les preuves et rôles indépendants de récupération.** Sous-phase **R08-A — Définir les preuves et rôles indépendants de récupération**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Établir qui peut demander, vérifier et approuver une reprise sans réduire la MFA à un email ou une information publique.
- [`R08-B-executer-une-recuperation-et-retirer-l-ancien-facteur/`](R08-B-executer-une-recuperation-et-retirer-l-ancien-facteur/README.md) — **R08-B — Exécuter une récupération et retirer l'ancien facteur.** Sous-phase **R08-B — Exécuter une récupération et retirer l'ancien facteur**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier que le parcours valide rétablit le bon compte et invalide l'ancien facteur sans réutilisation.
- [`R08-C-verifier-la-notification-la-livraison-et-les-scenarios-de-panne/`](R08-C-verifier-la-notification-la-livraison-et-les-scenarios-de-panne/README.md) — **R08-C — Vérifier la notification, la livraison et les scénarios de panne.** Sous-phase **R08-C — Vérifier la notification, la livraison et les scénarios de panne**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Confirmer que les notifications partent via le canal autorisé après décision et qu'une absence/échec ne constitue pas une notification.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

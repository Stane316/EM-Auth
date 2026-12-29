# IMP-05 — Protège les actions privilégiées et les parcours de récupération
[← Remonter au dossier parent — Implementations](../README.md)

- [Implementation Master](IMPLEMENTATION-MASTER.md)
- [Implementation Launch Prompt — non exécuté](IMPLEMENTATION-LAUNCH-PROMPT.md)

ID issu du catalogue Phase 3; correspondances AC actuelles et statut de préparation décrits dans le master. Sprints/sous-phases ne sont pas automatiquement autorisés.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Unité planifiée **IMP-05 — Protège les actions privilégiées, la MFA et la récupération de compte**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Exiger facteur fort et preuve fraîche pour actions sensibles, récupérer un compte sans contourner les contrôles, retirer un facteur perdu et décider explicitement du besoin d’urgence.

### Fichiers présents
#### [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMPLEMENTATION-LAUNCH-PROMPT.md)

Consigne d’orchestration à ouvrir lorsqu’on choisit cette implémentation. Elle impose l’ordre de lecture, le préflight, les contrôles de mandat/readiness, la séquence des sprints, les règles de preuve et les arrêts. Elle ne vaut pas autorisation d’agir ni lancement automatique de tous les sprints.

#### [`IMPLEMENTATION-MASTER.md`](IMPLEMENTATION-MASTER.md)

Contrat de pilotage de l’implémentation : objectif et limites, capacités/AC rattachés, dépendances, risques, preuves attendues, conditions de clôture et distinction réalisation/acceptation. C’est le document à lire pour comprendre le pourquoi, le périmètre et les portes de l’unité; il n’est pas le prompt qui orchestre son ouverture.

### Sous-dossiers
- [`R06-facteur-fort-et-fraicheur-des-actions-sensibles/`](R06-facteur-fort-et-fraicheur-des-actions-sensibles/README.md) — **R06 — Facteur fort et fraîcheur des actions sensibles.** Sprint planifié **R06** au sein de IMP-05. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Protéger une action classée sensible par preuve conforme, liée à l'action/session et suffisamment fraîche selon une décision approuvée.
- [`R08-recuperation-et-facteur-perdu-sans-contournement-mfa/`](R08-recuperation-et-facteur-perdu-sans-contournement-mfa/README.md) — **R08 — Récupération et facteur perdu sans contournement MFA.** Sprint planifié **R08** au sein de IMP-05. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Restaurer l'accès après perte selon une preuve indépendante et un processus autorisé, retirer l'ancien facteur et notifier via un canal vérifié.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

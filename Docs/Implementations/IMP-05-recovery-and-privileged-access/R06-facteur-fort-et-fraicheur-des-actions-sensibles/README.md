# R06 — Facteur fort et fraîcheur des actions sensibles
[← Remonter au dossier parent — IMP 05 recovery and privileged access](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R06-A, R06-B, R06-C. Implementation IDs catalogués: IMP-05.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R06** au sein de IMP-05. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Protéger une action classée sensible par preuve conforme, liée à l'action/session et suffisamment fraîche selon une décision approuvée.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R06-A-classer-l-action-sensible-et-fixer-la-politique-de-preuve/`](R06-A-classer-l-action-sensible-et-fixer-la-politique-de-preuve/README.md) — **R06-A — Classer l'action sensible et fixer la politique de preuve.** Sous-phase **R06-A — Classer l'action sensible et fixer la politique de preuve**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Établir la règle de décision avant de choisir un facteur ou d'implémenter une cérémonie.
- [`R06-B-lier-la-ceremonie-webauthn-au-sujet-a-l-action-et-a-la-session/`](R06-B-lier-la-ceremonie-webauthn-au-sujet-a-l-action-et-a-la-session/README.md) — **R06-B — Lier la cérémonie WebAuthn au sujet, à l'action et à la session.** Sous-phase **R06-B — Lier la cérémonie WebAuthn au sujet, à l'action et à la session**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Exercer ou adapter la cérémonie forte sans permettre rejeu, substitution d'origin ou transfert d'action.
- [`R06-C-appliquer-la-fraicheur-et-fermer-les-echecs-sans-contournement/`](R06-C-appliquer-la-fraicheur-et-fermer-les-echecs-sans-contournement/README.md) — **R06-C — Appliquer la fraîcheur et fermer les échecs sans contournement.** Sous-phase **R06-C — Appliquer la fraîcheur et fermer les échecs sans contournement**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier la durée, la consommation et le comportement de reprise après timeout, annulation ou preuve réutilisée.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

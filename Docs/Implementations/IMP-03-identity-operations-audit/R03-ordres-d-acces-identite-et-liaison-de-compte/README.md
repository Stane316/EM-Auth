# R03 — Ordres d'accès, identité et liaison de compte
[← Remonter au dossier parent — IMP 03 identity operations audit](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R03-A, R03-B, R03-C. Implementation IDs catalogués: IMP-03.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R03** au sein de IMP-03. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Gouverner la demande/approbation d'accès et lier une personne au bon sujet sans collision, rejeu ni privilège implicite.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R03-A-definir-source-d-identite-role-et-contrat-d-ordre/`](R03-A-definir-source-d-identite-role-et-contrat-d-ordre/README.md) — **R03-A — Définir source d'identité, rôle et contrat d'ordre.** Sous-phase **R03-A — Définir source d'identité, rôle et contrat d'ordre**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Établir le modèle minimal de sujet, demande, approbation et refus avant d'invoquer une identité externe.
- [`R03-B-lier-identite-et-invitation-sans-collision-ni-rejeu/`](R03-B-lier-identite-et-invitation-sans-collision-ni-rejeu/README.md) — **R03-B — Lier identité et invitation sans collision ni rejeu.** Sous-phase **R03-B — Lier identité et invitation sans collision ni rejeu**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Valider que l'invitation autorisée n'active que le sujet visé, tandis qu'une correspondance ambiguë est suspendue.
- [`R03-C-attribuer-des-roles-limites-et-tracer-l-operation-minimale/`](R03-C-attribuer-des-roles-limites-et-tracer-l-operation-minimale/README.md) — **R03-C — Attribuer des rôles limités et tracer l'opération minimale.** Sous-phase **R03-C — Attribuer des rôles limités et tracer l'opération minimale**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

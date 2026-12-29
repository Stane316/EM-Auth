# IMP-03 — Gouverne le cycle de vie des identités, opérations et traces
[← Remonter au dossier parent — Implementations](../README.md)

- [Implementation Master](IMPLEMENTATION-MASTER.md)
- [Implementation Launch Prompt — non exécuté](IMPLEMENTATION-LAUNCH-PROMPT.md)

ID issu du catalogue Phase 3; correspondances AC actuelles et statut de préparation décrits dans le master. Sprints/sous-phases ne sont pas automatiquement autorisés.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Unité planifiée **IMP-03 — Gouverne les identités, opérations d’accès et traces**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Faire approuver une opération d’accès, lier/enrôler le seul sujet prévu, appliquer des rôles individuels limités et conserver une trace minimale protégée.

### Fichiers présents
#### [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMPLEMENTATION-LAUNCH-PROMPT.md)

Consigne d’orchestration à ouvrir lorsqu’on choisit cette implémentation. Elle impose l’ordre de lecture, le préflight, les contrôles de mandat/readiness, la séquence des sprints, les règles de preuve et les arrêts. Elle ne vaut pas autorisation d’agir ni lancement automatique de tous les sprints.

#### [`IMPLEMENTATION-MASTER.md`](IMPLEMENTATION-MASTER.md)

Contrat de pilotage de l’implémentation : objectif et limites, capacités/AC rattachés, dépendances, risques, preuves attendues, conditions de clôture et distinction réalisation/acceptation. C’est le document à lire pour comprendre le pourquoi, le périmètre et les portes de l’unité; il n’est pas le prompt qui orchestre son ouverture.

### Sous-dossiers
- [`R03-ordres-d-acces-identite-et-liaison-de-compte/`](R03-ordres-d-acces-identite-et-liaison-de-compte/README.md) — **R03 — Ordres d'accès, identité et liaison de compte.** Sprint planifié **R03** au sein de IMP-03. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Gouverner la demande/approbation d'accès et lier une personne au bon sujet sans collision, rejeu ni privilège implicite.
- [`R12-administration-audit-protege-et-decision-d-acces-d-urgence/`](R12-administration-audit-protege-et-decision-d-acces-d-urgence/README.md) — **R12 — Administration, audit protégé et décision d'accès d'urgence.** Sprint planifié **R12** au sein de IMP-03. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Définir l'applicabilité de l'accès d'urgence, verrouiller les rôles administratifs et protéger l'audit complet sans confondre la trace minimale R03.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

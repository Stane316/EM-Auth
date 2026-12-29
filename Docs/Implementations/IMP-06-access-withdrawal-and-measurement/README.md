# IMP-06 — Retire l’accès et rend chaque cible vérifiable
[← Remonter au dossier parent — Implementations](../README.md)

- [Implementation Master](IMPLEMENTATION-MASTER.md)
- [Implementation Launch Prompt — non exécuté](IMPLEMENTATION-LAUNCH-PROMPT.md)

ID issu du catalogue Phase 3; correspondances AC actuelles et statut de préparation décrits dans le master. Sprints/sous-phases ne sont pas automatiquement autorisés.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Unité planifiée **IMP-06 — Organise le retrait d’accès et sa mesure par cible**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Suspendre un compte, observer rôle/session par cible et refuser une décision sensible lorsque les mesures nécessaires sont inconnues.

### Fichiers présents
#### [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMPLEMENTATION-LAUNCH-PROMPT.md)

Consigne d’orchestration à ouvrir lorsqu’on choisit cette implémentation. Elle impose l’ordre de lecture, le préflight, les contrôles de mandat/readiness, la séquence des sprints, les règles de preuve et les arrêts. Elle ne vaut pas autorisation d’agir ni lancement automatique de tous les sprints.

#### [`IMPLEMENTATION-MASTER.md`](IMPLEMENTATION-MASTER.md)

Contrat de pilotage de l’implémentation : objectif et limites, capacités/AC rattachés, dépendances, risques, preuves attendues, conditions de clôture et distinction réalisation/acceptation. C’est le document à lire pour comprendre le pourquoi, le périmètre et les portes de l’unité; il n’est pas le prompt qui orchestre son ouverture.

### Sous-dossiers
- [`R10-suspension-du-compte-et-des-nouvelles-connexions/`](R10-suspension-du-compte-et-des-nouvelles-connexions/README.md) — **R10 — Suspension du compte et des nouvelles connexions.** Sprint planifié **R10** au sein de IMP-06. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Démontrer la suspension autorisée et distinguer son effet sur nouvelles connexions, sessions existantes et restauration.
- [`R11-retrait-par-cible-mesure-et-decision-fail-closed/`](R11-retrait-par-cible-mesure-et-decision-fail-closed/README.md) — **R11 — Retrait par cible, mesure et décision fail-closed.** Sprint planifié **R11** au sein de IMP-06. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Définir un protocole acyclique, observer chaque cible puis agréger les délais et refuser l'action lorsque l'état requis est inconnu.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

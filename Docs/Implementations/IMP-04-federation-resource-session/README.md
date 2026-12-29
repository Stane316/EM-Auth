# IMP-04 — Livre la connexion fédérée, l’autorisation métier et la session locale
[← Remonter au dossier parent — Implementations](../README.md)

- [Implementation Master](IMPLEMENTATION-MASTER.md)
- [Implementation Launch Prompt — non exécuté](IMPLEMENTATION-LAUNCH-PROMPT.md)

ID issu du catalogue Phase 3; correspondances AC actuelles et statut de préparation décrits dans le master. Sprints/sous-phases ne sont pas automatiquement autorisés.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Unité planifiée **IMP-04 — Couvre l’authentification fédérée, l’autorisation des ressources et la session locale**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Permettre à un utilisateur de se connecter selon le profil choisi, d’accéder uniquement aux opérations autorisées par la ressource et de terminer sa session locale sans claim excessif.

### Fichiers présents
#### [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMPLEMENTATION-LAUNCH-PROMPT.md)

Consigne d’orchestration à ouvrir lorsqu’on choisit cette implémentation. Elle impose l’ordre de lecture, le préflight, les contrôles de mandat/readiness, la séquence des sprints, les règles de preuve et les arrêts. Elle ne vaut pas autorisation d’agir ni lancement automatique de tous les sprints.

#### [`IMPLEMENTATION-MASTER.md`](IMPLEMENTATION-MASTER.md)

Contrat de pilotage de l’implémentation : objectif et limites, capacités/AC rattachés, dépendances, risques, preuves attendues, conditions de clôture et distinction réalisation/acceptation. C’est le document à lire pour comprendre le pourquoi, le périmètre et les portes de l’unité; il n’est pas le prompt qui orchestre son ouverture.

### Sous-dossiers
- [`R04-profil-d-authentification-et-federation-oidc/`](R04-profil-d-authentification-et-federation-oidc/README.md) — **R04 — Profil d'authentification et fédération OIDC.** Sprint planifié **R04** au sein de IMP-04. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Qualifier le contrat de profil, puis démontrer la fédération et le refus d'accès suivant les AC sans assimiler login et autorisation métier.
- [`R05-autorisation-des-ressources-et-cycle-de-session-locale/`](R05-autorisation-des-ressources-et-cycle-de-session-locale/README.md) — **R05 — Autorisation des ressources et cycle de session locale.** Sprint planifié **R05** au sein de IMP-04. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Relier chaque route/API qualifiée à des droits explicites et sécuriser session BFF, CSRF et fermeture locale.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

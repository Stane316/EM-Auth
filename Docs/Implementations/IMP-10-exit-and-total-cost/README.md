# IMP-10 — Valide la sortie du service et la décision économique
[← Remonter au dossier parent — Implementations](../README.md)

- [Implementation Master](IMPLEMENTATION-MASTER.md)
- [Implementation Launch Prompt — non exécuté](IMPLEMENTATION-LAUNCH-PROMPT.md)

ID issu du catalogue Phase 3; correspondances AC actuelles et statut de préparation décrits dans le master. Sprints/sous-phases ne sont pas automatiquement autorisés.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Unité planifiée **IMP-10 — Couvre la réversibilité, l’export et le coût total**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Savoir quitter sous mandat sans perdre contrôle identités/droits et choisir une option par coût total comparable, avec hypothèses/sources et inconnues explicites.

### Fichiers présents
#### [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMPLEMENTATION-LAUNCH-PROMPT.md)

Consigne d’orchestration à ouvrir lorsqu’on choisit cette implémentation. Elle impose l’ordre de lecture, le préflight, les contrôles de mandat/readiness, la séquence des sprints, les règles de preuve et les arrêts. Elle ne vaut pas autorisation d’agir ni lancement automatique de tous les sprints.

#### [`IMPLEMENTATION-MASTER.md`](IMPLEMENTATION-MASTER.md)

Contrat de pilotage de l’implémentation : objectif et limites, capacités/AC rattachés, dépendances, risques, preuves attendues, conditions de clôture et distinction réalisation/acceptation. C’est le document à lire pour comprendre le pourquoi, le périmètre et les portes de l’unité; il n’est pas le prompt qui orchestre son ouverture.

### Sous-dossiers
- [`R14-reversibilite-export-sous-mandat-et-comparaison-economique/`](R14-reversibilite-export-sous-mandat-et-comparaison-economique/README.md) — **R14 — Réversibilité, export sous mandat et comparaison économique.** Sprint planifié **R14** au sein de IMP-10. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Préparer une sortie contrôlée et une comparaison TCO de périmètres équivalents avant tout engagement fournisseur.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

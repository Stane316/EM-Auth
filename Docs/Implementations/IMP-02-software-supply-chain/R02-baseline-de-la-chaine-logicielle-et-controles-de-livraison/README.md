# R02 — Baseline de la chaîne logicielle et contrôles de livraison
[← Remonter au dossier parent — IMP 02 software supply chain](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R02-A, R02-B, R02-C. Implementation IDs catalogués: IMP-02.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R02** au sein de IMP-02. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Qualifier la chaîne réellement présente et établir des contrôles reproductibles de build/dépendances sans reconstruire les artefacts déjà existants.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R02-A-etablir-la-baseline-reproductible-du-depot/`](R02-A-etablir-la-baseline-reproductible-du-depot/README.md) — **R02-A — Établir la baseline reproductible du dépôt.** Sous-phase **R02-A — Établir la baseline reproductible du dépôt**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Mesurer l'état au commit de départ et éviter la duplication du banc, des lockfiles et des workflows déjà présents.
- [`R02-B-qualifier-les-dependances-et-les-regles-de-mise-a-jour/`](R02-B-qualifier-les-dependances-et-les-regles-de-mise-a-jour/README.md) — **R02-B — Qualifier les dépendances et les règles de mise à jour.** Sous-phase **R02-B — Qualifier les dépendances et les règles de mise à jour**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Définir un contrôle vérifiable pour chaque dépendance, licence, vulnérabilité et exception sans achat ou politique implicite.
- [`R02-C-exercer-un-cycle-de-mise-a-jour-et-de-non-regression/`](R02-C-exercer-un-cycle-de-mise-a-jour-et-de-non-regression/README.md) — **R02-C — Exercer un cycle de mise à jour et de non-régression.** Sous-phase **R02-C — Exercer un cycle de mise à jour et de non-régression**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier que le dispositif détecte un changement et produit une preuve comparable, sans modifier la cible ni inventer une CI permanente.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

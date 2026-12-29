# R11 — Retrait par cible, mesure et décision fail-closed
[← Remonter au dossier parent — IMP 06 access withdrawal and measurement](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R11-A, R11-B, R11-C, R11-D. Implementation IDs catalogués: IMP-06.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R11** au sein de IMP-06. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Définir un protocole acyclique, observer chaque cible puis agréger les délais et refuser l'action lorsque l'état requis est inconnu.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R11-A-fixer-un-protocole-de-retrait-et-d-observation-acyclique/`](R11-A-fixer-un-protocole-de-retrait-et-d-observation-acyclique/README.md) — **R11-A — Fixer un protocole de retrait et d'observation acyclique.** Sous-phase **R11-A — Fixer un protocole de retrait et d'observation acyclique**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Définir cibles, horloges, signaux et fenêtres avant de mesurer, sans dépendre du verdict final d'US-014.
- [`R11-B-exercer-les-sondes-de-retrait-us-015-par-cible/`](R11-B-exercer-les-sondes-de-retrait-us-015-par-cible/README.md) — **R11-B — Exercer les sondes de retrait US-015 par cible.** Sous-phase **R11-B — Exercer les sondes de retrait US-015 par cible**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Collecter réponses/états par cible sans agréger prématurément ni interpréter silence comme révocation.
- [`R11-C-agregation-et-mesure-temporelle-us-014/`](R11-C-agregation-et-mesure-temporelle-us-014/README.md) — **R11-C — Agrégation et mesure temporelle US-014.** Sous-phase **R11-C — Agrégation et mesure temporelle US-014**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Calculer verdict/latence depuis observations US-015 sans dépendance circulaire et sans élargir le domaine mesuré.
- [`R11-D-appliquer-fail-closed-us-019-sur-etat-inverifiable/`](R11-D-appliquer-fail-closed-us-019-sur-etat-inverifiable/README.md) — **R11-D — Appliquer fail-closed US-019 sur état invérifiable.** Sous-phase **R11-D — Appliquer fail-closed US-019 sur état invérifiable**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier qu'une action requérant une preuve de retrait refuse quand l'état/probe ne peut être confirmé et que le rapport classe la cause exactement.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

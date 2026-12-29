# R13 — Incident, support, continuité et objectifs de service
[← Remonter au dossier parent — IMP 08 incident and support](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R13-A, R13-B, R13-C, R13-D. Implementation IDs catalogués: IMP-08 / IMP-09.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R13** au sein de IMP-08. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Séparer la réponse humaine au support/incident des mécanismes de restauration/mesure, en qualifiant owners, source d'état et limites.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/`](R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/README.md) — **R13-A — Qualifier les scénarios d'incident et les limites de preuve.** Sous-phase **R13-A — Qualifier les scénarios d'incident et les limites de preuve**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Établir une taxonomie utile aux opérations et distinguer incident observé, incident supposé, preuve manquante et erreur d'outil.
- [`R13-B-exercer-support-relais-et-absence-de-canal-habilite/`](R13-B-exercer-support-relais-et-absence-de-canal-habilite/README.md) — **R13-B — Exercer support, relais et absence de canal habilité.** Sous-phase **R13-B — Exercer support, relais et absence de canal habilité**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier qu'un cas reçoit un destinataire/owner réel ou que l'absence de service est signalée plutôt que contournée.
- [`R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/`](R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/README.md) — **R13-C — Restaurer isolément sans réactiver un retrait post-snapshot.** Sous-phase **R13-C — Restaurer isolément sans réactiver un retrait post-snapshot**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier l'intégrité du restore et réconcilier un retrait intervenu après la sauvegarde avant tout accès.
- [`R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/`](R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/README.md) — **R13-D — Définir mesures de service, objectifs et portée de conclusion.** Sous-phase **R13-D — Définir mesures de service, objectifs et portée de conclusion**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Établir méthode/owner/seuil d'indicateurs, calculer sur observations datées et préserver INCONNU si service/source ne sont pas mesurés.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

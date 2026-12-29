# R04 — Profil d'authentification et fédération OIDC
[← Remonter au dossier parent — IMP 04 federation resource session](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R04-A, R04-B, R04-C. Implementation IDs catalogués: IMP-04.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R04** au sein de IMP-04. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Qualifier le contrat de profil, puis démontrer la fédération et le refus d'accès suivant les AC sans assimiler login et autorisation métier.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R04-A-decider-le-contrat-de-profil-et-les-claims-requis/`](R04-A-decider-le-contrat-de-profil-et-les-claims-requis/README.md) — **R04-A — Décider le contrat de profil et les claims requis.** Sous-phase **R04-A — Décider le contrat de profil et les claims requis**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Lever la dépendance cyclique en décidant le profil minimal avant le flux sans prétendre avoir satisfait US-004.
- [`R04-B-executer-la-transaction-federee-avec-validation-stricte/`](R04-B-executer-la-transaction-federee-avec-validation-stricte/README.md) — **R04-B — Exécuter la transaction fédérée avec validation stricte.** Sous-phase **R04-B — Exécuter la transaction fédérée avec validation stricte**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Valider le round-trip OIDC et ses frontières contre un IdP de test autorisé ou des doubles explicitement limités.
- [`R04-C-verifier-la-connexion-par-profil-et-le-refus-sur/`](R04-C-verifier-la-connexion-par-profil-et-le-refus-sur/README.md) — **R04-C — Vérifier la connexion par profil et le refus sûr.** Sous-phase **R04-C — Vérifier la connexion par profil et le refus sûr**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Fermer le comportement US-004, y compris le refus d'échec/inconnu, sans énumération de comptes ni octroi de droits.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

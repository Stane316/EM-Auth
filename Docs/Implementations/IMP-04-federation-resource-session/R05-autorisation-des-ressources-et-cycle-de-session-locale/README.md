# R05 — Autorisation des ressources et cycle de session locale
[← Remonter au dossier parent — IMP 04 federation resource session](../README.md)

- [Sprint Master](SPRINT-MASTER.md)
- [Sprint Launch Prompt — non exécuté](SPRINT-LAUNCH-PROMPT.md)

Sous-phases: R05-A, R05-B, R05-C. Implementation IDs catalogués: IMP-04.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sprint planifié **R05** au sein de IMP-04. Le master donne portée, AC, dépendances et ordre; le prompt de lancement cadre le préflight. Objet : Relier chaque route/API qualifiée à des droits explicites et sécuriser session BFF, CSRF et fermeture locale.

### Fichiers présents
#### [`SPRINT-LAUNCH-PROMPT.md`](SPRINT-LAUNCH-PROMPT.md)

Guide d’ouverture du sprint choisi. Il conduit la lecture des références, les contrôles d’entrée et le préflight, puis interdit le passage automatique aux sous-phases tant que les conditions et l’autorité ne sont pas réunies.

#### [`SPRINT-MASTER.md`](SPRINT-MASTER.md)

Contrat du sprint : objectif et limites, AC/story concernés, dépendances, prérequis, sous-phases ordonnées, sorties et conditions de clôture. À consulter pour choisir et comprendre le sprint avant son prompt de lancement; il ne réalise pas les tâches.

### Sous-dossiers
- [`R05-A-mapper-les-droits-a-chaque-ressource-et-acces-direct/`](R05-A-mapper-les-droits-a-chaque-ressource-et-acces-direct/README.md) — **R05-A — Mapper les droits à chaque ressource et accès direct.** Sous-phase **R05-A — Mapper les droits à chaque ressource et accès direct**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Rendre vérifiable l'autorisation de chaque API/route identifiée, y compris les accès qui contournent l'interface.
- [`R05-B-proteger-session-locale-cookie-et-requetes-mutantes/`](R05-B-proteger-session-locale-cookie-et-requetes-mutantes/README.md) — **R05-B — Protéger session locale, cookie et requêtes mutantes.** Sous-phase **R05-B — Protéger session locale, cookie et requêtes mutantes**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Vérifier l'isolation de la session BFF, sa rotation et les protections CSRF pour opérations mutantes.
- [`R05-C-fermer-la-session-locale-et-qualifier-les-frontieres-de-logout/`](R05-C-fermer-la-session-locale-et-qualifier-les-frontieres-de-logout/README.md) — **R05-C — Fermer la session locale et qualifier les frontières de logout.** Sous-phase **R05-C — Fermer la session locale et qualifier les frontières de logout**. Son `PROMPT.md` contient le mode opératoire détaillé, les critères, lectures et preuves. Objet résumé : Démontrer ce qui est effectivement fermé lors du logout local et ce qui reste sous contrôle d'autres RP/IdP.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

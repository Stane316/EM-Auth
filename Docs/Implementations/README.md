# Dossiers de préparation des implémentations

**État documentaire :** brouillons détaillés préparés antérieurement et inventoriés dans `Docs/Product-Management/IMPLEMENTATION-PLAN/PROMPT-REUSE-REGISTER.csv`; ils ne sont pas les prompts d’exécution définitifs et ne sont ni approuvés ni autorisés. Aucun sprint, sous-phase ou changement produit n’a été exécuté; les statuts d’acceptation restent ceux des sources.

## Référentiel d’identifiants et règle de lecture

Les dossiers sont nommés avec les identifiants `IMP-01` à `IMP-10` de la fiche catalogue Phase 3, qui demeure la nomenclature des unités d’implémentation. Les identifiants récents `E00` et `I01`–`I07` sont conservés distinctement et reliés par AC, sans alias un-à-un ni renommage implicite. Le croisement ci-dessous est calculé par intersection des AC exacts du catalogue Phase 3 et du crosswalk actuel. Il n’affirme ni l’acceptation des AC, ni l’équivalence fonctionnelle totale des unités.

| Implémentation Phase 3 | Groupe(s) récent(s) rencontré(s) par AC; détail des AC |
|---|---|
| `IMP-01` | `E00` (4 AC: AC-US001-01, AC-US001-02, AC-US023-01, AC-US023-02); `I05` (2 AC: AC-US024-01, AC-US024-02) |
| `IMP-02` | `E00` (2 AC: AC-US029-01, AC-US029-02) |
| `IMP-03` | `I01` (8 AC: AC-US002-01, AC-US002-02, AC-US003-01, AC-US003-02, AC-US016-01, AC-US016-02, AC-US017-01, AC-US017-02) |
| `IMP-04` | `I02` (11 AC: AC-US004-01, AC-US004-02, AC-US006-01, AC-US006-02, AC-US006-03, AC-US007-01, AC-US007-02, AC-US007-03, AC-US008-01, AC-US008-02, AC-US008-03) |
| `IMP-05` | `I03` (12 AC: AC-US005-01, AC-US005-02, AC-US005-03, AC-US009-01, AC-US009-02, AC-US010-01, AC-US010-02, AC-US010-03, AC-US011-01, AC-US011-02, AC-US012-01, AC-US012-02) |
| `IMP-06` | `I04` (11 AC: AC-US013-01, AC-US013-02, AC-US013-03, AC-US014-01, AC-US014-02, AC-US014-03, AC-US015-01, AC-US015-02, AC-US015-03, AC-US019-01, AC-US019-02) |
| `IMP-07` | `I05` (4 AC: AC-US025-01, AC-US025-02, AC-US026-01, AC-US026-02) |
| `IMP-08` | `I06` (4 AC: AC-US018-01, AC-US018-02, AC-US021-01, AC-US021-02) |
| `IMP-09` | `I06` (4 AC: AC-US020-01, AC-US020-02, AC-US022-01, AC-US022-02) |
| `IMP-10` | `I07` (4 AC: AC-US027-01, AC-US027-02, AC-US028-01, AC-US028-02) |

Les regroupements croisés notables sont donc explicitement multi-à-multi : E00 relie les AC des IMP-01 et IMP-02; I05 relie les AC des IMP-01 et IMP-07. IMP-08/IMP-09 recoupent I06; le sprint R12 réunit des AC relevant des IMP-03 et IMP-05, et R13 des IMP-08 et IMP-09. Ces regroupements ne fusionnent pas les masters ni les responsabilités primaires.

## Arborescence

- `Docs/Implementations/IMP-01-scope-data-governance` — Qualifie le périmètre et gouverne les données
- `Docs/Implementations/IMP-02-software-supply-chain` — Établit la chaîne de livraison et le cycle de vie des dépendances
- `Docs/Implementations/IMP-03-identity-operations-audit` — Gouverne le cycle de vie des identités, opérations et traces
- `Docs/Implementations/IMP-04-federation-resource-session` — Livre la connexion fédérée, l’autorisation métier et la session locale
- `Docs/Implementations/IMP-05-recovery-and-privileged-access` — Protège les actions privilégiées et les parcours de récupération
- `Docs/Implementations/IMP-06-access-withdrawal-and-measurement` — Retire l’accès et rend chaque cible vérifiable
- `Docs/Implementations/IMP-07-inclusive-shared-device-ux` — Rend les parcours critiques inclusifs et sûrs sur postes partagés
- `Docs/Implementations/IMP-08-incident-and-support` — Met en place la réponse à incident et le relais support
- `Docs/Implementations/IMP-09-continuity-and-service-levels` — Démontre la continuité et des objectifs de service convenus
- `Docs/Implementations/IMP-10-exit-and-total-cost` — Valide la sortie du service et la décision économique

## Sprints transversaux à source unique

- **R12** — IDs catalogués IMP-03 / IMP-05; fichiers uniques sous `Docs/Implementations/IMP-03-identity-operations-audit`. Le master de chaque autre implémentation concernée contient un lien vers cette source, et les prompts séparent les AC et responsabilités par sous-phase.
- **R13** — IDs catalogués IMP-08 / IMP-09; fichiers uniques sous `Docs/Implementations/IMP-08-incident-and-support`. Le master de chaque autre implémentation concernée contient un lien vers cette source, et les prompts séparent les AC et responsabilités par sous-phase.

## Sources normatives actuelles et limite historique

La création s’appuie sur les documents sous `Docs/Product-Management/IMPLEMENTATION-PLAN`, en particulier le standard Phase 7, le catalogue Phase 3, le backlog et les artefacts d’organisation Phase 5. `Blueprint` n’est utilisé que comme matériau historique déjà cité par les sources Docs; toute réutilisation y est étiquetée non-acceptation et doit être revalidée. Les chemins inclus dans les prompts ont été contrôlés à la génération; les fichiers absents sont signalés explicitement et bloquent l’action qui en dépend.

Références principales : `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`.

## Adaptation au contexte réel

Masters, tests, commandes et prompts sont des références de préparation, pas une séquence mécanique. À l’exécution, revalider leur pertinence et comparer les alternatives en cas d’obstacle; adopter une meilleure approche vérifiée lorsque l’autorité le permet. Tracer le changement, sa justification, ses effets et les documents/tests mis à jour, sans affaiblir les exigences. Les décisions techniques ordinaires restent autonomes; les choix structurants, de périmètre, produit, à risque ou irréversibles exigent l’arbitrage compétent. Suivre `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5. Statuts contrôlés distincts par story/AC : réalisation `Non commencée` / `En cours` / `Réalisée` / `Partiellement réalisée` / `Bloquée`; acceptation `Non vérifiée` / `En vérification` / `Conforme` / `Partiellement conforme` / `Non conforme` / `Non applicable avec justification`. Rattacher chaque preuve à un AC précis, au commit/version, à l’environnement, à la méthode, à l’observable et aux limites. La clôture exige les preuves prévues, la couverture des parcours/contrôles applicables, les blocages/risques et la documentation à jour; la présence du code ne constitue pas une acceptation.

**Limite de cette étape :** ne pas finaliser ni exécuter systématiquement ces brouillons. Le registre F définit le périmètre exact à revoir/finaliser plus tard, unité par unité.

**Interdiction de lancement implicite :** ces masters et brouillons de prompts sont des spécifications documentaires, pas une autorisation d’implémentation, une validation produit, un feu vert de cible réelle ou une acceptation d’AC. Chaque lancement exige les autorisations et portes du workflow en vigueur.

# Guide opératoire des implémentations

**État documentaire :** les 67 prompts d’exécution (10 lancements d’implémentation, 14 lancements de sprint, 43 prompts de sous-phase) sont finalisés et prêts à ouvrir pour le préflight de l’unité choisie. Les 24 masters d’implémentation/sprint sont des documents de pilotage. Aucun sprint, sous-phase, test produit ou changement produit n’a été exécuté par cette finalisation; les statuts d’acceptation restent ceux des registres canoniques.

**Règle d’autorité :** « prêt à ouvrir » signifie que le prompt est révisé comme mode opératoire et possède ses sources, contrôles et sorties. Cela ne mandate pas l’implémentation, l’accès à une cible réelle, un test produit, une dépense, un déploiement ou l’acceptation d’un AC. Chaque unité passe son préflight; l’action dépendante est `BLOCKED` si autorité ou prérequis manquent.

## Parcours opératoire de bout en bout

1. Ouvrir le [plan directeur](../Product-Management/IMPLEMENTATION-PLAN/README.md), puis la [roadmap](../Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md). Choisir une implémentation dans la vue de dépendances et la matrice de préparation; les ID fonctionnels E00/I01–I07 et les ID documentaires IMP-01–IMP-10 restent distincts, reliés par AC.
2. Ouvrir le `IMPLEMENTATION-MASTER.md` du dossier IMP choisi. Confirmer son objectif, ses capacités, ses AC, ses dépendances, sa readiness et ses conditions de clôture.
3. Dans le master et les catalogues Phase 5, choisir un sprint affecté à cette unité. Respecter les dépendances et les relations composites R12/R13; elles ne fusionnent pas les responsabilités de master.
4. Ouvrir le `SPRINT-MASTER.md` indiqué. Vérifier les AC primaires/appui, les prérequis, les sorties et l’ordre des sous-phases.
5. Choisir la première sous-phase applicable et prête dans `SUBPHASE-REGISTER.csv` / `SUBPHASE-FICHES.md`.
6. Ouvrir son `PROMPT.md` finalisé. Le prompt commence par un préflight; ne pas sauter à la réalisation ni ouvrir/exécuter en bloc le prompt des unités suivantes.
7. Lire les documents obligatoires dans l’ordre du prompt, avec les chemins exacts. Reconfirmer leur existence, version, autorité et pertinence; si une source a changé ou manque, documenter l’écart et requalifier l’unité.
8. Exécuter le préflight : branche/commit et état de travail, portée, AC/état d’acceptation, dépendances, rôles et autorisations, cible/données/outils, sauvegarde/arrêt/rollback selon risque. Ne pas écraser les changements préexistants.
9. Préparer les assertions/tests pertinents avant toute modification comportementale. Si l’unité ne demande qu’une décision ou revue documentaire, justifier l’absence de test runtime. Revalider les commandes dans les manifests/scripts actuels; ne jamais deviner une commande.
10. Réaliser seulement le travail borné et autorisé. Diagnostiquer les obstacles, comparer les alternatives et tracer toute adaptation sans réduire les AC, la sécurité ou le niveau de preuve.
11. Rejouer les vérifications techniques, fonctionnelles et visuelles/UX applicables. Distinguer résultat du code, simulation/double, cible réelle, revue humaine et limites d’observation.
12. Produire le rapport de l’unité et les preuves expurgées : AC concerné, commit/version, environnement, méthode/commande, résultat observé, captures/logs ou références, limites, écarts, risques et retour arrière.
13. Clôturer la sous-phase uniquement si ses conditions de sortie sont démontrées ou si le statut bloqué/partiel est explicitement transmis. Mettre à jour réalisation, verdict de vérification et acceptation séparément dans les registres canoniques. Ne pas transformer une preuve en acceptation automatique.
14. La sous-phase suivante ne démarre qu’après revue de la sortie précédente et son propre préflight. À la fin, clôturer le sprint seulement après revue de toutes ses sous-phases/AC; puis l’implémentation après ses sprints, preuves et décisions applicables.
15. Démontrer les capacités livrées au moyen des parcours et preuves prévues, uniquement dans la portée réellement qualifiée. Un parcours de démonstration ne vaut pas acceptation; une cible inconnue reste hors claim.

**Point d’arrêt global :** après chaque unité, s’arrêter et rendre le rapport. Le prompt finalisé du sprint ou de la sous-phase suivante sert de guide pour une unité séparée, jamais de permission d’enchaîner automatiquement.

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

**Statut des documents :** les `IMPLEMENTATION-LAUNCH-PROMPT.md`, `SPRINT-LAUNCH-PROMPT.md` et `PROMPT.md` recensés comme prompts dans le registre sont finalisés et peuvent être ouverts pour préparer l’unité nommée. Les masters restent des références de portée et de clôture, pas des consignes autonomes. Tout lancement d’action produit dépend encore du mandat, du preflight et des portes du workflow en vigueur; la finalisation n’est ni un sprint lancé, ni une validation produit, ni une acceptation d’AC.

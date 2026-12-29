# Guide opératoire des implémentations
[← Remonter au dossier parent — Docs](../README.md)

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

<!-- CARTE EXHAUSTIVE DES IMPLEMENTATIONS:DEBUT -->
## Carte exhaustive des unités et de leurs fichiers

Cette section complète le parcours général en donnant, dossier par dossier, le sujet, le rôle de chaque fichier et le lien relatif à ouvrir. Les masters répondent au **quoi/pourquoi/limites**; les prompts de lancement expliquent **comment entrer dans le préflight et orchestrer sans saut de porte**; les prompts `PROMPT.md` cadrent **une sous-phase précise**. Le master n’est pas un prompt, et aucun prompt finalisé ne confère à lui seul un mandat.

### [IMP-01 — Qualifie le périmètre et gouverne les données](IMP-01-scope-data-governance/README.md)

**Sur quoi porte cette implémentation ?** Décider quelles applications, routes et données peuvent entrer dans le périmètre et à quelles conditions, puis acheminer/minimiser les demandes de façon compétente.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-01-scope-data-governance/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R01 — Qualification de la cible, des chemins et des données](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/README.md)

**Sur quoi porte ce sprint ?** Établir une cible explicitement bornée, ses propriétaires et ses flux/finalités avant toute affirmation de couverture ou traitement réel.

- [`SPRINT-MASTER.md`](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R01-A — Désigner la cible, son propriétaire et les frontières de mandat](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-A-designer-la-cible-son-proprietaire-et-les-frontieres-de-mandat/README.md)** — sous-phase autonome.
  Objet : Rendre explicites la cible étudiée, l'autorité de revue et les limites d'investigation.
  - [`PROMPT.md`](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-A-designer-la-cible-son-proprietaire-et-les-frontieres-de-mandat/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R01-B — Recenser les entrées, routes, API et chemins directs](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-B-recenser-les-entrees-routes-api-et-chemins-directs/README.md)** — sous-phase autonome.
  Objet : Identifier les surfaces protégées et non maîtrisées à partir de la configuration réellement disponible.
  - [`PROMPT.md`](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-B-recenser-les-entrees-routes-api-et-chemins-directs/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R01-C — Qualifier flux, finalités et décisions sur les données](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-C-qualifier-flux-finalites-et-decisions-sur-les-donnees/README.md)** — sous-phase autonome.
  Objet : Relier les flux de données et finalités aux responsables et décider ce qui reste inconnu avant toute collecte réelle.
  - [`PROMPT.md`](IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-C-qualifier-flux-finalites-et-decisions-sur-les-donnees/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

#### [R07 — Demande de données et minimisation](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/README.md)

**Sur quoi porte ce sprint ?** Permettre une demande de données bornée, identifiée et acheminée au rôle autorisé sans divulguer les données au mauvais acteur.

- [`SPRINT-MASTER.md`](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R07-A — Définir le catalogue minimal de données demandables](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-A-definir-le-catalogue-minimal-de-donnees-demandables/README.md)** — sous-phase autonome.
  Objet : Établir les catégories, champs et finalités nécessaires à une demande sans copier un corpus réel.
  - [`PROMPT.md`](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-A-definir-le-catalogue-minimal-de-donnees-demandables/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R07-B — Autoriser le demandeur et acheminer vers le bon responsable](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-B-autoriser-le-demandeur-et-acheminer-vers-le-bon-responsable/README.md)** — sous-phase autonome.
  Objet : Vérifier la décision d'accès à la demande et le chemin de refus/absence d'identité ou de rôle.
  - [`PROMPT.md`](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-B-autoriser-le-demandeur-et-acheminer-vers-le-bon-responsable/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R07-C — Vérifier la réponse minimale et tracer la décision](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-C-verifier-la-reponse-minimale-et-tracer-la-decision/README.md)** — sous-phase autonome.
  Objet : Démontrer la restitution limitée et la traçabilité d'une demande sans lancer de transfert réel non autorisé.
  - [`PROMPT.md`](IMP-01-scope-data-governance/R07-demande-de-donnees-et-minimisation/R07-C-verifier-la-reponse-minimale-et-tracer-la-decision/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-02 — Établit la chaîne de livraison et le cycle de vie des dépendances](IMP-02-software-supply-chain/README.md)

**Sur quoi porte cette implémentation ?** Rendre chaque candidat identifiable par build et fournir le contrôle/rejeu/versionnement des versions, licences, avis et corrections, avec arbitrage explicite des exceptions.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-02-software-supply-chain/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-02-software-supply-chain/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R02 — Baseline de la chaîne logicielle et contrôles de livraison](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/README.md)

**Sur quoi porte ce sprint ?** Qualifier la chaîne réellement présente et établir des contrôles reproductibles de build/dépendances sans reconstruire les artefacts déjà existants.

- [`SPRINT-MASTER.md`](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R02-A — Établir la baseline reproductible du dépôt](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-A-etablir-la-baseline-reproductible-du-depot/README.md)** — sous-phase autonome.
  Objet : Mesurer l'état au commit de départ et éviter la duplication du banc, des lockfiles et des workflows déjà présents.
  - [`PROMPT.md`](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-A-etablir-la-baseline-reproductible-du-depot/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R02-B — Qualifier les dépendances et les règles de mise à jour](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-B-qualifier-les-dependances-et-les-regles-de-mise-a-jour/README.md)** — sous-phase autonome.
  Objet : Définir un contrôle vérifiable pour chaque dépendance, licence, vulnérabilité et exception sans achat ou politique implicite.
  - [`PROMPT.md`](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-B-qualifier-les-dependances-et-les-regles-de-mise-a-jour/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R02-C — Exercer un cycle de mise à jour et de non-régression](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-C-exercer-un-cycle-de-mise-a-jour-et-de-non-regression/README.md)** — sous-phase autonome.
  Objet : Vérifier que le dispositif détecte un changement et produit une preuve comparable, sans modifier la cible ni inventer une CI permanente.
  - [`PROMPT.md`](IMP-02-software-supply-chain/R02-baseline-de-la-chaine-logicielle-et-controles-de-livraison/R02-C-exercer-un-cycle-de-mise-a-jour-et-de-non-regression/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-03 — Gouverne les identités, opérations d’accès et traces](IMP-03-identity-operations-audit/README.md)

**Sur quoi porte cette implémentation ?** Faire approuver une opération d’accès, lier/enrôler le seul sujet prévu, appliquer des rôles individuels limités et conserver une trace minimale protégée.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-03-identity-operations-audit/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R03 — Ordres d'accès, identité et liaison de compte](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/README.md)

**Sur quoi porte ce sprint ?** Gouverner la demande/approbation d'accès et lier une personne au bon sujet sans collision, rejeu ni privilège implicite.

- [`SPRINT-MASTER.md`](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R03-A — Définir source d'identité, rôle et contrat d'ordre](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-A-definir-source-d-identite-role-et-contrat-d-ordre/README.md)** — sous-phase autonome.
  Objet : Établir le modèle minimal de sujet, demande, approbation et refus avant d'invoquer une identité externe.
  - [`PROMPT.md`](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-A-definir-source-d-identite-role-et-contrat-d-ordre/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R03-B — Lier identité et invitation sans collision ni rejeu](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-B-lier-identite-et-invitation-sans-collision-ni-rejeu/README.md)** — sous-phase autonome.
  Objet : Valider que l'invitation autorisée n'active que le sujet visé, tandis qu'une correspondance ambiguë est suspendue.
  - [`PROMPT.md`](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-B-lier-identite-et-invitation-sans-collision-ni-rejeu/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R03-C — Attribuer des rôles limités et tracer l'opération minimale](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-C-attribuer-des-roles-limites-et-tracer-l-operation-minimale/README.md)** — sous-phase autonome.
  Objet : Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet.
  - [`PROMPT.md`](IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/R03-C-attribuer-des-roles-limites-et-tracer-l-operation-minimale/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

#### [R12 — Administration, audit protégé et décision d'accès d'urgence](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/README.md)

**Sur quoi porte ce sprint ?** Définir l'applicabilité de l'accès d'urgence, verrouiller les rôles administratifs et protéger l'audit complet sans confondre la trace minimale R03.

- [`SPRINT-MASTER.md`](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R12-A — Décider l'applicabilité et l'autorité de l'accès d'urgence](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-A-decider-l-applicabilite-et-l-autorite-de-l-acces-d-urgence/README.md)** — sous-phase autonome.
  Objet : Établir par l'autorité compétente si cette capacité est nécessaire et quelles limites s'appliquent, avant toute réalisation.
  - [`PROMPT.md`](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-A-decider-l-applicabilite-et-l-autorite-de-l-acces-d-urgence/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R12-B — Autoriser les opérations d'administration et borner les rôles](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-B-autoriser-les-operations-d-administration-et-borner-les-roles/README.md)** — sous-phase autonome.
  Objet : Vérifier que les rôles admin permettent uniquement les opérations approuvées, avec séparation et retrait contrôlables.
  - [`PROMPT.md`](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-B-autoriser-les-operations-d-administration-et-borner-les-roles/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R12-C — Protéger l'audit complet, l'accès et la rétention](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-C-proteger-l-audit-complet-l-acces-et-la-retention/README.md)** — sous-phase autonome.
  Objet : Vérifier événements, champs minimaux, contrôle d'accès, altération et règles de rétention décidées.
  - [`PROMPT.md`](IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/R12-C-proteger-l-audit-complet-l-acces-et-la-retention/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-04 — Couvre l’authentification fédérée, l’autorisation des ressources et la session locale](IMP-04-federation-resource-session/README.md)

**Sur quoi porte cette implémentation ?** Permettre à un utilisateur de se connecter selon le profil choisi, d’accéder uniquement aux opérations autorisées par la ressource et de terminer sa session locale sans claim excessif.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-04-federation-resource-session/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-04-federation-resource-session/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R04 — Profil d'authentification et fédération OIDC](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/README.md)

**Sur quoi porte ce sprint ?** Qualifier le contrat de profil, puis démontrer la fédération et le refus d'accès suivant les AC sans assimiler login et autorisation métier.

- [`SPRINT-MASTER.md`](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R04-A — Décider le contrat de profil et les claims requis](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-A-decider-le-contrat-de-profil-et-les-claims-requis/README.md)** — sous-phase autonome.
  Objet : Lever la dépendance cyclique en décidant le profil minimal avant le flux sans prétendre avoir satisfait US-004.
  - [`PROMPT.md`](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-A-decider-le-contrat-de-profil-et-les-claims-requis/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R04-B — Exécuter la transaction fédérée avec validation stricte](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-B-executer-la-transaction-federee-avec-validation-stricte/README.md)** — sous-phase autonome.
  Objet : Valider le round-trip OIDC et ses frontières contre un IdP de test autorisé ou des doubles explicitement limités.
  - [`PROMPT.md`](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-B-executer-la-transaction-federee-avec-validation-stricte/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R04-C — Vérifier la connexion par profil et le refus sûr](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-C-verifier-la-connexion-par-profil-et-le-refus-sur/README.md)** — sous-phase autonome.
  Objet : Fermer le comportement US-004, y compris le refus d'échec/inconnu, sans énumération de comptes ni octroi de droits.
  - [`PROMPT.md`](IMP-04-federation-resource-session/R04-profil-d-authentification-et-federation-oidc/R04-C-verifier-la-connexion-par-profil-et-le-refus-sur/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

#### [R05 — Autorisation des ressources et cycle de session locale](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/README.md)

**Sur quoi porte ce sprint ?** Relier chaque route/API qualifiée à des droits explicites et sécuriser session BFF, CSRF et fermeture locale.

- [`SPRINT-MASTER.md`](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R05-A — Mapper les droits à chaque ressource et accès direct](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-A-mapper-les-droits-a-chaque-ressource-et-acces-direct/README.md)** — sous-phase autonome.
  Objet : Rendre vérifiable l'autorisation de chaque API/route identifiée, y compris les accès qui contournent l'interface.
  - [`PROMPT.md`](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-A-mapper-les-droits-a-chaque-ressource-et-acces-direct/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R05-B — Protéger session locale, cookie et requêtes mutantes](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-B-proteger-session-locale-cookie-et-requetes-mutantes/README.md)** — sous-phase autonome.
  Objet : Vérifier l'isolation de la session BFF, sa rotation et les protections CSRF pour opérations mutantes.
  - [`PROMPT.md`](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-B-proteger-session-locale-cookie-et-requetes-mutantes/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R05-C — Fermer la session locale et qualifier les frontières de logout](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-C-fermer-la-session-locale-et-qualifier-les-frontieres-de-logout/README.md)** — sous-phase autonome.
  Objet : Démontrer ce qui est effectivement fermé lors du logout local et ce qui reste sous contrôle d'autres RP/IdP.
  - [`PROMPT.md`](IMP-04-federation-resource-session/R05-autorisation-des-ressources-et-cycle-de-session-locale/R05-C-fermer-la-session-locale-et-qualifier-les-frontieres-de-logout/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-05 — Protège les actions privilégiées, la MFA et la récupération de compte](IMP-05-recovery-and-privileged-access/README.md)

**Sur quoi porte cette implémentation ?** Exiger facteur fort et preuve fraîche pour actions sensibles, récupérer un compte sans contourner les contrôles, retirer un facteur perdu et décider explicitement du besoin d’urgence.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-05-recovery-and-privileged-access/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-05-recovery-and-privileged-access/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R06 — Facteur fort et fraîcheur des actions sensibles](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/README.md)

**Sur quoi porte ce sprint ?** Protéger une action classée sensible par preuve conforme, liée à l'action/session et suffisamment fraîche selon une décision approuvée.

- [`SPRINT-MASTER.md`](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R06-A — Classer l'action sensible et fixer la politique de preuve](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-A-classer-l-action-sensible-et-fixer-la-politique-de-preuve/README.md)** — sous-phase autonome.
  Objet : Établir la règle de décision avant de choisir un facteur ou d'implémenter une cérémonie.
  - [`PROMPT.md`](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-A-classer-l-action-sensible-et-fixer-la-politique-de-preuve/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R06-B — Lier la cérémonie WebAuthn au sujet, à l'action et à la session](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-B-lier-la-ceremonie-webauthn-au-sujet-a-l-action-et-a-la-session/README.md)** — sous-phase autonome.
  Objet : Exercer ou adapter la cérémonie forte sans permettre rejeu, substitution d'origin ou transfert d'action.
  - [`PROMPT.md`](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-B-lier-la-ceremonie-webauthn-au-sujet-a-l-action-et-a-la-session/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R06-C — Appliquer la fraîcheur et fermer les échecs sans contournement](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-C-appliquer-la-fraicheur-et-fermer-les-echecs-sans-contournement/README.md)** — sous-phase autonome.
  Objet : Vérifier la durée, la consommation et le comportement de reprise après timeout, annulation ou preuve réutilisée.
  - [`PROMPT.md`](IMP-05-recovery-and-privileged-access/R06-facteur-fort-et-fraicheur-des-actions-sensibles/R06-C-appliquer-la-fraicheur-et-fermer-les-echecs-sans-contournement/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

#### [R08 — Récupération et facteur perdu sans contournement MFA](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/README.md)

**Sur quoi porte ce sprint ?** Restaurer l'accès après perte selon une preuve indépendante et un processus autorisé, retirer l'ancien facteur et notifier via un canal vérifié.

- [`SPRINT-MASTER.md`](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R08-A — Définir les preuves et rôles indépendants de récupération](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-A-definir-les-preuves-et-roles-independants-de-recuperation/README.md)** — sous-phase autonome.
  Objet : Établir qui peut demander, vérifier et approuver une reprise sans réduire la MFA à un email ou une information publique.
  - [`PROMPT.md`](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-A-definir-les-preuves-et-roles-independants-de-recuperation/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R08-B — Exécuter une récupération et retirer l'ancien facteur](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-B-executer-une-recuperation-et-retirer-l-ancien-facteur/README.md)** — sous-phase autonome.
  Objet : Vérifier que le parcours valide rétablit le bon compte et invalide l'ancien facteur sans réutilisation.
  - [`PROMPT.md`](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-B-executer-une-recuperation-et-retirer-l-ancien-facteur/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R08-C — Vérifier la notification, la livraison et les scénarios de panne](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-C-verifier-la-notification-la-livraison-et-les-scenarios-de-panne/README.md)** — sous-phase autonome.
  Objet : Confirmer que les notifications partent via le canal autorisé après décision et qu'une absence/échec ne constitue pas une notification.
  - [`PROMPT.md`](IMP-05-recovery-and-privileged-access/R08-recuperation-et-facteur-perdu-sans-contournement-mfa/R08-C-verifier-la-notification-la-livraison-et-les-scenarios-de-panne/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-06 — Organise le retrait d’accès et sa mesure par cible](IMP-06-access-withdrawal-and-measurement/README.md)

**Sur quoi porte cette implémentation ?** Suspendre un compte, observer rôle/session par cible et refuser une décision sensible lorsque les mesures nécessaires sont inconnues.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-06-access-withdrawal-and-measurement/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-06-access-withdrawal-and-measurement/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R10 — Suspension du compte et des nouvelles connexions](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/README.md)

**Sur quoi porte ce sprint ?** Démontrer la suspension autorisée et distinguer son effet sur nouvelles connexions, sessions existantes et restauration.

- [`SPRINT-MASTER.md`](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R10-A — Contrôler l'autorité et l'effet sur les nouvelles connexions](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/R10-A-controler-l-autorite-et-l-effet-sur-les-nouvelles-connexions/README.md)** — sous-phase autonome.
  Objet : Vérifier qu'une suspension n'est exécutable que par acteur/règle autorisée et bloque une nouvelle authentification.
  - [`PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/R10-A-controler-l-autorite-et-l-effet-sur-les-nouvelles-connexions/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R10-B — Séparer sessions en cours, fenêtre d'effet et rétablissement](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/R10-B-separer-sessions-en-cours-fenetre-d-effet-et-retablissement/README.md)** — sous-phase autonome.
  Objet : Mesurer si les sessions existantes restent actives, définir limites temporelles et rétablir le compte sans confusion de résultats.
  - [`PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R10-suspension-du-compte-et-des-nouvelles-connexions/R10-B-separer-sessions-en-cours-fenetre-d-effet-et-retablissement/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

#### [R11 — Retrait par cible, mesure et décision fail-closed](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/README.md)

**Sur quoi porte ce sprint ?** Définir un protocole acyclique, observer chaque cible puis agréger les délais et refuser l'action lorsque l'état requis est inconnu.

- [`SPRINT-MASTER.md`](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R11-A — Fixer un protocole de retrait et d'observation acyclique](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-A-fixer-un-protocole-de-retrait-et-d-observation-acyclique/README.md)** — sous-phase autonome.
  Objet : Définir cibles, horloges, signaux et fenêtres avant de mesurer, sans dépendre du verdict final d'US-014.
  - [`PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-A-fixer-un-protocole-de-retrait-et-d-observation-acyclique/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R11-B — Exercer les sondes de retrait US-015 par cible](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-B-exercer-les-sondes-de-retrait-us-015-par-cible/README.md)** — sous-phase autonome.
  Objet : Collecter réponses/états par cible sans agréger prématurément ni interpréter silence comme révocation.
  - [`PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-B-exercer-les-sondes-de-retrait-us-015-par-cible/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R11-C — Agrégation et mesure temporelle US-014](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-C-agregation-et-mesure-temporelle-us-014/README.md)** — sous-phase autonome.
  Objet : Calculer verdict/latence depuis observations US-015 sans dépendance circulaire et sans élargir le domaine mesuré.
  - [`PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-C-agregation-et-mesure-temporelle-us-014/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R11-D — Appliquer fail-closed US-019 sur état invérifiable](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-D-appliquer-fail-closed-us-019-sur-etat-inverifiable/README.md)** — sous-phase autonome.
  Objet : Vérifier qu'une action requérant une preuve de retrait refuse quand l'état/probe ne peut être confirmé et que le rapport classe la cause exactement.
  - [`PROMPT.md`](IMP-06-access-withdrawal-and-measurement/R11-retrait-par-cible-mesure-et-decision-fail-closed/R11-D-appliquer-fail-closed-us-019-sur-etat-inverifiable/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-07 — Couvre l’inclusion, l’accessibilité et les postes partagés](IMP-07-inclusive-shared-device-ux/README.md)

**Sur quoi porte cette implémentation ?** Permettre l’utilisation compréhensible et accessible des parcours de sécurité en français et séparer les données/session entre utilisateurs d’un poste partagé.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-07-inclusive-shared-device-ux/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-07-inclusive-shared-device-ux/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R09 — Parcours en français, accessibilité et poste partagé](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/README.md)

**Sur quoi porte ce sprint ?** Vérifier l'utilisabilité et la confidentialité contextuelle des parcours critiques sur interfaces et appareils effectivement identifiés.

- [`SPRINT-MASTER.md`](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R09-A — Vérifier la langue française et la navigation clavier](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-A-verifier-la-langue-francaise-et-la-navigation-clavier/README.md)** — sous-phase autonome.
  Objet : Évaluer les parcours nommés sur une UI réellement disponible, incluant focus, textes et récupération compréhensible.
  - [`PROMPT.md`](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-A-verifier-la-langue-francaise-et-la-navigation-clavier/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R09-B — Exercer les technologies d'assistance et le responsive pertinent](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-B-exercer-les-technologies-d-assistance-et-le-responsive-pertinent/README.md)** — sous-phase autonome.
  Objet : Tester les modes d'assistance réellement disponibles et la mise en page aux tailles d'écran prescrites par les parcours.
  - [`PROMPT.md`](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-B-exercer-les-technologies-d-assistance-et-le-responsive-pertinent/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R09-C — Vérifier l'isolation d'un poste partagé entre deux sujets](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-C-verifier-l-isolation-d-un-poste-partage-entre-deux-sujets/README.md)** — sous-phase autonome.
  Objet : Démontrer fermeture locale/cache et absence de fuite entre deux utilisateurs, sans prétendre fermer les sessions globales externes.
  - [`PROMPT.md`](IMP-07-inclusive-shared-device-ux/R09-parcours-en-francais-accessibilite-et-poste-partage/R09-C-verifier-l-isolation-d-un-poste-partage-entre-deux-sujets/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-08 — Couvre les incidents, le support et les relais](IMP-08-incident-and-support/README.md)

**Sur quoi porte cette implémentation ?** Permettre à un utilisateur bloqué ou opérateur de faire qualifier et acheminer un incident vers un responsable/relais habilité, ou d’indiquer explicitement l’indisponibilité.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-08-incident-and-support/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-08-incident-and-support/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R13 — Incident, support, continuité et objectifs de service](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/README.md)

**Sur quoi porte ce sprint ?** Séparer la réponse humaine au support/incident des mécanismes de restauration/mesure, en qualifiant owners, source d'état et limites.

- [`SPRINT-MASTER.md`](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R13-A — Qualifier les scénarios d'incident et les limites de preuve](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/README.md)** — sous-phase autonome.
  Objet : Établir une taxonomie utile aux opérations et distinguer incident observé, incident supposé, preuve manquante et erreur d'outil.
  - [`PROMPT.md`](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-A-qualifier-les-scenarios-d-incident-et-les-limites-de-preuve/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R13-B — Exercer support, relais et absence de canal habilité](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-B-exercer-support-relais-et-absence-de-canal-habilite/README.md)** — sous-phase autonome.
  Objet : Vérifier qu'un cas reçoit un destinataire/owner réel ou que l'absence de service est signalée plutôt que contournée.
  - [`PROMPT.md`](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-B-exercer-support-relais-et-absence-de-canal-habilite/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R13-C — Restaurer isolément sans réactiver un retrait post-snapshot](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/README.md)** — sous-phase autonome.
  Objet : Vérifier l'intégrité du restore et réconcilier un retrait intervenu après la sauvegarde avant tout accès.
  - [`PROMPT.md`](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-C-restaurer-isolement-sans-reactiver-un-retrait-post-snapshot/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R13-D — Définir mesures de service, objectifs et portée de conclusion](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/README.md)** — sous-phase autonome.
  Objet : Établir méthode/owner/seuil d'indicateurs, calculer sur observations datées et préserver INCONNU si service/source ne sont pas mesurés.
  - [`PROMPT.md`](IMP-08-incident-and-support/R13-incident-support-continuite-et-objectifs-de-service/R13-D-definir-mesures-de-service-objectifs-et-portee-de-conclusion/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

### [IMP-09 — Couvre la continuité, la restauration et les objectifs de service](IMP-09-continuity-and-service-levels/README.md)

**Sur quoi porte cette implémentation ?** Restaurer l’état sans réactiver un accès retiré et évaluer la fonction par indicateurs/seuils approuvés ou garder la conclusion inconnue.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-09-continuity-and-service-levels/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-09-continuity-and-service-levels/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

Cette implémentation ne contient pas de dossier de sprint propre; ses éventuelles relations transversales sont expliquées par le master et les matrices du plan.

### [IMP-10 — Couvre la réversibilité, l’export et le coût total](IMP-10-exit-and-total-cost/README.md)

**Sur quoi porte cette implémentation ?** Savoir quitter sous mandat sans perdre contrôle identités/droits et choisir une option par coût total comparable, avec hypothèses/sources et inconnues explicites.

**Dans quel but ouvrir ses documents :** le master fixe le périmètre et les preuves de clôture; le prompt de lancement guide le préflight et l’ordre de lecture. Les liens AC entre IMP et E00/I01–I07 sont des rattachements de traçabilité, pas des alias ni des autorisations.

- [`IMPLEMENTATION-MASTER.md`](IMP-10-exit-and-total-cost/IMPLEMENTATION-MASTER.md) — document de référence : objectif, portée/exclusions, capacités, stories et AC, dépendances/readiness, historique, risques, stratégie de preuve et clôture. À lire pour comprendre l’unité avant de décider si elle est pertinente.
- [`IMPLEMENTATION-LAUNCH-PROMPT.md`](IMP-10-exit-and-total-cost/IMPLEMENTATION-LAUNCH-PROMPT.md) — orchestration de son ouverture : ordre de lecture, état Git/contexte, vérification des sources et préflight sprint par sprint. À ouvrir après le master; ce fichier ne lance pas automatiquement les sprints.

#### [R14 — Réversibilité, export sous mandat et comparaison économique](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/README.md)

**Sur quoi porte ce sprint ?** Préparer une sortie contrôlée et une comparaison TCO de périmètres équivalents avant tout engagement fournisseur.

- [`SPRINT-MASTER.md`](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/SPRINT-MASTER.md) — contrat du sprint : AC attribués, prérequis, dépendances, séquence et sorties. Le consulter pour choisir les sous-phases et savoir ce qui clôt le sprint.
- [`SPRINT-LAUNCH-PROMPT.md`](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/SPRINT-LAUNCH-PROMPT.md) — instructions de préflight du sprint; il impose la vérification d’autorité et l’arrêt à chaque transition, sans permission d’enchaîner.

- **[R14-A — Fixer mandat de sortie, périmètre et formats cibles](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-A-fixer-mandat-de-sortie-perimetre-et-formats-cibles/README.md)** — sous-phase autonome.
  Objet : Définir qui peut autoriser l'export, quelles données/finalités et destination sont incluses, avant toute extraction.
  - [`PROMPT.md`](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-A-fixer-mandat-de-sortie-perimetre-et-formats-cibles/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R14-B — Tester intégrité d'export et écarts de portabilité d'identité](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-B-tester-integrite-d-export-et-ecarts-de-portabilite-d-identite/README.md)** — sous-phase autonome.
  Objet : Démontrer la complétude des objets autorisés et lister explicitement secrets/facteurs non exportables à ré-enrôler.
  - [`PROMPT.md`](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-B-tester-integrite-d-export-et-ecarts-de-portabilite-d-identite/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

- **[R14-C — Comparer le TCO sur des offres et hypothèses équivalentes](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-C-comparer-le-tco-sur-des-offres-et-hypotheses-equivalentes/README.md)** — sous-phase autonome.
  Objet : Construire une comparaison sourcée d'options, services et horizons sans traiter prix absent comme zéro ou recommander un achat par défaut.
  - [`PROMPT.md`](IMP-10-exit-and-total-cost/R14-reversibilite-export-sous-mandat-et-comparaison-economique/R14-C-comparer-le-tco-sur-des-offres-et-hypotheses-equivalentes/PROMPT.md) : instructions de cette unité (24 rubriques, références, critères/tests à préparer, commandes à revalider, preuves/rapport et conditions de sortie); à ouvrir uniquement après sélection et préflight.

## Lecture à retenir

1. Choisir l’IMP à partir du plan directeur et du sujet, pas du seul nom de dossier.
2. Lire le master de l’IMP pour le périmètre/AC et les portes; le prompt de lancement sert à instruire le préflight, pas à autoriser l’action.
3. Sélectionner un Rxx selon les dépendances et lire son master avant le prompt de lancement du sprint.
4. Ouvrir une seule sous-phase à la fois; son `PROMPT.md` est le mode opératoire détaillé et non un mandat indépendant.
5. Si la cible, l’owner, les sources, la donnée ou l’autorisation manquent, arrêter l’action qui en dépend en `BLOCKED`; conserver les états de réalisation, vérification et acceptation distincts.

<!-- CARTE EXHAUSTIVE DES IMPLEMENTATIONS:FIN -->

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Bibliothèque des masters de référence et prompts d’ouverture des implémentations, sprints et sous-phases. Elle permet de passer du choix d’un lot à ses instructions, tout en gardant le préflight et l’autorisation séparés.

### Fichiers présents

Aucun fichier documentaire directement à ce niveau; consulter les sous-dossiers listés ci-dessous.

### Sous-dossiers
- [`IMP-01-scope-data-governance/`](IMP-01-scope-data-governance/README.md) — **IMP-01 — Qualifie le périmètre et gouverne les données.** Unité planifiée **IMP-01 — Qualifie le périmètre et gouverne les données**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Décider quelles applications, routes et données peuvent entrer dans le périmètre et à quelles conditions, puis acheminer/minimiser les demandes de façon compétente.
- [`IMP-02-software-supply-chain/`](IMP-02-software-supply-chain/README.md) — **IMP-02 — Établit la chaîne de livraison et le cycle de vie des dépendances.** Unité planifiée **IMP-02 — Établit la chaîne de livraison et le cycle de vie des dépendances**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Rendre chaque candidat identifiable par build et fournir le contrôle/rejeu/versionnement des versions, licences, avis et corrections, avec arbitrage explicite des exceptions.
- [`IMP-03-identity-operations-audit/`](IMP-03-identity-operations-audit/README.md) — **IMP-03 — Gouverne le cycle de vie des identités, opérations et traces.** Unité planifiée **IMP-03 — Gouverne les identités, opérations d’accès et traces**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Faire approuver une opération d’accès, lier/enrôler le seul sujet prévu, appliquer des rôles individuels limités et conserver une trace minimale protégée.
- [`IMP-04-federation-resource-session/`](IMP-04-federation-resource-session/README.md) — **IMP-04 — Livre la connexion fédérée, l’autorisation métier et la session locale.** Unité planifiée **IMP-04 — Couvre l’authentification fédérée, l’autorisation des ressources et la session locale**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Permettre à un utilisateur de se connecter selon le profil choisi, d’accéder uniquement aux opérations autorisées par la ressource et de terminer sa session locale sans claim excessif.
- [`IMP-05-recovery-and-privileged-access/`](IMP-05-recovery-and-privileged-access/README.md) — **IMP-05 — Protège les actions privilégiées et les parcours de récupération.** Unité planifiée **IMP-05 — Protège les actions privilégiées, la MFA et la récupération de compte**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Exiger facteur fort et preuve fraîche pour actions sensibles, récupérer un compte sans contourner les contrôles, retirer un facteur perdu et décider explicitement du besoin d’urgence.
- [`IMP-06-access-withdrawal-and-measurement/`](IMP-06-access-withdrawal-and-measurement/README.md) — **IMP-06 — Retire l’accès et rend chaque cible vérifiable.** Unité planifiée **IMP-06 — Organise le retrait d’accès et sa mesure par cible**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Suspendre un compte, observer rôle/session par cible et refuser une décision sensible lorsque les mesures nécessaires sont inconnues.
- [`IMP-07-inclusive-shared-device-ux/`](IMP-07-inclusive-shared-device-ux/README.md) — **IMP-07 — Rend les parcours critiques inclusifs et sûrs sur postes partagés.** Unité planifiée **IMP-07 — Couvre l’inclusion, l’accessibilité et les postes partagés**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Permettre l’utilisation compréhensible et accessible des parcours de sécurité en français et séparer les données/session entre utilisateurs d’un poste partagé.
- [`IMP-08-incident-and-support/`](IMP-08-incident-and-support/README.md) — **IMP-08 — Met en place la réponse à incident et le relais support.** Unité planifiée **IMP-08 — Couvre les incidents, le support et les relais**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Permettre à un utilisateur bloqué ou opérateur de faire qualifier et acheminer un incident vers un responsable/relais habilité, ou d’indiquer explicitement l’indisponibilité.
- [`IMP-09-continuity-and-service-levels/`](IMP-09-continuity-and-service-levels/README.md) — **IMP-09 — Démontre la continuité et des objectifs de service convenus.** Unité planifiée **IMP-09 — Couvre la continuité, la restauration et les objectifs de service**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Restaurer l’état sans réactiver un accès retiré et évaluer la fonction par indicateurs/seuils approuvés ou garder la conclusion inconnue.
- [`IMP-10-exit-and-total-cost/`](IMP-10-exit-and-total-cost/README.md) — **IMP-10 — Valide la sortie du service et la décision économique.** Unité planifiée **IMP-10 — Couvre la réversibilité, l’export et le coût total**. Son master fixe l’objectif, les limites, les AC et les critères de sortie; son prompt de lancement organise le préflight et la lecture. Objectif documenté : Savoir quitter sous mandat sans perdre contrôle identités/droits et choisir une option par coût total comparable, avec hypothèses/sources et inconnues explicites.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

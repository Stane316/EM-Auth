# Phase 5 — Organisation des sprints et sous-phases
[← Remonter au dossier parent — IMPLEMENTATION PLAN](../README.md)

## Statut et autorité

**Proposition de planification documentaire; aucun sprint n'est lancé.** Les R01–R14 restent les incréments de la roadmap déjà définie, sans dates, charge, affectation d'équipe ni autorisation d'exécution. Les sous-phases Rxx-A/B/... sont des unités ciblées préparables pour un prompt autonome; ces fiches ne sont pas des prompts d'implémentation et ne remplacent pas le mandat/feu vert propre à chaque action.

La Phase 5 ne modifie aucun texte d'US/AC, n'accepte aucun critère et ne transforme pas des références S01–S12 en preuves actuelles. Les archives S01–S12 restent en place. Les accès réels, notifications, mutations d'identité, export/restauration, tests clients, achats, pilotes et production restent soumis à leurs autorisations et prérequis distincts. Si une donnée, un propriétaire, une cible, une politique, un canal ou une décision manque, l'unité doit marquer `BLOCKED` ou `INCONNU` et s'arrêter proprement.

## Livrables

- [`SPRINT-FICHES.md`](SPRINT-FICHES.md) — 14 fiches R01–R14 avec identifiant, nom, IMP de rattachement, objectif, capacités, US/AC, prérequis, dépendances, phases, résultats, contrôles, conditions de clôture et transition.
- [`SPRINT-CATALOG.csv`](SPRINT-CATALOG.csv) — mêmes 14 sprints en données filtrables; AC et capacités sont dérivés des crosswalks canoniques.
- [`SUBPHASE-FICHES.md`](SUBPHASE-FICHES.md) — 43 fiches adaptées à leur périmètre. Chacune remplit les 20 champs exigés (identifiant à sous-phase suivante) et précise les AC dont elle porte la responsabilité primaire.
- [`SUBPHASE-REGISTER.csv`](SUBPHASE-REGISTER.csv) — registre des 43 sous-phases avec les champs structurés, notamment fichiers probables, tests, commandes, sorties et la distinction entre AC concernés et responsabilité primaire.
- [`AC-TO-SUBPHASE-TRACE.csv`](AC-TO-SUBPHASE-TRACE.csv) — traçabilité exacte des 66 AC vers un sprint et une sous-phase primaire. Les sous-phases de préparation ou de vérification peuvent citer des AC en appui; l'ID primaire unique permet de repérer où se trouve la responsabilité principale de l'AC. Les colonnes de préparation de la trace Phase 2, des crosswalks AC→IMP (référentiel racine et crosswalk Phase 3), de la matrice de vérification et de la matrice de readiness sont alignées sur ces IDs primaires ou les sous-phases du sprint concerné.

## Règles de découpage et dépendances

- Les R01–R14 conservent leurs identifiants et le rattachement IMP défini en Phase 3. R13 est un seul incrément de planification qui comporte deux résultats séparables (incident/support et continuité/mesure); R12 comporte US-012 comme décision conditionnelle.
- Le graphe est un ordre partiel, pas un calendrier : R01/R02 peuvent avancer en parallèle; R03 précède les usages dépendant d'identité/rôles; profil/contrat précède le flux OIDC; les observations US-015 précèdent l'agrégation US-014; restauration/mesure attendent leur source d'état et les propriétaires compétents.
- Les sous-phases sont conservées seulement si elles produisent un résultat différent et vérifiable ou une porte nécessaire. Aucun sous-sprint historique n'est renommé ou déplacé.
- Les AC restent canoniques dans [`PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md). `AC-TO-SUBPHASE-TRACE.csv` s'aligne sur [`AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv) et la trace Phase 2; l'acceptation reste dans [`STORY_STATUS_REGISTER.csv`](../../STORY_STATUS_REGISTER.csv).
- Les chemins de code sont indiqués comme **probables à inspecter**, et non comme confirmation qu'une cible, un module produit, une intégration réelle ou une UI finale existe. Les commandes avec navigateur, forge, support, sauvegarde ou cible externe sont conditionnelles et doivent être confirmées par l'agent mandaté.
- Les tests doivent séparer modèle/double, serveur local, navigateur, IdP/RP, rôle humain, CI et exploitation. Un résultat simulé ne prouve pas un niveau réel; une impossibilité d'observer n'est pas un PASS.
- La vérification visuelle/UX est prescrite lorsque le parcours le justifie; lorsqu'aucune UI produit n'a été identifiée, la fiche impose de ne pas inventer d'écran et de marquer la vérification visuelle non applicable ou bloquée selon le cas.

## Contrôles et génération

Recréer les catalogues depuis les fiches définies dans le générateur puis exécuter le contrôle indépendant :

```bash
python scripts/phase5/generate_phase5_plan.py
python scripts/phase5/check_phase5_plan.py
```

Le contrôle vérifie les 14 Rxx, les 43 sous-phases, l'intégrité/largeur des CSV, le rattachement IMP, la couverture primaire unique et exhaustive des 66 AC, les dépendances/sous-phases référencées, la présence des documents obligatoires et les liens Markdown. Il s'agit d'un contrôle structurel documentaire; il ne teste pas l'application et ne constitue pas une acceptation produit.

## Limite avant le prochain travail

La prochaine étape éventuelle est la revue humaine de cet ordre et des décisions/readiness par incrément, puis la préparation d'un prompt final pour une seule unité expressément autorisée. La présente livraison ne démarre pas R01 ni une implémentation applicative.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Dossier de livrables d’une phase du plan directeur; le README de phase décrit les questions, les résultats attendus et les limites de cette étape.

### Fichiers présents
#### [`AC-TO-SUBPHASE-TRACE.csv`](AC-TO-SUBPHASE-TRACE.csv)

Relie des identifiants d’une source à leurs destinations (AC, capacités, implémentations, sprints, sous-phases ou parcours) afin de vérifier la couverture et conserver la provenance. Le fichier contient 66 lignes de données et ses clés de lecture incluent `AC_ID`, `Sprint_ID`, `Primary_Subphase_ID`, `Capability_ID`. Colonnes principales : `AC_ID`, `Sprint_ID`, `Primary_Subphase_ID`, `Supporting_Subphase_IDs`, `User_Story`, `Capability_ID`, `AC_text_exact`, `Implementation_ID`….

#### [`SPRINT-CATALOG.csv`](SPRINT-CATALOG.csv)

Catalogue structuré pour filtrer et consulter les unités, capacités, parcours ou sprints et leurs métadonnées; il sert d’index de référence à l’échelle indiquée par ses identifiants. Le fichier contient 14 lignes de données et ses clés de lecture incluent `Sprint_ID`, `Implementation_ID`. Colonnes principales : `Sprint_ID`, `Sprint_Name`, `Implementation_ID`, `Objective`, `Capabilities`, `User_Stories`, `AC_IDs`, `Prerequisites`….

#### [`SPRINT-FICHES.md`](SPRINT-FICHES.md)

Document de référence intitulé **Phase 5 — Fiches des sprints proposés R01–R14**. Il expose notamment : « Statut de planification : proposition documentaire; aucun sprint n'est lancé. Les identifiants R01–R14 conservent la roadmap et ne réutilisent pas les IDs d'archives S01–S12. Dépendances = ordre logique partiel, sans calendrier ni capacité d'équipe inventés. » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`SUBPHASE-FICHES.md`](SUBPHASE-FICHES.md)

Document de référence intitulé **Phase 5 — Fiches de préparation des sous-phases**. Il expose notamment : « Chaque fiche ci-dessous décrit une unité bornée, relayable via un prompt autonome après mandat propre. Ce document n'est pas lui-même une autorisation d'exécution : aucune cible réelle, dépense, notification, export, restauration, pilote ou production n'est autorisé par le plan. » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`SUBPHASE-REGISTER.csv`](SUBPHASE-REGISTER.csv)

Registre filtrable : une ligne porte un élément suivi, son identifiant, son état et ses références. Il sert à retrouver la valeur déclarée et son historique, pas à fabriquer un statut ou une preuve. Le fichier contient 43 lignes de données et ses clés de lecture incluent `Subphase_ID`, `Sprint_ID`. Colonnes principales : `Subphase_ID`, `Sprint_ID`, `Title`, `Objective`, `Scope`, `Capabilities`, `User_Stories`, `AC_IDs`….

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

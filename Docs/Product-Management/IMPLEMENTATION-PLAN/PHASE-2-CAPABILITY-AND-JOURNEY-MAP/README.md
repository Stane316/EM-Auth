# Phase 2 — Cartographie des capacités et parcours démontrables
[← Remonter au dossier parent — IMPLEMENTATION PLAN](../README.md)

## Portée et statut

Ce dossier approfondit la proposition fonctionnelle E00/I01–I07, la carte des capacités et les parcours déjà présents dans `Docs/Product-Management/IMPLEMENTATION-PLAN/`. Il ne remplace pas le backlog, ne change aucun AC et ne lance aucun sprint. Les capacités et parcours sont **proposés pour structurer le futur développement**; R01–R14 et les sous-phases Phase 5 sont des associations de planification, non des engagements ou résultats. Les anciennes références PP-Rxx sont conservées uniquement dans le registre historique des prompts.

La source des besoins reste [`PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md). Les identifiants, titres et AC exacts sont conservés à partir du backlog/crosswalk; la ventilation en capacités et scénarios est une modélisation analytique distincte.

## Livrables

- [`CAPABILITY-CATALOG.md`](CAPABILITY-CATALOG.md) — lecture détaillée des **24 capacités fonctionnelles** et des 14 champs de demande : domaine, problème, acteur, état initial, actions, réponse système, résultat observable, stories/AC, dépendances, conditions de démo, vérifications, surface, implémentation/incrément et justification du regroupement.
- [`CAPABILITY-CATALOG.csv`](CAPABILITY-CATALOG.csv) — même catalogue en données filtrables.
- [`JOURNEY-CATALOG.csv`](JOURNEY-CATALOG.csv) — **19 scénarios reproductibles**, comprenant état initial, préconditions/données, étapes, réponse, résultat, observation visuelle, erreurs, preuves, capacités, stories, implémentation et Rxx.
- [`USER-JOURNEY-WALKS.md`](USER-JOURNEY-WALKS.md) — parcours en étapes lisibles par un tiers.
- [`SURFACE-AND-ROLE-MAP.md`](SURFACE-AND-ROLE-MAP.md) — distinction entre entrée publique/anonyme, parcours utilisateur authentifié, gestion opérateur, surfaces de gouvernance et réalité actuelle de l’application.
- [`STORY-AND-SURFACE-COVERAGE.md`](STORY-AND-SURFACE-COVERAGE.md) — une ligne par US, intitulé exact, capacité(s), AC et raison de découpage.
- [`AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](AC-TO-CAPABILITY-JOURNEY-TRACE.csv) — **66 lignes AC** : Epic → US → AC exact → capacité → parcours → E00/Ixx → Rxx → fiche de préparation de tests → références historiques → preuves futures. Chaque ligne conserve verdict et statut d’acceptation source.

## Principes de modélisation

1. **Capacité = résultat exploitable par un acteur**, même si le résultat relève d’un workflow opérationnel/documentaire plutôt que d’une UI. Une route, une API, une table ou un composant n’est jamais la capacité en soi.
2. **24 capacités forment un niveau de description plus fin que les 7 implémentations I01–I07 et l’enabler E00.** Chaque capacité est rattachée au regroupement Ixx/E00 et aux Rxx qui portent ses AC. Une Ixx est un regroupement de livraison, pas nécessairement une seule page ni un seul acteur.
3. **Regroupements multi-story motivés :** CF-02 (approbation d’opération et administration limitée), CF-05 (authentification selon profil + fédération pour la connexion), CF-08 (force du facteur + fraîcheur pour l’action sensible), CF-09 (récupération et retrait/notification du facteur perdu), CF-12 (sondes de retrait et agrégation par cible). Les AC restent séparés au niveau des tests et verdicts; partager un parcours ne signifie pas qu’un AC valide l’autre.
4. **Découpage d’une story :** aucune nouvelle US n’est créée et les IDs canoniques ne sont pas scindés. Quand une story décrit plusieurs résultats, le catalogue nomme les sous-résultats dans la justification et la matrice AC indique précisément où chaque AC est prouvé. Exemples : US-008 couvre rotation/confidentialité du cookie, CSRF et fermeture locale; US-010/011 couvrent approbation de reprise et retrait/notification; US-014/015 séparent sondes/observation et mesure/agrégation; US-019 conserve distinctement le refus sûr et le statut de preuve.
5. **Aucune story perdue.** Les 29 US sont présentes dans la couverture; les 66 AC reçoivent chacun une capacité et un parcours principal, E00/Ixx, incrément et référence de préparation/tests. Une même capacité peut être montrée par plusieurs scénarios; des parcours peuvent croiser plusieurs capacités.
6. **Parcours réalistes quant aux surfaces connues.** Les scénarios décrivent le besoin et la preuve, pas des écrans imaginés. Une surface produit inconnue est signalée comme telle; pour une capacité gouvernance, budget ou exploitation, l’artefact/document/l’exercice peut être la bonne sortie observable.
7. **Démonstration et acceptation distinctes.** Une démo synthétique peut expliquer le comportement, mais ne constitue pas une preuve de service réel, conformité, acceptation, disponibilité ou pilote. Les scénarios indiquent les préconditions et la portée de preuve.

## Couverture et validité

- 8 epics / 29 US / 66 AC dans le source canonique.
- 24 CF, 19 parcours de démo, 66 lignes de traçabilité AC.
- Chaque US (US-001 à US-029) apparaît au moins une fois dans le catalogue et dans la couverture.
- Chaque AC exact conserve son ID unique et son texte source; aucun critère n’est supprimé ou remplacé.
- `Functional_implementation_E00_Ixx`, `Proposed_increment_Rxx` et `Sprint_subphase_test_preparation` sont repris du crosswalk/roadmap existant. Ils indiquent le plan proposé, pas une implémentation, un sprint lancé ou une autorisation.
- Les tests historiques sont étiquetés comme références, avec baseline non acceptée conservée. Les preuves futures exigent version, cible, acteur, préconditions, commande/scénario, résultat, limites et contrôle d’acceptation distinct.

Contrôles exécutés : comparaison des titres US/critères AC au backlog canonique, unicité des 66 IDs, couverture de l’ensemble US-001..029, association de chaque AC à un parcours/capacité, liens locaux résolus et `git diff --check`. Aucun test de l’application n’a été exécuté pour cette Phase 2.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Dossier de livrables d’une phase du plan directeur; le README de phase décrit les questions, les résultats attendus et les limites de cette étape.

### Fichiers présents
#### [`AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](AC-TO-CAPABILITY-JOURNEY-TRACE.csv)

Relie des identifiants d’une source à leurs destinations (AC, capacités, implémentations, sprints, sous-phases ou parcours) afin de vérifier la couverture et conserver la provenance. Le fichier contient 66 lignes de données et ses clés de lecture incluent `Epic_ID`, `User_Story_ID`, `AC_ID`, `Capability_ID`. Colonnes principales : `Epic_ID`, `User_Story_ID`, `User_Story_title_exact`, `AC_ID`, `AC_text_exact`, `Capability_ID`, `Capability_name`, `Journey_ID`….

#### [`CAPABILITY-CATALOG.csv`](CAPABILITY-CATALOG.csv)

Catalogue structuré pour filtrer et consulter les unités, capacités, parcours ou sprints et leurs métadonnées; il sert d’index de référence à l’échelle indiquée par ses identifiants. Le fichier contient 24 lignes de données et ses clés de lecture incluent `Capability_ID`, `Parcours_ID`. Colonnes principales : `Capability_ID`, `Nom`, `Domaine_fonctionnel`, `Probleme_resolu`, `Acteur_concerne`, `Situation_de_depart`, `Actions_utilisateur`, `Reponse_attendue_systeme`….

#### [`CAPABILITY-CATALOG.md`](CAPABILITY-CATALOG.md)

Document de référence intitulé **Catalogue détaillé des capacités fonctionnelles**. Il expose notamment : « Couverture : 24 capacités fonctionnelles, 19 parcours, 29 user stories et 66 AC. Consulter AC-TO-CAPABILITY-JOURNEY-TRACE.csv pour le lien AC par AC vers parcours, implémentation E00/Ixx, Rxx, sous-phase de préparation et tests/preuves. » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`JOURNEY-CATALOG.csv`](JOURNEY-CATALOG.csv)

Catalogue structuré pour filtrer et consulter les unités, capacités, parcours ou sprints et leurs métadonnées; il sert d’index de référence à l’échelle indiquée par ses identifiants. Le fichier contient 19 lignes de données et ses clés de lecture incluent `Parcours_ID`. Colonnes principales : `Parcours_ID`, `Nom`, `Surface_fonctionnelle`, `Acteurs_et_permissions`, `Etat_initial`, `Preconditions_et_donnees`, `Actions_etapes`, `Reponse_systeme`….

#### [`STORY-AND-SURFACE-COVERAGE.md`](STORY-AND-SURFACE-COVERAGE.md)

Document de référence intitulé **Contrôle du découpage des stories**. Il porte le titre « Contrôle du découpage des stories ». Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`SURFACE-AND-ROLE-MAP.md`](SURFACE-AND-ROLE-MAP.md)

Document de référence intitulé **Surfaces fonctionnelles, acteurs et permissions**. Il expose notamment : « Cette carte distingue ce que demande le backlog, ce qui est techniquement présent dans le dépôt, et ce qui reste à décider/construire. Une route de laboratoire ou console IdP n’est pas renommée « portail admin produit » sans preuve. Les surfaces publiques, authentifiées et opérateur n’ont ni le… » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`USER-JOURNEY-WALKS.md`](USER-JOURNEY-WALKS.md)

Document de référence intitulé **Parcours utilisateurs — scénarios de démonstration reproductibles**. Il expose notamment : « Chaque fiche donne un déroulé exploitable par un tiers. Les actions métier, résultats observables et preuves attendues viennent des besoins; le scénario reste une proposition à configurer selon la cible. Si une UI, un rôle, un canal ou un seuil manque, ne pas l’inventer : choisir la variante… » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

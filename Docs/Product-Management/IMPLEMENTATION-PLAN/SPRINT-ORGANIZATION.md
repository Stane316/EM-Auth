# Organisation cible des implémentations, sprints et sous-phases

**Statut :** index synthétique du plan détaillé Phase 5; proposition documentaire non lancée.

Les 14 incréments R01–R14 conservent leur identifiant de la roadmap et sont détaillés avec leur IMP de rattachement, les capacités, US/AC, prérequis, dépendances, résultats, vérifications, conditions de clôture et transitions. Le catalogue comporte 43 sous-phases spécifiques; chacune remplit les 20 champs de préparation définis par la demande. Le découpage générique PP01–PP04 proposé antérieurement est remplacé par ces unités adaptées au domaine : il n'est pas à appliquer uniformément à chaque sprint.

## Référentiel Phase 5

Voir [`PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md`](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md), puis :

- [`SPRINT-FICHES.md`](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md) et [`SPRINT-CATALOG.csv`](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv) — définition des sprints R01–R14.
- [`SUBPHASE-FICHES.md`](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md) et [`SUBPHASE-REGISTER.csv`](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv) — fiches détaillées des unités autonomes préparables.
- [`AC-TO-SUBPHASE-TRACE.csv`](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv) — allocation primaire exhaustive des 66 AC et références de soutien.

## Principes conservés

- R01 et R02 peuvent avancer en parallèle sur leurs travaux indépendants; l'ordre des incréments est un DAG de dépendances proposé, sans calendrier ou estimation d'équipe implicite.
- Une fin de sous-phase produit un résultat lisible et vérifiable; elle ne démontre pas nécessairement seule une capacité utilisateur complète.
- Chaque AC garde son identifiant et son texte canonique dans le backlog. Un sprint ou une unité terminée n'accepte pas automatiquement une story.
- Les travaux sur cibles réelles, identités, données, canaux, dépenses, restauration, pilote et production sont soumis à un mandat distinct. L'absence d'un prérequis produit `BLOCKED` ou `INCONNU`, jamais une réussite présumée.
- Les sources S01–S12 demeurent des archives; les preuves historiques sont distinguées des vérifications actuelles.
- Les fichiers et composants mentionnés sont des points d'inspection probables, à confirmer au commit d'entrée. L'absence d'UI cible interdit d'inventer un écran ou une validation visuelle fictive.

Le registre de réemploi des prompts conserve les références historiques et ses anciennes fiches PP-Rxx génériques comme traces de préparation antérieure; le découpage opérationnel de planification à jour est celui des 43 fiches Phase 5. Les prompts finaux restent à rédiger pour une unité à la fois, après revue/autorisation correspondante.

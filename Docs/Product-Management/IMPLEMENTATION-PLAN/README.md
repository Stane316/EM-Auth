# Plan directeur de réorganisation des implémentations — EM AUTH

**Version :** 0.3 — plan documentaire enrichi par les Phases 1–6
**Établi le :** 2026-11-03 UTC (date de référence de la session)
**Branche d’élaboration :** `arena/b6e9d1a0-em-auth`
**Statut :** PLAN DOCUMENTAIRE — aucun sprint futur lancé; aucune implémentation fonctionnelle autorisée par ces documents

## Objet et règle de décision

Ce dossier réorganise les besoins approuvés du cahier des charges v3 et le backlog de **8 epics, 29 stories et 66 critères d’acceptation** en capacités démontrables, implémentations fonctionnelles, incréments et unités de travail préparables. Il réconcilie les sprints historiques S01–S12 sans remplacer leurs archives.

Le plan retient l’**option C** : chaque implémentation fonctionnelle rassemble un domaine utilisateur cohérent et se termine par une capacité opérationnelle, exercée sur un périmètre qualifié et démontrée par des preuves adaptées. La préparation documentaire et les fondations sont un enabler distinct : elles ne sont pas présentées comme une capacité produit acceptée.

**Limites :** aucun AC n’est réécrit; aucune story n’est réputée acceptée; aucun résultat de test historique ne devient actuel; les incréments R01–R14 demeurent une orientation de planification, non un calendrier ni une autorisation d’exécution. La Phase 5 détaille 14 sprints et 43 sous-phases. Les 67 prompts associés sont finalisés et prêts à ouvrir pour le préflight de l’unité choisie; aucun sprint, test produit, changement produit ou acceptation d’AC n’a été exécuté par cette finalisation. Chaque action demeure soumise à l’autorité, aux dépendances et au préflight propres à l’unité.

**Architecture documentaire :** conserver `Docs/Product-Management/IMPLEMENTATION-PLAN/` comme source de planification, réutiliser les documents existants et indexer `Blueprint/` uniquement comme historique, sans déplacer les archives. Le modèle des masters et prompts par unité est dans [`IMPLEMENTATION-DOCUMENTATION-STANDARD.md`](IMPLEMENTATION-DOCUMENTATION-STANDARD.md); les livrables préparés et la décision de nommage AC-par-AC sont indexés dans [`Docs/Implementations/README.md`](../../Implementations/README.md). Les prompts ne valent jamais autorisation d’exécution.

## Livrables A–L

| ID | Livrable | Rôle |
|---|---|---|
| A | [Audit historique S01–S12](HISTORICAL-SPRINT-AUDIT.md) | État, preuves, contradictions, réutilisation et limites de chaque sprint. |
| B | [Carte des capacités](FUNCTIONAL-CAPABILITY-MAP.md) | Capacités fonctionnelles cible et regroupement en implémentations. |
| C | [Parcours utilisateurs](USER-JOURNEY-MAP.md) | Acteurs, surfaces, parcours nominaux et négatifs, démonstrations. |
| D | [Plan directeur](IMPLEMENTATION-ROADMAP.md) | Ordre, dépendances, résultats de sortie et portes des implémentations. |
| E | [Réconciliation historique](HISTORICAL-RECONCILIATION.csv) | Unité par unité : conserver, réutiliser, réaffecter, scinder, réviser ou laisser en attente. |
| F | [Organisation des incréments et Phase 5](SPRINT-ORGANIZATION.md) | Index du détail des 14 sprints et 43 sous-phases, sorties, dépendances et critères de fin. |
| G | [Registre de réemploi des prompts](PROMPT-REUSE-REGISTER.md) | 58 sources historiques et inventaire de 91 livrables (24 masters de référence + 67 prompts finalisés prêts pour préflight); pas d’autorisation d’exécution implicite. |
| H | [Tests et démonstrations — Phase 6](TEST-AND-DEMONSTRATION-STRATEGY.md) | PDD/test-first, commandes vérifiées, niveaux de preuve, UX/E2E, statuts et portes. |
| I | [Décisions et risques](DECISIONS-AND-RISKS.md) | Arbitrages, hypothèses, risques, portes et architecture documentaire cible. |
| J | [Guides opératoires par story](../Verification-Guides/README.md) | 29 procédures à utiliser lors de chaque US, reliées aux critères et à la matrice. |
| K | [Architecture documentaire cible](TARGET-DOCUMENTATION-ARCHITECTURE.md) | État observé, navigation, autorité des sources, emplacement futur conditionnel des implémentations et décisions à valider; aucune restructuration implicite. |
| L | [Standard documentaire des implémentations](IMPLEMENTATION-DOCUMENTATION-STANDARD.md) | Contenu exigé des masters et prompts Implementation/Sprint/Sous-phase, chemins exacts, 24 rubriques autonomes et portes de création. |
| M | [Guide opératoire et dossiers d’implémentation](../../Implementations/README.md) | Parcours de bout en bout; 24 masters de référence et 67 prompts finalisés prêts à ouvrir (10 lancements d’implémentation, 14 de sprint, 43 de sous-phase), sans mandat ni exécution implicites. |

### Matrices de contrôle obligatoires (16.1–16.5)

Ces vues de contrôle complètent les matrices détaillées des Phases 2, 3, 5 et 6. Elles sont dérivées par identifiants stables et ne remplacent pas le backlog, les registres d’état/acceptation ni les sources de Phase 5. Les mappings sont des propositions de planification; une ligne ou un fichier ne prouve ni exécution ni acceptation. Le bilan critère par critère et ses limites figurent dans l’[audit des conditions de réussite](MISSION-SUCCESS-AUDIT.md).

| Référence | Matrice | Contrôle rendu possible |
|---|---|---|
| 16.1 | [`BACKLOG-COVERAGE-MATRIX.csv`](BACKLOG-COVERAGE-MATRIX.csv) | Epic → US → AC → capacité → implémentation fonctionnelle → sprint/sous-phase; une ligne par AC et couverture vérifiée contre les crosswalks sources. |
| 16.2 | [`HISTORICAL-RECONCILIATION-CONTROL-MATRIX.csv`](HISTORICAL-RECONCILIATION-CONTROL-MATRIX.csv) | Ancien sprint/sous-phase, état réel documenté, travail récupérable, destination, décision et références; événements/addenda sont distingués des sous-phases. La source détaillée reste [`HISTORICAL-RECONCILIATION.csv`](HISTORICAL-RECONCILIATION.csv). |
| 16.3 | [`IMPLEMENTATION-DEPENDENCY-CONTROL-MATRIX.csv`](IMPLEMENTATION-DEPENDENCY-CONTROL-MATRIX.csv) | Graphe explicite des dépendances entre E00 et I01–I07, nature (requise/conditionnelle/transverse), justification et effet d’ordre; ne crée pas de calendrier. |
| 16.4 | [`AC-VERIFICATION-CONTROL-MATRIX.csv`](AC-VERIFICATION-CONTROL-MATRIX.csv) | Pour chaque US/AC : test ou procédure prévue, vérification technique, observation visuelle/UX, préconditions, résultat attendu et preuve; NON EXÉCUTÉ et NON ACCEPTÉ restent explicites. |
| 16.5 | [`PROMPT-PREPARATION-CONTROL-MATRIX.csv`](PROMPT-PREPARATION-CONTROL-MATRIX.csv) | Inventaire des 91 éléments (24 masters de référence et 67 prompts finalisés) avec implémentation, sprint, sous-phase, chemin, lectures requises, dépendances et statut; prêts à ouvrir pour préflight, non exécutés et non autorisants. |

**Conventions d’identifiants :** les matrices 16.1/16.3 utilisent les identifiants fonctionnels E00/I01–I07; les matrices de préparation de prompts utilisent IMP-01–IMP-10, clés documentaires de Phase 3. Les liens AC-par-AC entre ces deux nomenclatures sont conservés dans les crosswalks; elles ne sont pas des alias interchangeables.

- [Transcriptions des vérifications de baseline Phase 6](../Phase6-Verification-Evidence/README.md) : sorties brutes des quatre suites locales rejouées, SHA-256 et limites de preuve; aucune acceptation produit.
- [`AC-IMPLEMENTATION-CROSSWALK.csv`](AC-IMPLEMENTATION-CROSSWALK.csv) : 66 lignes AC, chacune liée à une capacité, une implémentation, un incrément indicatif, une contribution historique et un statut d’acceptation conservé.
- [`DEPENDENCY-AND-READINESS-MATRIX.csv`](DEPENDENCY-AND-READINESS-MATRIX.csv) : 14 incréments, dépendances, prérequis, état de préparation et portes de sortie.
- [`VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`](VERIFICATION-AND-DEMONSTRATION-MATRIX.csv) : 66 AC, exigences/T13, statuts historiques conservés, types/scénarios/commandes, résultats attendus, preuves à retenir, limites et statut de préparation (non exécuté).
- [`HISTORICAL-RECONCILIATION.csv`](HISTORICAL-RECONCILIATION.csv) : 64 entrées d’audit (58 sous-phases planifiées S01–S12, addendum S02.5 et 5 snapshots/événements complémentaires S05.6–S05.8, S06.8 et S06-POINT-AVANCEMENT), avec sources et décision proposée. Les trois événements S05 sont des corrections/preuves, pas des sous-sprints originaux supplémentaires.
- [`PROMPT-REUSE-REGISTER.csv`](PROMPT-REUSE-REGISTER.csv) : 114 lignes historiques (58 prompts repérés et 56 fiches PP-Rxx) + 91 fiches de bibliothèque cible (24 masters de référence et 67 prompts finalisés) avec chemins, AC et sources exactes. Total : 205 enregistrements. Les prompts sont prêts à ouvrir pour leur préflight, non exécutés; ils ne donnent aucune autorisation d’action produit.

## Autorité des sources et conventions

1. Le cahier officiel v3 approuvé et les décisions explicitement confirmées constituent les sources de besoin et d’autorité. Les exigences/AC canoniques restent dans [`../PRODUCT_BACKLOG.md`](../PRODUCT_BACKLOG.md).
2. Les statuts par AC demeurent ceux du registre [`../STORY_STATUS_REGISTER.csv`](../STORY_STATUS_REGISTER.csv), jusqu’à mise à jour sous le workflow établi; les matrices de ce plan ne les écrasent pas.
3. [`../SPRINT_ROADMAP.md`](../SPRINT_ROADMAP.md) fournit les incréments R01–R14 et leur association de base aux US/AC; le présent plan regroupe ces incréments en implémentations fonctionnelles. Rxx n’est ni un sprint exécuté ni une date.
4. `Blueprint/Sprints/Sprint-01`…`Sprint-12` et `Blueprint/Rapports/` sont conservés uniquement comme archives historiques (objectifs, sous-phases, prompts, journaux et preuves d’époque). Ils ne sont pas la référence actuelle de planification; les spécifications courantes sont sous `Docs/` et tout résultat ancien doit être revalidé avant réemploi.
5. Les fichiers de `Blueprint/Project-Reconstruction/` sont non suivis à l’état Git observé et restent préservés; le rapport de reconstitution est exploité comme source locale, sans le transformer en preuve Git intégrée.

Statuts distincts : **fait observé**, **rapport historique**, **recommandation**, **hypothèse**, **INCONNU**, **BLOCKED**, **NON EXÉCUTÉ**, **NON ACCEPTÉ**. La présence d’un fichier, une association à un sprint, un SHA cité ou un test avec doubles ne vaut pas satisfaction d’un AC.

## Vérification d’intégrité du dossier

Le contrôle documentaire de livraison vérifie les 66 identifiants AC uniques, les 29 US, l’enabler E00 et les sept implémentations fonctionnelles I01–I07, les 14 Rxx, les 64 entrées de réconciliation (58 sous-phases planifiées plus six addenda/événements/snapshots), la couverture de chaque story/AC et les liens internes existants. Le contrôle dédié des nouvelles matrices se lance par `python scripts/phase7/check_control_matrices.py`; il vérifie les jointures AC↔Epic/US/capacité/implémentation/sprint/sous-phase, l’alignement historique vers la source, la présence des dépendances fonctionnelles, 66 stratégies de vérification et les 91 lignes de préparation de prompts avec leurs chemins de documents. Ces contrôles sont structurels/documentaires uniquement. Les relectures de détail restent nécessaires pour l’acceptation par les responsables. Aucun contrôle ne franchit une porte G1–G5 ni ne certifie le produit.

## Navigation, nommage et mise à jour

- **Point d’entrée :** ce README. Pour le besoin, ouvrir `../PRODUCT_BASELINE.md` puis `../PRODUCT_BACKLOG.md`; pour le plan, suivre la carte des capacités, les parcours, la roadmap, puis les fiches Phase 5; pour vérifier un AC, suivre la stratégie Phase 6, la matrice et le guide US correspondant. Les archives historiques sont accessibles depuis l’audit historique vers `Blueprint/Sprints/` et `Blueprint/Rapports/`.
- **Nommage :** conserver les chemins et conventions du dépôt (`IMPLEMENTATION-PLAN`, `PHASE-1…PHASE-5`, `R01–R14`, `Rxx-A`, `US-001`, `AC-US001-01`). Les nouveaux documents suivent `UPPERCASE-WITH-HYPHENS.md`/`.csv`; ne pas renommer les anciens fichiers pour uniformiser les noms.
- **Source de vérité :** le backlog garde texte/IDs des AC; `STORY_STATUS_REGISTER.csv` garde verdicts et acceptations courants; les crosswalks/matrices portent des relations ou préparations et ne deviennent pas une copie concurrente des sources.
- **Mise à jour :** modifier d’abord la source canonique sous son processus, actualiser les matrices dépendantes et rejouer les contrôles structurels. Distinguer en tout temps plan, référence historique, test exécuté, preuve courante et acceptation. Les décisions majeures sont inscrites dans le registre approprié et référencées ici.
- **Archives et livrables préparés :** garder les sources S01–S12 à leur emplacement et ne créer aucun dossier vide. `Docs/Implementations/` contient les unités non vides préparées selon IDs IMP de Phase 3; les groupes récents E00/I01–I07 sont liés par AC sans alias. Aucun sprint/sous-phase n’est lancé; une autorisation distincte reste obligatoire.

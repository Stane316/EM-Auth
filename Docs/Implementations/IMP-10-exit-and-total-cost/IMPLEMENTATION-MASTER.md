# IMPLEMENTATION-MASTER — IMP-10: Valide la sortie du service et la décision économique

Document v1.0 — préparé 2026-11-03. **Statut: planifié, non exécuté; readiness à requalifier.** Cette fiche est une synthèse de lecture contrôlée, pas la source d’édition des AC.

## 1. Identité

- ID d’implémentation Phase 3: **IMP-10** — Valide la sortie du service et la décision économique.
- Liens AC vers IDs actuels: I07: AC-US027-01, AC-US027-02, AC-US028-01, AC-US028-02. Ce sont des relations dérivées par AC, jamais des alias.
- Version documentaire: 1.0; date de préparation: 2026-11-03; propriétaire: **non identifié dans les sources**; décisionnaire et autorité d’exécution: non identifiés ici; statut `PLANIFIÉ / NON LANCÉ`.
- Référence canonique: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`.

## 2. Objectif et résultat

Savoir quitter sous mandat sans perdre contrôle identités/droits et choisir une option par coût total comparable, avec hypothèses/sources et inconnues explicites.

Résultat observable prévu: Export fictif contrôlé/checksum et mapping; lister facteurs à ré-enrôler; tableau d’options fonctions/volume/horizon/service équivalents; coût incomplet marqué INCONNU. Ceci décrit un objectif de planification, pas une capacité effectivement livrée.

## 3. Périmètre

- **Inclus selon plan:** Une migration/export peut être incomplet; un TCO partiel peut faire passer une dépense ou une solution pour approuvée.
- **Exclusions / limites:** Exfiltration non autorisée; facteurs non portables masqués; formats/identités non mappés; coûts manquants présentés zéro; comparaison d’options non équivalente. Aucune cible, route, environnement, donnée réelle ni autorisation spécifique n’est implicitement désignée.
- **État:** dépendances et limites à confirmer; exécution sur cible réelle `BLOCKED` tant que périmètre et mandat ne sont pas approuvés.

## 4. Problèmes résolus

Une migration/export peut être incomplet; un TCO partiel peut faire passer une dépense ou une solution pour approuvée.

## 5. Capacités

- **CF-22** — Sortir du service par export autorisé et réconciliation; groupe actuel rencontré:
- **CF-23** — Comparer le coût total sur une base équivalente; groupe actuel rencontré:

Les IDs `CF-*` de Phase 3 / Phase 2 et les groupes récents sont maintenus séparés; la relation exacte reste l’intersection AC publiée à la section 1.

## 6. Acteurs

Acteurs concernés selon la définition produit: Réversibilité, choix fournisseur et économie. Owners, opérateurs, approbateurs et décideurs sont ceux à désigner par les sources de préparation et ne sont pas considérés confirmés à partir d’un simple rôle générique. Dépendances/acteurs à qualifier: IMP-01 flux/données, IMP-03 identité/rôles, IMP-08 support, IMP-09 service/capacité; fournisseurs, formats, mandat, destination, horizon et offres datées..

## 7. Epics, stories et AC

- Epics: EPIC-08.
- Stories: **US-027 — Exporter et quitter sous mandat**, **US-028 — Comparer le coût total de possession**.
- Nombre d’AC selon catalogue: 4.
- AC exacts (primaire pour cette implémentation selon le catalogue Phase 3):
- **AC-US027-01** (US-027, primaire) — Étant donné un mandat de sortie et un format approuvé, lorsque l'export est exécuté, alors seules les données autorisées sont exportées et le résultat est contrôlé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US027-02** (US-027, primaire) — Étant donné des identifiants, rôles ou facteurs non mappés, lorsque la sortie est évaluée, alors elle n'est pas déclarée réussie avant réconciliation et ré-enrôlement requis. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US028-01** (US-028, primaire) — Étant donné des options de solution, lorsque l'étude est validée, alors mêmes fonctions, horizon, volumes et niveaux de service sont comparés et les hypothèses sont visibles. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US028-02** (US-028, primaire) — Étant donné un tarif ou poste de coût manquant, lorsque le total est présenté, alors le coût reste incomplet/inconnu et n'est pas présenté comme budget approuvé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Source d’édition et contrôle: `Docs/Product-Management/PRODUCT_BACKLOG.md`; crosswalk actuel: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. Toute divergence doit être signalée, jamais corrigée à partir de cette copie.

## 8. Dépendances et prérequis

IMP-01 flux/données, IMP-03 identité/rôles, IMP-08 support, IMP-09 service/capacité; fournisseurs, formats, mandat, destination, horizon et offres datées.

État initial des portes: `INCONNU / BLOCKED` jusqu’à confirmation sourcée des owners, cible, données, rôles, outils et autorisations applicables. `Docs/Product-Management/IMPLEMENTATION-PLAN/DEPENDENCY-AND-READINESS-MATRIX.csv` est la matrice à requalifier avant action.

## 9. État initial

Au démarrage, relever branche, HEAD/commit, statut Git et changements préexistants, versions, fichiers, manifestes, scripts, tests, configuration, cible et données synthétiques. Aucune de ces informations n’est présumée actuelle par ce document; aucune cible réelle n’est identifiée ici. Le commit de génération documentaire n’est pas une baseline produit.

## 10. État historique

Documentation TCO existe mais aucun devis, budget ou prix confirmé; aucun export/migration produit ni exercice de sortie observé.

Références d’archives exactes vérifiées (historique uniquement, sans statut de preuve/acceptation actuelle):
- `Blueprint/Sprints/Sprint-12/` *(présent au commit de préparation)*
- `Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md` *(présent au commit de préparation)*

Les dates et niveaux doivent être rétablis depuis chaque pièce avant réemploi; ils ne sont pas déduits ici. Une pièce présente ou un résultat rapporté ne vaut pas résultat rejoué, preuve actuelle ni acceptation. `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`.

## 11. Architecture concernée

Réutiliser `TCO_MODEL.md` et docs reversibility comme base; ni modèle ni feuilles ne démontrent devis réel/export produit.

Ces éléments sont des pistes à inspecter; code observé, dépendances supposées et cible non identifiée doivent rester distincts. Aucun composant nouveau n’est déclaré cible sans inspection.

## 12. Organisation des sprints

Ordre Phase 5 proposé, sans calendrier ni autorisation automatique:
- **R14 — Réversibilité, export sous mandat et comparaison économique**: source sous ce dossier. Objectif: Préparer une sortie contrôlée et une comparaison TCO de périmètres équivalents avant tout engagement fournisseur. AC liés: AC-US027-01, AC-US027-02, AC-US028-01, AC-US028-02

L’implémentation est transversale aux capacités actuelles: I07: AC-US027-01, AC-US027-02, AC-US028-01, AC-US028-02. Les sprints composites R12/R13 sont publiés une seule fois et liés depuis chaque master concerné.

## 13. Stratégie de tests

Référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; matrice: `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`. Appliquer test-first aux comportements nouveaux/modifiés; couvrir positifs, refus, non-mutation, sécurité/session/persistance/navigation et UX uniquement selon la cible identifiable. Les doubles/laboratoires n’établissent pas l’intégration ou la preuve de cible réelle. Requalifier et adapter la stratégie aux versions et à l’architecture observées; documenter toute meilleure méthode et conserver ou augmenter le niveau de preuve.

## 14. Démonstrations

- Nominal: Export fictif contrôlé/checksum et mapping; lister facteurs à ré-enrôler; tableau d’options fonctions/volume/horizon/service équivalents; coût incomplet marqué INCONNU.
- Refus / limite: démontrer les refus, exclusions et inconnues de chaque AC séparément, avec cible et acteurs autorisés identifiés.
- Ne permet pas de conclure à la couverture d’une route inconnue, une conformité globale, une intégration réelle non exercée ni l’acceptation sans décision compétente.

## 15. Risques

Exfiltration non autorisée; facteurs non portables masqués; formats/identités non mappés; coûts manquants présentés zéro; comparaison d’options non équivalente.

Propriétaires, déclencheurs et niveau de risque nécessitent une requalification sourcée; ne pas inventer de décision ni de seuil. Registre de référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`.

## 16. Conditions de clôture

Mandat et format approuvés; allow-list et intégrité; mapping/ré-enrôlement réconciliés avant déclaration de sortie; sources de coûts datées; revue du décideur; aucun engagement financier implicite.

Clôture documentaire distincte de l’acceptation: chaque AC a preuve au niveau requis, écarts/blocages résolus ou explicitement acceptés par l’autorité, décision d’acceptation tracée et état final revu. Pas d’acceptation par présence de ce master. Pour clôturer, prouver les capacités/stories prévues; état distinct de chaque AC; parcours concernés; tests techniques et UX applicables; scénarios de démonstration; résolution des anomalies bloquantes; risques résiduels explicités; guides et documentation à jour. L’acceptation reste une décision indépendante appuyée par la preuve.

## 17. État d’avancement

- **Statut d’implémentation actuel : Non commencée.** Valeurs admises : `Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`.
- **Statut d’acceptation actuel : Non vérifiée.** Valeurs admises : `Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`.
- Ces statuts se consignent séparément par US/AC et pour l’unité agrégée, avec date, source, responsable/décision et preuve lorsqu’ils changent. Les registres canoniques demeurent à `Current_Verification_Verdict = NON EXÉCUTÉ` et `Acceptance_Status = NON ACCEPTÉE`; ces valeurs sources sont conservées. « Non vérifiée » décrit la catégorie de suivi proposée, pas une modification du registre. Aucune promotion d’état ne découle de ce master. Test ou code présent ≠ AC accepté.
- Date de cette préparation : 2026-11-03; aucune exécution ni acceptation nouvelle.

## 18. Références et maintenance

- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/FUNCTIONAL-CAPABILITY-MAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/USER-JOURNEY-MAP.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/COVERAGE-AND-DECISIONS.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-027.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-028.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-12/` *(présent au commit de préparation)*
- `Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

Mise à jour: comparer IDs, texte AC, statut et sprints aux sources actuelles; noter date/version, auteur/relecteur et delta. Source actuelle prévaut; les répertoires Blueprint ne servent que d’archives historiques.

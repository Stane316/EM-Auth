# IMPLEMENTATION-MASTER — IMP-02: Établit la chaîne de livraison et le cycle de vie des dépendances

Document v1.0 — préparé 2026-11-03. **Statut: planifié, non exécuté; readiness à requalifier.** Cette fiche est une synthèse de lecture contrôlée, pas la source d’édition des AC.

## 1. Identité

- ID d’implémentation Phase 3: **IMP-02** — Établit la chaîne de livraison et le cycle de vie des dépendances.
- Liens AC vers IDs actuels: E00: AC-US029-01, AC-US029-02. Ce sont des relations dérivées par AC, jamais des alias.
- Version documentaire: 1.0; date de préparation: 2026-11-03; propriétaire: **non identifié dans les sources**; décisionnaire et autorité d’exécution: non identifiés ici; statut `PLANIFIÉ / NON LANCÉ`.
- Référence canonique: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`.

## 2. Objectif et résultat

Rendre chaque candidat identifiable par build et fournir le contrôle/rejeu/versionnement des versions, licences, avis et corrections, avec arbitrage explicite des exceptions.

Résultat observable prévu: Pipeline ou procédure attachant inventaire, licences/advisories et tests à un build; démonstration d’une mise à jour avec re-scan/re-tests, plus état bloquant/exception autorisée. Ceci décrit un objectif de planification, pas une capacité effectivement livrée.

## 3. Périmètre

- **Inclus selon plan:** Un scan ponctuel ou un lockfile isolé ne permet pas de savoir si le build livré est supporté, licencé et revérifié après mise à jour.
- **Exclusions / limites:** Faux sentiment de sécurité par scan isolé; avis stale/non-transitif; politiques de blocage inventées; dépendances ou rapport non rattachés au build; scope CI/facturation. Aucune cible, route, environnement, donnée réelle ni autorisation spécifique n’est implicitement désignée.
- **État:** dépendances et limites à confirmer; exécution sur cible réelle `BLOCKED` tant que périmètre et mandat ne sont pas approuvés.

## 4. Problèmes résolus

Un scan ponctuel ou un lockfile isolé ne permet pas de savoir si le build livré est supporté, licencé et revérifié après mise à jour.

## 5. Capacités

- **CF-24** — Maintenir les composants livrés et leur chaîne logicielle; groupe actuel rencontré:

Les IDs `CF-*` de Phase 3 / Phase 2 et les groupes récents sont maintenus séparés; la relation exacte reste l’intersection AC publiée à la section 1.

## 6. Acteurs

Acteurs concernés selon la définition produit: Ingénierie de livraison / sécurité de la chaîne logicielle. Owners, opérateurs, approbateurs et décideurs sont ceux à désigner par les sources de préparation et ne sont pas considérés confirmés à partir d’un simple rôle générique. Dépendances/acteurs à qualifier: Dépôt/build/lockfiles; source d’advisories et licences; triggers CI; owner patch; définition/approbateur de blocage/exceptions; politique de fraîcheur..

## 7. Epics, stories et AC

- Epics: EPIC-06.
- Stories: **US-029 — Maintenir les dépendances et la chaîne logicielle**.
- Nombre d’AC selon catalogue: 2.
- AC exacts (primaire pour cette implémentation selon le catalogue Phase 3):
- **AC-US029-01** (US-029, primaire) — Étant donné un candidat livré, lorsque les dépendances sont contrôlées, alors versions, licence et advisories sont associés au build et les éléments bloquants ont un correctif ou une exception autorisée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US029-02** (US-029, primaire) — Étant donné une mise à jour de dépendance, lorsque le changement est intégré, alors les tests concernés et l'inventaire sont rejoués et versionnés. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Source d’édition et contrôle: `Docs/Product-Management/PRODUCT_BACKLOG.md`; crosswalk actuel: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. Toute divergence doit être signalée, jamais corrigée à partir de cette copie.

## 8. Dépendances et prérequis

Dépôt/build/lockfiles; source d’advisories et licences; triggers CI; owner patch; définition/approbateur de blocage/exceptions; politique de fraîcheur.

État initial des portes: `INCONNU / BLOCKED` jusqu’à confirmation sourcée des owners, cible, données, rôles, outils et autorisations applicables. `Docs/Product-Management/IMPLEMENTATION-PLAN/DEPENDENCY-AND-READINESS-MATRIX.csv` est la matrice à requalifier avant action.

## 9. État initial

Au démarrage, relever branche, HEAD/commit, statut Git et changements préexistants, versions, fichiers, manifestes, scripts, tests, configuration, cible et données synthétiques. Aucune de ces informations n’est présumée actuelle par ce document; aucune cible réelle n’est identifiée ici. Le commit de génération documentaire n’est pas une baseline produit.

## 10. État historique

S03 a produit banc/configurations/lockfiles et une contribution partielle; les manifestes/workflow actuels sont réutilisables après baseline, mais pas preuve de veille continue ou de CI active.

Références d’archives exactes vérifiées (historique uniquement, sans statut de preuve/acceptation actuelle):
- `Blueprint/Sprints/Sprint-03/Livrables/` *(présent au commit de préparation)*

Les dates et niveaux doivent être rétablis depuis chaque pièce avant réemploi; ils ne sont pas déduits ici. Une pièce présente ou un résultat rapporté ne vaut pas résultat rejoué, preuve actuelle ni acceptation. `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`.

## 11. Architecture concernée

Réutiliser `.github/workflows/ci.yml`, `package-lock.json`, `bench/compose.yaml`, tests et document secure engineering après inspection/rejeu; aucun scan/test n’est exécuté dans cette phase.

Ces éléments sont des pistes à inspecter; code observé, dépendances supposées et cible non identifiée doivent rester distincts. Aucun composant nouveau n’est déclaré cible sans inspection.

## 12. Organisation des sprints

Ordre Phase 5 proposé, sans calendrier ni autorisation automatique:
- **R02 — Baseline de la chaîne logicielle et contrôles de livraison**: source sous ce dossier. Objectif: Qualifier la chaîne réellement présente et établir des contrôles reproductibles de build/dépendances sans reconstruire les artefacts déjà existants. AC liés: AC-US029-01, AC-US029-02

L’implémentation est transversale aux capacités actuelles: E00: AC-US029-01, AC-US029-02. Les sprints composites R12/R13 sont publiés une seule fois et liés depuis chaque master concerné.

## 13. Stratégie de tests

Référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; matrice: `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`. Appliquer test-first aux comportements nouveaux/modifiés; couvrir positifs, refus, non-mutation, sécurité/session/persistance/navigation et UX uniquement selon la cible identifiable. Les doubles/laboratoires n’établissent pas l’intégration ou la preuve de cible réelle. Requalifier et adapter la stratégie aux versions et à l’architecture observées; documenter toute meilleure méthode et conserver ou augmenter le niveau de preuve.

## 14. Démonstrations

- Nominal: Pipeline ou procédure attachant inventaire, licences/advisories et tests à un build; démonstration d’une mise à jour avec re-scan/re-tests, plus état bloquant/exception autorisée.
- Refus / limite: démontrer les refus, exclusions et inconnues de chaque AC séparément, avec cible et acteurs autorisés identifiés.
- Ne permet pas de conclure à la couverture d’une route inconnue, une conformité globale, une intégration réelle non exercée ni l’acceptation sans décision compétente.

## 15. Risques

Faux sentiment de sécurité par scan isolé; avis stale/non-transitif; politiques de blocage inventées; dépendances ou rapport non rattachés au build; scope CI/facturation.

Propriétaires, déclencheurs et niveau de risque nécessitent une requalification sourcée; ne pas inventer de décision ni de seuil. Registre de référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`.

## 16. Conditions de clôture

Build/commit traçable; baseline et update rejouent tests/inventaire; avis bloquant corrigé ou exception explicite par autorité; rapports versionnés; cadence/owner définis. Sans politique approuvée, rendre inconnue visible, ne pas inventer un gate.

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
- `Docs/Product-Management/Verification-Guides/US-029.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-03/Livrables/` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

Mise à jour: comparer IDs, texte AC, statut et sprints aux sources actuelles; noter date/version, auteur/relecteur et delta. Source actuelle prévaut; les répertoires Blueprint ne servent que d’archives historiques.

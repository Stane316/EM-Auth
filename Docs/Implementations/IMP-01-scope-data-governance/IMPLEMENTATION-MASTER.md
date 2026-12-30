# IMPLEMENTATION-MASTER — IMP-01: Qualifie le périmètre et gouverne les données

Document v1.0 — préparé 2026-11-03. **Statut: planifié, non exécuté; readiness à requalifier.** Cette fiche est une synthèse de lecture contrôlée, pas la source d’édition des AC.

## 1. Identité

- ID d’implémentation Phase 3: **IMP-01** — Qualifie le périmètre et gouverne les données.
- Liens AC vers IDs actuels: E00: AC-US001-01, AC-US001-02, AC-US023-01, AC-US023-02; I05: AC-US024-01, AC-US024-02. Ce sont des relations dérivées par AC, jamais des alias.
- Version documentaire: 1.0; date de préparation: 2026-11-03; owner et décideur projet produit/métier/technique: **porteur (unique), selon sa directive du 2026-11-03**; directeur: arbitrage monétaire/budgétaire pour dépense de service et revue-cadrage finale seulement; statut `PLANIFIÉ / NON LANCÉ` pour l’implémentation globale (les préparations R01/R07 et le tabletop R07-B sont des livrables séparés).
- Référence canonique: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`.

## 2. Objectif et résultat

Décider quelles applications, routes et données peuvent entrer dans le périmètre et à quelles conditions, puis acheminer/minimiser les demandes de façon compétente.

Résultat observable prévu: Dossier de périmètre avec chemin couvert/exclu; flux/champs finalité, destination/rétention documentés; scénario fictif de demande minimisée dirigée au bon responsable et refus si inconnue. Ceci décrit un objectif de planification, pas une capacité effectivement livrée.

## 3. Périmètre

- **Inclus selon plan:** Sans surface et flux qualifiés, l’organisation risque de protéger une route inconnue ou de traiter des données réelles sans finalité/destination validée.
- **Exclusions / limites:** Risque de confondre documentation et protection effective; chemins inconnus; avis conformité implicite; données d’une demande divulguées; surface publique inventée. Aucune cible, route, environnement, donnée réelle ni autorisation spécifique n’est implicitement désignée.
- **État:** dépendances et limites à confirmer; exécution sur cible réelle `BLOCKED` tant que périmètre et mandat ne sont pas approuvés.

## 4. Problèmes résolus

Sans surface et flux qualifiés, l’organisation risque de protéger une route inconnue ou de traiter des données réelles sans finalité/destination validée.

## 5. Capacités

- **CF-01** — Qualifier le périmètre d’une application; groupe actuel rencontré:
- **CF-18** — Qualifier finalités, flux et destinations des données; groupe actuel rencontré:
- **CF-19** — Minimiser les données et acheminer les demandes au bon responsable; groupe actuel rencontré:

Les IDs `CF-*` de Phase 3 / Phase 2 et les groupes récents sont maintenus séparés; la relation exacte reste l’intersection AC publiée à la section 1.

## 6. Acteurs

Acteurs du projet EM AUTH: le porteur est l’unique owner et décideur produit/métier/technique; aucun autre intervenant opérationnel n’est désigné. Le directeur intervient uniquement pour les décisions monétaires/budgétaires liées à un service payant et la revue-cadrage finale/avancée. Ces rôles ne désignent pas les owners ou autorités d’une future organisation cliente. Inconnues externes: cible/RP réelle, ses responsables et destinataires, lieux/rétention, obligations applicables et canaux réels. Pour le scénario R07 synthétique, le porteur est le destinataire logique owner; aucun canal réel n’est activé.

## 7. Epics, stories et AC

- Epics: EPIC-01, EPIC-07.
- Stories: **US-001 — Qualifier une application et son périmètre**, **US-023 — Qualifier les finalités et transferts avant les données réelles**, **US-024 — Traiter les demandes et minimiser les données**.
- Nombre d’AC selon catalogue: 6.
- AC exacts (primaire pour cette implémentation selon le catalogue Phase 3):
- **AC-US001-01** (US-001, primaire) — Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US001-02** (US-001, primaire) — Étant donné un chemin d'accès direct non maîtrisé, lorsque la qualification est revue, alors ce chemin est déclaré hors couverture et l'application n'est pas présentée comme entièrement protégée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US023-01** (US-023, primaire) — Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US023-02** (US-023, primaire) — Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US024-01** (US-024, primaire) — Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US024-02** (US-024, primaire) — Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Source d’édition et contrôle: `Docs/Product-Management/PRODUCT_BACKLOG.md`; crosswalk actuel: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. Toute divergence doit être signalée, jamais corrigée à partir de cette copie.

## 8. Dépendances et prérequis

Voie A synthétique: owner/décideur produit connu (porteur), mini-allowlist R07 de démo décidée (`subject` + `email`, rôles/secrets exclus), destinataire logique du tabletop connu (porteur); UI de demande R07 absente. Voie B réelle: cible/RP et son owner, environnement, autorisation d’accès, flux/champs, destinataires, lieux, rétention et responsabilités externes restent à identifier/qualifier.

État des portes: travaux synthétiques/documentaires autorisés par la directive; aucun accès, traitement, dépense ou déploiement réel n’en découle. AC canoniques restent indépendants. Requalifier `Docs/Product-Management/IMPLEMENTATION-PLAN/DEPENDENCY-AND-READINESS-MATRIX.csv` avant une action sur une cible ou un traitement réel.

## 9. État initial

Au démarrage, relever branche, HEAD/commit, statut Git et changements préexistants, versions, fichiers, manifestes, scripts, tests, configuration, cible et données synthétiques. Aucune de ces informations n’est présumée actuelle par ce document; aucune cible réelle n’est identifiée ici. Le commit de génération documentaire n’est pas une baseline produit.

## 10. État historique

S01–S02: cadrage documentaire de périmètre; S02/recherche et registre de traitement; aucun workflow de demande produit constaté. Réutiliser registres et décisions, jamais comme qualification cible actuelle.

Références d’archives exactes vérifiées (historique uniquement, sans statut de preuve/acceptation actuelle):
- `Blueprint/Sprints/Sprint-01/Livrables-SS-01/` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-02/Livrables-SS-02/` *(présent au commit de préparation)*
- `Blueprint/Documentation/01-DISCOVERY/PROCESSING_REGISTER.md` *(présent au commit de préparation)*

Les dates et niveaux doivent être rétablis depuis chaque pièce avant réemploi; ils ne sont pas déduits ici. Une pièce présente ou un résultat rapporté ne vaut pas résultat rejoué, preuve actuelle ni acceptation. `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`.

## 11. Architecture concernée

Pas d’interface produit cible identifiée; documents `PROCESSING_REGISTER.md` et backlog peuvent être réutilisés comme base à revalider. Aucune conformité juridique ne se déduit du code.

Ces éléments sont des pistes à inspecter; code observé, dépendances supposées et cible non identifiée doivent rester distincts. Aucun composant nouveau n’est déclaré cible sans inspection.

## 12. Organisation des sprints

Ordre Phase 5 proposé, sans calendrier ni autorisation automatique:
- **R01 — Qualification de la cible, des chemins et des données**: source sous ce dossier. Objectif: Établir une cible explicitement bornée, ses propriétaires et ses flux/finalités avant toute affirmation de couverture ou traitement réel. AC liés: AC-US001-01, AC-US001-02, AC-US023-01, AC-US023-02
- **R07 — Demande de données et minimisation**: source sous ce dossier. Objectif: Permettre une demande de données bornée, identifiée et acheminée au rôle autorisé sans divulguer les données au mauvais acteur. AC liés: AC-US024-01, AC-US024-02

L’implémentation est transversale aux capacités actuelles: E00: AC-US001-01, AC-US001-02, AC-US023-01, AC-US023-02; I05: AC-US024-01, AC-US024-02. Les sprints composites R12/R13 sont publiés une seule fois et liés depuis chaque master concerné.

## 13. Stratégie de tests

Référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; matrice: `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`. Appliquer test-first aux comportements nouveaux/modifiés; couvrir positifs, refus, non-mutation, sécurité/session/persistance/navigation et UX uniquement selon la cible identifiable. Les doubles/laboratoires n’établissent pas l’intégration ou la preuve de cible réelle. Requalifier et adapter la stratégie aux versions et à l’architecture observées; documenter toute meilleure méthode et conserver ou augmenter le niveau de preuve.

## 14. Démonstrations

- Nominal: Dossier de périmètre avec chemin couvert/exclu; flux/champs finalité, destination/rétention documentés; scénario fictif de demande minimisée dirigée au bon responsable et refus si inconnue.
- Refus / limite: démontrer les refus, exclusions et inconnues de chaque AC séparément, avec cible et acteurs autorisés identifiés.
- Ne permet pas de conclure à la couverture d’une route inconnue, une conformité globale, une intégration réelle non exercée ni l’acceptation sans décision compétente.

## 15. Risques

Risque de confondre documentation et protection effective; chemins inconnus; avis conformité implicite; données d’une demande divulguées; surface publique inventée.

Propriétaires, déclencheurs et niveau de risque nécessitent une requalification sourcée; ne pas inventer de décision ni de seuil. Registre de référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`.

## 16. Conditions de clôture

Chaque route/owner et flux a source/date/revue; tout inconnu explicitement exclu ou BLOCKED; champs inutiles exclus après revue compétente; demande hors rôle/identité non vérifiée acheminée sans exposition; les deux AC de chaque US ont preuve distincte et acceptation autorisée.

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
- `Docs/Product-Management/Verification-Guides/US-001.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-023.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-024.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-01/Livrables-SS-01/` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-02/Livrables-SS-02/` *(présent au commit de préparation)*
- `Blueprint/Documentation/01-DISCOVERY/PROCESSING_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

Mise à jour: comparer IDs, texte AC, statut et sprints aux sources actuelles; noter date/version, auteur/relecteur et delta. Source actuelle prévaut; les répertoires Blueprint ne servent que d’archives historiques.

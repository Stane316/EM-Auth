# IMPLEMENTATION-MASTER — IMP-05: Protège les actions privilégiées et les parcours de récupération

Document v1.0 — préparé 2026-11-03. **Statut: planifié, non exécuté; readiness à requalifier.** Cette fiche est une synthèse de lecture contrôlée, pas la source d’édition des AC.

## 1. Identité

- ID d’implémentation Phase 3: **IMP-05** — Protège les actions privilégiées et les parcours de récupération.
- Liens AC vers IDs actuels: I03: AC-US005-01, AC-US005-02, AC-US005-03, AC-US009-01, AC-US009-02, AC-US010-01, AC-US010-02, AC-US010-03, AC-US011-01, AC-US011-02, AC-US012-01, AC-US012-02. Ce sont des relations dérivées par AC, jamais des alias.
- Version documentaire: 1.0; date de préparation: 2026-11-03; propriétaire: **non identifié dans les sources**; décisionnaire et autorité d’exécution: non identifiés ici; statut `PLANIFIÉ / NON LANCÉ`.
- Référence canonique: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`.

## 2. Objectif et résultat

Exiger facteur fort et preuve fraîche pour actions sensibles, récupérer un compte sans contourner les contrôles, retirer un facteur perdu et décider explicitement du besoin d’urgence.

Résultat observable prévu: Démontrer action sensible permise avec preuve décidée et refusée sans/avec preuve faible/ancienne; récupération avec approbateur distinct; facteur perdu retiré et résultat canal; rendre US-012 actif ou N/A motivé. Ceci décrit un objectif de planification, pas une capacité effectivement livrée.

## 3. Périmètre

- **Inclus selon plan:** Les actions à risque et chemins de secours deviennent l’attaque la plus faible s’ils reposent sur preuve ancienne, auto-approbation ou fallback moins fort.
- **Exclusions / limites:** Baisse silencieuse MFA; confusion modèles/acteurs distincts; notification simulée déclarée reçue; facteur retiré mais sessions non révoquées; accès urgence devient backdoor; seuil inventé. Aucune cible, route, environnement, donnée réelle ni autorisation spécifique n’est implicitement désignée.
- **État:** dépendances et limites à confirmer; exécution sur cible réelle `BLOCKED` tant que périmètre et mandat ne sont pas approuvés.

## 4. Problèmes résolus

Les actions à risque et chemins de secours deviennent l’attaque la plus faible s’ils reposent sur preuve ancienne, auto-approbation ou fallback moins fort.

## 5. Capacités

- **CF-08** — Autoriser une action sensible avec preuve forte et fraîche; groupe actuel rencontré:
- **CF-09** — Récupérer un compte et retirer un facteur perdu; groupe actuel rencontré:
- **CF-10** — Accéder à un chemin d’urgence séparé si le risque le justifie; groupe actuel rencontré:

Les IDs `CF-*` de Phase 3 / Phase 2 et les groupes récents sont maintenus séparés; la relation exacte reste l’intersection AC publiée à la section 1.

## 6. Acteurs

Acteurs concernés selon la définition produit: Authentification renforcée / reprise d’accès. Owners, opérateurs, approbateurs et décideurs sont ceux à désigner par les sources de préparation et ne sont pas considérés confirmés à partir d’un simple rôle générique. Dépendances/acteurs à qualifier: IMP-03 et IMP-04; profils, actions, niveaux UV/facteur/fraîcheur; appareils et RP ID/origin; preuve indépendante, personnes/roles distincts; IdP, canal notification; analyse de risque et décision d’applicabilité US-012..

## 7. Epics, stories et AC

- Epics: EPIC-02, EPIC-04.
- Stories: **US-005 — Protéger privilèges et actions sensibles par MFA résistante au phishing**, **US-009 — Exiger une preuve fraîche pour une action sensible**, **US-010 — Récupérer un compte avec preuve indépendante et double contrôle**, **US-011 — Retirer un facteur perdu et notifier l'utilisateur**, **US-012 — Utiliser un accès d'urgence séparé et contrôlé**.
- Nombre d’AC selon catalogue: 12.
- AC exacts (primaire pour cette implémentation selon le catalogue Phase 3):
- **AC-US005-01** (US-005, primaire) — Étant donné une action classée sensible, lorsque la preuve forte requise est absente, invalide ou trop ancienne, alors l'action est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US005-02** (US-005, primaire) — Étant donné une cérémonie WebAuthn requise, lorsque la preuve est valide et satisfait l'exigence de vérification utilisateur définie, alors la décision est liée à l'action et à la session attendues. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US005-03** (US-005, primaire) — Étant donné une indisponibilité du facteur, lorsque l'utilisateur demande une alternative, alors aucune désactivation globale de MFA ni substitution silencieuse par OTP n'est faite. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US009-01** (US-009, primaire) — Étant donné une preuve fraîche conforme à la politique et liée à l'action demandée, lorsque l'action est évaluée, alors elle peut être autorisée sous réserve des autres droits. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US009-02** (US-009, primaire) — Étant donné une preuve absente, ancienne ou remplacée seulement par un refresh silencieux, lorsque l'action est demandée, alors elle est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US010-01** (US-010, primaire) — Étant donné une preuve indépendante insuffisante ou absente, lorsque la récupération est demandée, alors le dossier reste suspendu/refusé et aucun facteur n'est remplacé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US010-02** (US-010, primaire) — Étant donné que l'initiateur et approbateur sont le même compte (même ou autre session), lorsque la reprise est approuvée, alors elle est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US010-03** (US-010, primaire) — Étant donné preuve suffisante et approbateur distinct mandaté, lorsque les étapes sont achevées, alors la reprise autorisée est tracée sans exposer le facteur. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US011-01** (US-011, primaire) — Étant donné un facteur perdu confirmé, lorsque le retrait est autorisé, alors ce facteur n'est plus accepté par le mécanisme d'authentification. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US011-02** (US-011, primaire) — Étant donné une notification impossible, lorsque le changement est enregistré, alors l'échec est tracé et escaladé; le système ne prétend pas que la notification a abouti. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US012-01** (US-012, primaire) — Étant donné l'indisponibilité de la dépendance concernée, lorsque l'accès d'urgence est invoqué par un rôle autorisé, alors il utilise une preuve distincte et produit une trace vérifiable. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US012-02** (US-012, primaire) — Étant donné un rôle, une preuve ou une approbation insuffisante, lorsque l'accès d'urgence est tenté, alors il est refusé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Source d’édition et contrôle: `Docs/Product-Management/PRODUCT_BACKLOG.md`; crosswalk actuel: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. Toute divergence doit être signalée, jamais corrigée à partir de cette copie.

## 8. Dépendances et prérequis

IMP-03 et IMP-04; profils, actions, niveaux UV/facteur/fraîcheur; appareils et RP ID/origin; preuve indépendante, personnes/roles distincts; IdP, canal notification; analyse de risque et décision d’applicabilité US-012.

État initial des portes: `INCONNU / BLOCKED` jusqu’à confirmation sourcée des owners, cible, données, rôles, outils et autorisations applicables. `Docs/Product-Management/IMPLEMENTATION-PLAN/DEPENDENCY-AND-READINESS-MATRIX.csv` est la matrice à requalifier avant action.

## 9. État initial

Au démarrage, relever branche, HEAD/commit, statut Git et changements préexistants, versions, fichiers, manifestes, scripts, tests, configuration, cible et données synthétiques. Aucune de ces informations n’est présumée actuelle par ce document; aucune cible réelle n’est identifiée ici. Le commit de génération documentaire n’est pas une baseline produit.

## 10. État historique

S05 contient logique MFA/WebAuthn et tests/démo partiels; récupération/double contrôle/notification à rôles simulés; facteur/support matériel et indépendance humaine non établis. Aucun mécanisme US-012 opérationnel.

Références d’archives exactes vérifiées (historique uniquement, sans statut de preuve/acceptation actuelle):
- `Blueprint/Sprints/Sprint-05/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md` *(présent au commit de préparation)*

Les dates et niveaux doivent être rétablis depuis chaque pièce avant réemploi; ils ne sont pas déduits ici. Une pièce présente ou un résultat rapporté ne vaut pas résultat rejoué, preuve actuelle ni acceptation. `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`.

## 11. Architecture concernée

Réutiliser modules `app/lib/mfa` et tests/lab S05 comme logique seulement; séparer sélection de rôle simulée et véritable auth humaine; pas fallback ni canal réel implicites.

Ces éléments sont des pistes à inspecter; code observé, dépendances supposées et cible non identifiée doivent rester distincts. Aucun composant nouveau n’est déclaré cible sans inspection.

## 12. Organisation des sprints

Ordre Phase 5 proposé, sans calendrier ni autorisation automatique:
- **R06 — Facteur fort et fraîcheur des actions sensibles**: source sous ce dossier. Objectif: Protéger une action classée sensible par preuve conforme, liée à l'action/session et suffisamment fraîche selon une décision approuvée. AC liés: AC-US005-01, AC-US005-02, AC-US005-03, AC-US009-01, AC-US009-02
- **R08 — Récupération et facteur perdu sans contournement MFA**: source sous ce dossier. Objectif: Restaurer l'accès après perte selon une preuve indépendante et un processus autorisé, retirer l'ancien facteur et notifier via un canal vérifié. AC liés: AC-US010-01, AC-US010-02, AC-US010-03, AC-US011-01, AC-US011-02
- **R12 — Administration, audit protégé et décision d'accès d'urgence**: sprint transversal en source unique sous `Docs/Implementations/IMP-03-identity-operations-audit/R12-administration-audit-protege-et-decision-d-acces-d-urgence/SPRINT-MASTER.md` (hébergé par IMP-03; le partage ne fusionne pas les implémentations). Objectif: Définir l'applicabilité de l'accès d'urgence, verrouiller les rôles administratifs et protéger l'audit complet sans confondre la trace minimale R03. AC liés: AC-US012-01, AC-US012-02

L’implémentation est transversale aux capacités actuelles: I03: AC-US005-01, AC-US005-02, AC-US005-03, AC-US009-01, AC-US009-02, AC-US010-01, AC-US010-02, AC-US010-03, AC-US011-01, AC-US011-02, AC-US012-01, AC-US012-02. Les sprints composites R12/R13 sont publiés une seule fois et liés depuis chaque master concerné.

## 13. Stratégie de tests

Référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; matrice: `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`. Appliquer test-first aux comportements nouveaux/modifiés; couvrir positifs, refus, non-mutation, sécurité/session/persistance/navigation et UX uniquement selon la cible identifiable. Les doubles/laboratoires n’établissent pas l’intégration ou la preuve de cible réelle. Requalifier et adapter la stratégie aux versions et à l’architecture observées; documenter toute meilleure méthode et conserver ou augmenter le niveau de preuve.

## 14. Démonstrations

- Nominal: Démontrer action sensible permise avec preuve décidée et refusée sans/avec preuve faible/ancienne; récupération avec approbateur distinct; facteur perdu retiré et résultat canal; rendre US-012 actif ou N/A motivé.
- Refus / limite: démontrer les refus, exclusions et inconnues de chaque AC séparément, avec cible et acteurs autorisés identifiés.
- Ne permet pas de conclure à la couverture d’une route inconnue, une conformité globale, une intégration réelle non exercée ni l’acceptation sans décision compétente.

## 15. Risques

Baisse silencieuse MFA; confusion modèles/acteurs distincts; notification simulée déclarée reçue; facteur retiré mais sessions non révoquées; accès urgence devient backdoor; seuil inventé.

Propriétaires, déclencheurs et niveau de risque nécessitent une requalification sourcée; ne pas inventer de décision ni de seuil. Registre de référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`.

## 16. Conditions de clôture

Profils et seuils approuvés; AC positifs/négatifs liés à action/session; cérémonie navigateur/WebAuthn au niveau requis; récupération testée avec acteurs réellement distincts là où demandé; facteur invalidé; notification vérifiée selon AC; décision d’urgence explicite.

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
- `Docs/Product-Management/Verification-Guides/US-005.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-009.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-010.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-011.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-012.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-05/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

Mise à jour: comparer IDs, texte AC, statut et sprints aux sources actuelles; noter date/version, auteur/relecteur et delta. Source actuelle prévaut; les répertoires Blueprint ne servent que d’archives historiques.

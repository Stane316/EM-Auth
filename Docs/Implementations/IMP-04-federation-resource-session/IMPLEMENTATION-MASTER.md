# IMPLEMENTATION-MASTER — IMP-04: Livre la connexion fédérée, l’autorisation métier et la session locale

Document v1.0 — préparé 2026-11-03. **Statut: planifié, non exécuté; readiness à requalifier.** Cette fiche est une synthèse de lecture contrôlée, pas la source d’édition des AC.

## 1. Identité

- ID d’implémentation Phase 3: **IMP-04** — Livre la connexion fédérée, l’autorisation métier et la session locale.
- Liens AC vers IDs actuels: I02: AC-US004-01, AC-US004-02, AC-US006-01, AC-US006-02, AC-US006-03, AC-US007-01, AC-US007-02, AC-US007-03, AC-US008-01, AC-US008-02, AC-US008-03. Ce sont des relations dérivées par AC, jamais des alias.
- Version documentaire: 1.0; date de préparation: 2026-11-03; propriétaire: **non identifié dans les sources**; décisionnaire et autorité d’exécution: non identifiés ici; statut `PLANIFIÉ / NON LANCÉ`.
- Référence canonique: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`.

## 2. Objectif et résultat

Permettre à un utilisateur de se connecter selon le profil choisi, d’accéder uniquement aux opérations autorisées par la ressource et de terminer sa session locale sans claim excessif.

Résultat observable prévu: Parcours navigateur de login/callback, ressource fictive autorisée/refusée, accès direct et mutation CSRF refusés, logout local et rejeu cookie refusé; montrer ce qui reste connecté côté IdP hors portée. Ceci décrit un objectif de planification, pas une capacité effectivement livrée.

## 3. Périmètre

- **Inclus selon plan:** Connexion valide sans contrôle ressource peut devenir privilège; session/jetons/cookies/CSRF mal gérés laissent accès ou font croire à une déconnexion globale.
- **Exclusions / limites:** Cycle de dépendance profil↔OIDC; cible API inconnue; accès direct non inventorié; JWT supposé si BFF; stockage mémoire/HA; logout local annoncé comme global; e2e avec doubles surinterprété. Aucune cible, route, environnement, donnée réelle ni autorisation spécifique n’est implicitement désignée.
- **État:** dépendances et limites à confirmer; exécution sur cible réelle `BLOCKED` tant que périmètre et mandat ne sont pas approuvés.

## 4. Problèmes résolus

Connexion valide sans contrôle ressource peut devenir privilège; session/jetons/cookies/CSRF mal gérés laissent accès ou font croire à une déconnexion globale.

## 5. Capacités

- **CF-05** — Se connecter via une authentification fédérée adaptée; groupe actuel rencontré:
- **CF-06** — Faire autoriser chaque opération à la ressource; groupe actuel rencontré:
- **CF-07** — Terminer et isoler la session locale; groupe actuel rencontré:

Les IDs `CF-*` de Phase 3 / Phase 2 et les groupes récents sont maintenus séparés; la relation exacte reste l’intersection AC publiée à la section 1.

## 6. Acteurs

Acteurs concernés selon la définition produit: Accès utilisateur / RP et ressources. Owners, opérateurs, approbateurs et décideurs sont ceux à désigner par les sources de préparation et ne sont pas considérés confirmés à partir d’un simple rôle générique. Dépendances/acteurs à qualifier: IMP-01 routes/owners; IMP-03 identité/role; profil d’authentification, issuer/client/redirect autorisés; ressource/API et matrice d’accès; architecture BFF/session; interface/navigateurs réels..

## 7. Epics, stories et AC

- Epics: EPIC-02, EPIC-03.
- Stories: **US-004 — Authentifier un utilisateur ordinaire selon le risque**, **US-006 — Se connecter à un IdP par un flux OIDC lié à la transaction**, **US-007 — Autoriser chaque requête côté ressource et bloquer les contournements**, **US-008 — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions**.
- Nombre d’AC selon catalogue: 11.
- AC exacts (primaire pour cette implémentation selon le catalogue Phase 3):
- **AC-US004-01** (US-004, primaire) — Étant donné une politique de profil explicitement définie, lorsque l'utilisateur fournit une authentification conforme, alors une session authentifiée est créée sans lui accorder à elle seule des droits métier. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US004-02** (US-004, primaire) — Étant donné une politique inconnue ou un échec d'authentification, lorsque l'utilisateur tente l'accès, alors l'accès est refusé sans révéler l'existence d'un autre compte. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US006-01** (US-006, primaire) — Étant donné une transaction OIDC valide, lorsque le code revient sur le callback attendu et que les paramètres/jetons sont valides, alors une session est créée pour le sujet attendu. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US006-02** (US-006, primaire) — Étant donné state/nonce/issuer/audience/signature/redirect incorrect, expiré ou rejoué, lorsque le callback est traité, alors aucune session n'est accordée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US006-03** (US-006, primaire) — Étant donné une URL ou un host non approuvé, lorsque la redirection est évaluée, alors aucun open redirect ni substitution de destination n'est accepté. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US007-01** (US-007, primaire) — Étant donné une session sans rôle requis ou un objet hors périmètre, lorsque la ressource est demandée, alors l'API refuse l'action. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US007-02** (US-007, primaire) — Étant donné un jeton de mauvais type, mauvaise audience, expiré ou invalide, lorsque l'API le reçoit, alors il est refusé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US007-03** (US-007, primaire) — Étant donné un en-tête d'identité falsifié ou une voie directe non autorisée, lorsque la requête atteint la ressource, alors aucune identité n'est accordée par simple confiance à cet en-tête. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US008-01** (US-008, primaire) — Étant donné une authentification réussie, lorsque la session est établie, alors son identifiant est renouvelé et le navigateur ne reçoit pas les jetons OIDC. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US008-02** (US-008, primaire) — Étant donné une mutation protégée, lorsque le jeton CSRF manque ou est invalide, alors la mutation est refusée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US008-03** (US-008, primaire) — Étant donné un logout local, lorsque la session RP est invalidée, alors le cookie rejoué est refusé et l'interface ne prétend pas que l'IdP ou les autres RP sont déconnectés sans observation. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Source d’édition et contrôle: `Docs/Product-Management/PRODUCT_BACKLOG.md`; crosswalk actuel: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. Toute divergence doit être signalée, jamais corrigée à partir de cette copie.

## 8. Dépendances et prérequis

IMP-01 routes/owners; IMP-03 identité/role; profil d’authentification, issuer/client/redirect autorisés; ressource/API et matrice d’accès; architecture BFF/session; interface/navigateurs réels.

État initial des portes: `INCONNU / BLOCKED` jusqu’à confirmation sourcée des owners, cible, données, rôles, outils et autorisations applicables. `Docs/Product-Management/IMPLEMENTATION-PLAN/DEPENDENCY-AND-READINESS-MATRIX.csv` est la matrice à requalifier avant action.

## 9. État initial

Au démarrage, relever branche, HEAD/commit, statut Git et changements préexistants, versions, fichiers, manifestes, scripts, tests, configuration, cible et données synthétiques. Aucune de ces informations n’est présumée actuelle par ce document; aucune cible réelle n’est identifiée ici. Le commit de génération documentaire n’est pas une baseline produit.

## 10. État historique

S04 a BFF OIDC et API `/api/notes` de démo, session/CSRF/authz locale; c’est la principale base de réutilisation, mais pas RP métier, routes cliente exhaustives, persistance partagée ou acceptation IdP réelle.

Références d’archives exactes vérifiées (historique uniquement, sans statut de preuve/acceptation actuelle):
- `Blueprint/Sprints/Sprint-04/Livrables/` *(présent au commit de préparation)*

Les dates et niveaux doivent être rétablis depuis chaque pièce avant réemploi; ils ne sont pas déduits ici. Une pièce présente ou un résultat rapporté ne vaut pas résultat rejoué, preuve actuelle ni acceptation. `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`.

## 11. Architecture concernée

Réutiliser `openid-client`, `app/lib/oidc.mjs`, `session.mjs`, `csrf.mjs`, `authz.mjs`, `server.mjs`, suites S04; isoler `notes` de la cible réelle. Stockage actuel en mémoire, BFF minimal.

Ces éléments sont des pistes à inspecter; code observé, dépendances supposées et cible non identifiée doivent rester distincts. Aucun composant nouveau n’est déclaré cible sans inspection.

## 12. Organisation des sprints

Ordre Phase 5 proposé, sans calendrier ni autorisation automatique:
- **R04 — Profil d'authentification et fédération OIDC**: source sous ce dossier. Objectif: Qualifier le contrat de profil, puis démontrer la fédération et le refus d'accès suivant les AC sans assimiler login et autorisation métier. AC liés: AC-US004-01, AC-US004-02, AC-US006-01, AC-US006-02, AC-US006-03
- **R05 — Autorisation des ressources et cycle de session locale**: source sous ce dossier. Objectif: Relier chaque route/API qualifiée à des droits explicites et sécuriser session BFF, CSRF et fermeture locale. AC liés: AC-US007-01, AC-US007-02, AC-US007-03, AC-US008-01, AC-US008-02, AC-US008-03

L’implémentation est transversale aux capacités actuelles: I02: AC-US004-01, AC-US004-02, AC-US006-01, AC-US006-02, AC-US006-03, AC-US007-01, AC-US007-02, AC-US007-03, AC-US008-01, AC-US008-02, AC-US008-03. Les sprints composites R12/R13 sont publiés une seule fois et liés depuis chaque master concerné.

## 13. Stratégie de tests

Référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; matrice: `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`. Appliquer test-first aux comportements nouveaux/modifiés; couvrir positifs, refus, non-mutation, sécurité/session/persistance/navigation et UX uniquement selon la cible identifiable. Les doubles/laboratoires n’établissent pas l’intégration ou la preuve de cible réelle. Requalifier et adapter la stratégie aux versions et à l’architecture observées; documenter toute meilleure méthode et conserver ou augmenter le niveau de preuve.

## 14. Démonstrations

- Nominal: Parcours navigateur de login/callback, ressource fictive autorisée/refusée, accès direct et mutation CSRF refusés, logout local et rejeu cookie refusé; montrer ce qui reste connecté côté IdP hors portée.
- Refus / limite: démontrer les refus, exclusions et inconnues de chaque AC séparément, avec cible et acteurs autorisés identifiés.
- Ne permet pas de conclure à la couverture d’une route inconnue, une conformité globale, une intégration réelle non exercée ni l’acceptation sans décision compétente.

## 15. Risques

Cycle de dépendance profil↔OIDC; cible API inconnue; accès direct non inventorié; JWT supposé si BFF; stockage mémoire/HA; logout local annoncé comme global; e2e avec doubles surinterprété.

Propriétaires, déclencheurs et niveau de risque nécessitent une requalification sourcée; ne pas inventer de décision ni de seuil. Registre de référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`.

## 16. Conditions de clôture

Tous AC des 4 US passent au niveau prévu sur les routes qualifiées; OIDC réel si l’AC/gate l’exige; aucune route inconnue déclarée couverte; rotation, cookies, CSRF et portée logout vérifiés séparément; messages visibles testés.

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
- `Docs/Product-Management/Verification-Guides/US-004.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-006.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-007.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-008.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-04/Livrables/` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

Mise à jour: comparer IDs, texte AC, statut et sprints aux sources actuelles; noter date/version, auteur/relecteur et delta. Source actuelle prévaut; les répertoires Blueprint ne servent que d’archives historiques.

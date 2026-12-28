# IMPLEMENTATION-MASTER — IMP-03: Gouverne le cycle de vie des identités, opérations et traces

Document v1.0 — préparé 2026-11-03. **Statut: planifié, non exécuté; readiness à requalifier.** Cette fiche est une synthèse de lecture contrôlée, pas la source d’édition des AC.

## 1. Identité

- ID d’implémentation Phase 3: **IMP-03** — Gouverne le cycle de vie des identités, opérations et traces.
- Liens AC vers IDs actuels: I01: AC-US002-01, AC-US002-02, AC-US003-01, AC-US003-02, AC-US016-01, AC-US016-02, AC-US017-01, AC-US017-02. Ce sont des relations dérivées par AC, jamais des alias.
- Version documentaire: 1.0; date de préparation: 2026-11-03; propriétaire: **non identifié dans les sources**; décisionnaire et autorité d’exécution: non identifiés ici; statut `PLANIFIÉ / NON LANCÉ`.
- Référence canonique: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-DOCUMENTATION-STANDARD.md`.

## 2. Objectif et résultat

Faire approuver une opération d’accès, lier/enrôler le seul sujet prévu, appliquer des rôles individuels limités et conserver une trace minimale protégée.

Résultat observable prévu: Créer/activer un sujet fictif par ordre approuvé, refuser rôle/ordre interdit, traiter collision/rejeu, opérer un rôle limité et consulter/refuser l’accès au journal selon permissions. Ceci décrit un objectif de planification, pas une capacité effectivement livrée.

## 3. Périmètre

- **Inclus selon plan:** Les actions d’accès sont risquées si l’identité, l’approbateur, le rôle ou le résultat ne sont pas attribuables et vérifiables.
- **Exclusions / limites:** Doubles/comptes distincts confondus avec séparation humaine; collision invitation; console IdP assimilée à produit; événement minimal de R03 confondu avec audit complet R12; gestion de secrets/PII. Aucune cible, route, environnement, donnée réelle ni autorisation spécifique n’est implicitement désignée.
- **État:** dépendances et limites à confirmer; exécution sur cible réelle `BLOCKED` tant que périmètre et mandat ne sont pas approuvés.

## 4. Problèmes résolus

Les actions d’accès sont risquées si l’identité, l’approbateur, le rôle ou le résultat ne sont pas attribuables et vérifiables.

## 5. Capacités

- **CF-02** — Approuver et exécuter une opération d’accès gouvernée; groupe actuel rencontré:
- **CF-03** — Lier une identité et enrôler le bon compte; groupe actuel rencontré:
- **CF-04** — Consulter une trace d’audit minimale et protégée; groupe actuel rencontré:

Les IDs `CF-*` de Phase 3 / Phase 2 et les groupes récents sont maintenus séparés; la relation exacte reste l’intersection AC publiée à la section 1.

## 6. Acteurs

Acteurs concernés selon la définition produit: Administration des identités et gouvernance des accès. Owners, opérateurs, approbateurs et décideurs sont ceux à désigner par les sources de préparation et ne sont pas considérés confirmés à partir d’un simple rôle générique. Dépendances/acteurs à qualifier: IMP-01 périmètre/owner; source d’identité et règle de subject; matrice rôles; approbateur/opérateur et séparation humaine; service IdP; événements et stockage audit/rétention; IMP-02 comme règle de release..

## 7. Epics, stories et AC

- Epics: EPIC-01, EPIC-05, EPIC-06.
- Stories: **US-002 — Faire approuver une opération de gestion d'accès**, **US-003 — Lier une identité individuelle et enrôler un compte**, **US-016 — Administrer des comptes individuels et des rôles limités**, **US-017 — Consulter une trace d'audit minimale et protégée**.
- Nombre d’AC selon catalogue: 8.
- AC exacts (primaire pour cette implémentation selon le catalogue Phase 3):
- **AC-US002-01** (US-002, primaire) — Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US002-02** (US-002, primaire) — Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US003-01** (US-003, primaire) — Étant donné deux identités dont l'adresse e-mail coïncide, lorsque le rapprochement est ambigu, alors aucune liaison automatique n'est faite et le cas est suspendu/escaladé. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US003-02** (US-003, primaire) — Étant donné une invitation valable destinée au compte attendu, lorsque le destinataire l'accepte après autorisation, alors seul ce compte est activé; invitation expirée, rejouée ou destinée à un autre sujet ne crée aucun accès. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US016-01** (US-016, primaire) — Étant donné un opérateur non habilité, lorsque celui-ci tente de créer, élever ou modifier un compte, alors l'opération est refusée et tracée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US016-02** (US-016, primaire) — Étant donné une opération sensible nécessitant approbation, lorsque l'approbateur est absent ou non distinct selon la politique, alors l'opération n'est pas exécutée. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US017-01** (US-017, primaire) — Étant donné une opération sensible, lorsque l'événement est journalisé, alors acteur, type, cible, horodatage et résultat sont conservés sans mot de passe, code, cookie, jeton ou secret. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).
- **AC-US017-02** (US-017, primaire) — Étant donné un rôle non autorisé, lorsque le journal est consulté ou modifié, alors l'accès est refusé et l'essai est lui-même signalé conformément à la politique. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Source d’édition et contrôle: `Docs/Product-Management/PRODUCT_BACKLOG.md`; crosswalk actuel: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`. Toute divergence doit être signalée, jamais corrigée à partir de cette copie.

## 8. Dépendances et prérequis

IMP-01 périmètre/owner; source d’identité et règle de subject; matrice rôles; approbateur/opérateur et séparation humaine; service IdP; événements et stockage audit/rétention; IMP-02 comme règle de release.

État initial des portes: `INCONNU / BLOCKED` jusqu’à confirmation sourcée des owners, cible, données, rôles, outils et autorisations applicables. `Docs/Product-Management/IMPLEMENTATION-PLAN/DEPENDENCY-AND-READINESS-MATRIX.csv` est la matrice à requalifier avant action.

## 9. État initial

Au démarrage, relever branche, HEAD/commit, statut Git et changements préexistants, versions, fichiers, manifestes, scripts, tests, configuration, cible et données synthétiques. Aucune de ces informations n’est présumée actuelle par ce document; aucune cible réelle n’est identifiée ici. Le commit de génération documentaire n’est pas une baseline produit.

## 10. État historique

S05 présente de l’enrôlement MFA de laboratoire, pas une source d’identité ou provisioning complet; S06 donne modèles d’ordres synthétiques; pas d’admin produit ni audit protégé établi.

Références d’archives exactes vérifiées (historique uniquement, sans statut de preuve/acceptation actuelle):
- `Blueprint/Sprints/Sprint-06/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-05/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Documentation/06-ARCHITECTURE/` *(présent au commit de préparation)*
- `Blueprint/Documentation/07-ENGINEERING/` *(présent au commit de préparation)*

Les dates et niveaux doivent être rétablis depuis chaque pièce avant réemploi; ils ne sont pas déduits ici. Une pièce présente ou un résultat rapporté ne vaut pas résultat rejoué, preuve actuelle ni acceptation. `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`.

## 11. Architecture concernée

Réutiliser contrats/modèles/tests `app/lib/lifecycle`, `app/lib/mfa`, S05/S06. Ce sont doubles/labo; aucun call admin Keycloak réel ou audit store n’est supposé.

Ces éléments sont des pistes à inspecter; code observé, dépendances supposées et cible non identifiée doivent rester distincts. Aucun composant nouveau n’est déclaré cible sans inspection.

## 12. Organisation des sprints

Ordre Phase 5 proposé, sans calendrier ni autorisation automatique:
- **R03 — Ordres d'accès, identité et liaison de compte**: source sous ce dossier. Objectif: Gouverner la demande/approbation d'accès et lier une personne au bon sujet sans collision, rejeu ni privilège implicite. AC liés: AC-US002-01, AC-US002-02, AC-US003-01, AC-US003-02
- **R12 — Administration, audit protégé et décision d'accès d'urgence**: source sous ce dossier. Objectif: Définir l'applicabilité de l'accès d'urgence, verrouiller les rôles administratifs et protéger l'audit complet sans confondre la trace minimale R03. AC liés: AC-US016-01, AC-US016-02, AC-US017-01, AC-US017-02

L’implémentation est transversale aux capacités actuelles: I01: AC-US002-01, AC-US002-02, AC-US003-01, AC-US003-02, AC-US016-01, AC-US016-02, AC-US017-01, AC-US017-02. Les sprints composites R12/R13 sont publiés une seule fois et liés depuis chaque master concerné.

## 13. Stratégie de tests

Référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; matrice: `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`. Appliquer test-first aux comportements nouveaux/modifiés; couvrir positifs, refus, non-mutation, sécurité/session/persistance/navigation et UX uniquement selon la cible identifiable. Les doubles/laboratoires n’établissent pas l’intégration ou la preuve de cible réelle. Requalifier et adapter la stratégie aux versions et à l’architecture observées; documenter toute meilleure méthode et conserver ou augmenter le niveau de preuve.

## 14. Démonstrations

- Nominal: Créer/activer un sujet fictif par ordre approuvé, refuser rôle/ordre interdit, traiter collision/rejeu, opérer un rôle limité et consulter/refuser l’accès au journal selon permissions.
- Refus / limite: démontrer les refus, exclusions et inconnues de chaque AC séparément, avec cible et acteurs autorisés identifiés.
- Ne permet pas de conclure à la couverture d’une route inconnue, une conformité globale, une intégration réelle non exercée ni l’acceptation sans décision compétente.

## 15. Risques

Doubles/comptes distincts confondus avec séparation humaine; collision invitation; console IdP assimilée à produit; événement minimal de R03 confondu avec audit complet R12; gestion de secrets/PII.

Propriétaires, déclencheurs et niveau de risque nécessitent une requalification sourcée; ne pas inventer de décision ni de seuil. Registre de référence: `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`.

## 16. Conditions de clôture

AC-US002/003/016/017 prouvés chacun selon cible et rôle; pas de transition non autorisée; état final/restauration contrôlés; trace expurgée, lecture/intégrité/rétention vérifiées; approbation et acceptation formelles distinctes.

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
- `Docs/Product-Management/Verification-Guides/US-002.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-003.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-016.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-017.md` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-06/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-05/Livrables/` *(présent au commit de préparation)*
- `Blueprint/Documentation/06-ARCHITECTURE/` *(présent au commit de préparation)*
- `Blueprint/Documentation/07-ENGINEERING/` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*

Mise à jour: comparer IDs, texte AC, statut et sprints aux sources actuelles; noter date/version, auteur/relecteur et delta. Source actuelle prévaut; les répertoires Blueprint ne servent que d’archives historiques.

# PROMPT — R03-C: Attribuer des rôles limités et tracer l'opération minimale

## 1. Identité de mission

- ID: **R03-C**; sprint: **R03**; implémentation(s) liées aux AC: **IMP-03**.
- Version: 1.0; finalisation: 2026-11-03; statut: PROMPT FINALISÉ — PRÊT À OUVRIR POUR LE PRÉFLIGHT DE CETTE SOUS-PHASE; NON EXÉCUTÉ. Ce statut ne vaut pas mandat d’implémentation ni autorisation de test produit, cible réelle, accès externe, dépense ou déploiement; appliquer les portes du workflow et classer BLOCKED toute action sans autorité requise.

## 2. Contexte de l’implémentation

AC liés à cette sous-phase (primaires et en appui) relèvent des implémentations Phase 3: IMP-03. Masters: `Docs/Implementations/IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md`. Les responsabilités primaire/appui sont distinguées par AC en section 7; les groupes E00/Ixx ne remplacent pas ces IDs.

## 3. Contexte du sprint

R03 — Ordres d'accès, identité et liaison de compte. Master: `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/SPRINT-MASTER.md`. Le sprint est une proposition Phase 5; preflight non effectué.

## 4. Objectif précis et observable

Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet.

Résultat attendu: Ordre et attribution de rôle sont vérifiables, et les limites de l'audit complet sont explicitement transmises à R12.

## 5. Périmètre, exclusions et mandat

- Périmètre: Périmètre borné à l'objectif suivant : Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
- Capacités Phase 5: CF-02
- Limite: R03-A/B; matrice de rôle et acteurs test connus; R12 n'est pas prérequis à l'événement minimal.
- Travail documentaire/préparation permis par ce prompt uniquement; changement ou accès de cible demeure conditionné à mandat et readiness explicites. Pas d’action destructive, production, donnée réelle ou dépense implicite.

## 6. User stories concernées

- **US-002 — Faire approuver une opération de gestion d'accès;** guide exact : `Docs/Product-Management/Verification-Guides/US-002.md` *(présent au commit de préparation)*

## 7. AC concernés

- **AC-US002-01** (US-002, appui; IMP-03) — Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`.
- **AC-US002-02** (US-002, appui; IMP-03) — Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`.

Les AC primaires conduisent la sortie de cette sous-phase; les AC en appui sont suivis et vérifiés à leur étape primaire, sans double comptage ni acceptation implicite.

## 8. Documents obligatoires à consulter

Ordre de consultation des chemins ci-dessous : lire dans cet ordre, en ciblant les sections pertinentes à l’objectif/AC; les sources obligatoires absentes bloquent l’action dépendante.
1. `WORKFLOW_DE_TRAVAIL.md` — mandat et règles du dépôt.
2. Master(s) d’implémentation : `Docs/Implementations/IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md`.
3. Master de sprint : `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/SPRINT-MASTER.md`.
4. Baseline/backlog et états : `Docs/Product-Management/PRODUCT_BACKLOG.md`, `Docs/Product-Management/STORY_STATUS_REGISTER.csv`, `Docs/Product-Management/ACCEPTANCE_REGISTER.md`, `Docs/Product-Management/PRODUCT_BASELINE.md`.
5. AC et fiche Phase 5 : `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md`.
6. Guides des stories : `Docs/Product-Management/Verification-Guides/US-002.md`.
7. Tests/vérification : `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`.
8. Autres documents obligatoires ci-dessous seulement dans les sections qui justifient leur pertinence; consulter les références `Blueprint/` en dernier comme historique uniquement.
Ensuite inspecter le code/manifests/tests réellement liés, juste avant l’unité prête. Ne pas imposer les documents sans rapport; noter `N/A` avec raison.

- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-03-identity-operations-audit/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-03-identity-operations-audit/R03-ordres-d-acces-identite-et-liaison-de-compte/SPRINT-MASTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-002.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv` *(présent au commit de préparation)*
- `Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md` *(présent au commit de préparation)*

Toute référence sous `Blueprint/` est une pièce historique/corroborative uniquement: elle ne remplace pas les sources actuelles de `Docs/`, ne met pas à jour une décision et ne vaut pas preuve rejouée. En cas d’écart, signaler l’écart et s’appuyer sur les sources actuelles, sans déduire une approbation.

## 9. Documents complémentaires et raison

Ces références sont conditionnelles à la raison indiquée : lire uniquement celles qui ont un lien direct avec l’objectif, les dépendances ou une vérification de cette sous-phase. Pour un document sans rapport, ne pas imposer sa lecture approfondie et noter `N/A` avec raison.

- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv` *(présent au commit de préparation)* — source des IDs, groupes et AC Phase 3
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)* — contexte fonctionnel et décisions Phase 3
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv` *(présent au commit de préparation)* — objectif, dépendances et sortie du sprint
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` *(présent au commit de préparation)* — registre opératoire Phase 5
- `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md` *(présent au commit de préparation)* — décisions/risques actuels à requalifier
- `Docs/Product-Management/IMPLEMENTATION-PLAN/README.md` *(présent au commit de préparation)* — index et statut du plan

## 10. Fichiers et composants

Probables selon fiche Phase 5: app/lib/authz.mjs; app/lib/lifecycle/order.mjs; app/server.mjs; rôle admin produit cible non identifié.

Réexaminer existence, branche, contenu, rôle actuel et tests avant de toucher; un fichier probable n’est ni cible confirmée ni mandat. Aucun composant absent ne doit être inventé.

## 11. État initial à vérifier

Inspecter branche courante, HEAD/commit, statut Git, diff et travaux préexistants; versions/manifests/scripts; tests; architecture réelle; cible/environnement; acteurs, approbations et jeu de données synthétique. Les faits actuels ne sont pas déduits des snapshots historiques ou du commit documentaire. Cible/owner non établi = `BLOCKED` pour toute action de cible.

## 12. Tests à préparer

- Exigence Phase 5: Tests rôle habilité/non habilité, action en double, tentative de modification directe et événement accept/refuse.
- Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
- Pour toute modification de comportement, écrire tests avant code, avec cas nominal, refus/négatif et limite/non-mutation, par AC; test isolé/double étiqueté comme tel.
- Exception si tâche documentaire/inspection uniquement: expliquer pourquoi aucun comportement produit ne change; ne pas écrire faux test runtime.

## 13. Travail autorisé, borné et séquencé

1. Vérifier les références; **BLOCKED** si source nécessaire absente (absentes constatées à cette génération: aucune dans les chemins inclus).
2. Réconcilier IDs/AC/versions au backlog, crosswalk et fiche; relever faits, hypothèses et inconnues séparément.
3. Effectuer seulement la préparation autorisée et les tests nécessaires à cette sous-phase après preflight; séquence spécifique: Appliquer least privilege, séparer approbateur/opérateur si politique, associer l'événement minimal à l'ordre; documenter frontières avec US-017.
4. S’arrêter à la condition de sortie de la sous-phase; ne pas anticiper la suivante.

## 14. Architecture, sécurité, qualité, données et secrets

Périmètre borné à l'objectif suivant : Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.

Réutiliser seulement composants confirmés; minimiser données; utiliser synthétique; ne pas exposer mot de passe, codes, cookie, jetons ou secrets; préserver les changements préexistants. Toute décision d’architecture/sécurité non couverte devient une question bloquante et suit le workflow.

## 15. Vérifications techniques et preuves

Vérifier identité actor, cible, type, timestamp, résultat sans secret; contrôle de non-mutation sur refus.

Preuves minimales: commandes et sorties, diff, version/commit, état avant/après, artefacts expurgés et lien AC; ne pas confondre preuve de test avec acceptation.

## 16. Vérifications fonctionnelles liées aux AC

Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.

Évaluer chaque AC ci-dessus séparément. Comparer l’observable à la formulation canonique, y compris refus, non-mutation et limites, sans revendiquer une couverture supérieure à celle réellement testée.

## 17. Vérifications visuelles / UX / navigateur

Écran admin n'étant pas établi, inspection UI est conditionnelle; tester messages opérateur si disponibles.

Si une surface identifiable existe, tester navigateur, clavier/AT, focus, erreurs, zoom et parcours pertinentes selon stratégie; sinon marquer non applicable avec raison ou `BLOCKED` faute de cible, sans inventer de maquette.

## 18. Commandes / procédure manuelle

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `npm --prefix app test`
- `npm --prefix app run test:s06`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

Vérifications techniques Phase 5: Vérifier identité actor, cible, type, timestamp, résultat sans secret; contrôle de non-mutation sur refus.

## 19. Résultat attendu et classification

Ordre et attribution de rôle sont vérifiables, et les limites de l'audit complet sont explicitement transmises à R12.

Classer le résultat de vérification selon les preuves: `BLOCKED` (précondition/source/mandat manquant), `INCONNU` (non observé), `ÉCHEC` (vérification échouée), `PASS` (test documenté passé, sans acceptation implicite). Reporter séparément les statuts de réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et d’acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`) pour chaque story/AC; une preuve/test PASS ne fixe pas le statut d’acceptation.

## 20. Preuves et expurgation

Rattacher chaque preuve à l’AC/story/sous-phase exact et fournir chemin/ID de l’artefact, commit/version, date, environnement/cible, méthode/commande et résultat attendu/réel, puis niveau et limites. Les preuves applicables peuvent être résultats de tests, sorties de commandes, captures/vidéos, réponses API, traces d’exécution, vérifications de données, rapports d’accessibilité ou résultats responsive. Expurger valeurs secrètes, données personnelles réelles et identifiants sensibles; ne joindre aucun secret/session/cookie/token. Sans autorisation de stocker une preuve, utiliser la voie approuvée ou classer `BLOCKED`.

## 21. Conditions de sortie

Pas de privilege escalation; IDs/temps/results liés à l'ordre; aucune prétention US-017.

Clôture: vérifier les stories/AC, capacités/parcours concernés, contrôles techniques et visuels applicables, démonstrations, anomalies bloquantes, risques résiduels et documentation à jour. Sortie: résultat observé ou blocage explicite; AC séparément tracés par preuve; diff/revue et aucune revendication globale non prouvée.

## 22. Initiative technique et gestion des problèmes

Les instructions, tests et commandes ci-dessus sont des références préparées, pas une exécution mécanique. Revalider leur pertinence face au code, aux versions, à l’architecture, aux outils et aux preuves réellement observés.

En cas d’obstacle ou de première approche en échec : décrire précisément le problème, examiner les causes possibles et les éléments du dépôt, consulter la documentation disponible, rechercher des solutions si nécessaire, comparer alternatives (avantages, limites, risques, coût, compatibilité, maintenabilité et réversibilité), puis recommander la solution la plus pertinente. Ne pas abandonner la sous-phase au premier obstacle; continuer les tâches indépendantes et sûres.

Si une meilleure stratégie de test, commande, dépendance ou organisation est disponible et vérifiée, l’adopter dans l’autorité accordée. Avant ou avec le changement, expliquer ce qui varie, pourquoi, les conséquences et les options considérées; mettre à jour le master, ce prompt, les tests/commandes, rapports ou registres concernés et préserver la traçabilité. Ne jamais abaisser les AC, les exigences de sécurité/conformité ou le niveau de preuve; aucune déviation silencieuse ni commande devinée.

Prendre autonomement les décisions techniques ordinaires, réversibles et dans le périmètre, sans solliciter l’utilisateur pour chaque détail. Si une option structure l’architecture, change le périmètre fonctionnel, crée un risque important de dépendance, touche une décision produit ou implique une action majeure/irréversible, préparer une recommandation argumentée et obtenir l’arbitrage compétent avant l’action. Justifier les outils/dépendances importants et leurs impacts sécurité/coût/maintenance. Suivre le protocole et les autorisations de `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5; préserver le workspace. Si une source ou autorité nécessaire manque, poursuivre les tâches indépendantes et classer seulement l’action dépendante `BLOCKED`.

## 23. Compte rendu requis

Inclure état initial (branche/HEAD/statut), version des sources, portée/mandat, AC, actions, commandes exactes + sorties, tests, résultats, fichiers/diff, preuves expurgées, erreurs, écarts, blocages/inconnues, risques et statut. Indiquer distinctement, par story/AC, statut d’implémentation et statut d’acceptation; lier chaque preuve à l’observable précis. Aucune assertion non observée; ne pas modifier registre d’acceptation sans mandat.

## 24. Condition de passage

Sous-phase suivante indiquée par Phase 5: **R03 clôture → R04/R05/R12.**. Le passage est permis seulement après revue de la sortie et vérification des prérequis de la suivante par l’autorité compétente. Ce prompt n’autorise automatiquement ni sous-phase suivante, ni sprint suivant, ni acceptation de l’AC.

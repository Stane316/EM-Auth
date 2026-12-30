# PROMPT — R07-B: Autoriser le demandeur et acheminer vers le bon responsable

## 1. Identité de mission

- ID: **R07-B**; sprint: **R07**; implémentation(s) liées aux AC: **IMP-01**.
- Version: 1.0; finalisation: 2026-11-03; statut: PROMPT FINALISÉ — PRÊT À OUVRIR POUR LE PRÉFLIGHT DE CETTE SOUS-PHASE; NON EXÉCUTÉ. Ce statut ne vaut pas mandat d’implémentation ni autorisation de test produit, cible réelle, accès externe, dépense ou déploiement; appliquer les portes du workflow et classer BLOCKED toute action sans autorité requise.

## 2. Contexte de l’implémentation

AC attribués par la source Phase 3 à: IMP-01. Masters: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`. Les groupes actuels E00/Ixx ne remplacent pas les IDs d’implémentation.

## 3. Contexte du sprint

R07 — Demande de données et minimisation. Master: `Docs/Implementations/IMP-01-scope-data-governance/R07/SPRINT-MASTER.md`. Le sprint est une proposition Phase 5; preflight non effectué.

## 4. Objectif précis et observable

Vérifier la décision d'accès à la demande et le chemin de refus/absence d'identité ou de rôle.

Résultat attendu: Demande correcte atteint le rôle légitime; sinon l'état est refusé/indisponible sans divulgation.

## 5. Périmètre, exclusions et mandat

- Périmètre: Périmètre borné à l'objectif suivant : Vérifier la décision d'accès à la demande et le chemin de refus/absence d'identité ou de rôle. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
- Capacités Phase 5: CF-19
- Limite: R07-A; R03 rôles/subject; canal et owner réels connus ou exercice tabletop fictif annoncé.
- Travail documentaire/préparation permis par ce prompt uniquement; changement ou accès de cible demeure conditionné à mandat et readiness explicites. Pas d’action destructive, production, donnée réelle ou dépense implicite.

## 6. User stories concernées

- US-024 — Traiter les demandes et minimiser les données; guide exact: `Docs/Product-Management/Verification-Guides/US-024.md` *(présent au commit de préparation)*

## 7. AC concernés

- **AC-US024-02** (US-024, primaire) — Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données. Source canonique: `Docs/Product-Management/PRODUCT_BACKLOG.md` et `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` (AC verbatim recopié pour lecture contrôlée).

Les traces distinguent AC primaires/appui; responsabilité Phase 3 par AC: AC-US024-02: IMP-01. Texte issu du crosswalk actuel et à confronter au backlog avant emploi.

## 8. Documents obligatoires à consulter

Ordre de consultation des chemins ci-dessous (commencer par les sources d’autorité, puis le travail ciblé):
1. Workflow de travail: `WORKFLOW_DE_TRAVAIL.md`.
2. Master d’implémentation: `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.
3. Master de sprint: `Docs/Implementations/IMP-01-scope-data-governance/R07/SPRINT-MASTER.md`.
4. Baseline, backlog et statuts pertinents: `Docs/Product-Management/PRODUCT_BACKLOG.md`, `Docs/Product-Management/STORY_STATUS_REGISTER.csv`, `Docs/Product-Management/ACCEPTANCE_REGISTER.md`, `Docs/Product-Management/PRODUCT_BASELINE.md`.
5. Crosswalks et trace AC/sous-phase: `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
6. Fiche et registre de sous-phase: `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md`.
7. Guides US concernés: `Docs/Product-Management/Verification-Guides/US-024.md`.
8. Stratégie et matrice de vérification: `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`.
9. Références obligatoires/complémentaires propres à cette phase (Blueprint en dernier, historique uniquement): `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`, `Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md`.
Lire les sections liées à l’AC et à l’objectif; ne pas imposer une lecture approfondie sans rapport. Les fichiers et tests du dépôt sont inspectés après les sources de planification, juste avant le travail autorisé. Toute référence Blueprint ci-dessus est ancienne et ne prévaut jamais sur `Docs/`.

- `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md` *(présent au commit de préparation)*
- `Docs/Implementations/IMP-01-scope-data-governance/R07/SPRINT-MASTER.md` *(présent au commit de préparation)*
- `WORKFLOW_DE_TRAVAIL.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BACKLOG.md` *(présent au commit de préparation)*
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/ACCEPTANCE_REGISTER.md` *(présent au commit de préparation)*
- `Docs/Product-Management/PRODUCT_BASELINE.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/Verification-Guides/US-024.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv` *(présent au commit de préparation)*
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md` *(présent au commit de préparation)*
- `Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md` *(présent au commit de préparation)*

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

Probables selon fiche Phase 5: app/lib/authz.mjs seulement comme brique à inspecter; support/canal/application cible non identifié.

Réexaminer existence, branche, contenu, rôle actuel et tests avant de toucher; un fichier probable n’est ni cible confirmée ni mandat. Aucun composant absent ne doit être inventé.

## 11. État initial à vérifier

Inspecter branche courante, HEAD/commit, statut Git, diff et travaux préexistants; versions/manifests/scripts; tests; architecture réelle; cible/environnement; acteurs, approbations et jeu de données synthétique. Les faits actuels ne sont pas déduits des snapshots historiques ou du commit documentaire. Cible/owner non établi = `BLOCKED` pour toute action de cible.

## 12. Tests à préparer

- Exigence Phase 5: Cas demandeur vérifié, non vérifié, rôle incorrect, owner absent, transmission non autorisée et fuite d'existence.
- Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
- Pour toute modification de comportement, écrire tests avant code, avec cas nominal, refus/négatif et limite/non-mutation, par AC; test isolé/double étiqueté comme tel.
- Exception si tâche documentaire/inspection uniquement: expliquer pourquoi aucun comportement produit ne change; ne pas écrire faux test runtime.

## 13. Travail autorisé, borné et séquencé

1. Vérifier les références; **BLOCKED** si source nécessaire absente (absentes constatées à cette génération: aucune dans les chemins inclus).
2. Réconcilier IDs/AC/versions au backlog, crosswalk et fiche; relever faits, hypothèses et inconnues séparément.
3. Effectuer seulement la préparation autorisée et les tests nécessaires à cette sous-phase après preflight; séquence spécifique: Définir demandes authentifiées, autorité de traitement, double rôle si décidé, ID de suivi et refus générique; route vers owner vérifié.
4. S’arrêter à la condition de sortie de la sous-phase; ne pas anticiper la suivante.

## 14. Architecture, sécurité, qualité, données et secrets

Périmètre borné à l'objectif suivant : Vérifier la décision d'accès à la demande et le chemin de refus/absence d'identité ou de rôle. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.

Réutiliser seulement composants confirmés; minimiser données; utiliser synthétique; ne pas exposer mot de passe, codes, cookie, jetons ou secrets; préserver les changements préexistants. Toute décision d’architecture/sécurité non couverte devient une question bloquante et suit le workflow.

## 15. Vérifications techniques et preuves

Vérifier ACL, séparation des rôles, idempotence et données redacted dans journal/canal.

Preuves minimales: commandes et sorties, diff, version/commit, état avant/après, artefacts expurgés et lien AC; ne pas confondre preuve de test avec acceptation.

## 16. Vérifications fonctionnelles liées aux AC

Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.

Évaluer chaque AC ci-dessus séparément. Comparer l’observable à la formulation canonique, y compris refus, non-mutation et limites, sans revendiquer une couverture supérieure à celle réellement testée.

## 17. Vérifications visuelles / UX / navigateur

Parcours visible doit être compréhensible et ne pas exposer le dossier d'une autre personne; UI cible à déterminer.

Si une surface identifiable existe, tester navigateur, clavier/AT, focus, erreurs, zoom et parcours pertinentes selon stratégie; sinon marquer non applicable avec raison ou `BLOCKED` faute de cible, sans inventer de maquette.

## 18. Commandes / procédure manuelle

**Commandes de référence (à revalider au lancement; pas une autorisation):**
- `node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs`

Si une commande manque ou est inadaptée, analyser le besoin, consulter manifests/documentation et comparer des solutions vérifiées; n’adopter qu’une option maintenable et autorisée, avec mise à jour de ses références. S’il n’existe pas de voie vérifiée ou si l’autorité manque, classer l’action dépendante `BLOCKED`; ne pas deviner.

Vérifications techniques Phase 5: Vérifier ACL, séparation des rôles, idempotence et données redacted dans journal/canal.

## 19. Résultat attendu et classification

Demande correcte atteint le rôle légitime; sinon l'état est refusé/indisponible sans divulgation.

Classer le résultat de vérification selon les preuves: `BLOCKED` (précondition/source/mandat manquant), `INCONNU` (non observé), `ÉCHEC` (vérification échouée), `PASS` (test documenté passé, sans acceptation implicite). Reporter séparément les statuts de réalisation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) et d’acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`) pour chaque story/AC; une preuve/test PASS ne fixe pas le statut d’acceptation.

## 20. Preuves et expurgation

Rattacher chaque preuve à l’AC/story/sous-phase exact et fournir chemin/ID de l’artefact, commit/version, date, environnement/cible, méthode/commande et résultat attendu/réel, puis niveau et limites. Les preuves applicables peuvent être résultats de tests, sorties de commandes, captures/vidéos, réponses API, traces d’exécution, vérifications de données, rapports d’accessibilité ou résultats responsive. Expurger valeurs secrètes, données personnelles réelles et identifiants sensibles; ne joindre aucun secret/session/cookie/token. Sans autorisation de stocker une preuve, utiliser la voie approuvée ou classer `BLOCKED`.

## 21. Conditions de sortie

Le destinataire est identifié ou absence signalée; aucune donnée n'est remise au mauvais rôle.

Clôture: vérifier les stories/AC, capacités/parcours concernés, contrôles techniques et visuels applicables, démonstrations, anomalies bloquantes, risques résiduels et documentation à jour. Sortie: résultat observé ou blocage explicite; AC séparément tracés par preuve; diff/revue et aucune revendication globale non prouvée.

## 22. Initiative technique et gestion des problèmes

Les instructions, tests et commandes ci-dessus sont des références préparées, pas une exécution mécanique. Revalider leur pertinence face au code, aux versions, à l’architecture, aux outils et aux preuves réellement observés.

En cas d’obstacle ou de première approche en échec : décrire précisément le problème, examiner les causes possibles et les éléments du dépôt, consulter la documentation disponible, rechercher des solutions si nécessaire, comparer alternatives (avantages, limites, risques, coût, compatibilité, maintenabilité et réversibilité), puis recommander la solution la plus pertinente. Ne pas abandonner la sous-phase au premier obstacle; continuer les tâches indépendantes et sûres.

Si une meilleure stratégie de test, commande, dépendance ou organisation est disponible et vérifiée, l’adopter dans l’autorité accordée. Avant ou avec le changement, expliquer ce qui varie, pourquoi, les conséquences et les options considérées; mettre à jour le master, ce prompt, les tests/commandes, rapports ou registres concernés et préserver la traçabilité. Ne jamais abaisser les AC, les exigences de sécurité/conformité ou le niveau de preuve; aucune déviation silencieuse ni commande devinée.

Prendre autonomement les décisions techniques ordinaires, réversibles et dans le périmètre, sans solliciter l’utilisateur pour chaque détail. Si une option structure l’architecture, change le périmètre fonctionnel, crée un risque important de dépendance, touche une décision produit ou implique une action majeure/irréversible, préparer une recommandation argumentée et obtenir l’arbitrage compétent avant l’action. Justifier les outils/dépendances importants et leurs impacts sécurité/coût/maintenance. Suivre le protocole et les autorisations de `WORKFLOW_DE_TRAVAIL.md` §§5.1–5.5; préserver le workspace. Si une source ou autorité nécessaire manque, poursuivre les tâches indépendantes et classer seulement l’action dépendante `BLOCKED`.

## 23. Compte rendu requis

Inclure état initial (branche/HEAD/statut), version des sources, portée/mandat, AC, actions, commandes exactes + sorties, tests, résultats, fichiers/diff, preuves expurgées, erreurs, écarts, blocages/inconnues, risques et statut. Indiquer distinctement, par story/AC, statut d’implémentation et statut d’acceptation; lier chaque preuve à l’observable précis. Aucune assertion non observée; ne pas modifier registre d’acceptation sans mandat.

## 24. Condition de passage

Sous-phase suivante indiquée par Phase 5: **R07-C**. Le passage est permis seulement après revue de la sortie et vérification des prérequis de la suivante par l’autorité compétente. Ce prompt n’autorise automatiquement ni sous-phase suivante, ni sprint suivant, ni acceptation de l’AC.

## Addendum opératoire — directive du porteur et mode R07-B autorisé

Le porteur est l’unique owner/décideur produit et technique d’EM AUTH. Le directeur n’est pas approbateur courant; il intervient pour les décisions monétaires/budgétaires et la revue-cadrage finale selon la directive du porteur. Pour le scénario R07-B **synthétique/tabletop**, le porteur lui-même est le responsable logique de routage `OWNER_PROJET_EM_AUTH`.

La décision R07-A est : `subject` + `email` fictifs inclus dans la démo seulement; `roles` et secrets exclus. La simulation peut être parcourue maintenant : si identité/rôle non établi ou champ hors périmètre, n’exposer aucune valeur, conserver seulement un identifiant de cas synthétique et marquer `À_REVOIR_PAR_OWNER`. Il s’agit d’un routage logique/tabletop; ne pas envoyer de courriel, notification ou requête à une personne/canal et ne pas créer de réponse de données réelle. Les fixtures/roles locaux ne prouvent pas une identité humaine.

L’application n’a pas de formulaire/API de demande ni de file owner R07. Le tabletop est autorisé et peut être documenté; il ne constitue pas l’implémentation du parcours et ne permet pas de promouvoir AC-US024-02. Une nouvelle interface doit être conçue/testée comme fonctionnalité synthétique avant de revendiquer le comportement AC. La Voie B reste une activité future séparée : aucune cible cliente, données, accès externe, dépense ou déploiement n’est autorisé par cet addendum. Rapport : [`RAPPORT-TABLETOP-R07-B-2026-11-03.md`](RAPPORT-TABLETOP-R07-B-2026-11-03.md).

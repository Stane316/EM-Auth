# PRODUCT_BACKLOG — EM AUTH

**Référentiel produit central, initié en Phase 2**

**Version :** 0.3 — consolidation Phase 7 du référentiel maintenu (2026-11-03 UTC)
**Portée :** backlog complet des capacités présentes et attendues dans le cahier des charges officiel v3.0.  
**Statut des priorités :** recommandation de pilotage, non arbitrage métier supplémentaire.  
**Statut des stories :** état d'implémentation et état de vérification sont séparés; aucune story n'est déclarée acceptée dans cette version.

**Référentiel documentaire Phase 7 :** [baseline](PRODUCT_BASELINE.md) · [traçabilité d’implémentation](IMPLEMENTATION_TRACEABILITY.md) · [roadmap](SPRINT_ROADMAP.md) · [registre d’acceptation](ACCEPTANCE_REGISTER.md).

**Vérification par story :** [index des guides](Verification-Guides/README.md) · [playbook complet](PHASE_3_VERIFICATION_PLAYBOOK.md).

**Suivi opérationnel Phase 6 :** [règles de suivi](PHASE_6_STORY_TRACKING_WORKFLOW.md) · [registre courant par AC](STORY_STATUS_REGISTER.csv) · [modèles de sprint](SPRINT_START_TEMPLATE.md) / [bilan](SPRINT_REVIEW_TEMPLATE.md) / [fiche AC](AC_VERIFICATION_RECORD_TEMPLATE.md).

> Le cahier des charges v3.0 est confirmé approuvé par l'utilisateur. La roadmap est validée comme orientation indicative, sans calendrier rigide. Les activités, commits et résultats historiques de S01–S06 sont détaillés dans la synthèse de traçabilité; ils n’impliquent pas l’acceptation d’une story. Les dossiers S07–S12 sont des plans historiques et les incréments R01–R14 restent à lancer sous autorisation distincte.

## 1. Comment lire ce backlog

### 1.1 Sources et niveaux d'autorité

- **Référence fonctionnelle :** `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf` (v3.0, 14 pages), identique au PDF joint. Les exigences `REQ-13-01` à `REQ-13-36` et leurs tests T13 sont reprises comme source de besoin.
- **Décisions documentées et règles de cadrage :** `Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md`, `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md`, contrats S05/S06 et réponses explicites de l'utilisateur. Une décision de sprint ne modifie pas silencieusement le cahier.
- **Hypothèses, priorité et scénarios candidats :** PRD/FRD/P12/P13/P15 sous `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/` et architecture sous `Blueprint/Documentation/06-ARCHITECTURE/`. Les labels de priorité P12 sont explicitement candidats; ils inspirent la recommandation mais ne valent pas une validation du MVP.
- **Réalité technique observée :** code et tests `app/`, `bench/`, historiques Git distants, tests exécutés dans la Phase 1. Les rapports et preuves poste fournies sont nommés comme historiques ou rapportés.

### 1.2 Statuts indépendants

**Implémentation**
- `Implémentée` : le comportement délimité par la story est présent dans le code visible; cela ne prouve pas son acceptation.
- `Partiellement implémentée` : certains éléments existent (par exemple modèle/double), mais la capacité utilisateur requise n'est pas complète.
- `Non implémentée` : aucun mécanisme opérationnel correspondant n'a été observé.
- `Remplacée` / `Abandonnée` : aucun élément identifié à ce stade; une story n'est jamais supprimée si son historique devient pertinent.

**Vérification / acceptation**
- `Vérification partielle — non acceptée` : quelques tests ou preuves existent, mais ne couvrent pas les critères complets ou le niveau réel requis.
- `Insuffisante / non vérifiée` : preuve pertinente insuffisante ou inexistante.
- `Échec constaté` : un résultat réel contredit un critère; aucun échec de ce type n'est inféré du seul manque de test.
- `Vérifiée et acceptée` : nécessite critères satisfaits, niveau de preuve adapté et décision documentée. **Aucune story n'a ce statut dans cette version.**

Les tests à doubles, les composants locaux réels, les intégrations réelles, les contrôles CI et les preuves utilisateur Windows sont des niveaux distincts. Le backlog n'assimile pas un `PASS` avec doubles à une acceptation réelle.

Depuis la Phase 6, ces champs décrivent le besoin et le bilan de référence de l'US; les états courants par AC sont mis à jour dans le [registre de suivi](STORY_STATUS_REGISTER.csv) selon le [workflow Phase 6](PHASE_6_STORY_TRACKING_WORKFLOW.md). Le registre ne remplace ni la définition d'AC ci-dessous, ni les preuves détaillées attachées à chaque sprint.

### 1.3 Priorité recommandée

- `MUST candidat — première tranche` : capacités présentes dans la première tranche et M01–M13 de P12; elles peuvent être réalisées par logiciel, configuration, procédure opérationnelle sûre ou service dûment attribué. « MUST » ne signifie pas « développer tout de suite ».
- `SHOULD candidat` : capacité différable seulement si une alternative opérationnelle sûre couvre les MUST.
- `LATER / hors première tranche` : vision future explicitement hors du périmètre initial.

Ces libellés sont des **recommandations** fondées sur P12 et le cahier, non des seuils, engagements de calendrier ou arbitrages d'investissement. Aucun seuil métier n'est inventé.

## 2. Vue d'ensemble

- **8 epics**, **29 user stories**.
- **36/36 exigences REQ** rattachées à au moins une story.
- Implémentation estimée à partir du code observé : **3 implémentées dans un périmètre de démonstration précis**, **14 partiellement implémentées**, **12 non implémentées**.
- Acceptation : **0 acceptée**, 17 avec éléments de vérification partiels à qualifier et 12 sans vérification suffisante. Les preuves historiques S01–S05 ne signifient pas que ces sprints sont réputés exécutés; les stories correspondantes restent non acceptées.
- Les statistiques décrivent ce backlog au moment de sa rédaction, pas une progression de sprint ni un statut produit global.

| Epic | Domaine | Stories | Exigences |
|---|---|---:|---|
| EPIC-01 | Qualification, mandat et identité | US-001–US-003 | REQ-13-01–04 |
| EPIC-02 | Authentification et accès aux ressources | US-004–US-007 | REQ-13-05–07, 14, 16, 17, 36 |
| EPIC-03 | Sessions et preuve fraîche | US-008–US-009 | REQ-13-18–20 |
| EPIC-04 | Récupération et accès d'urgence | US-010–US-012 | REQ-13-08–10 |
| EPIC-05 | Suspension, retrait, droits et administration | US-013–US-016 | REQ-13-11–13, 15 |
| EPIC-06 | Journaux, incidents, panne et exploitation | US-017–US-022, US-029 | REQ-13-21–23, 26–29, 34–35 |
| EPIC-07 | Données, minimisation et inclusion | US-023–US-026 | REQ-13-24–25, 30–31 |
| EPIC-08 | Sortie et économie | US-027–US-028 | REQ-13-32–33 |

## 3. Backlog par epic

### EPIC-01 — Qualification, mandat et identité

**Objectif :** ne protéger et ne gérer que des identités, applications, chemins et opérations dont les responsabilités et l'autorisation sont établies.

#### US-001 — Qualifier une application et son périmètre
- **Guide de vérification Phase 3 :** [guide US-001](Verification-Guides/US-001.md).
- **Acteur :** propriétaire d'application / responsable métier.
- **User story :** En tant que propriétaire d'application, je veux inventorier les points d'accès, API, propriétaires et accès directs afin de savoir exactement ce qui est inclus avant d'annoncer une protection.
- **Description :** le périmètre qualifié inclut interfaces, routes, API, propriétaires et responsabilités; tout chemin inconnu est exclu de la promesse jusqu'à contrôle.
- **Critères d'acceptation :**
  - **AC-US001-01** — Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée.
  - **AC-US001-02** — Étant donné un chemin d'accès direct non maîtrisé, lorsque la qualification est revue, alors ce chemin est déclaré hors couverture et l'application n'est pas présentée comme entièrement protégée.
- **Priorité :** MUST candidat — première tranche (M01).
- **État d'implémentation :** Non implémentée dans l'application; les inventaires sont documentaires.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** T13-01 prévu dans le cahier; aucune exécution de qualification d'une application cible n'a été établie. Références : `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md`, `Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/APPLICATION_PROFILE.md`.
- **Sprint associé :** S01/S02 dans l'historique de planification (non réputés exécutés); prérequis de S04/S09.
- **Dépendances :** mandat, propriétaire, définition de la cible et de ses chemins.
- **Tâches techniques :** modèle d'inventaire versionné; contrôle des routes et points d'entrée; preuve de revue/approbation.

#### US-002 — Faire approuver une opération de gestion d'accès
- **Guide de vérification Phase 3 :** [guide US-002](Verification-Guides/US-002.md).
- **Acteur :** demandeur, approbateur et opérateur mandatés.
- **User story :** En tant qu'opérateur, je veux n'exécuter qu'une opération demandée et approuvée par les rôles habilités afin d'empêcher une mutation hors mandat.
- **Description :** le processus conserve le sujet, l'objet, l'action et l'autorité; les rôles humains et leurs approbations ne sont pas simulés comme une séparation humaine prouvée.
- **Critères d'acceptation :**
  - **AC-US002-01** — Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage.
  - **AC-US002-02** — Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné.
- **Priorité :** MUST candidat — première tranche (M01/M06).
- **État d'implémentation :** Partiellement implémentée; un modèle d'ordre synthétique S06 existe, pas de workflow d'approbation utilisateur réel.
- **État de vérification :** Vérification partielle — non acceptée; tests S06 sur doubles seulement.
- **Preuves :** `app/lib/lifecycle/order.mjs`, `app/tests-s06/02-suspension.test.mjs` (refus/acceptation d'ordre modélisés), T13-02 prévu. Aucune séparation de deux personnes démontrée.
- **Sprint associé :** S01/S02 planifiés; cas S06 à double; usage réel conditionné au mandat.
- **Dépendances :** US-001, rôles et mandat explicite; événement d'ordre minimal accepté/refusé requis pour la traçabilité de cette opération. Le journal d'audit protégé complet US-017 reste requis avant la readiness opérationnelle, mais ne bloque pas le modèle d'ordre initial.
- **Tâches techniques :** spécifier format d'ordre et validations; relier l'approbation à des rôles individuels; journaliser sans secrets; interdire toute cible hors liste.

#### US-003 — Lier une identité individuelle et enrôler un compte
- **Guide de vérification Phase 3 :** [guide US-003](Verification-Guides/US-003.md).
- **Acteur :** utilisateur et administrateur habilité.
- **User story :** En tant qu'administrateur habilité, je veux rattacher une identité vérifiée à un compte individuel et l'enrôler après approbation afin d'éviter les doublons ou l'activation d'un mauvais destinataire.
- **Description :** le rapprochement utilise un identifiant stable et une preuve autorisée, pas l'adresse e-mail seule; invitations et activation ont un cycle de vie contrôlé.
- **Critères d'acceptation :**
  - **AC-US003-01** — Étant donné deux identités dont l'adresse e-mail coïncide, lorsque le rapprochement est ambigu, alors aucune liaison automatique n'est faite et le cas est suspendu/escaladé.
  - **AC-US003-02** — Étant donné une invitation valable destinée au compte attendu, lorsque le destinataire l'accepte après autorisation, alors seul ce compte est activé; invitation expirée, rejouée ou destinée à un autre sujet ne crée aucun accès.
- **Priorité :** MUST candidat — première tranche (M02).
- **État d'implémentation :** Partiellement implémentée; fixtures/utilisateurs labo et logique d'enrôlement S05 existent, mais pas le flux complet avec source client vérifiée.
- **État de vérification :** Vérification partielle — non acceptée; résultats S05 de doubles présents; S01–S05 non réputés exécutés.
- **Preuves :** `app/lib/mfa/enrolment.mjs`, `app/tests-s05/02-enrolement.test.mjs`, T13-03/04 prévus. Les tests actuels ne vérifient pas une source d'identité client réelle.
- **Sprint associé :** S01/S05 selon historique de planification; reprise de qualification à définir.
- **Dépendances :** US-002, source d'identité et politiques d'invitation.
- **Tâches techniques :** définir identifiant stable; stocker état/expiration/usage unique; produire parcours de preuve accessible; connecter l'activation au fournisseur choisi après qualification.

### EPIC-02 — Authentification et accès aux ressources

**Objectif :** fournir un accès protégé par un parcours de connexion adapté et faire appliquer les droits côté ressource.

#### US-004 — Authentifier un utilisateur ordinaire selon le risque
- **Guide de vérification Phase 3 :** [guide US-004](Verification-Guides/US-004.md).
- **Acteur :** utilisateur ordinaire.
- **User story :** En tant qu'utilisateur, je veux m'authentifier par une méthode adaptée à mon profil afin d'accéder uniquement aux fonctions qui me sont attribuées.
- **Description :** politique d'authentification déterminée par criticité, profil et appareil; politique inconnue n'accorde pas un accès au-delà de ce qui est vérifié.
- **Critères d'acceptation :**
  - **AC-US004-01** — Étant donné une politique de profil explicitement définie, lorsque l'utilisateur fournit une authentification conforme, alors une session authentifiée est créée sans lui accorder à elle seule des droits métier.
  - **AC-US004-02** — Étant donné une politique inconnue ou un échec d'authentification, lorsque l'utilisateur tente l'accès, alors l'accès est refusé sans révéler l'existence d'un autre compte.
- **Priorité :** MUST candidat — première tranche (M03).
- **État d'implémentation :** Partiellement implémentée; le login OIDC de laboratoire existe, mais les profils par criticité et une politique produit complète ne sont pas observés.
- **État de vérification :** Vérification partielle — non acceptée; tests S04 locaux, pas d'acceptation de sprint.
- **Preuves :** `app/server.mjs`, `app/lib/keycloak.mjs`, `app/tests/`; T13-06 prévu. L'intégration réelle a été ignorée dans la suite exécutée ici.
- **Sprint associé :** S04 planifié/historique; non réputé exécuté selon la baseline de cette mission.
- **Dépendances :** US-003, contrat de politique/profil d'authentification approuvé et US-006 pour la complétion end-to-end. La décision de profil est un prérequis à US-006; US-004 complet n'est pas un prérequis circulaire à l'intégration du protocole.
- **Tâches techniques :** définir les profils autorisés; séparer authentification et autorisation; préparer refus uniformes et preuves réelles OIDC.

#### US-005 — Protéger privilèges et actions sensibles par MFA résistante au phishing
- **Guide de vérification Phase 3 :** [guide US-005](Verification-Guides/US-005.md).
- **Acteur :** utilisateur privilégié et utilisateur réalisant une action sensible.
- **User story :** En tant qu'utilisateur privilégié, je veux produire une preuve d'authentification forte et suffisamment fraîche afin que l'accès privilégié ou l'action sensible ne repose pas sur un facteur faible.
- **Description :** appliquer une politique de MFA forte selon le profil; pas de bascule silencieuse vers OTP/SMS comme preuve équivalente.
- **Critères d'acceptation :**
  - **AC-US005-01** — Étant donné une action classée sensible, lorsque la preuve forte requise est absente, invalide ou trop ancienne, alors l'action est refusée.
  - **AC-US005-02** — Étant donné une cérémonie WebAuthn requise, lorsque la preuve est valide et satisfait l'exigence de vérification utilisateur définie, alors la décision est liée à l'action et à la session attendues.
  - **AC-US005-03** — Étant donné une indisponibilité du facteur, lorsque l'utilisateur demande une alternative, alors aucune désactivation globale de MFA ni substitution silencieuse par OTP n'est faite.
- **Priorité :** MUST candidat — première tranche (M03).
- **État d'implémentation :** Partiellement implémentée; modules WebAuthn/MFA et logique d'action sensible existent; parcours cible et support d'appareils restent incomplets.
- **État de vérification :** Vérification partielle — non acceptée; 45/51 tests S05 passés ici, 6 ignorés; preuves navigateur historiques non requalifiées en exécution de sprint.
- **Preuves :** `app/lib/mfa/`, `app/tests-s05/03-action-sensible.test.mjs`, `app/tests-s05/`; T13-05 prévu. Aucune compatibilité physique généralisée n'est prouvée.
- **Sprint associé :** S05 planifié/historique; l'acceptation S05 n'est pas présumée.
- **Dépendances :** US-003, US-004, choix facteur/politique et appareils à qualifier.
- **Tâches techniques :** intégrer le facteur au flux retenu; assurer challenge à usage unique/fraîcheur; vérifier UX et erreur de cérémonie; fournir instrumentation sans données sensibles.

#### US-006 — Se connecter à un IdP par un flux OIDC lié à la transaction
- **Guide de vérification Phase 3 :** [guide US-006](Verification-Guides/US-006.md).
- **Acteur :** utilisateur et propriétaire de l'application RP.
- **User story :** En tant qu'utilisateur, je veux être redirigé vers l'IdP approuvé puis revenir à la bonne application afin d'ouvrir une session liée à ma demande de connexion.
- **Description :** profil OIDC Code + PKCE S256 du prototype; valider l'émetteur, l'audience, la signature, l'état, le nonce, le redirect et l'expiration selon le contrat.
- **Critères d'acceptation :**
  - **AC-US006-01** — Étant donné une transaction OIDC valide, lorsque le code revient sur le callback attendu et que les paramètres/jetons sont valides, alors une session est créée pour le sujet attendu.
  - **AC-US006-02** — Étant donné state/nonce/issuer/audience/signature/redirect incorrect, expiré ou rejoué, lorsque le callback est traité, alors aucune session n'est accordée.
  - **AC-US006-03** — Étant donné une URL ou un host non approuvé, lorsque la redirection est évaluée, alors aucun open redirect ni substitution de destination n'est accepté.
- **Priorité :** MUST candidat — première tranche si OIDC est confirmé pour la cible; sinon profil équivalent documenté.
- **État d'implémentation :** Implémentée pour le profil BFF labo observé (`app/lib/keycloak.mjs` et routes Express); ne signifie pas interopérabilité client générale.
- **État de vérification :** Vérification partielle — non acceptée; tests S04 exécutés ici avec 24 pass/2 skip, intégration réelle ignorée. Preuve Windows historique 22/22 décrite mais non rejouée ici.
- **Preuves :** `app/lib/oidc.mjs`, `app/lib/keycloak.mjs`, `app/tests/01-oidc-transaction.test.mjs`, `app/tests/02-token-validation.test.mjs`, `app/tests/06-real-integration.test.mjs`; T13-16 prévu.
- **Sprint associé :** S04 planifié/historique; dépend de la qualification P09.
- **Dépendances :** US-003, contrat de politique/profil d'authentification de base approuvé (prérequis extrait d'US-004), configuration client OIDC et secrets correctement provisionnés. La fermeture end-to-end d'US-004 s'appuie ensuite sur cette intégration.
- **Tâches techniques :** conserver validation stricte; compléter tests réels sur l'IdP autorisé; documenter versions/redirect; ne pas exécuter setup sur des comptes non ciblés.

#### US-007 — Autoriser chaque requête côté ressource et bloquer les contournements
- **Guide de vérification Phase 3 :** [guide US-007](Verification-Guides/US-007.md).
- **Acteur :** utilisateur et propriétaire de ressource/API.
- **User story :** En tant que propriétaire d'API, je veux que les droits soient vérifiés sur chaque requête côté serveur afin qu'une identité connectée ne puisse pas agir au-delà de ses permissions.
- **Description :** différencier rôle, ressource et action; protéger chemins directs, en-têtes d'identité et types/audiences de jeton selon l'architecture réellement retenue.
- **Critères d'acceptation :**
  - **AC-US007-01** — Étant donné une session sans rôle requis ou un objet hors périmètre, lorsque la ressource est demandée, alors l'API refuse l'action.
  - **AC-US007-02** — Étant donné un jeton de mauvais type, mauvaise audience, expiré ou invalide, lorsque l'API le reçoit, alors il est refusé.
  - **AC-US007-03** — Étant donné un en-tête d'identité falsifié ou une voie directe non autorisée, lorsque la requête atteint la ressource, alors aucune identité n'est accordée par simple confiance à cet en-tête.
- **Priorité :** MUST candidat — première tranche (M06/M07).
- **État d'implémentation :** Implémentée dans l'API de démonstration `/api/notes` et dans le guard `canAccess`; les autorisations métier client restent hors prototype.
- **État de vérification :** Vérification partielle — non acceptée; tests d'autorisation/token passés au niveau local; aucune application cliente réelle ni tous chemins directs qualifiés.
- **Preuves :** `app/lib/authz.mjs`, `app/server.mjs`, `app/tests/04-authz-dependency.test.mjs`, `app/tests/02-token-validation.test.mjs`; T13-14/17/36 prévus.
- **Sprint associé :** S04, avec exigences transversales S01/S02.
- **Dépendances :** US-001, US-006 et définition de la ressource.
- **Tâches techniques :** inventorier routes; vérifier permissions sur actions/objets; valider les claims de jeton; assurer protection API directe.

### EPIC-03 — Sessions et preuve fraîche

**Objectif :** maîtriser la session locale du RP, les cookies, la CSRF, la déconnexion précise et la fraîcheur des actions.

#### US-008 — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions
- **Guide de vérification Phase 3 :** [guide US-008](Verification-Guides/US-008.md).
- **Acteur :** utilisateur.
- **User story :** En tant qu'utilisateur, je veux fermer ma session sur l'application et comprendre sa portée afin que le navigateur ne conserve pas un accès local non voulu.
- **Description :** session opaque serveur, rotation après authentification, cookie protégé, CSRF pour mutation; déconnexion locale distincte de la session IdP/autres RP.
- **Critères d'acceptation :**
  - **AC-US008-01** — Étant donné une authentification réussie, lorsque la session est établie, alors son identifiant est renouvelé et le navigateur ne reçoit pas les jetons OIDC.
  - **AC-US008-02** — Étant donné une mutation protégée, lorsque le jeton CSRF manque ou est invalide, alors la mutation est refusée.
  - **AC-US008-03** — Étant donné un logout local, lorsque la session RP est invalidée, alors le cookie rejoué est refusé et l'interface ne prétend pas que l'IdP ou les autres RP sont déconnectés sans observation.
- **Priorité :** MUST candidat — première tranche (M08).
- **État d'implémentation :** Implémentée pour les sessions du BFF local; logout fédéré/global non implémenté et hors du périmètre actuel.
- **État de vérification :** Vérification partielle — non acceptée; tests S04 locaux, intégration OIDC ignorée ici.
- **Preuves :** `app/lib/session.mjs`, `app/lib/csrf.mjs`, `app/server.mjs`, `app/tests/03-session-csrf.test.mjs`; T13-18/19 prévus.
- **Sprint associé :** S04 planifié/historique; S09 pour l'interface produit prévue.
- **Dépendances :** US-006, US-007.
- **Tâches techniques :** définir durées par politique; tests de rejeu/expiration au niveau réel; préciser les messages de portée de logout.

#### US-009 — Exiger une preuve fraîche pour une action sensible
- **Guide de vérification Phase 3 :** [guide US-009](Verification-Guides/US-009.md).
- **Acteur :** utilisateur privilégié ou demandeur d'action sensible.
- **User story :** En tant qu'utilisateur, je veux réauthentifier une preuve forte pour une action sensible afin qu'une ancienne session ou un rafraîchissement silencieux ne suffise pas.
- **Description :** l'âge, le type et le lien à l'action de la preuve sont déterminés par une politique approuvée; aucune durée métier n'est inventée dans ce backlog.
- **Critères d'acceptation :**
  - **AC-US009-01** — Étant donné une preuve fraîche conforme à la politique et liée à l'action demandée, lorsque l'action est évaluée, alors elle peut être autorisée sous réserve des autres droits.
  - **AC-US009-02** — Étant donné une preuve absente, ancienne ou remplacée seulement par un refresh silencieux, lorsque l'action est demandée, alors elle est refusée.
- **Priorité :** MUST candidat — première tranche (M03).
- **État d'implémentation :** Partiellement implémentée dans les modèles MFA S05; paramètres et parcours réel restent à valider.
- **État de vérification :** Vérification partielle — non acceptée; tests de logique S05 passés ici, pas d'acceptation sprint.
- **Preuves :** `app/lib/mfa/sensitive-action.mjs`, `app/tests-s05/03-action-sensible.test.mjs`; T13-20 prévu.
- **Sprint associé :** S05 planifié/historique.
- **Dépendances :** US-005, US-008, politique de fraîcheur à approuver.
- **Tâches techniques :** associer la preuve à l'opération; obtenir claim/événement adéquat du fournisseur; déterminer paramètre de fraîcheur avec le décideur.

### EPIC-04 — Récupération et accès d'urgence

**Objectif :** permettre une reprise contrôlée sans faciliter l'usurpation ni créer un chemin de contournement.

#### US-010 — Récupérer un compte avec preuve indépendante et double contrôle
- **Guide de vérification Phase 3 :** [guide US-010](Verification-Guides/US-010.md).
- **Acteur :** utilisateur ayant perdu l'accès et approbateur habilité.
- **User story :** En tant qu'utilisateur ayant perdu un facteur, je veux une procédure de récupération vérifiée afin de retrouver l'accès sans qu'un tiers puisse usurper mon identité.
- **Description :** preuve indépendante et approbateur distinct pour une reprise sensible; un nouveau contact fourni par le demandeur n'est pas preuve indépendante.
- **Critères d'acceptation :**
  - **AC-US010-01** — Étant donné une preuve indépendante insuffisante ou absente, lorsque la récupération est demandée, alors le dossier reste suspendu/refusé et aucun facteur n'est remplacé.
  - **AC-US010-02** — Étant donné que l'initiateur et approbateur sont le même compte (même ou autre session), lorsque la reprise est approuvée, alors elle est refusée.
  - **AC-US010-03** — Étant donné preuve suffisante et approbateur distinct mandaté, lorsque les étapes sont achevées, alors la reprise autorisée est tracée sans exposer le facteur.
- **Priorité :** MUST candidat — première tranche (M04).
- **État d'implémentation :** Partiellement implémentée en logique et simulation; pas de vérification humaine réelle ni flux de preuve client.
- **État de vérification :** Vérification partielle — non acceptée; tests à doubles S05 réussis ici; aucun contrôle humain indépendant démontré.
- **Preuves :** `app/lib/mfa/recovery.mjs`, `app/tests-s05/04-recuperation.test.mjs`, `app/fixtures/s05-policy.json`; T13-08 prévu.
- **Sprint associé :** S05 planifié/historique; S11 exploitation future.
- **Dépendances :** US-002, US-003, US-005.
- **Tâches techniques :** définir preuve autorisée et canaux; distinguer rôles/personnes; journaliser transitions; essais négatifs et opérateur habilité.

#### US-011 — Retirer un facteur perdu et notifier l'utilisateur
- **Guide de vérification Phase 3 :** [guide US-011](Verification-Guides/US-011.md).
- **Acteur :** utilisateur et opérateur habilité.
- **User story :** En tant qu'utilisateur ayant perdu son facteur, je veux que le facteur soit retiré et que le changement soit notifié afin d'empêcher sa réutilisation et de connaître l'état de mon compte.
- **Description :** le retrait d'un facteur n'est pas assimilé à la fin des sessions, copies synchronisées ou jetons.
- **Critères d'acceptation :**
  - **AC-US011-01** — Étant donné un facteur perdu confirmé, lorsque le retrait est autorisé, alors ce facteur n'est plus accepté par le mécanisme d'authentification.
  - **AC-US011-02** — Étant donné une notification impossible, lorsque le changement est enregistré, alors l'échec est tracé et escaladé; le système ne prétend pas que la notification a abouti.
- **Priorité :** MUST candidat — première tranche (M04).
- **État d'implémentation :** Partiellement implémentée en modèle et notification simulée; aucun canal réel n'est configuré.
- **État de vérification :** Vérification partielle — non acceptée; tests S05 sont des doubles/simulations.
- **Preuves :** `app/lib/mfa/lifecycle.mjs`, `app/lib/mfa/recovery.mjs`, `app/tests-s05/05-cycle-vie.test.mjs`; T13-09 prévu.
- **Sprint associé :** S05; retrait d'accès global en S06.
- **Dépendances :** US-005, US-010, choix de notification et propriétaire du canal.
- **Tâches techniques :** distinguer retrait du facteur et révocation des sessions; connecter un canal uniquement après autorisation; prévoir échec/relance et trace.

#### US-012 — Utiliser un accès d'urgence séparé et contrôlé
- **Guide de vérification Phase 3 :** [guide US-012](Verification-Guides/US-012.md).
- **Acteur :** opérateur de secours habilité.
- **User story :** En tant qu'opérateur, je veux un accès d'urgence séparé et fortement authentifié afin de répondre à une panne sans contourner les contrôles ordinaires.
- **Description :** le canal d'urgence doit être indépendant de la dépendance défaillante, surveillé et gouverné; aucun accès d'urgence n'est supposé exister.
- **Critères d'acceptation :**
  - **AC-US012-01** — Étant donné l'indisponibilité de la dépendance concernée, lorsque l'accès d'urgence est invoqué par un rôle autorisé, alors il utilise une preuve distincte et produit une trace vérifiable.
  - **AC-US012-02** — Étant donné un rôle, une preuve ou une approbation insuffisante, lorsque l'accès d'urgence est tenté, alors il est refusé.
- **Priorité :** MUST candidat pour toute application où l'analyse de risque le rend nécessaire; sinon décision de non-applicabilité motivée. M04.
- **État d'implémentation :** Non implémentée.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-10/T13-10; aucun mécanisme ou exercice d'urgence observé.
- **Sprint associé :** S02/S08/S11 selon la qualification et l'exploitation.
- **Dépendances :** US-002, US-016, analyse d'impact et responsabilités.
- **Tâches techniques :** déterminer canal indépendant; contrôler les rôles; définir journal et exercices; aucun mécanisme de contournement implicite.

### EPIC-05 — Suspension, retrait, droits et administration

**Objectif :** empêcher les nouvelles connexions, mettre à jour les droits et mesurer le résultat séparément sur chaque cible autorisée.

#### US-013 — Suspendre un compte fictif afin de bloquer les nouvelles connexions
- **Guide de vérification Phase 3 :** [guide US-013](Verification-Guides/US-013.md).
- **Acteur :** administrateur IdP mandaté.
- **User story :** En tant qu'administrateur habilité, je veux suspendre réversiblement un compte ciblé afin qu'il ne puisse plus démarrer de nouvelle authentification.
- **Description :** dans les travaux S06 actuels, le seul compte de laboratoire autorisé est `revoke-target.lab`; suspension réversible; aucun compte S05/admin ne doit être touché.
- **Critères d'acceptation :**
  - **AC-US013-01** — Étant donné un ordre autorisé et le compte cible vérifié, lorsque l'état est passé à désactivé, alors une nouvelle authentification réelle contre l'IdP de test est refusée.
  - **AC-US013-02** — Étant donné une nouvelle connexion refusée, lorsque les sessions existantes sont examinées, alors leur état est mesuré séparément et n'est pas déclaré fermé par extrapolation.
  - **AC-US013-03** — Étant donné la fin de la mesure, lorsque le mandat prévoit la restauration, alors le même compte est réactivé et son état initial vérifié; aucune suppression n'est faite.
- **Priorité :** MUST candidat — première tranche (M05).
- **État d'implémentation :** Partiellement implémentée en modèle pur; pas d'appel Admin Keycloak réel depuis S06.
- **État de vérification :** Vérification partielle — non acceptée; test S06 double; compte réel Windows rapporté préparé, non réinspecté par l'agent.
- **Preuves :** `app/lib/lifecycle/suspension.mjs`, `app/tests-s06/02-suspension.test.mjs`; T13-11 prévu. Aucun essai de désactivation réelle.
- **Sprint associé :** S06 planifié, non clôturé.
- **Dépendances :** US-002, US-003, client IdP configuré, compte fictif dédié.
- **Tâches techniques :** test-first d'intégration; adapter limité au compte cible; instrumentation t0/t1/t2; restauration contrôlée.

#### US-014 — Mesurer le retrait d'accès séparément par cible
- **Guide de vérification Phase 3 :** [guide US-014](Verification-Guides/US-014.md).
- **Acteur :** responsable de retrait / opérateur.
- **User story :** En tant que responsable, je veux connaître le résultat du retrait sur chaque cible incluse afin de ne pas annoncer une révocation globale lorsqu'une cible n'a pas été observée.
- **Description :** inclure les cibles réellement dans le périmètre; t0 à t4, dernière acceptation, premier refus stable, cadence et incertitude. C4 `/api/notes` est une conséquence observée de C1 (session BFF), non une cible indépendante selon Q1 documentée.
- **Critères d'acceptation :**
  - **AC-US014-01** — Étant donné un ordre autorisé horodaté t0, lorsque chaque cible répond aux sondes prévues, alors les résultats et bornes d'observation sont enregistrés par cible, séparément.
  - **AC-US014-02** — Étant donné une cible inaccessible ou non testée, lorsque le bilan est produit, alors cette cible est `INCONNU`/`BLOCKED` selon la cause et aucun succès global n'est revendiqué.
  - **AC-US014-03** — Étant donné aucun seuil métier approuvé, lorsque le résultat technique est publié, alors aucune conclusion d'acceptation métier ou délai garanti n'est produite.
- **Priorité :** MUST candidat — première tranche (M05).
- **État d'implémentation :** Partiellement implémentée dans l'outil de mesure synthétique; aucune sonde intégrée au BFF/IdP réel.
- **État de vérification :** Vérification partielle — non acceptée; tests S06 de modèle passent; intégration réelle absente.
- **Preuves :** `app/lib/lifecycle/measure.mjs`, `app/tests-s06/06-mesure.test.mjs`, `app/fixtures/s06-contract.json`; T13-12 prévu.
- **Sprint associé :** S06; bilan à transmettre à S06.5.
- **Dépendances :** US-001, US-013, US-008 et protocole commun de mesure par cible. Les observations de retrait produites par US-015 alimentent l'agrégation d'US-014; la définition du protocole ne dépend pas de la clôture d'US-015.
- **Tâches techniques :** écrire test d'intégration avant comportement; conserver horodatages redacted; fixer cadence d'observation autorisée; instrumenter chaque cible sans endpoint admin navigateur.

#### US-015 — Réévaluer les droits après retrait d'un rôle
- **Guide de vérification Phase 3 :** [guide US-015](Verification-Guides/US-015.md).
- **Acteur :** utilisateur et propriétaire d'une ressource.
- **User story :** En tant que propriétaire d'une ressource, je veux que le retrait d'un rôle soit évalué avec les sessions et jetons déjà émis afin de connaître la fenêtre pendant laquelle un droit obsolète peut encore fonctionner.
- **Description :** le résultat de démonstration attendu peut être un écart : le BFF actuel conserve un instantané des rôles dans la session; le backlog exige de mesurer et de rendre visible l'accès résiduel, non de le masquer.
- **Critères d'acceptation :**
  - **AC-US015-01** — Étant donné une session BFF existante avec `writer`, lorsque le rôle est retiré côté IdP, alors l'accès à l'API est essayé sur la session existante et le résultat observé est reporté sans présumer le refus instantané.
  - **AC-US015-02** — Étant donné une nouvelle session après le retrait, lorsque l'utilisateur demande une ressource nécessitant le rôle, alors le résultat de nouvelle autorisation est observé séparément.
  - **AC-US015-03** — Étant donné aucun refus stable dans la fenêtre, lorsque la mesure est close, alors le délai reste INCONNU/non borné et l'écart reste visible.
- **Priorité :** MUST candidat — première tranche (M05/M06).
- **État d'implémentation :** Partiellement implémentée en transformations synthétiques; comportement réel attendu non raccordé.
- **État de vérification :** Vérification partielle — non acceptée; tests modélisés codent l'accès résiduel; pas de mesure réelle.
- **Preuves :** `app/lib/lifecycle/withdrawal.mjs`, `app/tests-s06/03-retrait-droits.test.mjs`; T13-13 prévu.
- **Sprint associé :** S06.
- **Dépendances :** US-007, US-008 et protocole commun de mesure par cible. US-015 produit les observations session existante/nouvelle qui alimentent US-014; il n'attend pas la clôture de l'agrégation US-014.
- **Tâches techniques :** test-first réel; tracer rôle avant/après; tester session vivante et nouvelle session; ne pas modifier le contrôle en cours de mesure.

#### US-016 — Administrer des comptes individuels et des rôles limités
- **Guide de vérification Phase 3 :** [guide US-016](Verification-Guides/US-016.md).
- **Acteur :** administrateur habilité et approbateur.
- **User story :** En tant que responsable sécurité, je veux des comptes d'administration individuels et des rôles limités afin que les changements sensibles nécessitent une autorité démontrable.
- **Description :** séparation entre comptes d'administration, utilisateurs et propriétaires de droits métier; décisions d'approbation et limites documentées.
- **Critères d'acceptation :**
  - **AC-US016-01** — Étant donné un opérateur non habilité, lorsque celui-ci tente de créer, élever ou modifier un compte, alors l'opération est refusée et tracée.
  - **AC-US016-02** — Étant donné une opération sensible nécessitant approbation, lorsque l'approbateur est absent ou non distinct selon la politique, alors l'opération n'est pas exécutée.
- **Priorité :** MUST candidat — première tranche (M06).
- **État d'implémentation :** Non implémentée comme workflow d'administration produit; la console Keycloak est l'outil admin du banc.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-15/T13-15; aucune console d'administration EM AUTH ou séparation humaine vérifiée.
- **Sprint associé :** S01/S02 pour gouvernance, S09 pour interface candidate, S11 pour exploitation.
- **Dépendances :** US-002, US-013, politique d'administration et responsabilités.
- **Tâches techniques :** définir matrice de rôles; isoler privilèges d'opérateur; prévoir audit et tests négatifs; ne pas transformer le compte admin temporaire du laboratoire en solution produit.

### EPIC-06 — Journaux, incidents, panne et exploitation

**Objectif :** rendre les opérations sensibles observables et permettre une exploitation/reprise encadrée.

#### US-017 — Consulter une trace d'audit minimale et protégée
- **Guide de vérification Phase 3 :** [guide US-017](Verification-Guides/US-017.md).
- **Acteur :** opérateur d'audit habilité.
- **User story :** En tant qu'opérateur habilité, je veux consulter qui a effectué quelle action, sur quelle cible, quand et avec quel résultat afin de vérifier les changements sans exposer de secrets.
- **Description :** minimiser les événements et les champs; limiter lecture/modification/rétention; horodatage et pertes de collecte visibles.
- **Critères d'acceptation :**
  - **AC-US017-01** — Étant donné une opération sensible, lorsque l'événement est journalisé, alors acteur, type, cible, horodatage et résultat sont conservés sans mot de passe, code, cookie, jeton ou secret.
  - **AC-US017-02** — Étant donné un rôle non autorisé, lorsque le journal est consulté ou modifié, alors l'accès est refusé et l'essai est lui-même signalé conformément à la politique.
- **Priorité :** MUST candidat — première tranche (M09).
- **État d'implémentation :** Non implémentée comme journal d'audit produit; journaux de développement ne constituent pas un audit contrôlé.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-22/23, T13-22/23 prévus; S06 modèle d'expurgation testé mais non système de logs.
- **Sprint associé :** S02/S07/S11 selon dépendances; S06 fournit des critères d'expurgation.
- **Dépendances :** US-002, US-014 et politique de conservation.
- **Tâches techniques :** définir événement/schémas minimaux; contrôler accès; tests de canaris secrets et suppression/altération; définir rétention avec responsable.

#### US-018 — Qualifier et escalader un incident
- **Guide de vérification Phase 3 :** [guide US-018](Verification-Guides/US-018.md).
- **Acteur :** opérateur, responsable sécurité et décideur autorisé.
- **User story :** En tant qu'opérateur, je veux qualifier un incident et transmettre une preuve expurgée au bon responsable afin de permettre une réponse sans inventer d'obligation ni divulguer de secret.
- **Description :** l'acteur, le canal, la conservation et les délais dépendent du contrat et des obligations effectivement applicables.
- **Critères d'acceptation :**
  - **AC-US018-01** — Étant donné un incident fictif, lorsque l'opérateur le qualifie, alors l'événement, la cible, les éléments expurgés et la décision sont conservés avec accès limité.
  - **AC-US018-02** — Étant donné un acteur ou délai réglementaire inconnu, lorsque l'escalade est nécessaire, alors le système n'invente aucune notification ni échéance et dirige le cas vers le responsable identifié.
- **Priorité :** MUST candidat — première tranche avant service réel (M09).
- **État d'implémentation :** Non implémentée.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-35/T13-35; documentation cible seulement.
- **Sprint associé :** S02/S08/S11.
- **Dépendances :** US-017, responsabilités contractuelles et données de traitement.
- **Tâches techniques :** définir classification autorisée; intégrer canal d'escalade seulement après attribution; exercice fictif et vérification d'expurgation.

#### US-019 — Refuser une action sensible lorsque son état ne peut être vérifié
- **Guide de vérification Phase 3 :** [guide US-019](Verification-Guides/US-019.md).
- **Acteur :** utilisateur et opérateur.
- **User story :** En tant qu'utilisateur, je veux que l'action sensible soit refusée quand le système ne peut vérifier l'état nécessaire afin d'éviter qu'une panne devienne un contournement.
- **Description :** séparer refus fonctionnel, indisponibilité technique, état INCONNU et panne BLOCKED; ne pas désactiver MFA globalement.
- **Critères d'acceptation :**
  - **AC-US019-01** — Étant donné un contrôle d'état requis indisponible, lorsque l'action sensible est demandée, alors l'action est refusée avec une indication utilisable et un verdict technique distinct.
  - **AC-US019-02** — Étant donné que la panne ou l'état n'a pas été observé, lorsque le bilan est produit, alors le résultat est BLOCKED/INCONNU selon la cause et jamais compté comme PASS.
- **Priorité :** MUST candidat — première tranche (M08).
- **État d'implémentation :** Partiellement implémentée dans les décisions logiques et modèles fail-closed; pas démontrée dans toutes les intégrations réelles.
- **État de vérification :** Vérification partielle — non acceptée; S06 double distingue panne/INCONNU; aucun test de panne réelle n'est autorisé dans S06 actuel.
- **Preuves :** `app/lib/lifecycle/measure.mjs`, `app/tests-s06/06-mesure.test.mjs`, tests négatifs S04/S05; T13-21 prévu.
- **Sprint associé :** S02/S06/S08.
- **Dépendances :** US-005, US-014, politique d'action et de panne.
- **Tâches techniques :** traduire états techniques en résultats; tester défaut sûr avec doubles; intégrer dans une route de laboratoire sans provoquer de panne.

#### US-020 — Sauvegarder et restaurer sans réactiver un accès retiré
- **Guide de vérification Phase 3 :** [guide US-020](Verification-Guides/US-020.md).
- **Acteur :** opérateur de service.
- **User story :** En tant qu'opérateur, je veux restaurer une sauvegarde isolée puis réconcilier les retraits postérieurs afin qu'une restauration ne ressuscite pas un compte, un facteur ou une session désactivés.
- **Description :** copies protégées, accès limité, version et point de restauration connus; réconciliation avant remise en service.
- **Critères d'acceptation :**
  - **AC-US020-01** — Étant donné une sauvegarde autorisée, lorsque la restauration est répétée en environnement isolé, alors l'intégrité et le résultat sont vérifiés sans modifier la production ou un système réel.
  - **AC-US020-02** — Étant donné un retrait postérieur au point de sauvegarde, lorsque l'environnement restauré est évalué avant ouverture, alors le retrait est réconcilié et l'accès reste fermé tant que l'état est inconnu.
- **Priorité :** MUST candidat avant service réel (M11).
- **État d'implémentation :** Non implémentée dans l'app; le volume PostgreSQL du banc est conservé, ce qui n'est pas un exercice de backup/restore.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-26/27, T13-26/27; aucune restauration S06 observée.
- **Sprint associé :** S08 prévu, non réputé exécuté.
- **Dépendances :** US-013 à US-017, définition de rétention et de conservation.
- **Tâches techniques :** concevoir sauvegarde séparée/chiffrée; restauration isolée; générer journal de retraits; vérifier réconciliation avant ouverture.

#### US-021 — Obtenir un relais de support et d'escalade
- **Guide de vérification Phase 3 :** [guide US-021](Verification-Guides/US-021.md).
- **Acteur :** utilisateur et propriétaire du service.
- **User story :** En tant qu'utilisateur bloqué, je veux une voie d'assistance et un opérateur de relais identifiés afin qu'un refus ou incident puisse être traité sans contournement.
- **Description :** opérateur, suppléant, canaux, horaires et couverture sont établis par organisation et contrat; aucune personne ou permanence n'est supposée.
- **Critères d'acceptation :**
  - **AC-US021-01** — Étant donné un cas nécessitant une assistance, lorsque l'utilisateur suit le canal documenté, alors le destinataire et les responsabilités sont identifiés.
  - **AC-US021-02** — Étant donné l'absence de relais habilité, lorsque le service ne peut poursuivre sûrement, alors la capacité est signalée indisponible plutôt que de confier l'opération à un acteur non autorisé.
- **Priorité :** MUST candidat avant service réel (M11/M12).
- **État d'implémentation :** Non implémentée opérationnellement; documents proposent des responsabilités, aucun support n'est contracté.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-28/T13-28; aucun exercice de relais réel.
- **Sprint associé :** S08/S11.
- **Dépendances :** US-018, décideurs et canaux désignés.
- **Tâches techniques :** définir annuaire/canaux; écrire procédures; tester un relais fictif avec acteurs autorisés.

#### US-022 — Mesurer et convenir des objectifs de service
- **Guide de vérification Phase 3 :** [guide US-022](Verification-Guides/US-022.md).
- **Acteur :** décideur métier et opérateur.
- **User story :** En tant que décideur, je veux définir des indicateurs et seuils de service par fonction avant la mise en service afin d'évaluer les résultats sans supposer une garantie non convenue.
- **Description :** SLI/SLO/SLA et RTO/RPO sont définis par périmètre et BIA; aucun seuil n'est présentement inventé.
- **Critères d'acceptation :**
  - **AC-US022-01** — Étant donné chaque fonction critique, lorsque le service est proposé pour usage réel, alors indicateur, méthode, fenêtre, responsable et seuil convenu sont documentés.
  - **AC-US022-02** — Étant donné un seuil absent, lorsque les mesures sont présentées, alors la conclusion métier reste INCONNUE et aucun SLA n'est annoncé.
- **Priorité :** MUST avant service réel (M11).
- **État d'implémentation :** Non implémentée (pas de valeurs ou mesures contractées).
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-29/T13-29; Q4 S06 confirme aucun seuil a priori.
- **Sprint associé :** S02, S06 (mesure de laboratoire sans seuil métier), S11.
- **Dépendances :** US-014, BIA, propriétaire métier.
- **Tâches techniques :** définir indicateurs et instrumentation après décision; séparer paramètre d'observation et seuil d'acceptation.

#### US-029 — Maintenir les dépendances et la chaîne logicielle
- **Guide de vérification Phase 3 :** [guide US-029](Verification-Guides/US-029.md).
- **Acteur :** mainteneur et responsable de livraison.
- **User story :** En tant que mainteneur, je veux connaître les versions, licences et vulnérabilités des composants et appliquer un cycle de correction afin d'éviter de livrer un composant non pris en charge ou à risque non arbitré.
- **Description :** inventaire et veille, traitement des avis, version corrigée, exceptions documentées et re-tests; ne pas confondre scan ponctuel et processus continu.
- **Critères d'acceptation :**
  - **AC-US029-01** — Étant donné un candidat livré, lorsque les dépendances sont contrôlées, alors versions, licence et advisories sont associés au build et les éléments bloquants ont un correctif ou une exception autorisée.
  - **AC-US029-02** — Étant donné une mise à jour de dépendance, lorsque le changement est intégré, alors les tests concernés et l'inventaire sont rejoués et versionnés.
- **Priorité :** MUST candidat avant service réel (M11); livraison de contrôles CI selon décision de gouvernance.
- **État d'implémentation :** Partiellement implémentée : lockfiles, versions épinglées et workflow manuel existent; suivi/contrôle continu et CI automatique non démontrés.
- **État de vérification :** Vérification partielle — non acceptée; `npm audit` 0 vulnérabilité signalée dans cette session; un scan ponctuel n'est pas veille.
- **Preuves :** `app/package-lock.json`, `bench/compose.yaml`, `.github/workflows/ci.yml`, `Blueprint/Documentation/07-ENGINEERING/SECURE_ENGINEERING_CI.md`; REQ-13-34/T13-34.
- **Sprint associé :** S03/S07 selon roadmap indicative.
- **Dépendances :** tout composant livré; politique de patch et responsable.
- **Tâches techniques :** réexaminer déclencheurs CI sans supposer facturation résolue; inventorier licences/advisories; définir seuils de blocage avec approbateur.

### EPIC-07 — Données, minimisation et inclusion

**Objectif :** maîtriser les données et proposer des parcours accessibles sans affaiblir les contrôles.

#### US-023 — Qualifier les finalités et transferts avant les données réelles
- **Guide de vérification Phase 3 :** [guide US-023](Verification-Guides/US-023.md).
- **Acteur :** responsable de traitement et responsable conformité habilité.
- **User story :** En tant que responsable de traitement, je veux documenter les finalités, catégories, acteurs, lieux et transferts afin de décider si un traitement réel est autorisé.
- **Description :** aucune conformité juridique ne découle de l'architecture; traitement réel bloqué tant que les éléments applicables restent inconnus.
- **Critères d'acceptation :**
  - **AC-US023-01** — Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés.
  - **AC-US023-02** — Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé.
- **Priorité :** MUST avant tout traitement réel (M10).
- **État d'implémentation :** Non implémentée dans le produit; analyse documentaire seulement.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-24/T13-24 et P03; aucun flux client réel observé.
- **Sprint associé :** S02/S10+ selon qualification; aucun pilote présumé.
- **Dépendances :** US-001, décideur légal/responsable de traitement.
- **Tâches techniques :** registre de flux; minimisation; revue des transferts et contrats avec responsable compétent.

#### US-024 — Traiter les demandes et minimiser les données
- **Guide de vérification Phase 3 :** [guide US-024](Verification-Guides/US-024.md).
- **Acteur :** personne concernée et responsable de traitement.
- **User story :** En tant que personne concernée, je veux que seules les données nécessaires soient collectées et qu'un canal compétent reçoive ma demande afin qu'elle soit traitée sans divulgation indue.
- **Description :** vérifier l'identité et le rôle de la personne; le système n'invente ni délai ni procédure légale.
- **Critères d'acceptation :**
  - **AC-US024-01** — Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus.
  - **AC-US024-02** — Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données.
- **Priorité :** MUST candidat — première tranche (M10).
- **État d'implémentation :** Non implémentée comme parcours de produit.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-25/T13-25; documents de minimisation, aucun endpoint/flux de demandes observé.
- **Sprint associé :** S02/S09/S11 selon périmètre.
- **Dépendances :** US-023, canal et rôles du responsable.
- **Tâches techniques :** inventaire des champs; procédure de transmission; tests de rôle et de rétention.

#### US-025 — Utiliser des parcours en français et accessibles
- **Guide de vérification Phase 3 :** [guide US-025](Verification-Guides/US-025.md).
- **Acteur :** utilisateur, y compris personne utilisant une technologie d'assistance.
- **User story :** En tant qu'utilisateur, je veux comprendre les parcours et obtenir une assistance accessible en français afin d'utiliser la sécurité sans devoir la contourner.
- **Description :** tester clavier, lecteur d'écran, zoom/appareils et parcours sensibles; WCAG 2.2 est une cible de référence, pas une conformité annoncée.
- **Critères d'acceptation :**
  - **AC-US025-01** — Étant donné les parcours critiques, lorsque l'utilisateur navigue au clavier et avec les technologies retenues, alors les contrôles, erreurs et actions sont identifiables et utilisables.
  - **AC-US025-02** — Étant donné un obstacle, lorsque l'utilisateur demande de l'aide, alors une alternative sûre et accessible existe sans désactiver un contrôle essentiel.
- **Priorité :** MUST candidat — première tranche (M12).
- **État d'implémentation :** Partiellement implémentée (textes/écrans de laboratoire français); interface cible et audit accessibilité non observés.
- **État de vérification :** Vérification partielle — non acceptée; tests logiques d'assistance ne démontrent pas conformité visuelle ou assistive.
- **Preuves :** `app/lab/s05-lab.mjs`, `Blueprint/Documentation/05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md`, REQ-13-30/T13-30.
- **Sprint associé :** S09 pour UX/interface; dépendances sécurité avant cela.
- **Dépendances :** US-004, US-005, US-010, choix de canaux/accessibilité.
- **Tâches techniques :** auditer routes et états; essais clavier/lecteur sur UI cible; vérifier pages Keycloak et aides.

#### US-026 — Protéger les données sur un poste partagé
- **Guide de vérification Phase 3 :** [guide US-026](Verification-Guides/US-026.md).
- **Acteur :** utilisateur d'un équipement partagé.
- **User story :** En tant qu'utilisateur d'un poste partagé, je veux terminer ma session et ne pas exposer les informations de l'utilisateur précédent afin de réduire le risque de réutilisation ou de fuite.
- **Description :** fermer la session locale, nettoyer les données accessibles et tester la réouverture; ne pas présumer que l'IdP/autres RP sont fermés.
- **Critères d'acceptation :**
  - **AC-US026-01** — Étant donné une session fermée, lorsque le second utilisateur ouvre un nouveau contexte, alors aucune donnée/session du premier n'est accessible via les parcours couverts.
  - **AC-US026-02** — Étant donné un cookie rejoué après invalidation locale, lorsque l'API est sollicitée, alors l'accès est refusé; l'état des autres sessions est rapporté séparément.
- **Priorité :** MUST candidat — première tranche si équipements partagés dans le cas (M08/M12).
- **État d'implémentation :** Partiellement implémentée dans les modèles et tests; pas d'interface cible ou de mesure navigateur actuelle.
- **État de vérification :** Vérification partielle — non acceptée; tests S05 locaux avec doubles; aucune vérification réelle navigateur dans cette phase.
- **Preuves :** `app/lib/mfa/lifecycle.mjs`, `app/tests-s05/05-cycle-vie.test.mjs`, `app/lib/session.mjs`; REQ-13-31/T13-31.
- **Sprint associé :** S05/S09 selon l'interface; ne pas considérer S05 exécuté.
- **Dépendances :** US-008, US-025.
- **Tâches techniques :** identifier stockage navigateur; vérifier logout, retour arrière, cache et deuxième utilisateur; enregistrer limites exactes.

### EPIC-08 — Sortie et économie

**Objectif :** rendre les coûts et la sortie visibles avant engagement, sans inventer de prix ou de transfert de facteurs.

#### US-027 — Exporter et quitter sous mandat
- **Guide de vérification Phase 3 :** [guide US-027](Verification-Guides/US-027.md).
- **Acteur :** propriétaire de service et opérateur mandaté.
- **User story :** En tant que propriétaire de service, je veux exporter les éléments autorisés et planifier le ré-enrôlement des facteurs non portables afin de pouvoir sortir du service sans perdre le contrôle des identités et droits.
- **Description :** export limité par mandat; mapping d'identité/droits, délais, dépendances, assistance et facteurs non transférables définis; un export n'est pas une migration validée.
- **Critères d'acceptation :**
  - **AC-US027-01** — Étant donné un mandat de sortie et un format approuvé, lorsque l'export est exécuté, alors seules les données autorisées sont exportées et le résultat est contrôlé.
  - **AC-US027-02** — Étant donné des identifiants, rôles ou facteurs non mappés, lorsque la sortie est évaluée, alors elle n'est pas déclarée réussie avant réconciliation et ré-enrôlement requis.
- **Priorité :** MUST candidat avant engagement réel (M13).
- **État d'implémentation :** Non implémentée.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** REQ-13-32/T13-32; documentation de réversibilité, aucun exercice observé.
- **Sprint associé :** S12 prévu.
- **Dépendances :** US-003, US-023, inventaire des données et fournisseur.
- **Tâches techniques :** définir schémas d'export; contrôler accès/intégrité; établir mapping et exercice de migration fictive.

#### US-028 — Comparer le coût total de possession
- **Guide de vérification Phase 3 :** [guide US-028](Verification-Guides/US-028.md).
- **Acteur :** décideur / responsable budget.
- **User story :** En tant que décideur, je veux comparer les coûts complets et les alternatives sur un périmètre équivalent afin de prendre une décision financière documentée.
- **Description :** inclure licences, hébergement, stockage, sauvegarde, support, connectivité, énergie, migration et sortie; chaque montant dépend d'une source/date réelle.
- **Critères d'acceptation :**
  - **AC-US028-01** — Étant donné des options de solution, lorsque l'étude est validée, alors mêmes fonctions, horizon, volumes et niveaux de service sont comparés et les hypothèses sont visibles.
  - **AC-US028-02** — Étant donné un tarif ou poste de coût manquant, lorsque le total est présenté, alors le coût reste incomplet/inconnu et n'est pas présenté comme budget approuvé.
- **Priorité :** MUST avant engagement financier réel (M13).
- **État d'implémentation :** Non implémentée dans le produit; modèle et recherches documentaires existent mais aucun TCO confirmé.
- **État de vérification :** Insuffisante / non vérifiée.
- **Preuves :** `Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md`, REQ-13-33/T13-33; aucun devis ou budget approuvé établi.
- **Sprint associé :** S11/S12 selon roadmap indicative.
- **Dépendances :** US-021, US-023, offres/devis et données de capacité.
- **Tâches techniques :** maintenir modèle et sources datées; éviter les coûts inventés; revue par le décideur budgétaire.

## 4. Traçabilité complète des exigences

| Exigence du cahier v3 | User story(s) | Référence de vérification prévue | Statut de preuve à ce stade |
|---|---|---|---|
| REQ-13-01 | US-001 | T13-01 | Non exécuté/acceptation non établie |
| REQ-13-02 | US-002 | T13-02 | Modèle ordre S06 avec doubles; pas approbation humaine réelle |
| REQ-13-03 | US-003 | T13-03 | Pas de rapprochement réel démontré |
| REQ-13-04 | US-003 | T13-04; tests S05 enrollment | Tests logiques présents; sprint non réputé exécuté |
| REQ-13-05 | US-005 | T13-05; tests S05 action sensible | Logique testée avec doubles; cérémonie intégrée non acceptée |
| REQ-13-06 | US-004 | T13-06 | Politique de risque à définir |
| REQ-13-07 | US-004 | T13-07 | Pas de test de limitation d'essais observé |
| REQ-13-08 | US-010 | T13-08 | Logique de récupération testée avec doubles |
| REQ-13-09 | US-011 | T13-09 | Notification simulée, canal réel absent |
| REQ-13-10 | US-012 | T13-10 | Aucun accès d'urgence implémenté/testé |
| REQ-13-11 | US-013 | T13-11 | Modèle synthétique uniquement; aucune suspension réelle observée |
| REQ-13-12 | US-014 | T13-12 | Tests de mesure avec doubles; aucune preuve par cible réelle |
| REQ-13-13 | US-015 | T13-13 | Écart de rôle modélisé; aucun retrait réel observé |
| REQ-13-14 | US-007 | T13-14; tests authz S04 | API de démonstration et doubles; cible cliente absente |
| REQ-13-15 | US-016, US-002 | T13-15 | Workflow d'administration produit non implémenté |
| REQ-13-16 | US-006 | T13-16; tests OIDC S04 | Tests locaux; intégration réelle non exécutée ici |
| REQ-13-17 | US-007 | T13-17 | Contrôles locaux ciblés, inventaire client absent |
| REQ-13-18 | US-008 | T13-18; tests session S04 | Tests locaux; acceptation sprint non présumée |
| REQ-13-19 | US-008 | T13-19 | Logout local implémenté; IdP/autres RP non fermés par présomption |
| REQ-13-20 | US-009 | T13-20; tests S05 | Modèles/doubles; politique applicable à approuver |
| REQ-13-21 | US-019 | T13-21; tests de limites S06 | Échec sûr modélisé; panne réelle non autorisée/testée |
| REQ-13-22 | US-017 | T13-22 | Journal d'audit de produit absent |
| REQ-13-23 | US-017 | T13-23 | Contrôle d'accès/intégrité des journaux absent |
| REQ-13-24 | US-023 | T13-24 | Revue documentaire, aucun flux réel |
| REQ-13-25 | US-024 | T13-25 | Parcours de demande absent |
| REQ-13-26 | US-020 | T13-26 | Exercice de sauvegarde/restauration absent |
| REQ-13-27 | US-020 | T13-27 | Réconciliation après restauration absente |
| REQ-13-28 | US-021 | T13-28 | Opérateur/suppléant/couverture non établis |
| REQ-13-29 | US-022 | T13-29 | Seuils de service non fixés |
| REQ-13-30 | US-025 | T13-30 | Français présent dans le laboratoire; audit d'accessibilité absent |
| REQ-13-31 | US-026 | T13-31; tests S05 Shared workstation | Modèle/doubles; pas de vérification navigateur acceptée |
| REQ-13-32 | US-027 | T13-32 | Exercice de sortie absent |
| REQ-13-33 | US-028 | T13-33 | TCO/documentation, aucun budget/devis confirmé |
| REQ-13-34 | US-029 | T13-34 | Lockfiles et audit ponctuel; veille continue non démontrée |
| REQ-13-35 | US-018 | T13-35 | Procédure d'incident opérationnelle absente |
| REQ-13-36 | US-007 | T13-36; tests token S04 | Tests de validation de jeton présents; API cliente non intégrée |

**Contrôle de couverture :** chaque identifiant REQ-13-01 à REQ-13-36 apparaît exactement dans la matrice; aucune exigence n'est volontairement omise. Le cas non directement utilisateur (journal, maintenance, TCO, conformité) est formulé comme besoin d'opérateur/décideur, sans transformer une classe ou un fichier en story.

## 5. Dépendances principales et séquençage indicatif

1. **Qualification et autorité :** US-001/002 précèdent l'intégration et toute gestion réelle; US-003 établit l'identité avant les parcours utilisateurs.
2. **Accès :** US-004/006 et US-007 structurent la connexion et la ressource; US-005/009 protègent privilèges et actions sensibles; US-008 fournit la session locale.
3. **Récupération :** US-010 dépend de l'identité et de l'authentification; US-011 dépend de la récupération et d'un canal; US-012 dépend d'une analyse de panne et d'une autorité indépendante.
4. **Retrait :** US-013/015 dépendent du compte, des rôles et de l'API; US-014 mesure seulement les cibles qualifiées. US-017 est nécessaire à la preuve, US-019 gouverne l'état invérifiable.
5. **Service réel :** US-020/021/022/023/024/029 sont des portes avant un service réel, pas des détails cosmétiques; aucune conclusion de pilote ne peut être inférée du banc local.
6. **Expérience et sortie :** US-025/026 doivent couvrir les parcours du produit UI; US-027/028 exigent cible et fournisseur définis.

L'association S01–S12 ci-dessus est une **correspondance historique ou indicative**, non un bilan d'exécution, une date ou un engagement. Les stories sans sprint ferme restent dans le backlog et pourront être planifiées lorsque dépendances et priorités seront arbitrées.

## 6. Éléments explicitement hors première tranche ou non ajoutés comme stories

Le cahier v3 exclut de la première tranche le multi-organisation à grande échelle, la haute disponibilité, SAML/SCIM généralisés, la facturation automatisée, la disponibilité continue et l'accès hors ligne. Le backlog ne les présente pas comme capacité livrable actuelle. La roadmap ou un besoin approuvé ultérieur peut les faire entrer comme nouvelles stories, avec identifiants supplémentaires stables; aucune story n'est créée pour augmenter artificiellement la taille du backlog.

Aucune story n'est marquée `Remplacée` ou `Abandonnée` faute d'une décision de remplacement/abandon observée. Une capacité absente n'est pas assimilée à une story abandonnée.

## 7. Registre de vérification et décisions ouvertes

Lors de la livraison de cette version de Phase 2, les critères AC et références T13/tests existants identifiaient les moyens prévus; la matrice ne prétendait pas qu'une preuve non présente avait été créée. Le guide opérationnel de Phase 3 est maintenant disponible dans [`PHASE_3_VERIFICATION_PLAYBOOK.md`](PHASE_3_VERIFICATION_PLAYBOOK.md). Il détaille les procédures pour les AC sans transformer les plans ou tests locaux en preuve d'acceptation.

Décisions de pilotage encore ouvertes sans bloquer cette construction :
- valider ou ajuster les priorités MUST candidates de P12 par rapport au cas produit effectivement retenu;
- confirmer responsables, application première cible, profils, seuils métiers, politiques de service et contrats lorsque connus;
- décider ultérieurement si des capacités hors première tranche entrent dans le backlog.

Ces inconnues demeurent `INCONNU`; aucune ne reçoit de valeur inventée dans les critères.

## 8. Vérification de cohérence de Phase 2

- **Épics :** 8.
- **Stories :** 29, identifiants US-001 à US-029 stables.
- **Critères AC :** identifiants stables par story, formulés en comportements vérifiables.
- **Couverture :** REQ-13-01–36 toutes mappées; couverture additionnelle REQ-13-34/35/36 conservée même si elle apparaît en fin de registre.
- **Implémentation (estimation de reconstitution) :** 3 implémentées dans le périmètre du prototype; 14 partielles; 12 non implémentées; 0 remplacée/abandonnée.
- **Acceptation :** 0 acceptée; 17 vérifications partielles mais non acceptées; 12 insuffisamment vérifiées/non vérifiées. Aucun échec fonctionnel réel n'est inventé.
- **Tests et preuves :** références de preuves historiques, tests présents et exécutions Phase 1 qualifiés par niveau; aucune suite avec doubles ne devient acceptation produit.
- **Sprints :** affectations historiques/indicatives seulement; aucun sprint déclaré exécuté ou clos dans ce backlog.
- **Fichiers créés/modifiés/supprimés à la livraison initiale de Phase 2 :** ce livrable était nouveau; aucun fichier existant n'était modifié ou supprimé alors. Les évolutions postérieures sont consignées dans l'historique de version ci-dessous.

**Fin de Phase 2 — baseline historique.** Les guides Phase 3 et le workflow Phase 6 ont été ajoutés depuis; les statuts courants se tiennent dans le registre lié, sans modifier les critères historiques ci-dessus.

## 9. Historique des évolutions du backlog

| Version / date | Modification | Justification / traçabilité |
|---|---|---|
| 0.1 — baseline | 29 US, 66 AC, priorité et statut initial issus de la reconstitution Phase 1/2. | Identifiants stables; aucune story acceptée par défaut. |
| 0.2 — 2026-11-03 | Référence au workflow/registre Phase 6; dépendances US-002, US-004/US-006 et US-014/US-015 rendues acycliques selon la roadmap validée. | Dépendances corrigées sans changer IDs, AC, priorités ou scope; détails et raison consignés dans `SPRINT_ROADMAP.md` et `PHASE_6_STORY_TRACKING_WORKFLOW.md`. Aucun élément supprimé. |
| 0.3 — 2026-11-03 | Références croisées vers le référentiel Phase 7 et les 29 guides US individuels; harmonisation du texte historique S01–S06. | Aucun ID, AC, priorité ou contenu d’exigence modifié; versions `.docx` générées depuis ce Markdown. |

# 04 — Audit de l’exhaustivité et de l’exactitude technique

## 1. Conclusion

Le guide général donne une **bonne carte de haut niveau** : distinction architecture cible/laboratoire, vocabulaire OIDC/CSRF/session/WebAuthn, principales dépendances et statut des tests. Les fiches 03–06 expliquent les grands résultats, mais ne satisfont pas encore l’objectif « comment et pourquoi » pour les six sprints. Les listes de bibliothèques ne sont pas accompagnées d’un récit d’intégration reproductible par composant; les étapes intermédiaires, appels de modules, endpoints, échanges de données et décisions versionnées sont majoritairement absents.

**Verdict exhaustivité technique : Partiellement conforme.** Le code dans le workspace confirme plusieurs énoncés, sans que cela valide les parties manquantes de la documentation ni les preuves poste.

## 2. Technologies et dépendances : réalité contre explication fournie

| Élément | Rôle constaté dans le projet | Fichiers/diff à vérifier | Explication dans l’ancienne documentation | Écart pédagogique/technique |
|---|---|---|---|---|
| **Node.js / ESM / `node:test`** | Runtime serveur et suites natives; `package.json` marque `type: module`; version cible indiquée dans les sources de sprint: Node 24.22.2. Sandbox d’audit antérieure: Node 22.22.3. | `app/package.json`, `bench/package.json`; tests `app/tests*`, `bench/tests`; commits `8168e9c`, `9968f3f`, `2e64343`. | 00 donne la différence de version et dit que Node fournit le runner. | Ne détaille pas installation, script par suite, pourquoi ESM, incompatibilités/plages cibles ni étapes S03→S04. Les tests Node ne sont pas un navigateur. |
| **Express 5.3.0** | Serveur HTTP/BFF et routeur du laboratoire. `app/server.mjs` construit l’app et monte `/lab`; `app/lab/s05-lab.mjs` ajoute les routes de labo. | `app/package.json`, lockfile, `app/server.mjs` lignes de code de création/route, commit `6ba12dd`. | 00/04 disent que le BFF est Express; 07 précise SSR. | Pas d’explication de middleware, routage, session cookie, parseur de formulaire/JSON ni organisation des handlers. Le README produit ne montre pas comment l’app s’exécute. |
| **`openid-client` 6.8.9** | Client OIDC maintenu: discovery, génération transaction PKCE, URL d’autorisation, échange de code et validation de l’ID token. Le module `app/lib/keycloak.mjs` délègue crypto/protocole; `oidc.mjs` contient helpers testés par doubles. | `app/lib/keycloak.mjs`, `app/lib/oidc.mjs`, `app/tests/01-02*`, `6ba12dd`. | 00 explique OIDC et rôle de la bibliothèque; 04 raconte flux Code+PKCE. | Omet l’explication étape par étape du redirect/callback, association transaction state/nonce/verifier, discovery/back-channel, distinction helpers doubles/réalité, erreurs et tests T01–T09. |
| **Cookie/session BFF** | ID aléatoire 32 octets, rotation après authentification, cookie opaque HttpOnly/SameSite; `Secure` selon profil. Les sessions sont dans `new Map()` dans `server.mjs`; les rôles sont extraits des claims et copiés en session. | `app/lib/session.mjs`, `app/server.mjs` (Map, login callback, logout), `app/lib/authz.mjs`; `6ba12dd`. | 00 explique Map, cookie et snapshot rôles; 04 ajoute session en mémoire. | Bonne alerte sur limites; ne détaille pas la séquence concrète ni différence entre logout BFF, session IdP et révocation jeton. Le terme « contrôlé à chaque requête » pourrait être mal lu comme droits IdP relus; l’ancienne doc précise heureusement le snapshot. |
| **CSRF** | Jeton lié à la session pour mutation; contrôles sur logout/API/lab; distinct de l’authentification et de l’autorisation. | `app/lib/csrf.mjs`, `app/server.mjs`, `app/lab/s05-lab.mjs`; tests `03-session-csrf.test.mjs`. | 00 glossaire, 04 mentionne CSRF pour mutations. | Manque flux d’émission/transmission/validation, limites, cas HTTP réellement testés vs unitaires; le lecteur ne comprend pas comment un appel réussit/refuse. |
| **Autorisation** | `canAccess(session, resource, action)` évalue les rôles présents dans la session; exemple `/api/notes` (reader/writer). | `app/lib/authz.mjs`, `app/server.mjs` routes `/api/notes`, fixtures users. | 00 dit API fictive et snapshot rôle. | Pas de matrice concrète de rôles/permissions, exemple de refus réussi, ni correspondance exigences métier. Le rôle n’est pas rafraîchi en temps réel. |
| **Keycloak 26.8.1** | IdP de test en conteneur; setup idempotent pour realm/client/rôles/utilisateurs fictifs, secret ignoré par Git. | `bench/compose.yaml`; `app/scripts/setup-keycloak-client.mjs`; `app/lib/keycloak.mjs`; commits `cb58e77`, `6ba12dd`. | 00 donne version et fonction d’IdP, 03 fournit Compose et port. | N’explique pas les réglages realm/client, callback exacte, secret de labo, URL .well-known, health/startup et différence service réel vs test double. L’installation effective est prouvée par les preuves poste, pas reproduite dans audit. |
| **PostgreSQL 18.6** | Stockage du banc Keycloak selon Compose; volume nommé, port local 5433. Incident PG18 de chemin de volume corrigé. | `bench/compose.yaml`, `S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt`; commits `de13830`. | 03 nomme l’incident et les versions. | Manque explication pédagogique du montage v18, données réellement persistées, arrêt non destructif, aucune preuve de sauvegarde/restauration. |
| **Docker / Compose** | Runtime du banc; pas dépendance Node. | `bench/compose.yaml`, `bench/README.md`, test `bench/tests/04-availability.test.mjs`. | 00 indique prérequis absent dans sandbox, 03 décrit Compose. | Aucun parcours pas à pas (pull/up/health/stop) dans fiches rétro; l’ancien guide démo n’a pas de commande. Ne pas exécuter sur poste sans mandat. |
| **`@simplewebauthn/server` 14.1.0** | Génère options de cérémonie et vérifie réponses côté serveur; challenge stocké usage unique/TTL; paramètres origine/RP ID/UV selon politique. | `app/lib/mfa/webauthn-ceremony.mjs`, `app/lab/s05-lab.mjs`; `package-lock.json`; commit `6a9f913`. | 00 décrit WebAuthn/UV et version; 05 signale capture. | Pas de trajet challenge→browser→verify expliqué, interprétation des flags ni séparation authentificateur plateforme/virtuel. La biométrie éventuelle est locale à l’authentificateur et non une donnée serveur établie ici. |
| **`@simplewebauthn/browser` 14.0.0** | Client navigateur pour appeler credential API; bundle servi localement à `/lab/vendor/simplewebauthn.js`, pas CDN dans app labo. | `app/lab/s05-lab.mjs`, package lock, commit `6a9f913`. | 00 mentionne paquet et bundle local; 05 mentionne capture DevTools. | Peu d’explications du contexte `localhost`, connexion navigateur et état authentificateur virtuel; reproductibilité démo absente. |
| **Scripts de preuve** | Capture test S05, essais HTTP, initialisation Keycloak et scripts PowerShell d’inventaire/diagnostic. | `app/scripts/*`, `scripts/*.ps1`, commits S02/S03/S04/S05. | 00 répertorie outils brièvement; 09 n’offre aucune commande. | Rôle, entrée/sortie, sécurité, encodage, erreurs et version par script ne sont pas documentés dans rétro-documentation. |
| **GitHub Actions** | Workflow existe mais fichier actuel est `workflow_dispatch`; push/PR commentés après option D suite au blocage de facturation documenté. | `.github/workflows/ci.yml`; commits `6b1c808`, `a246a05`, `8a0198b`. | 00/08 mentionnent manuel et cause rapportée. | Ne décrit pas le changement chronologique, les deux jobs, `npm ci`/suite exécutée, permissions ni statut actuel distant vérifié/non vérifié. Pas de CI automatique à annoncer. |
| **Maquette CDN (Tailwind/Lucide)** | Dépendances extérieures HTML de design; aucune liaison à `app/` prouvée. | `/tmp/arena-coding-uploads/code.html` hors Git. | 00 et 07 mentionnent CDN et simulations. | Document 07 ne fournit pas un inventaire de vues/événements; il ne montre pas les appels/états précis et limites par écran. |

### Installation et configuration

Dans le checkout audité `app/node_modules` était absent, et aucun `npm ci/install` n’a été lancé. Le lockfile fixe des versions résolues, mais ne prouve ni installation, ni vérification de licence/avis dans cette session. Les preuves poste rapportent `npm ci` sous Node 24; elles sont à distinguer des tests sans dépendances externes exécutés dans la sandbox. Cette distinction est mentionnée dans 00, mais pas réexpliquée pour chaque technologie/sprint.

## 3. Architecture et fonctionnement effectivement présents

### 3.1 BFF / OIDC

Dans `server.mjs`, `GET /auth/login` amorce la connexion, `GET /auth/callback` traite le retour; `keycloak.mjs` réalise discovery et échange. Les jetons restent dans le contexte serveur; cookie opaque côté navigateur. Logout, token CSRF et ressources de test ont leurs routes propres. Ceci est un serveur d’application de labo en SSR, non React, non une passerelle de production.

L’ancienne doc donne un diagramme logique et une explication accessible de BFF/OIDC. Elle omet néanmoins l’inventaire de routes, la chaîne exacte code source et les erreurs contrôlées (IdP absent → 503, secret manquant → arrêt selon smoke test documenté dans S04).

### 3.2 S05 WebAuthn et récupération

Le routeur `/lab` offre des pages d’enrôlement et action sensible; endpoints `/lab/api/enrolment/options|verify`, `/lab/api/action/options|verify|otp-only`, support `/lab/support/ouvrir|approuver`, retrait `/lab/facteur/retirer`, journal `/lab/journal`. La cérémonie WebAuthn est un chemin réel de bibliothèque, tandis que la sélection des rôles support dans la récupération reste simulée et explicitement signalée par l’interface.

Le code de récupération/autorisation d’action réside en `app/lib/mfa/`. `app/lib/mfa/lifecycle.mjs` concerne la vie d’un credential dans le périmètre S05. Ce n’est pas l’implémentation des modules S06 `app/lib/lifecycle/*.mjs` attendus par les tests de suspension/révocation.

La synthèse S05 explique les parcours en langage produit mais ne relie pas la majorité de ces URLs/modules à leur intention, résultat HTTP et test. « biométrie » ne doit pas être attribuée au serveur : WebAuthn peut être déverrouillé localement par diverses méthodes, et la preuve montre ici une clé d’authentificateur virtuel/UV, pas la collecte ou le stockage d’une donnée biométrique.

### 3.3 S06

`app/fixtures/s06-contract.json` et `s06-scenarios.json` portent une proposition de contrat et scénarios. `tests-s06/load-s06.mjs` cherche des modules S06 dans `app/lib/lifecycle/`; les tests sont construits pour exprimer la sémantique attendue et classer l’absence de module comme rouge fonctionnel. Aucun endpoint/opération S06 n’a été implanté dans la série observée. Le guide 06 dit cela correctement, mais pas la liste des cas T01–T10 et leurs différences de cible dans son corps principal.

## 4. Fonctionnalités : état, preuve et précision du rendu

| Fonctionnalité | Source d’origine / sprint | Présence code | Preuve/test | État réel | Ancienne documentation |
|---|---|---|---|---|---|
| Auth OIDC Code + PKCE S256 | S04.2–04.4 | `keycloak.mjs`, serveur Express, callback; `openid-client` | Tests unitaires/doubles + preuve poste d’intégration réelle 22/22 déclarée; 20 tests logiques rejoués dans audit précédent | Implémenté labo; validation réelle limitée au scénario poste capturé | **Globalement correcte**, trop générale et sans fichiers/commit dans 04. |
| Cookie opaque/session BFF | S04 | `session.mjs`, `Map` dans serveur | Tests session; preuve d’intégration poste | Implémenté, mémoire volatile | **Correcte**, limites de persistance mentionnées. |
| CSRF mutations/logout | S04 | `csrf.mjs` et middleware/handlers | Tests logiques; cas intégration partiels | Implémenté en labo | **Correcte mais peu approfondie.** |
| Autorisation `reader/writer` `/api/notes` | S04 | `authz.mjs`; rôle snapshot de claims | Tests à doubles et contrôles HTTP; pas d’application métier | Implémenté sur ressource synthétique; droits pas revérifiés Keycloak à chaque requête | **Correcte** dans 00/04, matrices de droits et exemple manquants. |
| Enrôlement MFA par invitation | S05 | `mfa/enrolment.mjs`, routes lab et WebAuthn | Tests 51, capture browser `ENROL_OK`, UV true (pièce datée 9 nov) | Implémenté labo; cérémonie capturée selon artefact, calendrier à réconcilier | **Globalement correcte** mais doit avertir que la preuve est future relativement à session. |
| Authentification/action sensible fraîche | S05 | `sensitive-action.mjs`, WebAuthn, refus OTP endpoint | Tests/doubles, essais HTTP rapportés; capture positive navigateur manquante | Logique implémentée/testée; action réelle navigateur non prouvée par les pièces citées | **Correctement réservée**; l’ancienne FAQ ne surestime pas. |
| Récupération/double approbation | S05 | `recovery.mjs`, routes lab, rôles sélectionnés | Tests/doubles + HTTP 10/10; étapes B2/B6 capturées | Règles de labo implémentées; choix d’opérateur simulé, séparation de deux personnes non prouvée | **Correcte sur limites**, nécessite détails du défaut d’ordre R5 et corrections. |
| Retrait d’un credential | S05 | `mfa/lifecycle.mjs` et route `/lab/facteur/retirer` | Tests logiques | Implémenté dans portée S05; ne révoque pas à lui seul toutes sessions/tokens | **Mentionné**, scope exact trop peu clair. |
| Suspension / retrait rôles / révocation sessions et jetons | S06 | Aucun `app/lib/lifecycle/*` conforme aux imports tests S06 | 67 tests S06 rouges partiels dans audit; precheck opérationnel BLOCKED; aucune mesure | **Prévu/test-first, non implémenté / réel non exécuté** | **Correctement qualifié** dans 06 et 08; ajouter distinction des deux `lifecycle` pour précision. |
| UI React/Vite cible | Cahier/roadmap, S09 | Absente; pages SSR de labo présentes | Aucun test UI cible | **Future/non implémentée** | 00/07 expliquent correctement écart. |
| Sauvegarde/supervision/reprise | S08 | Pas démontré dans code de labo | Aucun exercice produit observé | **Future** | 08 présente une dépendance mais ne mappe pas les exigences de l’original. |

## 5. Audit des explications d’architecture

| Demande | Évaluation |
|---|---|
| Organisation des dossiers/fichiers | 00 nomme quelques fichiers clés, mais pas l’arbre app/bench/tests/fixtures/scripts ni leurs responsabilités de façon exhaustive. **Partiel.** |
| Modules et composants | Les modules clés sont indiqués, mais pas les fonctions publiques et leurs interactions/test d’appel. **Partiel.** |
| Routes/APIs | Seules `/api/notes` est citée explicitement; les 7 routes d’auth et 18 routes lab annoncées dans le rapport source ne sont pas détaillées. **Insuffisant pour la démonstration.** |
| Flux de données | Schémas généraux navigateur/BFF/IdP/API/DB présents; séquences OIDC, WebAuthn et récupération ne sont pas dessinées avec les états/échecs. **Partiel.** |
| Services externes | Keycloak/PostgreSQL et distinction labo mentionnés; interactions exactes et dépendances au démarrage peu développées. **Partiel.** |
| Données | Fictif clairement dit; fixtures et schémas des comptes/rôles/politiques non expliqués. **Partiel.** |
| Biométrie | Le document explique WebAuthn/UV mais ne formule pas assez explicitement qu’aucune biométrie brute n’est collectée/stockée par l’app selon code consulté. **À préciser (P2).** |

## 6. Sources techniques et limites du contrôle

Sources consultées pour cet axe : `app/package.json`/lockfile, `app/server.mjs`, `app/lib/{keycloak,oidc,session,csrf,authz}.mjs`, `app/lib/mfa/*`, `app/lab/s05-lab.mjs`, `app/tests/`, `tests-s05/`, `tests-s06/`, `bench/compose.yaml`, `bench/tests/`, `.github/workflows/ci.yml`, diff S04 `6ba12dd`, correctif `e055b02`, diff S05 `6a9f913`, S06 tests `375e32e`. Le serveur Keycloak/DB n’a pas été démarré; une revue ligne par ligne de tous les 25 endpoints ou une analyse de sécurité dynamique exhaustive n’est pas revendiquée.

**Verdict axe technique : Partiellement conforme.** Exactitude des grands états élevée, détail d’architecture/code, pourquoi les versions et comment installer/configurer/exécuter insuffisants. La correction doit ajouter des explications sourcées sans transformer le prototype en guide de déploiement production.

# S04.2 — Contrat OIDC logique et modèle de menaces (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-04-2-CONTRAT-OIDC](../SS-04-2-CONTRAT-OIDC.md) · **Sprint :** [Sprint-04](../README.md) · **Amont :** [mandat S04.1](S04-1-FICHE-MANDAT-PREREQUIS.md)
**Statut : ANALYSE DOCUMENTAIRE RENDUE — aucun développement, aucune intégration fonctionnelle.** Les valeurs exactes (issuer, client_id, port, realm) sont **à fixer dans l'environnement autorisé** (04.3/04.4), jamais inventées ici.

> **Mandat :** portée S04 synthétique **confirmée (Q1, 04-11)** ; contexte navigateur **`http://localhost` confirmé (Q3)**. Laboratoire 100 % fictif, isolé, 0 €. Ce contrat ne suppose **aucun système réel** ; chaque frontière est une **hypothèse jusqu'à vérification**.
> **Références de sécurité (recherchées, datées) :** RFC 9700 (OAuth 2.0 Security BCP, jan. 2025) — Code + PKCE pour tous clients, redirect URI exacte, pas d'implicit/ROPC, state/nonce, audience restriction [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [2](https://threattree.com/knowledge-base/oauth-threat-model) [5](https://bmf-tech.com/posts/oauth-2-1-security-bcp/) ; PKCE RFC 7636 ; OIDC Core (nonce). Sources secondaires ; les RFC IETF font foi.

---

## 1. Activité 1 — Acteurs et frontières de confiance

| Acteur | Rôle | Nature | Frontière / accès (hypothèse à vérifier) |
|---|---|---|---|
| **Navigateur fictif** | User-agent du test | Poste utilisateur, `http://localhost` (contexte sécurisé labo, Q3) | F1 : navigateur ↔ BFF (cookie de session uniquement, pas de jeton) |
| **Application / BFF** | Client OIDC **confidentiel** + serveur de session | Node/Express synthétique, à créer (04.4) | F2 : BFF ↔ Keycloak (back-channel, client_secret + PKCE) ; F3 : BFF ↔ base session |
| **Keycloak réel de test** | IdP / Authorization Server | Conteneur du banc S03 (`127.0.0.1:8080`) | F4 : navigateur ↔ Keycloak (front-channel, redirections) ; F2 back-channel |
| **PostgreSQL réel (banc)** | Stockage session (si retenu) + base Keycloak | Conteneur du banc S03 (`127.0.0.1:5433`) | F3 : BFF ↔ base session (réseau local uniquement) |
| **Ressource / API fictive** | Décide les droits métier | Endpoint synthétique du BFF | F5 : session + rôle → autorisation décidée **côté ressource** |
| **Stockage des preuves** | Journaux expurgés | `Livrables/` (dépôt) | F6 : aucun jeton/secret dans les preuves |

**Schéma textuel des frontières :**
```
Navigateur fictif (localhost)
   |  F1: cookie session (HttpOnly) — AUCUN jeton côté navigateur
   v
Application / BFF (client confidentiel)  ---- F3 ----> PostgreSQL (session, banc)
   |  F2: back-channel (client_secret + PKCE S256)
   |  F4: front-channel (redirections navigateur)
   v
Keycloak réel de test (IdP, banc 127.0.0.1:8080)
   ^
   |  F5: la ressource fictive vérifie session + rôle + droit à CHAQUE requête
Ressource / API fictive
```
**Règle BFF :** les jetons (ID/access/refresh) restent **côté serveur** ; le navigateur ne reçoit qu'un **cookie de session opaque**. Aucun jeton en URL, journal, `localStorage` ou fragment [2](https://threattree.com/knowledge-base/oauth-threat-model) [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/).

## 2. Activité 2 — Flux Authorization Code + PKCE S256 (pas à pas)

**Profil :** client **confidentiel** (BFF, `client_secret` côté serveur) **+ PKCE S256** (recommandé même pour clients confidentiels, RFC 9700 §2.1.1 [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [5](https://bmf-tech.com/posts/oauth-2-1-security-bcp/)). Pas d'implicit, pas de ROPC [2](https://threattree.com/knowledge-base/oauth-threat-model).

| # | Étape | Acteur | Données / contrôle | Conservation |
|---|---|---|---|---|
| 1 | Initiation login | Navigateur → BFF | Le BFF génère `state`, `nonce`, `code_verifier` **imprévisibles** (crypto), liés à la transaction | Transaction côté serveur (session temporaire), **usage unique** |
| 2 | Requête d'autorisation | BFF → Keycloak (via navigateur) | `response_type=code`, `client_id`, `redirect_uri` **exacte**, `scope=openid …`, `state`, `nonce`, `code_challenge=BASE64URL(SHA256(verifier))`, `code_challenge_method=S256` | `state`/`nonce`/`verifier` stockés côté serveur, pas en URL côté client |
| 3 | Authentification | Navigateur ↔ Keycloak | L'utilisateur fictif s'authentifie sur Keycloak (front-channel) | Aucun secret côté BFF à ce stade |
| 4 | Callback | Keycloak → BFF (`redirect_uri`) | Retour avec `code` + `state` ; le BFF **vérifie `state`** (lié session, usage unique) avant tout échange | `state` consommé (anti-rejeu) |
| 5 | Échange serveur | BFF → Keycloak (back-channel) | `grant_type=authorization_code`, `code`, `redirect_uri` identique, `code_verifier`, authentification client (`client_secret`) | Le `code` est à usage unique ; PKCE lie le code au BFF initiateur |
| 6 | Validation des jetons | BFF (bibliothèque OIDC) | Voir §3 (issuer, signature, alg, audience, temps, nonce) | Jetons côté serveur uniquement |
| 7 | Session | BFF | Création session serveur ; **rotation de l'ID de session** à l'authentification (anti-fixation) | Cookie `HttpOnly`/`Secure`/`SameSite` (§4) |
| 8 | Contrôle d'accès | Ressource fictive | Vérifie session + rôle + droit à chaque requête (§5) | Refus sûr si état indisponible |

**Redirection exacte :** `redirect_uri` préenregistrée dans Keycloak, **comparaison exacte** (pas de wildcard/préfixe) [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/). Candidat labo (à fixer) : `http://localhost:{port-BFF}/auth/callback`. Le port du BFF est **à confirmer** (candidat proposé : 3000).

## 3. Activité 3 — Vérifications déléguées à une bibliothèque OIDC maintenue

**Ne pas implémenter soi-même le protocole ou la cryptographie** (README Sprint-04 §6). Bibliothèque maintenue à choisir/valider en 04.4 (candidat : `openid-client` ou `jose` + validation manuelle encadrée — **décision à prendre**, pas figée ici).

| Vérification | Règle | Réf |
|---|---|---|
| **Issuer (`iss`)** | Égal à l'issuer attendu de l'IdP de test ; cohérence front/back-channel (Keycloak : l'issuer dépend du hostname vu — à aligner via `KC_HOSTNAME` ou accès cohérent) | [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) mix-up |
| **Signature + clés** | Vérifiée via les clés JWKS de l'IdP ; `kid` résolu ; pas de `alg=none` | [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/) |
| **Algorithmes** | Liste blanche (ex. RS256/ES256 selon l'IdP) ; pas d'algo faible accepté | [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/) |
| **Audience (`aud`)** | Contient le `client_id` attendu (ID token) ; restreinte à la ressource (access token) | [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [2](https://threattree.com/knowledge-base/oauth-threat-model) |
| **Validité temporelle** | `exp`/`iat`/`nbf` vérifiés ; horloge tolérance bornée ; jeton expiré refusé | [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/) |
| **Nonce** | Égal au nonce de la transaction (ID token) ; usage unique | [3](https://mrutyunjaypatil.medium.com/oauth-2-0-openid-connect-the-complete-guide-to-what-the-standards-actually-say-e92f040a4251) |
| **`state` + PKCE** | Liés à la transaction, usage unique ; `state` vérifié au callback, `code_verifier` à l'échange | [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [5](https://bmf-tech.com/posts/oauth-2-1-security-bcp/) |
| **`azp` / type de jeton** | ID token ≠ access token ; ne pas utiliser l'ID token comme accès ressource | Risque fiche SS-04-2 |

**Valeurs exactes (issuer, client_id, realm, port) : à fixer dans l'environnement autorisé (04.3/04.4), jamais inventées dans ce plan.**

## 4. Activité 4 — Session serveur, cookies, CSRF

- **Session opaque côté serveur** (identifiant aléatoire, pas de données sensibles dans le cookie). Stockage serveur : mémoire (labo) ou PostgreSQL via `connect-pg-simple` (DEC-09, à qualifier).
- **Cookie :** `HttpOnly` (inaccessible JS), `Secure` (HTTPS requis — **nuance labo Q3** : `http://localhost` est un contexte sécurisé navigateur, mais l'attribut `Secure` peut bloquer le cookie en HTTP pur ; profil labo à documenter, voir §8), `SameSite=Lax` (ou `Strict` selon le flux de redirection), chemin limité.
- **Rotation de l'ID de session** à l'authentification (anti-fixation) ; expiration + invalidation au logout.
- **CSRF :** jeton anti-CSRF (ou `SameSite` + vérification d'origine) sur les requêtes **modifiant l'état** ; le callback OIDC est protégé par `state` + PKCE.
- **Jetons côté serveur uniquement** ; aucun jeton en URL, journal, `localStorage`, fragment [2](https://threattree.com/knowledge-base/oauth-threat-model) [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/). Journaux expurgés (codes, jetons, secrets masqués).

## 5. Activité 5 — Autorisation côté ressource (identité ≠ droits)

- **Séparer** identité (qui), session (état connecté), rôle (attribut), autorisation (droit métier).
- **Exemple minimal fictif :** une ressource `/api/notes` (fictive) n'est accessible qu'avec un rôle `reader`/`writer` fictif ; la ressource **décide à chaque requête** (pas seulement « connecté = autorisé »).
- **Refus sûr** si l'état nécessaire (session, rôle, droit) est indisponible → 401/403, pas d'accès implicite.
- **Une authentification réussie n'octroie pas automatiquement un droit métier** (risque majeur fiche SS-04-2 ; README §6).

## 6. Activité 6 — Cartographie des menaces → scénarios S04

| Menace | Contre-mesure (contrat) | Scénario S04 | Réf |
|---|---|---|---|
| **Callback rejoué / login CSRF** | `state` usage unique lié session + PKCE + nonce | S04-T02, T03 | [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [2](https://threattree.com/knowledge-base/oauth-threat-model) |
| **Redirection non enregistrée / open redirect** | `redirect_uri` exacte, pas de wildcard | S04-T05 | [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/) |
| **Injection de code volé** | PKCE S256 lie le code au BFF initiateur | S04-T05 | [5](https://bmf-tech.com/posts/oauth-2-1-security-bcp/) |
| **Vol / fixation de session** | Cookie `HttpOnly`/`Secure`/`SameSite`, rotation ID à l'auth | S04-T06 | README §6 |
| **CSRF sur mutation** | Jeton anti-CSRF / `SameSite` + origine | S04-T06 | [2](https://threattree.com/knowledge-base/oauth-threat-model) |
| **Jeton invalide (iss/aud/signature/expiré/nonce)** | Validation bibliothèque (§3) | S04-T04, T03 | [4](https://breachroad.com/en/blog/oauth-2-security-rfc-9700/) |
| **ID token utilisé comme access token** | Séparation des types, audience | S04-T04 | Risque fiche |
| **Perte IdP / base** | Échec contrôlé, pas d'identité attribuée, pas de vérification désactivée | S04-T08 | README §7 |
| **Accès ressource sans droit** | Autorisation décidée côté ressource à chaque requête | S04-T07 | README §6 |
| **Secret/jeton dans les preuves** | Journaux expurgés, jetons côté serveur | S04-T09 | F6 |
| **Mix-up (plusieurs IdP)** | Vérification `iss` (un seul IdP labo, mais contrôle présent) | S04-T04 | [1](https://nhimg.org/oauth-security-bcp-rfc-9700-guide) |

**Correspondances exigences candidates (à relier, pas de couverture intégrale prétendue) :** REQ-13-14/T13-14 (droits côté ressource), 18/T13-18 (session/CSRF), 21/T13-21 (panne), 36/T13-36 (jetons API). Les fichiers exigences/traçabilité (`EM-AUTH/04-PRODUCT-SPECIFICATION/`) sont des **absences volontaires hors `Blueprint`**, signalées.

## 7. Critères d'acceptation et scénarios négatifs (transmis à 04.3)

**Critères de complétude du flux :** chaque étape (§2) a acteur + donnée + validation + conservation + preuve définis (ou marqués à confirmer). Aucun secret/domaine réel supposé.

**Scénarios négatifs à écrire en tests-first (04.3), avant le code :**
- **S04-T02** `state` absent/erroné/rejoué → transaction refusée, aucune session authentifiée.
- **S04-T03** nonce absent/erroné → réponse refusée, aucune session.
- **S04-T04** mauvais issuer/audience/signature/jeton expiré → validation refusée (préciser IdP réel vs jeton modifié vs double contrôlé).
- **S04-T05** redirect URI non enregistrée / mauvais `code_verifier` → échange refusé.
- **S04-T06** cookie sans attributs / fixation / mutation sans CSRF → refusé.
- **S04-T07** ressource sans droit / demande forgée → refus côté serveur malgré auth valide.
- **S04-T08** IdP/base indisponible → échec contrôlé, pas d'identité attribuée.
- **S04-T09** aucun secret/jeton dans les preuves ; arrêt/conservation conformes.

**Note double vs réel (README §7) :** certains jetons mal signés/émetteurs frauduleux nécessitent un **double contrôlé** ; identifier cette preuve séparément, ne pas la déclarer comme réponse négative de Keycloak réel. Un double ne remplace pas l'intégration réelle.

## 8. Décisions fixées et points à confirmer

| Élément | Statut |
|---|---|
| Contexte navigateur `http://localhost` | **Confirmé (Q3)** — labo uniquement |
| Port du BFF | **À confirmer** (candidat proposé : 3000) |
| `redirect_uri` exacte | **À fixer** : `http://localhost:{port}/auth/callback` (enregistrement Keycloak) |
| Issuer / realm / client_id | **À fixer en environnement autorisé** (04.3/04.4) ; cohérence front/back-channel à traiter (`KC_HOSTNAME`) |
| Bibliothèque OIDC | **À choisir/valider** (candidat `openid-client` ; décision 04.4) |
| Cookie `Secure` en HTTP localhost | **À documenter** : profil labo (localhost contexte sécurisé) vs attribut `Secure` ; ne pas exporter un assouplissement labo en production |
| Stockage session (mémoire vs PG) | **À qualifier** (DEC-09 `connect-pg-simple`) |

## 9. Limites et risques

- **Documentaire** : aucune intégration fonctionnelle, aucun code ; les valeurs exactes ne sont pas inventées.
- **Sources sécurité secondaires** (RFC 9700 via blogs) : cohérentes, les RFC IETF font foi ; à confirmer avec la personne technique habilitée.
- **Cookie `Secure` + HTTP localhost** : nuance labo à résoudre proprement (ne pas désactiver la sécurité en production).
- **Issuer Keycloak front/back-channel** : piège classique du labo (hostname vu par le navigateur vs le BFF) ; à aligner.
- **Double ≠ réel** : ne pas assimiler un mock à une intégration Keycloak réelle.
- **Authentification ≠ droits métier** : la ressource décide.

## 10. Transmission à 04.3

Relais vers [SS-04-3-TEST-FIRST](../SS-04-3-TEST-FIRST.md) : le contrat (§2-§5), la table menaces/scénarios (§6) et les **scénarios négatifs (§7)** sont la base des **tests-first** (à écrire avant le code, après mandat + banc autorisés). Les valeurs exactes seront fixées dans l'environnement autorisé. **Aucun protocole implémenté par ce livrable.**

---

## Checkpoint

**04.2 documentaire rendu.** Prochaine unité : **04.3 (tests-first)** — nécessite le mandat S04 (confirmé Q1) + banc autorisé + valeurs exactes fixées. **Arrêt ici** ; pas de développement. J'attends le feu vert 04.3.

## Note export — liens hors `Blueprint`

Ce livrable référence les protocoles/architecture/sessions (`EM-AUTH/03-TECHNOLOGY-RESEARCH/`, `EM-AUTH/02-SECURITY-RESEARCH/`, `EM-AUTH/10-ROADMAP/`, `EM-AUTH/04-PRODUCT-SPECIFICATION/`) — **hors `Blueprint`, absences volontaires signalées**, non corrigées. Le harness `bench/` et le futur BFF sont à la racine (hors `Blueprint`). Liens internes (fiches Sprint-04, livrables S04) dans `Blueprint`, relatifs. Aucun identifiant ni secret publié.

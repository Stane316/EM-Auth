# S04.4 — Intégration synthétique du BFF et des sessions (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-04-4-INTEGRATION-BFF](../SS-04-4-INTEGRATION-BFF.md) · **Sprint :** [Sprint-04](../README.md) · **Amont :** [contrat 04.2](S04-2-CONTRAT-OIDC-MODELE-MENACES.md), [tests 04.3](S04-3-CATALOGUE-TESTS.md)
**Statut : EXÉCUTÉ — BFF implémenté, mêmes assertions rejouées et vertes (doubles) ; intégration réelle prête mais BLOQUÉE en sandbox (Docker absent), à exécuter sur le poste.**

> **Mandat :** feu vert 04.4 reçu (« tu as mon feu vert » + Prompt 04.4). Portée S04 synthétique confirmée (Q1). Laboratoire 100 % fictif, isolé, 0 €. **Aucun IdP maison, aucune cryptographie réinventée** : le protocole réel est délégué à `openid-client` (maintenue). **Aucune assertion supprimée/affaiblie** ; les 16 rouges de 04.3 sont passés au vert par implémentation du comportement.

---

## 1. Ce qui a été implémenté (architecture, 2 niveaux distincts)

| Fichier | Rôle | Niveau de preuve |
|---|---|---|
| `app/lib/oidc.mjs` | Logique pure : transaction Code+PKCE S256, state usage unique, redirect exacte, PKCE, validation des **claims** (signature injectée), échange à transport injectable | **DOUBLES** (testé 01/02/04) |
| `app/lib/session.mjs` | Session opaque serveur, ID imprévisible, rotation anti-fixation, options cookie (prod/lab) | **DOUBLES** (testé 03/04) |
| `app/lib/csrf.mjs` | Jeton anti-CSRF lié session, comparaison temps constant | **DOUBLES** (testé 03) |
| `app/lib/authz.mjs` | Autorisation côté ressource (identité ≠ droits), refus sûr par défaut | **DOUBLES** (testé 04) |
| `app/lib/keycloak.mjs` | **Intégration OIDC réelle** via `openid-client` : découverte, state/nonce/verifier, URL d'autorisation, échange back-channel, validation ID token (signature JWKS/iss/aud/exp/nonce) | **RÉEL** (utilisé par le serveur) |
| `app/server.mjs` | BFF Express 5 : `/auth/login`, `/auth/callback`, `/auth/logout`, `/api/csrf`, `/api/notes` ; session serveur, jetons côté serveur, cookie opaque | **RÉEL** (smoke testé sans Keycloak) |
| `app/scripts/setup-keycloak-client.mjs` | Crée (idempotent) realm/client/roles/utilisateurs labo dans Keycloak ; génère secrets → `lab-secrets.json` (ignoré git) | **RÉEL** (à exécuter poste, banc démarré) |
| `app/tests/06-real-integration.test.mjs` | Démarre le BFF en-process, joue un login **réel** scripté (alice), vérifie session + accès ressource + cookie opaque + secrets gitignorés | **RÉEL** (BLOQUÉ sandbox) |

**Séparation des niveaux (règle SS-04-3/04-4) :** `lib/oidc.mjs` est la logique **testée par doubles** (signature injectée = réaction du BFF, pas une réponse Keycloak). Le **protocole réel** (découverte, JWKS, échange, signature) est délégué à `openid-client` dans `lib/keycloak.mjs` + `server.mjs`. **Un double ne tient pas lieu d'intégration réelle.**

## 2. Résultats des tests (mêmes assertions qu'en 04.3, aucune affaiblie)

| Catégorie | 04.3 (BFF absent) | 04.4 (BFF implémenté) |
|---|---|---|
| Comportement BFF (01–04, 16 tests) | **16 rouges** (comportement manquant) | **16 VERTS** |
| Contrôles (05, 4 tests) | 4 verts | **4 VERTS** (conservés) |
| Intégration réelle (06, 2 tests) | 2 bloqués | **2 BLOQUÉS** (sandbox, Docker absent) |
| **Total (22)** | 16 R / 4 V / 2 B | **20 PASS / 0 FAIL / 2 SKIPPÉS** |

Preuve : [S04-4-PREUVE-INTEGRATION.txt](S04-4-PREUVE-INTEGRATION.txt). **Aucune assertion modifiée** entre 04.3 et 04.4 pour les tests 01–05 ; seul le test 06 a été **complété** (assertions réelles ajoutées, pas affaiblies) pour mesurer le flux réel quand les préconditions sont remplies.

**Smoke test serveur (sandbox, sans Keycloak) :** `GET /` → 200 (non connecté) ; `GET /api/notes` → 401 (sans session) ; `GET /api/csrf` → 401 ; `GET /auth/login` → **503 échec contrôlé** (IdP injoignable, aucune identité attribuée). Démarrage sans secret → **exit 1 propre** (message clair).

## 3. Versions (bibliothèque OIDC maintenue + stack)

| Composant | Version | Rôle |
|---|---|---|
| `openid-client` | **6.8.9** | Bibliothèque OIDC maintenue (découverte, Code+PKCE, échange, validation ID token) |
| `jose` | 6.2.15 | Crypto/JWT (dépendance d'openid-client) |
| `oauth4webapi` | 3.8.8 | Cœur OAuth (dépendance d'openid-client) |
| `express` | 5.3.0 | Serveur BFF |
| Node | 22.22.3 (sandbox) / 24.x (poste) | Runtime |

`package-lock.json` versionné pour reproductibilité. `node_modules` et `lab-secrets.json` **ignorés par git**.

## 4. Commandes pour le poste (Windows PowerShell) — but + attendu

### 4.0 Bloc git — récupération + merge nommé (directive permanente)

```powershell
cd "C:\Users\HP\Downloads\EM Auth"
git status        # BUT : photo de l'état local. ATTENDU : vos fichiers/modifs.
git fetch origin  # BUT : télécharger mes commits sans toucher vos fichiers. ATTENDU : refs à jour.
git checkout develop   # BUT : votre branche de vérité. ATTENDU : "Switched to branch 'develop'".
git merge --no-ff --autostash origin/arena/b6e9d1a0-em-auth -m "merge(S04.4): integration BFF OIDC (openid-client) + session/CSRF/authz, 22 tests 20V/0R/2B (arena -> develop)"
# BUT : commit de merge NOMME ; --autostash préserve vos modifs locales. ATTENDU : merge réussi.
git push origin develop   # BUT : publier develop. ATTENDU : push accepté.
```
> Conflit → `git merge --abort` + renvoyez la sortie. Push refusé → `git pull --no-rebase origin develop` puis `git push origin develop`.

### 4.1 Installer les dépendances + rejouer les tests (doubles)

```powershell
cd "C:\Users\HP\Downloads\EM Auth\app"
npm install     # BUT : installer express + openid-client (lock versionné). ATTENDU : ~68 paquets, 0 erreur.
npm test        # BUT : rejouer les mêmes assertions. ATTENDU : 22 tests, 20 pass, 0 fail, 2 skipped (réel bloqué si banc/setup absent).
```

### 4.2 Configurer le client/realm labo dans Keycloak (banc démarré requis)

```powershell
cd "C:\Users\HP\Downloads\EM Auth\bench"
docker compose up -d      # BUT : démarrer le banc (Keycloak+PG). ATTENDU : conteneurs healthy.
cd ..\app
npm run setup:keycloak    # BUT : créer realm/client/roles/utilisateurs labo + lab-secrets.json. ATTENDU : "[setup] Termine", lab-secrets.json écrit (ignoré git).
```
> Prérequis : `bench/.env` renseigné (KC_ADMIN_PASSWORD). Le script lit l'admin depuis env ou `bench/.env`. **Aucun secret dans le dépôt** (lab-secrets.json ignoré).

### 4.3 Démarrer le BFF + intégration réelle

```powershell
cd "C:\Users\HP\Downloads\EM Auth\app"
npm start                 # BUT : démarrer le BFF sur http://localhost:3000. ATTENDU : "BFF labo demarre".
# Dans un AUTRE terminal :
cd "C:\Users\HP\Downloads\EM Auth\app"
node --test tests/06-real-integration.test.mjs   # BUT : flux réel (login alice scripté). ATTENDU : 2 pass si banc+setup OK ; sinon BLOQUÉ (précondition).
```
> Ou test navigateur : ouvrir `http://localhost:3000`, « Se connecter », s'authentifier avec alice (mot de passe dans `lab-secrets.json`), vérifier l'accès à `/api/notes`.

### 4.4 Capturer une preuve `.txt` (à renvoyer)

```powershell
cd "C:\Users\HP\Downloads\EM Auth\app"
node --test --test-reporter=spec 2>&1 | Out-File -Encoding utf8 ..\EM-AUTH-S04-TESTS.txt
```

## 5. Sécurité et limites (état d'arrêt)

- **Jetons côté serveur uniquement** ; le navigateur ne reçoit qu'un cookie de session **opaque** (`HttpOnly`, `SameSite=Lax`). Aucun jeton en URL, log, `localStorage`, fragment.
- **Cookie `Secure` :** `true` en profil production ; `false` **explicite** en profil `labo-localhost` (http://localhost = contexte sécurisé navigateur, mais l'attribut `Secure` bloquerait le cookie en HTTP pur). **Assouplissement labo uniquement, jamais exporté en production.**
- **`allowInsecureRequests`** (openid-client) limité à l'issuer `http://localhost` du labo ; jamais en production (https requis).
- **Session en mémoire** (labo mono-processus). Production : stockage partagé (PostgreSQL via `connect-pg-simple`, DEC-09 à qualifier) — **non implémenté ici**.
- **Intégration réelle NON exécutée en sandbox** (Docker absent) : les 2 tests réels sont **BLOQUÉS**, pas PASS. Le flux réel (login Keycloak) sera mesuré **sur le poste** après setup. **Aucun PASS par défaut.**
- **Script setup + login scripté non testés en sandbox** (pas de Keycloak) : écrits selon l'API admin Keycloak et le flux Code+PKCE, à valider sur le poste. Si le formulaire Keycloak diffère, le login scripté peut nécessiter un ajustement (documenté, pas un échec du BFF).
- **Aucun pilote, aucune sécurité globale, aucune conformité** déclarés. Démonstration fictive bornée aux scénarios exécutés. MFA/récupération/révocation multi-cibles : sprints suivants, non complets ici.
- **Arrêt non destructif :** aucune ressource du banc supprimée ; volume `emauth_bench_pgdata` conservé ; `down` sans `-v` côté utilisateur.

## 6. Décisions prises en 04.4 (dans le mandat)

| Décision | Choix | Justification |
|---|---|---|
| Bibliothèque OIDC | **`openid-client` 6.8.9** (maintenue) | Contrat 04.2 §3 candidat ; pas d'IdP/crypto maison |
| Auth client | `client_secret_post` (défaut openid-client) | Client confidentiel, secret côté serveur (lab-secrets.json) |
| Port BFF / redirect | **3000** / `http://localhost:3000/auth/callback` (exacte) | Contrat 04.2 §8 candidat, aligné fixture |
| Stockage session | **Mémoire (labo)** | Simple, isolé ; PG = option production non implémentée |
| Rôles dans l'ID token | Mapper `realm_access.roles` (setup) | Autorisation réelle depuis Keycloak (pas la fixture) |
| Secrets labo | `lab-secrets.json` **ignoré git** | Aucun secret dans le dépôt/preuves |

## 7. Transmission à 04.5

Relais vers [SS-04-5-BILAN-TRANSITION](../SS-04-5-BILAN-TRANSITION.md) : BFF implémenté, **20/22 verts (doubles)**, intégration réelle **prête mais bloquée sandbox** (à exécuter poste). Preuves, versions, écarts et limites ci-dessus. **04.5 (bilan) attend les résultats réels du poste** pour conclure ; aucun passage automatique NON EXÉCUTÉ → PASS.

---

## Checkpoint

**04.4 exécuté et rendu.** Les 16 rouges test-first sont verts (mêmes assertions). L'intégration réelle est **prête** (serveur + setup + test réel) mais **BLOQUÉE en sandbox** ; elle sera mesurée sur le poste (banc + setup + BFF). **Arrêt après cette unité.** Prochaine étape : exécuter le réel sur le poste (§4), puis **04.5 bilan** (feu vert distinct). Aucune suppression de ressource hors mandat ; aucun pilote/sécurité globale annoncé.

## Note export — liens hors `Blueprint`

Les exigences/traçabilité (`EM-AUTH/04-PRODUCT-SPECIFICATION/`) sont des **absences volontaires hors `Blueprint`**, signalées, non corrigées. Liens internes relatifs dans `Blueprint`. Aucun identifiant ni secret publié.

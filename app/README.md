# Application synthétique EM Auth — BFF OIDC (S04.4, implémenté)

**Statut :** **04.4 EXÉCUTÉ.** Le BFF est implémenté : logique pure (`app/lib/*.mjs`, testée par doubles) + serveur réel (`server.mjs`, OIDC via `openid-client`). Les **mêmes assertions** qu'en 04.3 sont rejouées : **22 tests → 20 pass / 0 fail / 2 bloqués** (intégration réelle bloquée si banc/setup absent). Les 16 rouges test-first de 04.3 sont passés au vert **par implémentation**, aucune assertion affaiblie.

## Périmètre
- Laboratoire **synthétique, isolé, données 100 % fictives**, **0 €**. Contexte `http://localhost` (Q3).
- BFF = client OIDC **confidentiel** + serveur de session ; Keycloak réel de test (banc S03).
- **Aucun jeton côté navigateur** (cookie de session opaque `HttpOnly`) ; aucun secret réel dans le dépôt ; jetons côté serveur.
- **Bibliothèque OIDC maintenue :** `openid-client` 6.8.9 (pas d'IdP maison, pas de crypto réinventée).

## 0. Récupérer le travail de l'agent et l'intégrer à `develop` (merge nommé)

> **Directive permanente :** votre branche `develop` est la base de vérité ; le travail arena s'y ajoute par commit de merge nommé, sans vous obliger à pousser vos modifs locales avant (`--autostash`).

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

## 1. Installer + rejouer les tests (doubles)

**But :** vérifier le BFF (mêmes assertions 04.3). **Attendu :** 22 tests → 20 pass, 0 fail, 2 skipped (réel bloqué si banc/setup absent).
```powershell
cd app
npm install     # BUT : express + openid-client (lock versionné). ATTENDU : ~68 paquets, 0 erreur.
npm test        # BUT : rejouer les assertions. ATTENDU : 20 pass / 0 fail / 2 skipped.
# rapport détaillé : node --test --test-reporter=spec
```

## 2. Configurer le client/realm labo (banc démarré requis)

**But :** créer le client OIDC fictif + realm + rôles + utilisateurs dans Keycloak. **Attendu :** `lab-secrets.json` écrit (ignoré git).
```powershell
cd ..\bench
docker compose up -d      # BUT : démarrer Keycloak+PG. ATTENDU : conteneurs healthy.
cd ..\app
npm run setup:keycloak    # BUT : créer realm/client/roles/users + secrets. ATTENDU : "[setup] Termine".
```
> Prérequis : `bench/.env` renseigné (`KC_ADMIN_PASSWORD`). Aucun secret dans le dépôt (`lab-secrets.json` ignoré).

## 3. Démarrer le BFF + intégration réelle

**But :** flux OIDC réel sur Keycloak. **Attendu :** BFF sur `http://localhost:3000` ; test réel vert si banc+setup OK, sinon BLOQUÉ.
```powershell
cd app
npm start                 # BUT : démarrer le BFF. ATTENDU : "BFF labo demarre".
# Autre terminal :
node --test tests/06-real-integration.test.mjs   # BUT : login réel alice scripté. ATTENDU : 2 pass, sinon BLOQUÉ.
```
> Test navigateur : ouvrir `http://localhost:3000` → « Se connecter » → s'authentifier avec alice (mot de passe dans `lab-secrets.json`) → vérifier `/api/notes`.

## 4. Capturer une preuve `.txt` (à renvoyer à l'agent)

```powershell
cd app
node --test --test-reporter=spec 2>&1 | Out-File -Encoding utf8 ..\EM-AUTH-S04-TESTS.txt
```

## Niveaux de preuve
- **Doubles (01–05) :** logique pure BFF (transaction, claims, session, CSRF, authz) ; signature injectée (double contrôlé, ≠ Keycloak réel).
- **Réel (06 + serveur) :** `openid-client` + Keycloak + BFF réels ; login Code+PKCE scripté. Bloqué si banc/setup absent. **Un double ne remplace pas l'intégration réelle.**
- **Contrôles verts :** refus sûrs sur fixtures/détecteurs, conservés valides.

## Sécurité / limites
- Jetons côté serveur ; cookie opaque `HttpOnly`/`SameSite=Lax`. `Secure` true en production, false explicite au labo localhost (jamais exporté en production).
- `allowInsecureRequests` limité à l'issuer `http://localhost` du labo.
- Session en mémoire (labo) ; PostgreSQL production non implémenté (DEC-09 à qualifier).
- Aucun pilote, aucune sécurité globale, aucune conformité. Arrêt non destructif (volume conservé).

## Références
- Catalogue intégration : [Blueprint/Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md](../Blueprint/Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md)
- Preuve verte : [Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt](../Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt)
- Contrat OIDC : [Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md](../Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md)

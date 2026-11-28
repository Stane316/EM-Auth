# Application synthétique EM Auth — BFF OIDC (S04.4, implémenté)

**Statut :** le BFF de laboratoire est implémenté : logique contrôlée par doubles (`app/lib/*.mjs`) + serveur Express intégrant `openid-client`. Les suites et leur niveau de preuve sont séparés ci-dessous; une suite avec doubles ne prouve pas un échange avec Keycloak.

**Environnement déclaré :** Node.js `>=22`; CI fixe Node `24.22.2`. Installer les dépendances avec `npm ci` pour respecter `package-lock.json`.

## Périmètre
- Laboratoire **synthétique, isolé, données 100 % fictives**, **0 €**. Contexte `http://localhost` (Q3).
- BFF = client OIDC **confidentiel** + serveur de session ; Keycloak réel de test (banc S03).
- **Aucun jeton côté navigateur** (cookie de session opaque `HttpOnly`) ; aucun secret réel dans le dépôt ; jetons côté serveur.
- **Bibliothèque OIDC maintenue :** `openid-client` 6.8.9 (pas d'IdP maison, pas de crypto réinventée).

## Portée et statut des suites de tests

| Commande | Portée / niveau réel | Interprétation actuelle |
|---|---|---|
| `npm test` | Tests `tests/*.test.mjs` : logique BFF majoritairement testée avec doubles; les nouveaux contrôles S07 démarrent le vrai serveur HTTP local mais remplacent explicitement les appels OIDC par des doubles. | Suite S04 stable. Les tests Keycloak/fin de flux restent bloqués si Docker ou le banc n’est pas disponible. |
| `npm run test:s05` | Tests de contrat/logique MFA, recovery et WebAuthn simulé, principalement avec doubles. | Suite de doubles; les cérémonies du navigateur, authentificateurs physiques et opérateurs réellement distincts ne sont pas prouvés. |
| `npm run test:s06` | Tests-first de retrait de droits, suspension, révocation et mesure. | **ROUGE ATTENDU en 06.3** tant que les modules lifecycle de S06.4 ne sont pas implémentés; cela ne signifie pas que ces comportements existent. |
| `npm run test:stable` | Combinaison des suites S04 et S05. | Commande de validation locale stable et périmètre retenu par CI. |
| `npm run test:all` | S04 + S05 + S06. | Inclut volontairement les tests-first S06 encore rouges; son code de sortie reste non nul jusqu’à l’implémentation et la vérification S06.4. |

Dans `app/`, ne pas utiliser `node --test` sans motifs ou scripts : l’auto-découverte Node inclut `tests-s06/` et fait échouer la commande avec les rouges S06 attendus. `node --test --test-reporter=spec "tests/*.test.mjs"` reproduit explicitement le périmètre `npm test`.

## 0. Récupérer et examiner le travail

Les changements de cette consolidation sont sur la branche de tâche `arena/b6e9d1a0-em-auth`. Ne les poussez pas vers `develop` directement. Respectez la politique de revue/merge du dépôt et n’intégrez-les qu’après autorisation explicite du propriétaire du dépôt.

```powershell
# Depuis la racine du dépôt, examiner la branche et les modifications locales
git status --short --branch
git diff --check
git diff --stat
# Après autorisation de publication seulement, pousser la branche de tâche courante :
git push origin arena/b6e9d1a0-em-auth
```

Ne pas exécuter de `git switch`, merge ou push vers `develop` dans le cadre de la validation locale.

## 1. Installer + rejouer les suites stables

**But :** installer les versions verrouillées et rejouer les suites S04/S05 sans inclure les tests-first rouges de S06. **Attendu sur l’environnement vérifié pendant la consolidation :** S04 `npm test` = 26 tests, 24 réussis, 0 échec, 2 bloqués; S05 = 51 tests, 45 réussis, 0 échec, 6 ignorés/bloqués; stable combiné = 77 tests, 69 réussis, 0 échec, 8 ignorés/bloqués.
```powershell
cd app
npm ci --no-audit --no-fund   # BUT : installer exactement package-lock.json. ATTENDU : installation propre.
npm test                      # BUT : rejouer S04. ATTENDU : 24 pass / 0 fail / 2 skip.
npm run test:s05              # BUT : rejouer S05. ATTENDU : 45 pass / 0 fail / 6 skip.
npm run test:stable           # BUT : rejouer S04 + S05. ATTENDU : 69 pass / 0 fail / 8 skip.
# Rapport détaillé S04, sans auto-découvrir S06 :
node --test --test-reporter=spec "tests/*.test.mjs"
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
node --test --test-reporter=spec "tests/*.test.mjs" 2>&1 | Out-File -Encoding utf8 ..\EM-AUTH-S04-TESTS.txt
```

## Niveaux de preuve
- **Doubles (01–05) :** logique pure BFF (transaction, claims, session, CSRF, authz) ; signature injectée (double contrôlé, ≠ Keycloak réel).
- **Réel (06 + serveur) :** `openid-client` + Keycloak + BFF réels ; login Code+PKCE scripté. Bloqué si banc/setup absent. **Un double ne remplace pas l'intégration réelle.**
- **Contrôles verts :** refus sûrs sur fixtures/détecteurs, conservés valides.

## Sécurité / limites
- Jetons côté serveur ; cookie opaque `HttpOnly`/`SameSite=Lax`. `Secure` true en production, false explicite au labo localhost (jamais exporté en production).
- `state` OIDC est aussi lié à un cookie aléatoire `HttpOnly`, spécifique à la transaction, `SameSite=Lax`, limité à `/auth/callback` et valable 5 minutes; state erroné/rejoué ou présenté par un autre navigateur n'échange aucun code.
- L’URI de retour OIDC part de la `redirectUri` configurée, pas de l’en-tête `Host` fourni par le client. Les cookies client mal encodés sont traités comme absents.
- `allowInsecureRequests` limité à l'issuer `http://localhost` du labo.
- Session en mémoire (labo) ; PostgreSQL production non implémenté (DEC-09 à qualifier).
- Aucun pilote, aucune sécurité globale, aucune conformité. Arrêt non destructif (volume conservé).

## Références
- Catalogue intégration : [Blueprint/Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md](../Blueprint/Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md)
- Preuve verte : [Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt](../Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt)
- Contrat OIDC : [Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md](../Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md)

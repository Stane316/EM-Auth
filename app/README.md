# Application synthétique EM Auth — BFF OIDC (S04, tests-first)

**Statut :** **tests-first (04.3).** Les tests sont écrits **avant** le comportement du BFF. Le BFF (`app/lib/*.mjs`) **n'est pas encore implémenté** (il le sera en **04.4**). Les tests comportementaux sont donc **rouges** (comportement manquant) ; les contrôles sont verts ; l'intégration réelle est bloquée (banc absent).

## Périmètre
- Laboratoire **synthétique, isolé, données 100 % fictives**, **0 €**. Contexte `http://localhost` (confirmé Q3).
- BFF = client OIDC **confidentiel** + serveur de session ; Keycloak réel de test (banc S03) ; PostgreSQL réel si session côté base.
- **Aucun jeton côté navigateur** (cookie de session opaque) ; aucun secret réel ; aucune identité/application réelle.

## 0. Récupérer le travail de l'agent et l'intégrer à `develop` (merge nommé)

> **Directive permanente :** votre branche `develop` est la base de vérité ; le travail arena s'y ajoute par commit de merge nommé, sans vous obliger à pousser vos modifs locales avant (`--autostash`).

```powershell
cd "C:\Users\HP\Downloads\EM Auth"
git status        # BUT : photo de l'état local. ATTENDU : vos fichiers/modifs.
git fetch origin  # BUT : télécharger mes commits sans toucher vos fichiers. ATTENDU : refs à jour.
git checkout develop   # BUT : votre branche de vérité. ATTENDU : "Switched to branch 'develop'".
git merge --no-ff --autostash origin/arena/b6e9d1a0-em-auth -m "merge(S04.3): tests-first OIDC/BFF (22 tests, rouge fonctionnel attendu) + catalogue (arena -> develop)"
# BUT : commit de merge NOMME ; --autostash préserve vos modifs locales. ATTENDU : merge réussi.
git push origin develop   # BUT : publier develop. ATTENDU : push accepté.
```
> Conflit → `git merge --abort` + renvoyez la sortie. Push refusé → `git pull --no-rebase origin develop` puis `git push origin develop`.

## 1. Rejouer les tests (Node 24 requis)

**But :** vérifier l'état test-first. **Attendu (BFF absent) :** 22 tests → 16 rouges (comportement manquant), 4 verts (contrôles), 2 bloqués (intégration réelle).
```powershell
cd app
npm test
# équivalent : node --test
# rapport détaillé : node --test --test-reporter=spec
# un fichier ciblé : node --test tests/01-oidc-transaction.test.mjs
```
> Le rouge est **fonctionnel** (`testCodeFailure`, « comportement BFF manquant »), pas une panne. Après 04.4 (BFF implémenté), les mêmes assertions passeront au vert.

## 2. Capturer une preuve `.txt` (à renvoyer à l'agent)

**But :** produire une preuve expurgeable de l'état des tests. **Attendu :** fichier UTF-8 avec les compteurs.
```powershell
cd app
node --test --test-reporter=spec 2>&1 | Out-File -Encoding utf8 ..\EM-AUTH-S04-TESTS.txt
# Renvoyer EM-AUTH-S04-TESTS.txt à l'agent pour archivage sanitée.
```

## 3. Intégration réelle (après 04.4, banc démarré)

**But :** exécuter le flux réel sur Keycloak + BFF. **Précondition :** banc démarré (`bench/`) + BFF implémenté + client/realm labo créé.
```powershell
cd ..\bench
docker compose up -d       # démarrer le banc (Keycloak + PostgreSQL)
cd ..\app
node --test tests/06-real-integration.test.mjs   # intégration réelle (sinon BLOQUÉ)
```

## Niveaux de preuve
- **Doubles :** logique pure BFF (transaction, claims, session, CSRF, authz) ; signature injectée (double contrôlé, ≠ Keycloak réel).
- **Réel :** `tests/06-real-integration.test.mjs` (banc + BFF requis). Un double ne remplace pas l'intégration réelle.
- **Contrôles verts :** refus sûrs sur fixtures/détecteurs, conservés valides (aucune assertion affaiblie).

## Sécurité
- Aucun secret réel dans le dépôt/preuves ; faux secrets des contrôles construits par concaténation (anti push-protection).
- Preuves `.txt` expurgées (chemins personnels, secrets). Ne pas affaiblir une assertion pour obtenir PASS.

## Références
- Catalogue : [Blueprint/Sprints/Sprint-04/Livrables/S04-3-CATALOGUE-TESTS.md](../Blueprint/Sprints/Sprint-04/Livrables/S04-3-CATALOGUE-TESTS.md)
- Contrat OIDC : [Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md](../Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md)
- Preuve rouge : [Blueprint/Sprints/Sprint-04/Livrables/S04-3-PREUVE-TESTS-ROUGE.txt](../Blueprint/Sprints/Sprint-04/Livrables/S04-3-PREUVE-TESTS-ROUGE.txt)

# Guide complet — Capture de la preuve T-10 (disponibilité réelle du banc)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Pour :** ANIAMBOSSOU Stane (poste Windows)
**Objet :** produire la preuve `.txt` que le test **T-10** est **VERT** sur votre poste, banc démarré. Cette preuve était « confirmée mais non transmise » (Q4) ; ce guide vous permet de la capturer proprement, pas à pas.

---

## 1. C'est quoi, T-10, et pourquoi le capturer ?

**T-10** (`bench/tests/04-availability.test.mjs`) est le test de **disponibilité réelle** du banc. Il ne teste pas une logique abstraite : il **mesure l'état vrai** de vos conteneurs, depuis votre machine, en boucle locale uniquement.

Il vérifie **4 faits réels** :
1. **Docker répond** (`docker version`) ;
2. **Les 2 services sont démarrés** (`docker compose ps --status running --services` → `postgres`, `keycloak`) ;
3. **PostgreSQL est `healthy`** (`docker inspect … emauth-bench-postgres`) ;
4. **Keycloak répond en HTTP** sur `http://127.0.0.1:8080/realms/master` (200 + JSON `realm: master`) **et PostgreSQL est joignable en TCP** sur `127.0.0.1:5433`.

**Règle importante :** si Docker est absent ou le banc arrêté, T-10 est **BLOQUÉ** (`skip`) — c'est une **précondition**, pas un échec. Une fois le banc démarré, T-10 devient **VERT** s'il mesure que tout est disponible. **Capturer T-10 vert = prouver que le banc est réellement opérationnel sur votre poste.**

> Sandbox agent : Docker absent → T-10 toujours BLOQUÉ (je ne peux pas produire cette preuve moi-même). **Vous seul**, sur le poste avec le banc démarré, pouvez la produire.

## 2. Prérequis (avant de commencer)

| Prérequis | Comment vérifier | Attendu |
|---|---|---|
| **Docker Desktop démarré** | Icône baleine dans la barre des tâches, ou `docker version` | Le serveur répond (pas d'erreur « cannot find ») |
| **`bench/.env` renseigné** | Le fichier existe avec `POSTGRES_PASSWORD` et `KC_ADMIN_PASSWORD` (valeurs de test fictives) | Fichier présent, pas de `CHANGE_ME` |
| **Node 24** | `node --version` | v24.x |
| **Dépôt à jour** | Bloc git §3 ci-dessous | `develop` contient le travail arena |

> Si `bench/.env` n'existe pas : `cd bench` puis `Copy-Item .env.example .env`, éditez-le et remplacez `CHANGE_ME` par des valeurs de **test fictives**. Ce fichier est **ignoré par git** (ne jamais le committer).

## 3. Étape 0 — Récupérer le travail (bloc git merge nommé)

**But :** être sûr d'avoir le dernier code (correctifs T-10 inclus). **Attendu :** merge sans conflit.
```powershell
cd "C:\Users\HP\Downloads\EM Auth"
git status
git fetch origin
git checkout develop
git merge --no-ff --autostash origin/arena/b6e9d1a0-em-auth -m "merge(S04): recuperation avant capture T-10 (arena -> develop)"
git push origin develop
```
> Conflit → `git merge --abort` + envoyez la sortie. Push refusé → `git pull --no-rebase origin develop` puis repoussez.

## 4. Étape 1 — Vérifier que Docker tourne

**But :** confirmer que le moteur Docker répond. **Attendu :** une version de serveur s'affiche.
```powershell
docker version
```
- **Attendu :** section `Server:` avec une version (ex. 29.8.0).
- **Si erreur** « error during connect » / « cannot find » : **démarrez Docker Desktop** et attendez qu'il soit prêt (icône baleine stable), puis recommencez.

## 5. Étape 2 — Démarrer le banc

**But :** créer/démarrer les conteneurs Keycloak + PostgreSQL. **Attendu :** réseau + volume créés (ou réutilisés), 2 conteneurs lancés.
```powershell
cd "C:\Users\HP\Downloads\EM Auth\bench"
docker compose up -d
```
- **Attendu :** `Network … Created/Ready`, `Volume … emauth_bench_pgdata`, `Container emauth-bench-postgres Started`, `Container emauth-bench-keycloak Started`.
- Le volume `emauth_bench_pgdata` est **réutilisé** (schéma Keycloak déjà initialisé) — pas de réinitialisation.

## 6. Étape 3 — Attendre que le banc soit sain

**But :** laisser PostgreSQL devenir `healthy` et Keycloak finir de démarrer. **Attendu :** postgres `healthy`, keycloak `Up`.
```powershell
docker compose ps
```
- **Attendu :** `emauth-bench-postgres` → `Up (healthy)` ; `emauth-bench-keycloak` → `Up`.
- **Keycloak peut mettre 30–60 s** à être prêt. Si Keycloak est encore `starting`, attendez un peu et relancez `docker compose ps`.
- **Journal fini (50 dernières lignes)** pour voir où il en est :
```powershell
docker compose logs --tail 50
```
> **N'utilisez PAS `docker compose logs -f`** ici : il suit le journal **en continu** et ne se termine jamais seul (vous devriez faire Ctrl+C). Préférez `--tail 50` (sortie finie).

**Vérification manuelle complémentaire (optionnelle mais parlante) :**
```powershell
# Keycloak doit répondre (realm master) :
Invoke-WebRequest -Uri "http://127.0.0.1:8080/realms/master" -UseBasicParsing | Select-Object StatusCode
# Attendu : StatusCode 200
```

## 7. Étape 4 — Régler l'encodage UTF-8 (évite l'artefact précédent)

**But :** votre précédente capture avait des caractères cassés (`Ô£ö` au lieu de `✔`) car PowerShell lisait la sortie UTF-8 de Node avec un mauvais encodage. On force l'UTF-8 **avant** de capturer. **Attendu :** aucun changement visible, mais la capture sera propre.
```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
```
> Ces 2 lignes sont **à coller dans le même terminal PowerShell** que celui où vous lancerez la capture, juste avant.

## 8. Étape 5 — Capturer la preuve T-10

**But :** exécuter T-10 et écrire le résultat dans un fichier `.txt`. **Attendu :** T-10 **vert** (banc démarré).

**Choix A — preuve ciblée T-10 (recommandé, focalisé) :**
```powershell
cd "C:\Users\HP\Downloads\EM Auth\bench"
node --test --test-reporter=spec tests/04-availability.test.mjs 2>&1 | Out-File -FilePath ..\EM-AUTH-T10-VERT.txt -Encoding utf8
```
- **Attendu dans le fichier :** `✔ T-10 — disponibilite …` puis `tests 1`, `pass 1`, `fail 0`, `skipped 0`.

**Choix B — suite complète du banc (preuve élargie, 17 tests) :**
```powershell
cd "C:\Users\HP\Downloads\EM Auth\bench"
node --test --test-reporter=spec 2>&1 | Out-File -FilePath ..\EM-AUTH-T10-VERT.txt -Encoding utf8
```
- **Attendu :** `tests 17`, `pass 17`, `fail 0`, `skipped 0` (banc démarré → T-10 vert, plus aucun bloqué).

> **Si les symboles restent cassés malgré l'étape 4 :** ce n'est qu'un artefact d'affichage ; **les compteurs (`tests`/`pass`/`fail`/`skipped`) restent valides**. Alternative « blindée » (sortie ASCII, sans symboles) : retirez `--test-reporter=spec` (le rapport TAP par défaut est en ASCII et se capture sans aucun souci d'encodage).

## 9. Étape 6 — Vérifier le fichier capturé

**But :** confirmer que la preuve montre bien T-10 vert. **Attendu :** pass ≥ 1, fail 0, skipped 0.
```powershell
Get-Content ..\EM-AUTH-T10-VERT.txt
```
- **Attendu (choix A) :** `pass 1`, `fail 0`, `skipped 0`.
- **Attendu (choix B) :** `pass 17`, `fail 0`, `skipped 0`.
- **Si vous voyez `skipped 1` (T-10 BLOQUÉ)** : le banc n'est pas complètement démarré → reprenez l'étape 3 (attendez que postgres soit `healthy` et Keycloak prêt), puis recapturez.

## 10. Étape 7 — Transmettre la preuve

**But :** m'envoyer le fichier pour archivage sanitée. **Attendu :** je l'archive dans `Livrables/` (chemins personnels expurgés, aucun secret).
- Renvoyez-moi **`EM-AUTH-T10-VERT.txt`** (à la racine `C:\Users\HP\Downloads\EM Auth\`).
- Le fichier ne contient **que des résultats de tests** (noms, statuts, compteurs) — **aucun identifiant ni secret**. Ne joignez **jamais** `bench/.env` ni `lab-secrets.json`.

## 11. Étape 8 — Arrêt non destructif (optionnel, après la capture)

**But :** arrêter le banc en **conservant** les données. **Attendu :** conteneurs + réseau supprimés, volume conservé.
```powershell
cd "C:\Users\HP\Downloads\EM Auth\bench"
docker compose down        # SANS -v : le volume emauth_bench_pgdata est CONSERVÉ
```
> **Ne pas** utiliser `docker compose down -v` ni `docker volume rm` (destruction du volume, hors mandat).

## 12. Dépannage (cas fréquents)

| Symptôme | Cause probable | Solution |
|---|---|---|
| `docker version` erreur « cannot find » | Docker Desktop non démarré | Démarrez Docker Desktop, attendez, recommencez |
| T-10 `skipped` / BLOQUÉ alors que `up -d` fait | Banc pas encore sain | Attendez postgres `healthy` + Keycloak prêt (étape 3), recapturez |
| Keycloak ne répond pas (HTTP) | Encore en démarrage | `docker compose logs --tail 50 keycloak`, attendez « Running the server », réessayez |
| Port 8080/5433 déjà pris | Autre service sur le port | Vérifiez ce qui occupe le port ; le banc publie sur 127.0.0.1 uniquement |
| Caractères cassés dans le `.txt` | Encodage console | Appliquez l'étape 4 (UTF-8) ou utilisez le rapport TAP (ASCII, choix sans `--test-reporter=spec`) |
| `postgres` pas `healthy` | Volume / montage | Voir note PG18 du README bench (montage `/var/lib/postgresql`) ; ne pas supprimer le volume sans accord |

## 13. Sécurité et conformité

- **Aucun secret** dans la capture (uniquement des résultats de tests). Ne jamais joindre `.env` / `lab-secrets.json`.
- Preuve **expurgée** à l'archivage (chemins personnels → `<depot>/`).
- **Arrêt non destructif** : volume conservé ; aucune suppression hors mandat.
- T-10 est une **mesure réelle** (pas un double) ; elle ne s'exécute que sur le poste avec le banc démarré.

## Checkpoint

Suivez les étapes 0 → 7, puis renvoyez **`EM-AUTH-T10-VERT.txt`**. Je l'archiverai comme preuve réelle de disponibilité du banc (Q4 enfin levée). En cas de blocage à une étape, envoyez-moi la sortie exacte et je vous aide à la résoudre.

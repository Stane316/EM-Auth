# Banc synthétique EM Auth — harness de tests (S03.3 → S03.4)

**Statut :** configuration produite et **banc démarré avec succès sur le poste réel** (04-11 : Keycloak + PostgreSQL sains, volume PG18 correct, arrêt non destructif). Méthode test-first : les tests ont été écrits avant la config, puis sont passés du rouge au vert **sans affaiblir les assertions**. Le test de disponibilité **T-10** mesure désormais l'état réel du banc (correctif 04-11, voir T-12).

## Périmètre
- Laboratoire **synthétique, isolé, données 100 % fictives**, plafond **0 €**.
- Composants réels de test : **Keycloak 26.8.1** + **PostgreSQL 18.6** (conteneurs), orchestrés par Docker Compose.
- **PostgreSQL du banc publié sur `5433`** (le poste a un PostgreSQL natif sur 5432 — non invasif).
- Liaison **locale uniquement** (`127.0.0.1`), aucune exposition publique.
- **Arrêt non destructif** : `docker compose down` sans `-v` (volumes conservés).

> **Note PostgreSQL 18 (incident S03.4 corrigé) :** le volume est monté sur **`/var/lib/postgresql`** (pas `/var/lib/postgresql/data`). Depuis PostgreSQL 18 (PR docker-library #1259), l'image stocke dans `/var/lib/postgresql/18/docker` et refuse l'ancien montage, même sur un volume vide. Le test **T-11** garde cette exigence. Si un ancien volume vide créé avec l'ancien montage gêne, sa suppression nécessite une autorisation explicite (hors mandat par défaut).

## Runner
- **`node:test`** (intégré Node, zéro dépendance ajoutée). Cible : **Node 24.22.2**.
- Commande : `npm test` (ou `node --test`). Découverte automatique de `tests/*.test.mjs`.

## Commandes (à exécuter sur le poste autorisé)

> **Directive permanente :** les commandes sont fournies à chaque implémentation pour que l'utilisateur vérifie de son côté, **avec le but et le résultat attendu de chacune**. Toutes les commandes ci-dessous sont à lancer depuis la **racine du dépôt**, sauf mention.

### 0. Récupérer le travail de l'agent et l'intégrer à `develop` (merge nommé)

> **Directive permanente :** ce bloc est fourni **en tête** à chaque livraison. Votre branche `develop` est la **base de vérité** ; le travail de l'agent (`arena/b6e9d1a0-em-auth`) s'y **ajoute** via un commit de merge **nommé**, sans réécrire l'historique. Vous n'avez **pas** à pousser vos travaux locaux avant de récupérer (`--autostash` les met de côté puis les remet).

```powershell
cd "C:\Users\HP\Downloads\EM Auth"
git status        # BUT : photo de l'état local (lecture seule). ATTENDU : la liste de vos fichiers/modifs.
git fetch origin  # BUT : télécharger mes commits SANS toucher vos fichiers. ATTENDU : refs mises à jour.
git checkout develop   # BUT : se placer sur votre branche de vérité. ATTENDU : "Switched to branch 'develop'".
git merge --no-ff --autostash origin/arena/b6e9d1a0-em-auth -m "merge(S03.4): banc synthetique operationnel + correctif disponibilite T-10 (arena -> develop)"
# BUT : ajouter mon travail par-dessus votre develop, avec un commit de merge NOMME (--no-ff) et
#       mise de côté automatique de vos modifs non committees (--autostash). ATTENDU : merge reussi.
git push origin develop   # BUT : publier develop (votre base + mon apport). ATTENDU : push accepte.
```

- **En cas de conflit :** ne rien forcer. `git merge --abort` (revient à l'état d'avant), puis renvoyez-moi la sortie. Je ne fais jamais de force-push.
- **Si le push est refusé** (« fetch first » / non-fast-forward) : `git pull --no-rebase origin develop` puis `git push origin develop`. En cas de conflit, même réflexe (`abort` + me transmettre).

### 1. Préparer les identifiants de test (hors dépôt)
```powershell
cd bench
Copy-Item .env.example .env
# Puis éditer bench/.env et remplacer CHANGE_ME par des valeurs de TEST fictives.
```
`.env` est ignoré par git (ne jamais le committer).

### 2. Rejouer l'ensemble des tests (Node 24 requis)

**But :** vérifier que toute la configuration du banc est conforme (images, ports, isolation, données fictives, secrets, logique de disponibilité). **Attendu :** aucun rouge.
```powershell
cd bench
npm test
# équivalent : node --test
```
- Un test ciblé : `node --test tests/01-compose.test.mjs`
- Rapport détaillé : `node --test --test-reporter=spec`
- **Attendu (17 tests) :** banc **arrêté** → 16 verts, 0 rouge, 1 bloqué (T-10, précondition) ; banc **démarré** → 17 verts, 0 rouge, 0 bloqué (T-10 mesure alors la disponibilité réelle).

### 3. Résoudre / vérifier les digests des images (Docker démarré)

**But :** confirmer que les empreintes (digests) des images correspondent à celles épinglées dans `compose.yaml`. **Attendu :** 2 digests identiques à ceux déjà consignés.
```powershell
# depuis la racine du dépôt (PAS depuis bench/)
powershell -ExecutionPolicy Bypass -File .\scripts\resoudre-digests.ps1
# -> produit EM-AUTH-DIGESTS-<date>.txt à renvoyer à l'agent
```

### 4. Démarrer le banc (pull + conteneurs)

**But :** créer/démarrer les 2 conteneurs en arrière-plan. **Attendu :** réseau + volume créés, PostgreSQL `healthy`, Keycloak `started`/`Up`.
```powershell
cd bench
docker compose up -d       # -d = détaché (arrière-plan) ; images déjà tirées -> rapide
docker compose ps          # BUT : photo de l'état. ATTENDU : 2 conteneurs Up, ports 127.0.0.1.
docker compose logs --tail 50   # BUT : 50 dernières lignes de journaux, sortie FINIE.
```
> **Journal en continu (optionnel) :** `docker compose logs -f` suit les journaux **en continu** et **ne se termine jamais seul** — c'est normal, pas un plantage. Quitter avec **Ctrl+C** (cela n'arrête pas le banc). Préférez `--tail 50` pour une sortie finie.

### 5. Test de disponibilité (après démarrage du banc)

**But :** mesurer la disponibilité réelle (services démarrés, PostgreSQL `healthy`, Keycloak HTTP 200, PostgreSQL joignable en TCP). **Attendu :** T-10 **vert** une fois le banc démarré.
```powershell
cd bench
node --test tests/04-availability.test.mjs
# Vérification manuelle complémentaire :
docker compose ps
# Keycloak local : http://127.0.0.1:8080  ; PostgreSQL local : 127.0.0.1:5433
```

### 6. Arrêt NON destructif (conserve le volume)

**But :** arrêter/supprimer conteneurs + réseau **sans** toucher aux données. **Attendu :** 3 éléments supprimés, volume `emauth_bench_pgdata` conservé.
```powershell
cd bench
docker compose down        # SANS -v : le volume emauth_bench_pgdata est conservé
```
> Ne pas utiliser `docker compose down -v` ni `docker volume rm` sans autorisation explicite (destruction du volume hors mandat).

## Tests (17 au total)
| Fichier | Scénario |
|---|---|
| `tests/01-compose.test.mjs` | Configuration du banc (présence, images épinglées, port 5433, liaison locale, pas de `latest`, **T-11 volume PG18 `/var/lib/postgresql`**) |
| `tests/02-fixtures.test.mjs` | Séparation des données fictives (marqueur synthétique, domaines réservés, cas négatif) |
| `tests/03-secrets.test.mjs` | Exclusion des secrets réels (cas négatif : faux secret détecté) |
| `tests/04-availability.test.mjs` | **T-10** : disponibilité réelle (services démarrés, PG `healthy`, Keycloak HTTP, PG TCP). BLOQUÉ si Docker absent ou banc arrêté ; sinon mesure réelle. |
| `tests/05-availability-logic.test.mjs` | **T-12** : logique de décision de disponibilité à **doubles** (banc démarré → PASS, composant injoignable → rouge, préconditions → BLOQUÉ, parsing Windows CRLF). Verrouille le correctif du 04-11. |
| `lib/bench-status.mjs` | Logique pure de décision (testée par T-12) + parsing `docker compose ps`. |

## Sécurité
- Aucun secret réel dans le dépôt ou les preuves ; identifiants de test fictifs uniquement.
- Les preuves d'exécution sont expurgées (chemins personnels, secrets).
- Ne pas modifier/affaiblir une assertion pour obtenir un PASS.

## Références
- Catalogue et étude CI : [Blueprint/Sprints/Sprint-03/Livrables/S03-3-CATALOGUE-TESTS-CI.md](../Blueprint/Sprints/Sprint-03/Livrables/S03-3-CATALOGUE-TESTS-CI.md)
- Fiche de mandat : [Blueprint/Sprints/Sprint-03/Livrables/S03-1-FICHE-MANDAT-FAISABILITE.md](../Blueprint/Sprints/Sprint-03/Livrables/S03-1-FICHE-MANDAT-FAISABILITE.md)
- Matrice de versions : [Blueprint/Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md](../Blueprint/Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md)

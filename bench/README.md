# Banc synthétique EM Auth — harness de tests (S03.3)

**Statut :** test-first. Les tests sont écrits **avant** la configuration du banc. La configuration (`compose.yaml`, `fixtures/`) sera produite en **S03.4** ; les tests passeront alors du rouge au vert, **sans modification des assertions**.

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

> **Directive permanente :** les commandes sont fournies à chaque implémentation pour que l'utilisateur vérifie de son côté. Toutes les commandes ci-dessous sont à lancer depuis la **racine du dépôt**, sauf mention.

### 1. Préparer les identifiants de test (hors dépôt)
```powershell
cd bench
Copy-Item .env.example .env
# Puis éditer bench/.env et remplacer CHANGE_ME par des valeurs de TEST fictives.
```
`.env` est ignoré par git (ne jamais le committer).

### 2. Rejouer l'ensemble des tests (Node 24 requis)
```powershell
cd bench
npm test
# équivalent : node --test
```
- Un test ciblé : `node --test tests/01-compose.test.mjs`
- Rapport détaillé : `node --test --test-reporter=spec`
- **Attendu après production de la config :** 11 verts, 0 rouge, 1 bloqué (T-10 disponibilité si Docker/banc non démarré).

### 3. Résoudre / vérifier les digests des images (Docker démarré)
```powershell
# depuis la racine du dépôt
powershell -ExecutionPolicy Bypass -File .\scripts\resoudre-digests.ps1
# -> produit EM-AUTH-DIGESTS-<date>.txt à renvoyer à l'agent
```

### 4. Démarrer le banc (pull + conteneurs, S03.4 après feu vert)
```powershell
cd bench
docker compose up -d
docker compose ps          # état des conteneurs
docker compose logs -f     # journaux (Ctrl+C pour quitter)
```

### 5. Test de disponibilité (après démarrage du banc)
```powershell
cd bench
node --test tests/04-availability.test.mjs
# Vérification manuelle complémentaire :
docker compose ps
# Keycloak local : http://127.0.0.1:8080  ; PostgreSQL local : 127.0.0.1:5433
```

### 6. Arrêt NON destructif (conserve le volume)
```powershell
cd bench
docker compose down        # SANS -v : le volume emauth_bench_pgdata est conservé
```
> Ne pas utiliser `docker compose down -v` ni `docker volume rm` sans autorisation explicite (destruction du volume hors mandat).

## Tests
| Fichier | Scénario |
|---|---|
| `tests/01-compose.test.mjs` | Configuration du banc (présence, images épinglées, port 5433, liaison locale, pas de `latest`) |
| `tests/02-fixtures.test.mjs` | Séparation des données fictives (marqueur synthétique, domaines réservés, cas négatif) |
| `tests/03-secrets.test.mjs` | Exclusion des secrets réels (cas négatif : faux secret détecté) |
| `tests/04-availability.test.mjs` | Disponibilité des composants réels (précondition, BLOQUÉ si Docker absent) |

## Sécurité
- Aucun secret réel dans le dépôt ou les preuves ; identifiants de test fictifs uniquement.
- Les preuves d'exécution sont expurgées (chemins personnels, secrets).
- Ne pas modifier/affaiblir une assertion pour obtenir un PASS.

## Références
- Catalogue et étude CI : [Blueprint/Sprints/Sprint-03/Livrables/S03-3-CATALOGUE-TESTS-CI.md](../Blueprint/Sprints/Sprint-03/Livrables/S03-3-CATALOGUE-TESTS-CI.md)
- Fiche de mandat : [Blueprint/Sprints/Sprint-03/Livrables/S03-1-FICHE-MANDAT-FAISABILITE.md](../Blueprint/Sprints/Sprint-03/Livrables/S03-1-FICHE-MANDAT-FAISABILITE.md)
- Matrice de versions : [Blueprint/Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md](../Blueprint/Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md)

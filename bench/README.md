# Banc synthétique EM Auth — harness de tests (S03.3)

**Statut :** test-first. Les tests sont écrits **avant** la configuration du banc. La configuration (`compose.yaml`, `fixtures/`) sera produite en **S03.4** ; les tests passeront alors du rouge au vert, **sans modification des assertions**.

## Périmètre
- Laboratoire **synthétique, isolé, données 100 % fictives**, plafond **0 €**.
- Composants réels de test : **Keycloak 26.8.1** + **PostgreSQL 18.6** (conteneurs), orchestrés par Docker Compose.
- **PostgreSQL du banc publié sur `5433`** (le poste a un PostgreSQL natif sur 5432 — non invasif).
- Liaison **locale uniquement** (`127.0.0.1`), aucune exposition publique.
- **Arrêt non destructif** : `docker compose down` sans `-v` (volumes conservés).

## Runner
- **`node:test`** (intégré Node, zéro dépendance ajoutée). Cible : **Node 24.22.2**.
- Commande : `npm test` (ou `node --test`). Découverte automatique de `tests/*.test.mjs`.

## Exécuter les tests
```bash
cd bench
npm test
```
- **S03.3 (actuel) :** rouge fonctionnel attendu (configuration absente). Le test de disponibilité est BLOQUÉ si Docker n'est pas présent.
- **S03.4 (à venir) :** après production de `compose.yaml` + `fixtures/` et démarrage du banc, les mêmes assertions doivent passer au vert.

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

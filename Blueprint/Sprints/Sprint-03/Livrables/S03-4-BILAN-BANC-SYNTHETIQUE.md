# S03.4 — Bilan de clôture : banc synthétique (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-03-4-BANC-SYNTHETIQUE](../SS-03-4-BANC-SYNTHETIQUE.md) · **Sprint :** [Sprint-03](../README.md) · **Amont :** [mandat S03.1](S03-1-FICHE-MANDAT-FAISABILITE.md), [versions S03.2](S03-2-MATRICE-VERSIONS-DEPENDANCES.md), [tests/CI S03.3](S03-3-CATALOGUE-TESTS-CI.md)
**Statut : CLOS (technique) — soumis au checkpoint.** Banc réel démarré et vérifié sur le poste ; disponibilité T-10 **verte (déclarée par l'utilisateur le 04-11)**. Transmission à [03.5](../SS-03-5-BILAN-TRANSITION.md) **préparée, non exécutée**.

> **Périmètre rappelé :** laboratoire **synthétique, isolé, données 100 % fictives**, plafond **0 €**. Ce bilan **ne prétend pas** avoir livré une intégration OIDC, une MFA ou une production. Un démarrage de banc ne prouve qu'un scénario de laboratoire, pas une aptitude à la production.

---

## 1. Préconditions cumulatives (fiche §Préconditions) — toutes remplies

| Précondition | État | Référence |
|---|---|---|
| G2 + actions précises autorisées (machine, opérateur, téléchargements, commandes, données, réseau, stockage, conservation, arrêt) | ✅ | Mandat utilisateur 04-11 ; [S03.1](S03-1-FICHE-MANDAT-FAISABILITE.md) |
| Capacité du poste vérifiée avec l'accord du propriétaire | ✅ | PROC-111352 : RAM 6,76 GiB libres / 23,86 ; disque 18,24 Go ; Docker 29.8.0 + Compose v2 |
| Versions / compatibilité examinées en 03.2 | ✅ | KC 26.8.1 · PG 18.6 · Node 24.22.2 + `node:test`, validées |
| Tests + préconditions établis en 03.3 (test-first, rouge enregistré) | ✅ | [Catalogue S03.3](S03-3-CATALOGUE-TESTS-CI.md) : 9 rouges fonctionnels observés avant config |
| Données / identifiants fictifs, sans secrets réels, chemins/volumes autorisés | ✅ | `bench/fixtures/` (synthetic:true, domaines réservés) ; `bench/.env` hors dépôt |

---

## 2. Environnement isolé préparé (activité 2)

- **Configuration :** `bench/compose.yaml` — 2 services réels, images **épinglées tag + digest** :
  - `quay.io/keycloak/keycloak:26.8.1@sha256:3f3c5f8e03c614774b4bd9173b88391fefa4153bfc010d8012d59ad825377332`
  - `postgres:18.6@sha256:3a4264520e121176619f54ff867d12774bc81e95e7b84db58d63bccdb6144b81`
  - Digests résolus **2×** sur le poste (121025 et 123000, identiques) — preuves sanitées dans `Livrables/`.
- **Comptes / données fictifs :** base `keycloak`, utilisateur `keycloak`, admin de bootstrap `admin` (mot de passe fictif via `bench/.env`, **hors dépôt**). Fixtures `alice@example.com` / `bob@example.org` (domaines réservés, marqueur `synthetic:true`).
- **Volume identifié :** `emauth_bench_pgdata` (nommé, dédié au banc), monté sur `/var/lib/postgresql` (convention PG18+, correctif T-11).
- **Séparation production :** aucun lien avec une base ou un service de production ; PostgreSQL du banc sur **5433** (le PostgreSQL natif du poste, 5432, n'est pas touché).
- **Secrets de test protégés :** `.env` ignoré par git (`.gitignore`), `.env.example` avec valeurs `CHANGE_ME_test_only` ; scan secrets = **0 motif réel**.

## 3. Démarrage réel + exposition effective (activité 3)

> Exécuté **par l'utilisateur sur son poste** (pas par l'agent ; sandbox sans Docker). Preuve : [S03-4-PREUVE-DEMARRAGE-POSTE.txt](S03-4-PREUVE-DEMARRAGE-POSTE.txt).

- `docker compose up -d` → **3/3** : réseau + volume créés, **PostgreSQL `healthy` (7,4 s)**, **Keycloak `started`** puis `Up`.
- **État effectif vérifié (pas seulement la config prévue) :** colonne PORTS de `docker compose ps` = **`127.0.0.1:8080->8080`** et **`127.0.0.1:5433->5432`**. L'interface d'admin Keycloak et la base **ne sont pas publiques** (boucle locale uniquement). Le port management 9000 **n'est pas publié**.
- Keycloak : schéma créé, realm `master` initialisé, admin de bootstrap créé, démarré en **83,6 s** ; banc **stable ~2 h** (checkpoints PostgreSQL réguliers, sans erreur).
- **Disponibilité T-10 : VERTE, déclarée par l'utilisateur le 04-11** (« c'est vert »). La sortie capturée correspondante reste **à archiver** (commande fournie en §8) ; la disponibilité est par ailleurs étayée par les journaux de démarrage capturés (PG `healthy`, KC `started`, 2 h stables).

## 4. Résultats des tests — mêmes assertions + cas négatifs (activité 4)

**Harness : 17 tests** (`node:test`, zéro dépendance ajoutée). Méthode test-first respectée : tests écrits avant la config, rouge fonctionnel observé, puis vert **sans affaiblir d'assertion**.

| Environnement | Résultat | Détail |
|---|---|---|
| **Sandbox agent** (Node 22, Docker absent) | **16 verts / 0 rouge / 1 bloqué** | T-10 BLOQUÉ (précondition Docker absente, pas un rouge fonctionnel) |
| **Poste réel** (Node 24, Docker, banc démarré) | **17 verts attendus** | T-10 **vert déclaré** par l'utilisateur ; autres tests déjà confirmés verts sur le poste |

- **Cas négatifs et contrôles de séparation inclus et verts :** T-08neg (domaine non réservé refusé), T-09neg (faux secret détecté), T-12neg (banc démarré mais composant injoignable → rouge fonctionnel, pas bloqué).
- **Tests à doubles vs composants réels :** T-12/T-12neg/T-12b/T-12c = **doubles** (logique de décision, entrées synthétiques) ; T-10 = **composants réels** (sondes `docker compose ps`, `docker inspect`, HTTP Keycloak, TCP PostgreSQL). Les autres tests = configuration/fixtures (statiques).
- **Aucune prétention OIDC/MFA :** le démarrage du banc et la disponibilité **ne prouvent pas** une intégration OIDC ou une MFA (hors périmètre S03).

## 5. Chaîne logicielle + CI (activité 5)

- **Contrôles locaux exécutés :** suite `node --test` (sandbox + poste), validation YAML du compose, scan secrets, vérification des liens.
- **CI : NON EXÉCUTÉE / BLOQUÉE.** Aucun workflow ; protections de branche et permissions Actions **non vérifiables** (403 intégration). **Repli local** documenté, **sans équivalence** de branche protégée (voir [Catalogue S03.3 §3-4](S03-3-CATALOGUE-TESTS-CI.md)). Un repli local ne démontre pas la fermeture d'une branche privée.

## 6. Ressources, incidents, arrêt (activité 6)

**Ressources conservées (inventaire) :**
- **Volume `emauth_bench_pgdata` : CONSERVÉ** (après `down` sans `-v`). Il contient désormais les données de labo initialisées (schéma Keycloak, realm `master`, admin fictif).
- **Images** KC 26.8.1 + PG 18.6 (tirées, conservées en cache local).
- **`bench/.env`** sur le poste (identifiants fictifs, hors dépôt).
- Conteneurs + réseau `bench_default` : **supprimés par `down`** (non destructif pour les données).

**Occupation :** temps de démarrage observés (Quarkus augmentation 30,9 s ; bootstrap KC 61,1 s ; démarrage KC 83,6 s ; PG healthy 7,4 s). **RAM/CPU précis pendant l'exécution : NON MESURÉ** (pas de `docker stats` capturé) — ne pas extrapoler ; la vérification de capacité amont indiquait une marge suffisante.

**Incidents réellement observés (tous deux corrigés en test-first) :**
1. **Volume PostgreSQL 18** (04-11) : `postgres exited (1)` — montage `/var/lib/postgresql/data` refusé par PG18+. Correctif T-11 (monter `/var/lib/postgresql`). Preuve : [S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt](S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt).
2. **Faux BLOQUÉ T-10** (04-11) : stub S03.3 déclarant « banc non démarré » sans consulter le banc. Correctif T-12 + T-10 réécrit avec sondes réelles. Preuve : [S03-4-PREUVE-CORRECTIF-T10.txt](S03-4-PREUVE-CORRECTIF-T10.txt).

**Arrêt vérifié :** `docker compose down` → **3/3**, conteneurs + réseau supprimés, **volume conservé** (non destructif). Aucune suppression de volume/fichier hors mandat.

## 7. Critères de sortie (fiche §Critères) — vérification

| Critère | État |
|---|---|
| Composants réels + versions identifiés | ✅ KC 26.8.1, PG 18.6, digests épinglés |
| Données fictives | ✅ fixtures + comptes de test, 0 secret réel |
| Périmètre réseau **constaté** | ✅ `127.0.0.1` (colonne PORTS effective), pas d'exposition publique |
| Tests correspondants + journaux expurgés | ✅ 17 tests, preuves `.txt` sanitées |
| Absence d'observation = INCONNU/NON EXÉCUTÉ, pas PASS | ✅ appliqué (CI NON EXÉCUTÉE/BLOQUÉE ; OIDC/MFA NON EXÉCUTÉ ; occupation précise NON MESURÉE ; capture T-10 à archiver) |
| Problème critique / exposition non autorisée → arrêt + escalade | ✅ aucun exposition non autorisée ; les 2 incidents ont été traités et corrigés |

## 8. Commande pour archiver la preuve T-10 verte (à renvoyer à l'agent)

> Pour compléter la preuve de disponibilité réelle (déclarée verte), capturer la sortie dans un `.txt` expurgeable :

```powershell
cd bench
node --test --test-reporter=spec tests/04-availability.test.mjs 2>&1 | Out-File -Encoding utf8 ..\EM-AUTH-T10-VERT.txt
# BUT : capturer la sortie T-10 dans un .txt UTF-8 (éviter l'UTF-16 par défaut de PowerShell).
# ATTENDU : T-10 vert (banc démarré). Puis renvoyer EM-AUTH-T10-VERT.txt à l'agent pour archivage sanitée.
```

## 9. Écarts et limites

- **T-10 vert = déclaration utilisateur** (04-11) ; capture `.txt` à archiver (§8). Disponibilité étayée par les journaux de démarrage capturés.
- **CI NON EXÉCUTÉE / BLOQUÉE** ; repli local sans équivalence de branche protégée.
- **Sandbox ≠ poste réel** (Node 22 vs 24, Docker absent) ; les composants réels n'ont tourné que sur le poste.
- **Occupation RAM/CPU précise non mesurée** pendant l'exécution.
- **Aucune intégration OIDC, MFA ou production** livrée ou prétendue (hors périmètre S03).

## 10. Transmission à 03.5 (préparée, NON exécutée)

**À rassembler par 03.5 (bilan) :** les preuves réelles 03.1→03.4 (mandat, versions, rouge attendu, correctifs autorisés, retests, logs expurgés, environnement, statut), en **séparant** disponibilité observée / tests à doubles / composants réels / CI / protections de branche.

**État transmis :**
- Banc synthétique **opérationnel et vérifié** (démarrage, exposition locale, disponibilité T-10 verte déclarée, arrêt non destructif).
- **17 tests** verts (hors précondition Docker en sandbox) ; cas négatifs inclus.
- **2 incidents corrigés** (volume PG18, faux BLOQUÉ T-10), preuves rouge→vert.
- **CI NON EXÉCUTÉE/BLOQUÉE** ; ressources conservées (volume + images).

**Objectifs futurs S04 (non testés en S03, à ne pas lancer sans demande) :** client fictif + IdP de test, application synthétique, OIDC Code + PKCE, contrôles state/nonce/issuer/audience/redirect, session + CSRF. **G1/G2/autorisation S04 restent séparés** ; ne pas créer le dossier détaillé S04 ni exécuter ses travaux.

---

## Checkpoint

**S03.4 CLOS (technique), soumis.** La suite logique est **03.5 (bilan + relais S04)**, qui nécessite un **feu vert utilisateur** distinct. **Arrêt ici** : pas de saut vers 03.5, pas de création du dossier S04.

## Note export — liens hors `Blueprint`

Ce livrable référence le code du harness `bench/` (racine du dépôt, hors `Blueprint`) et les fiches sources Sprint-03 (dans `Blueprint`, liens relatifs). Les preuves `.txt` sont dans `Livrables/`. Aucun identifiant ni secret publié.

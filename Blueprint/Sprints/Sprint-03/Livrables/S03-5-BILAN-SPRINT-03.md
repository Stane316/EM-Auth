# S03.5 — Bilan du Sprint-03 et décision (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-03-5-BILAN-TRANSITION](../SS-03-5-BILAN-TRANSITION.md) · **Sprint :** [Sprint-03](../README.md)
**Entrées :** [mandat S03.1](S03-1-FICHE-MANDAT-FAISABILITE.md), [versions S03.2](S03-2-MATRICE-VERSIONS-DEPENDANCES.md), [tests/CI S03.3](S03-3-CATALOGUE-TESTS-CI.md), [banc S03.4](S03-4-BILAN-BANC-SYNTHETIQUE.md), [journal](JOURNAL-EXECUTION-S03.md)
**Statut : BILAN RENDU — décision de clôture S03 présentée à la personne habilitée.** Aucune sécurité globale, conformité ou clôture technique complète n'est déclarée (preuves/autorisations manquantes signalées).

> **Méthode (fiche 03.5) :** uniquement les résultats **effectifs** de 03.1→03.4. Chaque preuve est reliée à son scénario, sa version et son environnement. Les observations sont **séparées** : disponibilité / tests à doubles / composants réels / CI / protections de branche. Un contrôle non observé = **NON EXÉCUTÉ, INCONNU ou BLOCKED**, jamais PASS. La fiche source référence la [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) — **lien hors `Blueprint`, absence volontaire signalée** (non corrigée).

---

## 1. Vue d'ensemble des sous-sprints (résultats effectifs)

| Sous-sprint | Objet | Statut effectif | Livrable(s) | Commit(s) |
|---|---|---|---|---|
| **03.1** | Mandat & faisabilité | **VALIDÉ** (utilisateur) | [Fiche mandat](S03-1-FICHE-MANDAT-FAISABILITE.md) | `12300ac`, `3762262` |
| **03.2** | Versions & dépendances | **VALIDÉES** (utilisateur) | [Matrice versions](S03-2-MATRICE-VERSIONS-DEPENDANCES.md) | `a67edb8` |
| **03.3** | Tests-first + étude CI | **Exécuté** (rouge observé) ; CI **NON EXÉCUTÉE/BLOQUÉE** | [Catalogue](S03-3-CATALOGUE-TESTS-CI.md), [preuve rouge](S03-3-PREUVE-TESTS-ROUGE.txt), [retest vert](S03-3-PREUVE-RETEST-VERT.txt) | `8168e9c` |
| **03.4** | Banc synthétique réel | **CLOS (technique), soumis** ; T-10 vert déclaré | [Bilan banc](S03-4-BILAN-BANC-SYNTHETIQUE.md) + 3 preuves | `cb58e77`, `de13830`, `0c70f2f`, `0933969` |
| **03.5** | Bilan + relais S04 | **RENDU** (ce document) + [transmission S04](S03-5-TRANSMISSION-S04.md) | présent livrable | (commit à venir) |

**HEAD de rendu :** `0933969` (branche `arena/b6e9d1a0-em-auth`, local == distant). **S01/S02 ne sont PAS réputés exécutés** (roadmap validée, mais exécution non déduite de dossiers/commits isolés).

## 2. Inventaire de versions (effectif, épinglé)

| Composant | Version | Empreinte / détail | Statut |
|---|---|---|---|
| Keycloak | **26.8.1** | `sha256:3f3c5f8e03c614774b4bd9173b88391fefa4153bfc010d8012d59ad825377332` · OpenJDK 21 embarqué · Apache-2.0 | Validée, digests confirmés 2× |
| PostgreSQL | **18.6** | `sha256:3a4264520e121176619f54ff867d12774bc81e95e7b84db58d63bccdb6144b81` · EOL 2030-11-14 · licence type BSD/MIT | Validée, digests confirmés 2× |
| Node (cible) | **24.22.2** | runner `node:test` (zéro dépendance ajoutée) | Validée ; sandbox agent = Node 22.22.3 (≠ cible) |
| Docker (poste) | **Server 29.8.0** | Compose v2 · WSL2 | Observé sur le poste |
| Coût | **0 €** | licences gratuites (Docker Desktop free éducation/personnel) | Confirmé |

Digestes résolus **2× sur le poste** (`EM-AUTH-DIGESTS-20261104-121025.txt` et `-123000.txt`, **identiques**), preuves sanitées dans `Livrables/`.

## 3. Preuves de tests — rouge/vert, séparées par nature

**Méthode test-first respectée :** tests écrits **avant** la config ; rouge fonctionnel observé ; correctifs autorisés ; retest **mêmes assertions** ; cas négatifs préservés.

| Étape | Environnement | Résultat | Preuve |
|---|---|---|---|
| Rouge initial S03.3 (12 tests) | sandbox Node 22 | **9 rouges fonctionnels** (config absente) + 2 verts (contrôles négatifs) + 1 bloqué | [S03-3-PREUVE-TESTS-ROUGE.txt](S03-3-PREUVE-TESTS-ROUGE.txt) |
| Retest après config (12 tests) | sandbox + poste | **11 verts / 0 rouge / 1 bloqué** | [S03-3-PREUVE-RETEST-VERT.txt](S03-3-PREUVE-RETEST-VERT.txt) |
| Correctif volume PG18 (T-11, 13 tests) | sandbox | rouge T-11 observé → **12 verts / 1 bloqué** | [S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt](S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt) |
| Correctif T-10 (T-12, 17 tests) | sandbox | rouge T-12/T-12neg observé → **16 verts / 0 rouge / 1 bloqué** | [S03-4-PREUVE-CORRECTIF-T10.txt](S03-4-PREUVE-CORRECTIF-T10.txt) |
| Disponibilité réelle (poste, banc démarré) | poste Node 24 + Docker | **T-10 vert déclaré** par l'utilisateur (04-11) | [démarrage poste](S03-4-PREUVE-DEMARRAGE-POSTE.txt) ; capture T-10 **à archiver** |

**Séparation des natures de tests (17 au total) :**
- **Composants réels :** T-10 (sondes `docker compose ps`, `docker inspect`, HTTP Keycloak, TCP PostgreSQL). Vert **déclaré** sur le poste ; bloqué en sandbox (Docker absent).
- **Tests à doubles :** T-12/T-12neg/T-12b/T-12c (logique de décision, entrées synthétiques). Verts sandbox.
- **Configuration / fixtures (statiques) :** T-01→T-09, T-11. Verts sandbox + poste.
- **Cas négatifs / contrôles de séparation :** T-08neg (domaine non réservé refusé), T-09neg (faux secret détecté), T-12neg (composant injoignable → rouge, pas bloqué). Verts.

**Aucune assertion affaiblie pour obtenir un PASS.** Les 2 corrections légitimes de tests (T-11 ignore commentaires ; T-10 réécrit) sont documentées avec ancien résultat + retest.

## 4. Composants réels, disponibilité, exposition, arrêt (observations)

- **Démarrage réel (poste utilisateur) :** `docker compose up -d` → 3/3 ; PostgreSQL `healthy` (7,4 s), Keycloak `started` (83,6 s) ; banc **stable ~2 h**. Preuve : [démarrage poste](S03-4-PREUVE-DEMARRAGE-POSTE.txt).
- **Exposition constatée (état effectif, pas seulement prévu) :** colonne PORTS = `127.0.0.1:8080` et `127.0.0.1:5433`. Admin Keycloak + base **non publics** ; port management 9000 non publié.
- **Disponibilité :** T-10 **vert déclaré** (04-11). Capture `.txt` à archiver (commande fournie au bilan S03.4 §8).
- **Arrêt non destructif vérifié :** `docker compose down` → 3/3, conteneurs + réseau supprimés, **volume `emauth_bench_pgdata` conservé**.

## 5. CI et protections de branche — statuts DISTINCTS

| Élément | Statut | Détail |
|---|---|---|
| **CI (workflows)** | **NON EXÉCUTÉE / BLOQUÉE** | Aucun workflow `.github/` ; aucun compte/service activé, aucune dépense |
| **Protections de branche `main`** | **INCONNU (non vérifiable)** | 403 « Resource not accessible by integration » — ≠ preuve d'absence |
| **Permissions GitHub Actions** | **INCONNU (non vérifiable)** | 403 intégration |
| **Rulesets** | **`[]` (vide, observé)** | Aucun ruleset actif |
| **Repli local** | **Exécuté** | `node --test` sandbox + poste ; **n'offre pas** l'équivalence d'une branche protégée |

**Conclusion :** un repli local seul **ne démontre pas** la fermeture/protection d'une branche privée. CI et protections restent **NON EXÉCUTÉES / BLOQUÉES / INCONNUES** tant que non vérifiées et autorisées. Détail : [Catalogue S03.3 §3-4](S03-3-CATALOGUE-TESTS-CI.md).

## 6. Incidents réellement observés (tous deux corrigés en test-first)

1. **Volume PostgreSQL 18** (04-11, poste) : `postgres exited (1)` — montage `/var/lib/postgresql/data` refusé par PG18+ (PR docker-library #1259). **Correctif T-11** : monter `/var/lib/postgresql`. Rouge observé → vert. Preuve dédiée.
2. **Faux BLOQUÉ T-10** (04-11, poste) : stub S03.3 déclarant « banc non démarré » sans consulter le banc (banc `Up` depuis 2 h). **Correctif T-12 + T-10 réécrit** avec sondes réelles. Rouge observé → vert. Preuve dédiée.

Aucun incident critique non résolu ; aucune exposition non autorisée observée.

## 7. Ressources et conservation (inventaire effectif)

| Ressource | État |
|---|---|
| Volume `emauth_bench_pgdata` | **CONSERVÉ** (données de labo initialisées : schéma Keycloak, realm `master`, admin fictif) |
| Images KC 26.8.1 + PG 18.6 | Tirées, conservées en cache local du poste |
| `bench/.env` (poste) | Identifiants fictifs, **hors dépôt** (ignoré par git) |
| Conteneurs + réseau `bench_default` | Supprimés par `down` (non destructif pour les données) |
| Occupation RAM/CPU précise | **NON MESURÉE** pendant l'exécution (pas de `docker stats` capturé) — ne pas extrapoler |

Aucune suppression de volume/fichier hors mandat. Capacité amont (PROC-111352) : RAM 6,76 GiB libres, disque 18,24 Go — marge suffisante constatée avant démarrage.

## 8. Écarts et limites qualifiés

| Écart / limite | Qualification | Impact |
|---|---|---|
| CI non exécutable / non vérifiable | **BLOCKED** (objectif CI) | Pas de vérification automatique bloquante ; repli local seulement |
| Protections de branche non vérifiables (403) | **INCONNU** | Aucune équivalence de branche protégée affirmée |
| T-10 vert = déclaration utilisateur, capture non archivée | **Preuve partielle** | Disponibilité étayée par journaux capturés ; capture `.txt` à compléter |
| Sandbox ≠ poste (Node 22 vs 24, Docker absent) | **Limite d'environnement** | Composants réels testés uniquement sur le poste |
| Occupation RAM/CPU précise non mesurée | **INCONNU** | Ne pas extrapoler à la production |
| Aucune intégration OIDC / MFA / production | **Hors périmètre S03** | Objectifs S04+ ; un banc ne prouve pas une intégration |
| Modèle opérateur « toi et moi » (DEC-04) | **Réserve** | 2 humains indépendants à requalifier pour pilote réel G3+ |
| Juridique avant données réelles (DEC-05) | **Prérequis futur** | Aucune donnée réelle traitée en S03 |
| Roadmap + 560 liens cassés | **Absences volontaires** | Signalées pour export, non corrigées |

**Aucun écart critique bloquant le périmètre du banc synthétique** (objectif S03). Les écarts CI/protections sont **BLOCKED/INCONNU** pour leurs objectifs propres, pas pour le banc.

## 9. Décisions et autorisations (effectives)

- **G0** (dépôt/outillage) : ✅ ; **G2** (PoC synthétique) : ✅ franchie explicitement (04-11) ; **G1** (construction cible) : **non requise pour le banc**, statut séparé pour S04.
- **Versions validées** (KC 26.8.1 · PG 18.6 · Node 24.22.2) ; **écriture/exécution/développement autorisés** (04-11).
- **Périmètre technique validé** : `127.0.0.1` seul, KC 8080, PG banc 5433, volumes dédiés, arrêt non destructif.
- **Décisions UC-03 applicables :** DEC-01 (scénario B synthétique), DEC-04 (opérateur toi et moi), DEC-05 (juridique avant données réelles), DEC-08 (Compose, pas Testcontainers), DEC-09 (connect-pg-simple différé), DEC-10 (jose S04.4), DEC-14 (Faker manuel), DEC-15 (preuves `.txt`).
- **Autorisation S04 : NON acquise** (statut séparé, à décider).

## 10. Proposition de clôture S03 — décision à la personne habilitée

**Périmètre S03 = préparation + validation du banc synthétique** (pas l'intégration OIDC). Sur ce périmètre :
- Mandat, versions, tests, composants réels, exposition, disponibilité (déclarée), arrêt : **obtenus et revus**.
- **Réserves explicites :** CI **NON EXÉCUTÉE/BLOQUÉE**, protections **INCONNUES**, capture T-10 **à archiver**, occupation précise **non mesurée**.

**En conséquence, je ne déclare NI sécurité globale, NI conformité, NI clôture technique complète.** Je présente à la personne habilitée (ANIAMBOSSOU Stane, DEC-04) la décision suivante :

> **Clôturer S03 pour son périmètre (banc synthétique validé), avec les réserves ci-dessus, et ouvrir la décision S04 séparément.** La clôture technique complète (avec CI/protections vérifiées) reste **subordonnée** à la levée des écarts BLOCKED/INCONNU.

**Décision attendue de la personne habilitée :** (A) approuver la clôture S03 avec réserves + préparer S04 ; (B) demander la levée préalable d'un écart (ex. archiver capture T-10, vérifier CI) ; (C) autre instruction.

## 11. Relais S04

Voir la fiche dédiée : [S03-5-TRANSMISSION-S04.md](S03-5-TRANSMISSION-S04.md) — **prérequis et objectifs futurs, S04 NON lancé, dossier détaillé NON créé.**

---

## Checkpoint

**Bilan S03 rendu, décision présentée.** J'attends la décision de la personne habilitée (§10). **Aucun travail S04 exécuté, aucun dossier détaillé S04 créé.** Arrêt après cette unité.

## Note export — liens hors `Blueprint`

La fiche source 03.5 référence la [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) (`EM-AUTH/10-ROADMAP/`, **hors `Blueprint`, absence volontaire signalée**, non corrigée). Le code du harness `bench/` est à la racine du dépôt. Les liens internes (fiches Sprint-03, livrables, preuves) sont dans `Blueprint` et relatifs. Aucun identifiant ni secret publié.

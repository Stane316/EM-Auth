# Journal d'exécution — Sprint 03 (LIVRABLE, dossier distinct)

**Version :** 1.0 · **Date ouverture :** 4 novembre 2026 · **Auteur :** agent Arena
**Objet :** tracer l'avancement réel des sous-sprints S03.1 → S03.5, les checkpoints et les autorisations. Ce journal est un livrable nouveau dans `Livrables/` ; il ne modifie aucun document existant (tronc commun). Il ne présume aucun résultat non exécuté.

**Légende statut :** `NON COMMENCÉ` · `EN COURS` · `SOUMIS (checkpoint)` · `VALIDÉ utilisateur` · `BLOCKED`.

---

## État des sous-sprints

| Sous-sprint | Livrable | Statut | Preuve / note |
|---|---|---|---|
| **03.1 Mandat et faisabilité** | [S03-1-FICHE-MANDAT-FAISABILITE.md](S03-1-FICHE-MANDAT-FAISABILITE.md) | **VALIDÉ utilisateur** | Périmètre technique confirmé le 04-11 (port 5433, arrêt non destructif). Faisabilité documentaire FAISABLE sous mandat. |
| **03.2 Versions et dépendances** | [S03-2-MATRICE-VERSIONS-DEPENDANCES.md](S03-2-MATRICE-VERSIONS-DEPENDANCES.md) | **VALIDÉ utilisateur** | Versions validées le 04-11 (Keycloak 26.8.1, PostgreSQL 18.6, Node 24.22.2 + node:test). Digests à figer S03.4. |
| **03.3 Tests d'abord et CI** | [S03-3-CATALOGUE-TESTS-CI.md](S03-3-CATALOGUE-TESTS-CI.md) + harness `bench/` | **SOUMIS (checkpoint)** | 12 tests écrits AVANT la config, exécutés : 9 rouges fonctionnels, 2 verts (contrôles négatifs), 1 bloqué (Docker). Étude CI : CI NON EXÉCUTÉE/BLOQUÉE + repli local. Banc NON construit. |
| 03.4 Banc synthétique | `bench/compose.yaml` + `bench/fixtures/` + [Bilan S03.4](S03-4-BILAN-BANC-SYNTHETIQUE.md) | **CLOS (technique) — SOUMIS** | Banc réel démarré et vérifié sur le poste ; **T-10 vert déclaré par l'utilisateur (04-11)**. 17 tests (16 V / 1 B sandbox ; 17 V attendus poste). 2 incidents corrigés (volume PG18, faux BLOQUÉ T-10). Exposition 127.0.0.1 constatée, arrêt non destructif (volume conservé). CI NON EXÉCUTÉE/BLOQUÉE. Capture T-10 à archiver. Transmis à 03.5. |
| 03.5 Bilan et relais | [Bilan S03](S03-5-BILAN-SPRINT-03.md) + [Transmission S04](S03-5-TRANSMISSION-S04.md) | **RENDU — décision présentée** | Résultats effectifs 03.1–03.4 rassemblés ; écarts qualifiés (CI BLOCKED, protections INCONNU, capture T-10 à archiver). Clôture S03 avec réserves proposée à la personne habilitée. S04 NON lancé, dossier détaillé NON créé. Attend la décision. |

---

## Entrées du journal

### 04-11-2026 — S03.1 engagé (documentaire) puis soumis au checkpoint

- **Déclencheur :** l'utilisateur a transmis le tronc commun + les 5 prompts du Sprint 03 (feu vert pour engager S03). Application de la règle d'arrêt après chaque sous-sprint → **S03.1 seul** ce tour.
- **Vérifications effectuées (documentaires) :** lecture `README.md` Sprint-03 + fiche `SS-03-1` ; contrôle des décisions attestées ([04-DOSSIER §0](../../../Audit-reprise/04-DOSSIER-DECISIONS-RECOMMANDATIONS.md)) ; relecture des preuves `.txt` (ENV-CHECK 10:56, PROC-CHECK 11:13).
- **Droits constatés :** G2 reçue par écrit (distincte de la roadmap) ; machine autorisée + mesurée ; opérateur « toi et moi » ; données fictives manuelles ; plafond 0 € ; familles de versions + Compose confirmées. **G1 non franchie** (construction cible) ; S01/S02 non réputés exécutés.
- **Livrable produit :** fiche de mandat (§1 droits, §2 périmètre technique proposé à confirmer, §3 capacité, §4 inconnues I-01→I-08, §5 procédure d'arrêt, §6 faisabilité documentaire **FAISABLE sous mandat**, §7 transmission 03.2, §8 contrôles/limites/risques).
- **Point saillant :** PostgreSQL **natif** détecté sur le poste (10 proc + pg_ctl) → proposition de port **5433** pour le PostgreSQL du banc afin d'éviter un conflit 5432 (non invasif).
- **Aucun acte technique :** pas de pull, pas de conteneur, pas de test, pas de diagnostic supplémentaire sur le poste. Exécution technique **EN ATTENTE** des autorisations précises (§2) et des sous-sprints 03.2/03.3.
- **Checkpoint :** soumis à l'utilisateur — confirmation du périmètre technique précis (§2) et feu vert pour S03.2.
- **Git :** travail sur `arena/b6e9d1a0-em-auth` ; livrables S03.1 commités **`12300ac`**, push vérifié **local == distant** (après erreurs GitHub 500 transitoires, retry réussi).

### 04-11-2026 — Checkpoint S03.1 validé, puis S03.2 engagé (documentaire) et soumis

- **Décision utilisateur (04-11) :** « je valide le périmètre technique proposé (§3), en particulier le port **5433** pour le PostgreSQL du banc et l'**arrêt non destructif**. Feu vert pour **S03.2** (versions exactes + digests + licences + avis de sécurité, **documentaire, sans rien télécharger**) ». → S03.1 **VALIDÉ** ; S03.2 engagé.
- **Recherches datées du 04-11 (sources officielles) :** Keycloak **26.8.1** (patch sécu 13-10-2026, image `quay.io/keycloak/keycloak:26.8.1`, **OpenJDK 21 embarqué**, 26.8.x seule ligne supportée) ; **PostgreSQL 18.6** (mineure corrective 13-08-2026, **compatible Keycloak officiellement**, 18.x testé) ; **Node 24.22.2** (Maintenance LTS, upgrade patch depuis 24.14.0) ; **body-parser CVE-2026-111181** (High, correctifs 1.20.9/2.4.0) consigné pour S04 (non applicable au banc, aucun composant installé déclaré vulnérable).
- **Licences vérifiées :** Keycloak Apache 2.0 ; PostgreSQL PostgreSQL License ; Node MIT ; Docker Engine Apache 2.0 ; **Docker Desktop gratuit usage personnel/éducation** (cas étudiant → 0 €).
- **Digests : INCONNU** — la résolution exige un accès registre (= téléchargement), hors mandat documentaire S03.2. Procédure exacte consignée + script **`scripts/resoudre-digests.ps1`** préparé (**non exécuté**, à lancer avec le mandat S03.4).
- **Livrable produit :** matrice versions/licences/compatibilité/avis + recommandation + inconnues I-01/I-07/I-09/I-10 + transmission 03.3.
- **Aucun acte technique :** pas de pull, pas d'installation, pas de test, pas de digest résolu.
- **Checkpoint :** soumis à l'utilisateur — validation de la recommandation de versions + feu vert pour S03.3 (tests d'abord + CI, sous mandat d'écriture/exécution).

### 04-11-2026 — Checkpoint S03.2 validé, puis S03.3 exécuté (tests + étude CI) et soumis

- **Décision utilisateur (04-11) :** versions validées (Keycloak 26.8.1 · PostgreSQL 18.6 · Node 24.22.2 + `node:test`) ; feu vert S03.3 ; **écriture/exécution/développement autorisés**.
- **Test-first :** harness `bench/` créé (runner `node:test`, zéro dépendance). **12 tests écrits AVANT la configuration du banc** (`compose.yaml`, `fixtures/` non produits — ce sera S03.4).
- **Exécution (sandbox, Node v22.22.3, Docker absent) :** `node --test` → **9 ROUGES fonctionnels** (config absente), **2 VERTS** (contrôles négatifs séparation/secrets), **1 BLOQUÉ** (disponabilité T-10, Docker absent = précondition infrastructure, pas rouge). Preuve : [S03-3-PREUVE-TESTS-ROUGE.txt](S03-3-PREUVE-TESTS-ROUGE.txt).
- **Correction harness :** `node --test tests/` échouait (MODULE_NOT_FOUND = panne infrastructure) → corrigé en `node --test` (découverte auto). Distinction panne/rouge respectée.
- **Étude CI (gh) :** dépôt privé ; **aucun workflow** ; protection branche main + permissions Actions = **403 non vérifiable** (≠ absence) ; rulesets `[]`. → **CI NON EXÉCUTÉE/BLOQUÉE**, repli local documenté (≠ branche protégée). Aucun compte/dépense/service activé.
- **Assertions figées** pour le retest S03.4 (aucune affaiblie pour obtenir PASS).
- **Banc NON construit** (S03.4). Aucun pull, aucun conteneur, aucun secret réel.
- **Checkpoint :** soumis à l'utilisateur — feu vert pour S03.4 (construction du banc + retest vert des mêmes assertions).

### 04-11-2026 — Préparation S03.4 : configuration produite, digests analysés, retest vert

- **NOUVELLE DIRECTIVE PERMANENTE (utilisateur, 04-11) :** « toujours m'envoyer les commandes lorsque tu finis les implémentations des fonctionnalités, pour que je m'assure qu'à mon niveau tout soit opérationnel ». → **À chaque fin d'implémentation, fournir les commandes exactes à l'utilisateur.** Consigné ici et appliqué (voir `bench/README.md` §Commandes + synthèse chat).
- **Demande utilisateur :** produire `bench/compose.yaml` (versions, port 5433, liaisons 127.0.0.1, volume dédié) + `bench/fixtures/` ; être capable de rejouer tous les tests ; analyser le fichier de digests ; fournir/exécuter le test de disponibilité.
- **Digests reçus et analysés** ([EM-AUTH-DIGESTS-20261104-121025.txt](EM-AUTH-DIGESTS-20261104-121025.txt), résolus sur le poste, Docker Server 29.8.0, méthode buildx imagetools inspect) : Keycloak 26.8.1 → `sha256:3f3c5f8e…77332` ; PostgreSQL 18.6 → `sha256:3a426452…44b81`. Format valide (64 hex). **Épinglés dans `compose.yaml` (tag@digest).**
- **Configuration produite :** `bench/compose.yaml` (Keycloak 26.8.1 + PostgreSQL 18.6, port 5433, liaison 127.0.0.1, volume nommé `emauth_bench_pgdata`, identifiants via `.env` hors dépôt) ; `bench/fixtures/users.json` (synthétique, domaines réservés) ; `bench/.env.example` + `bench/.gitignore`. YAML validé (PyYAML), ports/liaison/volume conformes.
- **Retest (mêmes assertions, aucune modifiée) :** `node --test` → **11 VERTS, 0 rouge, 1 BLOQUÉ** (T-10 disponibilité, Docker absent sandbox). Preuve : [S03-3-PREUVE-RETEST-VERT.txt](S03-3-PREUVE-RETEST-VERT.txt).
- **Commandes fournies** (directive permanente) : préparation `.env`, `npm test`, digests, `docker compose up/ps/logs/down`, test de disponibilité — voir `bench/README.md` et la synthèse chat.
- **Pas de démarrage de conteneurs** (Docker absent sandbox ; le démarrage réel + disponibilité sur le poste attendent le **feu vert S03.4** de l'utilisateur).
- **Checkpoint :** préparation soumise ; l'utilisateur donnera le go pour S03.4 après vérification de son côté.

### 04-11-2026 — S03.4 engagé par l'utilisateur : tests verts sur le poste, incident volume PG18 corrigé (test-first)

- **Retours utilisateur (sorties de commandes sur le poste) :** `npm test` / `node --test` / `node --test --test-reporter=spec` → **11 verts, 0 rouge, 1 bloqué** (T-10) ; `node --test tests/01-compose.test.mjs` → 6 verts. **Les tests sont donc confirmés verts sur le poste réel (Node 24).**
- **Digests 123000 analysés** ([EM-AUTH-DIGESTS-20261104-123000.txt](EM-AUTH-DIGESTS-20261104-123000.txt)) : **identiques** à 121025 → références stables, déjà épinglées dans le compose. (Note : `resoudre-digests.ps1` se lance depuis la **racine**, pas depuis `bench/` — l'utilisateur a corrigé le chemin.)
- **INCIDENT réel au `docker compose up -d` :** `emauth-bench-postgres exited (1)` — « in 18+ … pg_ctlcluster … PostgreSQL data in /var/lib/postgresql/data (unused mount/volume) ». Images bien tirées (digests), réseau + volume créés, mais PostgreSQL refuse de démarrer.
- **Cause racine (recherche datée) :** PostgreSQL 18 (PR docker-library/postgres **#1259**) a déplacé le répertoire de données ; le volume doit être monté sur **`/var/lib/postgresql`** (pas `/var/lib/postgresql/data`, convention ≤17). L'image stocke dans `/var/lib/postgresql/18/docker` et refuse l'ancien montage même vide.
- **Correctif test-first :** ajout **T-11** (montage `/var/lib/postgresql`) AVANT correctif → **rouge observé** ; puis `compose.yaml` corrigé (`emauth_bench_pgdata:/var/lib/postgresql`). **Correction légitime de T-11 documentée** : ignorer les commentaires (un commentaire citant l'ancien chemin créait un faux positif) ; ancien résultat rouge, retest vert.
- **Retest final :** **13 tests, 12 verts, 0 rouge, 1 bloqué** (T-10 disponibilité, Docker absent sandbox). Preuve : [S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt](S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt).
- **Volume :** `emauth_bench_pgdata` (créé par le lancement échoué) est **vide** ; le nouveau montage permettra une initialisation propre. **Aucune suppression de volume** (arrêt non destructif respecté ; `docker compose down` sans `-v` déjà fait par l'utilisateur).
- **Commandes fournies** (directive permanente) pour re-démarrer le banc corrigé + disponibilité — voir synthèse chat et `bench/README.md`.
- **Checkpoint :** l'utilisateur re-lance le banc corrigé sur son poste ; disponibilité réelle à consigner ensuite.

### 04-11-2026 (suite) — Banc démarré avec succès sur le poste ; faux BLOQUE T-10 corrigé ; 2 directives permanentes

- **Analyse des sorties du poste (preuve [S03-4-PREUVE-DEMARRAGE-POSTE.txt](S03-4-PREUVE-DEMARRAGE-POSTE.txt), provenance utilisateur) :** `docker compose up -d` → **3/3, PostgreSQL `healthy` (7,4 s), Keycloak `started`** ; initdb au bon chemin `/var/lib/postgresql/18/docker` (**correctif T-11 confirmé en réel**) ; Keycloak crée son schéma + admin, démarre en 83,6 s ; banc **stable ~2 h** ; exposition **127.0.0.1** confirmée (colonne PORTS) ; `docker compose down` **non destructif** (volume conservé). Les 2 lignes `ERROR … does not exist` sont du **bruit normal de premier démarrage** (Liquibase teste puis crée ses tables).
- **Commande « qui ne finit jamais » = `docker compose logs -f` :** flux **continu** par conception (`-f` = follow), arrêt par **Ctrl+C** ; ce n'est **pas un plantage** et le Ctrl+C de l'utilisateur n'a rien cassé (banc `Up 2 hours` ensuite). **Ma consigne était mal calibrée** → remplacée par `docker compose logs --tail 50` (sortie finie) dans le README.
- **ANOMALIE réelle (défaut de l'agent) :** T-10 rendait « BLOQUE : banc non démarré » **alors que le banc tournait depuis 2 h**. Cause : **stub S03.3** qui, après détection de Docker, déclarait « banc non démarré » **sans jamais consulter le banc** → T-10 ne pouvait jamais passer. Mon annonce « T-10 passera une fois le banc démarré » était donc fausse en l'état.
- **Correctif test-first T-10 (preuve [S03-4-PREUVE-CORRECTIF-T10.txt](S03-4-PREUVE-CORRECTIF-T10.txt)) :** extraction fidèle du stub dans `bench/lib/bench-status.mjs` → ajout de tests à **doubles** T-12/T-12neg/T-12b/T-12c (`bench/tests/05-availability-logic.test.mjs`) → **rouge observé (2 échecs)** → logique réelle + T-10 réécrit avec sondes réelles (`docker compose ps`, `docker inspect`, HTTP `http://127.0.0.1:8080/realms/master`, TCP `127.0.0.1:5433`) → **retest vert, mêmes assertions**. Harness **17 tests : 16 verts / 0 rouge / 1 bloqué** (T-10, Docker absent sandbox). Sur le poste avec banc démarré, T-10 doit passer **vert**.
- **Environnement agent :** sandbox re-clonée (refs perdues) → restaurée via `fetch` + `reset --mixed origin/arena` (arbre vérifié identique à `de13830`, aucun fichier perdu).
- **NOUVELLES DIRECTIVES PERMANENTES (utilisateur, ce message) :**
  1. **Bloc git merge nommé EN TÊTE** de chaque livraison de commandes : récupérer le travail de l'agent (`fetch`), l'intégrer à `develop` par un **commit de merge nommé** (`--no-ff -m "merge(...)"`), puis `push`. **`develop` local = base de vérité** ; le travail arena s'y ajoute. **Ne pas obliger l'utilisateur à pousser ses travaux locaux avant** (`--autostash`). Pas de conflit forcé, pas de force-push ; en cas de conflit → `abort` + transmettre.
  2. **Expliquer le but et le résultat attendu de CHAQUE commande** fournie (pédagogie), que le résultat soit bon ou non.
- **Checkpoint :** l'utilisateur récupère via le bloc git merge, relance le banc et rejoue T-10 (doit être vert). Disponibilité réelle à consigner pour clore S03.4. **Arrêt ici** (pas de saut vers S03.5).

### 04-11-2026 (clôture) — S03.4 CLOS (technique) : T-10 vert déclaré, bilan rendu, transmission à 03.5

- **Retour utilisateur :** « c'est vert nous pouvons continuer » + réémission du **Prompt 03.4 officiel**. **T-10 est donc vert sur le poste** (déclaration utilisateur ; la sortie capturée reste à archiver via la commande fournie). La disponibilité réelle est par ailleurs étayée par les journaux de démarrage capturés (PG `healthy`, KC `started`, ~2 h stables).
- **Application du tronc commun + fiche SS-03-4 :** relecture mandat/versions/critères ; suite exécutable ; rouge attendu déjà enregistré (S03.3). Banc réel isolé (KC 26.8.1 + PG 18.6 épinglés, données fictives, volume dédié, secrets hors dépôt). Démarrage + **exposition effective constatée** (`127.0.0.1`, colonne PORTS). Mêmes tests + cas négatifs rejoués. CI **NON EXÉCUTÉE/BLOQUÉE** (repli local). Ressources conservées, **arrêt non destructif vérifié**.
- **Bilan de clôture rendu :** [S03-4-BILAN-BANC-SYNTHETIQUE.md](S03-4-BILAN-BANC-SYNTHETIQUE.md) — mappé sur les 6 activités + critères de sortie de la fiche. **Aucune prétention OIDC/MFA/production.**
- **Rejeu sandbox (vérification agent) :** **17 tests, 16 verts / 0 rouge / 1 bloqué** (T-10, Docker absent). Mêmes assertions.
- **Environnement agent :** sandbox re-clonée (refs perdues) → restaurée via `fetch` + `reset --mixed origin/arena` (arbre vérifié identique à `0c70f2f`, aucun fichier perdu).
- **Transmission à 03.5 : PRÉPARÉE, NON EXÉCUTÉE.** 03.5 (bilan + relais S04) attend un **feu vert utilisateur distinct**. Pas de création du dossier détaillé S04, pas d'exécution de ses travaux.
- **Checkpoint :** S03.4 clos (technique), soumis. **Arrêt ici.** L'utilisateur décidera de lancer 03.5.

### 04-11-2026 — S03.5 EXÉCUTÉ (feu vert utilisateur) : bilan S03 rendu, décision présentée, relais S04 préparé

- **Mandat :** feu vert utilisateur explicite pour 03.5 + réémission du **Prompt 03.5 officiel**. Application du tronc commun + fiche `SS-03-5-BILAN-TRANSITION`.
- **Rassemblement des résultats effectifs 03.1→03.4 (uniquement) :** mandats (03.1 VALIDÉ), versions (03.2 VALIDÉES, digests confirmés 2×), préconditions, rouge/vert (03.3 : 9 rouges → retest vert ; 03.4 : 17 tests), composants réels (banc démarré poste), CI/protections (NON EXÉCUTÉE/BLOQUÉE, INCONNU), incidents (volume PG18 + faux BLOQUÉ T-10, corrigés), ressources (volume + images conservés), arrêt (non destructif vérifié).
- **Séparation des natures :** disponibilité observée / tests à doubles (T-12) / composants réels (T-10) / CI / protections de branche — statuts distincts. Contrôle non observé = NON EXÉCUTÉ/INCONNU/BLOCKED, pas PASS.
- **Écarts qualifiés :** CI **BLOCKED**, protections **INCONNU** (403), capture T-10 **à archiver** (déclaration utilisateur), occupation RAM/CPU **non mesurée**, sandbox ≠ poste, aucune OIDC/MFA/production (hors périmètre).
- **Livrables rendus :** [S03-5-BILAN-SPRINT-03.md](S03-5-BILAN-SPRINT-03.md) (bilan daté, reproductible, mappé sur les 6 activités + critères de la fiche) + [S03-5-TRANSMISSION-S04.md](S03-5-TRANSMISSION-S04.md) (prérequis + objectifs futurs S04).
- **Décision présentée à la personne habilitée (ANIAMBOSSOU Stane, DEC-04) :** clôturer S03 pour son périmètre (banc synthétique validé) **avec réserves**, et ouvrir la décision S04 séparément. **Aucune sécurité globale, conformité ou clôture technique complète déclarée** (preuves/autorisations manquantes signalées).
- **Garde-fous respectés :** **S04 NON lancé, dossier détaillé S04 NON créé** ; roadmap + 560 liens = absences volontaires signalées, non corrigées ; documents existants préservés.
- **Vérification agent :** suite rejouée sandbox → **17 tests, 16 verts / 0 rouge / 1 bloqué** (T-10, Docker absent). HEAD `0933969` = origin, arbre propre avant édition.
- **Checkpoint :** bilan rendu, décision en attente. **Arrêt ici.** La personne habilitée choisira (A) clôture S03 avec réserves + instruction S04 distincte, (B) lever un écart d'abord, (C) suspendre.

---

## Règles rappelées (tronc commun)

- Préserver les documents existants (ni modifiés, ni déplacés, ni supprimés) ; nouveaux livrables dans `Livrables/`.
- Distinguer faits / hypothèses / recommandations / décisions / résultats ; n'inventer ni version, digest, coût, test ni approbation.
- Vérifier mandat, machine, opérateur, données fictives, réseau, ressources, téléchargements, conservation, arrêt **avant chaque action technique** ; sans autorisation → préparation documentaire + BLOCKED.
- Aucun client/donnée réelle, service exposé, compte externe, dépense, pilote ou production implicite. Ne détruire aucun volume/fichier hors mandat.
- Sandbox ≠ poste réel. Preuves expurgées. Arrêt après chaque sous-sprint ; silence ≠ accord.
- **DIRECTIVE PERMANENTE (04-11) : à chaque fin d'implémentation de fonctionnalité, TOUJOURS fournir à l'utilisateur les commandes exactes** (tests, exécution, vérification) pour qu'il confirme de son côté que tout est opérationnel. Ne jamais oublier les commandes.
- **DIRECTIVE PERMANENTE (04-11, suite) : fournir EN TÊTE de chaque livraison le bloc git de récupération + merge nommé vers `develop` + push.** `develop` local = base de vérité ; arena s'y ajoute par commit de merge nommé (`--no-ff -m "merge(...)"`). Ne pas obliger l'utilisateur à pousser ses travaux locaux avant (`--autostash`). Pas de force-push ; conflit → `abort` + transmettre.
- **DIRECTIVE PERMANENTE (04-11, suite) : expliquer le but et le résultat attendu de CHAQUE commande fournie** (pédagogie), que le résultat soit bon ou non.
# S03.3 — Catalogue de tests, résultats rouge/vert et étude CI (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-03-3-TEST-FIRST-CI](../SS-03-3-TEST-FIRST-CI.md) · **Sprint :** [Sprint-03](../README.md) · **Amont :** [mandat S03.1](S03-1-FICHE-MANDAT-FAISABILITE.md), [matrice versions S03.2](S03-2-MATRICE-VERSIONS-DEPENDANCES.md)
**Statut :** tests écrits et exécutés (rouge attendu observé), étude CI rendue, soumis au checkpoint. **Le banc n'est PAS construit** (S03.4). Les documents existants sont préservés.

> **Mandat reçu (message utilisateur du 04-11) :** versions validées (Keycloak 26.8.1 · PostgreSQL 18.6 · Node 24.22.2 + `node:test`) ; feu vert S03.3 ; **écriture/exécution/développement autorisés**.
> **Méthode test-first :** les tests sont écrits **avant** la configuration du banc (`bench/compose.yaml`, `bench/fixtures/`) qui sera produite en S03.4. On observe l'**échec dû au comportement manquant** (rouge fonctionnel), sans le confondre avec une panne d'infrastructure (BLOQUÉ). Les **mêmes assertions** seront rejouées en S03.4.

---

## 1. Emplacement et runner

- **Code du harness :** `bench/` (nouveau dossier à la racine, séparé de la documentation `Blueprint/`). Runner **`node:test`** (intégré Node, **zéro dépendance ajoutée**), conformément à S03.2.
- **Commande :** `cd bench && npm test` (ou `node --test`). Découverte automatique des fichiers `bench/tests/*.test.mjs`.
- **Preuve d'exécution :** [S03-3-PREUVE-TESTS-ROUGE.txt](S03-3-PREUVE-TESTS-ROUGE.txt) (sortie complète, chemins sandbox expurgés).

**Environnement d'exécution de S03.3 :** **sandbox agent** (Node v22.22.3, Docker **absent**, Java absent) — **pas le poste réel** (Node 24.22.2 + Docker). Les tests de configuration s'exécutent dans la sandbox (runtime Node valide) ; les tests exigeant Docker sont **BLOQUÉS** ici et seront exécutés sur le poste autorisé en S03.4. La version Node de la sandbox (22) diffère de la cible (24) ; les assertions `node:test` sont compatibles, et l'exécution définitive sera sur Node 24.

---

## 2. Catalogue de tests et résultats observés (S03.3)

| Test | Scénario | Précondition | Résultat attendu S03.3 | **Observé** |
|---|---|---|---|---|
| **T-01** | Manifeste Compose présent | Node valide | Rouge (config absente) | 🔴 ROUGE |
| **T-02** | Service keycloak, image `26.8.1` | Node valide | Rouge | 🔴 ROUGE |
| **T-03** | Service postgres, image `18.6` | Node valide | Rouge | 🔴 ROUGE |
| **T-04** | PostgreSQL publié `5433:5432` (pas 5432) | Node valide | Rouge | 🔴 ROUGE |
| **T-05** | Liaison locale `127.0.0.1`, pas `0.0.0.0` | Node valide | Rouge | 🔴 ROUGE |
| **T-06** | Aucun tag flottant `:latest` | Node valide | Rouge | 🔴 ROUGE |
| **T-07** | Fixtures synthétiques présentes | Node valide | Rouge | 🔴 ROUGE |
| **T-08** | Fixtures marquées synthétiques + domaines réservés | Node valide | Rouge | 🔴 ROUGE |
| **T-08neg** | Cas négatif : le contrôle refuse un domaine non réservé | Node valide | Vert (contrôle) | 🟢 VERT |
| **T-09** | Aucun secret réel dans la config | Node valide | Rouge | 🔴 ROUGE |
| **T-09neg** | Cas négatif : le détecteur rejette un faux secret synthétique | Node valide | Vert (contrôle) | 🟢 VERT |
| **T-10** | Disponibilité composants réels (Docker/Keycloak/PG) | **Docker requis** | BLOQUÉ (précondition) | ⚪ BLOQUÉ (Docker absent sandbox) |

**Résumé : 12 tests → 9 ROUGES fonctionnels, 2 VERTS (contrôles négatifs), 1 BLOQUÉ (infrastructure).**

**Interprétation :**
- Les **9 rouges** sont le **rouge fonctionnel attendu** : la configuration du banc (`compose.yaml`, `fixtures/`) n'existe pas encore — c'est précisément ce que S03.4 produira. L'environnement est valide (Node présent), donc ce n'est **pas** une panne.
- Les **2 verts** (T-08neg, T-09neg) vérifient que les **contrôles** de séparation des données et d'exclusion des secrets fonctionnent (cas négatifs : un domaine réel est refusé, un faux secret est détecté, un identifiant de test fictif n'est pas flaggé). Ils resteront identiques en S03.4.
- Le **bloqué** (T-10) est une **précondition d'infrastructure** (Docker absent dans la sandbox), **pas un rouge fonctionnel**. Il sera exécuté sur le poste autorisé avec Docker, après démarrage du banc (S03.4).

**Aucune assertion n'a été modifiée ou affaiblie pour obtenir un PASS.** Les assertions sont figées pour le retest S03.4.

---

## 3. Étude de la CI privée et des protections (réellement disponible)

Conformément à l'activité 5 de la fiche, vérification via `gh` du dépôt `Stane316/EM-Auth` :

| Élément | Résultat observé | Interprétation |
|---|---|---|
| Visibilité du dépôt | **privé** (`private: true`) | Confirmé |
| Workflows CI (`.github/workflows/`) | **absent** | **Aucune CI configurée** |
| Protection de branche `main` | **403 « Resource not accessible by integration »** | **NON VÉRIFIÉ** (le jeton d'intégration ne peut pas lire ce réglage) — **≠ preuve d'absence** |
| Rulesets | **`[]`** (vide) | Aucun ruleset actif |
| Permissions GitHub Actions | **403 « Resource not accessible by integration »** | **NON VÉRIFIÉ** |
| Permissions du jeton | admin/push/maintain = true | Le jeton peut pousser, mais pas lire les réglages de protection/Actions |

**Conclusion CI : CI NON EXÉCUTÉE / BLOQUÉE.** Aucune CI n'est en place ; la disponibilité réelle de GitHub Actions et des protections de branche **n'est pas vérifiable** avec les permissions actuelles (403). L'hypothèse « GitHub Free privé ne fournit pas la protection classique des branches » (source antérieure de la fiche) reste une **hypothèse non vérifiée**, pas un fait établi. **Aucun compte créé, aucun service activé, aucune dépense.**

**Réviseur indépendant :** le modèle opérateur attesté (DEC-04) est « toi et moi » — pour le labo synthétique, l'utilisateur est le réviseur. Pour un pilote réel (G3+), deux humains indépendants seront à requalifier. **Aucune protection de branche techniquement équivalente n'est affirmée.**

---

## 4. Repli local documenté

Puisque la CI n'est pas disponible/vérifiable, la vérification repose sur le **repli local** :
- **Commande :** `cd bench && npm test` sur le **poste autorisé** (Node 24.22.2 + Docker), puis en S03.4 après démarrage du banc.
- **Traçabilité :** chaque exécution produit une preuve `.txt` horodatée (commande, environnement, résultats), expurgée de secrets et de chemins personnels.
- **Limite explicite :** le repli local **n'offre pas** la protection d'une branche techniquement protégée (pas de revue obligatoire imposée par la plateforme, pas de vérification automatique bloquante). Il ne faut **pas** prétendre une sécurité équivalente. La CI et les protections restent **NON EXÉCUTÉES / BLOQUÉES** tant qu'elles ne sont pas vérifiées et autorisées.

---

## 5. Préconditions et transmission à 03.4

**Préconditions testables définies :** runtime Node valide ; chemins autorisés (`bench/`) ; composants requis (Keycloak 26.8.1, PostgreSQL 18.6) ; jeux fictifs ; ports 8080/5433 ; liaison 127.0.0.1 ; absence de secrets.

**Transmis à [SS-03-4-BANC-SYNTHETIQUE](../SS-03-4-BANC-SYNTHETIQUE.md) :**
- Le harness `bench/` et ses **12 tests** (assertions figées, à rejouer telles quelles).
- Le **rouge attendu** observé (9 rouges) → S03.4 doit produire `compose.yaml` + `fixtures/` pour les faire passer au vert, **sans modifier les assertions**.
- Le test de disponibilité T-10 (BLOQUÉ ici) → à exécuter sur le poste avec Docker, après démarrage du banc.
- Les versions validées (S03.2), le périmètre (port 5433, 127.0.0.1, arrêt non destructif), et la contrainte PostgreSQL natif.
- **Rappel :** S03.4 ne commence qu'avec G2 (acquise) + autorisations précises + versions validées + tests prêts (ce livrable). Il exécute les **mêmes tests**, y compris les cas négatifs, et consigne les preuves expurgées.

---

## 6. Contrôles réellement exécutés, limites, risques

**Contrôles exécutés :** écriture des 12 tests ; exécution `node --test` dans la sandbox (Node 22) ; observation du rouge fonctionnel (9) et du bloqué (1) ; étude CI via `gh` (privé, pas de workflow, protections 403, rulesets vides). **Aucun banc construit, aucun conteneur, aucun pull, aucun secret réel.**

**Limites :** exécution sandbox ≠ poste réel (Node 22 vs 24, Docker absent) ; CI/protections non vérifiables (403) ; le rouge observé est celui de la configuration absente, pas d'un comportement du banc. **Risques :** confusion panne/rouge (réponse : T-10 classé BLOQUÉ), assertion affaiblie (réponse : assertions figées), protection CI supposée (réponse : NON VÉRIFIÉ, repli local ≠ branche protégée).

**Décision / transmission :** résultats et étude CI rendus ; checkpoint utilisateur avant S03.4 (construction du banc + retest vert).

---

## 7. Addendum S03.4 (évolution du harness — 04-11-2026)

> L'historique S03.3 ci-dessus est **préservé tel quel**. Cet addendum acte les évolutions apportées en S03.4, en test-first, sans affaiblir d'assertion existante.

**Nouveaux tests (le harness passe de 12 à 17) :**

| Test | Fichier | Scénario | Origine |
|---|---|---|---|
| **T-11** | `01-compose.test.mjs` | Volume PostgreSQL monté sur `/var/lib/postgresql` (convention PG18+, pas `/data`) | Incident volume PG18 du 04-11 (rouge observé avant correctif, puis vert) |
| **T-12** | `05-availability-logic.test.mjs` | Banc démarré + composants joignables → PASS (doubles) | Régression du faux BLOQUE T-10 observé sur le poste |
| **T-12neg** | `05-availability-logic.test.mjs` | Banc démarré mais Keycloak injoignable → rouge fonctionnel (doubles) | Cas négatif du correctif T-10 |
| **T-12b** | `05-availability-logic.test.mjs` | Préconditions absentes (Docker absent / banc arrêté) → BLOQUÉ (doubles) | Garde-fou |
| **T-12c** | `05-availability-logic.test.mjs` | Parsing Windows CRLF de `docker compose ps --services` (doubles) | Robustesse Windows |

**Correctif T-10 :** l'ancien stub S03.3 déclarait « banc non démarré » sans jamais consulter le banc (faux BLOQUE observé sur le poste, banc `Up` depuis 2 h). T-10 mesure désormais l'état réel : services démarrés (`docker compose ps`), santé PostgreSQL (`docker inspect`), Keycloak HTTP (`http://127.0.0.1:8080/realms/master`), PostgreSQL TCP (`127.0.0.1:5433`). La logique de décision pure vit dans `bench/lib/bench-status.mjs`, couverte par les tests à doubles T-12. **Méthode :** extraction fidèle du stub → T-12 rouge observé (2 échecs) → correctif → retest vert (mêmes assertions).

**Comptages actuels (17 tests) :** sandbox (Docker absent) → **16 verts, 0 rouge, 1 bloqué** (T-10). Poste avec banc démarré → **17 verts, 0 rouge, 0 bloqué** attendu.

**Preuves :** [S03-4-PREUVE-CORRECTIF-T10.txt](S03-4-PREUVE-CORRECTIF-T10.txt) (rouge→vert), [S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt](S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt) (T-11), [S03-4-PREUVE-DEMARRAGE-POSTE.txt](S03-4-PREUVE-DEMARRAGE-POSTE.txt) (démarrage réel, provenance utilisateur).

---

## Note export — liens hors `Blueprint`

Ce livrable référence le dépôt GitHub `Stane316/EM-Auth` (hors dépôt, pour l'étude CI) et les fiches sources `EM-AUTH/07-ENGINEERING/` (TEST_STRATEGY, SECURE_ENGINEERING_CI — **absences volontaires** hors `Blueprint`, signalées pour l'export). Les liens internes (fiches Sprint-03, livrables S03.1/S03.2, preuve) sont dans `Blueprint` et relatifs. Le code du harness est dans `bench/` (racine du dépôt).
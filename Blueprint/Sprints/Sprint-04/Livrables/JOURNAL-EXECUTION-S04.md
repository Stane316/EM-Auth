# Journal d'exécution — Sprint-04 (Intégration OIDC et BFF synthétique)

**Objet :** tracer l'avancement réel des sous-sprints S04.1 → S04.5, les checkpoints et les autorisations. Livrable nouveau dans `Livrables/` ; il ne modifie aucun document existant (tronc commun). Il ne présume aucun résultat non exécuté.
**Branche de travail unique :** `arena/b6e9d1a0-em-auth`. **Opérateur :** modèle « toi et moi » (DEC-04) — agent présente/prépare, ANIAMBOSSOU Stane corrige/contrôle.

---

## Tableau de statut

| Sous-sprint | Livrable | Statut | Notes |
|---|---|---|---|
| 04.1 Mandat et prérequis | [Fiche mandat](S04-1-FICHE-MANDAT-PREREQUIS.md) + [Étude CI](S04-1-CI-ETUDE-PROJET.md) | **RENDU + confirmations Q1–Q4 actées** | Portée S04 synthétique CONFIRMÉE (Q1) ; CI Phase 1 créée (Q2) ; `http://localhost` (Q3) ; capture T-10 à archiver (Q4). |
| 04.2 Contrat OIDC + menaces | [Contrat OIDC + modèle menaces](S04-2-CONTRAT-OIDC-MODELE-MENACES.md) | **DOCUMENTAIRE RENDU** | Flux Code + PKCE S256, validations, session/CSRF, autorisation ressource, menaces→scénarios S04-T01→T09, critères négatifs. Aucun développement. Transmis à 04.3. |
| 04.3 Tests d'abord | [Catalogue tests](S04-3-CATALOGUE-TESTS.md) + [Preuve rouge](S04-3-PREUVE-TESTS-ROUGE.txt) + harness `app/` | **EXÉCUTÉ — rouge fonctionnel observé** | 22 tests écrits AVANT le BFF : 16 rouges (comportement manquant), 4 verts (contrôles), 2 bloqués (intégration réelle). Assertions figées pour 04.4. Transmis à 04.4. |
| 04.4 Intégration BFF + session | [Catalogue intégration](S04-4-CATALOGUE-INTEGRATION.md) + [Preuve verte](S04-4-PREUVE-INTEGRATION.txt) + [Preuve réel poste](S04-4-PREUVE-REEL-POSTE.txt) + BFF `app/` | **EXÉCUTÉ — 20/22 verts sandbox ; 22/22 poste (réel PASS)** | BFF implémenté (lib logique pure + serveur openid-client). Mêmes assertions : 16 rouges → verts. **Intégration réelle exécutée sur le poste : 22/22 PASS (T01-reel + T09 réels).** Transmis à 04.5. |
| 04.5 Bilan + relais S05 | [Bilan + relais S05](S04-5-BILAN-RELAIS-S05.md) | **RENDU — effectif consolidé, S05 EN ATTENTE** | Scénarios qualifiés réel/double/bloqué ; écarts/réserves ; S04 démontré/ne démontré pas ; besoins futurs S05 (WebAuthn/récupération) non réalisés. Aucun lancement S05. |

---

## Entrées d'exécution

### 04-11-2026 — S04.1 EXÉCUTÉ (documentaire) : feu vert sprint 4 + directive CI ; portée à confirmer, exécution BLOCKED

- **Mandat reçu :** « mettons en place la CI, tu as mon feu vert pour passer au sprint 4 » + **Prompt 04.1 officiel**. Application du tronc commun + fiche `SS-04-1-MANDAT-PREREQUIS`.
- **Activité 1 (G2) :** décision **DEC-07 / G2** trouvée (04-11, ANIAMBOSSOU Stane) — portée = **banc synthétique borné (fictif, isolé, 0 €)**, couvre **S03**, ne mentionne pas explicitement le développement applicatif S04. Le « feu vert sprint 4 » est un **signal nouveau** enregistré, mais la portée S04 doit être **confirmée explicitement** (machine, opérateur, code, réseau, données fictives, conservation, arrêt). **Exécution technique S04 : BLOCKED** (Q1).
- **Activité 2 (preuves S03) :** preuves effectives vérifiées (banc démarré poste, versions/digests 2×, 17 tests, exposition 127.0.0.1, arrêt non destructif, bilan S03.5). Le plan S04 (28 oct.) présumait S03 non exécuté ; **des preuves existent depuis** (04-11). Réserves reportées : CI BLOCKED, protections INCONNU, capture T-10 à archiver. **S01/S02 non attestés exécutés.**
- **Activité 3 (machine/contexte) :** machine qualifiée (PROC-111352) ; contexte sécurisé navigateur + port BFF = INCONNU (à définir 04.2) ; client/app fictifs à créer sous mandat ; comptes/secrets fictifs hors dépôt.
- **Activité 4 (permissions) :** portée de chaque permission tabulée ; code/config/app/installation/CI = à confirmer ; conservation/arrêt = cadre acquis ; suppression volume = interdit hors mandat.
- **Activité 5 (G1/G2) :** G2 labo acquise (banc), extension S04 à confirmer ; G1 construction cible distincte, non requise pour le labo. Conception documentaire 04.2 possible sans exécution.
- **CI (directive utilisateur) :** état NON EXÉCUTÉE/BLOQUÉE ; faisabilité recherchée (Free privé 2 000 min/mois + 500 Mo, 0 € dans le quota, sources datées). **Livrable dédié** : [S04-1-CI-ETUDE-PROJET.md](S04-1-CI-ETUDE-PROJET.md) — projet de workflow Phase 1 (config/logique) + Phase 2 optionnelle (banc réel + secrets fictifs), guide d'activation pas-à-pas. **Activation BLOCKED** (vérifier Actions + autorisation de création).
- **Livrables rendus :** [S04-1-FICHE-MANDAT-PREREQUIS.md](S04-1-FICHE-MANDAT-PREREQUIS.md) + [S04-1-CI-ETUDE-PROJET.md](S04-1-CI-ETUDE-PROJET.md) + ce journal. Dossier distinct `Livrables/` créé sous Sprint-04 ; documents existants préservés.
- **Vérification agent :** sandbox re-clonée (refs perdues) → restaurée via `fetch` + `reset --mixed origin/arena` (arbre identique à `4f2783a`, aucun fichier perdu). Suite rejouée : **17 tests, 16 V / 0 R / 1 B** (T-10, Docker absent).
- **Questions bloquantes posées (avec recommandations) :** Q1 portée S04 synthétique (recommandé : approuver) ; Q2 CI (recommandé : Phase 1 d'abord) ; Q3 contexte navigateur (recommandé : http://localhost, labo) ; Q4 capture T-10 (recommandé : archiver).
- **Checkpoint :** 04.1 documentaire rendu, **exécution technique BLOCKED**. J'attends les confirmations Q1/Q2. **Aucun code/config/conteneur/workflow créé ou exécuté.** Arrêt après cette unité.

### 04-11-2026 — Confirmations Q1–Q4 + activation CI Phase 1 + S04.2 EXÉCUTÉ (documentaire)

- **Mandat reçu :** « je confirme le Q1, le Q2 ainsi que le Q3 et le Q4, passons donc au Prompt 04.2 ». **Q1 portée S04 synthétique CONFIRMÉE** (code BFF/app fictive, client OIDC fictif, dépendances, réseau local, 100 % fictif/0 €/arrêt non destructif) → BLOCKED « portée » levé. **Q2 CI CONFIRMÉE**. **Q3 `http://localhost` CONFIRMÉ**. **Q4 capture T-10 CONFIRMÉE** (fichier à transmettre). Addendum ajouté à la fiche mandat S04.1.
- **CI Phase 1 activée (Q2, action distincte de l'analyse 04.2) :** `.github/workflows/ci.yml` créé — `ubuntu-latest`, Node 24.22.2, `permissions: contents: read` (moindre privilège), exécute `node --test` dans `bench/` (16 tests config/logique ; T-10 BLOQUÉ banc absent sur runner). **Déclencheurs :** push `develop` + `arena/b6e9d1a0-em-auth`, PR vers `develop`. **Vérifié :** YAML valide ; commande CI reproduite localement → **17 tests, 16 V / 0 R / 1 B, exit 0** (CI verte attendue). **Activation effective sur GitHub : à confirmer par l'utilisateur** (Settings → Actions ; le jeton agent a 403, ne peut lire ce réglage). Phase 2 (banc réel + secrets fictifs) documentée, non activée.
- **S04.2 EXÉCUTÉ (documentaire, aucun développement) :** lecture fiche `SS-04-2` + recherche références sécurité (RFC 9700 Security BCP, PKCE RFC 7636, state/nonce, redirect exacte — sources datées). **Livrable :** [S04-2-CONTRAT-OIDC-MODELE-MENACES.md](S04-2-CONTRAT-OIDC-MODELE-MENACES.md) — acteurs/frontières (F1–F6), flux Code + PKCE S256 pas à pas (client confidentiel), validations déléguées bibliothèque OIDC (iss/signature/alg/aud/temps/nonce/state/PKCE), session serveur + cookies HttpOnly/Secure/SameSite + rotation + CSRF, autorisation côté ressource (identité≠droits), table menaces→scénarios S04-T01→T09, critères + scénarios négatifs pour 04.3. **Valeurs exactes (issuer/client_id/port/realm) NON inventées** — à fixer en environnement autorisé.
- **Points à confirmer signalés (04.2 §8) :** port BFF (candidat 3000), redirect_uri exacte, cohérence issuer front/back-channel Keycloak (`KC_HOSTNAME`), bibliothèque OIDC (candidat `openid-client`), cookie `Secure` en HTTP localhost (profil labo), stockage session (DEC-09).
- **Vérification agent :** suite rejouée → **17 tests, 16 V / 0 R / 1 B**. HEAD `907ed43` = origin avant édition, arbre propre.
- **Checkpoint :** CI Phase 1 créée + 04.2 documentaire rendu. **Aucun développement OIDC** (04.3/04.4 non engagés). Prochaine unité : **04.3 tests-first** (attend feu vert distinct + valeurs exactes fixées). Arrêt après cette unité.

### 04-11-2026 — S04.3 EXÉCUTÉ (tests-first) : 22 tests écrits avant le BFF, rouge fonctionnel observé

- **Mandat reçu :** Prompt 04.3 officiel (feu vert). Portée S04 synthétique déjà confirmée (Q1). Application tronc commun + fiche `SS-04-3-TEST-FIRST`.
- **Préconditions vérifiées :** mandat d'écriture/exécution (Q1), contrat 04.2 disponible, banc S03 documenté. Harness `app/` créé (distinct de `bench/`), fixtures fictives (`lab-config.json`, `users.json`, `synthetic:true`, domaines réservés). Valeurs labo **candidates** (issuer/client/redirect/port) à aligner avec le client Keycloak réel en 04.4.
- **Tests écrits AVANT le comportement (22) :** `01` transaction/state/redirect/PKCE (S04-T01/T02/T05) ; `02` validation jetons nonce/iss/aud/exp/signature/algorithme (S04-T03/T04) ; `03` session/cookie/fixation/CSRF (S04-T06) ; `04` droits ressource + panne injectée (S04-T07/T08) ; `05` contrôles (fixtures/secrets/domaines) ; `06` intégration réelle (S04-T01-reel/T09). Helper `load-bff.mjs` : module absent → `null` → assertion « comportement manquant ».
- **Première observation (sandbox Node 22, Docker absent) :** **22 tests → 16 ROUGES fonctionnels** (`failureType: testCodeFailure`, « comportement BFF manquant » — pas une panne ni un crash harness), **4 VERTS** (contrôles, refus sûrs conservés valides), **2 BLOQUÉS** (intégration réelle, banc/BFF absents). Preuve : [S04-3-PREUVE-TESTS-ROUGE.txt](S04-3-PREUVE-TESTS-ROUGE.txt).
- **Niveaux de preuve distingués :** doubles (logique pure + signature injectée) ≠ intégration réelle (`06`, bloquée). Panne injectée (T08) = réaction du BFF ; une panne réelle serait BLOCKED. **Aucune assertion affaiblie** pour provoquer un rouge ; les négatifs déjà PASS (contrôles) sont conservés.
- **Catalogue + traçabilité :** [S04-3-CATALOGUE-TESTS.md](S04-3-CATALOGUE-TESTS.md) (scénario/test/précondition/assertion/niveau/observation). Interface BFF attendue définie par les tests (`oidc/session/csrf/authz`), à implémenter en 04.4. README `app/` avec commandes (bloc git merge en tête + but/attendu).
- **Contrôles agent :** scan secrets `app/` = **0 motif réel** (faux secrets par concaténation, anti push-protection ; motif RSA redondant retiré) ; preuve expurgée (chemins → `<depot>/`). HEAD `ef1b201` = origin avant édition, arbre propre.
- **Checkpoint :** 04.3 rendu (suite exécutable + rouge fonctionnel consignés). **Aucun BFF implémenté.** Prochaine unité : **04.4 intégration BFF** (attend feu vert distinct ; implémentera `app/lib/`, créera le client/realm labo, rejouera les mêmes assertions). Arrêt après cette unité.

### 04-11-2026 — Retour utilisateur S04.3 : 17 échecs analysés ; 16 = rouges attendus, 1 = défaut d'ordre des préconditions corrigé

- **Retour utilisateur :** sorties du poste montrant **17 fail / 4 pass / 1 skipped** (au lieu de 16 rouges + 2 bloqués), avec le sentiment « pleines d'erreurs ». **Analyse :** les **16 rouges sont ATTENDUS et voulus** (tests-first : le BFF `app/lib/` n'est pas encore implémenté ; `testCodeFailure` « comportement BFF manquant »). Ce ne sont **pas des erreurs à corriger** — ils passeront au vert en **04.4** (implémentation du BFF), pas par affaiblissement d'assertions.
- **Le seul vrai défaut : `S04-T01-reel` (17e échec), rouge à tort.** Cause racine : sur le poste, le **banc tourne** (Keycloak joignable), donc le test franchissait les contrôles Docker/Keycloak puis atteignait `assert.ok(oidc)` avec le BFF absent → rouge. L'ordre des préconditions testait le **banc avant le BFF**. En tests-first, le BFF absent est une **précondition de l'intégration réelle** → doit être **BLOQUÉ**, pas rouge (le rouge fonctionnel est capturé par les doubles 01–05).
- **Correctif (correction légitime, documentée) :** dans `app/tests/06-real-integration.test.mjs`, vérifier le **BFF d'abord** (`loadBff('oidc')` → si absent, `t.skip` BLOQUÉ) ; import `assert` inutilisé retiré. **Aucune assertion affaiblie** ; l'assertion du flux réel est conservée pour 04.4.
- **Retest (mêmes assertions) :** **22 tests → 16 rouges / 4 verts / 2 bloqués**, quel que soit l'état du banc. `S04-T01-reel` = BLOQUÉ (skip), plus rouge. Preuve régénérée : [S04-3-PREUVE-TESTS-ROUGE.txt](S04-3-PREUVE-TESTS-ROUGE.txt) (v2) ; note de correction ajoutée au [catalogue](S04-3-CATALOGUE-TESTS.md).
- **Note :** le banc semble démarré sur le poste (Keycloak a répondu). Sans impact : le correctif rend le test robuste quel que soit l'état du banc. Aucune action destructive effectuée.
- **Checkpoint :** défaut corrigé, rouges attendus expliqués. **Pour faire passer les 16 rouges au vert : 04.4 (implémenter le BFF)** — attend le feu vert utilisateur. Arrêt après cette unité.

### 04-11-2026 — S04.4 EXÉCUTÉ : BFF implémenté (openid-client), 16 rouges → verts (mêmes assertions), réel prêt mais bloqué sandbox

- **Mandat reçu :** feu vert 04.4 (« tu as mon feu vert ») + Prompt 04.4 officiel. Portée S04 synthétique confirmée (Q1). Application tronc commun + fiche `SS-04-4-INTEGRATION-BFF`.
- **Récupération sandbox :** re-clone (refs perdues, HEAD revenu à `219b91a`) → restauré via `fetch` + `reset --mixed origin/arena` (arbre préservé, HEAD `e055b02`, correctif 04.3 présent, `app/lib` absent avant 04.4). Aucun fichier perdu.
- **Implémentation (2 niveaux) :** (a) `app/lib/{oidc,session,csrf,authz}.mjs` = logique pure testée par les doubles (crypto `node:crypto`, signature déléguée) ; (b) `app/lib/keycloak.mjs` + `app/server.mjs` = **flux OIDC réel via `openid-client` 6.8.9** (découverte, Code+PKCE S256, échange back-channel, validation ID token JWKS/iss/aud/exp/nonce), session serveur opaque, CSRF, autorisation ressource. **Aucun IdP maison, aucune crypto réinventée.** (c) `app/scripts/setup-keycloak-client.mjs` = crée realm/client/roles/utilisateurs labo (idempotent), secrets → `lab-secrets.json` (ignoré git).
- **Mêmes assertions rejouées (aucune affaiblie) :** **22 tests → 20 PASS / 0 FAIL / 2 SKIPPÉS**. Les **16 rouges de 04.3 sont verts** (comportement implémenté) ; 4 contrôles conservés verts ; 2 tests réels **BLOQUÉS** (Docker absent sandbox). Preuve : [S04-4-PREUVE-INTEGRATION.txt](S04-4-PREUVE-INTEGRATION.txt). Test 06 **complété** (assertions réelles ajoutées : login scripté alice, session, accès ressource, cookie opaque, secrets gitignorés) — pas affaibli.
- **Smoke test serveur (sans Keycloak) :** `/`→200, `/api/notes`→401, `/api/csrf`→401, `/auth/login`→**503 échec contrôlé** ; démarrage sans secret → exit 1 propre. Syntaxe tous modules OK.
- **Sécurité :** scan secrets `app/` (hors node_modules) = **0 motif** ; `lab-secrets.json` + `node_modules` ignorés git ; jetons côté serveur, cookie opaque HttpOnly ; `Secure`/`allowInsecureRequests` limités labo localhost, jamais production.
- **Versions :** openid-client 6.8.9, jose 6.2.15, oauth4webapi 3.8.8, express 5.3.0 ; `package-lock.json` versionné.
- **Limites :** intégration réelle **non exécutée en sandbox** (Docker absent) → 2 tests réels BLOQUÉS, pas PASS ; setup + login scripté à valider sur le poste. Session mémoire (labo) ; PG production non implémenté. Aucun pilote/sécurité globale/conformité.
- **Checkpoint :** 04.4 rendu. **Arrêt après cette unité.** Prochaine étape : exécuter le réel sur le poste (banc + `npm run setup:keycloak` + `npm start` + test 06), puis **04.5 bilan** (feu vert distinct). CI mise à jour pour inclure les tests `app/` (désormais verts).

### 04-11-2026 — Retour poste S04.4 : intégration RÉELLE 22/22 PASS ; puis S04.5 EXÉCUTÉ (bilan + relais S05)

- **Retour utilisateur (preuve réelle) :** fichier `EM-AUTH-S04-TESTS.txt` transmis → **22 tests / 22 pass / 0 fail / 0 skipped**, dont **`S04-T01-reel` (2289 ms) et `S04-T09` (811 ms) PASS**. L'intégration **réelle** a donc réussi **sur le poste** : banc démarré + `npm run setup:keycloak` + login Code+PKCE scripté d'alice contre le Keycloak réel (session serveur, accès `/api/notes` reader), et contrôle journaux/arrêt conforme. Le setup et le login scripté (non testables en sandbox) sont **validés en réel par l'utilisateur**.
- **Encodage :** le fichier brut présentait un artefact PowerShell (UTF-8 relu en CP437, BOM). Données extraites fidèlement (noms/statuts/timings/compteurs exacts) ; preuve sanitée archivée : [S04-4-PREUVE-REEL-POSTE.txt](S04-4-PREUVE-REEL-POSTE.txt). **Aucun chemin personnel ni secret.** Réserve : résultat observé sur le **poste** (preuve transmise), pas dans la sandbox agent.
- **Récupération sandbox :** re-clone (refs perdues, HEAD `219b91a`) → restauré `fetch` + `reset --mixed origin/arena` (HEAD `6ba12dd`, arbre préservé, `app/lib` présent). Aucun fichier perdu.
- **S04.5 EXÉCUTÉ (bilan, Prompt 04.5) :** lecture fiche `SS-04-5`. **Livrable :** [S04-5-BILAN-RELAIS-S05.md](S04-5-BILAN-RELAIS-S05.md) — (1) mandats effectifs vs non autorisé ; (2) environnement/versions/composants/ressources conservées ; (3) consolidation S04-T01→T09 (test avant code, résultat initial, même assertion après, niveau **réel/double**, statut) ; (4) écarts/réserves (session mémoire, CSRF mutation réelle, droits bob réel, panne réelle, CI inconnue, capture T-10 non transmise) ; (5) S04 démontre/ne démontre pas (ni MFA phishing-resistant, ni récupération, ni révocation globale, ni production, ni conformité) ; (6) **besoins futurs S05** (WebAuthn enrôlement/perte/fraude support/double contrôle, récupération) **non réalisés** ; (7) décisions consignées ; (8) clôture labo **proposée sous revue**, **S05 EN ATTENTE**.
- **Conformité fiche :** aucun lancement S05, **aucun dossier détaillé S05 créé** ; approbations non documentées **EN ATTENTE** ; doubles qualifiés comme tels (ne tiennent pas lieu d'intégration réelle) ; aucun scénario critique sans preuve.
- **Checkpoint :** 04.5 bilan rendu. **Arrêt après cette unité.** J'attends la revue utilisateur pour la clôture labo S04 et/ou un feu vert S05 distinct. Silence ≠ accord ; aucune approbation non documentée présumée.

---

## Règles rappelées (tronc commun + directives permanentes)

- Préserver les documents existants (ni modifiés, ni déplacés, ni supprimés) ; nouveaux livrables dans `Livrables/`.
- **G2 ne couvre S04 que si sa portée le prévoit** ; ne pas présumer qu'un plan/une autorisation S03 suffit. Sans mandat → documentaire + BLOCKED.
- G1 (construction cible) distincte de G2 (labo) ; aucune donnée/service réel, aucun achat/compte externe/exposition publique implicite.
- Distinguer faits / hypothèses / décisions / tests réels / doubles / preuves ; n'inventer ni version, résultat, approbation.
- Tests-first (rouge fonctionnel en environnement valide ; panne = BLOCKED) ; mêmes assertions rejouées ; cas négatifs préservés.
- **Directive n°1 :** commit + push couplés sur `arena`, local == distant vérifié. **n°2 :** jamais PR/merge/rebase/reset/force-push sans autorisation ; pas de push develop/main. **n°4 :** toute décision avec recommandation explicite. **n°5 :** commandes exactes + scripts → `.txt` + double vérif environnement. **n°6 :** décisions bloquantes expliquées, recherchées, mises en œuvre ou demandées précisément.
- **Directives 04-11 (S03) :** bloc git merge nommé en tête de chaque livraison ; but + résultat attendu de chaque commande.
- Sandbox ≠ poste réel ; preuves expurgées ; arrêt après chaque sous-sprint ; silence ≠ accord.

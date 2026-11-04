# S04.3 — Catalogue de tests OIDC/BFF et première observation (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-04-3-TEST-FIRST](../SS-04-3-TEST-FIRST.md) · **Sprint :** [Sprint-04](../README.md) · **Amont :** [contrat 04.2](S04-2-CONTRAT-OIDC-MODELE-MENACES.md), [mandat 04.1](S04-1-FICHE-MANDAT-PREREQUIS.md)
**Statut : TESTS ÉCRITS ET EXÉCUTÉS — rouge fonctionnel attendu observé.** Le BFF n'est **pas implémenté** (04.4). Preuve : [S04-3-PREUVE-TESTS-ROUGE.txt](S04-3-PREUVE-TESTS-ROUGE.txt).

> **Méthode test-first :** tests écrits **avant** le comportement du BFF (`app/lib/*.mjs`, à implémenter en 04.4). Le helper `load-bff.mjs` retourne `null` si le module est absent → le test échoue par l'assertion « comportement manquant » = **rouge fonctionnel** (`failureType: testCodeFailure`), **pas** une panne d'infrastructure ni un crash du harness (environnement Node valide). Les **mêmes assertions** seront rejouées en 04.4, sans suppression ni affaiblissement.

---

## 1. Emplacement, runner, environnement

- **Harness :** `app/` (nouveau, distinct du banc `bench/`). Runner **`node:test`** (zéro dépendance ajoutée). Commande : `cd app && npm test` (ou `node --test`).
- **Fixtures fictives :** `app/fixtures/lab-config.json` (config labo candidate, `synthetic:true`), `app/fixtures/users.json` (alice/bob, domaines réservés, rôles).
- **Environnement d'exécution :** sandbox agent (Node v22.22.3, Docker **absent**) — pas le poste réel (Node 24 + Docker). Les tests de logique pure s'exécutent ici ; l'intégration réelle est **BLOQUÉE** (banc absent) et sera exécutée sur le poste en 04.4.
- **Valeurs labo candidates** (issuer `http://localhost:8080/realms/emauth-lab`, client `emauth-bff-lab`, redirect `http://localhost:3000/auth/callback`, port 3000) : **à aligner** avec le client/realm réel créé dans Keycloak en 04.4. Aucune valeur réelle.

## 2. Traçabilité scénario → test → précondition → assertion → niveau → observation

| Scénario | Test (fichier) | Précondition | Assertion clé | Niveau | **Observé 04.3** |
|---|---|---|---|---|---|
| **S04-T01** nominal Code+PKCE | `01` S04-T01 | Node valide | state/nonce/verifier imprévisibles, challenge S256 correct, URL conforme | Double | 🔴 ROUGE (BFF absent) |
| **S04-T01** nominal réel | `06` S04-T01-reel | Banc + BFF + client labo | Flux réel complet, session créée | **Réel** | ⚪ BLOQUÉ (banc/BFF absents) |
| **S04-T02** state | `01` S04-T02 | Node valide | state erroné/absent refusé ; transaction usage unique (rejeu refusé) | Double | 🔴 ROUGE |
| **S04-T03** nonce | `02` S04-T03 | Node valide | nonce absent/erroné refusé | Double | 🔴 ROUGE |
| **S04-T04** issuer | `02` S04-T04a | Node valide | mauvais `iss` refusé | Double | 🔴 ROUGE |
| **S04-T04** audience | `02` S04-T04b | Node valide | mauvaise `aud` refusée | Double | 🔴 ROUGE |
| **S04-T04** expiration | `02` S04-T04c | Node valide | `exp` dépassé / `nbf` futur refusé | Double | 🔴 ROUGE |
| **S04-T04** signature | `02` S04-T04d | Node valide | signature invalide refusée (même claims bons) | Double contrôlé | 🔴 ROUGE |
| **S04-T04** algorithme | `02` S04-T04f | Node valide | `alg=none`/non autorisé refusé | Double | 🔴 ROUGE |
| **S04-T04** jeton valide | `02` S04-T04e | Node valide | claims conformes + signature valide acceptés | Double | 🔴 ROUGE |
| **S04-T05** redirect URI | `01` S04-T05a | Node valide | correspondance exacte (préfixe/query/domaine attaquant refusés) | Double | 🔴 ROUGE |
| **S04-T05** PKCE | `01` S04-T05b | Node valide | bon `code_verifier` accepté, mauvais refusé | Double | 🔴 ROUGE |
| **S04-T06** cookie | `03` S04-T06a | Node valide | HttpOnly, SameSite, Secure (production) | Double | 🔴 ROUGE |
| **S04-T06** fixation | `03` S04-T06b | Node valide | ID session renouvelé à l'auth, imprévisible | Double | 🔴 ROUGE |
| **S04-T06** CSRF | `03` S04-T06c | Node valide | jeton CSRF exigé ; absent/erroné refusé | Double | 🔴 ROUGE |
| **S04-T07** droits | `04` S04-T07 | Node valide | ressource décide : sans rôle/session refusé, rôle requis autorisé | Double | 🔴 ROUGE |
| **S04-T08** panne | `04` S04-T08 | Node valide | échec IdP injecté → échec contrôlé, aucune session/identité | Double (échec injecté) | 🔴 ROUGE |
| **S04-T09** journaux/arrêt | `06` S04-T09 | Banc + flux réel | aucun secret/jeton dans preuves ; arrêt non destructif | **Réel** | ⚪ BLOQUÉ |
| **CONTROLE-01** fixtures | `05` | Node valide | fixtures `synthetic:true`, domaines réservés | Contrôle | 🟢 VERT |
| **CONTROLE-02** secrets | `05` | Node valide | aucun secret réel dans fixtures | Contrôle | 🟢 VERT |
| **CONTROLE-03neg** détecteur | `05` | Node valide | faux secret synthétique détecté | Contrôle négatif | 🟢 VERT |
| **CONTROLE-04neg** domaine | `05` | Node valide | domaine non réservé refusé | Contrôle négatif | 🟢 VERT |

**Résumé : 22 tests → 16 ROUGES fonctionnels (BFF absent), 4 VERTS (contrôles), 2 BLOQUÉS (intégration réelle).**

## 3. Distinction des niveaux de preuve (fiche SS-04-3)

- **Doubles (logique pure BFF) :** transaction, validation des claims, session, CSRF, autorisation. La **signature** est injectée (`signatureValid`) comme **double contrôlé** — ce n'est **pas** une réponse de Keycloak réel ; la vérification cryptographique réelle sera déléguée à une bibliothèque OIDC maintenue et testée en intégration (04.4).
- **Panne injectée (S04-T08) :** un transport en échec (double) teste la **réaction du BFF** (échec contrôlé). Une **panne réelle** d'IdP/base serait classée **BLOCKED**, pas rouge.
- **Intégration réelle (`06`) :** exige le banc démarré + BFF + client/realm labo. **BLOQUÉE** en sandbox ; sera exécutée sur le poste en 04.4. **Un double ne tient pas lieu d'intégration réelle.**
- **Contrôles déjà PASS :** les 4 verts sont des **refus sûrs** sur fixtures/détecteurs ; ils sont **conservés valides** (aucune assertion affaiblie pour provoquer un rouge), conformément à la fiche.

## 4. Interface BFF attendue (définie par les tests, à implémenter en 04.4)

- `app/lib/oidc.mjs` : `createLoginTransaction`, `isStateValid`, `createTransactionStore` (save/consume usage unique), `isRedirectUriAllowed`, `verifyPkceS256`, `validateIdToken` (claims + signature déléguée + algorithme), `exchangeCode` (transport injectable).
- `app/lib/session.mjs` : `newSession`, `rotateSessionId`, `sessionCookieOptions(profil)`.
- `app/lib/csrf.mjs` : `issueCsrfToken`, `checkCsrfToken`.
- `app/lib/authz.mjs` : `canAccess(session, ressource, action)`.

**Aucune de ces implémentations n'existe à ce stade** (c'est le rouge attendu). 04.4 les réalisera et rejouera les **mêmes assertions**.

## 5. Correspondance exigences (candidate, pas de couverture intégrale)

S04-T07 → REQ-13-14/T13-14 (droits côté ressource) ; S04-T06 → REQ-13-18/T13-18 (session/CSRF) ; S04-T08 → REQ-13-21/T13-21 (panne) ; S04-T04 → REQ-13-36/T13-36 (jetons). Les fichiers exigences/traçabilité (`EM-AUTH/04-PRODUCT-SPECIFICATION/`) sont des **absences volontaires hors `Blueprint`**, signalées. Un seul test ne couvre pas toute une exigence.

## 6. Contrôles exécutés, limites, risques

**Contrôles exécutés :** écriture des 22 tests ; exécution `node --test` sandbox ; observation du rouge fonctionnel (16, `testCodeFailure` « comportement manquant »), des contrôles verts (4) et du bloqué réel (2) ; scan secrets `app/` = **0 motif réel** (faux secrets par concaténation) ; preuve `.txt` expurgée.

**Correction légitime 04.3 (après retour utilisateur, documentée) :** le poste a rapporté **17 échecs** au lieu de 16 rouges + 2 bloqués. Le 17e (`S04-T01-reel`) était **rouge à tort** : le banc tournait sur le poste (Keycloak joignable), donc le test atteignait `assert.ok(oidc)` alors que le BFF est absent — l'ordre des préconditions testait le banc **avant** le BFF. **Correctif :** vérifier le BFF **d'abord** dans `S04-T01-reel` ; BFF absent = **précondition** de l'intégration réelle → **BLOQUÉ** (pas rouge). Le rouge fonctionnel du parcours manquant reste capturé par les tests **doubles** (01–05). **Aucune assertion affaiblie** ; l'assertion du flux réel est conservée pour 04.4. **Retest : 16 rouges / 4 verts / 2 bloqués**, quel que soit l'état du banc. Preuve : [S04-3-PREUVE-TESTS-ROUGE.txt](S04-3-PREUVE-TESTS-ROUGE.txt) (v2).

**Limites :** sandbox ≠ poste (Node 22 vs 24, Docker absent) ; intégration réelle non exécutée ; valeurs labo candidates à aligner en 04.4 ; signature testée par double (pas par Keycloak réel à ce stade).

**Risques :** panne assimilée à un rouge (réponse : `06` classé BLOQUÉ, panne injectée distinguée) ; double présenté comme réel (réponse : niveaux étiquetés) ; test négatif affaibli (réponse : assertions figées, contrôles conservés) ; secret dans preuve (réponse : scan + expurge).

## 7. Transmission à 04.4

Relais vers [SS-04-4-INTEGRATION-BFF](../SS-04-4-INTEGRATION-BFF.md) : le harness `app/` et ses **22 tests** (assertions figées) sont prêts. 04.4 implémentera le BFF (`app/lib/`), créera le client/realm labo dans Keycloak, alignera les valeurs, puis **rejouera les mêmes assertions** (rouge→vert attendu pour les 16 ; contrôles reste verts ; intégration réelle exécutée sur le poste). **Aucun résultat ne passe automatiquement de NON EXÉCUTÉ à PASS.**

---

## Checkpoint

**04.3 rendu : suite exécutable + première observation (rouge fonctionnel) consignées.** Prochaine unité : **04.4 (intégration BFF)** — attend un feu vert distinct. Arrêt après cette unité.

## Note export — liens hors `Blueprint`

Le harness `app/` est à la racine (hors `Blueprint`). Les fiches sources Sprint-04 et livrables S04 sont dans `Blueprint` (relatifs). Exigences/traçabilité/stratégie de tests (`EM-AUTH/…`) = **absences volontaires hors `Blueprint`**, signalées. Aucun identifiant ni secret publié.

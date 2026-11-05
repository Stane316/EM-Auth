# S05.3 — Catalogue de tests et premiers résultats (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-05-3-TEST-FIRST](../SS-05-3-TEST-FIRST.md) · **Amont :** [politique 05.2](S05-2-POLITIQUE-ET-PARCOURS.md) · **Aval :** [SS-05-4](../SS-05-4-ESSAIS-SYNTHETIQUES.md)
**Statut : TESTS ÉCRITS ET EXÉCUTÉS (niveau DOUBLES, sandbox). ROUGE FONCTIONNEL ATTENDU CONSIGNÉ. Aucune configuration WebAuthn, aucun navigateur, aucun authentificateur, aucun compte créé.**

---

## 1. Mandat et décisions appliquées

**Mandat :** G2 étendue au périmètre synthétique S05 (Q1) + feu vert explicite 05.3. Écriture et exécution de tests **de logique pure**, données fictives, réseau non sollicité, **0 €**, aucune suppression.

**Décisions intégrées au contrat :** D1 (profils P1/P2/P3 + actions sensibles validés en l'état) · D2 (fraîcheur 5 min + réauthentification à chaque opération critique) · D3 (UV `required` enrôlement/P2/sensible, `preferred` en P1) · D4 (challenge ≥ 32 octets, usage unique, TTL 2 min, attestation `none`) · R1 (5 comptes fictifs) · R2 (fiche de vérification fictive comme preuve simulée) · R3 (deux personnes identifiées pour le pilote futur, **habilitation non vérifiée**) · R4 (notification en journal local, aucun canal réel) · **R5 (refus testé aussi entre deux sessions du même compte)**.

## 2. Principe tests-first appliqué

Les modules de comportement `app/lib/mfa/*.mjs` **n'existent pas**. Le helper `app/tests-s05/load-s05.mjs` retourne `null` quand un module est absent : le test échoue alors par une **assertion explicite** —

```
comportement S05 manquant : app/lib/mfa/<module>.mjs (a implementer en 05.4 ; rouge fonctionnel attendu en 05.3)
```

— et **non** par un `MODULE_NOT_FOUND`, qui serait une panne de harness donc **BLOCKED**. C'est le même principe qu'en S04.3. **Les mêmes assertions seront rejouées en 05.4 sans affaiblissement.**

**Refus sûrs déjà effectifs :** les contrôles S04 (authz, CSRF, session) sont réassertés dans `06-refus-deja-effectifs.test.mjs` et **conservés en PASS**. Ils n'ont **pas** été durcis ni affaiblis pour fabriquer un rouge ; le cas légitime reste autorisé.

## 3. Fichiers livrés

| Fichier | Rôle |
|---|---|
| `app/fixtures/s05-policy.json` | Contrat de politique (D1–D4, Q1–Q4, R2/R4/R5) — **spécification, pas comportement** |
| `app/fixtures/s05-accounts.json` | 5 comptes fictifs et habilitations mutuellement exclusives (R1) |
| `app/fixtures/s05-routes.json` | Carte des écrans du guide pas à pas |
| `app/fixtures/s05-messages.json` | **Catalogue des messages exacts** que 05.4 devra produire (assertés par les tests) |
| `app/tests-s05/load-s05.mjs` | Helper tests-first (module absent → `null`) |
| `app/tests-s05/00…07-*.test.mjs` | 51 tests (détail §5) |
| `app/scripts/capture-s05-tests.mjs` | Capture des résultats vers **.txt**, avec classification des échecs |
| `Blueprint/…/S05-3-PREUVE-TESTS-SANDBOX.txt` | Preuve d'exécution sandbox |

**Isolation des suites :** `npm test` reste la suite S04 ; `npm run test:s05` joue S05 ; `npm run test:all` joue les deux. Invocation portable PowerShell : glob **entre guillemets** (`node --test "tests-s05/*.test.mjs"`), Node l'expanse lui-même.

## 4. Premiers résultats réellement observés (sandbox)

| Suite | tests | pass | fail | skipped | Verdict |
|---|---:|---:|---:|---:|---|
| **S04** (`tests/*.test.mjs`) | 22 | 20 | **0** | 2 | **VERT — aucune régression** |
| **S05** (`tests-s05/*.test.mjs`) | 51 | 15 | **30** | 6 | **ROUGE FONCTIONNEL ATTENDU** |

**Attribution contrôlée :** les **30 échecs portent tous** le motif `comportement S05 manquant`. **Aucun crash de harness** (`MODULE_NOT_FOUND` : non). L'environnement était donc valide : le rouge est bien imputable au parcours nominal absent, pas à une panne.

**Environnement :** Node **v22.22.3**, Linux x64 (sandbox). **Votre poste est sous Node 24.x** : les compteurs S05 doivent être identiques (logique pure, sans dépendance externe) ; pour S04, vous obtiendrez **22/22** si le banc tourne, **20 pass / 2 skip** sinon. Preuve horodatée : [S05-3-PREUVE-TESTS-SANDBOX.txt](S05-3-PREUVE-TESTS-SANDBOX.txt).

**Détail des 15 PASS :** 2 préconditions + 10 assertions de contrat + 3 refus sûrs hérités de S04. **Ce ne sont pas des preuves de sécurité MFA** : ils vérifient que le contrat encode fidèlement vos décisions et que les refus S04 tiennent toujours.

## 5. Couverture des scénarios S05-T01 → T10

| Scénario | Tests | Assertions clés | État 05.3 |
|---|---|---|---|
| **T01** enrôlement autorisé | `S05-T01` | facteur lié au seul destinataire, UV obtenue, type d'authentificateur tracé | **ROUGE** (nominal manquant) |
| **T02** invitation expirée/rejouée/mauvais destinataire | `T02a…T02e` | aucun facteur lié ; UV requise ; session invalide refusée | **ROUGE** |
| **T03** WebAuthn + action sensible | `T03`, `T03b`, `T03c`, `T03d` | UV, fraîcheur 5 min, refresh silencieux ≠ preuve, opération critique | **ROUGE** |
| **T04** origine / RP ID / challenge non conformes | `T04a`, `T04b`, `T04c` | refus sans assouplissement | **ROUGE** |
| **T05** facteur absent, OTP seul | `T05a`, `T05b` | refus + assistance sûre, **aucune bascule OTP/SMS** | **ROUGE** |
| **T06** usurpation / nouveau contact | `T06a`, `T06b` | nouveau contact ≠ preuve indépendante, aucune liaison | **ROUGE** |
| **T07** initiateur = approbateur, non habilité | `T07a…T07g` | **R5 : deux sessions du même compte refusées** ; approbateur distinct nominal ; attente si absent | **ROUGE** |
| **T08** perte + notification impossible | `T08` | échec tracé **et escaladé**, exigence de preuve non abaissée, aucun canal réel | **ROUGE** |
| **T09** facteur retiré | `T09a`, `T09b` | refus du facteur retiré ; **interdiction d'affirmer la révocation des sessions/copies** | **ROUGE** |
| **T10** poste partagé / accessibilité | `T10a`, `T10b`, `T10c` | aucune donnée résiduelle ; assistance sans désactiver la MFA | **ROUGE** |

**Correspondance exigences :** REQ-13-04 (T01/T02), 13-05 (T03/T04/T05), 13-08 (T06/T07/T08), 13-09 (T08/T09), 13-20 (T03c/T03d), 13-30 (T10c), 13-31 (T10a/T10b). **REQ-13-10 (accès d'urgence) reste hors périmètre** — procédure et mandat distincts. **Un scénario ne satisfait pas nécessairement toute une exigence** : la couverture intégrale reste à établir.

## 6. Niveaux de preuve — ne jamais transposer

| Niveau | État | Test |
|---|---|---|
| **Doubles / logique pure** | **EXÉCUTÉ** (30 rouges attendus, 15 PASS) | 00 → 06 |
| Vrai navigateur + authentificateur **virtuel** | **NON EXÉCUTÉ** (SKIP) | `S05-NIV-01` |
| Authentificateur **physique** autorisé | **NON EXÉCUTÉ** (SKIP) — aucun matériel confirmé, aucun achat | `S05-NIV-02` |
| **Simulation humaine** de rôles | **NON EXÉCUTÉE** — prévue en 05.4 via le [guide](S05-GUIDE-SEPARATION-HUMAINE.md) | `S05-NIV-03` |
| **Deux humains habilités** | **NON DÉMONTRÉ** — R3 : personnes identifiées, habilitation à vérifier | `S05-NIV-03` |
| **IdP réel** (Keycloak) | **NON EXÉCUTÉ** (SKIP) — 05.4 sur le poste | `S05-NIV-04` |
| Révocation globale / copies synchronisées | **HORS PÉRIMÈTRE** — S06 | `S05-NIV-05` |

**Règle appliquée :** une panne d'IdP, de navigateur ou d'authentificateur est **BLOCKED**, jamais un rouge fonctionnel ; un SKIP ne vaut jamais PASS.

## 7. Relais vers 05.4

**Prêt :** contrat de politique, catalogue de messages exacts, carte des écrans, 5 comptes fictifs, 51 tests rejouables, script de capture, guide pas à pas détaillé.

**À réaliser en 05.4 (sur feu vert distinct) :** modules `app/lib/mfa/{enrolment,sensitive-action,recovery,lifecycle}.mjs` ; écrans `/lab/...` ; création des 5 comptes fictifs ; configuration de l'authentificateur virtuel ; exécution navigateur ; simulation de support ; rejeu **des mêmes assertions**.

**Critère de sortie 05.4 :** les 30 rouges deviennent verts **sans modification des assertions** ; toute correction de test doit être motivée, versionnée et suivie d'un retest.

## 8. Contrôles effectués, limites, risques

**Effectués :** écriture des 51 tests avant tout comportement ; exécution réelle des deux suites ; vérification que les 30 échecs sont attribuables au comportement manquant et qu'aucun crash de harness ne survient ; non-régression S04 (0 échec) ; refus sûrs S04 conservés en PASS ; scan de secrets ; isolation des suites ; portabilité PowerShell vérifiée (glob entre guillemets).

**Limites :** exécution **sandbox Node 22**, pas votre poste ; **aucun navigateur, aucun authentificateur, aucun IdP, aucun compte créé** ; **aucune séparation humaine démontrée** ; les PASS de contrat ne sont pas des contrôles de sécurité en fonctionnement ; résultat 05.4 non présumé.

**Risques écartés par conception :** confondre panne et rouge ; transposer un double en preuve réelle ; affaiblir un refus pour obtenir un rouge ; accorder un AAL ; dégrader silencieusement vers OTP/SMS ; affirmer une révocation globale.

**Décision en attente :** **feu vert 05.4**. Arrêt après cette unité ; silence ≠ accord.

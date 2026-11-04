# S03.5 — Fiche de transmission vers S04 (prérequis, NON exécuté)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-03-5-BILAN-TRANSITION](../SS-03-5-BILAN-TRANSITION.md) · **Amont :** [Bilan S03](S03-5-BILAN-SPRINT-03.md)
**Statut : PRÉPARÉE — S04 NON lancé, dossier détaillé S04 NON créé.** Ce document énonce des **objectifs futurs et prérequis**, pas des fonctionnalités testées. Leur énumération ne prouve ni leur existence ni leur validation.

> **Risque majeur (fiche 03.5) :** ne pas confondre le laboratoire synthétique avec une preuve d'intégration, de conformité ou d'aptitude à la production. Le banc S03 ne prouve que son scénario ; toute extension (S04) exige une **nouvelle qualification et de nouvelles autorisations**.

---

## 1. Ce qui est transmis (état réel à la fin de S03)

- **Banc synthétique opérationnel et vérifié** sur le poste : Keycloak 26.8.1 + PostgreSQL 18.6 (images épinglées par digest), données fictives, exposition `127.0.0.1` constatée, disponibilité T-10 **verte (déclarée)**, arrêt non destructif (volume conservé).
- **Harness de 17 tests** (`node:test`, zéro dépendance), cas négatifs inclus, méthode test-first.
- **2 incidents corrigés** (volume PG18, faux BLOQUÉ T-10), preuves rouge→vert.
- **CI NON EXÉCUTÉE/BLOQUÉE**, protections **INCONNUES** ; repli local sans équivalence de branche protégée.
- **Ressources conservées :** volume `emauth_bench_pgdata`, images, `bench/.env` (hors dépôt).

## 2. Objectifs futurs de S04 (NON testés en S03, à ne pas lancer sans demande)

Conformément à la fiche 03.5 §5, S04 visera l'**intégration OIDC** sur l'application synthétique :
- **Client fictif + IdP de test** (Keycloak du banc comme IdP de laboratoire).
- **Application synthétique** (Node/Express) jouant le rôle de client OIDC (Relying Party).
- **Flux OIDC Authorization Code + PKCE** (pas d'implicit flow).
- **Contrôles de sécurité OIDC :** `state`, `nonce`, `issuer`, `audience`, `redirect_uri` (validation stricte).
- **Session + CSRF :** gestion de session côté serveur, protection CSRF, cookies sécurisés.
- **MFA / WebAuthn** (DEC-12) : objectif ultérieur, à qualifier séparément.

**Ces éléments sont des objectifs, pas des acquis.** Aucun n'est implémenté ou testé à la fin de S03.

## 3. Prérequis et autorisations à obtenir AVANT S04

| Prérequis | État actuel | Action requise |
|---|---|---|
| **Autorisation S04 explicite** (mandat, machine, opérateur, périmètre, données, réseau, conservation, arrêt) | **NON acquise** | Décision séparée de la personne habilitée |
| **G1 (construction cible)** | Non requise pour le banc ; **statut à requalifier pour S04** | Décision G1 distincte de G2 |
| **G2** | ✅ acquise (PoC synthétique) | Reste valable pour le labo ; ne vaut pas autorisation S04 |
| **Modèle opérateur** | « toi et moi » (DEC-04) | Pour pilote réel G3+ : 2 humains indépendants à requalifier |
| **Juridique / données réelles** | DEC-05 : juridique avant données réelles | Aucune donnée réelle avant validation juridique |
| **Versions S04 revalidées** | Node/Express/jose à revalider au démarrage S04 | Re-passer la matrice versions (une mineure PG ~12-11-2026 peut changer) |
| **CI / protections** | NON EXÉCUTÉE/BLOQUÉE, INCONNU | Décision : lever le blocage ou accepter le repli local en connaissance de cause |

## 4. Dépendances techniques à revalider / intégrer en S04 (différées de S03)

| Dépendance | Décision / avis S03 | Vigilance S04 |
|---|---|---|
| **Express / body-parser** | Différé ; avis CVE-2026-111181 (High 7.5, DoS gzip) consigné | Viser **Express ≥ 4.22.3** (body-parser corrigé 1.20.9/2.4.0) |
| **jose** (JWT/JWS) | DEC-10 : prévu S04.4 | Valider version + algo au démarrage S04 |
| **connect-pg-simple** (session PG) | DEC-09 : différé | À qualifier pour la session serveur S04 |
| **multer** | Avis CVE-2026-113872 consigné | Non applicable au banc ; vigilance si upload en S04 |
| **Brotli (Node)** | Avis CVE-2026-111497 consigné | Vigilance compression côté Node |
| **Testcontainers** | DEC-08 : **Compose** retenu (pas Testcontainers) | Conserver Compose pour le banc |
| **Faker** | DEC-14 : données **manuelles** (pas Faker) | Conserver les fixtures manuelles synthétiques |

**Ces avis CVE ne sont PAS des vulnérabilités du banc S03** (système inexistant côté applicatif) ; ils sont consignés pour la vigilance S04. Aucune vulnérabilité n'est inventée pour un système inexistant.

## 5. Contrôles de sécurité à implémenter et tester en S04 (objectifs)

- **OIDC Code + PKCE :** `code_challenge`/`code_verifier` S256, pas de `response_type=token`.
- **`state` :** anti-CSRF du flux, lié à la session, vérifié au callback.
- **`nonce` :** lié à l'id_token, vérifié (rejeu).
- **`issuer` / `audience` :** validation stricte de l'émetteur et de l'audience du token.
- **`redirect_uri` :** correspondance exacte avec l'URI enregistrée (pas de wildcard).
- **Session :** cookie `HttpOnly`/`Secure`/`SameSite`, expiration, rotation ; stockage serveur (connect-pg-simple à qualifier).
- **CSRF :** jeton anti-CSRF sur les mutations.
- **Tests-first S04 :** écrire les tests (y compris cas négatifs : state/nonce/issuer/audience/redirect invalides) **avant** l'implémentation ; rouge fonctionnel attendu ; même rigueur de preuve.

## 6. Écarts ouverts reportés vers S04

- **CI / protections :** BLOCKED/INCONNU — décision à prendre (lever ou accepter le repli local).
- **Capture T-10 :** à archiver (preuve de disponibilité réelle complète).
- **Occupation ressources précise :** non mesurée ; à mesurer si S04 étend le banc.
- **Liens hors `Blueprint` (roadmap, 560 absences volontaires) :** signalés pour export, non corrigés.

## 7. Décision à présenter à la personne habilitée

> **Ouvrir S04 (intégration OIDC synthétique) nécessite :** une autorisation S04 explicite, une décision G1 distincte, la revalidation des versions/dépendances, et une décision sur la CI/protections. **Rien de tout cela n'est acquis à la fin de S03.** La personne habilitée décidera du périmètre, de l'opérateur, de la machine et du calendrier.

**Options :**
- **(A, recommandé)** Approuver la clôture S03 avec réserves, puis **ouvrir une instruction S04 distincte** (mandat + prérequis) avant tout travail.
- **(B)** Lever d'abord un écart (archiver capture T-10, vérifier CI/protections) avant d'ouvrir S04.
- **(C)** Suspendre après S03 (bilan partiel transmis, actions bloquées consignées).

---

## Garde-fous (rappel permanent)

- **Ne pas lancer S04, ne pas créer son dossier détaillé** sans demande explicite (fait ici : uniquement cette fiche de transmission).
- Ne déclarer ni sécurité globale, ni conformité, ni aptitude production à partir du banc.
- Aucune donnée réelle, aucun service exposé, aucun compte externe, aucune dépense implicite.
- Préserver les documents existants ; nouveaux livrables dans `Livrables/` ; preuves `.txt` expurgées.

## Note export — liens hors `Blueprint`

Ce document référence le harness `bench/` (racine, hors `Blueprint`) et les fiches Sprint-03 (dans `Blueprint`, relatifs). La roadmap (`EM-AUTH/10-ROADMAP/`) est une **absence volontaire hors `Blueprint`**, signalée. Aucun identifiant ni secret publié.

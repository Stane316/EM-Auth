# S04.5 — Bilan du Sprint-04 et relais vers S05 (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-04-5-BILAN-TRANSITION](../SS-04-5-BILAN-TRANSITION.md) · **Sprint :** [Sprint-04](../README.md)
**Statut : BILAN RENDU — fondé uniquement sur les mandats, tests et résultats effectifs. Aucun lancement de S05, aucun dossier détaillé S05 créé. Toute approbation non documentée reste EN ATTENTE.**

> **Mandat :** Prompt 04.5 reçu (« passons au Prompt 04.5 — Bilan et relais »). Ce bilan rassemble l'**effectif** (pas le planifié), qualifie chaque scénario (IdP réel / double / précondition bloquée), présente écarts et réserves, et prépare les **besoins futurs** de S05 (WebAuthn, récupération) **sans prétendre qu'ils sont réalisés**.

---

## 1. Mandats et autorisations (effectif vs non autorisé)

| Élément | État effectif | Source |
|---|---|---|
| Portée S04 synthétique (Q1) | **CONFIRMÉE** (04-11) : code BFF/app fictive, client OIDC fictif, deps, réseau local, 100 % fictif, 0 €, arrêt non destructif | [Fiche mandat S04.1](S04-1-FICHE-MANDAT-PREREQUIS.md) |
| CI Phase 1 (Q2) | **CONFIRMÉE + créée** ; exécution GitHub **INCONNUE** (jeton agent 403, à vérifier onglet Actions) | [Étude CI](S04-1-CI-ETUDE-PROJET.md) |
| Contexte `http://localhost` (Q3) | **CONFIRMÉ** (labo uniquement) | Fiche mandat |
| Capture T-10 (Q4) | **CONFIRMÉE** ; capture banc `.txt` toujours **non transmise** (réserve) | Fiche mandat |
| Feu vert 04.3 (tests-first) | **DONNÉ** (Prompt 04.3) | Journal |
| Feu vert 04.4 (intégration) | **DONNÉ** (« tu as mon feu vert » + Prompt 04.4) | Journal |
| Feu vert 04.5 (bilan) | **DONNÉ** (Prompt 04.5) | Présent livrable |
| **S05 (WebAuthn/récupération)** | **EN ATTENTE** — aucune approbation documentée ; non lancé, dossier non créé | — |
| Pilote réel / G3+ / production | **NON AUTORISÉ** ; 2 humains indépendants à requalifier (DEC-04) | Directives |
| Suppression volume `emauth_bench_pgdata` | **INTERDITE** hors mandat explicite ; volume conservé | Directives |

## 2. Environnement, versions, composants, ressources conservées

- **Environnements distincts :** sandbox agent (Node 22.22.3, **Docker/Java absents**) ≠ poste utilisateur (Windows, Node 24.x, Docker 29.8.0, banc démarré). Les résultats réels proviennent du **poste** (preuve transmise), pas de la sandbox.
- **Banc réel (S03) :** Keycloak **26.8.1** + PostgreSQL **18.6**, images épinglées tag+digest (digests confirmés 2×). Exposition `127.0.0.1:8080` / `127.0.0.1:5433` (locale, pas publique). Volume `emauth_bench_pgdata` **conservé** (arrêt non destructif, `down` sans `-v`).
- **BFF (S04.4) :** `openid-client` **6.8.9** (jose 6.2.15, oauth4webapi 3.8.8), `express` **5.3.0**. Client confidentiel `emauth-bff-lab`, realm `emauth-lab`, redirect exacte `http://localhost:3000/auth/callback`.
- **Données fictives :** alice (`reader`, alice@example.com), bob (sans rôle, bob@example.org) ; domaines réservés ; `synthetic:true`. Aucun compte/donnée réelle.
- **Secrets labo :** `lab-secrets.json` **ignoré par git** (client_secret + mots de passe générés). Aucun secret dans le dépôt/preuves (scan = 0).
- **Ressources conservées :** volume PG, banc, archive historique. Aucune suppression hors mandat.

## 3. Consolidation des scénarios S04-T01 → T09 (effectif)

**Légende preuve :** **RÉEL** = Keycloak + BFF réels (poste) ; **DOUBLE** = logique pure / signature ou panne injectée (≠ IdP réel) ; les cas négatifs fins non observables sur un IdP réel sont des doubles contrôlés, identifiés comme tels.

| ID | Scénario | Test avant code (04.3) | Résultat initial 04.3 | Même assertion après (04.4) | Niveau de preuve | Statut effectif |
|---|---|---|---|---|---|---|
| **T01** | Connexion nominale Code+PKCE S256 | oui | rouge (BFF absent) | **vert** | **DOUBLE** (01) **+ RÉEL** (T01-reel, poste) | **PASS** |
| **T02** | state absent/erroné/rejoué | oui | rouge | **vert** | DOUBLE (usage unique) | **PASS** |
| **T03** | nonce absent/erroné | oui | rouge | **vert** | DOUBLE | **PASS** |
| **T04** | iss/aud/signature/exp/algo invalides | oui | rouge | **vert** | DOUBLE (signature injectée ; pas réponses négatives Keycloak réel) | **PASS** |
| **T05** | redirect URI non enregistrée / mauvais verifier | oui | rouge | **vert** | DOUBLE (exacte + PKCE) | **PASS** |
| **T06** | cookie / fixation / CSRF | oui | rouge | **vert** | DOUBLE | **PASS** |
| **T07** | ressource sans droit / sans session | oui | rouge | **vert** | DOUBLE (+ accès alice réel via T01-reel) | **PASS** |
| **T08** | IdP indisponible | oui | rouge | **vert** | DOUBLE (échec **injecté**, pas panne réelle) | **PASS** |
| **T09** | journaux sans secret + arrêt/conservation | oui | bloqué (banc absent) | **vert** | **RÉEL** (poste) | **PASS** |
| CONTRÔLES | fixtures synthétiques / secrets / domaines | oui | **verts** (refus sûr) | **verts** (conservés) | DOUBLE (contrôles) | **PASS** |

**Compteurs effectifs :**
- **04.3 sandbox (BFF absent) :** 22 tests → 16 rouges / 4 verts / 2 bloqués. [Preuve rouge](S04-3-PREUVE-TESTS-ROUGE.txt).
- **04.4 sandbox (BFF implémenté) :** 22 tests → **20 pass / 0 fail / 2 bloqués** (réel bloqué, Docker absent). [Preuve verte](S04-4-PREUVE-INTEGRATION.txt).
- **04.4 poste (banc + setup + BFF) :** 22 tests → **22 pass / 0 fail / 0 bloqué**, dont **T01-reel (2289 ms) et T09 (811 ms) RÉELS PASS**. [Preuve réel poste](S04-4-PREUVE-REEL-POSTE.txt).

**Séparation exigée par la fiche :** l'intégration **Keycloak réelle** couvre le **nominal (T01-reel)** et **journaux/arrêt (T09)**. Les **doubles** couvrent la logique et les **cas négatifs fins** (T02–T08), dont certains **impossibles à observer sur un IdP réel** (un IdP réel n'émet pas de jeton mal signé/expiré/mauvais issuer). **Aucune assertion supprimée/affaiblie** ; seul le test 06 a été complété (assertions réelles ajoutées) et l'ordre des préconditions corrigé en 04.3 (documenté). **Un double ne tient pas lieu d'intégration réelle.**

## 4. Écarts et réserves (qualifiés)

| Domaine | Constat | Réserve / impact |
|---|---|---|
| **Session** | Opaque, HttpOnly, rotation anti-fixation (double + réel nominal) | **Mémoire (labo mono-processus)** ; persistance PostgreSQL production **non implémentée** (DEC-09 à qualifier). Pas de test de charge/expiration réelle. |
| **CSRF** | Jeton exigé sur mutation, temps constant (double T06c + smoke serveur) | Mutation CSRF **réelle** contre Keycloak non explicitement rejouée (double + smoke). |
| **Jetons** | Côté serveur, cookie opaque, validation lib (iss/aud/sign/exp/nonce) | Refresh/rotation de refresh non testés en réel ; pas de révocation. |
| **Droits ressource** | alice reader lu (réel) ; bob sans rôle refusé (double) | Refus **bob en réel** non explicitement rejoué (double). |
| **Indisponibilité** | échec contrôlé injecté (double T08), 503 smoke | **Panne réelle** non testée (serait BLOCKED) ; pas de reprise/rejeu réel. |
| **Secrets** | 0 dans dépôt/preuves ; lab-secrets.json ignoré ; T09 réel conforme | Mots de passe labo dans lab-secrets.json (hors dépôt) ; à ne jamais publier. |
| **CI** | étendue aux tests `app/` (npm ci + node --test) | **Exécution GitHub INCONNUE** (403) ; à confirmer onglet Actions. |
| **Capture T-10** | confirmée Q4 | **toujours non transmise** (réserve ouverte). |

**Règle fiche :** un risque critique ou une preuve manquante bloque le scénario ou la clôture correspondante. Ici, aucun scénario ciblé n'est sans preuve ; les réserves ci-dessus **limitent la portée** (labo, pas production) sans invalider les PASS observés.

## 5. Ce que S04 démontre / ne démontre PAS

**Démontre (laboratoire synthétique, scénarios ciblés) :** connexion OIDC Code+PKCE S256 nominale sur Keycloak réel ; refus des cas négatifs testés (doubles) ; session serveur opaque + rotation ; CSRF sur mutation ; autorisation côté ressource (identité ≠ droits) ; échec contrôlé sur panne injectée ; absence de secrets dans les preuves ; arrêt non destructif.

**Ne démontre PAS :** MFA résistante au phishing (pas de WebAuthn/MFA en S04) ; récupération sûre ; révocation globale/multi-cibles ; disponibilité de production ; conformité ; sécurité globale. **Aucun pilote, aucun produit cible autorisé.** Le retrait multi-cibles, le parcours MFA et la récupération relèvent des sprints suivants.

## 6. Préparation S05 (WebAuthn / récupération) — BESOINS FUTURS, non réalisés

> **Ce sont des objectifs candidats pour S05, pas des résultats de S04. S05 n'est NI lancé NI doté d'un dossier détaillé. Approbation EN ATTENTE.**

- **Critères candidats WebAuthn :** enrôlement d'authentificateur (platform vs roaming à confirmer), authentification sans mot de passe / résistante au phishing, gestion de la **perte** d'authentificateur, **fraude au support** ( usurpation lors d'une demande d'assistance ), **double contrôle** pour les opérations sensibles.
- **Besoins à confirmer (auteurs/opérateurs) :** types d'authentificateurs autorisés ; politique de récupération (canal, vérification d'identité, délais) ; opérateur permanent « toi et moi » (DEC-04) et **2 humains indépendants à requalifier** pour tout pilote réel G3+ ; budget/authentificateurs physiques le cas échéant (aucune dépense implicite).
- **Prérequis de lancement S05 :** feu vert explicite + mandat couvrant WebAuthn/récupération + revue des exigences candidates. **Tant que non documenté : EN ATTENTE.**

## 7. Décisions effectives consignées (auteur / date / périmètre)

| Décision | Auteur | Date | Périmètre / réserves |
|---|---|---|---|
| Portée S04 synthétique (Q1), CI (Q2), localhost (Q3), capture T-10 (Q4) | ANIAMBOSSOU Stane | 04-11 | Labo fictif 0 € ; CI exécution GitHub inconnue |
| Bibliothèque OIDC = `openid-client` 6.8.9 (pas d'IdP maison) | agent (dans mandat 04.4) | 04-11 | Client confidentiel, secret hors dépôt |
| Session mémoire labo ; PG production non implémenté | agent (dans mandat 04.4) | 04-11 | DEC-09 à qualifier pour production |
| Secrets labo → lab-secrets.json ignoré git | agent (dans mandat 04.4) | 04-11 | Aucun secret dépôt/preuves |
| **S05 / pilote / production** | — | — | **EN ATTENTE** (non documenté) |

## 8. État de clôture technique et relais

- **Objectif S04 (intégration synthétique) : démontré** pour les scénarios ciblés, avec les réserves §4. Tous les scénarios ont une preuve (réelle ou double qualifiée) ; aucun scénario critique sans preuve.
- **Clôture technique du périmètre labo S04 : VALIDÉE par l'utilisateur** (« je valide la cloture labo S04 », 04-11, ANIAMBOSSOU Stane). **Aucune clôture production/pilote/conformité.** S05 reste EN ATTENTE.
- **Réserve CI mise à jour :** l'échec CI est **diagnostiqué = facturation GitHub Actions** (blocage compte, pas un défaut de code) — voir [S04-CI-DIAGNOSTIC-FACTURATION.md](S04-CI-DIAGNOSTIC-FACTURATION.md). Décision A/B/C/D en attente. La clôture labo est validée indépendamment (tests verts en local/poste).
- **Capture T-10 :** guide complet rendu ([S04-GUIDE-CAPTURE-T10.md](S04-GUIDE-CAPTURE-T10.md)) ; preuve réelle à produire par l'utilisateur sur le poste (Q4).
- **Relais S05 :** besoins futurs §6, **EN ATTENTE** d'autorisation. Aucun dossier S05 créé, aucun lancement.

---

## 9. Commandes de récupération (bloc git merge nommé en tête)

```powershell
cd "C:\Users\HP\Downloads\EM Auth"
git status
git fetch origin
git checkout develop
git merge --no-ff --autostash origin/arena/b6e9d1a0-em-auth -m "merge(S04.5): bilan Sprint-04 + relais S05 (effectif, reels/doubles qualifies, S05 EN ATTENTE) (arena -> develop)"
git push origin develop
```
> Conflit → `git merge --abort` + sortie. Push refusé → `git pull --no-rebase origin develop` puis repoussez.

## Checkpoint

**04.5 bilan rendu.** Effectif rassemblé, scénarios qualifiés (réel/double/bloqué), écarts et réserves présentés, S04 démontré/ne démontré pas explicité, besoins futurs S05 préparés **sans réalisation**. **S05 EN ATTENTE**, non lancé, dossier non créé. **Arrêt après cette unité.** J'attends votre revue pour la clôture labo S04 et/ou un feu vert S05 distinct. Aucune approbation non documentée n'est présumée.

## Note export — liens hors `Blueprint`

Roadmap/exigences/traçabilité (`EM-AUTH/…`) : **absences volontaires hors `Blueprint`**, signalées, non corrigées. Liens internes relatifs. Aucun secret ni identifiant réel publié.

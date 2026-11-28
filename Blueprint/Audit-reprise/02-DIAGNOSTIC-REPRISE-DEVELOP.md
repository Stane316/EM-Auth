# Diagnostic de reprise — dépôt EM-Auth et branche `develop`

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena (inspection non destructive déléguée)
**Statut :** DIAGNOSTIC SOUMIS — aucun correctif exécuté, aucun sprint démarré, aucune fusion, aucune PR.
**Mandat :** prompt de reprise utilisateur du 04-11-2026 (§1–§11) ; inspection + inventaire + lecture + diagnostic + registre.
**Registre associé :** [03-REGISTRE-DIRECTIVES-RETROSPECTIVES.md](03-REGISTRE-DIRECTIVES-RETROSPECTIVES.md) · **Lecture exhaustive antérieure :** [01-REGISTRE-ANALYSE.md](01-REGISTRE-ANALYSE.md) (196/196 fichiers d'origine) · **Directives :** [00-DIRECTIVES-PROJET.md](00-DIRECTIVES-PROJET.md).

> Ce document distingue **observé / testé / validé / prévu / bloqué / inconnu**. Les affirmations de la préparation publiées sur `develop` sont confrontées à l'état réel du dépôt ; aucun statut n'est inventé.

---

## 1. Dépôt, branches et état Git (observé le 04-11-2026)

| Élément | Observation |
|---|---|
| Dépôt | `Stane316/EM-Auth`, privé ; chemin local `/home/user/EM-Auth` ; origine `https://github.com/Stane316/EM-Auth.git` (URL sanitisée dans les rapports) |
| Branche courante | `arena/b6e9d1a0-em-auth` — **HEAD local à `219b91a` (« first commit »)** |
| `origin/main` | `219b91a` (1 commit) |
| `origin/develop` | **`6efd9e2`** « docs:ajout de la documentation de la préparation au développement » (9 commits) — récupéré par fetch explicite cette session |
| `origin/arena/b6e9d1a0-em-auth` | **`9ccdf54`** (13 commits) — contient S01 + S02 documentaires, poussés et vérifiés antérieurement |
| Divergence | Merge-base `5aa2878`. `develop` a 1 commit propre (préparation `6efd9e2`) ; `arena` a 5 commits propres (S02 : `9204253`, `42951ae`, `0366ff1`, `173ffe0`, `9ccdf54`). **Aucune intégration tentée.** |
| Arbre local | 12 fichiers de livrables S01/S02 présents mais **non suivis** ; **contenu byte-identique à `9ccdf54`** (SHA-256 comparés un à un) → aucun travail perdu |
| Stash | Vide |

### Anomalie locale (signalée, non corrigée)
Le reflog montre un **re-clone du sandbox le 04-11 à 02:01:31 UTC** (`clone` puis `checkout`), shallow, avec un refspec limité à `main` + `arena/b6e9d1a0-em-auth*`. Conséquences : HEAD local revenu à `219b91a`, index réinitialisé, livrables restaurés sur disque mais non suivis, `origin/develop` absent des refs jusqu'au fetch de cette session. **Le distant est intact** : les 13 commits arena sont sur GitHub. Un commit local sur `219b91a` créerait une divergence et le push serait rejeté (non-fast-forward) ; aucun force-push n'est autorisé. **Correctif proposé : UC-01 (§8), non exécuté.**

### Accès et politiques GitHub (observés)
- API : dépôt privé, branche par défaut `main`, permissions du jeton `admin/maintain/push/pull/triage = true`.
- **Rulesets du dépôt : `[]`** (aucun visible).
- **Protection classique de `develop` et `main` : non vérifiable** (HTTP 403 « Resource not accessible by integration ») — ce n'est pas une preuve d'absence ; aucune écriture vers ces branches n'est effectuée ni prévue.
- **Aucune PR créée** ; push vers la branche dédiée `arena` démontré par 13 pushes réussis. Si une politique imposait la PR, elle bloquerait une intégration vers `develop`/`main` — décision utilisateur requise le moment venu (UC-04).

## 2. Inventaire et lecture sur `develop` (`6efd9e2`)

**215 fichiers** : 213 Markdown, 1 PDF, 1 JSON. **Aucun code produit, aucun test, aucun workflow CI, aucun `package.json`, aucune archive** — vérifié sur l'arbre **et sur l'historique complet des 3 branches** (aucun fichier hors `Blueprint/` n'a jamais existé dans un commit).

| Ensemble | Fichiers | Statut de lecture |
|---|---|---|
| Corpus d'origine (`Documentation/` 92 dont PDF+notice, `Sprints/` 82, `Audit-transfert/` 10, `Consolidation-Partie-I/` 7, `Audit-agentique/` 4, `EM-Cloud-Secure_sources_recherche.md` 1) | 196 | **Lus intégralement** lors de l'audit antérieur ([registre 01](01-REGISTRE-ANALYSE.md), §1–§19). Identité de contenu revérifiée : **193/193 empreintes SHA-256** du registre d'examen de la préparation = blobs `develop` ; PDF revérifié (§3) |
| Livrables S01 (présents sur `develop` via la chaîne `d48dc7d…5aa2878`) | 7 | Produits par l'agent, relus ; identiques aux commits arena |
| **Préparation publiée (`Preparation-developpement/` 11 + JSON racine 1)** | **12** | **Lus intégralement cette session** (tableau ci-dessous) |
| `Audit-transfert/05-JOURNAL-REVISION-PROMPTS.md` et `04-INVENTAIRE-ARCHIVES.md` | (dans les 196) | Relus intégralement cette session pour les contrôles de révision et d'archives |

### Registre de lecture des 12 nouveaux fichiers

| Chemin (sur `develop`) | Catégorie | Lecture | Rôle | Version/source | Directives repérées | Liens manquants / réserves |
|---|---|---|---|---|---|---|
| `Blueprint/Preparation-developpement/README.md` | Index | Intégrale | Point d'entrée préparation | 04-11-2026 | NOT READY ; PDF V3 prévaut ; aucun effacement d'archive | Renvoie `../../EM-AUTH/` (absent, volontaire) |
| `…/00-AUDIT-ROADMAP-ET-DEPART.md` | Audit | Intégrale | Diagnostic roadmap ; départ S03.3/S03.4/S04.4 | 04-11-2026 | 3 niveaux de démarrage ; S01–S12 = plans ; lacunes bloquantes | `../../EM-AUTH/…` ; constat « S01/S02 non clôturés » à réconcilier (§6) |
| `…/01-EXAMEN-PHASES-SOUS-SPRINTS.md` | Registre | Intégrale (719 l.) | Extraits P01–P18 + 58 fiches + 193 empreintes | 04-11-2026 | Extraits ≠ preuves ; fiches historiques sous notice V3 | 90 cibles `EM-AUTH/` ; empreintes **toutes conformes** |
| `…/02-RECHERCHE-TECHNIQUE.md` | Recherche | Intégrale | Sources primaires OIDC/WebAuthn/tests | 04-11-2026 | Aucun composant additionnel approuvé ; exemple openid-client logue des jetons → adapter | `../../uploads/…` (absent) |
| `…/03-INVENTAIRE-GITHUB.md` | Inventaire | Intégrale | 12 dépôts, licences, maintenance | 04-11-2026 | Retenus V3 vs candidats vs inspiration vs à éviter | Aucun dépôt cloné/exécuté |
| `…/04-DATASETS-ET-STRATEGIE.md` | Stratégie données | Intégrale | D1–D8 ; ML écarté | 04-11-2026 | Fixtures fictives ; pas de dataset ML ; aucun jeu créé | Proposition à valider |
| `…/05-COMPOSANTS-REUTILISABLES.md` | Catalogue | Intégrale | Réutilisations/candidats/exclusions | 04-11-2026 | Pas d'IdP ni crypto maison ; candidats ≠ décisions | — |
| `…/06-ANALYSE-COMPARATIVE.md` | Comparaison | Intégrale | Approche proposée | 04-11-2026 | Éviter TOTP substitut silencieux, jetons navigateur/logs, MemoryStore prod | — |
| `…/06-REGISTRE-SOURCES-CLOUD.md` | Registre URL | Intégrale (246 l.) | 240 URL triées, non validées individuellement | 04-11-2026 | DLP/Windows/Android/ML hors périmètre | Source `uploads/` absente du dépôt (copiée sous `Blueprint/`) |
| `…/07-COMPLEMENT-ROADMAP.md` | **Proposition** | Intégrale | Compléments ciblés S01–S12 | 04-11-2026 | **PROPOSITION non approuvée** ; n'autorise aucun développement | À arbitrer (UC-03) |
| `…/08-READINESS.md` | Readiness | Intégrale | Grille de preuves, transitions | 04-11-2026 | NOT READY ; conditions indispensables non reportables | « Dépôt INCONNU » → partiellement résolu par le présent diagnostic |
| `Blueprint/EM_MLOPS_DIAGNOSTIC_20261103_111832.json` | Diagnostic machine | Intégral | **Inventaire partiel du poste utilisateur** | 03-11-2026 11:18 +01 | Voir §6.3 | Schéma `em-mlops-windows-diagnostic-v1` (autre projet) ; encodage interverti (mojibake) ; CRLF |

**Contrôles de révision et d'intégrité :**
- **12/12 prompts `PROMPTS-SOUS-SPRINTS.md` sur `develop` = empreintes « après révision »** du [journal](../Audit-transfert/05-JOURNAL-REVISION-PROMPTS.md) (SHA-256 comparés un à un). Les révisions du 03-11 sont donc **bien présentes** sur `develop`.
- **PDF V3** : SHA-256 sur `develop` = `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` = valeur attendue = copie locale. [Notice officielle](../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) présente (approbation rapportée par l'utilisateur le 01-11, sans procès-verbal inventé).
- **Liens** : 325 liens relatifs dans les 12 nouveaux docs ; **113 occurrences / 91 cibles absentes** (`../../EM-AUTH/…` 111 occ., `../../uploads/…` 2 occ.) — même catégorie d'**absences volontaires** que les 560 liens d'origine : signalées, **non corrigées**, contenu réel vérifié sous `Blueprint/Documentation/` et `Blueprint/`. Le lien `../Sprints/` vise un répertoire existant (valide).
- **Archives** : les 4 ZIP référencés (`EM-AUTH-dossier.zip`, `EM-AUTH-premiere-tranche.zip`, `EM-AUTH-roadmap.zip`, `Archives/PROMPTS-AVANT-REVISION-2026-11-03.zip`) **ne sont pas dans le dépôt** ; ils restent dans l'espace de préparation utilisateur. **Rien à supprimer ici ; suppression toujours en attente de décision.**
- **Secrets** : scan de motifs courants sur les 12 nouveaux fichiers → aucun ; le JSON machine exclut nom d'utilisateur, série, secrets (section `privacy`).

## 3. Décisions validées, exigences V3, périmètre (rappel consolidé)

- **Décisions attestées :** roadmap validée ; modèle éditorial reçu ; **cahier V3 approuvé** (confirmation utilisateur 01-11, notice) ; familles de stack validées (Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS/Express 5/openid-client 6, React 19/Vite, Debian/Compose/Nginx, Vitest/Playwright) ; directive commit/push couplé (04-11) ; validation du paquet S01 + exécution documentaire S02 (04-11, S02-REV-01).
- **Portes — état à la date du diagnostic (04-11-2026) :** G0 documentaire satisfaite ; G1 (construction cible) et G2 (PoC synthétique) alors rapportées non franchies. Mise à jour Phase B : DEC-07 puis S03.4 rapportent l’autorisation et le fonctionnement du seul banc synthétique S03; G1 reste non franchie pour la construction cible. G3 pilote, G4 exploitation et G5 commercialisation restent non établies. Voir la table courante dans `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md`.
- **Périmètre première tranche :** 1 organisation + 1 application web interne intégrable ; banc synthétique d'abord. **Exclusions :** SAML, SCIM, multi-organisation, haute disponibilité, hors ligne, facturation automatisée, intégration universelle. Ni ML/datasets d'entraînement, ni DLP (ne pas transposer EM MLOps / EM-Cloud Secure).
- **Exigences :** 36 REQ-13 ↔ 36 T13 (matrice S01.3) ; **tous les tests produit NON EXÉCUTÉS** ; P18 = BLOCKED pour MVP cible et pilote.
- **Propositions non validées (à arbitrer) :** compléments 07-COMPLEMENT ; stratégie données D1–D4 ; candidats express-session/jose/Testcontainers/Faker ; Compose vs Testcontainers ; aucun n'est une décision.

## 4. État réel des sprints et sous-sprints (preuves)

| Sprint | Plan | Réalisation observée | Tests | Validation humaine | Preuve |
|---|---|---|---|---|---|
| P01–P18 | Rapports de recherche | Documentaire historique | Tous NON EXÉCUTÉS | Aucune approbation produit | 193 empreintes conformes ; P18 BLOCKED |
| **S01 (01.1→01.4)** | Fiches + prompts révisés | **Exécuté (documentaire)** : 5 livrables + 2 fichiers Audit-reprise, commits `fe68e31`, `b0ed4bc`, `3f49f9f`, `0b5847c`, `5aa2878` — **présents sur `develop`** | 0 test produit ; contrôles documentaires réels (SHA PDF, 36 REQ, liens) | **Validé par l'utilisateur le 04-11** (« tu as ma validation », portée paquet documentaire) | `Livrables-SS-01/` sur `develop` ; S02-REV-01 consigné |
| **S02 (02.1→02.4)** | Fiches + prompts révisés | **Exécuté (documentaire)** : 5 livrables, commits `9204253`, `42951ae`, `0366ff1`, `173ffe0`, `9ccdf54` — **sur `arena` uniquement, pas sur `develop`** | 0 test produit ; 55 liens vérifiés, liens P13 contrôlés | **Soumis pour revue, non validé à ce jour** | `Livrables-SS-02/` ; index |
| S03 (03.1→03.5) | Fiches + prompts | **Non exécuté** : aucun mandat, aucun banc, aucun test, aucun code | — | — | Arbre + historique sans code ; préparation NOT READY |
| S04–S12 | Fiches + prompts | **Non exécutés** (plans) | — | — | Idem |

**Dernier sous-sprint réalisé et validé : 01.4** (paquet S01 validé le 04-11). **Dernier sous-sprint réalisé : 02.4** (soumis, en attente de revue). **Aucun sprint technique n'a jamais été exécuté** : l'historique complet des trois branches ne contient que des documents. Le constat historique « S01–S12 non exécutés » de la préparation est **dépassé pour S01 et S02 documentaires** (preuves ci-dessus), mais reste exact pour tout travail technique.

## 5. Directives rétrospectives

Le registre complet (30 entrées, tous champs requis) est dans [03-REGISTRE-DIRECTIVES-RETROSPECTIVES.md](03-REGISTRE-DIRECTIVES-RETROSPECTIVES.md). Synthèse : **17 SATISFAIT AVEC PREUVE, 3 PARTIEL (DR-07 git local, DR-14 compléments S02, DR-17 poste machine), 1 CONTRADICTOIRE (DR-16 : préparation « S01/S02 non attestés » vs preuves du dépôt), 1 À ARBITRER (DR-15 : stratégie données, proposition), 8 NON APPLICABLE JUSTIFIÉ (DR-21→28 : exigences techniques, aucun code produit ; applicables aux sprints futurs)**. Aucune directive obligatoire n'est MANQUANTE sans action proposée.

## 6. Risques, contradictions et décisions manquantes

### 6.1 Anomalie Git locale (priorité haute, bloque commit/push)
Re-clone → HEAD `219b91a`, livrables non suivis. Push impossible sans resynchronisation (non-fast-forward). **Décision demandée : UC-01** (fast-forward local vers `9ccdf54`, déjà poussé ; aucun risque de perte, fichiers vérifiés identiques).

### 6.2 Contradiction préparation ↔ dépôt (priorité haute)
`00-AUDIT` §5 et `08-READINESS` affirment « Préparation et arbitrages S01/S02 non clôturés avec preuves / NON ATTESTÉ » et « vrai dépôt non inspecté ». **Réalité observée :** S01 exécuté et validé (sur `develop`), S02 exécuté et soumis (sur `arena`). La préparation a été rédigée dans un autre espace sans inspecter le dépôt réel. **Action : addendum de réconciliation daté (UC-02), sans modifier les documents de préparation sans accord.**

### 6.3 Poste utilisateur : preuve partielle nouvelle (priorité moyenne)
Le JSON `EM_MLOPS_DIAGNOSTIC_20261103_111832.json` documente une machine Windows 11 26H2 : **HP ProBook 450 G5, i5-8250U (4 cœurs/8 threads), 23,86 GiB RAM dont 3,11 GiB disponibles à la collecte, disque C: 237,62 GiB dont 17,5 GiB libres**, git 2.53.0, VS Code 1.143.1, Python 3.11 ×2, PowerShell 5.1. **Limites :** Docker/Node/Java/virtualisation non couverts ; RAM disponible faible et disque libre limité au moment de la collecte ; nom de schéma hérité d'EM MLOps ; encodage interverti. S02.1 marquait le poste « INCONNU » → **à requalifier « partiellement documenté » via addendum (UC-02)** ; faisabilité du banc toujours **INCONNUE** tant que moteur conteneur, runtime et espace réel ne sont pas vérifiés avec l'accord du propriétaire.

### 6.4 Divergence `develop` / `arena` (priorité moyenne, décision utilisateur)
S02 n'est pas sur `develop` ; la préparation n'est pas sur `arena`. **Aucune fusion automatique.** Options : l'utilisateur intègre lui-même, ou mandate explicitement une opération précise (UC-04). Rappel : protection de `develop` non vérifiable (403) ; aucune PR autorisée.

### 6.5 Propositions non validées (priorité moyenne)
07-COMPLEMENT (compléments S01–S12), stratégie D1–D4, candidats de composants, choix Compose/Testcontainers : **PROPOSITIONS**. Une partie est déjà couverte par S01/S02 exécutés et par le présent diagnostic (droits Git observés) ; le reste attend arbitrage (UC-03). Aucune dépendance ne sera ajoutée sur la seule base du catalogue.

### 6.6 Autres réserves
Archives ZIP absentes du dépôt (conservation chez l'utilisateur, suppression en attente) ; 113 nouveaux liens structurellement cassés (absences volontaires, non corrigés) ; protection GitHub non vérifiable ; temps réel étudiant non mesuré ; opérateurs/double contrôle non désignés ; versions exactes/digests non fixés ; seuils (retrait/cible, RTO/RPO, SLO) non définis ; qualification juridique non faite.

## 7. Plan ordonné des unités correctives (checkpoint humain après chacune)

| Unité | Objet | Fichiers potentiels | Dépendances / autorisation | Test / preuve | Coût / ressources |
|---|---|---|---|---|---|
| **UC-01** | Resynchronisation Git locale (fast-forward `arena` → `9ccdf54`) puis commit/push du présent diagnostic + registre + journal | Aucun fichier source modifié ; nouveaux fichiers Audit-reprise | **Accord explicite** (commande `merge --ff-only`) ; aucun push protégé | `git status` propre ; HEAD == `origin/arena` ; fichiers identiques vérifiés avant | Nul ; sandbox |
| **UC-02** | Addendum S02 : preuve machine partielle + réconciliation préparation/dépôt + droits Git observés + grille de sélection des références et pointeur D1–D4 | Nouveau fichier `Livrables-SS-02/SS-02-5-ADDENDUM-REPRISE.md` (préservation des existants) | Accord + arbitrage minimal des propositions 07 | Relecture croisée sources ; liens vérifiés ; statuts mis à jour sans inventer | Documentaire |
| **UC-03** | Paquet d'arbitrage des propositions de préparation (compléments 07, D1–D4, candidats, Compose/Testcontainers, nom/encodage du JSON) | Nouveau fichier de décisions EN ATTENTE | Accord ; décisions utilisateur ensuite | Registre options/conséquences/preuves attendues | Documentaire |
| **UC-04** | Intégration `develop` ↔ `arena` (S02 sur `develop`, préparation sur `arena` si souhaité) | Aucun, sauf mandat explicite d'une opération précise | **Décision utilisateur exclusive** ; protection non vérifiable ; pas de PR | Diff vérifié avant toute opération mandatée | À qualifier |
| **S03.1 (préparation)** | Fiche de mandat/faisabilité documentaire du banc | Nouveau dossier `Sprint-03/Livrables-SS-03/` si instruit | **Instruction distincte** ; ne pas lancer le banc | Mandat sourcé ou INCONNU/BLOCKED | Documentaire |

**Aucune de ces unités n'est exécutée à ce stade.** Les sprints techniques S03.3+ exigent G2, machine/opérateur désignés, versions fixées, stratégie fixtures approuvée et tests-first sous mandat.

## 8. Premier correctif proposé (non exécuté) : UC-01

- **Objectif :** rendre le dépôt local cohérent avec la branche arena déjà poussée, sans perte ni réécriture.
- **Commande exacte (après accord) :** `git merge --ff-only origin/arena/b6e9d1a0-em-auth` dans `/home/user/EM-Auth`.
- **Nature :** avance rapide pure vers un commit **déjà distant** (`9ccdf54`) ; aucun commit de fusion, aucun rebase, aucun reset, aucun force-push ; les 12 fichiers non suivis ont été **vérifiés byte-identiques** aux blobs de `9ccdf54` → aucun écrasement de contenu.
- **Ensuite (même unité, après vérification) :** commit des 2 nouveaux fichiers de diagnostic + mise à jour du journal des directives, push `arena` uniquement, vérification local==distant.
- **Retour arrière sûr :** l'opération est un fast-forward réversible par l'historique distant ; aucun contenu supprimé.
- **Risques :** faibles ; si le fast-forward échoue (divergence inattendue), arrêt et rapport, sans autre opération.
- **Checkpoint :** compte rendu puis attente de validation avant UC-02.

## 9. Prochain sprint (provisoire) et readiness réévaluée

- **Prochain sprint possible : S03**, en commençant par **S03.1 (mandat et faisabilité, documentaire)** sur instruction explicite. **S03.3** = premiers tests exécutables du banc (code de test, pas une fonctionnalité) ; **S03.4** = banc Keycloak/PostgreSQL réel ; **S04.4** = premier comportement applicatif synthétique BFF/OIDC. Ces trois niveaux restent **soumis à G2 et à des mandats précis**.
- **Readiness (périmètre : démarrage de la réalisation technique de laboratoire S03.3/S03.4) : NOT READY.** Manquent : G2 écrit, machine qualifiée (moteur conteneur/runtime/espace vérifiés avec accord), opérateur et double contrôle désignés, versions/digests/licences fixés, stratégie fixtures approuvée, plan tests-first et règles d'arrêt. Aucune condition de sécurité/autorisation n'est reportée pour déclarer READY WITH CONDITIONS.
- **Readiness (périmètre : préparation documentaire S03.1) : possible sous instruction explicite**, sans franchir G1/G2.
- **Le sprint suivant ne sera pas démarré sans accord explicite**, même si les conditions semblent réunies.

## 10. Commandes réellement exécutées cette session (non destructives, sans secrets)

Répertoire : `/home/user/EM-Auth`. `git status/branch/remote/log/stash/for-each-ref/reflog/config/rev-parse` (inspection) ; `git ls-remote --heads origin` ; `git fetch origin` puis `git fetch origin refs/heads/develop:refs/remotes/origin/develop` (références distantes uniquement, aucun checkout) ; `git ls-tree/diff/show/merge-base/rev-list` (lecture de blobs) ; extraction des 12 nouveaux fichiers vers `/tmp/develop-prep/` pour lecture ; comparaisons SHA-256 (PDF, 12 prompts, 193 sources, 12 fichiers locaux vs `9ccdf54`) ; `gh api` (permissions, protections 403, rulesets `[]`) ; scans de liens et de motifs de secrets. **Aucune écriture dans le dépôt, aucune installation, aucun accès tiers, aucune PR, aucune fusion.** Les deux fichiers de diagnostic sont écrits sur disque comme nouveaux fichiers non suivis, en attente d'UC-01 pour commit/push.

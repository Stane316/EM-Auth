# SS-02.5 — Addendum de reprise : réconciliation, preuve machine, droits Git, grille références et données

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Sous-sprint :** 02.5 (addendum de reprise, unité corrective UC-02)
**Rédaction :** agent Arena · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** addendum exécuté après accord utilisateur du 04-11-2026 (validation du diagnostic + engagement UC-02). **Aucune porte franchie : G1 et G2 restent NON FRANCHIES.** Ce document complète les livrables SS-02.1→02.4 sans les réécrire ; il ne modifie aucun document de préparation.
**Mandat :** diagnostic de reprise §7 (UC-02) + instruction utilisateur du 04-11 (« concernant UC-02… j'ai commité… un fichier .json qui pourrait t'être utile »).
**Entrées :** [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md) · [02.2](SS-02-2-DONNEES-FRONTIERES.md) · [02.3](SS-02-3-RISQUES-PREUVES.md) · [02.4](SS-02-4-ARBITRAGE-TRANSITION.md) · [diagnostic de reprise](../../../Audit-reprise/02-DIAGNOSTIC-REPRISE-DEVELOP.md) · [registre des directives](../../../Audit-reprise/03-REGISTRE-DIRECTIVES-RETROSPECTIVES.md).

---

## 1. Objet et portée

Cet addendum traite quatre écarts identifiés par le diagnostic de reprise, **un par un, après accord** :

1. **Réconciliation** du constat de la préparation (« S01/S02 non clôturés / dépôt non inspecté ») avec les preuves réelles du dépôt (DR-16).
2. **Preuve machine partielle** : intégration du JSON commité par l'utilisateur comme preuve datée, avec ses limites (DR-17).
3. **Droits Git / permissions** observés sur le dépôt (DR-14, volet droits).
4. **Grille de sélection des références** et **stratégie de données fictives D1–D4** (DR-14/DR-15), soumises à arbitrage, non approuvées.

**Règle appliquée :** les documents de préparation (`Blueprint/Preparation-developpement/`) ne sont **pas réécrits** ; la réconciliation est consignée ici, datée et sourcée. Les propositions (D1–D4, candidats) restent des **propositions** tant que l'utilisateur ne les a pas approuvées.

## 2. Réconciliation préparation ↔ dépôt (DR-16)

| Constat de la préparation (`00-AUDIT` §5.2, `08-READINESS`) | Preuve réelle du dépôt (vérifiée le 04-11) | Réconciliation |
|---|---|---|
| « Sprint 01 non clôturé avec preuves / NON ATTESTÉ » | S01 exécuté : commits `fe68e31`, `b0ed4bc`, `3f49f9f`, `0b5847c`, journal `5aa2878` ; **validé par l'utilisateur le 04-11** ; présent sur `develop` | Le constat de la préparation est **dépassé** : S01 est exécuté et validé. La préparation avait été rédigée hors inspection du dépôt réel. |
| « Sprint 02 non clôturé / NON ATTESTÉ » | S02 exécuté : commits `9204253`, `42951ae`, `0366ff1`, `173ffe0`, journal `9ccdf54` ; 5 livrables ; **soumis, en attente de revue** au moment du diagnostic | S02 est exécuté (documentaire) et soumis. La revue humaine restait à faire ; aucune approbation technique n'en découle. |
| « Vrai dépôt non inspecté » | Dépôt inspecté cette session : 215 fichiers sur `develop`, 100 % documentaires ; historique des 3 branches sans code ni archive | Le dépôt a été inspecté ; aucun code, test, workflow ni archive n'a jamais existé dans l'historique. |
| Divergence `develop` / `arena` signalée (UC-04) | **Résolue par l'utilisateur** : `develop` = `af1e954` (merge de `origin/arena` dans `develop`) ; `arena` (`9ccdf54`) est ancêtre de `develop` ; fichiers S01/S02 intacts après merge (diff vide) | Plus de divergence : `develop` contient S01 + S02 + préparation. L'intégration a été faite par l'utilisateur, sans PR ni force-push. |

**Conclusion :** la readiness « NOT READY » de la préparation reste valable pour la **réalisation technique** (G2 absente), mais son motif « S01/S02 non attestés » est **corrigé** : les sprints documentaires sont exécutés et prouvés. Le blocage technique est réel et distinct (machine, opérateurs, versions, autorisations).

## 3. Preuve machine partielle (DR-17)

**Source :** `Blueprint/EM_MLOPS_DIAGNOSTIC_20261103_111832.json`, commité par l'utilisateur avec la documentation (`6efd9e2`), collecté le 03-11-2026 à 11:18 (local, +01:00). Schéma hérité `em-mlops-windows-diagnostic-v1` ; collecte en lecture seule, sans élévation ni réseau ; pas de nom d'utilisateur, de série ni de secret.

| Élément | Valeur observée | Lecture pour le banc |
|---|---|---|
| Machine | HP ProBook 450 G5 | Portable de 2017, usage bureautique |
| Processeur | Intel i5-8250U, 4 cœurs / 8 threads, 1,60 GHz (max rapporté 1,8 GHz) | Modeste ; build et conteneurs possibles mais lents |
| Mémoire totale | 23,86 GiB | Capacité correcte |
| **Mémoire disponible à la collecte** | **3,11 GiB** | **Point critique** : Keycloak + Postgres demandent ~2 Go libres + marge OS/build ; il faut libérer de la RAM |
| Disque C: | 237,62 GiB au total, **17,5 GiB libres** | Suffisant pour images Docker (~1–2 Go) mais marge à surveiller (Docker Desktop + WSL2 consomment plusieurs Go) |
| OS | Windows 11 Professionnel 26H2, build 26300, 64 bits | Compatible Docker Desktop / WSL2 sous conditions |
| Git | 2.53.0.windows.1 | Présent |
| VS Code | 1.143.1 | Présent |
| Python | 3.11 (deux interprètes) + lanceur `py` | Présent (non requis pour la pile Node) |
| PowerShell | 5.1 Desktop, 64 bits | Présent (scripts de vérification compatibles) |
| **Docker / Docker Compose** | **NON collecté** | **INCONNU** — indispensable au banc |
| **Node.js / npm** | **NON collecté** | **INCONNU** — indispensable au BFF |
| **Java** | **NON collecté** | INCONNU — non requis si Keycloak en conteneur (Java embarqué) |
| **Virtualisation (WSL2 / Hyper-V)** | **NON collecté** | **INCONNU** — prérequis Docker Desktop sur Windows |

**Limites de la preuve :** (a) le JSON ne couvre pas Docker, Node, Java ni la virtualisation — les quatre inconnues décisives pour le banc ; (b) l'encodage du JSON est interverti (mojibake, ex. « systÃ¨me ») et le schéma porte le nom d'un autre projet (EM MLOps) : défauts cosmétiques signalés, sans réécriture du fichier source ; (c) la RAM disponible (3,11 GiB) est un instantané, pas une capacité garantie.

**Action (directive n°5) :** un script de vérification en lecture seule `scripts/verifier-environnement.ps1` est généré ; l'utilisateur l'exécute sur son poste et renvoie le fichier `.txt` produit, qui comblera les quatre inconnues. **Tant que ce rapport n'est pas reçu et analysé, la faisabilité du banc reste INCONNUE** (ni « prêt », ni « impossible »).

## 4. Droits Git / permissions observés (DR-14, volet droits)

| Élément | Observation (04-11, `gh api`) | Conséquence |
|---|---|---|
| Dépôt | `Stane316/EM-Auth`, **privé** | Pas d'exposition publique |
| Branche par défaut | `main` (`219b91a`) | Ne pas pousser vers `main` |
| Permissions du jeton | `admin: true`, `push: true` | Push technique possible vers `arena` |
| Rulesets | `[]` (aucun) | Pas de règle de branche active via rulesets |
| Protections classiques `develop` / `main` | **403 — non vérifiables** | **NON VÉRIFIÉ ≠ absence** ; ne pas pousser vers ces branches par prudence |
| Pull requests | 0 | Aucune PR (directive respectée) |
| Pushes `arena` | 13 démontrés, local==distant vérifiés | Branche de travail unique |
| Merge `develop` ← `arena` | `af1e954`, effectué par **l'utilisateur** | Intégration hors agent, sans PR ni force-push |

**Règle maintenue :** travail, commits et push uniquement sur `arena/b6e9d1a0-em-auth` ; jamais de PR, ni push vers `main`/`develop`, ni merge/rebase/reset/force-push sans autorisation explicite distincte.

## 5. Grille de sélection des références (DR-14, volet références)

Critères proposés pour choisir une référence technique (bibliothèque, exemple, norme) — **à valider** ; appliqués aux candidats du catalogue `05-COMPOSANTS` :

| Critère | Question | Seuil proposé |
|---|---|---|
| Pertinence V3 | La référence sert-elle une exigence du cahier V3 (pas un besoin ML/DLP transposé) ? | Obligatoire |
| Sûreté par défaut | La référence refuse-t-elle par défaut (pas de double permissif type `fake-oidc`) ? | Obligatoire |
| Pas de fuite | La référence n'expose-t-elle pas de jetons/secrets dans les logs (ex. exemple `openid-client` à adapter) ? | Obligatoire |
| Maintenance | Version récente, correctifs de sécurité publiés, écosystème actif ? | Vérifié à la date d'usage |
| Licence | Licence compatible (MIT/Apache-2.0), notices préservées, transitifs vérifiés ? | Obligatoire |
| Adéquation pile | Compatible Node 24/TS/Express 5 (pas Express 4 / direct grant non conforme) ? | Obligatoire |
| Coût / ressources | Gratuit, adapté au poste modeste (RAM/disque limités) ? | Vérifié |
| Réel vs double | La référence est-elle un composant réel ou un double étiqueté (ne pas prouver l'interopérabilité avec un double) ? | Étiqueté |

**Application :** `fake-oidc` écarté (permissif) ; exemple `openid-client` = inspiration à adapter (supprimer les logs de jetons) ; quickstart Keycloak Node = inspiration (Express 4 / direct grant non conformes, ne pas copier) ; candidats `express-session`, `jose`, `Testcontainers`, `Faker` = **non décidés**, arbitrés dans le dossier de décisions.

## 6. Stratégie de données fictives D1–D4 (DR-15 — SOUMISE À ARBITRAGE, non approuvée)

Rappel du périmètre V3 : **jeux de test 100 % fictifs** ; aucune donnée réelle avant qualification (portes P03) ; **aucun dataset ML** (EM Auth n'est pas un projet d'entraînement IA). Synthèse de `04-DATASETS` :

| ID | Nature | Rôle proposé | Statut |
|---|---|---|---|
| **D1** | Fixtures EM Auth à créer (identités/mandats/ressources fictifs, `expected=ALLOW/DENY/UNKNOWN`) | **Principal** pour S03–S09 | À valider ; aucun jeu créé |
| **D2** | Vecteur RFC 7636 annexe B (exemple PKCE publié) | Vecteur de contrôle S04.3 | Option ; ne remplace pas un échange réel |
| **D3** | Suite OpenID RP conformance | Référence de scénarios S04/S07 | Complément ; pas certification automatique |
| **D4** | W3C WebAuthn WPT | Référence de cas S05 | Authentificateur virtuel ≠ matériel réel |
| D5/D6 | SIDTD / IDNet (images de pièces, ML) | **Écartés** (hors besoin V3) | Aucune collecte |
| D7 | Étude FIDO2 réelle | Article d'analyse, pas dataset | Non sélectionné |
| D8 | Faker (générateur) | Option si les cas manuels ne suffisent pas | Différé ; ni RNG crypto, ni envoi de messages |

**Recommandation (détaillée dans le dossier de décisions, DEC-14) :** retenir **D1 comme socle principal** (fixtures manuelles déterministes, petits volumes, noms irréalistes, domaines `.example`/`.invalid`, aucune livraison externe), **D2 comme vecteur de contrôle** en S04, **D3/D4 comme références** en S04/S05, **Faker différé**. Aucune collecte ni création avant accord et G2.

## 7. Effet sur l'état S02 et la readiness

- **S02 documentaire :** reste **TERMINÉ AVEC POINTS BLOQUANTS** (cas, machine, rôles, budget, versions, seuils, juridique). Le présent addendum ne lève aucun blocage ; il documente les preuves et réconcilie les constats.
- **G1 / G2 :** toujours **NON FRANCHIES**. Les décisions ARB-S02-01→09 restent **EN ATTENTE** ; elles sont désormais accompagnées de recommandations (dossier `04-DOSSIER-DECISIONS-RECOMMANDATIONS.md`).
- **Readiness technique S03.3/S03.4 :** **NOT READY** tant que G2, la machine (Docker/Node/virtualisation), les opérateurs, les versions et les fixtures ne sont pas validés. La preuve machine est **partielle** ; le script de vérification comblera les inconnues.
- **S03 :** non démarré ; **en attente du feu vert explicite** de l'utilisateur.

## 8. Contrôles réalisés et réserves

**Contrôles :** relecture des livrables SS-02.1→02.4 et du diagnostic ; vérification Git (refs, merge-base, diff, intégrité des 94 fichiers) ; lecture intégrale du JSON ; recherches datées (Keycloak, Node, PostgreSQL, Compose/Testcontainers, session) ; aucun document préexistant modifié hors journal des directives et présent addendum.

**Réserves :** preuve machine partielle (quatre inconnues décisives) ; faisabilité du banc INCONNUE ; D1–D4 et candidats non approuvés ; décideurs « pressentis » non confirmés ; protections de branche non vérifiables (403) ; aucune porte franchie ; aucun test exécuté.

**Bilan UC-02 :** addendum complet (réconciliation, preuve machine, droits Git, grille références, stratégie données), sourcé et daté, sans réécriture des sources. **Soumis pour revue ; S03 en attente de feu vert.**

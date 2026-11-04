# S03.1 — Fiche de mandat et de faisabilité du banc synthétique (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane (propriétaire du poste et décisionnaire)
**Sous-sprint :** [SS-03-1-MANDAT-FAISABILITE](../SS-03-1-MANDAT-FAISABILITE.md) · **Sprint :** [Sprint-03](../README.md)
**Statut :** préparation documentaire soumise au checkpoint. **Aucun banc, conteneur, test, téléchargement ou installation n'a été exécuté par ce livrable.** Conformément au tronc commun, les documents existants ne sont ni modifiés, ni déplacés, ni supprimés ; ce livrable est dans un dossier distinct `Livrables/`.

> **Objet :** vérifier les décisions et droits **réellement reçus** (sans déduire G2 de la roadmap), établir le périmètre d'autorisation du laboratoire synthétique, comparer besoins et capacité, et rendre une **décision de faisabilité documentaire**. L'exécution technique reste soumise aux autorisations précises et aux sous-sprints suivants.

---

## 1. Mandat et décisions effectivement disponibles

Conformément à l'activité 1 de la fiche : chaque permission est rattachée à une **preuve** (message de session utilisateur ou rapport `.txt`), ou marquée **INCONNUE / EN ATTENTE**. La validation de la roadmap ne vaut pas autorisation d'exécution.

| Dimension | Contenu reçu | Source / preuve | Statut |
|---|---|---|---|
| **G2 — banc synthétique** | « je t'autorise le banc synthétique pour la porte G2… feu vert pour lancer Keycloak, Postgres fictif une fois la machine prête » | Message utilisateur du 04-11 (session) ; consigné [04-DOSSIER §0](../../../Audit-reprise/04-DOSSIER-DECISIONS-RECOMMANDATIONS.md) | **AUTORISÉ** (écriture distincte de la roadmap) |
| **Machine** | Poste = HP ProBook de l'utilisateur (option A) ; ressources prêtes | Rapports [ENV-CHECK 10:56](../../../Audit-reprise/preuves/EM-AUTH-ENV-CHECK-20261104-105658.txt) + [PROC-CHECK 11:13](../../../Audit-reprise/preuves/EM-AUTH-PROC-CHECK-20261104-111352.txt) ; DEC-06 close | **AUTORISÉ + MESURÉ** |
| **Opérateur** | Modèle « toi et moi » : l'agent (Arena) présente/prépare ; l'utilisateur corrige/contrôle ; personne d'autre | Message utilisateur 04-11 ; DEC-04 attesté | **AUTORISÉ** (réserve G3+ : 2 humains indépendants à requalifier pour un pilote réel) |
| **Données fictives** | Données de test **manuelles** (D1), 100 % fictives ; Faker différé, ML écarté | Message utilisateur 04-11 ; DEC-14 attesté | **AUTORISÉ** |
| **Composants réels de test** | Keycloak + PostgreSQL **réels** (en conteneurs), données fictives | G2 (ci-dessus) ; README Sprint-03 §3 | **AUTORISÉ** (dans le périmètre G2) |
| **Versions (famille)** | Keycloak 26.8.1 · PostgreSQL 18.x · Node 24 · Docker ; **digests non encore figés** | Message utilisateur 04-11 ; DEC-02 attesté | **AUTORISÉ (famille)** ; digests exacts = S03.2 |
| **Orchestration** | Docker Compose (Testcontainers différé) | Message utilisateur 04-11 ; DEC-08 attesté | **AUTORISÉ** |
| **Plafond de dépense** | 0 € (outils gratuits, machine existante) ; aucune dépense, compte, service payant ou accès tiers implicite | DEC-03 (recommandation 0 €) + tronc commun | **0 €** ; toute dépense = autorisation séparée |
| **Cahier v3** | Cahier officiel v3 approuvé selon confirmation de l'utilisateur (instruction courante) | Tronc commun du message de session ; PDF V3 = source de vérité | **APPROUVÉ** (référence des exigences) |

**Ce qui n'est PAS reçu à ce stade :** aucune autorisation de pilote, production, service exposé publiquement, compte externe, donnée réelle, achat, ou construction cible (G1 reste distincte et non franchie). S01/S02 ne sont **pas réputés exécutés** (leurs dossiers sont des plans ; aucun bilan inventé).

---

## 2. Périmètre technique proposé — à confirmer précisément avant exécution

Le mandat G2 couvre le lancement du banc ; les paramètres techniques précis ci-dessous sont **proposés** et seront soumis à confirmation (checkpoint) puis figés en S03.2/S03.3. **Tant qu'ils ne sont pas confirmés, l'exécution technique correspondante reste EN ATTENTE.**

| Paramètre | Proposition | Justification / vigilance |
|---|---|---|
| **Réseau / exposition** | Liaison **locale uniquement** (`127.0.0.1`), aucune exposition publique | Tronc commun : aucun service exposé implicite ; banc isolé |
| **Port Keycloak** | `127.0.0.1:8080` (HTTP local, données fictives) | Port standard ; vérification de disponibilité en pré-flight |
| **Port PostgreSQL du banc** | `127.0.0.1:5433` (conteneur interne 5432) | **Un PostgreSQL natif tourne déjà sur le poste** (10 proc + pg_ctl, rapport 11:13), probablement sur 5432 → 5433 évite le conflit. Non invasif : on ne touche pas au PostgreSQL natif |
| **Volumes** | Volumes nommés dédiés au banc (ex. `emauth_bench_pgdata`), séparés de tout volume existant | Isolement ; aucune suppression hors mandat |
| **Chemins** | Dossier de travail dédié au banc sous le dépôt (manifeste Compose + fixtures) ; aucun chemin système modifié | Réversibilité ; pas d'installation système |
| **Téléchargements** | Images officielles `quay.io/keycloak/keycloak` + `postgres` nécessaires au lancement ; **digests à figer et revalider en S03.2 avant tout pull** | Le lancement (G2) implique le pull des images ; aucune image « latest » flottante en preuve reproductible |
| **Installation** | Conteneurs uniquement ; aucune installation système, aucun compte créé | Périmètre G2 borné |
| **Secrets** | Identifiants de test fictifs uniquement, hors dépôt et hors preuves ; pas de secret réel | Tronc commun ; un secret de test n'est pas un secret de production |
| **Conservation** | Preuves `.txt` expurgées conservées dans le dépôt ; volumes du banc **arrêtés mais conservés** par défaut ; durée de conservation à confirmer | Arrêt non destructif par défaut |
| **Arrêt** | `docker compose down` **sans** `-v` (conserve les volumes) en fin de session ; aucune suppression de données/volumes sans autorisation explicite | Tronc commun : ne détruire aucun volume/fichier hors mandat |

---

## 3. Ressources et capacité — besoins estimés vs capacité mesurée

**Capacité mesurée sur le poste autorisé** (rapports `.txt`, pas la sandbox) :

| Ressource | Mesure (poste réel) | Source |
|---|---|---|
| RAM totale | 23,86 Go | ENV-CHECK 10:56 |
| RAM disponible | **6,76 Go** (11:13) ; 5,94 Go (10:56) | PROC-CHECK 11:13 / ENV-CHECK 10:56 |
| Disque C: libre | **18,24 Go** | ENV-CHECK 10:56 |
| Moteur Docker | opérationnel (Server 29.8.0), Compose v2 | ENV-CHECK 10:56 |
| Virtualisation | WSL2 actif, hyperviseur présent | ENV-CHECK 10:56 |
| Node / npm | v24.14.0 / 11.21.0 | ENV-CHECK 10:56 |

**Besoins estimés du banc** (ordre de grandeur, à mesurer en exécution réelle) : Keycloak ~2 Go RAM (recommandation petite instance conteneurisée) + PostgreSQL ~0,5 Go + applicatif/tests ~0,5 Go = **~3 Go RAM** ; images ~1–2 Go disque.

**Comparaison :** 6,76 Go libres ≥ ~3 Go nécessaires → **marge suffisante** ; 18,24 Go disque ≥ ~2 Go images → **suffisant**. **La limite Keycloak de 2 Go ne garantit pas à elle seule que le banc complet tient** ; c'est la mesure globale (6,76 Go) qui conforte la faisabilité. La RAM étant un instantané, un **contrôle de ressources en pré-flight avant chaque session de banc** est requis (si l'utilisateur rouvre beaucoup d'applications, la marge peut baisser).

> Les chiffres de la sandbox agent (RAM ~1,9 Gio, Docker absent) ne sont **pas** une mesure du poste et ne sont pas utilisés ici. Sandbox ≠ poste réel.

---

## 4. Tableau des inconnues / EN ATTENTE

| # | Inconnue | Impact | Levée prévue |
|---|---|---|---|
| I-01 | **Digests exacts** des images Keycloak/PostgreSQL | Reproductibilité, sécurité | S03.2 (avant tout pull) |
| I-02 | **Port du PostgreSQL natif** (supposé 5432, non confirmé) | Conflit potentiel | Pré-flight ; banc sur 5433 par prudence |
| I-03 | **Disponibilité effective des ports** 8080/5433 au moment du lancement | Démarrage | Pré-flight |
| I-04 | **Confirmation du périmètre technique précis** (§2 : ports, volumes, chemins, conservation) | Mandat complet | Checkpoint utilisateur |
| I-05 | **Durée de conservation** des volumes/preuves | Réversibilité | À confirmer |
| I-06 | **CI privée disponible ou non** (dépôt privé, plan, protections) | Chaîne de vérification | S03.3 ; sinon repli local, CI NON EXÉCUTÉE/BLOQUÉE |
| I-07 | **Avis de sécurité / correctifs** au moment de l'exécution | Versions sûres | S03.2 (revalidation datée) |
| I-08 | **Marge RAM au moment du lancement** (instantané) | Capacité | Pré-flight avant chaque session |

---

## 5. Procédure d'arrêt (arrêt d'urgence et arrêt normal)

**Arrêter immédiatement le banc, sans rien supprimer, si l'un de ces cas survient** (activité 5 de la fiche) :
1. Dépendance manquante ou erreur de capacité (RAM/disque insuffisants au pré-flight ou en cours).
2. Détection d'un **secret réel ou d'une donnée réelle** dans le banc ou les preuves.
3. **Exposition non permise** (un port lié au-delà de `127.0.0.1`, ou interface publique).
4. Dépassement du **plafond** (0 €) ou demande de service payant/compte.
5. **Version critique non corrigée** découverte (avis de sécurité).
6. **Retrait de mandat** par l'utilisateur.

**Modalités :** arrêt normal = `docker compose down` (sans `-v`, volumes conservés). Arrêt d'urgence = stop des conteneurs, isolement, signalement à l'utilisateur, **aucune suppression de données ou de volumes** non explicitement couverts par le mandat. Reprise seulement après clarification et accord.

---

## 6. Décision de faisabilité DOCUMENTAIRE

**Verdict : FAISABLE sous mandat, pour le périmètre synthétique borné.**

- **Droits :** G2 reçue par écrit (distincte de la roadmap) ; machine autorisée et mesurée ; opérateur, données fictives, plafond 0 € attestés.
- **Capacité :** RAM/disque/Docker/virtualisation suffisants (mesures poste réel, pas sandbox).
- **Réserve :** le périmètre technique précis (§2) et les digests (S03.2) doivent être confirmés/figés ; un pré-flight ressources/ports est requis avant chaque session.

**Conséquence :** la préparation peut se poursuivre vers **S03.2** (versions/digests, documentaire). **L'exécution technique du banc (S03.4) n'est pas lancée par ce livrable** ; elle reste conditionnée à G2 (acquise) + autorisations précises (§2 à confirmer) + versions validées (S03.2) + tests prêts (S03.3). Aucune intégration OIDC, ni production, ni sécurité globale n'est prétendue.

---

## 7. Transmission à 03.2

Informations vérifiées transmises à [SS-03-2-VERSIONS-DEPENDANCES](../SS-03-2-VERSIONS-DEPENDANCES.md) : familles de versions attestées (Keycloak 26.8.1, PostgreSQL 18.x, Node 24, Docker/Compose), périmètre synthétique, plafond 0 €, opérateur, machine mesurée, et la contrainte du **PostgreSQL natif → port 5433**. S03.2 devra figer les **digests**, vérifier licences/compatibilité/avis de sécurité, sans installer ni télécharger sans mandat.

---

## 8. Contrôles réellement exécutés, limites, risques

**Contrôles exécutés par ce livrable (documentaires) :** lecture de la fiche S03.1 et du README Sprint-03 ; vérification des décisions attestées (04-DOSSIER §0) ; relecture des preuves `.txt` (ENV-CHECK, PROC-CHECK) ; comparaison besoins/capacité. **Aucune commande technique sur le poste, aucun pull, aucun conteneur, aucun test exécuté.**

**Limites :** capacités = instantanés (pré-flight requis) ; digests non figés ; port du PostgreSQL natif non confirmé ; CI non encore étudiée. **Risques :** conflit de port (réponse : 5433), baisse de RAM (réponse : pré-flight), exposition (réponse : 127.0.0.1), suppression accidentelle (réponse : arrêt non destructif).

**Décisions / transmission :** décision de faisabilité documentaire rendue (§6) ; checkpoint utilisateur avant S03.2 et avant toute exécution technique.

---

## Note export — liens hors `Blueprint`

Ce livrable référence des sources **hors du dossier `Blueprint`** (à signaler pour le futur export) : la [roadmap](../../../../EM-AUTH/10-ROADMAP/ROADMAP.md) et les documents de gouvernance/coûts (`EM-AUTH/10-ROADMAP/`). Tous les autres liens (fiches Sprint-03, dossier de décisions, preuves) sont **dans `Blueprint`** et relatifs.
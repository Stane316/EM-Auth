# Dossier de décisions et recommandations — EM Auth

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire :** ANIAMBOSSOU Stane
**Mandat :** directive permanente n°4 (instruction utilisateur du 04-11 : « pour chacune des décisions… mettre en évidence ta recommandation… ne jamais me laisser à l'air libre ») + UC-03.
**Statut :** recommandations soumises. **Aucune décision n'est auto-approuvée.** Chaque décision reste EN ATTENTE jusqu'à votre accord explicite. Une recommandation n'est pas une décision.
**Méthode :** pour chaque décision — (1) la question en langage clair, (2) les options avec avantages/inconvénients concrets, (3) **ma recommandation mise en évidence**, fondée sur mes recherches datées et adaptée à votre contexte (poste modeste, budget 0 €, périmètre V3, données 100 % fictives).

> **Comment lire ce dossier :** chaque décision a un identifiant `DEC-xx`. Les décisions marquées 🔴 bloquent le Sprint 3 ; 🟠 préparent la suite ; 🟢 sont des choix techniques pour plus tard. Un tableau récapitulatif figure en §1 ; le détail en §2. Vous pouvez répondre décision par décision (ex. « DEC-06 : option A »), ou valider l'ensemble des recommandations d'un bloc.

---

## 0. Décisions ATTESTÉES de l'utilisateur (04-11-2026) — preuve : message de session

Conformément à la règle « chaque décision a auteur/date/portée/preuve », voici les décisions que l'utilisateur a explicitement prises dans son message du 04-11 (« je t'autorise le banc synthétique pour la porte G2… je confirme… versions… Compose… données de test manuel… toi et moi »). **Elles sont désormais ACQUISES, plus « en attente ».**

| Décision | Contenu attesté | Portée | Effet |
|---|---|---|---|
| **DEC-07 / G2** | « je t'autorise le banc synthétique pour la porte G2… feu vert pour lancer Keycloak, Postgres fictif une fois la machine prête » | Banc synthétique borné (fictif, isolé, 0 €) | **G2 FRANCHIE** (autorisation écrite distincte obtenue) |
| **DEC-02** | Versions confirmées : Keycloak 26.8.1, PostgreSQL 18.x, Node 24, Docker | Pile du banc | Versions approuvées (à figer par digests en S03.2) |
| **DEC-08** | Docker Compose confirmé pour le banc | Banc S03 | Compose retenu ; Testcontainers différé |
| **DEC-14** | Données de test manuelles confirmées (D1) | Fixtures S03–S09 | D1 retenu ; Faker différé ; ML écarté |
| **DEC-04** | Modèle opérateur « toi et moi » : l'agent (Arena) présente/prépare ; l'utilisateur (ANIAMBOSSOU Stane) corrige et contrôle ; personne d'autre | Tout le projet | Séparation des rôles agent/utilisateur actée. **Réserve :** pour un pilote réel (G3+), l'exigence de deux humains indépendants pour la récupération sensible sera à requalifier ; pour le labo synthétique, ce modèle est celui convenu |
| **DEC-06** | Machine = votre ProBook (option A), ressources prêtes au round 3 (disque 18,24 Go, RAM 5,94 Go, Docker opérationnel) | Banc S03 | **CLOSE favorablement** (preuve rapport 10:56) |

**Conséquence :** avec G2 franchie, la machine prête et les choix techniques confirmés, **les prérequis du Sprint 3 sont réunis.** Le démarrage effectif de S03 reste soumis à votre instruction explicite (checkpoint).

---

## 1. Tableau récapitulatif des 16 décisions et de mes recommandations

| ID | Décision (en clair) | Priorité | **Ma recommandation** |
|---|---|---|---|
| DEC-01 | Quel premier cas d'usage / application / propriétaire ? | 🟠 G1 | **Scénario B synthétique pour le labo ; cas réel reporté au pilote (G3)** |
| DEC-02 | Quelles versions exactes de la pile technique ? | 🔴 G1/S03 | **Keycloak 26.8.1 · PostgreSQL 18.x · Node 24 LTS (24.22.2), versions figées** |
| DEC-03 | Quel budget / domaine / hébergement ? | 🟠 G1 | **0 € pour S01–S09 (outils gratuits, machine existante) ; dépense reportée** |
| DEC-04 | Qui opère et qui double-contrôle ? | 🔴 G2 | **Désigner opérateur + suppléant + 2 approbateurs distincts (noms à fournir)** |
| DEC-05 | Quand qualifier juridiquement les données ? | 🟢 G3 | **Rester 100 % fictif ; conseil juridique reporté avant le pilote** |
| DEC-06 | Quelle machine pour le banc d'essai ? | 🔴 S03 | **Votre ProBook, SI le rapport `.txt` confirme Docker/Node/virtualisation + RAM** |
| DEC-07 | Autoriser le banc synthétique (porte G2) ? | 🔴 S03 | **Oui, périmètre borné §5 de SS-02.4, après DEC-04 + DEC-06** |
| DEC-08 | Docker Compose ou Testcontainers pour le banc ? | 🔴 S03 | **Compose pour le banc ; Testcontainers différé** |
| DEC-09 | Où stocker les sessions côté serveur ? | 🟢 S04 | **connect-pg-simple (PostgreSQL déjà présent) ; pas de MemoryStore** |
| DEC-10 | Ajouter `jose` en dépendance directe ? | 🟢 S04 | **Oui, quand l'API vérifiera des jetons ; version figée, pas de crypto maison** |
| DEC-11 | Données de test manuelles ou générées (Faker) ? | 🟠 S03 | **Fixtures manuelles déterministes d'abord ; Faker différé** |
| DEC-12 | Politique MFA / récupération par rôle ? | 🟢 S05 | **WebAuthn pour les privilégiés + secours proportionné (pas OTP seul)** |
| DEC-13 | Seuils de révocation / RTO / RPO / SLO ? | 🟢 S06 | **Critères provisoires explicites maintenant ; affinés après mesures** |
| DEC-14 | Stratégie de données de test D1–D4 ? | 🔴 S03 | **D1 fixtures principales + D2 vecteur + D3/D4 références ; ML écarté** |
| DEC-15 | Que faire du JSON de diagnostic (encodage/nom) ? | 🟢 | **Garder l'original comme preuve ; rapports `.txt` désormais (directive n°5)** |
| DEC-16 | Adopter les compléments de roadmap proposés ? | 🟠 | **Oui, dans les sprints existants S01–S12 ; pas de nouveau sprint** |

**Ce qui bloque concrètement le Sprint 3 (à traiter en premier) :** DEC-06 (machine) → DEC-04 (opérateur) → DEC-07 (autorisation G2) → DEC-02 (versions) → DEC-08 (Compose) → DEC-14 (données). Les autres peuvent attendre leur sprint.

---

## 2. Détail des décisions

### 🔴 DEC-06 — Quelle machine pour le banc d'essai ? (= ARB-S02-03)

**La question en clair :** pour faire tourner le « banc » (Keycloak + PostgreSQL + une petite application de test), il faut un ordinateur assez puissant et équipé. Lequel utilise-t-on ?

**Ce que dit votre JSON :** votre HP ProBook 450 G5 a un processeur modeste (i5 de 2017), 24 Go de RAM **mais seulement 3,11 Go libres au moment de la mesure**, et 17,5 Go de disque libre. Surtout, le JSON **ne dit pas** si Docker, Node.js et la virtualisation sont installés — or ce sont les trois ingrédients indispensables.

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Votre ProBook** | On utilise votre machine, après vérification | Gratuit, disponible, vous la contrôlez | RAM libre juste (3,11 Go) ; il faut fermer des applications ; Docker/WSL2 à confirmer ; 17,5 Go de disque à surveiller |
| **B. Serveur de test autorisé** | Une autre machine (labo, prêtée) dédiée aux essais | Plus de marge, isolement propre | À trouver, à autoriser, accès à organiser ; peut coûter |
| **C. Autre / différer** | On attend, on ne fait que du documentaire | Aucun risque machine | Le banc technique reste bloqué |

**✅ MA RECOMMANDATION → Option A (votre ProBook), sous condition.** Recherche : Keycloak 26.x demande ~2 Go de RAM libre pour une petite instance, 4 Go pour être à l'aise, et Docker Engine 27+ avec Compose v2 ([guide Keycloak 2026](https://tech-insider.org/ca/keycloak-sso-self-hosted-setup-2026/)). **Je ne présume pas la capacité : je la vérifie avec votre rapport.**

**🔄 MISE À JOUR du 04-11 — Round 2 (rapports 10:26 et 10:32 analysés) :** l'option A (votre ProBook) est **confirmée côté logiciels** (Docker v29.8.0 + Compose v5.5.1, Node v24.14.0, Java Temurin 25, WSL2 actif). **Progrès :** ✅ **disque résolu** (18,24 Go libres ≥ 15 Go cible) ; ✅ **moteur Docker résolu** (opérationnel, Server 29.8.0) ; `.wslconfig` créé (6 Go). **🔴 Blocage RAM (round 2)** — 1,56 Go libres, car Brave ~4,84 Go ; action : fermer Brave. **✅ ROUND 3 (10:56) : RAM remontée à 5,94 Go libres → tous les critères sont bons. DEC-06 est CLOSE favorablement** (machine = votre ProBook, option A). Détail : [05-ANALYSE-ENVIRONNEMENT-POSTE.md](05-ANALYSE-ENVIRONNEMENT-POSTE.md) §0bis. Le « Virtualisation firmware = False » est normal (hyperviseur actif masque l'indicateur BIOS) : rien à faire dans le BIOS.

---

### 🔴 DEC-04 — Qui opère et qui double-contrôle ? (= ARB-S02-02)

**La question en clair :** certaines opérations sensibles (ex. récupération d'un compte) exigent **deux personnes distinctes** pour éviter la fraude. Qui sont-elles ? Qui a le droit de lancer le banc ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Désigner opérateur + suppléant + 2 approbateurs** | Vous nommez par écrit qui fait quoi | Conforme à l'exigence de double contrôle ; clair | Il faut trouver une 2ᵉ personne disponible |
| **B. Tiers indépendant mandaté** | Une personne externe joue le rôle de contrôle | Indépendance forte | À mandaté, coût/organisation possible |
| **C. Réviser le modèle** | Changer l'exigence de double contrôle | Simplifie | Affaiblit la sécurité (R35) ; déconseillé |

**✅ MA RECOMMANDATION → Option A.** Pour le labo : vous (Stane) comme opérateur, un suppléant désigné, et **deux approbateurs distincts** pour les opérations sensibles simulées. Les noms doivent venir de vous / du directeur — je ne les invente pas. C'est une exigence V3 (récupération avec preuve indépendante + double contrôle, R35) ; y déroger (option C) annulerait l'objectif de sécurité. **Action attendue :** me communiquer les désignations écrites (rôles, pas besoin de données personnelles sensibles).

---

### 🔴 DEC-07 — Autoriser le banc synthétique (porte G2) ? (= ARB-S02-09)

**La question en clair :** G2 est le « feu vert » distinct qui autorise à installer et faire tourner le banc d'essai fictif. Sans G2, le Sprint 3 reste purement documentaire (aucun conteneur lancé).

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Autoriser le périmètre complet §5** | Keycloak + Postgres + app de test, sur machine isolée, 100 % fictif | Débloque S03.3/S03.4 ; périmètre déjà borné et sûr | Nécessite DEC-04 + DEC-06 confirmés |
| **B. Périmètre réduit** | Seulement une partie (ex. Postgres seul) | Plus petit pas | Ne prouve pas le flux OIDC complet |
| **C. Refuser / différer** | Pas de banc maintenant | Zéro risque technique | S03 reste documentaire ; pas de preuve réelle |

**✅ MA RECOMMANDATION → Option A**, une fois DEC-04 (opérateur) et DEC-06 (machine) confirmés. Le périmètre du §5 de SS-02.4 est déjà sûr : machine unique isolée, données 100 % fictives, 0 €, pas d'exposition publique, conditions d'arrêt claires (donnée réelle détectée, dérive, incident). C'est le pas minimal qui produit une **preuve réelle** sans risque. **G2 reste une autorisation écrite distincte que vous seul donnez** — la recommander ne la franchit pas.

---

### 🔴 DEC-02 — Quelles versions exactes de la pile ? (= ARB-S02-04)

**La question en clair :** les « familles » (Keycloak, PostgreSQL, Node) sont validées, mais pas les numéros de version précis. Il faut les figer pour éviter les failles et les surprises.

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Figer des versions corrigées datées** | Keycloak 26.8.1, PostgreSQL 18.x, Node 24 LTS | Sûr, reproductible, conforme V3 | À recontrôler à chaque incrément |
| **B. Ajuster les familles** | Changer de technologie | Parfois plus récent | Nouvelle validation requise ; risque |
| **C. Différer** | Ne pas figer maintenant | Aucun engagement | Tags flottants = risque de faille |

**✅ MA RECOMMANDATION → Option A, avec ces versions précises (recherches du 04-11) :**
- **Keycloak 26.8.1** (13 oct 2026) : dernière version, **22 correctifs de sécurité** ; c'est la seule ligne 26.x encore corrigée. Image `quay.io/keycloak/keycloak:26.8.1`, **tag figé, jamais `latest`** ([releases Keycloak](https://github.com/keycloak/keycloak/releases)).
- **PostgreSQL 18.x** : officiellement supporté par Keycloak 26.8 (testé sur 18) ([configurations supportées](https://www.keycloak.org/server/supported-configurations)).
- **Node 24 LTS (24.22.2)** : conforme au cahier V3 qui dit « Node 24 LTS ». **Nuance importante :** depuis le 20 oct 2026, Node 24 est passé en « maintenance » (correctifs critiques seulement) mais reste supporté jusqu'au **30 avril 2028** ; **Node 26 est devenu le nouveau LTS « actif »** le 28 oct 2026 (support jusqu'en avril 2029). Je recommande de **rester sur Node 24 pour honorer V3** (il couvre la durée du projet). Si vous préférez Node 26 (plus récent), c'est un amendement V3 à valider explicitement ([cycle de vie Node](https://endoflife.ai/article-nodejs-eol)).
- **Correctif transverse :** `body-parser ≥ 2.4.0` ou `inflate:false` (exigence V3) ; digests d'images figés ; licences des transitifs vérifiées.

---

### 🔴 DEC-08 — Docker Compose ou Testcontainers pour le banc ?

**La question en clair :** pour lancer Keycloak + Postgres, deux approches. **Compose** = un fichier qui décrit les services et les laisse tourner (comme un « plan de montage » qu'on allume une fois). **Testcontainers** = le code de test démarre lui-même des conteneurs jetables, les teste, puis les jette (comme des « bacs à sable éphémères »).

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Compose pour le banc** | Services persistants, démarrés une fois | Simple, débogage facile, moins de ressources, services toujours là | Nettoyage manuel ; état partagé entre tests |
| **B. Testcontainers** | Conteneurs jetables par test | Isolation parfaite, nettoyage auto, ports aléatoires | Plus lourd par test ; courbe d'apprentissage ; consomme plus sur petite machine |
| **C. Hybride** | Compose pour le dev, Testcontainers pour les tests CI | Le meilleur des deux | Double outillage, plus complexe |

**✅ MA RECOMMANDATION → Option A (Compose) pour le banc S03.** Votre machine est modeste : un banc persistant Compose est plus simple, moins gourmand et plus facile à déboguer qu'une suite Testcontainers qui redémarre des conteneurs à chaque test. La recherche confirme : **Compose gagne pour les environnements partagés/persistants, Testcontainers pour les tests isolés en CI** ([comparatif 2026](https://qaskills.sh/compare/testcontainers-vs-docker-compose)). On garde Testcontainers comme **option différée** si des tests parallèles isolés deviennent nécessaires. Le document de préparation demandait d'« évaluer Compose contre Testcontainers sans adoption implicite » : c'est chose faite, avec recommandation.

---

### 🔴 DEC-14 — Stratégie de données de test D1–D4 ? (= DR-15)

**La question en clair :** avec quelles données fictives tester ? Le cahier V3 impose du 100 % fictif et **aucun dataset d'entraînement IA** (EM Auth n'est pas un projet de machine learning).

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. D1 fixtures manuelles + D2 vecteur + D3/D4 références** | Petits jeux écrits à la main + exemples norms | Déterministe, auditable, zéro donnée réelle, gratuit | Écriture manuelle initiale |
| **B. Faker (générateur)** | Données générées automatiquement | Variété, volume | Peut coïncider avec des données réelles ; dépendance en plus |
| **C. Datasets externes (SIDTD/IDNet)** | Gros corpus d'images de pièces | — | **Hors sujet V3** (ML/vision) ; biais ; licences ; à écarter |

**✅ MA RECOMMANDATION → Option A.** Retenir **D1** (fixtures manuelles déterministes : identités/mandats/ressources fictifs, petits volumes, noms irréalistes, adresses en `.example`/`.invalid`, aucune livraison externe) comme socle principal S03–S09 ; **D2** (vecteur PKCE publié de la RFC 7636) comme vecteur de contrôle en S04 ; **D3/D4** comme références de scénarios en S04/S05 ; **Faker différé** (seulement si les cas manuels ne suffisent pas) ; **D5/D6 (ML) écartés**. Conforme au cahier V3 (p. 10) et à `04-DATASETS`. Aucune collecte ni création avant votre accord + G2.

---

### 🟠 DEC-01 — Quel premier cas d'usage / application / propriétaire ? (= ARB-S02-01)

**La question en clair :** pour construire « pour de vrai », il faut un cas réel (quelle application, pour qui). Mais pour le labo, on peut travailler sur un cas fictif.

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Scénario B synthétique pour le labo ; cas réel au pilote** | On teste sur un cas fictif ; le vrai client viendra en G3 | Débloque S01–S09 sans client réel ; conforme au plan | Le cas réel reste à qualifier plus tard |
| **B. Désigner tout de suite une app réelle** | On nomme l'application et le propriétaire | Cadre concret immédiat | Engage des données réelles prématurément ; juridique à faire |
| **C. Différer** | On ne tranche pas | Aucun engagement | Flou persistant |

**✅ MA RECOMMANDATION → Option A.** Le plan V3 prévoit S01–S09 en synthétique ; le cas réel n'est requis qu'au pilote (G3). Travailler sur le **scénario B synthétique** (déjà le cadre de travail des livrables S02) débloque le labo sans inventer de client ni traiter de données réelles. Le cas réel / l'application / le propriétaire seront qualifiés en temps voulu (G3), avec le directeur et l'organisation.

---

### 🟠 DEC-03 — Quel budget / domaine / hébergement ? (= ARB-S02-05)

**La question en clair :** faut-il dépenser de l'argent (nom de domaine, serveur, services) maintenant ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Enveloppe 0 €** | Poursuite avec outils gratuits + machine existante | Aucun coût ; S01–S09 déjà prévus sans achat | Pas d'exposition publique (pas grave au labo) |
| **B. Enveloppe chiffrée avec devis** | On budgète domaine/hébergement | Prépare le pilote | Dépense à autoriser ; prématuré au labo |
| **C. Différer** | On ne tranche pas | — | Flou |

**✅ MA RECOMMANDATION → Option A (0 €) pour S01–S09.** Tous les outils sont gratuits (Keycloak, PostgreSQL, Node, Docker) et la machine existe. La roadmap prévoit S01–S06 sans achat. Toute dépense (domaine, hébergement, fournisseur) sera une **décision séparée** au moment du pilote (G3), avec devis. Aucun achat ni exposition publique sans votre accord distinct.

---

### 🟠 DEC-11 — Données de test manuelles ou Faker ?

**La question en clair :** écrit-on les jeux de test à la main, ou les génère-t-on avec un outil (Faker) ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Manuelles déterministes** | Jeux écrits à la main, figés | Auditables, reproductibles, zéro coïncidence réelle, aucune dépendance | Écriture initiale |
| **B. Faker** | Génération automatique | Variété, volume rapide | Peut tomber sur des données réelles ; dépendance ; pas un RNG de sécurité |
| **C. Hybride** | Manuel + Faker en appoint | Souplesse | Plus complexe |

**✅ MA RECOMMANDATION → Option A (manuelles) d'abord**, Faker différé. Pour un petit socle de fixtures (D1), le manuel est plus sûr et auditable ; Faker n'est utile que si la variété manque. Conforme à `04-DATASETS` (« Faker option seulement si les cas manuels ne suffisent pas ») et `05-COMPOSANTS` (« Faker différé, non retenu »). Jamais Faker comme générateur de secrets, ni pour envoyer des messages.

---

### 🟠 DEC-16 — Adopter les compléments de roadmap proposés ?

**La question en clair :** le document `07-COMPLEMENT` propose des ajouts d'activités dans les sprints existants (pas un nouveau sprint). Les adopte-t-on ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Adopter dans S01–S12** | Enrichir les activités existantes | Comble les déficits sans changer le planning | Charge à recalculer si augmentation |
| **B. Ajouter un sprint** | Créer un 13ᵉ sprint | Visible | Injustifié (les déficits sont des résultats/décisions, pas des sprints manquants) |
| **C. Ignorer** | Ne pas appliquer | Aucun changement | Déficits non comblés |

**✅ MA RECOMMANDATION → Option A.** Le document lui-même conclut que les déficits sont des « résultats et décisions non obtenus », pas l'absence de sprints ; ajouter un sprint ML ou un 13ᵉ serait injustifié. J'applique les compléments dans les activités existantes (grille références, droits Git, fixtures, tests-first, etc.). **Si un complément augmente la charge**, je recalcule et soumets le planning (les 286 h initiales ne couvrent pas automatiquement toute nouvelle tâche). Aucun changement effectif de roadmap sans votre validation.

---

### 🟢 DEC-05 — Quand qualifier juridiquement les données ? (= ARB-S02-08)

**La question en clair :** avant de traiter des données réelles, il faut qualifier les finalités, rôles, transferts (cadre légal). Quand le fait-on ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Mandater un conseil local maintenant** | Juriste dès maintenant | Cadre légal tôt | Coût ; prématuré (pas de données réelles au labo) |
| **B. Instruction interne puis revue** | Analyse interne avant revue | Moins coûteux | À faire avant le réel |
| **C. Rester fictif ; qualifier avant le pilote** | Aucune donnée réelle au labo ; juridique avant G3 | Aucun risque légal au labo ; débloque S01–S09 | Juridique à faire avant le pilote |

**✅ MA RECOMMANDATION → Option C.** Tant que le labo est 100 % fictif (S01–S09), aucune qualification juridique n'est requise. Les **6 portes P03** s'appliquent avant toute donnée réelle ; on les instruira (conseil local ou instruction interne + revue) **avant le pilote G3**. Cela débloque le labo sans travail juridique prématuré, conformément au cahier V3 et à `04-DATASETS`.

---

### 🟢 DEC-09 — Où stocker les sessions côté serveur ? (S04)

**La question en clair :** quand un utilisateur se connecte, le serveur garde sa « session ». Où la ranger pour que ce soit sûr et fiable ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. connect-pg-simple (PostgreSQL)** | Sessions dans la base Postgres déjà présente | Pas de nouveau service ; persistant ; fiable | Table de session à créer |
| **B. connect-redis (Redis)** | Sessions dans Redis (mémoire rapide) | Rapide | Ajoute un service Redis ; plus de ressources sur petite machine |
| **C. MemoryStore (défaut)** | Sessions en mémoire du processus | Zéro config | **Fuites de mémoire, ne passe pas l'échelle, interdit en production** |

**✅ MA RECOMMANDATION → Option A (connect-pg-simple).** PostgreSQL est déjà dans la pile : pas besoin d'ajouter Redis. Le stockage en mémoire (MemoryStore) est **explicitement déconseillé en production** par la documentation d'express-session (« fuites de mémoire, ne dépasse pas un processus ») ([express-session / stores](https://stackoverflow.com/questions/29506253/best-session-storage-middleware-for-express-postgresql)). Décision à appliquer en S04.4, avec cookies sûrs, CSRF, rotation et invalidation testés.

---

### 🟢 DEC-10 — Ajouter `jose` en dépendance directe ? (S04)

**La question en clair :** l'API qui reçoit des jetons (tokens) doit vérifier leur signature. Utilise-t-on la bibliothèque `jose` directement, ou compte-t-on sur le fait qu'elle vient déjà avec une autre ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Dépendance directe `jose`** | On l'ajoute explicitement au projet | Maîtrise de la version ; vérification JWT/JWKS propre | Dépendance à maintenir |
| **B. Transitive via openid-client** | On compte sur sa présence indirecte | Rien à ajouter | Fragile (peut disparaître au gré des versions) |
| **C. Pas de vérification** | On ne vérifie pas les jetons | — | **Inacceptable** (audience/signature non contrôlées) |

**✅ MA RECOMMANDATION → Option A**, au moment où l'API ressource vérifiera des jetons (S04.4). `jose` évite d'écrire de la cryptographie maison ; version figée ; vérification issuer/audience/signature avec défaut fermé. Conforme à `05-COMPOSANTS` (« nécessité d'une dépendance directe à justifier ») — la justification est ici le contrôle des jetons exigé par V3.

---

### 🟢 DEC-12 — Politique MFA / récupération par rôle ? (= ARB-S02-06, S05)

**La question en clair :** pour les comptes sensibles, quelle seconde preuve d'identité exige-t-on, et comment récupérer un compte perdu sans ouvrir la porte à la fraude ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. WebAuthn privilégiés + secours proportionné** | Clé de sécurité / biométrie résistante au phishing pour les comptes sensibles | Résistant à l'hameçonnage (AiTM) ; conforme V3 | Appareils à inventorier ; secours à encadrer |
| **B. Alternative accessible équivalente** | Autre méthode forte si WebAuthn infaisable | Accessibilité | Doit rester résistante au phishing |
| **C. Exclure le cas si infaisable** | On retire le cas | Simple | Réduit le périmètre |

**✅ MA RECOMMANDATION → Option A.** Un OTP seul n'est **pas** résistant aux attaques « adversary-in-the-middle » ; une voie faible annulerait l'objectif (R28). WebAuthn pour les privilégiés/sensibles, avec un secours proportionné qui ne dégrade jamais la MFA, et une récupération à double contrôle (DEC-04). Conforme V3 (REQ-13-05/08) et aux recherches WebAuthn. Les appareils seront inventoriés ; authentificateur virtuel ≠ matériel réel (à distinguer dans les tests).

---

### 🟢 DEC-13 — Seuils de révocation / RTO / RPO / SLO ? (= ARB-S02-07, S06/S08)

**La question en clair :** quand on retire un accès, en combien de temps doit-il être effectivement refusé ? Quand on restaure une sauvegarde, combien de temps/perte accepte-t-on ? Il faut des chiffres — mais on ne les invente pas.

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Fixer après mesures autorisées** | On mesure d'abord, on fixe ensuite | Chiffres réels | Nécessite le banc + mesures |
| **B. Critères provisoires explicites** | On pose des valeurs provisoires étiquetées comme telles | Débloque la conception des tests | Provisoires, à affiner |
| **C. Ne pas fixer** | Aucun seuil | — | Réception ambiguë (R79) |

**✅ MA RECOMMANDATION → Option B maintenant, puis A.** Poser des **critères provisoires explicitement étiquetés « provisoires »** pour concevoir les tests (sans inventer de valeurs finales), puis les **affiner après mesures autorisées** sur le banc. Aucune valeur finale inventée ; une cible non observée reste **INCONNUE** (pas de succès global). Conforme à `02.3` et à la règle « aucun chiffre inventé ».

---

### 🟢 DEC-15 — Que faire du JSON de diagnostic (encodage/nom) ?

**La question en clair :** le JSON commité a un encodage abîmé (accents cassés) et porte le nom d'un autre projet (EM MLOps). Faut-il le corriger ?

| Option | En clair | Avantages | Inconvénients / risques |
|---|---|---|---|
| **A. Garder l'original + rapports `.txt` désormais** | On ne touche pas au JSON ; les futurs rapports sont des `.txt` propres | Preuve historique préservée ; conforme directive n°5 ; pas de mojibake | Deux formats coexistent |
| **B. Ré-exporter un JSON propre** | Refaire un JSON bien encodé | Propre | Re-exécution sur le poste ; reste du JSON |
| **C. Corriger l'encodage sur place** | Réécrire le fichier | Corrige le fichier | Modifie une preuve commitée ; à éviter |

**✅ MA RECOMMANDATION → Option A.** On **garde le JSON original comme preuve historique** (ne rien écraser), et on utilise désormais les **scripts → `.txt`** de la directive n°5 (le script `verifier-environnement.ps1` produit un `.txt` UTF-8 propre, sans mojibake, et comble les inconnues Docker/Node/Java/virtualisation). Le défaut cosmétique du JSON est signalé, pas corrigé sur la preuve.

---

## 3. Sources des recherches (datées du 04-11-2026)

- Keycloak releases (26.8.1, 13 oct 2026, correctifs) : https://github.com/keycloak/keycloak/releases
- Keycloak configurations supportées (PostgreSQL 18.x, Java, RAM) : https://www.keycloak.org/server/supported-configurations
- Guide Keycloak 2026 (RAM ~2 Go, Docker 27+, Compose v2, Node 22/24 LTS) : https://tech-insider.org/ca/keycloak-sso-self-hosted-setup-2026/
- Cycle de vie Node.js (24 maintenance dès 20 oct 2026, 26 LTS actif dès 28 oct 2026) : https://endoflife.ai/article-nodejs-eol
- Comparatif Testcontainers / Docker Compose 2026 : https://qaskills.sh/compare/testcontainers-vs-docker-compose
- express-session : MemoryStore impropre à la production, connect-pg-simple : https://stackoverflow.com/questions/29506253/best-session-storage-middleware-for-express-postgresql
- Documents projet : `05-COMPOSANTS-REUTILISABLES.md`, `04-DATASETS-ET-STRATEGIE.md`, `07-COMPLEMENT-ROADMAP.md`, `SS-02-4-ARBITRAGE-TRANSITION.md`, cahier V3.

## 4. Ce que j'attends de vous

1. **Pour débloquer S03 (priorité) :** répondez sur **DEC-06, DEC-04, DEC-07, DEC-02, DEC-08, DEC-14** (ou validez mes recommandations d'un bloc). Et **exécutez le script d'environnement** (`scripts/verifier-environnement.ps1`), puis renvoyez-moi le `.txt` — c'est la pièce qui lève l'inconnue machine.
2. **Pour la suite :** les autres décisions (DEC-01/03/05/09/10/11/12/13/15/16) peuvent être prises maintenant ou à leur sprint.
3. **Feu vert S03 :** une fois ces décisions prises et le rapport machine reçu, je vous demanderai le **feu vert explicite** pour démarrer le Sprint 3 (aucun démarrage automatique).

**Note de statut rétrospective (mise à jour Phase B) :** cette formulation décrivait l'état au moment de la rédaction, avant l'autorisation DEC-07 et l'exécution du banc S03.4; elle ne décrit plus le statut courant de G2 pour le seul banc synthétique S03. DEC-07 a ensuite consigné l'autorisation bornée. G1 reste non franchie pour la construction cible. La permission DEC-07 ne vaut ni pilote, ni données réelles, ni exploitation/production; voir l'état consolidé dans `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md`. Les recommandations du paragraphe demeurent distinctes de ces décisions.

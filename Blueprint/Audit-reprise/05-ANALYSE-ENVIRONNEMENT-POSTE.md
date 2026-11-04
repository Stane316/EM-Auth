# Analyse de l'environnement du poste utilisateur — EM Auth

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena
**Source :** rapport `EM-AUTH-ENV-CHECK-20261104-100259.txt` fourni par l'utilisateur (preuve sanitée : [preuves/EM-AUTH-ENV-CHECK-20261104-100259.txt](preuves/EM-AUTH-ENV-CHECK-20261104-100259.txt)), produit par `scripts/verifier-environnement.ps1` (directive n°5).
**Objet :** lever les inconnues Docker / Node / Java / virtualisation (décision DEC-06) et identifier précisément ce qui bloque encore le banc synthétique.
**Statut :** analyse soumise, mise à jour en continu. **État courant : machine PRÊTE (round 3), G2 FRANCHIE (04-11) ; G1 non franchie (cas réel reporté, sans bloquer le banc synthétique).** Les recommandations ci-dessous ne sont pas des décisions.

---

## 0ter. MISE À JOUR — Analyse des processus (rapport du 04-11, 11:13)

Rapport analysé : [EM-AUTH-PROC-CHECK-20261104-111352.txt](preuves/EM-AUTH-PROC-CHECK-20261104-111352.txt), produit par `scripts/diagnostic-processus.ps1` (lecture seule). **RAM disponible : 6,76 Go** (machine 24 Go) — encore mieux qu'au round 3. **Aucune fermeture n'est requise** ; ce qui suit est une optimisation optionnelle et un point de vigilance pour le sprint 3.

### A. Où part la RAM (totaux par application, toutes catégories)

| Application | RAM | Processus | Catégorie / avis |
|---|---|---|---|
| **Brave** | **5,36 Go** | 25 | USER-APP — plus gros consommateur (navigateur). |
| **VS Code** | 2,30 Go | 25 | DEV — **à garder** (votre éditeur). |
| **Edge** | 1,52 Go | 13 | USER-APP — 2ᵉ navigateur, fermable si vous utilisez Brave. |
| **msedgewebview2** | 0,86 Go | 13 | composant Edge/WebView (widgets, apps). |
| **Assistants IA** (claude, codex, copilot…) | ~0,58 Go | ~20 | AUTRE — votre choix ; fermables si inutilisés. |
| **Apps optionnelles** (WhatsApp, Media Player, Phone Link, widgets, Xbox, Taskmgr…) | ~1,0 Go | ~20 | AUTRE — fermables sans risque. |
| **Docker + WSL** (vmmemWSL, Docker Desktop, backend) | ~1,2 Go | — | DEV — **à garder** (moteur du banc). |
| **Système** (svchost, Memory Compression, Defender, explorer…) | ~4,1 Go | — | SYSTEME — **ne jamais fermer**. |

**Levier principal si vous voulez plus de marge :** le navigateur. Brave (5,36 Go) + Edge (1,52 Go) = ~6,9 Go. Comme vous avez besoin d'un navigateur pour me parler, la bonne cible est de **fermer le navigateur dont vous ne vous servez pas** (ex. Edge si vous êtes sur Brave) et de **réduire les onglets ouverts** dans l'autre. Gain typique : 1,5 à 5 Go. **Mais avec 6,76 Go libres, ce n'est pas nécessaire pour le banc** (le banc consomme ~3 Go : Keycloak ~2 Go + PostgreSQL ~0,5 Go + applicatif).

### B. ⚠️ Point de vigilance pour le sprint 3 : un PostgreSQL NATIF tourne déjà

Le rapport montre **10 processus `postgres` + 1 `pg_ctl` qui tournent directement sous Windows** (pas dans Docker/WSL). C'est une instance PostgreSQL **déjà installée et démarrée** sur votre poste, probablement à l'écoute du port **5432**.

**Pourquoi c'est important :** le banc EM Auth lancera son propre PostgreSQL **dans Docker**. Si on mappe le conteneur sur le port 5432 de l'hôte, il entrera **en conflit** avec votre PostgreSQL natif déjà présent.

**Recommandation (non invasive) :** ne pas toucher à votre PostgreSQL natif. Pour le banc, **mapper le PostgreSQL du conteneur sur un autre port de l'hôte, par exemple `5433`** (le conteneur écoute en interne sur 5432, mais on publie `5433:5432`). Ainsi le banc est isolé et ne perturbe rien. Ce choix de port sera formalisé en **S03.2/S03.3** (manifeste Compose). *(Un petit processus `java` de 19 Mo tourne aussi ; trop petit pour être Keycloak, sans enjeu.)*

### C. Conclusion

- **RAM : 6,76 Go libres → largement suffisant.** Aucune action obligatoire.
- **Optionnel :** fermer le navigateur inutilisé + les apps optionnelles (~1 Go) + les assistants IA inutilisés (~0,6 Go) pour plus de marge.
- **À retenir pour S03 :** prévoir le port **5433** (ou autre port libre) pour le PostgreSQL du banc, afin d'éviter le conflit avec le PostgreSQL natif détecté.

---

## 0bis. MISE À JOUR — Round 3 (rapport du 04-11, 10:56) : MACHINE PRÊTE ✅

Rapport analysé : [EM-AUTH-ENV-CHECK-20261104-105658.txt](preuves/EM-AUTH-ENV-CHECK-20261104-105658.txt). L'utilisateur a libéré de la RAM (fermeture d'applications).

| Critère du banc | Seuil | Round 3 (10:56) | Verdict |
|---|---|---|---|
| Disque C: libre | ≥ 15 Go | **18,24 Go** | ✅ |
| RAM disponible | ≥ ~4 Go | **5,94 Go** | ✅ |
| Moteur Docker | opérationnel | **opérationnel** (Server 29.8.0) | ✅ |
| Node / npm | présents | v24.14.0 / 11.21.0 | ✅ |
| WSL2 / hyperviseur | actif | Ubuntu + docker-desktop « Running » | ✅ |

**Conclusion : les trois blocages ressources (disque, RAM, Docker) sont TOUS résolus. La machine est prête pour le banc synthétique.** Je propose de **clore favorablement DEC-06** (machine = votre ProBook, option A). La décision « machine » est donc levée.

**Décisions utilisateur du 04-11 (ce message) :** G2 **autorisée** (DEC-07) ; versions Keycloak/PostgreSQL/Docker/Node **confirmées** (DEC-02) ; **Docker Compose** confirmé (DEC-08) ; **données de test manuelles** confirmées (DEC-14) ; modèle opérateur « **toi et moi** » (DEC-04 : l'agent présente, l'utilisateur corrige/contrôle). Voir le dossier de décisions pour l'enregistrement daté.

**Reste avant le banc :** aucune exigence machine. Le banc (S03.3/S03.4) peut être engagé sur instruction explicite, dans le périmètre G2 borné (fictif, isolé, 0 €).

---

## 0. MISE À JOUR — Round 2 (rapports du 04-11, 10:26 et 10:32)

L'utilisateur a libéré du disque, créé `.wslconfig` (6 Go) et démarré Docker Desktop. Nouveaux rapports analysés : [EM-AUTH-DISK-CHECK-20261104-102621.txt](preuves/EM-AUTH-DISK-CHECK-20261104-102621.txt) et [EM-AUTH-ENV-CHECK-20261104-103246.txt](preuves/EM-AUTH-ENV-CHECK-20261104-103246.txt).

| Point | Round 1 (10:02) | Round 2 (10:32) | Verdict |
|---|---|---|---|
| **Disque C: libre** | 6,31 Go | **18,24 Go** | ✅ **RÉSOLU** (≥ 15 Go cible) |
| **Moteur Docker** | non démarré | **OPÉRATIONNEL** (Server 29.8.0) | ✅ **RÉSOLU** |
| **RAM disponible** | 2,2 Go | **1,56 Go** | 🔴 **TOUJOURS BLOQUANT** |

**Pourquoi la RAM a baissé alors que tout le reste s'améliore :** en démarrant Docker, la machine virtuelle WSL2 (`vmmemWSL`) consomme désormais **2,65 Go** — c'est normal et nécessaire. Mais le navigateur **Brave consomme à lui seul ~4,84 Go** (6 processus), et Edge ~1,67 Go, VS Code ~1,36 Go. Résultat : il ne reste que 1,56 Go libres.

**La solution est simple et ciblée : fermer le navigateur Brave** (le plus gros consommateur). Cela libère ~4,84 Go → on passe d'environ **1,56 Go à ~6,4 Go libres**, suffisamment pour le banc. Voir §3-B ci-dessous pour le détail chiffré.

**Diagnostic disque (ce qui consomme) :** Téléchargements **21,77 Go** (le plus gros), cache npm **2,77 Go**, Temp **1,26 Go**, Docker local 1,7 Go. Le disque virtuel Docker (`docker_data.vhdx`) ne fait que **1,58 Go** — il n'est pas le problème. Docker n'a qu'une minuscule image (37 Ko) : rien à purger côté conteneurs. **Le disque étant déjà ≥ 15 Go, aucun nettoyage supplémentaire n'est requis** ; nettoyer Téléchargements/cache npm est optionnel pour plus de marge.

---

## 1. Verdict global en une phrase

**Votre poste a tous les logiciels nécessaires (Docker, Node 24, Java, virtualisation WSL2) — aucune installation manquante — mais deux ressources sont insuffisantes en l'état : le disque (6,31 Go libres) et la RAM disponible (2,2 Go), et le moteur Docker n'est pas démarré.** Ce sont trois actions concrètes, pas des installations.

## 2. Les 4 inconnues levées (ce que le rapport prouve)

| Inconnue | Résultat du rapport | Verdict |
|---|---|---|
| **Docker** | CLI **v29.8.0** présent ; **Compose v2 v5.5.1** présent ; distributions WSL `docker-desktop` présentes | **INSTALLÉ ✓** — mais **moteur non démarré** (Docker Desktop fermé) |
| **Node.js / npm** | **Node v24.14.0** ; **npm 11.21.0** | **INSTALLÉ ✓** — correspond à la famille Node 24 recommandée (DEC-02) |
| **Java** | OpenJDK **Temurin 25.0.5 LTS** présent | **INSTALLÉ ✓** — non requis pour Keycloak en conteneur (Java embarqué dans l'image), donc aucun enjeu |
| **Virtualisation / WSL2** | **Hyperviseur présent = True** ; WSL2 avec `Ubuntu` + `docker-desktop` (version 2) | **ACTIVE ✓** — WSL2 fonctionne, prêt pour Docker |

**Conclusion DEC-06 (partie logicielle) :** l'option « votre ProBook » est **confirmée côté logiciels**. Plus aucune installation n'est nécessaire pour ces quatre éléments.

### 2.1 Pourquoi « Virtualisation firmware (BIOS) = False » n'est PAS un problème

Le rapport affiche deux lignes qui semblent se contredire :
- « Hyperviseur présent (virtualisation active) : **True** »
- « Virtualisation firmware (BIOS) activée : **False** »

**Explication en clair :** quand WSL2/Hyper-V utilise déjà la virtualisation, Windows « masque » l'indicateur BIOS (il répond False parce que l'hyperviseur a déjà pris le contrôle). Le signal qui fait foi est **« Hyperviseur présent = True »**, qui confirme que la virtualisation fonctionne. **Il n'y a donc rien à activer dans le BIOS.** C'est un comportement normal, pas un défaut.

## 3. Les trois blocages restants (précis, localisés, chiffrés)

### 🔴 Blocage A — Disque : seulement 6,31 Go libres (C:)

- **Où :** disque `C:` (237,62 Go au total), **6,31 Go libres** — contre 17,5 Go dans le JSON du 03-11. **~11 Go ont été consommés** entre-temps (probablement l'installation de Docker Desktop + WSL2, qui pèsent plusieurs Go).
- **Pourquoi ça bloque :** le banc doit télécharger les images Keycloak (~0,5–1 Go) + PostgreSQL (~0,4 Go), installer les dépendances Node (~0,2–0,5 Go), et Docker/WSL2 ont besoin de marge pour leurs disques virtuels qui **grossissent sans jamais rétrécir seuls**. Avec 6,31 Go, le risque d'échec en cours de route est élevé.
- **Cible recommandée :** **au moins 15 Go libres** avant de lancer le banc.
- **Ce que je mets en œuvre :** un script de diagnostic disque en lecture seule (`scripts/diagnostic-disque.ps1`) pour identifier ce qui consomme, + un guide de nettoyage ([GUIDE-PREPARATION-POSTE.md](GUIDE-PREPARATION-POSTE.md)). **Le nettoyage lui-même (suppressions) exige votre accord** — je ne supprime rien automatiquement.

### 🔴 Blocage B — RAM : seulement 1,56 Go disponibles (round 2) — SEUL BLOCAGE RESTANT

- **Où :** sur 23,86 Go de RAM totale, **1,56 Go seulement sont libres** (round 2). Le disque et Docker sont résolus ; la RAM est le dernier point.
- **Qui consomme (chiffré, du diagnostic disque) :**
  - **Brave : ~4,84 Go** (6 processus : 1842+870+762+567+509+409 Mo) → **le plus gros consommateur, à fermer**
  - **vmmemWSL (Docker/WSL) : 2,65 Go** → normal et nécessaire (ne pas fermer, c'est le moteur du banc)
  - Edge + webview : ~1,67 Go → optionnel à fermer
  - VS Code : ~1,36 Go → à garder si vous travaillez avec
- **Pourquoi ça bloque :** Keycloak + PostgreSQL demandent ~2 Go libres **plus** la marge pour Windows et le build. 1,56 Go est insuffisant.
- **✅ Action ciblée recommandée : fermer le navigateur Brave** (toutes ses fenêtres/onglets). Cela libère ~4,84 Go → **~6,4 Go libres**, suffisant pour le banc. Fermer Edge en plus donne encore plus de marge (optionnel). `.wslconfig` est déjà créé (6 Go) : il plafonne WSL2, c'est bien.
- **Ce que je mets en œuvre :** cette recommandation ciblée + la re-vérification via `verifier-environnement.ps1`. **Fermer Brave est une action de votre côté** (je ne ferme pas vos applications à votre place).

### 🟠 Blocage C — Moteur Docker non démarré

- **Où :** Docker est installé mais **Docker Desktop n'est pas lancé** (le rapport indique « moteur NON démarré »). Les distributions WSL `Ubuntu` et `docker-desktop` sont « Stopped ».
- **Pourquoi ça bloque :** sans le moteur Docker, aucun conteneur (Keycloak, Postgres) ne peut tourner.
- **Ce que je mets en œuvre :** guide « démarrer Docker Desktop et attendre qu'il soit prêt » ([GUIDE-PREPARATION-POSTE.md](GUIDE-PREPARATION-POSTE.md)), puis re-vérification via le script d'environnement. **C'est une action simple de votre côté, aucune installation.**

## 4. Recommandations mineures (non bloquantes)

- **Node 24.14.0 → 24.22.2 :** votre Node 24 est fonctionnel et conforme à la famille recommandée. La dernière version 24.x est 24.22.2 (correctifs de sécurité). **Recommandation :** mettre à jour vers 24.22.2 quand convenient, mais **ce n'est pas bloquant** — le banc fonctionnera avec 24.14.0.
- **Lecture des fonctionnalités Windows limitée sans élévation :** le script n'a pas pu lire certaines fonctionnalités Windows sans droits admin. **Sans enjeu** : WSL2 + hyperviseur sont déjà confirmés présents par ailleurs.

## 5. Effet sur DEC-06 et sur la readiness

- **DEC-06 (machine) :** option A (votre ProBook) **confirmée côté logiciels**. Elle reste **conditionnelle côté ressources** : disque ≥ 15 Go libres + RAM disponible suffisante + moteur Docker démarré. Une fois les trois actions faites et re-vérifiées, DEC-06 pourra être close favorablement.
- **Readiness technique S03.3/S03.4 :** toujours **NOT READY** tant que (a) les trois actions ci-dessus ne sont pas faites et re-vérifiées, et (b) les décisions **G2 (DEC-07)** et **opérateurs (DEC-04)** ne sont pas prises.
- **S03.1 / S03.2 (documentaires) :** peuvent être engagés **sans** attendre le banc, sur votre instruction explicite (ils ne lancent aucun conteneur).

## 6. Ce qui exige VOTRE apport (décisions que je ne peux pas prendre à votre place)

Conformément à la directive n°6, voici les décisions blocantes expliquées clairement, pas seulement par leur nom :

1. **La décision « qui opère et qui double-contrôle » (DEC-04).** Le banc et surtout les opérations sensibles (récupération de compte) exigent deux personnes distinctes. **Ce que vous devez faire :** me dire qui est l'opérateur (vous ?), qui est le suppléant, et qui sont les deux approbateurs distincts. Je ne peux pas inventer ces noms. Sans cela, les opérations sensibles ne sont pas conformes.
2. **La décision « autoriser le banc synthétique » (DEC-07 / porte G2).** C'est le feu vert distinct qui autorise à lancer Keycloak + Postgres fictifs sur votre machine. **Ce que vous devez faire :** donner (ou non) cette autorisation écrite, une fois la machine prête. Je ne peux pas me l'auto-accorder.
3. **La validation de mes recommandations techniques (DEC-02 versions, DEC-08 Compose, DEC-14 données).** Je les ai recommandées ; **vous devez les confirmer** (ou demander une autre option). Elles ne sont pas appliquées tant que vous ne les avez pas validées.

## 7. Chemin vers le Sprint 3 (proposé, soumis)

1. **Vous** : suivez le [guide de préparation du poste](GUIDE-PREPARATION-POSTE.md) (démarrer Docker, libérer disque, libérer RAM), puis relancez `verifier-environnement.ps1` et renvoyez le `.txt`.
2. **Moi** : j'analyse le nouveau `.txt` ; si disque/RAM/Docker sont bons, je propose de clore DEC-06 favorablement.
3. **Vous** : répondez sur DEC-04 (opérateurs) et DEC-07 (G2), et confirmez DEC-02/08/14.
4. **Vous** : donnez le **feu vert explicite** pour S03. Je peux alors démarrer **S03.1/S03.2 (documentaires)** immédiatement, et **S03.3/S03.4 (banc)** une fois G2 + machine prêts.

**Rappel :** aucune de ces étapes n'est automatique. Je reste arrêté après chaque sous-sprint et j'attends votre accord explicite.

## 8. Sources

- Rapport utilisateur `EM-AUTH-ENV-CHECK-20261104-100259.txt` (preuve sanitée).
- Recherches du 04-11 : nettoyage disque Docker/WSL2 (`docker system prune`, compaction `ext4.vhdx`) ; plafonnement RAM WSL2 (`.wslconfig`).
- Documents projet : `04-DOSSIER-DECISIONS-RECOMMANDATIONS.md` (DEC-02/04/06/07/08/14), `SS-02-5-ADDENDUM-REPRISE.md`, cahier V3.

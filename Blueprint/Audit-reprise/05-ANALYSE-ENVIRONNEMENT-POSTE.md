# Analyse de l'environnement du poste utilisateur — EM Auth

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena
**Source :** rapport `EM-AUTH-ENV-CHECK-20261104-100259.txt` fourni par l'utilisateur (preuve sanitée : [preuves/EM-AUTH-ENV-CHECK-20261104-100259.txt](preuves/EM-AUTH-ENV-CHECK-20261104-100259.txt)), produit par `scripts/verifier-environnement.ps1` (directive n°5).
**Objet :** lever les inconnues Docker / Node / Java / virtualisation (décision DEC-06) et identifier précisément ce qui bloque encore le banc synthétique.
**Statut :** analyse soumise. **Aucune porte franchie ; G1/G2 toujours NON FRANCHIES.** Les recommandations ci-dessous ne sont pas des décisions.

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

### 🔴 Blocage B — RAM : seulement 2,2 Go disponibles

- **Où :** sur 23,86 Go de RAM totale, **2,2 Go seulement sont libres** au moment de la mesure (contre 3,11 Go le 03-11). Beaucoup d'applications sont ouvertes.
- **Pourquoi ça bloque :** Keycloak + PostgreSQL demandent ~2 Go libres **plus** la marge pour Windows, le build Node et Docker. 2,2 Go est trop juste.
- **Ce que je mets en œuvre :** (1) guide « fermer les applications gourmandes » ; (2) recommandation d'un fichier `.wslconfig` pour **plafonner la RAM de WSL2** (ex. 6 Go) afin qu'il ne monopolise pas la mémoire ; (3) le script de diagnostic liste aussi les processus les plus gourmands. **Là encore, fermer des applications ou créer `.wslconfig` est une action de votre côté, guidée.**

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

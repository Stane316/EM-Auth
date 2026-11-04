# Guide de préparation du poste utilisateur — avant le banc EM Auth

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Destinataire :** ANIAMBOSSOU Stane
**Objet :** rendre votre HP ProBook 450 G5 prêt pour le banc synthétique (Keycloak + PostgreSQL fictifs), en trois actions. Aucune installation n'est nécessaire : les logiciels sont déjà là.
**Base :** votre rapport `EM-AUTH-ENV-CHECK-20261104-100259.txt` (Docker, Node 24, Java, WSL2 présents ; disque 6,31 Go libres ; RAM 2,2 Go libres ; moteur Docker non démarré).
**Règle d'or :** les étapes de **nettoyage suppriment des fichiers** — elles ne sont proposées qu'après diagnostic, et **vous seul décidez** ce qui est supprimé. Rien n'est automatique.

> **🔄 ÉTAT ACTUEL (round 2, 04-11 10:32) :** ✅ disque résolu (18,24 Go libres) ; ✅ Docker démarré et opérationnel ; ✅ `.wslconfig` créé. **Il ne reste QUE la RAM (étape 3)** : 1,56 Go libres, car **Brave consomme ~4,84 Go**. **Action : fermez Brave** (toutes fenêtres/onglets), puis relancez `verifier-environnement.ps1` (étape 4) et renvoyez le `.txt`. Les étapes 0/1/2 ci-dessous sont déjà faites ou optionnelles.

---

## Étape 0 — Diagnostic disque (lecture seule, sans rien supprimer)

Ouvrez PowerShell **dans le dossier du dépôt** (`C:\Users\HP\Downloads\EM Auth`), puis :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\diagnostic-disque.ps1
```

Cela produit **`EM-AUTH-DISK-CHECK-….txt`**. **Renvoyez-le-moi** : il me dit exactement ce qui consomme le disque et la RAM, pour cibler le nettoyage sans risque.

> Vous pouvez faire l'étape 0 maintenant, puis m'envoyer le `.txt` pendant que vous lisez la suite.

---

## Étape 1 — Démarrer Docker Desktop (aucune installation)

1. Ouvrez le menu Démarrer, tapez **Docker Desktop**, lancez-le.
2. Attendez que l'icône Docker (dans la barre des tâches, près de l'heure) indique que le moteur est **prêt** (cela peut prendre 1 à 3 minutes au premier lancement).
3. Si Docker demande de **mettre à jour** ou d'accepter des conditions, faites-le (c'est normal).
4. Vérifiez dans PowerShell :
   ```powershell
   docker version
   ```
   Vous devez voir une ligne **`Server:`** avec une version (pas seulement `Client:`). Si vous voyez une erreur « cannot connect / daemon not running », attendez encore que Docker Desktop finisse de démarrer.

**Pourquoi :** sans le moteur Docker démarré, aucun conteneur ne peut tourner. C'était le « blocage C » de l'analyse.

---

## Étape 2 — Libérer de l'espace disque (objectif : ≥ 15 Go libres sur C:)

Votre disque n'a que **6,31 Go libres**. Voici les options, de la plus sûre à la plus technique. **Faites d'abord l'étape 0** pour savoir où est le volume.

### 2a. Vider la corbeille et les fichiers inutiles (sans risque)
- Videz la **corbeille** (clic droit → Vider).
- Dans **Téléchargements**, supprimez les gros fichiers dont vous n'avez plus besoin (installeurs, anciennes archives). **Ne supprimez pas** le dossier `EM Auth` ni vos documents de travail.

### 2b. Nettoyage Windows (sans risque)
- Menu Démarrer → tapez **Nettoyage de disque** → lancez-le → choisissez `C:` → cochez « Fichiers temporaires », « Cache de mise à jour Windows », etc. → OK.
- Ou : **Paramètres → Système → Stockage → Assistant de nettoyage / Fichiers temporaires**.

### 2c. Nettoyer Docker (si vous avez déjà tiré des images inutiles)
**Uniquement si Docker Desktop est démarré (étape 1).** Cette commande supprime les images/conteneurs **non utilisés** :
```powershell
docker system prune
```
> ⚠️ N'ajoutez **pas** `--volumes` ni `-a` pour l'instant : `docker system prune` simple est plus prudent. Si vous n'avez encore rien tiré comme images, cela ne libérera presque rien — c'est normal.

### 2d. Compacter le disque virtuel WSL2/Docker (technique, après nettoyage)
Les disques virtuels `.vhdx` grossissent mais ne rétrécissent pas seuls. **Après** avoir nettoyé (2a–2c), on peut les compacter. **Cette étape demande des droits administrateur** et doit être faite **Docker fermé**. Je vous la détaillerai **après réception du diagnostic disque (étape 0)**, car le chemin exact du `.vhdx` dépend de votre installation. **Ne la faites pas à l'aveugle.**

> **Important :** si après 2a–2c vous avez ≥ 15 Go libres, pas besoin de 2d. Sinon, envoyez-moi le diagnostic et je vous guide pour 2d.

---

## Étape 3 — Libérer de la RAM (objectif : assez pour Keycloak + Postgres + marge)

Votre RAM disponible n'est que **2,2 Go** sur 23,86 Go — beaucoup d'applications sont ouvertes.

### 3a. Fermer les applications gourmandes (sans risque)
- Fermez les **onglets de navigateur** inutiles, les applications dont vous ne vous servez pas (le diagnostic disque liste les processus les plus gourmands).
- Gardez ouvert : PowerShell, et ce dont vous avez besoin pour travailler.

### 3b. Plafonner la RAM de WSL2 (recommandé, réversible)
Pour éviter que WSL2/Docker ne monopolise la mémoire, créez un petit fichier de configuration. **C'est une modification de configuration, réversible** — à faire si vous êtes d'accord.

1. Ouvrez le **Bloc-notes** (Notepad).
2. Copiez-collez exactement :
   ```
   [wsl2]
   memory=6GB
   processors=4
   swap=2GB
   ```
3. Faites **Fichier → Enregistrer sous**, et dans la barre d'adresse tapez `%USERPROFILE%`, puis nommez le fichier **`.wslconfig`** (type « Tous les fichiers », encodage UTF-8 ou ANSI).
   - Le fichier doit être `C:\Users\HP\.wslconfig`.
4. Appliquez en redémarrant WSL (dans PowerShell) :
   ```powershell
   wsl --shutdown
   ```
   puis relancez Docker Desktop (étape 1).

> **Pourquoi 6 Go :** votre machine a 24 Go ; laisser 6 Go à WSL2 (pour Keycloak + Postgres + build) et le reste à Windows est un bon équilibre. Si le banc est lent, on pourra ajuster. **Ne mettez pas moins de 4 Go**, sinon Keycloak risque de ne pas démarrer.

---

## Étape 4 — Re-vérifier et me renvoyer le résultat

Quand les étapes 1 à 3 sont faites :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verifier-environnement.ps1
```

Cela produit un nouveau **`EM-AUTH-ENV-CHECK-….txt`**. **Renvoyez-le-moi.** Je vérifie que :
- le moteur Docker est **opérationnel** ;
- le disque a **≥ 15 Go libres** ;
- la RAM disponible est suffisante.

Si tout est bon, je propose de **clore favorablement la décision « machine » (DEC-06)**.

---

## Étape 5 (OPTIONNELLE) — Processus en arrière-plan et RAM

Votre RAM est déjà suffisante (5,94 Go au round 3) : cette étape est **optionnelle**, pour gagner encore de la marge. Elle répond à votre question « y a-t-il des processus en arrière-plan dont je n'ai pas besoin, et comment les fermer ? ».

**D'abord, un diagnostic en lecture seule** (ne ferme rien) :
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\diagnostic-processus.ps1
```
→ produit `EM-AUTH-PROC-CHECK-….txt`, qui classe les processus en 4 catégories :
- **SYSTEME** : processus Windows → **ne jamais fermer** (les fermer peut planter Windows).
- **DEV** : Docker/WSL/Node/VS Code → **à garder** (c'est le moteur du banc).
- **USER-APP** : navigateurs, Spotify, Discord, etc. → **fermables sans risque**.
- **AUTRE** : à examiner au cas par cas.

**Renvoyez-moi ce `.txt`** : je vous dirai précisément quoi fermer.

**Si vous voulez fermer directement les applications utilisateur** (navigateurs, etc.), le même script a un mode dédié qui ne touche **que** les USER-APP, après vous avoir listé ce qu'il va fermer et demandé confirmation :
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\diagnostic-processus.ps1 -CloseUserApps
```
> ⚠️ Sauvegardez d'abord vos travaux en cours dans ces applications. Ce mode ne ferme **jamais** les processus SYSTEME ni DEV. Si vous répondez autre chose que `oui`, rien n'est fermé.

**Méthode manuelle alternative (sans script) :** Ctrl+Alt+Suppr → **Gestionnaire des tâches** → onglet « Processus » → trier par « Mémoire » → clic droit sur une application utilisateur (navigateur, etc.) → « Fin de tâche ». **Ne terminez jamais** un processus « Système Windows » ou un processus Docker/WSL.

---

## Récapitulatif de ce que vous faites vs ce que je fais

| Action | Qui |
|---|---|
| Diagnostic disque (étape 0) → m'envoyer le `.txt` | Vous (script fourni) |
| Démarrer Docker Desktop (étape 1) | Vous (guide) |
| Libérer disque (étape 2) | Vous (guide, suppressions sur votre décision) |
| Libérer RAM + `.wslconfig` (étape 3) | Vous (guide, modification réversible) |
| Re-vérification (étape 4) → m'envoyer le `.txt` | Vous (script fourni) |
| Analyser les `.txt`, cibler le nettoyage, compacter le `.vhdx` si besoin | Moi |
| Clore DEC-06, préparer S03 | Moi, après vos résultats + feu vert |

**Je reste arrêté.** Aucune de ces actions ne lance le banc ni ne démarre S03 : elles préparent seulement la machine. Le banc et S03 attendent votre **feu vert explicite** (et les décisions G2 / opérateurs).

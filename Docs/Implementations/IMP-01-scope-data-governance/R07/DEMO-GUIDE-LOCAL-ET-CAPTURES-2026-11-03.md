# Guide utilisateur — démarrer le laboratoire EM AUTH et capturer l’interface existante

**But :** permettre au porteur de lancer le BFF et son IdP de test sur son poste, parcourir l’interface actuelle puis transmettre des captures expurgées pour revue visuelle.
**Limite :** ce dépôt n’a pas encore de formulaire/workflow de demande R07 ni d’interface Figma. Ce guide ne peut donc pas capturer un écran de demande qui n’existe pas. Il ne teste que le laboratoire existant.

> Tout reste local, fictif et à 0 €. Ne pas remplacer les fixtures par des comptes réels, ne pas exposer les ports au réseau, ne pas partager le fichier de secrets, et ne pas déposer une capture contenant mot de passe, secret, cookie, jeton ou console Keycloak.

## 1. Prérequis poste

Sur Windows :

- Windows 10/11;
- Docker Desktop démarré (Compose v2);
- Node.js 22 ou plus récent et npm;
- navigateur récent (Edge, Chrome ou Firefox);
- checkout local du dépôt `EM-Auth`.

Dans PowerShell, ouvre le dossier racine cloné du projet et vérifie :

```powershell
node --version
npm --version
docker --version
docker compose version
```

Résultats attendus : Node `v22` ou supérieur; les deux commandes Docker répondent sans erreur. Si `docker` n’est pas reconnu, installer/démarrer Docker Desktop puis rouvrir PowerShell. Si tu ne peux pas installer Docker, arrête-toi ici et envoie-moi l’erreur exacte (sans identifiants); aucun login OIDC réel de laboratoire ne peut fonctionner sans Keycloak.

macOS/Linux : mêmes prérequis et commandes dans un terminal; Docker Desktop ou Engine doit être actif.

## 2. Créer des secrets de laboratoire uniquement

Depuis la racine du dépôt :

```powershell
Copy-Item bench/.env.example bench/.env
notepad bench/.env
```

Dans `bench/.env`, remplace chaque valeur `CHANGE_ME_test_only` par une phrase secrète **fictive et propre au labo** (au moins 20 caractères aléatoires, différente pour PostgreSQL et Keycloak). Enregistre et ferme Notepad. Ne mets pas un mot de passe personnel, d’entreprise ou réutilisé ailleurs.

Ce fichier est hors dépôt/ignoré par Git. Ne colle pas son contenu dans le chat, une capture, un ticket ou un terminal partagé.

## 3. Démarrer PostgreSQL et Keycloak

Dans PowerShell, depuis la racine :

```powershell
Set-Location bench
docker compose up -d
docker compose ps
```

Attends que PostgreSQL soit `healthy` et Keycloak soit `running`. En cas de doute :

```powershell
docker compose logs --tail=40 postgres
docker compose logs --tail=40 keycloak
```

Ces journaux peuvent contenir des détails d’environnement : garde-les privés, n’envoie que le message d’erreur expurgé. Les ports prévus sont bindés sur `127.0.0.1` uniquement : PostgreSQL 5433 et Keycloak 8080.

## 4. Installer les dépendances puis configurer les comptes fictifs

Ouvre un autre PowerShell depuis la racine du dépôt (laisse Docker tourner) :

```powershell
Set-Location app
npm ci --no-audit --no-fund
npm run setup:keycloak
```

Résultat attendu : `[setup] Termine. lab-secrets.json ecrit (IGNORE par git).` Le script crée le realm `emauth-lab`, le client OIDC, les rôles de test et les comptes fictifs `alice` et `bob`; il génère leurs mots de passe de laboratoire et le secret client dans `app/lab-secrets.json`.

Ouvre `app/lab-secrets.json` **seulement sur ton poste** avec Notepad/VS Code pour lire localement `alicePassword` ou `bobPassword`. Ne partage pas de capture de ce fichier et ne m’envoie pas ces valeurs. Si `setup:keycloak` signale que `KC_ADMIN_PASSWORD` manque, vérifie `bench/.env` en local; ne copie pas le contenu ici.

## 5. Démarrer l’application

Dans le terminal où tu étais dans `app` :

```powershell
npm start
```

Attendu : `BFF labo demarre sur http://127.0.0.1:3000` (le message exact peut varier). **Laisse ce terminal ouvert.** Si le serveur échoue sur secret absent, refais l’étape 4; si le port est occupé, ferme seulement ton processus local déjà lancé ou signale le conflit sans exposer de données.

Important : utilise l’adresse exacte `http://localhost:3000` dans le navigateur, parce que l’URI de retour OIDC du labo est enregistrée pour `localhost`.

## 6. Parcourir l’interface actuellement présente

1. Ouvre `http://localhost:3000/`.
2. Capture l’écran d’accueil non connecté. À ce stade, l’interface est une page HTML minimale (« EM Auth - labo »), pas encore une maquette visuelle de produit.
3. Clique sur **Se connecter (OIDC Code+PKCE)**.
4. La page Keycloak locale apparaît. Connecte-toi avec `alice` et le mot de passe `alicePassword` lu localement dans `app/lab-secrets.json`.
5. Après retour sur l’accueil, capture l’écran de session connectée. La fixture `alice` n’a que le rôle `reader`.
6. Clique sur **Lire /api/notes**. Vérifie qu’une réponse JSON fictive s’affiche; capture-la si elle ne révèle aucun secret.
7. Pour vérifier une session sans rôle, déconnecte-toi puis utilise `bob` et `bobPassword`. La fixture `bob` n’a aucun rôle; `/api/notes` doit refuser l’accès. La réponse est une preuve locale de comportement, pas un test d’une RP cliente.
8. Les écrans `/lab` et leurs parcours sont séparés du login produit. Les routes de simulation de rôle et `/lab/journal` sont connues comme **hors couverture** et certaines ne requièrent pas de session. Reste sur localhost; ne les expose jamais sur Internet ou à un réseau partagé.

Pas de compte réel, pas de donnée R07 de personne, pas de message à un owner humain, pas de rétention persistante ni export à tester dans ce parcours. Le workflow R07-C n’est pas présent dans la version conservée de l’application. Un prototype HTTP local synthétique a été essayé pendant la validation (10 tests réussis dans cette implémentation provisoire), puis retiré car hors du périmètre documentaire autorisé. Ce résultat ne constitue ni une preuve produit, ni une preuve d’identité, ni une acceptation des AC-US024-01/02. Aucun transfert réel ou export/checksum n’a eu lieu.

**Classement distinct :** tests du prototype éphémère : `PASS` (10/10 à l’exécution; non reproductibles depuis l’arbre conservé); exécution produit R07-C et preuve de cible : `BLOCKED` (workflow retiré, cible/owner et readiness non établis); purge/rétention : `INCONNU`; aucun échec fonctionnel produit établi (`ÉCHEC` non attribué). Réalisation retenue : aucune pour R07-C. Acceptation AC-US024-01/02 : aucune; aucune inscription au registre d’acceptation. R07-C ne donne pas le feu vert à R09/R14.

## 7. Faire et transmettre des captures propres

Windows : appuie sur `Win + Shift + S`, sélectionne la zone utile, puis enregistre l’image hors du dépôt (par ex. dossier Images). Fais au plus ces captures :

- `01-accueil-deconnecte.png`;
- `02-page-login-keycloak.png` (sans identifiant saisi ni mot de passe);
- `03-accueil-connecte-alice.png`;
- `04-api-notes-reader.png`;
- `05-api-notes-bob-refuse.png` (si le refus est propre et sans cookie/jeton dans la capture).

Avant de joindre les images dans le chat : masque nom d’utilisateur/mot de passe si visibles, barres contenant des informations personnelles, autres onglets et notifications. **Ne jamais capturer** `app/lab-secrets.json`, l’administration Keycloak, les DevTools/Application/Cookies, un en-tête `Authorization`, cookie, jeton ou console contenant une valeur sensible. Garde le fichier d’origine privé. En cas d’incertitude, ne l’envoie pas; décris plutôt le résultat.

macOS : `Shift + Command + 4`; Linux : outil de capture de l’environnement de bureau. Même règles d’expurgation.

Ces images montrent les écrans existants du labo, pas une page R07. La route R07 n’a actuellement ni formulaire ni UI à capturer; sa conception visuelle reste une étape à faire.

## 8. Arrêter sans effacer le volume

Dans le terminal du BFF : `Ctrl + C`. Puis dans un terminal séparé :

```powershell
Set-Location <chemin-du-depot>\bench
docker compose down
```

Ne lance pas `docker compose down -v` : l’option `-v` supprime le volume de données local. Le retrait du conteneur sans `-v` est l’arrêt non destructif prévu. Les fichiers `bench/.env` et `app/lab-secrets.json` restent sur le poste; ne les pousse pas.

## 9. Ce que cette exécution permettra d’analyser

Avec les captures (et seulement les captures expurgées), on pourra commenter lisibilité, hiérarchie, clarté des actions, erreurs et apparence des écrans réellement présents. Elles ne prouvent pas à elles seules l’accessibilité complète, l’intégration réelle ou l’acceptation d’un AC. Pour une vraie UI R07, la prochaine livraison doit d’abord ajouter le parcours visuel fictif de demande/refus/routage, puis tests navigateur et captures de cette UI. La maquette Figma peut être utilisée en parallèle; elle ne remplace pas les tests de sécurité du banc.

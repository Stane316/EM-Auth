# 10 — Guide opérationnel de démonstration EM AUTH

## Objet et règle d’emploi

Ce guide prépare une présentation fidèle du dépôt et de ses preuves, y compris sur un poste Windows/PowerShell. Il distingue les pages vraiment servies par l’application, les parcours de laboratoire, les maquettes statiques et les résultats de tests. Il **n’autorise pas** à démarrer l’application, Docker/Keycloak, à installer des dépendances, créer des secrets/comptes, ni à effectuer une cérémonie WebAuthn. Une démonstration live exige un mandat séparé, explicite et accepté par l’autorité responsable.

**État courant de l’audit :** lecture statique du code/configuration et exécution de tests locaux sans démarrer de service. Les commandes de tests effectivement lancées et leurs résultats sont consignés en § 12. Aucune navigation navigateur, requête HTTP, installation, opération Docker, setup Keycloak ou test live n’a été exécuté. Les pages et interactions décrites ci-dessous sont donc des constats du code, pas des réponses HTTP actuelles.

### Légende des preuves

- **SOURCE — inspectée** : présence dans le code, une fixture ou un script; ne prouve pas qu’un service démarre ou répond.
- **TEST — exécuté ici** : commande réellement lancée dans ce checkout; son résultat vaut pour ces tests et cet environnement seulement.
- **ARCHIVE — poste/sandbox** : preuve antérieure citée dans les documents du dépôt; ce n’est pas un rejeu effectué par ce guide.
- **NON TESTÉ** : aucune exécution de ce parcours dans le cadre du présent audit.
- **BLOCKED / prérequis** : une condition manque ou l’étape n’a pas d’autorisation; ce n’est ni un succès ni un échec fonctionnel.
- **SIMULATION** : état ou rôle synthétique, qui ne constitue pas une identité, une approbation ou une action humaine réelle.

## 1. Message d’ouverture au directeur (30–45 secondes)

> « EM AUTH contient un BFF OIDC de laboratoire et un laboratoire MFA. Le BFF est un serveur Express; le parcours de connexion dépend d’un Keycloak de test. Le laboratoire expose une vraie cérémonie WebAuthn dans le navigateur pour l’enrôlement et l’action sensible, mais sa sélection de rôles et son parcours de récupération sont explicitement simulés. Nous pouvons aujourd’hui présenter le code, les fixtures, les tests exécutés et des preuves archivées en distinguant leurs environnements. Nous ne présentons pas ces résultats comme une validation de production, une séparation de deux opérateurs humains, une révocation globale ou une acceptation métier. Aucun service live n’est démarré par ce guide. »

À éviter : « produit prêt », « MFA certifiée », « deux personnes ont approuvé », « compte révoqué partout », « conforme », « démontré sur ce poste » ou toute date d’étape future sans preuve/approbation correspondante.

## 2. Inventaire : ce qui existe et ce que cela permet d’affirmer

| Élément | État établi par l’audit | Formulation sûre en présentation |
|---|---|---|
| BFF OIDC (`app/server.mjs`) | **SOURCE — inspectée.** Express; issuer de fixture `http://localhost:8080/realms/emauth-lab`, port BFF 3000, callback configuré sur `http://localhost:3000/auth/callback`; cookie de session opaque et sessions en mémoire selon le code. | « Le dépôt contient ce flux de labo. » Le parcours OIDC réel n’a pas été ouvert/rejoué ici. |
| Autorisation `/api/notes` | **SOURCE — inspectée.** Ressource fictive; lecture soumise au rôle `reader`, écriture au rôle `writer`, mutation protégée CSRF. | « Une ressource de démonstration est protégée côté serveur. » Ne pas prétendre que les requêtes HTTP ont été essayées dans le présent audit. |
| Laboratoire S05 `/lab` | **SOURCE — inspectée.** Pages HTML construites côté Express; rôles de laboratoire sélectionnés au moyen d’un formulaire. | « Ce sélecteur simule un rôle; il n’authentifie pas un opérateur. » |
| WebAuthn | **SOURCE — inspectée.** Les boutons d’enrôlement et d’action appellent la bibliothèque SimpleWebAuthn dans le navigateur; code prévu avec origine `http://localhost:3000`, RP ID `localhost`, vérification utilisateur requise pour les opérations spécifiées. | Présenter cela comme un parcours implémenté dans le code, non comme une cérémonie accomplie pendant cette mission. Une preuve d’enrôlement archivée est une pièce distincte, pas le résultat de ce guide. |
| Récupération | **SOURCE — inspectée.** Habilitations simulées via cinq comptes de fixtures; preuve représentée par une fiche fictive; notification uniquement journalisée localement; le code inscrit `humanIndependenceProven: false`. | « La règle technique est exercée avec des rôles fictifs; aucune identité ni indépendance de deux humains n’est démontrée. » L’approbation n’active pas ici un authentificateur réel. |
| Cycle de vie S06 | **État du dépôt/tests : incomplet.** Les modules `app/lib/lifecycle/` attendus par les tests S06 sont absents; le rejeu actuel S06 compte 31 échecs fonctionnels attendus par les tests-first, voir § 12. | « La révocation et sa mesure ne sont pas validées par ce checkout; aucune durée ni couverture réelle ne peut être annoncée. » |
| Maquette et chemins `/demo/...` | La maquette décrite dans le guide antérieur est un artefact simulé, distinct des routes d’Express. | Ne pas présenter une vue de maquette, une alerte JavaScript ou un chemin `/demo/...` comme page/route opérationnelle. Montrer les documents ou le mapping statiquement. |
| Production / pilote | Aucune validation de production ni mandat de pilote établi par le présent audit. | Le statut d’approbation et le décideur d’un futur pilote sont **inconnus ici**; aucune date n’est annoncée. |

### Comptes de fixture, tous fictifs

- BFF `app/fixtures/users.json` : `lab-user-alice` (`alice@example.com`, rôle `reader`) et `lab-user-bob` (`bob@example.org`, sans rôle). Ce sont des données de fixture; leur présence ne prouve pas que les comptes ont été créés dans Keycloak.
- Récupération S05 `app/fixtures/s05-accounts.json` : `alice.lab` (demandeuse), `admin.lab` (privilèges), `support-init.lab` (initiateur), `support-appro.lab` (approbateur), `mallory.lab` (usurpateur). Le fichier dit explicitement que ces comptes ne sont pas créés par la fixture; dans `/lab`, choisir un compte ouvre une **session simulée**, pas une connexion d’identité.
- N’inventer ni mot de passe, ni secret client, ni résultat de connexion. Les secrets attendus par le BFF sont hors dépôt (`app/lab-secrets.json` ignoré ou variable `EMAUTH_CLIENT_SECRET`); ils sont absents du checkout audité.

## 3. Préparation de la présentation sans exécution

### Parcours statique recommandé (5 à 10 minutes, durée indicative de présentation seulement)

1. **Cadre et limites** — ouvrir ce guide et `08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md`. Préciser que les états de roadmap sont des propositions/points à arbitrer, pas une autorisation d’exécuter.
2. **Architecture réelle du dépôt** — montrer `app/server.mjs`, `app/lib/` et `app/fixtures/lab-config.json`. Expliquer BFF → IdP de laboratoire → ressource fictive; les jetons sont détenus côté serveur dans le code, le navigateur reçoit un cookie de session opaque. Session mémoire = limitation du labo, pas architecture de production.
3. **Distinguer la maquette** — montrer `07-MAPPING-22-VUES-MAQUETTE.md` ou `09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md`; préciser que le mapping n’est pas une liste de routes implémentées.
4. **Parcours MFA** — lire le balisage et les gestionnaires dans `app/lab/s05-lab.mjs`; expliquer ce qui utilise WebAuthn réel si exécuté dans un navigateur compatible, puis montrer dans le code les avertissements explicites de simulation du parcours support.
5. **Contrôle et niveau de preuve** — lire les résultats du présent audit en § 12 et comparer les catégories doubles / navigateur / IdP / humains. Séparer les preuves archivées d’une exécution courante.
6. **Clôture** — reprendre la formule de § 14. Ne pas ouvrir de service « juste pour montrer » sans feu vert et préparation distincts.

### Commandes PowerShell de consultation (lecture seule)

À partir de la racine du dépôt, ces commandes affichent des fichiers existants; elles n’appellent pas l’application :

```powershell
Get-Content .\Blueprint\Rapports\Retro-documentation\10-GUIDE-OPERATIONNEL-DE-DEMONSTRATION.md
Get-Content .\app\server.mjs -TotalCount 220
Get-Content .\app\fixtures\lab-config.json
Get-Content .\app\fixtures\s05-accounts.json
Get-Content .\app\lab\s05-lab.mjs -TotalCount 380
Get-Content .\Blueprint\Rapports\Retro-documentation\07-MAPPING-22-VUES-MAQUETTE.md
```

Résultat attendu de ces commandes : contenu texte des fichiers. Aucun résultat applicatif ou état HTTP ne peut en être déduit. Pour les preuves passées, ouvrir la pièce elle-même et citer son environnement/statut, sans la présenter comme revalidée.

## 4. Précontrôle de poste Windows — sonde existante

Le script `scripts/verifier-environnement.ps1` se déclare lecture seule pour ses sondes (Node/npm, Docker CLI/daemon, Java, WSL/virtualisation, RAM/disque) et écrit **un rapport `.txt` dans le répertoire courant**. Il n’installe rien, mais il produit bien un fichier local; choisir un répertoire autorisé et ne pas l’écraser ni publier un rapport contenant des informations de poste sans revue. Il n’a pas été lancé pendant cet audit.

Commande documentée dans le script, depuis la racine du dépôt :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verifier-environnement.ps1
```

Le résultat est un relevé des outils présents et non une validation du banc ou une autorisation de le lancer. Si la politique du poste ne permet pas cette commande, ne pas contourner la politique : demander l’assistance du responsable poste. Les informations connues **de la sandbox seulement** sont : Node `v22.22.3`, npm `10.9.8`, Docker absent, `app/node_modules`, `bench/.env` et `app/lab-secrets.json` absents. Ce relevé ne décrit pas le poste Windows du présentateur.

## 5. Installation et démarrage : procédure conditionnelle, non exécutée ici

### Porte d’autorisation obligatoire

Les commandes de cette section installent des dépendances, peuvent télécharger des images, écrivent des secrets locaux et créent des ressources Keycloak. Elles sont fournies comme inventaire opératoire vérifié dans les README/scripts — **pas comme recommandation de les lancer maintenant**. Avant exécution, le responsable de l’environnement doit autoriser explicitement le poste, les services, les identités synthétiques, les opérations et le nettoyage. Si cette autorisation manque : rester au parcours statique, statut **BLOCKED / NON TESTÉ**.

### Prérequis à confirmer sur le poste autorisé

- Git checkout contrôlé, Node/npm installés; `bench/package.json` déclare Node `>=22`, tandis que `bench/README.md` indique une cible de référence Node `24.22.2`. Le présent audit sandbox est en Node 22; ne pas le confondre avec un test sur la cible de référence.
- Docker Desktop/Engine + Docker Compose v2 opérationnels, virtualisation/WSL si nécessaire. Le banc utilise Keycloak `26.8.1` et PostgreSQL `18.6`, ports locaux `127.0.0.1:8080` et `127.0.0.1:5433`; le BFF utilise le port 3000 et `127.0.0.1` par défaut.
- Port 3000 et ports du banc disponibles; marge disque/RAM suffisante. Le script d’environnement donne un repère de l’ordre de 2 GiB libres pour les conteneurs plus la marge du système, pas une garantie de capacité.
- Identifiants de laboratoire fictifs seulement, secrets fournis hors dépôt; ne jamais copier de vrais identifiants, afficher `lab-secrets.json` ou enregistrer des secrets dans ce guide.
- Comprendre avant lancement les effets de `setup:keycloak`: création/configuration de realm/client/rôles/utilisateurs fictifs et écriture de secrets locaux. Ce script est mutatif, pas une sonde.

### Ordre opératoire documenté (uniquement après autorisation)

Les commandes suivantes sont attestées par les README et les manifests. Elles sont **NON EXÉCUTÉES dans cet audit**. Les résultats indiqués sont des conditions/attentes documentées, non des résultats garantis.

1. **Préparer le `.env` du banc**, sous `bench/`; `.env.example` contient des valeurs `CHANGE_ME` à remplacer par des valeurs fictives. Ne jamais laisser les placeholders comme preuve de secrets valides, ni committer le fichier.

   ```powershell
   Set-Location .\bench
   Copy-Item .env.example .env
   ```

   Cette opération crée `bench/.env`; éditer ce fichier via le mécanisme sûr approuvé par l’équipe. Ne pas afficher ni coller ses valeurs. La copie/édition n’a pas été faite ici.

2. **Installer l’application**, dans `app/`. `app/README.md` documente `npm install`; le dépôt inclut `package-lock.json`. L’installation écrit `app/node_modules` et accède au registre de paquets. Elle est donc à faire uniquement si autorisée et si la politique réseau le permet.

   ```powershell
   Set-Location ..\app
   npm install
   ```

   Le README historique annonce environ 68 paquets; ce chiffre n’est pas une garantie ni un résultat de l’audit courant. Ne pas improviser `npm install` en présentation; ne pas mettre à jour les dépendances.

3. **Exécuter les tests statiques/logiques** comme décrit en § 12 avant d’envisager les composants réels. Les tests S06 rouges dans ce checkout ne doivent pas être masqués ou contournés.

4. **Démarrer le banc** depuis `bench/`, seulement avec `.env` valide et autorisation :

   ```powershell
   Set-Location ..\bench
   docker compose up -d
   docker compose ps
   docker compose logs --tail 50
   ```

   Le manifeste bind les ports sur localhost, utilise un volume nommé `emauth_bench_pgdata`, et demande le montage PostgreSQL 18 `/var/lib/postgresql`. Un service qui n’est pas `healthy`/`Up`, une erreur de port, ou un échec Docker = arrêter le parcours et diagnostiquer; ne pas présenter un échec de prérequis comme un refus fonctionnel. `docker compose logs -f` est un suivi continu; quitter avec Ctrl+C arrête l’affichage du suivi, pas les conteneurs.

5. **Créer/configurer le client Keycloak de labo** depuis `app/`, uniquement si le banc fonctionne et si la création est approuvée :

   ```powershell
   Set-Location ..\app
   npm run setup:keycloak
   ```

   Source `app/scripts/setup-keycloak-client.mjs`; effet indiqué par le README : créer/configurer realm, client, rôles et comptes fictifs et écrire `app/lab-secrets.json` ignoré par Git. **NON EXÉCUTÉ.** En cas d’échec, ne pas prétendre que les comptes existent; ne pas partager le secret généré.

6. **Démarrer l’application**, après setup/secrets valides, dans `app/` :

   ```powershell
   npm start
   ```

   Le script `start` lance `node server.mjs`; le serveur doit annoncer son démarrage selon les logs, mais ce résultat n’a pas été observé dans l’audit. Garder ce terminal ouvert et arrêter le processus avec Ctrl+C seulement selon la procédure autorisée. Le BFF écoute par défaut `127.0.0.1`, pas sur une adresse publique.

7. **Arrêter le banc** quand le propriétaire confirme la fin :

   ```powershell
   Set-Location ..\bench
   docker compose down
   ```

   C’est l’arrêt documenté non destructif : ne pas ajouter `-v`, ne pas utiliser `docker volume rm`. Il conserve le volume `emauth_bench_pgdata`. La suppression du volume est hors périmètre sans autorisation explicite distincte.

### Blocages prévisibles observés dans le checkout courant

Docker est absent de la sandbox, et les répertoires/fichiers `app/node_modules`, `bench/.env`, `app/lab-secrets.json` n’y sont pas présents. Ainsi la préparation d’un parcours live à partir de cet état est **BLOCKED / NON TESTÉ**. Ces absences ne disent rien sur l’état du poste Windows de l’opérateur.

## 6. Routes applicatives réelles (inventaire statique)

Les routes ci-dessous sont déclarées par `app/server.mjs` ou le routeur importé `app/lab/s05-lab.mjs`. Aucune n’a été appelée par cet audit. Les réponses ou codes HTTP décrits sont des comportements de code ou des constats prévus, pas des observations live.

### BFF / OIDC

| Méthode + chemin | Présence et interaction du code | Limite à dire |
|---|---|---|
| `GET /` | Page HTML minimale : état non connecté et lien vers `/auth/login`; connecté, lien lecture `/api/notes`, indication CSRF et formulaire POST logout. | Page de serveur, pas la maquette produit. |
| `GET /auth/login` | Découvre la configuration OIDC, prépare une transaction Code + PKCE S256, redirige vers l’issuer configuré. Erreur de setup/IdP gérée par réponse indisponible dans le code. | Aucun login live dans ce guide; issuer de test localhost. |
| `GET /auth/callback` | Consomme `state` à usage unique, traite l’erreur IdP, échange le code et vérifie les claims au moyen des modules OIDC; crée une session serveur et cookie opaque. | Ne prouve pas une connexion réussie sans exécution et preuve datée/provenancée. |
| `POST /auth/logout` | Invalide la session locale et efface le cookie; exige CSRF quand une session existe. | Ne prétend pas à une révocation globale de jetons/sessions déjà émises. |
| `GET /api/csrf` | Retourne le jeton CSRF à une session authentifiée; refus si absence de session. | Ne pas exposer ni copier le jeton dans une capture ou un rapport. |
| `GET /api/notes` | Ressource synthétique; décision d’autorisation à chaque requête. | Fixture et test logique ne sont pas une donnée métier réelle. |
| `POST /api/notes` | Mutation fictive protégée par CSRF puis exigence de rôle d’écriture. | Aucun appel de mutation fait ici. |

### Laboratoire MFA/récupération

Les pages HTML affichent un avertissement « LABORATOIRE FICTIF » et disent explicitement que le sélecteur de rôle ne vaut pas authentification.

| Méthode + chemin | Fonction constatée dans le code | Geste/bouton associé et limites |
|---|---|---|
| `GET /lab` | Accueil, choix parmi les comptes fictifs, navigation vers les parcours. | `Selectionner ce role` crée un contexte de rôle simulé, pas une identité authentifiée. |
| `POST /lab/session/ouvrir` | Ouvre une session de laboratoire en mémoire pour un ID de fixture. | Requiert un compte connu de la fixture; ce choix n’est pas un login OIDC. |
| `POST /lab/session/fermer` | Vérifie CSRF, retire la session de laboratoire et efface le cookie de labo. | Bouton `Fermer la session`; ne démontre pas le nettoyage d’un navigateur/OS ni la déconnexion globale. |
| `GET /lab/enrolement` | Génère une invitation fictive de deux minutes à usage unique et affiche origine/RP ID/UV. | `Enroler mon facteur` lance une cérémonie WebAuthn de navigateur si dépendances, serveur, navigateur et authentificateur sont opérationnels. Pas exécuté ici. |
| `POST /lab/api/enrolment/options` | Produit les options WebAuthn pour une session de labo avec CSRF. | API appelée par le script navigateur; non appelée ici. |
| `POST /lab/api/enrolment/verify` | Vérifie la réponse WebAuthn et applique la politique d’invitation/destinataire; journalise les drapeaux obtenus. | Ne pas confondre UV avec AAL ou certification : le code renvoie `aal: null`. |
| `GET /lab/action-sensible` | Affiche l’action fictive `data.export` si session de labo; sinon invite à choisir un rôle. | Deux boutons : `Executer l'action sensible` et `Tenter avec un OTP seul (doit etre refuse)`. Le premier est une cérémonie WebAuthn; le second illustre le refus OTP seul. Aucun des deux n’a été cliqué ici. |
| `POST /lab/api/action/options` | Options d’authentification WebAuthn liées à la session/CSRF. | API du parcours WebAuthn; non testée par HTTP ici. |
| `POST /lab/api/action/verify` | Vérifie la preuve puis applique origine/RP ID, challenge, UV, fraîcheur et opération. | Code inspecté; aucune cérémonie/rejeu navigateur durant l’audit. |
| `POST /lab/api/action/otp-only` | Construit une preuve OTP fictive et passe par la décision d’action; code S05 refuse OTP seul comme preuve suffisante. | Bouton négatif du laboratoire, pas un service OTP réel. |
| `GET /lab/support/ouvrir` / `POST /lab/support/ouvrir` | Formulaire et décision d’ouverture de dossier simulés; demande cible fictive, canal, fiche fictive; option d’échec de notification. | `Ouvrir le dossier`; le nouveau contact apporté par le demandeur est explicitement une preuve non indépendante. Notification uniquement locale/fictive. |
| `GET /lab/support/approuver` / `POST /lab/support/approuver` | Formulaire de référence + case de relecture; contrôle du rôle d’approbateur simulé et refus d’auto-approbation. | `Approuver`; rôle choisi n’identifie pas un humain distinct. Le code consigne `humanIndependenceProven: false`; ne crée pas de facteur réel. |
| `POST /lab/facteur/retirer` | Route de retrait de credential de labo; journalise que les sessions ne sont pas révoquées. | Aucune commande/bouton de page correspondant n’a été trouvé dans le HTML inspecté; ne pas la présenter comme un bouton visible. Aucun retrait réel/global démontré. |
| `GET /lab/journal` | Affiche les dernières entrées de journal local fictif; chemin du fichier annoncé `app/lab-journal-s05.log`, ignoré par `.gitignore`. | Pas de canal externe; journal best-effort local. Éviter d’ouvrir/partager un journal réel sans autorisation. |
| `GET /lab/vendor/simplewebauthn.js` / `GET /lab/client.js` | Sert le bundle local et le JavaScript du navigateur; le bundle absent retourne 503 selon le code. | Pas de CDN; bundle nécessite dépendances installées. Non vérifié en HTTP ici. |

Aucune route applicative S06 de suspension/révocation n’est fournie par le routeur recensé. Ne pas fabriquer de chemin pour illustrer S06. La vue statique de maquette ne constitue pas une route.

## 7. Scénarios de présentation, avec niveau de preuve

### A — Décision d’accès BFF (présentation du code/tests, pas de login live)

1. Montrer `/api/notes` dans `app/server.mjs` et `app/lib/authz.mjs`.
2. Présenter les fixtures `lab-user-alice` avec `reader` et `lab-user-bob` sans rôle comme exemples synthétiques.
3. Montrer les cas de tests correspondants dans `app/tests/04-authz-dependency.test.mjs` ou les résultats de `npm test` § 12.
4. Dire : « Les décisions de logique ont passé dans les tests exécutés ici; le flux réel Keycloak n’a pas été lancé par ce guide. »

**Ne pas** saisir de credentials, ouvrir `/auth/login` ou effectuer des mutations dans le cadre de cette présentation statique.

### B — Enrôlement WebAuthn (explication depuis le code)

1. Indiquer le chemin réel `GET /lab/enrolement`, après `/lab` et sélection simulée seulement si une future exécution est autorisée.
2. Montrer le bouton exact et les appels frontend vers `/lab/api/enrolment/options` puis `/lab/api/enrolment/verify` dans `CLIENT_JS`.
3. Décrire paramètres de fixture : origine `http://localhost:3000`, RP ID `localhost`, challenge 32 octets, durée de vie 120 s, usage unique; politique indique UV requise à l’enrôlement et attestation `none`.
4. Dire que l’exercice réel exigerait navigateur + authentificateur compatibles; un compte choisi reste fictif. Le résultat ne produit pas automatiquement AAL.
5. Si une capture archivées est montrée, nommer précisément la pièce et son contexte historique; ne pas la qualifier de résultat courant ni l’extrapoler à un authentificateur physique/prod.

### C — Action sensible et refus OTP seul

1. Pointer le chemin `GET /lab/action-sensible`, l’action fictive `data.export`, et les deux boutons.
2. Expliquer au niveau code que le bouton action déclenche authentification WebAuthn et que le bouton OTP envoie une preuve OTP fictive vers `/lab/api/action/otp-only`.
3. La règle S05 et le test logique statique visent le refus d’OTP seul. Le présent guide n’a exécuté aucun clic, aucune cérémonie ni aucun appel HTTP.
4. Ne pas annoncer un succès navigateur ou un refus actuellement affiché si aucune capture récente/trace n’est disponible.

### D — Récupération simulée (à présenter de préférence avec source/test, pas comme support réel)

1. Montrer l’avertissement permanent et le choix d’ID fictif sur `/lab`.
2. Dans une explication de code, le parcours de décision prévoit `support-init.lab`, une cible fixture, le canal `journal-local-fictif`, et une fiche de vérification fictive cochée.
3. Le code génère une référence `DOS-FICTIF-…`; la transmettre dans le formulaire d’approbation est un flux entre rôles simulés.
4. Le code recommande une fenêtre privée pour sélectionner le rôle approbateur; cela n’est **pas** une preuve d’humains distincts. Le module interdit l’auto-approbation par sujet même si deux sessions existent.
5. Le scénario « nouveau contact fourni par le demandeur » est prévu pour être refusé; « simuler un échec de notification » ne contacte personne, ne fait qu’inscrire l’échec/escalade fictifs au journal.
6. Le formulaire d’approbation ne met pas en œuvre la création d’un authentificateur ni une opération sur un vrai compte.

### E — Cycle de vie/révocation (statique seulement)

Montrer l’absence des modules lifecycle attendus et les tests-first S06. Expliquer que S06 distingue identité suspendue, privilèges retirés, session BFF et jetons, et exige des observations réelles; ces éléments ne sont pas validés par les tests logiques seuls. Le présent rejeu S06 échoue sur les comportements implémentés manquants : ne pas présenter les tests comme verts, ne pas lancer une action destructive pour obtenir une démonstration.

## 8. Interactions, contrôles et « ce que je dis si… »

- **« Le bouton Sélectionner ce rôle m’a connecté ? »** Non. Il crée une session fictive de laboratoire, avec une mention visible de simulation.
- **« On a bien prouvé qu’il y a deux opérateurs ? »** Non. La séparation est simulée par deux rôles; le code affiche que l’indépendance humaine n’est pas démontrée.
- **« Est-ce une passkey physique ? »** Le code permet une cérémonie réelle via navigateur; le checkout et cette mission ne confirment pas qu’un authentificateur physique a été utilisé. La fixture du parcours marque le type virtuel par défaut.
- **« UV signifie quel niveau d’assurance ? »** Aucun niveau n’est attribué automatiquement : la réponse de code conserve `aal: null`.
- **« L’OTP permet-il le contournement ? »** Le code/l’intention des tests S05 rejette OTP seul pour cette action sensible; le test courant est logique, pas un essai d’interface live.
- **« Une notification est-elle partie ? »** Non. Le code décrit seulement une entrée de journal locale fictif; aucune intégration email/SMS n’est constatée.
- **« Retirer le facteur termine les sessions existantes ? »** Non démontré; le code S05 indique explicitement `sessionsRevoked: false` et `syncedCopiesErased: false`.
- **« Pourquoi ne pas démarrer Docker maintenant ? »** L’audit est documentaire/préparatoire, Docker manque dans l’environnement courant et un mandat live n’a pas été donné.
- **« Quand le pilote/production ? »** Date, approbation et décideur ne sont pas établis dans ce guide; la roadmap n’est pas une autorisation.

## 9. Dépannage et décision d’arrêt

| Symptôme / situation | Interprétation sûre | Action autorisée dans ce guide |
|---|---|---|
| Docker absent ou Engine inaccessible | Prérequis manquant, `BLOCKED`; pas un échec d’authentification. C’est l’état sandbox constaté. | Ne pas installer/démarrer Docker; basculer vers le parcours statique et demander un mandat/environnement autorisé. |
| `.env` absent ou valeur `CHANGE_ME` | Le banc compose n’a pas ses identifiants de test configurés; aucune preuve qu’il démarre. | Ne pas lancer `docker compose up`; un propriétaire doit fournir/configurer des valeurs fictives via le mécanisme approuvé. |
| `app/node_modules` absent / bundle WebAuthn indisponible | Dépendances non présentes; la route bundle peut répondre 503 d’après le code. | Ne pas installer en séance sans autorisation. Signaler prérequis non rempli, ne pas appeler l’absence un refus MFA. |
| `lab-secrets.json` absent et variable absente | Le démarrage direct du BFF s’arrête avec message secret client absent d’après `server.mjs`. | Ne pas fabriquer ou afficher un secret; setup mutatif seulement après autorisation. |
| Port local déjà occupé / compose échoue / healthcheck échoue | Conflit ou panne environnementale; résultat fonctionnel inconnu. | Arrêter le parcours. Ne pas supprimer des conteneurs/volumes appartenant à autrui ni changer des ports/config sans mandat. Collecter seulement le diagnostic autorisé. |
| Navigateur refuse WebAuthn, annulation ou aucun authentificateur | Parcours bloqué par capacité/configuration navigateur ou authentificateur; aucun succès/échec de la politique n’est établi. | Ne pas substituer OTP; enregistrer `BLOCKED` et revenir à la présentation statique. |
| Approbation récupération non possible | Habilitation fictive, preuve, référence ou session peut ne pas convenir; en dehors du code aucune preuve d’identité humaine. | Ne pas utiliser un autre compte réel ni contourner la séparation; expliquer la simulation, reprendre le scénario source/test. |
| Test S06 rouge | Comportements demandés absents selon les tests-first; ce n’est pas un test à « corriger » en réduisant les assertions. | Rapporter compteurs et assertions; ne pas affaiblir tests ni lancer une opération sur compte/service. |
| Présence d’une maquette `/demo/...` | Prototype/état simulé, pas un endpoint Express. | Ouvrir la documentation statique; ne pas annoncer une page produit. |

**Arrêt immédiat** si une donnée non fictive apparaît, si un secret est imprimé, si une cible hors périmètre est sélectionnable, si la liaison n’est plus locale, si un service/volume inconnu est touché, ou si une erreur conduit à envisager une suppression/réinitialisation. Garder les sorties expurgées; demander une décision au responsable, sans improviser.

## 10. Repli sans service live

Ordre de repli recommandé, sans clic applicatif :

1. Résumé et architecture statique (§ 1–3).
2. Code Express/routes dans `app/server.mjs` et `app/lab/s05-lab.mjs`.
3. Fixtures et contrats, avec avertissement qu’une fixture/specification ne prouve pas des comptes ou capacités déployés.
4. Sorties de tests de ce guide (§ 12), séparées des rapports/captures archivés.
5. Capture S05 archivée uniquement si le présentateur a vérifié le fichier et son rapport d’accompagnement; préciser qu’elle n’a pas été rejouée ici.
6. Roadmap / inconnues en les attribuant à leurs documents et statuts, sans dates ni approbations inventées.

Aucune capture provenant d’une session antérieure n’est un substitut à l’état actuel du service. Ne pas ouvrir une ancienne URL live simplement parce qu’elle figure dans un document.

## 11. Fin de séance et conservation

Dans le mode statique, fermer les documents sans opération sur le dépôt; aucun service ou fichier de configuration n’a besoin d’être nettoyé par ce guide.

Si, lors d’une séance future dûment autorisée, un opérateur a effectivement démarré le banc, il suit le runbook et l’autorité de l’environnement pour arrêter ses propres conteneurs. La commande documentée est `docker compose down` depuis `bench/`, **sans `-v`**, ce qui conserve le volume nommé. Ne pas supprimer le volume, les données, le journal local, les secrets ou les comptes sans autorisation explicite et plan de conservation. L’arrêt du serveur Node s’effectue dans son terminal selon la procédure autorisée; aucune déconnexion globale n’est déduite de la fermeture d’un onglet.

## 12. Vérifications réellement exécutées pour cet audit

Tests lancés avec les dépendances déjà absentes/inutiles aux suites de doubles; aucun `npm install`, `npm ci`, `docker`, serveur ou requête réseau applicative n’a été lancé. Les nombres ci-dessous sont les résultats **de ce rejeu sandbox**, pas une promesse pour Windows ni un résultat de production.

| Répertoire / commande exécutée | Résultat observé ici | Portée et interprétation |
|---|---:|---|
| `bench` — `npm test` | **17 tests : 16 pass, 0 fail, 1 skip**. T-10 disponibilité réelle marqué `SKIP/BLOQUE : Docker absent`; T-12 et tests de configuration/doubles passent. | Les validations de fixtures/manifest/logique ne démarrent pas le banc. Aucun Keycloak/PostgreSQL n’a été sondé comme service actif. |
| `app` — `npm test` | **22 tests : 20 pass, 0 fail, 2 skip** (intégration réelle Keycloak et contrôle associé bloqués faute Docker). | Logique BFF/tests à doubles; n’équivaut pas à un flux Keycloak live. |
| `app` — `npm run test:s05` | **51 tests : 45 pass, 0 fail, 6 skip**. Sont notamment sautés le navigateur/authentificateur, l’IdP réel, l’indépendance humaine et la révocation hors périmètre. | Règles MFA/récupération principalement exercées par doubles. Aucun navigateur ni opérateur réel. |
| `app` — `npm run test:s06` | **67 tests : 26 pass, 31 fail, 10 skip**; échecs des comportements lifecycle absents attendus par les tests-first 06.3, dont `order`, `suspension`, `withdrawal`, `measure`. | Le script retourne code 1. Le présenter comme **échec fonctionnel des comportements absents dans le checkout**, non comme service endommagé, et surtout pas comme réussite S06. Plusieurs niveaux réels restent skip/BLOCKED/INCONNU. |
| `node --version`, `npm --version`, `docker --version`/présence, présence des fichiers | Node `v22.22.3`; npm `10.9.8`; Docker CLI absent; `app/node_modules`, `bench/.env`, `app/lab-secrets.json` absents. | Vérification sandbox seulement; ces valeurs ne décrivent pas un poste Windows. |
| Lecture des routes/manifests/configuration | BFF Express, routeur de laboratoire importé, fixtures et manifest Compose inspectés. | Inspection statique, pas réponse HTTP ni disponibilité effective. |

**Non exécuté** : `npm run test:all`; CI GitHub; sonde PowerShell; `docker compose up/down`; `npm run setup:keycloak`; `npm start`; route HTTP; login OIDC; cérémonie navigateur; sélection/approbation live; capture d’écran. Aucun fichier applicatif, dépendance, configuration, secret ou preuve source n’a été modifié pour ces vérifications. Seul ce nouveau document de guide est le livrable de la mission.

## 13. Questions directeur — réponses courtes

**Est-ce une application utilisable en production ?** Non établi. C’est un laboratoire synthétique; le BFF maintient des sessions en mémoire et dépend d’un IdP de test. Aucun statut de production n’est revendiqué.

**Peut-on montrer le login réel ?** Le checkout contient `/auth/login` et `/auth/callback`; le setup, le banc et les secrets sont absents de la sandbox, et cette mission n’a pas lancé de service. Des rapports d’archive éventuels restent distincts du résultat courant.

**La MFA a-t-elle été validée ?** Certains tests logiques S05 sont passés ici; la suite marque explicitement les preuves navigateur/authentificateur et IdP réel séparément. Aucun de ces parcours live n’a été exécuté dans ce guide.

**La récupération prouve-t-elle une séparation à quatre yeux ?** Non. Les rôles sont sélectionnés par simulation et le code fixe `humanIndependenceProven: false`.

**Le retrait d’un facteur révoque-t-il tout ?** Non démontré. S05 dit explicitement qu’il ne prouve ni la révocation des sessions ni l’effacement des copies synchronisées; S06 lifecycle manque dans ce checkout.

**Pourquoi S06 échoue-t-il ?** Les suites tests-first attendent des modules absents; 31 assertions fonctionnelles manquantes échouent dans le rejeu exécuté ici. Les échecs ne doivent pas être supprimés pour fabriquer un vert.

**Quelles décisions restent ouvertes ?** Toute décision de pilote/production, autorisation live, identité des responsables, critères d’acceptation et dates ne peut être inventée par ce guide. Les documents de roadmap doivent être lus avec leurs statuts proposés/approuvés/inconnus explicites.

## 14. Formule de clôture

> « Aujourd’hui, nous avons présenté le code, les tests du checkout et les pièces historiques à leur niveau de preuve exact. Le laboratoire contient des parcours OIDC et WebAuthn, mais les rôles de récupération sont simulés. Cette séance n’a ni démarré les services ni validé un parcours live; S06 reste incomplet dans le checkout testé. Aucune conclusion de production, de pilote, de séparation humaine ou de révocation globale n’en découle. Toute démonstration live devra faire l’objet d’une autorisation et d’un précontrôle distincts. »

## Références internes

- [`app/README.md`](../../../app/README.md) — commandes et limitations BFF.
- [`app/server.mjs`](../../../app/server.mjs) — routes BFF et import du routeur labo.
- [`app/lab/s05-lab.mjs`](../../../app/lab/s05-lab.mjs) — pages, actions, formulaire/récupération simulée et JavaScript navigateur.
- [`app/fixtures/lab-config.json`](../../../app/fixtures/lab-config.json), [`users.json`](../../../app/fixtures/users.json), [`s05-accounts.json`](../../../app/fixtures/s05-accounts.json), [`s05-policy.json`](../../../app/fixtures/s05-policy.json) — configuration et identités fictives.
- [`bench/README.md`](../../../bench/README.md), [`compose.yaml`](../../../bench/compose.yaml), [`.env.example`](../../../bench/.env.example) — installation/démarrage documentés, ports et précautions volume.
- [`scripts/verifier-environnement.ps1`](../../../scripts/verifier-environnement.ps1) — précontrôle annoncé lecture seule avec rapport local.
- [`09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md`](09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md) — parcours statique antérieur; aucune permission live.
- [`08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md`](08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md) — état et propositions, à distinguer des décisions approuvées.

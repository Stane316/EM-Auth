# Guide opératoire — Débloquer S06.4 sans élargir le mandat

**But :** préparer et conduire les essais synthétiques 06.4 sur le seul laboratoire fictif autorisé, puis transmettre des preuves expurgées à 06.5.

**Statut du présent guide :** procédure à suivre ; **aucune commande ci-dessous n'a été exécutée en rédigeant ce document**. La procédure ne vaut pas résultat d'essai.

> **Feu vert confirmé dans cette conversation :** compte fictif dédié `revoke-target.lab`, suspension réversible, retrait de rôle, sessions BFF, access/refresh tokens et API réelle de laboratoire **sur localhost seulement**. Arrêt non destructif. **Aucune panne provoquée** (pas d'arrêt de service en cours d'essai, coupure réseau, erreur injectée ou retard artificiel). Aucun compte S05 ni admin préexistant ne doit être modifié. Aucune donnée, cible, identité ou service réel/tiers/production.

---

## 0. Décision de reprise — les blocages actuels

À la dernière inspection en lecture seule du bac d'agent :

- Docker et Podman absents ; ports `127.0.0.1:5433`, `:8080`, `:3000`, `:3001` sans écoute ; `app/node_modules` absent.
- Les modules `app/lib/lifecycle/{order,suspension,withdrawal,revocation,measure}.mjs` attendus par les tests n'existent pas encore.
- La preuve 06.3 du rouge initial est présente, mais porte `2026-11-09`; sa date est postérieure à la date de session faisant autorité (`2026-11-03`). Le bac affiche une troisième date. **Ne pas corriger/réécrire l'ancienne preuve : refaire une capture horodatée et expliquer toute divergence d'horloge.**
- L'agent ne peut pas joindre le `localhost` de votre poste Windows. Pour une preuve d'API réelle, le banc doit être accessible depuis le processus qui exécute l'essai, ou bien l'opérateur doit l'exécuter sur le poste autorisé et transmettre les sorties expurgées.
- Le G2 confirmé couvre le test sur localhost, **pas** un téléchargement implicite depuis npm, Docker Hub ou Quay.io. Utiliser des paquets et images déjà présents en cache ; sinon, demander une extension écrite et limitée avant tout accès externe.
- Le checkout d'agent était à `219b91a`, tandis que la branche Arena distante observée était à `375e32e` ; le présent guide demande aussi un contrôle d'alignement Git avant exécution ou livraison.

**Règle de décision :** tant qu'un prérequis du laboratoire réel n'est pas satisfait, l'intégration correspondante est **BLOCKED** ; un double ou un port absent ne compte ni comme PASS ni comme résultat fonctionnel rouge.

## 1. Portée et invariants qui ne doivent pas varier

| Point | Valeur autorisée / règle |
|---|---|
| Compte cible | `revoke-target.lab`, fictif, dédié, aucun compte S05/admin touché |
| Suspension | `enabled=false`, réversible ; rétablir l'état après les essais |
| Rôles | `reader` et `writer` au départ ; retrait de rôle et restauration contrôlés |
| Cibles indépendantes | C1 session BFF et C3 IdP ; C4 `/api/notes` est une conséquence de C1, pas une cible indépendante |
| Sessions | Deux sessions distinctes du **même** compte cible sont suffisantes ; ne pas créer d'autre compte sans autorisation |
| Jetons | Valeurs gardées en mémoire seulement ; jamais dans terminal, historique, capture, preuve ou chat |
| API | Application réellement lancée, écoute `127.0.0.1:3000` ; données fictives uniquement |
| PostgreSQL | port hôte `127.0.0.1:5433`, volume `emauth_bench_pgdata` conservé |
| Keycloak | port hôte `127.0.0.1:8080`, images versions/digests déjà épinglés dans `bench/compose.yaml` |
| Pannes / injection | **Interdites** dans le mandat actuel ; T06 réel reste non exécuté/BLOCKED |
| Seuil métier | Aucun seuil a priori (Q4) ; conclusion métier **INCONNUE** |
| Arrêt | `docker compose stop` ou `docker compose down` sans `-v`; jamais `down -v`, `volume rm`, reset realm ou suppression de compte |

### Point important sur la fenêtre d'accès

`app/lib/authz.mjs` autorise la ressource avec `session.roles`, un instantané pris au login ; l'API ne vérifie pas le jeton d'accès à chaque requête. Par conséquent, après retrait du rôle `writer`, **C4 peut continuer d'autoriser l'action tant que la session BFF portant l'ancien rôle existe**, même si l'access token arrive ensuite à `exp`. Distinguer dans le rapport :

1. état / révocation du refresh token à l'IdP ;
2. validation temporelle ou expiration d'un access token ;
3. décision d'autorisation de `/api/notes` à partir de la session BFF ;
4. session IdP et session BFF.

Ne pas présenter `exp` comme une borne prouvée du refus C4. T04 est l'écart architectural central à mesurer et publier, pas à corriger en cours de mesure.

---

## 2. Étape A — vérifier et aligner le checkout de travail

À exécuter **dans le dépôt existant**, sans changer de branche. Ne pas employer `reset --hard`, `clean`, rebase ou force-push. Si le statut révèle des changements ou des fichiers non suivis, les préserver ; ne pas lancer de pull qui les écraserait.

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth'
git status --short --branch
git branch --show-current
git rev-parse --short HEAD
git fetch origin arena/b6e9d1a0-em-auth
git rev-parse --short FETCH_HEAD
```

**But :** voir le nom de branche, l'état local, le HEAD et la pointe Arena distante.
**Attendu :** branche `arena/b6e9d1a0-em-auth`; les SHA local et distant sont identiques après synchronisation.

Si la copie est propre et peut être avancée sans écraser de fichier :

```powershell
git pull --ff-only origin arena/b6e9d1a0-em-auth
git status --short --branch
git rev-parse --short HEAD
```

**But :** avance rapide de la même branche seulement. **Arrêt** si Git annonce conflit, fichier non suivi à écraser ou divergence ; transmettre la sortie, sans `reset`, `clean`, rebase, merge vers `develop` ni force-push. Ne jamais inclure `.env`, `lab-secrets.json`, captures contenant des secrets, ni journaux bruts dans un commit.

> Si le dépôt est déjà à jour, `git pull --ff-only` indique qu'il n'y a rien à faire. Ne pas créer une branche de remplacement.

---

## 3. Étape B — inventorier le poste sans démarrer le banc

Ouvrir **PowerShell** (pas besoin d'une fenêtre administrateur) et relever les versions et l'horloge. Ne pas corriger l'heure manuellement.

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth'
[DateTime]::UtcNow.ToString('o')
node --version
npm --version
docker version
docker compose version
w32tm /query /status
```

**But :** dater et décrire l'environnement réel de l'opérateur. **Attendu :** Node, npm, Docker Engine, Compose et état de synchronisation de l'horloge consignés. Une erreur sur une commande signifie prérequis manquant, pas un test S06 rouge.

La documentation du banc vise Node 24 ; le relevé antérieur du poste mentionne Node `v24.14.0`, tandis que `bench/README.md` mentionne `v24.22.2`. **Relever la version effectivement installée, ne pas en inventer une et ne pas effectuer une mise à niveau réseau sans autorisation.**

Vérifier les ports d'écoute sans envoyer de requête applicative :

```powershell
Get-NetTCPConnection -State Listen -LocalPort 5433,8080,3000 -ErrorAction SilentlyContinue |
  Select-Object LocalAddress,LocalPort,State,OwningProcess
```

**Avant démarrage**, zéro ligne est normal. Après démarrage, les ports du banc doivent être liés à `127.0.0.1` ; si une adresse publique/LAN apparaît, **arrêt immédiat** et BLOCKED.

### Conditions de réseau avant d'aller plus loin

- L'accès de l'essai reste `127.0.0.1`/`localhost` ; pas de proxy, port forwarding, tunnel, interface LAN ou hôte public.
- `docker compose up` ne doit pas télécharger d'image implicitement. Les images épinglées doivent être déjà en cache local. Le registre npm ne doit pas être contacté sans extension G2 distincte.
- Ne pas publier de capture d'écran Keycloak admin, de terminal contenant des identifiants, de fichier `.env` ou de `lab-secrets.json`.

---

## 4. Étape C — préparer les identifiants Docker sans les afficher

Depuis la racine du dépôt, vérifier d'abord l'existence du volume sans en afficher le contenu. Le volume existant peut contenir l'admin et le realm antérieurs ; **ne jamais le recréer/supprimer pour contourner une perte de mot de passe**.

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth'
docker info *> $null
if ($LASTEXITCODE -ne 0) { throw 'Docker/daemon indisponible : BLOCKED, ne pas créer de configuration bootstrap.' }
docker volume inspect emauth_bench_pgdata *> $null
$volumeExists = ($LASTEXITCODE -eq 0)
if ($volumeExists -and -not (Test-Path '.\bench\.env')) {
  throw 'Volume persistant présent mais bench/.env absent : retrouver les identifiants locaux autorisés. Ne pas générer de nouveaux identifiants bootstrap.'
}
```

Créer `bench/.env` uniquement si le volume est **absent** et le fichier n'existe pas. Le fichier est ignoré par Git. **Ne pas écraser un `.env` existant** : utiliser les valeurs déjà autorisées ou demander à son propriétaire.

```powershell
if (Test-Path '.\bench\.env') {
  throw 'bench/.env existe déjà : ne pas l’écraser. Vérifier localement sa présence sans afficher son contenu.'
}
function New-LabPassword {
  $bytes = New-Object byte[] 32
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
  [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+','-').Replace('/','_')
}
$pgPassword = New-LabPassword
$adminPassword = New-LabPassword
$envText = "POSTGRES_USER=keycloak`nPOSTGRES_PASSWORD=$pgPassword`nKC_ADMIN_USER=s06-admin`nKC_ADMIN_PASSWORD=$adminPassword`n"
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $PWD 'bench\.env'), $envText, $utf8NoBom)
$pgPassword = $null
$adminPassword = $null
$envText = $null
```

**But :** créer des identifiants fictifs locaux pour PostgreSQL et l'administrateur du Keycloak de test, sans les imprimer. **Attendu :** `bench/.env` existe et reste ignoré. Vérification non sensible :

```powershell
git check-ignore -v bench/.env
```

Ne pas employer ces identifiants ailleurs ; ne pas les coller dans un journal ou dans le chat.

---

## 5. Étape D — confirmer les images locales et démarrer le banc sans pull

Les références exactes sont dans `bench/compose.yaml` : PostgreSQL `18.6` et Keycloak `26.8.1`, épinglés par digest. D'abord vérifier localement les images :

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth\bench'
docker image ls --digests
```

**But :** confirmer que les deux images avec les digests indiqués dans `compose.yaml` sont déjà présentes. Si elles manquent, **ne pas** les télécharger sous le G2 localhost-only ; demander une extension G2 limitée aux registres nécessaires ou une préinstallation autorisée.

Quand les images sont présentes et `bench/.env` préparé :

```powershell
docker compose config --quiet
docker compose up -d --pull never
docker compose ps
docker compose exec -T postgres pg_isready -U keycloak -d keycloak
Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:8080/realms/master' | Select-Object -ExpandProperty StatusCode
```

**Buts / attendus :**

1. `config --quiet` valide le YAML et ses variables sans imprimer les valeurs ; code retour 0.
2. `up -d --pull never` démarre seulement les images locales. Si image manquante, le démarrage échoue sans pull : arrêter là.
3. `compose ps` montre Postgres sain et Keycloak en cours d'exécution, avec publications `127.0.0.1:5433` et `127.0.0.1:8080`.
4. `pg_isready` confirme PostgreSQL prêt.
5. Keycloak renvoie HTTP 200 ; ne pas copier le corps d'une réponse d'authentification dans les preuves.

Ne pas utiliser `docker compose down -v`, `docker volume rm`, `docker system prune`, ni supprimer `emauth_bench_pgdata`. Le volume doit être conservé.

---

## 6. Étape E — configurer Keycloak **sans toucher aux utilisateurs S04/S05**

### Avertissement obligatoire

**Ne lancez pas `npm run setup:keycloak` pour ce sous-sprint.** `app/scripts/setup-keycloak-client.mjs` crée ou modifie le realm/client et parcourt `app/fixtures/users.json` (`alice`, `bob`), ce qui dépasse la portée strictement dédiée à `revoke-target.lab`. Ne pas réinitialiser un realm existant ni supprimer des utilisateurs pour repartir de zéro.

Dans la console admin locale `http://127.0.0.1:8080`, avec l'admin fictif défini dans `bench/.env` : si le realm existe déjà, inspecter son état sans modifier aucun autre compte ; si un utilisateur réel ou non identifié apparaît, arrêter. Sinon créer uniquement la configuration ci-dessous.

### 1. Realm

- Realm name : `emauth-lab` ; Enabled : **ON**.
- Ne pas importer un realm d'un autre environnement ni activer de fédération/connexion externe.

### 2. Realm roles

Créer exactement les rôles de laboratoire requis : `reader` et `writer`. Ne pas modifier les rôles des utilisateurs préexistants.

### 3. Client OIDC BFF

Dans **Clients → Create client** :

| Champ | Valeur |
|---|---|
| Client type / protocol | OpenID Connect |
| Client ID | `emauth-bff-lab` |
| Client authentication | **ON** (client confidentiel) |
| Standard flow | **ON** |
| Direct access grants | **OFF** |
| Implicit flow | **OFF** |
| Service accounts | **OFF** |
| Valid redirect URI | `http://localhost:3000/auth/callback` exactement |
| Web origin | `http://localhost:3000` exactement |
| PKCE challenge method | `S256` |

Ne pas ajouter de wildcard, d'adresse LAN, d'URL publique ou de redirect supplémentaire. Garder la configuration applicative existante `app/fixtures/lab-config.json` inchangée : issuer `http://localhost:8080/realms/emauth-lab`, client `emauth-bff-lab`, port `3000`.

### 4. Mapper des rôles

Ajouter un mapper OIDC de type **User Realm Role** au client :

- nom : `emauth-realm-roles` ; claim : `realm_access.roles` ; multi-valued : ON ;
- inclure dans ID token : ON ; access token : ON ; UserInfo : ON ;
- ne pas ajouter de claims de secret ni d'attributs personnels.

### 5. Seul utilisateur créé ou modifié

Créer (ou, s'il existe déjà, vérifier sans réinitialiser son mot de passe) **uniquement** :

- username : `revoke-target.lab` ; email synthétique : `revoke-target@example.invalid` ; Enabled : ON ;
- mot de passe de laboratoire unique, non temporaire, stocké localement ; aucune authentification réelle, récupération, MFA ou fédération ;
- realm roles initiaux : `reader` et `writer`.

Ne pas créer `alice`, `bob`, d'autre compte cible ou d'utilisateur admin supplémentaire. Ne pas toucher aux cinq comptes S05 ni au compte admin. Si la configuration existante ne correspond pas, arrêter et documenter l'écart au lieu de la corriger silencieusement.

### 6. Secret client et mot de passe cible

Dans **Clients → emauth-bff-lab → Credentials**, récupérer le secret client dans la console. Le mot de passe de l'unique compte cible est celui établi lors de sa création. Stocker les deux, sans écho terminal, dans `app/lab-secrets.json` :

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth'
$secretPath = Join-Path $PWD 'app\lab-secrets.json'
if (Test-Path $secretPath) { throw 'lab-secrets.json existe : ne pas l’écraser.' }
$clientSecure = Read-Host 'Coller le client secret (entrée masquée)' -AsSecureString
$targetSecure = Read-Host 'Saisir le mot de passe de revoke-target.lab (entrée masquée)' -AsSecureString
$clientPtr = [IntPtr]::Zero
$targetPtr = [IntPtr]::Zero
try {
  $clientPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($clientSecure)
  $targetPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($targetSecure)
  $clientPlain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($clientPtr)
  $targetPlain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($targetPtr)
  $payload = [ordered]@{
    synthetic = $true
    note = 'Secrets fictifs S06 ; local uniquement ; ne jamais committer'
    clientSecret = $clientPlain
    revokeTargetPassword = $targetPlain
  }
  $json = $payload | ConvertTo-Json -Depth 4
  $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
  [System.IO.File]::WriteAllText($secretPath, $json + "`n", $utf8NoBom)
} finally {
  if ($clientPtr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($clientPtr) }
  if ($targetPtr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($targetPtr) }
  $clientPlain = $null; $targetPlain = $null; $json = $null; $payload = $null
  $clientSecure = $null; $targetSecure = $null
}
Write-Host 'lab-secrets.json créé sans afficher les valeurs.'
```

Le fichier est couvert par `app/.gitignore`. Vérifier uniquement l'exclusion Git :

```powershell
git check-ignore -v app/lab-secrets.json
```

Si `git check-ignore` ne confirme pas l'exclusion, **ne pas créer le fichier** avant d'avoir corrigé localement l'ignorance et vérifié `git status`. Ne jamais mettre les secrets dans une commande littérale, l'historique, un script versionné ou un screenshot.

---

## 7. Étape F — rendre les dépendances disponibles sans réseau implicite

Le serveur BFF importe `express`, `openid-client` et les bibliothèques déclarées dans `app/package-lock.json`. Les tests S06 de logique utilisent surtout `node:test`, mais l'API réelle exige les dépendances de l'application.

Option autorisée avec cache déjà présent :

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth\app'
npm ci --offline
```

**Attendu :** installation depuis le cache local, sans connexion au registre. Si npm répond qu'un paquet manque du cache : arrêter ; ne pas relancer en ligne. Il faut alors soit prépositionner un cache validé, soit obtenir une extension explicite de G2 pour accéder à `https://registry.npmjs.org/` sur cette machine et pendant cette opération seulement. Ne jamais envoyer `node_modules` ou un cache contenant des secrets dans Git.

---

## 8. Étape G — rétablir une preuve test-first valide, avant comportement

Ne pas éditer les tests ni ajouter de comportement lifecycle avant la capture initiale. Depuis `app/`, enregistrer heure UTC, Node, Git HEAD, suite intégrale, code de sortie et scan de crash dans un **nouveau** fichier `.txt` :

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth\app'
$stamp = [DateTime]::UtcNow.ToString('yyyyMMddTHHmmssZ')
$log = Join-Path '..\Blueprint\Sprints\Sprint-06\Livrables-S06-4-5' "S06-3-ROUGE-REVALIDATION-$stamp.txt"
$meta = @(
  "UTC=$([DateTime]::UtcNow.ToString('o'))"
  "NODE=$(node --version)"
  "HEAD=$(git -C .. rev-parse --short HEAD)"
  'COMMANDE=npm run test:s06'
  'NIVEAU=DOUBLES ; aucun composant réel revendiqué'
)
$meta | Out-File -FilePath $log -Encoding utf8
$out = & npm run test:s06 2>&1
$code = $LASTEXITCODE
$out | Out-File -FilePath $log -Append -Encoding utf8
"EXIT_CODE=$code" | Out-File -FilePath $log -Append -Encoding utf8
```

**Interprétation :** le rouge fonctionnel du nominal absent est attendu avant implémentation ; le code de sortie non nul n'est pas à lui seul une panne. Les compteurs doivent être relevés de la sortie réelle, pas recopiés d'une ancienne capture. `MODULE_NOT_FOUND`, syntax error, service indisponible ou infrastructure défaillante = **BLOCKED**, pas rouge fonctionnel. Ne jamais réduire/supprimer une assertion pour obtenir PASS.

Avant d'accepter la capture, vérifier que :

- son horodatage correspond à la date UTC effectivement observée et toute divergence entre bac et poste est explicitement consignée ; aucune date n'est éditée à la main ;
- le rouge est attribué aux comportements manquants, pas à un chargeur ou une dépendance ;
- cookies, codes, tokens, mots de passe, client secret et variables d'environnement n'apparaissent pas dans le fichier.

Ne pas lancer de test réel à cette étape : aucun comportement n'est encore implémenté et le rouge initial doit rester intact.

### Non-régression de base

Une fois les dépendances nécessaires en cache et l'environnement prêt, enregistrer séparément les sorties des suites antérieures avant l'implémentation :

```powershell
npm test
npm run test:s05
Set-Location '..\bench'
node --test
Set-Location '..\app'
```

Capturer chacune dans un `.txt` horodaté comme ci-dessus. Les résultats de référence archivés ne remplacent pas cette observation ; un écart doit être investigué avant de poursuivre.

---

## 9. Étape H — ajouter la preuve API réelle, puis implémenter après rouge valide

C'est le travail de code 06.4, pas une action de préparation du poste. Le S06-3 existant couvre surtout des **doubles** ; son fichier S04 `tests/06-real-integration.test.mjs` authentifie `alice` et ne prouve pas la portée S06. **Ne pas le présenter comme preuve S06.**

Avant tout comportement lifecycle, écrire `app/tests-s06/09-integration-reelle.test.mjs` (ou un nom équivalent sous le même répertoire) qui teste **le vrai Keycloak + le vrai BFF/API** avec l'unique `revoke-target.lab` :

1. préconditions explicites : dépendances présentes, Keycloak prêt, realm/client/compte dédiés validés ; si un service est absent, `SKIP/BLOCKED`, jamais une assertion rouge ;
2. démarrer `createApp()` dans le processus de test, lié à `127.0.0.1:3000`, et faire un login Code+PKCE réel contre Keycloak ; le mot de passe provient du fichier ignoré, uniquement en mémoire ;
3. vérifier sur l'API réellement servie le GET `/api/notes` et le POST `/api/notes` avec CSRF en mémoire ; conserver uniquement le statut/verdict ;
4. créer deux sessions indépendantes du même compte cible et vérifier chacune séparément ; aucun cookie ni CSRF n'est imprimé ;
5. instrumenter le contrôle autorisé (rôle/suspension/refresh) dans le test-processus ou un adaptateur loopback dédié ; **ne pas ajouter un endpoint administratif public** ; faire le t0–t4 avec horodatages serveur et résultats redacted ;
6. faire le premier run avant lifecycle avec les services valides : il doit produire un **rouge fonctionnel** du comportement manquant, pas une panne ; archiver cette sortie `.txt` distinctement du rouge à doubles ;
7. conserver exactement les assertions pour le retest après implémentation.

Le contrôle des cookies doit rester en mémoire dans le jar de test. L'adaptateur de contrôle doit être non exporté au navigateur, limité au processus/loopback et au sujet `revoke-target.lab`. Les secrets d'admin, cookie, CSRF, access token, refresh token et codes ne sortent jamais du processus.

Conserver les fichiers `app/tests-s06/` existants inchangés, sauf correction légitime motivée et retestée. Les modules attendus sont :

- `app/lib/lifecycle/order.mjs` — ordre fictif autorisé, cible explicite, trace horodatée ; refus d'ordre non habilité ;
- `suspension.mjs` — transition réversible de l'unique compte cible ; ne supprime ni compte ni donnée ;
- `withdrawal.mjs` — retrait de rôle à la source ; session déjà ouverte observée séparément ;
- `revocation.mjs` — session BFF, refresh token, replay et état par cible ; aucune valeur sensible retournée ou journalisée ;
- `measure.mjs` — t0–t4, fenêtre d'échantillonnage et incertitude, `INCONNU` distinct de `BLOCKED` et du refus fonctionnel.

Garde-fous d'implémentation :

1. Ne pas créer d'endpoint `/admin` public ou sans authentification. Les opérations de contrôle doivent être confinées au harnais de test local / adaptateur autorisé, et liées à l'identifiant `revoke-target.lab`.
2. Garder les tokens dans le processus ; découvrir `revocation_endpoint` depuis les métadonnées OIDC de l'issuer et révoquer le refresh token via le client confidentiel. Ne jamais imprimer le corps, les en-têtes `Authorization`, les cookies ou le token. Aucune commande `curl` avec un token dans la ligne de commande.
3. Ne pas appeler l'endpoint Keycloak de logout global de l'utilisateur : Q3 porte sur refresh token + session BFF, et l'état IdP doit être mesuré séparément.
4. Ne pas supposer que la révocation du refresh token invalide l'access token ou la session BFF. Vérifier séparément chaque cible et rapporter l'écart T04 tel quel.
5. Ne pas ajouter de seconde réplique/cache ni provoquer de panne pour fabriquer une preuve : répliques absentes = INCONNU ; essais de panne non autorisés.
6. Ne pas changer les assertions T04 pour convertir l'accès résiduel en PASS ; publier le comportement réellement observé.

Après chaque module, exécuter les mêmes tests de logique et conserver la même classification. Si un rouge fonctionnel persiste, le documenter ; si le banc est indisponible, arrêter l'intégration correspondante en BLOCKED.

---

## 10. Étape I — démarrer le BFF/API réel et vérifier le parcours nominal

Avant le login, confirmer que l'issuer et redirect URI de `app/fixtures/lab-config.json` correspondent exactement au client Keycloak. Vérifier que le fichier secret est ignoré par Git, sans afficher son contenu.

Terminal A :

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth\app'
$env:EMAUTH_HOST = '127.0.0.1'
$env:EMAUTH_PROFILE = 'labo-localhost'
npm start
```

**Attendu :** message de démarrage indiquant uniquement l'hôte/port `127.0.0.1:3000` et l'issuer labo ; aucun secret/token dans la sortie. Si le BFF écoute sur une adresse autre que loopback, arrêter.

Terminal B, contrôles non authentifiés (aucun cookie envoyé) :

```powershell
curl.exe -sS -o NUL -w "HTTP=%{http_code}`n" 'http://127.0.0.1:3000/api/notes'
curl.exe -sS -o NUL -w "HTTP=%{http_code}`n" 'http://127.0.0.1:3000/api/csrf'
```

**Attendu :** refus (401/403 selon la route) ; aucun corps ou secret conservé. Puis ouvrir `http://localhost:3000` dans le navigateur local et se connecter avec le seul `revoke-target.lab`. Deux sessions doivent être ouvertes dans deux contextes isolés ; ne pas copier leurs cookies.

`GET /api/notes` est la lecture réelle. Pour `POST /api/notes`, utiliser le CSRF de la session dans le harnais en mémoire ; ne pas afficher ni exporter la valeur CSRF. Le harnais doit conserver seulement l'assertion (statut/verdict horodaté), pas les valeurs de cookies ou jetons.

---

## 11. Étape J — séquence d'essais, reset réversible et t0–t4

Créer une ligne de journal par cible/scénario, avec ID du scénario, cible, UTC, opération autorisée, résultat HTTP/verdict, nœud réellement testé, cadence et marge. **Jamais** les secrets d'authentification.

| Ordre | Action autorisée | Observations minimales |
|---|---|---|
| 1 | État initial du seul `revoke-target.lab` | `enabled=true`, rôles `reader`+`writer`, état initial Keycloak, 2 sessions distinctes, GET et POST autorisés |
| 2 | Retirer `writer` côté Keycloak (T04 central) | source/t1 ; C3 ; requête POST sur les sessions déjà ouvertes ; nouvelle session séparément ; C4 comme conséquence de C1. L'accès ancien qui persiste est l'écart attendu |
| 3 | Restaurer `writer` et revalider état initial | opération autorisée ; vérifier avant le scénario suivant ; conserver les deux comptes S05/admin intacts |
| 4 | Désactiver `revoke-target.lab` avec `enabled=false` | t0 ordre, t1 source, t2 état IdP ; nouvelle connexion ; chacune des sessions BFF existantes séparément |
| 5 | Révoquer le refresh token puis supprimer la session BFF dans le harnais autorisé | résultat de révocation, renouvellement refusé, session BFF testée, IdP observé séparément ; jamais conclure à une révocation globale |
| 6 | Mesurer le dernier succès et premier refus stable pour chaque cible observable | cadence prévue 5 s ; consigner UTC, bornes d'échantillonnage et dérive/qualité d'horloge ; aucune extrapolation |
| 7 | Réactiver le même compte (`enabled=true`) et restaurer ses rôles initiaux | contrôle réversible, pas de suppression ; confirmer l'état final sans masquer les résultats déjà archivés |
| 8 | Rejouer les mêmes assertions et la non-régression API réelle | mêmes assertions avant/après, cas autorisé et refus sûr, aucune assertion affaiblie |

### Repères temporels

- `t0` : émission horodatée de l'ordre autorisé ;
- `t1` : traitement source (rôle ou compte) ;
- `t2` : effet IdP réellement confirmé ;
- `t3` : dernière acceptation **et** premier refus stable, consignés séparément par cible ; un refus n'est stable que si aucun succès ne le suit dans la fenêtre observée ;
- `t4` : vérification finale de l'état et de la conservation.

Le protocole candidat prévoit un polling de **5 s**, jusqu'à `exp + 60 s`, plafonné à **15 min**. Ce sont des paramètres d'observation, **pas des seuils d'acceptation**. Vérifier leur présence dans `app/fixtures/s06-contract.json`; ne pas les transformer en SLO. Rapporter la borne entre le dernier succès échantillonné et le premier refus stable, l'incertitude de l'horloge et la cadence réelle. Une seule horloge locale ne permet pas de conclure à la synchronisation d'horloges distribuées.

- Cible observée : résultat mesuré pour cette cible et cette fenêtre uniquement.
- Cible non observée : **INCONNU**, jamais PASS.
- Panne ou prérequis technique absent : **BLOCKED**, pas FAIL fonctionnel.
- Refus sûr observé : résultat fonctionnel ; ne pas le confondre avec la panne.
- Seuil métier absent : acceptation métier **INCONNUE**, même si le laboratoire passe.

### Opérations expressément exclues

Aucun arrêt de Keycloak/Postgres/API en cours de scénario, aucune coupure réseau, panne simulée, injection d'événement retardé, charge, test concurrent intensif ou suppression. T06 réel et tout test de panne demeurent non exécutés faute d'autorisation spécifique.

---

## 12. Étape K — sorties `.txt`, expurgation et arrêt conservateur

Pour chaque commande de test, enregistrer la sortie dans `Blueprint/Sprints/Sprint-06/Livrables-S06-4-5/` avec UTC, Node, HEAD, commande, niveau de preuve, code de sortie et compteurs. Exemple de capture PowerShell (ne pas utiliser `*>`, qui crée un fichier UTF-16 dans Windows PowerShell) :

```powershell
$stamp = [DateTime]::UtcNow.ToString('yyyyMMddTHHmmssZ')
$log = "..\Blueprint\Sprints\Sprint-06\Livrables-S06-4-5\S06-4-TESTS-$stamp.txt"
$out = & npm run test:s06 2>&1
$code = $LASTEXITCODE
$out | Out-File -FilePath $log -Encoding utf8
"EXIT_CODE=$code" | Out-File -FilePath $log -Append -Encoding utf8
```

Avant tout partage ou commit, rechercher et expurger : `Cookie`, `Set-Cookie`, `Authorization`, `Bearer`, `access_token`, `refresh_token`, `id_token`, `code=`, mots de passe, client secrets, URL contenant credentials, corps des réponses sensibles. Les preuves gardent seulement les statuts, verdicts, horodatages, identifiants de scénario et mesures nécessaires. Ne pas stocker des tokens à usage réel dans des captures, même fictifs.

Fin de campagne : restaurer le rôle `writer` et `enabled=true` pour l'unique compte si ces états ont été changés ; consigner l'état final ; arrêter les conteneurs sans supprimer le volume :

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth\bench'
docker compose stop
docker compose ps
```

`stop` conserve conteneurs, réseau et volume. Si le mandat demande de retirer les conteneurs, `docker compose down` est acceptable **sans `-v`**. Dans tous les cas, ne pas supprimer le volume `emauth_bench_pgdata` ni le realm/compte du laboratoire.

---

## 13. Étape L — critères de sortie 06.4 et transmission 06.5

06.4 n'est prêt à conclure que si :

- la preuve test-first fraîche est horodatée cohérente et sans crash de harness ;
- le banc, Keycloak, BFF/API, compte cible et réseau loopback sont réellement disponibles ;
- les mêmes assertions exécutées avant implémentation ont été rejouées après, sans affaiblissement ;
- résultat et fenêtre sont séparés pour C1/C3, C4 est marquée conséquence, chaque session est rapportée séparément ;
- les tokens restent secrets ; les preuves ont été expurgées ; état initial/restauré et volume conservé sont documentés ;
- aucune panne ou cible hors G2 n'a été testée.

Livrer à 06.5 : fiche d'environnement/version, journal `.txt`, matrice par cible t0–t4, écarts T01–T10, liste des SKIP/BLOCKED/INCONNU, état final du compte/volume, résultats S04/S05/banc rejoués et contrôle d'expurgation. Si une cible manque, **ne pas déclarer PASS global**. Aucun seuil client ou approbation métier n'est inventé. S07 reste préparation future uniquement ; ne pas créer son dossier ni le lancer.

---

## 14. Publication Git — commit et push couplés sur la branche Arena

Après validation documentaire et scan des fichiers, rester sur `arena/b6e9d1a0-em-auth`; ne pas pousser sur `develop` ou `main`, ne pas merger une PR et ne pas force-push. Le commit n'est réussi que si le push correspondant réussit ; vérifier ensuite HEAD local et distant identiques et arbre propre.

```powershell
Set-Location 'C:\Users\HP\Downloads\EM Auth'
git status --short --branch
git check-ignore -v bench/.env app/lab-secrets.json
git add Blueprint/Sprints/Sprint-06/Livrables-S06-4-5/GUIDE-DEBLOCAGE-S06-4.md Blueprint/Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt Blueprint/Sprints/Sprint-06/Livrables-S06-4-5/S06-5-BILAN-RELAIS-PROVISOIRE.md
git diff --cached --check
git commit -m "docs(S06.4): guide de deblocage et precheck du laboratoire"
git push origin arena/b6e9d1a0-em-auth
git fetch origin arena/b6e9d1a0-em-auth
git rev-parse HEAD
git rev-parse FETCH_HEAD
git status --short --branch
```

**But / attendu :** committer uniquement le guide et les deux rapports provisoires, pousser immédiatement le même commit sur la branche Arena, puis constater `HEAD == FETCH_HEAD` et arbre propre pour les fichiers suivis. Si un secret apparaît dans `git status` ou l'index, arrêter avant commit. Si push refusé ou divergence, ne pas rebaser/reset/forcer ; conserver la sortie et demander resynchronisation sûre.

---

## 15. Résumé des actions immédiates de l'opérateur

1. Sur le poste autorisé : fournir l'horodatage UTC et la sortie des versions/runtime, sans secrets.
2. Confirmer que les images Docker épinglées sont déjà présentes ; sinon demander l'autorisation réseau requise avant pull.
3. Préparer `bench/.env` sans l'afficher, démarrer le compose en `--pull never`, vérifier les ports loopback et la santé du banc.
4. Configurer uniquement le realm/client/roles nécessaires et le compte `revoke-target.lab`; **ne pas** lancer le setup qui parcourt alice/bob.
5. Rendre les dépendances disponibles hors réseau ou demander l'autorisation npm limitée.
6. Refaire la preuve test-first `.txt` avec horodatage cohérent ; partager la sortie expurgée. Le périmètre G2 déjà confirmé vaut pour les opérations nommées ; toute extension (registre npm, téléchargement d'images, panne ou autre cible) exige un mandat séparé.
7. Après validation des prérequis, implémenter et exécuter les essais autorisés ; mesurer par cible, restaurer le compte, conserver le volume, puis transmettre à 06.5.

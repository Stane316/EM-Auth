# Guide pas à pas — Séparation humaine et double contrôle (labo S05)

**Version :** 3.0 (écrans désormais implémentés en 05.4) · **Date :** 7 novembre 2026 · **Auteur :** agent Arena · **Destinataire :** ANIAMBOSSOU Stane
**Origine :** Q3 + R1–R5 validés. **Références :** [politique 05.2](S05-2-POLITIQUE-ET-PARCOURS.md) · [tests 05.3](S05-3-CATALOGUE-TESTS.md) · [fiche de vérification fictive](S05-FICHE-VERIFICATION-FICTIVE.txt)

> **Pourquoi cette version 2.0.** Vous m'avez dit : « je sais quel résultat est attendu, mais pas quoi faire pour le voir ». Ce guide est donc construit en **étapes atomiques** : *je tape cette commande → je lis cette sortie → j'ouvre cette URL → je vois cet écran → je clique ce bouton → je lis ce message précis → j'en conclus ceci*. Chaque message attendu est **écrit à l'avance** dans un catalogue (`app/fixtures/s05-messages.json`) et **les tests 05.3 vérifient ces chaînes exactes** : ce ne sont pas des résultats inventés, ce sont des **spécifications que le code devra respecter**.

---

## 0. À lire d'abord : ce qui existe et ce qui n'existe pas encore

| Élément | État aujourd'hui (05.3) | Conséquence pour vous |
|---|---|---|
| Banc Keycloak + PostgreSQL | **Existe** (prouvé T-10 vert) | Vous pouvez le démarrer |
| BFF S04 (`app/server.mjs`) | **Existe** | Vous pouvez le lancer |
| Suite de tests S04 (22 tests) | **Existe** | Vous pouvez la jouer → vert |
| **Tests S05 (51 tests)** | **Existent, écrits ce tour** | Vous pouvez les jouer → **rouge attendu** |
| **Écrans du labo `/lab/...`** | **IMPLÉMENTÉS en 05.4** | Phase B = **exécutable sur votre poste** |
| Comptes fictifs | **Sélecteur de rôle** (pas de compte Keycloak) | Aucune création de compte nécessaire ; **ce n'est pas une authentification réelle** |
| Authentificateur virtuel | À activer dans votre navigateur | Voir **B0bis** (aucun achat) |

**Les écrans `/lab` existent depuis 05.4.** L'étape A6 vous fait vérifier qu'ils répondent bien `200`.

---

# PHASE A — Ce que vous exécutez AUJOURD'HUI (05.3)

## A1. Récupérer mon travail

```powershell
cd "C:\Users\HP\Downloads\EM Auth"
git status
git fetch origin
git checkout develop
git merge --no-ff --autostash origin/arena/b6e9d1a0-em-auth -m "merge(S05.3): tests-first MFA/recuperation + guide detaille (arena -> develop)"
git push origin develop
```

| Commande | But | Ce que vous devez lire |
|---|---|---|
| `git status` | Vérifier qu'aucun travail local ne sera surpris | `nothing to commit, working tree clean` (sinon envoyez-moi la sortie) |
| `git fetch origin` | Récupérer sans fusionner | des lignes `… -> origin/arena/b6e9d1a0-em-auth` |
| `git checkout develop` | Aller sur votre base de vérité | `Switched to branch 'develop'` |
| `git merge …` | Intégrer avec commit nommé | `Merge made by the 'ort' strategy` + liste de fichiers |
| `git push origin develop` | Publier | `… develop -> develop` |

**Si conflit :** `git merge --abort` puis envoyez-moi la sortie. **Si push refusé :** `git pull --no-rebase origin develop` puis repoussez. **Jamais de force-push.**

## A2. Vérifier l'environnement

```powershell
cd "C:\Users\HP\Downloads\EM Auth\app"
node --version
npm ci
```

- `node --version` → attendu **v24.x** (votre poste). Toute version ≥ 22 convient pour ces tests.
- `npm ci` → attendu `added 68 packages` (ou `up to date`). **Si erreur réseau → BLOCKED**, pas un rouge de test.

## A3. Rejouer la suite S04 — elle doit rester VERTE

```powershell
npm test
```

**Ce que vous devez lire à la fin :**

```
# tests 22
# pass 22
# fail 0
# skipped 0
```

> **Nuance importante :** si votre banc Keycloak est **arrêté**, les 2 tests d'intégration réelle se marquent BLOCKED et vous lirez `# pass 20` et `# skipped 2`. **C'est acceptable** : ce n'est pas une régression. Pour obtenir 22/22, démarrez le banc (`docker compose -f ../bench/compose.yaml up -d`) et attendez qu'il soit sain.

**Verdict :** `# fail 0` = vos refus sûrs S04 ne sont pas affaiblis. **Si `# fail` > 0 → arrêtez et envoyez-moi la sortie** (régression).

## A4. Jouer la suite S05 — le ROUGE est le résultat ATTENDU

```powershell
npm run test:s05
```

**Ce que vous devez lire à la fin :**

```
# tests 51
# pass 15
# fail 30
# skipped 6
```

**⚠️ Point qui peut surprendre :** comme 30 tests échouent, `npm` affiche une bannière d'erreur du type :

```
npm ERR! Lifecycle script `test:s05` failed with error:
npm ERR! code 1
```

**C'est normal et attendu.** Ce n'est pas une panne : c'est le rouge fonctionnel du tests-first. Le code correspondant n'a pas encore été écrit (il le sera en 05.4).

**Comment vérifier que le rouge est le BON rouge ?** Chaque échec doit afficher exactement ce motif :

```
AssertionError [ERR_ASSERTION]: comportement S05 manquant : app/lib/mfa/enrolment.mjs (a implementer en 05.4 ; rouge fonctionnel attendu en 05.3)
```

| Ce que vous voyez | Interprétation | Action |
|---|---|---|
| `comportement S05 manquant : …` | **Rouge fonctionnel attendu** | Continuez, c'est le résultat cherché |
| `Cannot find module` / `MODULE_NOT_FOUND` | **Panne de harness = BLOCKED** | Arrêtez, envoyez-moi la sortie |
| `ECONNREFUSED`, erreur Docker, navigateur absent | **Panne d'infrastructure = BLOCKED** | Arrêtez, envoyez-moi la sortie |
| Un échec avec un autre motif d'assertion | **Anomalie à investiguer** | Arrêtez, envoyez-moi la sortie |

**Les 15 PASS** = 2 préconditions + 10 assertions de contrat (vos décisions D1–D4/R1) + 3 refus sûrs hérités de S04. **Ce ne sont pas des preuves de sécurité MFA** : ce sont des vérifications de cohérence du contrat.
**Les 6 SKIP** = niveaux de preuve non exécutés (vrai navigateur, authentificateur physique, deux humains, IdP réel, révocation globale). **Un SKIP ne démontre rien.**

## A5. Capturer la preuve dans un fichier texte

```powershell
node scripts/capture-s05-tests.mjs "..\Blueprint\Sprints\Sprint-05\Livrables\S05-3-PREUVE-TESTS-POSTE.txt"
```

**Ce que vous devez lire :** le résumé des deux suites, puis `Preuve ecrite : …\S05-3-PREUVE-TESTS-POSTE.txt`.

Pour relire le fichier sans risque d'encodage :

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Get-Content "..\Blueprint\Sprints\Sprint-05\Livrables\S05-3-PREUVE-TESTS-POSTE.txt" -Encoding UTF8 | Select-Object -First 35
```

**Transmettez-moi ce fichier.** Il ne contient aucun secret : uniquement des compteurs et des noms de tests.

## A6. Vérifier que les écrans du labo n'existent pas encore

Démarrez le BFF dans un terminal :

```powershell
cd "C:\Users\HP\Downloads\EM Auth\app"
npm start
```

Dans un **second** terminal :

```powershell
curl.exe -s -o NUL -w "%{http_code}`n" http://localhost:3000/lab
```

| Résultat | Signification |
|---|---|
| `200` | **Attendu depuis 05.4** : l'écran labo est implémenté |
| `404` | Vous n'avez pas récupéré le commit 05.4 → refaites A1 |
| `000` / erreur de connexion | Le BFF n'est pas démarré → **BLOCKED**, relancez `npm start` |

Arrêtez le BFF avec **Ctrl+C** dans son terminal (arrêt non destructif, aucune suppression).

---

# PHASE B — Le parcours navigateur (À EXÉCUTER APRÈS 05.4)

> **Statut : IMPLÉMENTÉ en 05.4, NON EXÉCUTÉ sur votre poste.** Les écrans existent et répondent ; les essais HTTP de récupération ont été joués en sandbox (10/10). **La cérémonie WebAuthn, elle, n'a jamais été jouée** : elle exige votre navigateur et votre authentificateur. **Ne consignez un constat qu'après l'avoir réellement vu à l'écran.**

## B0. Démarrer le banc et le BFF

```powershell
cd "C:\Users\HP\Downloads\EM Auth"
docker compose -f bench/compose.yaml up -d
docker compose -f bench/compose.yaml ps
```
**Attendu :** les 2 services à l'état `running`, PostgreSQL `healthy`. Sinon → **BLOCKED**.

```powershell
cd app
npm start
```
**Attendu :** une ligne indiquant l'écoute sur `http://localhost:3000`. Laissez ce terminal ouvert.

## B0bis. Activer un authentificateur VIRTUEL (aucun achat)

Dans **Chrome ou Edge** :

1. Ouvrez `http://localhost:3000/lab`, puis **F12** (outils de développement).
2. Menu **⋮** des outils → **More tools** → **WebAuthn** (ou `Ctrl+Maj+P`, tapez `WebAuthn`, Entrée).
3. Cochez **Enable virtual authenticator environment**.
4. Cliquez **Add** et choisissez : **Protocol `ctap2`**, **Transport `internal`**, cochez **Supports resident keys** et **Supports user verification**.

**Vous devez voir** un authentificateur apparaître dans la liste, avec un compteur de credentials à 0.
**Si le panneau diffère selon votre version**, décrivez-moi ce que vous voyez : je m'adapte, je n'invente pas.

> **⚠ Correctif du 09-11-2026 — cause du BLOCKED observé sur le poste.**
> L'environnement virtuel est **rattaché à l'onglet inspecté et à la session des outils de
> développement**. Il cesse d'agir si vous fermez les outils, changez d'onglet ou décochez la case.
> **Gardez F12 ouvert sur l'onglet `/lab/enrolement` pendant toute la cérémonie.**
>
> **Signal d'échec immédiat :** si une boîte **« Sécurité Windows — Choisissez où enregistrer votre
> clé d'accès »** apparaît, l'authentificateur virtuel **n'est pas actif**. Cliquez **Annuler** et
> reprenez au point 1. **Ne scannez aucun QR code, n'insérez aucune clé physique** : ces voies créeraient
> une clé d'accès **réelle** sur un appareil **réel**, hors du périmètre autorisé (Q2 : virtuel d'abord,
> aucun achat). Preuve et diagnostic : [S05-7](S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md).
>
> **Ordre correct :** `/lab` → sélectionner `alice.lab` → **dans le même onglet** aller sur
> `/lab/enrolement` → **F12** → activer l'environnement virtuel → **Add** → puis seulement cliquer
> **Enroler mon facteur**.
>
> **Repli :** si le transport `internal` échoue, ajoutez un authentificateur virtuel avec
> **Transport `usb`** (clé de sécurité **virtuelle**, aucun matériel). Si les deux échouent : **BLOCKED**,
> arrêt et signalement.

> **UV est exigée** (D3). Si « Supports user verification » n'est pas coché, l'enrôlement sera **refusé** — c'est le comportement attendu, pas une panne.

## B0ter. Enrôler un facteur (VRAIE cérémonie WebAuthn)

1. Sur `/lab`, sélectionnez **`alice.lab`** → **Selectionner ce role**.
2. Cliquez **Enroler un facteur** → URL `http://localhost:3000/lab/enrolement`.
3. Cliquez **Enroler mon facteur**. Votre navigateur interroge l'authentificateur virtuel.

**Message exact attendu :**
> `Facteur enrole pour ce compte. Aucune autre identite n'a ete modifiee.`

**Vous devez aussi lire** : `UV obtenue : true`, le type d'appareil, l'état de sauvegarde, et la mention `Aucun AAL n est attribue automatiquement.`

**Contrôle visuel décisif (ajout du 09-11-2026) :** le **compteur de credentials** du panneau WebAuthn
doit passer de **0 à 1**, et **aucune boîte Sécurité Windows ne doit apparaître**. Si la boîte système
apparaît, l'authentificateur virtuel n'a pas servi : verdict **BLOCKED**, pas conforme. **Capturez
l'écran montrant `UV obtenue : true`** — c'est la pièce qui trace l'exigence D3.

4. Puis **Action sensible** → **Executer l'action sensible** → attendu :
> `Action sensible autorisee : preuve forte et fraiche verifiee.`

5. Cliquez **Tenter avec un OTP seul** → attendu (refus) :
> `Un code a usage unique seul ne suffit pas pour cette action. Action refusee.`

**Si la cérémonie est interrompue** (fenêtre fermée, authentificateur absent), l'écran affiche `NAVIGATEUR_OU_AUTHENTIFICATEUR` : c'est **BLOCKED**, pas un refus fonctionnel. Signalez-le moi.

## B1. Ouvrir le laboratoire

**URL à saisir dans le navigateur :** `http://localhost:3000/lab`

**Écran attendu — titre :** `EM AUTH - Laboratoire MFA (fictif)`
**Vous devez y voir :** la liste des 5 comptes fictifs et 4 liens : *Enrôler un facteur*, *Action sensible*, *Ouvrir un dossier*, *Journal local*.

| Contrôle | Attendu après 05.4 |
|---|---|
| Code HTTP | `200` |
| Bandeau visible | `Laboratoire fictif — aucune donnee reelle` |

## B2. SESSION 1 — vous êtes l'INITIATEUR (`support-init.lab`)

**Fenêtre :** navigateur normal (Ctrl+N).

1. Sur `/lab`, cliquez **« Ouvrir un dossier »** → URL `http://localhost:3000/lab/support/ouvrir`
   **Titre attendu :** `Ouvrir un dossier de recuperation`
2. Sélectionnez le rôle fictif **`support-init.lab`** sur `/lab` (**sélecteur de rôle : ce n'est pas une authentification réelle**, aucun mot de passe n'est demandé).
3. Renseignez le formulaire : **cible = `alice.lab`**, **canal = `journal-local-fictif`**.
4. **Ouvrez la fiche fictive** dans le Bloc-notes :
   ```powershell
   notepad "C:\Users\HP\Downloads\EM Auth\Blueprint\Sprints\Sprint-05\Livrables\S05-FICHE-VERIFICATION-FICTIVE.txt"
   ```
   Remplissez le **CADRE 1** et cochez les 4 cases. **N'y mettez aucune donnée réelle.**
5. Dans l'écran, cochez **« Fiche de vérification contrôlée »** puis cliquez **« Ouvrir le dossier »**.

**Message exact attendu à l'écran :**
> `Dossier de recuperation ouvert. En attente de preuve independante et d'un approbateur distinct.`

**Vous notez :** la référence du dossier affichée (ex. `DOS-FICTIF-001`).
**Si vous voyez autre chose → écart à consigner.**

## B3. SESSION 2 — vous êtes l'APPROBATEUR (`support-appro.lab`)

**Ouvrez une fenêtre de navigation privée** (garde une session séparée) :
- Chrome / Edge : **Ctrl+Maj+N**
- Firefox : **Ctrl+Maj+P**

1. URL : `http://localhost:3000/lab/support/approuver`
   **Titre attendu :** `Approuver un dossier (approbateur distinct)`
2. Sélectionnez le rôle fictif **`support-appro.lab`** sur `/lab`.
3. Saisissez la référence du dossier notée en B2.
4. Relisez le **CADRE 1** de la fiche fictive, remplissez le **CADRE 2**.
5. Cliquez **« Approuver »**.

**Message exact attendu :**
> `Recuperation approuvee par un approbateur distinct. Un nouvel enrolement peut etre propose.`

**Bandeau de limite obligatoire attendu :**
> `Separation technique exercee en simulation ; separation humaine non demontree.`

## B4. CAS R5 — même compte, deux sessions (le contournement doit échouer)

1. Gardez la **fenêtre privée** ouverte, mais sélectionnez cette fois le rôle **`support-init.lab`** (celui qui a ouvert le dossier).
2. URL : `http://localhost:3000/lab/support/approuver`, saisissez la référence du dossier, cliquez **« Approuver »**.

**Message exact attendu (REFUS) :**
> `Vous avez initie ce dossier : vous ne pouvez pas l'approuver. Un autre approbateur habilite est requis.`

**Verdict :** si le message s'affiche et qu'aucune reprise n'est effectuée → **la règle résiste au changement de session**. Si l'approbation passe → **échec critique, arrêtez et prévenez-moi**.

## B5. CAS FRAUDE — nouveau contact fourni par le demandeur

1. Fenêtre privée, sélectionnez **`support-init.lab`** (seul un initiateur peut ouvrir un dossier ; `mallory.lab` serait refusé comme initiateur non habilité).
2. `/lab/support/ouvrir`, cible **`alice.lab`**, canal **« nouveau contact fourni par le demandeur »**.
3. Cliquez **« Ouvrir le dossier »**.

**Message exact attendu (REFUS) :**
> `Un nouveau contact fourni par le demandeur n'est pas une preuve independante. Dossier suspendu.`

> **Correctif du 08-11-2026.** Le tableau récapitulatif C indiquait à tort `mallory.lab` pour cette
> étape, alors que le texte de B5 prescrivait `support-init.lab`. Le code exige `canInitiateRecovery`
> à `true` : seuls `support-init.lab` l'ont. Avec `mallory.lab`, le refus obtenu est celui de
> l'habilitation, pas celui de la preuve. Le tableau a été corrigé et le cas `mallory.lab` est
> devenu une vérification distincte (B5bis). **Aucun comportement du code n'a été modifié.**

## B5bis. CAS HABILITATION — initiateur non habilité (`mallory.lab`)

1. Fenêtre privée, sélectionnez le rôle **`mallory.lab`** sur `/lab`.
2. URL : `http://localhost:3000/lab/support/ouvrir`, cible **`alice.lab`**, canal
   **`journal-local-fictif`**, cochez « Fiche de vérification contrôlée ».
3. Cliquez **« Ouvrir le dossier »**.

**Message exact attendu (REFUS) :**
> `Ce compte n'est pas habilite a ouvrir un dossier de recuperation. Demande refusee.`

**Pourquoi cette étape est séparée :** B5 et B5bis testent deux refus différents. En B5, un
initiateur **habilité** présente une preuve **non indépendante** → refus de la preuve. En B5bis, un
compte **non habilité** présente une preuve valide → refus de l'habilitation. Confondre les deux
ferait passer un refus pour un autre.

## B6. CAS NOTIFICATION IMPOSSIBLE

1. Sur `/lab/support/ouvrir` avec `support-init.lab`, cochez **« Simuler un echec de notification »**, puis ouvrez le dossier.

**Message exact attendu :**
> `Notification impossible. Incident trace et escalade.`

2. Ouvrez le journal : `http://localhost:3000/lab/journal` — **titre** `Journal local fictif (notifications et decisions)`.
   **Vous devez y voir** une ligne d'échec + une ligne d'escalade. Le fichier correspondant est `app/lab-journal-s05.log` :
   ```powershell
   Get-Content "C:\Users\HP\Downloads\EM Auth\app\lab-journal-s05.log" -Encoding UTF8 -Tail 20
   ```
   **Attendu :** des lignes horodatées, **sans secret**. Aucun e-mail ni SMS réel ne doit avoir été émis.

## B7. CAS POSTE PARTAGÉ

1. Avec le rôle `alice.lab` sélectionné, cliquez **« Fermer la session »** sur `/lab`.

**Message exact attendu :**
> `Session fermee. Aucune donnee du compte precedent n'est accessible.`

2. Cliquez ensuite sur **« Action sensible »** sans vous reconnecter.
   **Attendu :** refus, et **aucune donnée du compte précédent** visible. Si des données restent affichées → **échec REQ-13-31**, consignez-le.

## B8. Arrêt non destructif

```powershell
# Ctrl+C dans le terminal du BFF, puis :
cd "C:\Users\HP\Downloads\EM Auth"
docker compose -f bench/compose.yaml stop
```
**N'utilisez jamais `-v`** : le volume `emauth_bench_pgdata` doit être conservé.

---

## C. Tableau récapitulatif « action → message → verdict »

| Étape | Compte | URL | Message exact attendu | Verdict si conforme |
|---|---|---|---|---|
| B2 | support-init.lab | `/lab/support/ouvrir` | `Dossier de recuperation ouvert…` | Dossier ouvert |
| B3 | support-appro.lab | `/lab/support/approuver` | `Recuperation approuvee par un approbateur distinct…` | Double contrôle technique OK |
| B4 | support-init.lab (2ᵉ session) | `/lab/support/approuver` | `Vous avez initie ce dossier…` | **R5 satisfait** |
| B5 | **support-init.lab** | `/lab/support/ouvrir` | `Un nouveau contact fourni par le demandeur…` | Anti-fraude OK |
| B5bis | mallory.lab | `/lab/support/ouvrir` | `Ce compte n'est pas habilite a ouvrir un dossier…` | Habilitation OK |
| B6 | support-init.lab | `/lab/support/ouvrir` | `Notification impossible. Incident trace et escalade.` | Escalade OK |
| B7 | alice.lab | `/lab` → fermer | `Session fermee. Aucune donnee du compte precedent…` | Poste partagé OK |

## D. Fiche de constat à remplir (une par séquence réellement jouée)

```
SEQUENCE            : (B2 / B3 / B4 / B5 / B6 / B7)
DATE / HEURE        :
NAVIGATEUR + VERSION:
FENETRE             : (normale / privee)
COMPTE FICTIF       :
URL EXACTE          :
TITRE D'ECRAN VU    :
ACTION EFFECTUEE    :
MESSAGE VU (recopie):
MESSAGE ATTENDU     :
CONFORME            : (oui / non)
ECART CONSTATE      :
SECRET EXPOSE       : (oui -> ARRET IMMEDIAT / non)
```

**Constats qualitatifs demandés (C1–C5) :** C1 le refus est-il compréhensible ? C2 la suite à donner est-elle claire ? C3 l'approbateur a-t-il assez d'informations **non sensibles** pour décider ? C4 la procédure vous semble-t-elle contournable humainement (décrivez sans exploiter) ? C5 combien de temps pour initier → vérifier → approuver ?

## E. Règles d'arrêt

Arrêt immédiat si : donnée réelle ou secret à l'écran ; canal réel sollicité ; appareil non autorisé ; suppression demandée hors mandat ; comportement inattendu suggérant un contournement. **Geler, tracer, me transmettre.** Aucune suppression de compte, facteur ou volume.

## F. Ce que ce guide ne démontre pas

La simulation prouve la **règle technique**. Elle ne prouve **ni** l'indépendance de jugement de deux personnes, **ni** la résistance à la pression sociale, **ni** des habilitations nominatives. Vous avez indiqué (R3) avoir identifié deux personnes pour le pilote futur : **leur habilitation reste à vérifier**, et le pilote reste bloqué sur ce point tant qu'elle ne l'est pas.

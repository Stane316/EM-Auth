# S05.7 — Rectification de la preuve navigateur sur captures reçues

**Version :** 1.0 · **Date :** 9 novembre 2026 · **Statut :** rectification actée, preuve visuelle archivée
**Objet :** deux captures transmises par l'opérateur contredisent partiellement la déclaration du 08-11.
**Document rectifié :** [S05-6](S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md) — conservé en l'état, non réécrit.

> **✅ BLOCAGE LEVÉ LE 09-11-2026 — voir [S05-8](S05-8-LEVEE-BLOCAGE-ENROLEMENT.md).**
> Après application du runbook §6, la cérémonie a réussi : `ENROL_OK`, **`UV obtenue : true`**,
> authentificateur virtuel `ctap2`/`internal` actif, compteur de signature 0 → 1, **aucune boîte
> Sécurité Windows**. **B0bis et B0ter sont désormais CONFORMES CAPTURÉS.** Le diagnostic de cause
> (§4) est confirmé a posteriori, sans aucune modification de code. Ce document est conservé comme
> trace du blocage et de son diagnostic. Restent à capturer : action sensible positive et refus OTP seul.

---

## 1. Pièces archivées

| Pièce | Fichier | Empreinte SHA-256 (16 premiers) |
|---|---|---|
| Enrôlement interrompu | [S05-7-CAPTURE-B0TER-BLOCKED.png](S05-7-CAPTURE-B0TER-BLOCKED.png) | `9bfa9a19fefbf4ec` |
| Dossier ouvert + notification impossible | [S05-7-CAPTURE-B2-B6-CONFORMES.png](S05-7-CAPTURE-B2-B6-CONFORMES.png) | `32ed60ad5c4bfb2d` |

Copies octet pour octet des fichiers transmis. Aucune donnée réelle, aucun secret, aucune biométrie :
comptes fictifs, URL `localhost`, référence de dossier fictive. La référence visible
`DOS-FICTIF-1794221432681` correspond à **2026-11-09 10:50:32 UTC**, cohérente avec la date de session.

## 2. Ce que les captures établissent

### 2.1 Capture « enrôlement » — B0ter est BLOCKED, pas conforme

L'écran montre **simultanément** :

- une boîte de dialogue **Sécurité Windows** : « Choisissez où enregistrer votre clé d'accès »,
  « Clé d'accès pour localhost », proposant *Appareil iPhone, iPad ou Android* et *Clé de sécurité* ;
- un bandeau rouge du laboratoire : `NAVIGATEUR_OU_AUTHENTIFICATEUR` —
  « Ceremonie interrompue : **NotAllowedError**. Panne = **BLOCKED**, pas un refus fonctionnel. »
- la mention `Aucun AAL n est attribue automatiquement.`

**Conclusion : la cérémonie WebAuthn n'a pas abouti.** L'authentificateur virtuel n'a pas répondu.
Le verdict **BLOCKED** est celui que le laboratoire affiche lui-même ; il ne s'agit ni d'une réussite
ni d'un échec fonctionnel du code.

### 2.2 Capture « dossier » — B2 et B6 passent au niveau capturé

L'écran montre, avec le compte fictif **`support-init.lab` — profil P3** :

- `RECOVERY_OPENED` — « Dossier de recuperation ouvert. En attente de preuve independante et d'un
  approbateur distinct. » → **B2 conforme, désormais capturé** ;
- `NOTIFY_FAILED` — « Notification impossible. Incident trace et escalade. » → **B6 conforme, désormais
  capturé** ;
- le renvoi « Aller a l'approbation — ouvrez une fenetre privee et selectionnez `support-appro.lab` ».

Cette capture **confirme aussi la rectification B5** : l'initiateur habilité est bien `support-init.lab`.

## 3. Verdicts rectifiés

| Étape | Verdict du 08-11 (déclaration) | **Verdict au 09-11 (captures)** |
|---|---|---|
| B0bis — authentificateur virtuel | Déclaré conforme | **NON EFFECTIF au moment de la cérémonie** — l'authentificateur virtuel n'a pas intercepté l'appel |
| B0ter — enrôlement WebAuthn | Déclaré conforme, libellé non cité | **BLOCKED — preuve visuelle archivée** |
| B0ter §4 — action sensible positive | Non renseigné | **NON ATTEIGNABLE** tant que l'enrôlement est BLOCKED |
| B0ter §5 — refus OTP seul | Non renseigné | **NON ÉPROUVÉ en navigateur** (acquiert en P1/P2 uniquement) |
| B1 — ouverture du laboratoire | Déclaré conforme | Déclaré conforme — inchangé |
| B2 — dossier ouvert | Déclaré conforme | **CONFORME — CAPTURÉ** |
| B3 — approbateur distinct | Déclaré conforme | Déclaré conforme ; bandeau de limite toujours non cité |
| B4 — R5 deux sessions | Déclaré conforme | Déclaré conforme — inchangé |
| B5 — nouveau contact refusé | Déclaré, compte à corriger | **Déclaré conforme, compte confirmé `support-init.lab`** par l'opérateur |
| B6 — notification impossible | Déclaré conforme | **CONFORME — CAPTURÉ** |
| B7 — poste partagé | Déclaré conforme | Déclaré conforme — inchangé |
| B8 — arrêt non destructif | Non renseigné | **CONFIRMÉ par l'opérateur** — arrêt effectué, volume conservé |

**Bilan des six points ouverts :** points 1, 2, 3 → **BLOCKED / non éprouvés** ; point 5 (B8) → **confirmé** ;
point 6 (compte B5) → **confirmé** ; point 4 (bandeau B3) → **toujours non cité**.

## 4. Diagnostic technique du BLOCKED

Constat décisif : **l'apparition de la boîte Sécurité Windows prouve que le navigateur a emprunté le
chemin de l'authentificateur réel**, et non celui de l'authentificateur virtuel des outils de
développement. Quand l'environnement virtuel est actif, Chrome/Edge intercepte l'appel et **n'affiche
aucune boîte du système**.

Éléments vérifiés dans le code, qui **écartent** d'autres causes :

| Hypothèse | Vérification | Conclusion |
|---|---|---|
| Mauvais `rpID` ou origine | `rpId: "localhost"`, `origin: "http://localhost:3000"` (`app/fixtures/s05-policy.json`) | **Écartée** — cohérent avec l'URL |
| Lien ouvrant un nouvel onglet | liens `<a href="/lab/enrolement">` sans `target` (`app/lab/s05-lab.mjs:86`) | **Écartée** — même onglet |
| Restriction du type d'authentificateur | `authenticatorSelection` ne fixe **pas** `authenticatorAttachment` (`webauthn-ceremony.mjs:91-94`) | Le navigateur propose donc **tous** les types : plateforme Windows, téléphone, clé. C'est ce que montre la capture. |
| Défaut de gestion d'erreur du labo | `catch` → `NAVIGATEUR_OU_AUTHENTIFICATEUR` + « Panne = BLOCKED » (`s05-lab.mjs:401`) | **Le garde-fou fonctionne** : la panne est correctement distinguée d'un refus |

**Cause retenue :** l'environnement d'authentificateur virtuel n'était pas actif sur l'onglet qui a
exécuté la cérémonie. Cas usuels, par ordre de probabilité : outils de développement **fermés** au
moment du clic ; panneau WebAuthn ouvert sur **un autre onglet ou une autre fenêtre** ; case
« Enable virtual authenticator environment » **décochée** ; environnement activé dans un navigateur
et cérémonie jouée dans un autre.

`NotAllowedError` correspond à une **annulation ou à une expiration** de la demande. Aucun délai personnalisé
n'est fixé dans les options : c'est le délai par défaut du navigateur qui s'applique.

**Aucun défaut fonctionnel n'est identifié à ce stade.** Le code a fait exactement ce qu'il devait :
signaler une panne comme BLOCKED sans attribuer d'identité ni d'AAL.

## 5. Précaution — ne pas utiliser le téléphone ni une clé réelle

L'opérateur a essayé la voie *Appareil Android* (QR) et la voie *Clé de sécurité*. **Ces deux voies sont
hors du périmètre autorisé** : la décision Q2 du 04-11 impose **authentificateurs virtuels d'abord**,
aucun achat, et un authentificateur physique seulement s'il existe déjà **et** s'il est expressément
autorisé.

Un QR scanné par un téléphone personnel peut créer une **clé d'accès réelle sur un appareil réel**.
L'opérateur indique que le scan n'a rien produit de spécifique ; aucune clé n'est donc présumée créée.
**À vérifier par l'opérateur** dans les paramètres de clés d'accès de son téléphone : si une entrée
`localhost` y figure, sa suppression lui appartient — elle n'est pas ordonnée ici.

**Consigne pour la reprise : fermer la boîte Windows par « Annuler ». Ne pas scanner de QR, ne pas
insérer de clé.**

## 6. Runbook de reprise — B0bis et B0ter

À jouer sur le poste, banc et BFF démarrés. Aucun achat, aucun appareil réel.

1. **Fermer tous les onglets du laboratoire.** Ouvrir **une seule fenêtre normale** Chrome ou Edge.
2. Aller sur `http://localhost:3000/lab`, sélectionner **`alice.lab`**, cliquer **Selectionner ce role**.
3. Dans **le même onglet**, aller sur `http://localhost:3000/lab/enrolement`.
4. Appuyer sur **F12**. Menu **⋮** → **More tools** → **WebAuthn**.
5. Cocher **Enable virtual authenticator environment**.
6. Cliquer **Add** : **Protocol `ctap2`**, **Transport `internal`**, cocher
   **Supports resident keys** et **Supports user verification**.
7. **Vérifier** qu'une ligne d'authentificateur apparaît avec un **compteur de credentials à 0**.
8. **Laisser les outils de développement ouverts.** Ne pas changer d'onglet, ne pas fermer le panneau,
   ne pas recharger la page.
9. Cliquer **Enroler mon facteur**.

**Ce qui doit se produire — et ce qui ne doit pas :**

| Attendu | Interprétation |
|---|---|
| **Aucune boîte Sécurité Windows** | L'authentificateur virtuel a intercepté l'appel → correct |
| Le compteur de credentials passe **0 → 1** dans le panneau WebAuthn | La clé fictive a été créée dans l'authentificateur virtuel |
| Message `Facteur enrole pour ce compte. Aucune autre identite n'a ete modifiee.` | Enrôlement réussi |
| Mention `UV obtenue : true` | Exigence D3 satisfaite et **tracée** |
| **Une boîte Sécurité Windows apparaît** | L'environnement virtuel n'est **pas** actif → **BLOCKED**. Cliquer **Annuler**, s'arrêter, signaler. |

10. Si l'enrôlement réussit : **Action sensible** → **Executer l'action sensible** → attendu
    `Action sensible autorisee : preuve forte et fraiche verifiee.`
11. Puis **Tenter avec un OTP seul** → attendu (refus)
    `Un code a usage unique seul ne suffit pas pour cette action. Action refusee.`
12. **Capturer les trois écrans** (enrôlement avec `UV obtenue`, action sensible autorisée, OTP refusé)
    et transmettre. Ce sont les pièces qui manquent.

**Repli si le transport `internal` échoue :** supprimer l'authentificateur virtuel, en ajouter un avec
**Transport `usb`** (clé de sécurité **virtuelle**, toujours aucun matériel), puis reprendre au point 7.
Si les deux échouent : **BLOCKED**, arrêt et signalement — aucune modification de code n'est engagée
sans décision.

## 7. Conséquences sur la clôture de S05 et sur S06

### 7.1 S05 — clôture révisée

La clôture prononcée le 08-11 reposait sur une déclaration incluant B0ter. Cette déclaration est
**contredite par la capture**. Statut révisé :

- **Parcours de récupération et double contrôle : éprouvés en navigateur**, dont B2 et B6 **capturés**.
- **Cérémonie WebAuthn : BLOCKED.** L'attestation « MFA éprouvée en navigateur » **n'est pas acquise**.
- **S05 = partiellement clos, réserve bloquante ouverte** sur B0bis/B0ter. Les niveaux **P1** (51 tests,
  45 succès / 6 non exécutés) et **P2** (HTTP 10/10) restent **acquis et non affectés**.
- La **séparation humaine** demeure **non démontrée** (DEC-04), inchangé.

BLOCKED n'est pas un échec : aucune régression n'est constatée, et le garde-fou de panne s'est
comporté correctement.

### 7.2 S06 — non bloqué, justification

Les cibles décidées en Q1 sont **C1 session BFF**, **C3 IdP**, avec **C4 `/api/notes`** comme
conséquence observée. Elles sont toutes issues de **S04, prouvé sur composants réels (22/22)**. La
mesure du retrait et de la révocation **ne dépend pas de la cérémonie WebAuthn** : elle porte sur des
sessions, des rôles et des jetons, pas sur l'enrôlement d'un facteur.

**S06.2 peut donc être engagé**, la réserve WebAuthn restant suivie séparément et ne pouvant pas être
refermée par un travail de S06.

## 8. Contrôles et limites

**Contrôles effectués :** copies vérifiées octet pour octet ; lecture du code de cérémonie et des
options avec numéros de ligne ; vérification du `rpId`, de l'origine, de l'absence d'ouverture d'onglet
et du gestionnaire d'erreur ; cohérence de l'horodatage de la référence fictive ; absence de secret
dans les captures.

**Limites :** aucune exécution navigateur par l'agent (sandbox sans navigateur) ; la cause exacte du
BLOCKED est **déduite** de la boîte système visible et du code, non observée directement ; aucune
modification de code n'a été faite pour « faire passer » la cérémonie.

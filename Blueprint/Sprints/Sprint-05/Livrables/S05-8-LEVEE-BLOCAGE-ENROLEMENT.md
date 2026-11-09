# S05.8 — Levée du blocage d'enrôlement : cérémonie WebAuthn réussie et capturée

**Version :** 1.0 · **Date :** 9 novembre 2026 · **Statut :** B0bis et B0ter **CONFORMES CAPTURÉS**
**Pièce :** [S05-8-CAPTURE-B0TER-ENROL-OK.png](S05-8-CAPTURE-B0TER-ENROL-OK.png) — SHA-256 `77786a9fa8a3a91fc97aca1485ea39658edd183ca6cd9a2ce4158cc331ac329d`
**Rectifie :** [S05-7](S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md), qui avait acté B0ter = BLOCKED.

---

## 1. Ce que la capture établit

La capture montre **l'écran du laboratoire et le panneau WebAuthn des outils de développement
côte à côte**, ce qui lie le résultat applicatif à l'authentificateur qui l'a produit.

### 1.1 Côté laboratoire

| Élément visible | Valeur | Portée |
|---|---|---|
| Compte fictif | `alice.lab` — **profil P1** | identité fictive, aucune donnée réelle |
| Annonce de cérémonie | « Cette ceremonie est **reelle** … RP ID `localhost`, origine `http://localhost:3000`, **UV exigee**, attestation `none` » | paramètres conformes à D3/D4 |
| Verdict | **`ENROL_OK`** | enrôlement abouti |
| Message | « Facteur enrole pour ce compte. Aucune autre identite n'a ete modifiee. » | **libellé exact du contrat**, aucun écart |
| Vérification utilisateur | **`UV obtenue : true`** | **exigence D3 satisfaite et tracée** |
| Type d'appareil | `singleDevice` | lié à un seul authentificateur |
| État de sauvegarde | `false` | **non synchronisé** : cohérent avec un authentificateur virtuel `internal` |
| Limite affichée | « Aucun AAL n est attribue automatiquement. » | aucun niveau d'assurance revendiqué |

### 1.2 Côté authentificateur virtuel

| Élément visible | Valeur |
|---|---|
| Case « Enable virtual authenticator environment » | **cochée** |
| Authentificateur | `79f62`, état **Active** |
| Protocol / Transport | **`ctap2` / `internal`** |
| Supports resident keys | **Yes** |
| Supports user verification | **Yes** |
| Credentials | **1 ligne**, RP ID `localhost`, resident key ✓, **compteur de signature = 1** |

**Aucune boîte « Sécurité Windows » n'apparaît.** C'est le critère décisif absent de la capture
précédente : l'authentificateur **virtuel** a bien intercepté l'appel. Le diagnostic de S05-7
(environnement virtuel inactif sur l'onglet) est **confirmé a posteriori** par la réussite obtenue
après application du runbook, **sans aucune modification de code**.

## 2. Verdicts mis à jour

| Étape | S05-7 (09-11, matin) | **S05-8 (09-11, après reprise)** |
|---|---|---|
| B0bis — authentificateur virtuel | Non effectif | **CONFORME — CAPTURÉ** (case cochée, ctap2/internal, resident keys + UV) |
| B0ter — enrôlement | **BLOCKED** | **CONFORME — CAPTURÉ** (`ENROL_OK`, `UV obtenue : true`, compteur 0 → 1) |
| B0ter §4 — action sensible positive | Non atteignable | **RESTE À CAPTURER** — désormais atteignable |
| B0ter §5 — refus OTP seul | Non éprouvé navigateur | **RESTE À CAPTURER** — acquis en P1/P2 seulement |
| B3 — bandeau de limite | Non cité | Non cité — inchangé |

**Le point 1 des six points ouverts est clos.** Les points 2 et 3 restent ouverts mais ne sont plus
bloqués par une panne : ils sont simplement non encore joués.

## 3. Évaluation d'exposition de la pièce archivée

La règle permanente impose des preuves expurgées. Évaluation explicite de chaque identifiant visible :

| Donnée visible | Nature | Risque | Décision |
|---|---|---|---|
| `inv-2ff9d7c52b74` | invitation **fictive**, TTL **2 minutes**, **usage unique**, liée au destinataire | **nul** — consommée par l'enrôlement réussi et expirée. Le code refuse le rejeu (`INVITE_REPLAYED`, `enrolment.mjs:32`) et vérifie expiration et destinataire (l.29, l.33) | conservée |
| ID de credential `BlvZdXlZWaLXpgw…` | identifiant **public** d'une clé fictive | **nul** — la clé privée ne quitte jamais l'authentificateur ; aucun matériel réel | conservée |
| UUID `9605a967-…` | identifiant DevTools de l'authentificateur **virtuel** | **nul** — éphémère, local au navigateur | conservée |
| User handle `YWxpY2Uu…` | encodage base64 du nom fictif `alice.lab` | **nul** — compte fictif | conservée |
| Nom de compte, URL `localhost` | données fictives, liaison locale | **nul** | conservée |

**Aucun mot de passe, PIN, code à usage unique valide, jeton OIDC, QR code, donnée biométrique ni
justificatif réel n'apparaît.** La pièce est archivée telle que reçue, octet pour octet, sans retouche —
la retouche aurait altéré sa valeur de preuve. Si l'opérateur préfère une version occultée, elle peut
être produite en copie supplémentaire sans détruire l'originale.

## 4. Ce que cela démontre — et ce que cela ne démontre pas

**Démontré, sur authentificateur virtuel, en navigateur réel, données fictives :** la cérémonie
WebAuthn d'enrôlement aboutit ; la vérification utilisateur est **obtenue et tracée** ; le facteur est
lié au seul compte ciblé ; le dispositif est non synchronisé ; aucun AAL n'est attribué ; les paramètres
`rpID`, origine, UV `required` et attestation `none` sont ceux décidés en D3/D4.

**Non démontré, inchangé :** action sensible en navigateur (à capturer) ; refus de l'OTP seul en
navigateur (à capturer) ; **authentificateur physique** (aucun matériel, aucun achat) ; **résistance à
l'hameçonnage** en conditions adverses ; **séparation humaine** de deux personnes habilitées (DEC-04) ;
**accessibilité / WCAG** ; **AAL et conformité** à un référentiel ; **révocation** des sessions, jetons et
copies synchronisées (objet de S06).

## 5. Conséquence sur le statut de S05

La **réserve bloquante** ouverte en S05-7 portait sur l'impossibilité de jouer la cérémonie. Elle est
**levée** : la cérémonie fonctionne et sa réussite est archivée.

Statut révisé : **S05 — clos sur preuve navigateur capturée pour l'enrôlement**, avec **deux réserves
non bloquantes** restantes (action sensible et OTP seul en navigateur, plus le bandeau B3 non cité) et
les **limites permanentes** du §4. Les niveaux P1 (51 tests, 45/0/6) et P2 (HTTP 10/10) demeurent acquis.

**Aucune de ces réserves n'autorise quoi que ce soit de nouveau.** Ni pilote, ni G3+, ni production.

## 6. Contrôles et limites

**Contrôles effectués :** copie vérifiée octet pour octet ; lecture des libellés et paramètres à l'écran ;
corrélation écran / panneau authentificateur ; vérification dans le code de l'expiration, du rejeu et de
la liaison au destinataire de l'invitation ; évaluation d'exposition champ par champ.

**Limites :** aucune exécution navigateur par l'agent (sandbox sans navigateur) ; la capture est une
pièce déclarée produite par l'opérateur, non rejouée par l'agent ; deux étapes restent à capturer ;
aucun matériel physique testé.

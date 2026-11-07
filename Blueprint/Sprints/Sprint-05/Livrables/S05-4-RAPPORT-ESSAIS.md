# S05.4 — Rapport d'essais synthétiques (LIVRABLE)

**Version :** 1.0 · **Date :** 7 novembre 2026 · **Auteur :** agent Arena · **Destinataire :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-05-4-ESSAIS-SYNTHETIQUES](../SS-05-4-ESSAIS-SYNTHETIQUES.md) · **Amont :** [05.3](S05-3-CATALOGUE-TESTS.md) · **Aval :** [05.5](S05-5-BILAN-RELAIS-S06.md)
**Statut : RÉALISATION + ESSAIS PARTIELS EXÉCUTÉS. Le niveau WebAuthn réel (navigateur + authentificateur) reste NON EXÉCUTÉ : il exige votre poste.**

---

## 1. Préconditions cumulatives — vérifiées avant d'agir

| Précondition | État | Preuve |
|---|---|---|
| G2 couvre explicitement S05 (écriture, exécution, facteurs, données fictives, réseau, stockage, arrêt) | **OUI** — Q1 approuvée | [05.1 §8](S05-1-FICHE-MANDAT-PREREQUIS.md) |
| Prérequis S04 prouvés sur l'environnement utilisé | **OUI** — **22/22 sur votre poste**, dont T01-reel réel | [preuve poste 05.3](S05-3-PREUVE-POSTE.txt) |
| Politique et tests 05.3 établis | **OUI** — D1–D4 validées | [05.2](S05-2-POLITIQUE-ET-PARCOURS.md) |
| Premier échec attendu constaté en environnement valide | **OUI** — 30 rouges, tous « comportement manquant », sans crash | preuve poste + sandbox |
| Authentificateurs et scénarios fictifs identifiés | **OUI** — Q2 virtuels d'abord, R1 5 comptes, R2 fiche fictive, R4 journal local | [guide](S05-GUIDE-SEPARATION-HUMAINE.md) |

**Aucun achat, aucun accès client, aucune exposition publique, aucune donnée réelle.**

## 2. Ce qui a été réalisé

**Modules de décision** (`app/lib/mfa/`) : `_contrat.mjs`, `enrolment.mjs`, `sensitive-action.mjs`, `recovery.mjs`, `lifecycle.mjs`. Ils appliquent la politique validée et renvoient les **messages exacts** du catalogue.

**Couche cérémonie WebAuthn réelle** : `webauthn-ceremony.mjs`, adossée à **@simplewebauthn/server 14.1.0** et **@simplewebauthn/browser 14.0.0**. **Aucune cryptographie réinventée** : attestation, signature, `clientDataJSON`, origine, RP ID, challenge et compteur sont vérifiés par la bibliothèque. Le bundle navigateur est **servi localement** (`/lab/vendor/simplewebauthn.js`), **aucun CDN**.

**Écrans du laboratoire** (`app/lab/s05-lab.mjs`, montés sur `/lab`) : accueil, enrôlement, action sensible, ouverture de dossier, approbation, journal, fermeture de session. **Le flux OIDC S04 existant n'a pas été modifié.**

**Banc d'essai HTTP** : `app/scripts/essais-s05-http.mjs`, avec pots à cookies distincts pour matérialiser deux sessions.

## 3. Deux niveaux de preuve, volontairement séparés et affichés comme tels

| Parcours | Dispositif | Niveau | Exécuté ? |
|---|---|---|---|
| Enrôlement, action sensible | Vraie cérémonie WebAuthn, navigateur + authentificateur | **RÉEL navigateur** | **NON — votre poste requis** |
| Récupération, double contrôle | **Sélecteur de rôle fictif** + HTTP réel | **SIMULATION de rôles** | **OUI en sandbox** |
| Poste partagé, OTP seul, journal | HTTP réel + logique | **SIMULATION** | **OUI en sandbox** |

> **Le sélecteur de rôle n'authentifie personne.** Un bandeau le rappelle sur chaque écran : « Selecteur de role = SIMULATION, pas une authentification reelle ». Il sert à exercer la règle `initiateur ≠ approbateur`, **pas** à démontrer l'authentification des opérateurs ni leur indépendance humaine.

## 4. Résultats réellement observés

### 4.1 Rejeu des mêmes assertions (sandbox, Node v22.22.3, Linux)

| Suite | Avant (05.3) | Après (05.4) | Tests modifiés ? |
|---|---|---|---|
| S04 | 22 / 20 pass / 0 fail / 2 skip | **22 / 20 pass / 0 fail / 2 skip** | non |
| S05 | 51 / 15 pass / **30 fail** / 6 skip | **51 / 45 pass / 0 fail / 6 skip** | **non — `git status` vide sur `app/tests-s05/`** |

**Les 30 rouges sont devenus verts sans toucher une seule assertion.** Les **6 SKIP restent des SKIP** : navigateur+virtuel, physique, deux humains, IdP réel, révocation globale. Preuve : [S05-4-PREUVE-REJEU-SANDBOX.txt](S05-4-PREUVE-REJEU-SANDBOX.txt).

### 4.2 Essais HTTP (sandbox) — **10/10 conformes**

| Essai | Attendu | Observé |
|---|---|---|
| Accueil du laboratoire | 200 | 200 |
| Ouverture de dossier | `RECOVERY_OPENED` | conforme |
| **R5 — même compte, 2 sessions** | `RECOVERY_SELF_APPROVAL` | conforme **après correctif** (§5) |
| Approbateur non habilité | `RECOVERY_APPROVER_NOT_AUTHORIZED` | conforme |
| Approbateur distinct | `RECOVERY_APPROVED` + bandeau de limite | conforme |
| Nouveau contact ≠ preuve | `RECOVERY_NEW_CONTACT_NOT_PROOF` | conforme |
| Notification impossible | `NOTIFY_FAILED` | conforme |
| OTP seul | `OTP_INSUFFICIENT` | conforme |
| Fermeture poste partagé | `SHARED_WORKSTATION_SAFE` | conforme |
| Journal sans secret | aucun secret | conforme |

Preuve : [S05-4-PREUVE-HTTP-SANDBOX.txt](S05-4-PREUVE-HTTP-SANDBOX.txt).

## 5. Écart trouvé, corrigé, retesté

**Écart :** au premier passage, le cas R5 était refusé avec `RECOVERY_APPROVER_NOT_AUTHORIZED` au lieu du message prévu par le guide. **Cause :** les habilitations étant mutuellement exclusives (R1), le contrôle d'habilitation se déclenchait avant le contrôle d'auto-approbation — la branche « auto-approbation » était donc inatteignable via l'interface.

**Correctif :** contrôle d'auto-approbation déplacé **avant** le contrôle d'habilitation. **Le refus reste acquis dans les deux ordres** : il s'agit d'une amélioration du message, **pas d'un affaiblissement**. **Retest :** essais HTTP **10/10**, suites S04 et S05 inchangées et vertes.

**Ajout de contrat motivé :** un code de message `RECOVERY_INITIATOR_NOT_AUTHORIZED` a été **ajouté** (initiateur non habilité). Aucune assertion 05.3 n'a été modifiée ni affaiblie ; le catalogue passe de 28 à 29 messages.

## 6. Ce qui reste NON EXÉCUTÉ (à jouer sur votre poste)

| Scénario | Dispositif requis | Statut |
|---|---|---|
| S05-T01, T02 | Navigateur + authentificateur **virtuel** | **NON EXÉCUTÉ** |
| S05-T03, T04, T05 | Navigateur + authentificateur, origine/RP ID, UV | **NON EXÉCUTÉ** (OTP seul : déjà vérifié en HTTP) |
| S05-T09 | Facteur réel retiré puis réutilisé | **NON EXÉCUTÉ** (logique vérifiée) |
| Compatibilité **physique** | Clé ou téléphone existant et autorisé | **NON EXÉCUTÉ** — aucun matériel confirmé |
| **Séparation humaine** | Deux personnes habilitées | **NON DÉMONTRÉ** |
| Accessibilité / lecteur d'écran | Tests ciblés | **NON EXÉCUTÉ** — aucune conformité WCAG affirmée |

**Procédure complète et pas à pas : [guide v2](S05-GUIDE-SEPARATION-HUMAINE.md), phase B.**

## 7. Ressources et arrêt

**Créé :** modules, écrans, scripts, fixtures ; dépendances `@simplewebauthn/*` (lockfile mis à jour, `npm ci` requis). **État en mémoire** : disparaît à l'arrêt du serveur. **Journal** `app/lab-journal-s05.log`, **non versionné** (`app/.gitignore` : `*.log`).

**Arrêt non destructif :** Ctrl+C sur le BFF, `docker compose -f bench/compose.yaml stop`. **Aucune suppression** de compte, facteur ou volume ; `emauth_bench_pgdata` conservé.

## 8. Limites et risques

**Ce rapport ne démontre pas :** la résistance au phishing en navigateur réel, la compatibilité d'un authentificateur physique, l'indépendance de deux personnes, une conformité (NIST/WCAG), ni une révocation globale des sessions ou l'effacement de copies synchronisées. **Le retrait d'un facteur ne vaut pas révocation des sessions** — objet de S06.

**Aucun AAL n'est attribué** : les drapeaux réellement obtenus (UV, type d'appareil, sauvegarde) sont tracés comme tels, sans équivalence automatique.

**Contrôles effectués :** rejeu des assertions sans modification (vérifié par `git status`) ; non-régression S04 ; 10/10 essais HTTP ; scan de secrets ; journal sans secret ; routes `/lab` répondues 200 ; bundle servi localement.

**Transmission :** [05.5 — bilan et relais S06](S05-5-BILAN-RELAIS-S06.md). **S06 n'est pas lancé.**

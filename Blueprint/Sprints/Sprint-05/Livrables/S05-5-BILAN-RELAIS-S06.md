# S05.5 — Bilan du sprint et relais vers S06 (LIVRABLE)

**Version :** 1.0 · **Date :** 7 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-05-5-BILAN-TRANSITION](../SS-05-5-BILAN-TRANSITION.md) · **Sprint :** [Sprint-05](../README.md)
**Statut au 07-11-2026 : BILAN PARTIEL — sprint non clos, preuves navigateur manquantes.**
**Mise à jour au 08-11-2026 : S05 clos sur validation navigateur DÉCLARÉE par l'opérateur (niveau P3).**
**Mise à jour au 09-11-2026 (matin) — RECTIFICATION : S05 partiellement clos, réserve bloquante ouverte. Les captures reçues établissent que la cérémonie WebAuthn est BLOCKED (`NotAllowedError`) : l'attestation « MFA éprouvée en navigateur » N'EST PAS ACQUISE. En revanche B2 et B6 sont désormais CAPTURÉS, B5 et B8 confirmés. Les niveaux P1 (51 tests) et P2 (HTTP 10/10) restent acquis et non affectés. La séparation humaine reste NON DÉMONTRÉE. S06.2 autorisé et non bloqué — voir [S05-7](S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md) §7.**
**Mise à jour au 09-11-2026 (après reprise) — BLOCAGE LEVÉ : cérémonie WebAuthn réussie et capturée (`ENROL_OK`, `UV obtenue : true`). S05 CLOS sur preuve capturée, avec deux réserves non bloquantes (action sensible et OTP seul en navigateur). Voir [S05-8](S05-8-LEVEE-BLOCAGE-ENROLEMENT.md).**

> Ce bilan ne rassemble **que ce qui est effectif**. Une fiche de plan, un test vert en sandbox ou une simulation ne valent pas une preuve matérielle ou humaine. Toute approbation non documentée reste **EN ATTENTE**.

---

## 1. Mandats et décisions réellement documentés

| Objet | Décision | Auteur / date | Trace |
|---|---|---|---|
| Clôture labo S04 | Validée | ANIAMBOSSOU Stane, 04-11 | journal S04 |
| CI GitHub Actions | **Option D** (désactivation réversible, `workflow_dispatch` seul) | idem | `ci.yml` + diagnostic |
| **G2 étendue à S05** | **Approuvée** (synthétique, fictif, réseau local, 0 €, arrêt non destructif) | idem | [05.1 §8](S05-1-FICHE-MANDAT-PREREQUIS.md) |
| Authentificateurs | **Virtuels d'abord**, physique si existant et autorisé, aucun achat | idem | idem |
| Deux opérateurs | **Simulation de rôles** + guide demandé | idem | idem |
| Contexte sécurisé | **localhost** | idem | idem |
| D1–D4 | Profils/actions ; fraîcheur 5 min + réauth critique ; UV `required`/`preferred` ; challenge 32 o, TTL 2 min, attestation `none` | idem | [05.2 §10](S05-2-POLITIQUE-ET-PARCOURS.md) |
| R1–R5 | 5 comptes fictifs ; fiche fictive comme preuve ; 2 personnes **identifiées** pour le pilote ; journal local ; refus multi-sessions | idem | journal S05 |
| Feu verts 05.2 / 05.3 / 05.4 / 05.5 | Accordés explicitement | idem | conversation |

**Non documenté à ce jour :** habilitation effective des deux personnes ; autorisation d'un authentificateur physique ; tout mandat pilote, G3+ ou production ; toute approbation de clôture S05.

## 2. Environnements, versions et dispositifs réellement observés

| Élément | Sandbox (agent) | Poste (utilisateur) |
|---|---|---|
| Node | v22.22.3 | **v24.14.0** |
| Plateforme | linux x64 | **win32 x64** |
| Docker / banc Keycloak | **absent** | **opérationnel** (S04 22/22, T01-reel 2641 ms) |
| Navigateur | **aucun** | **non renseigné** (à recenser) |
| Authentificateur virtuel | **aucun** | **non activé / non prouvé** |
| Authentificateur physique | aucun | **aucun confirmé, aucun achat** |
| Opérateurs | agent seul | **1 humain** jouant les rôles |

**Bibliothèques :** express 5.3.0, openid-client 6.8.9, **@simplewebauthn/server 14.1.0**, **@simplewebauthn/browser 14.0.0**. Aucune cryptographie réinventée ; bundle navigateur servi localement, aucun CDN.

## 3. Consolidation des scénarios S05-T01 → T10

| ID | Observation initiale (05.3) | Observation finale (05.4) | Catégorie de preuve | Statut qualified |
|---|---|---|---|---|
| **T01** enrôlement autorisé | ROUGE (module absent) | **PASS logique** | **DOUBLES** | **PASS partiel** — cérémonie réelle **NON EXÉCUTÉE** |
| **T02** invitations invalides | ROUGE ×5 | **PASS ×5** | DOUBLES | **PASS partiel** — navigateur non joué |
| **T03** action sensible / UV / fraîcheur | ROUGE ×4 | **PASS ×4** | DOUBLES | **PASS partiel** |
| **T04** origine / RP ID / challenge | ROUGE ×3 | **PASS ×3** | DOUBLES | **PASS partiel** — pas de vrai navigateur |
| **T05** facteur absent, OTP seul | ROUGE ×2 | **PASS ×2** + **HTTP** `OTP_INSUFFICIENT` | DOUBLES + HTTP | **PASS partiel** |
| **T06** usurpation / nouveau contact | ROUGE ×2 | **PASS** + **HTTP conforme** | DOUBLES + HTTP, rôles simulés | **PASS (simulation)** |
| **T07** double contrôle, R5 | ROUGE ×7 | **PASS ×7** + **HTTP 4 cas conformes** | DOUBLES + HTTP, **1 seul humain** | **PASS technique** ; **séparation humaine NON DÉMONTRÉE** |
| **T08** perte + notification impossible | ROUGE | **PASS** + **HTTP** `NOTIFY_FAILED` + escalade | DOUBLES + HTTP, canal fictif | **PASS (simulation)** |
| **T09** facteur retiré | ROUGE ×2 | **PASS ×2** (dont interdiction d'affirmer la révocation) | DOUBLES | **PASS logique** ; retrait réel **NON EXÉCUTÉ** |
| **T10** poste partagé / assistance | ROUGE ×3 | **PASS ×3** + **HTTP** fermeture conforme | DOUBLES + HTTP | **PASS partiel** — accessibilité **NON EXÉCUTÉE** |

**Compteurs globaux :** S05 **51 tests → 45 PASS / 0 FAIL / 6 SKIP** (contre 15/30/6 en 05.3), **sans modification d'aucune assertion** (`git status` vide sur `app/tests-s05/`). S04 : **22/22 sur le poste**, 20 PASS + 2 SKIP en sandbox, **0 échec**. Essais HTTP : **10/10 conformes**.

**Les 6 SKIP ne sont pas des réussites** : navigateur+virtuel, physique, deux humains, IdP réel pour WebAuthn, révocation globale.

## 4. Écarts critiques examinés

| Écart | Constat | Traitement |
|---|---|---|
| **R5 — message incohérent** | Refus effectif mais code `RECOVERY_APPROVER_NOT_AUTHORIZED` au lieu du message du guide ; branche d'auto-approbation inatteignable via l'UI (habilitations exclusives) | **Corrigé** (ordre des contrôles), **retesté 10/10**. Refus acquis dans les deux ordres : pas un affaiblissement |
| Vérification origine / RP ID | Conforme en logique | **Non éprouvée en navigateur réel** → réserve ouverte |
| UV selon politique | Exigée et vérifiée en logique ; `requireUserVerification: true` côté cérémonie | **Drapeau réel non observé** → réserve ouverte |
| Fraude au support | Nouveau contact refusé, aucune liaison | Démontré en simulation |
| Double contrôle | Règle technique exercée, y compris 2 sessions | **Indépendance humaine non établie** |
| Facteur incompatible | Refus + assistance sûre, sans bascule | Démontré en logique |
| Notification / assistance | Échec tracé et escaladé ; MFA maintenue | Démontré en simulation |
| Verdict du script de capture | Affichait « rouge attendu » même sans échec | **Corrigé**, verdict VERT explicite après réalisation |

## 5. Ce qui est démontré — et ce qui ne l'est pas

**Démontré (dans le périmètre synthétique) :** la logique de décision applique la politique validée ; les refus sûrs S04 ne sont pas affaiblis ; le double contrôle refuse l'auto-approbation **y compris entre deux sessions** ; un nouveau contact n'est pas une preuve indépendante ; l'échec de notification est tracé et escaladé ; OTP seul ne satisfait pas une action sensible ; le code ne prétend ni révoquer les sessions ni effacer les copies.

**Non démontré :** résistance au phishing **en navigateur réel** ; compatibilité d'un **authentificateur physique** ; **séparation humaine** de deux personnes habilitées ; **AAL** ou certification quelconque ; conformité **NIST/WCAG** ; **révocation globale** des sessions et jetons ; effacement des copies synchronisées ; disponibilité en production ; accès d'urgence.

> **Risque majeur rappelé :** retirer un facteur **n'est pas** révoquer toutes les sessions et tous les jetons. Les deux vérifications restent distinctes. **Aucun délai n'est promis : rien n'a été mesuré.**

## 6. Préparation de S06 — besoins, PAS acquis

**S06 n'est pas lancé. Aucun livrable n'a été créé dans `Sprint-06/`** (dossier de planification préexistant, laissé intact).

Besoins à instruire **sur mandat distinct** :

1. **Droits** : ordre de désactivation autorisé, retrait des rôles, sort des habilitations ; autorité habilitée à décider.
2. **Sessions et jetons** : inventaire **par cible** (BFF, IdP, ressources), durée de vie, refresh, jetons déjà émis.
3. **Révocation par cible** : mécanisme disponible, preuve attendue, **mesure du dernier refus** par cible, traitement d'une **cible indisponible**.
4. **Copies synchronisées** : information à l'utilisateur ; ce qui n'est pas effaçable côté fournisseur.
5. **Seuils et conditions** : **à définir**, non mesurés à ce jour.

**Questions ouvertes pour S06 :** quel délai maximal acceptable ? quelle preuve de révocation globale produire ? que faire si une cible ne répond pas ? comment traiter les jetons hors ligne déjà émis ?

## 7. Ressources conservées et arrêt

**Conservé :** volume `emauth_bench_pgdata`, banc Keycloak/PG, comptes et client labo S04, archive historique, tous les documents de planification. **État labo S05 en mémoire** : disparaît à l'arrêt du serveur, sans suppression de ressource. **Journal** `app/lab-journal-s05.log` non versionné.

**Arrêt non destructif :** Ctrl+C sur le BFF ; `docker compose -f bench/compose.yaml stop`. **Jamais `-v`.**

## 8. Décision — mise à jour du 08-11-2026

| Objet | État |
|---|---|
| Clôture du sprint S05 | **CLOS au 09-11-2026 sur preuve navigateur capturée.** Enrôlement WebAuthn réussi et capturé (`ENROL_OK`, `UV obtenue : true`), B2/B6 capturés. **Réserves non bloquantes :** action sensible et OTP seul en navigateur à capturer, bandeau B3 non cité. Voir [S05-8](S05-8-LEVEE-BLOCAGE-ENROLEMENT.md). |
| Séparation humaine (pilote) | **NON DÉMONTRÉE — inchangé.** Un seul opérateur a joué les deux rôles (DEC-04). Habilitation des 2 personnes non vérifiée. |
| Compatibilité physique | **NON EXÉCUTÉE** — limite documentée, aucun achat autorisé |
| Lancement de S06 | **AUTORISÉ le 08-11-2026** pour le périmètre laboratoire synthétique. **S06.1 = ouverture documentaire seule**, aucune implémentation. |
| Pilote réel / G3+ / production | **NON AUTORISÉ** |
| Interface visuelle | **NON ENGAGÉE** — décision de l'utilisateur du 08-11 : travaux sur la logique ; interface cible et MVP en S09 |

**Aucune approbation n'est présumée au-delà de ce qui est écrit ci-dessus.** Déclaration reçue de l'opérateur le 08-11-2026 ; consignation dans [S05-6](S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md).

## 8bis. Réserves attachées à la clôture

La clôture est prononcée sur une **déclaration opérateur**, non sur une capture horodatée par script.
Six points ne sont pas renseignés et ne sont pas déclarés acquis : libellé exact d'enrôlement et valeur
`UV obtenue` ; action sensible positive après enrôlement ; refus de l'OTP seul ; bandeau de limite en
B3 ; arrêt non destructif B8 ; compte réellement utilisé en B5. Détail et script de consolidation :
[S05-6 §4 et §5](S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md).

Ces réserves **ne rouvrent pas** le périmètre S05 et **n'autorisent rien de nouveau**. Elles restent
opposables à toute relecture qui présenterait S05 comme entièrement prouvé au niveau archivé.

## 9. Prochaine action concrète attendue

1. **Confirmer les six points** de [S05-6 §4](S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md) — quelques lignes suffisent.
2. Exécuter le **script de consolidation** fourni avec la livraison : il archive le journal local et rejoue les suites, produisant un `.txt` versionnable.
3. Répondre aux **décisions S06** de la fiche [S06-1](../../Sprint-06/Livrables/S06-1-FICHE-MANDAT-PREREQUIS.md). Aucune implémentation S06 ne démarre avant ces réponses.

**Contrôles effectués pour ce bilan :** relecture des fiches SS-05-4 et SS-05-5 ; consolidation des seules preuves disponibles ; vérification que `Sprint-06/` reste sans livrable ; scan de secrets ; liens relatifs vérifiés. **Limites :** bilan partiel, aucune exécution navigateur, aucune mesure de révocation. **Transmission :** S06 préparé, **non lancé**.

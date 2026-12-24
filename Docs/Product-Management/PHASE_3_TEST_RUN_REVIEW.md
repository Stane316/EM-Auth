# Phase 3 — revue du rapport de suites locales fourni

**Statut :** résultat local reçu et qualifié comme preuve de régression des suites; ce n'est pas une acceptation produit.
**Fichier reçu :** `EM-AUTH-PHASE3-LOCAL-TESTS-20261224-184016.txt` (pièce jointe de l'utilisateur, non recopiée au dépôt).
**Commit testé déclaré :** `a1f4870` sur `arena/b6e9d1a0-em-auth`.
**Runtime déclaré :** Node `v24.14.0`, npm `11.21.2`; `app/node_modules` était présent.

## 1. Résultats déclarés

| Suite | Tests | Réussis | Échecs | Ignorés | Code de sortie |
|---|---:|---:|---:|---:|---:|
| S04 — `npm test` | 26 | 24 | 0 | 2 | 0 |
| S05 — `npm run test:s05` | 51 | 45 | 0 | 6 | 0 |
| S06 — `npm run test:s06` | 71 | 61 | 0 | 10 | 0 |
| Agrégée — `npm run test:all` | 148 | 130 | 0 | 18 | 0 |

Les totaux de l'agrégat correspondent à la somme des trois suites séparées. Conclusion permise : **aucun échec rapporté dans les exécutions locales capturées; 18 cas ont été ignorés**. Les compteurs sont présents dans le rapport malgré le symbole d'information Node affiché avec du mojibake (`Ôä╣`); les nombres et libellés restent lisibles. La sortie ne fournit pas les noms/raisons individuels des 18 skips.

## 2. Portée et limites de la preuve

Le collecteur déclare n'avoir exécuté que les suites Node locales; aucun IdP/API réel, navigateur, Docker, setup, panne ni mutation de compte. Un code de sortie nul et des tests réussis ne valident donc pas les AC qui nécessitent une intégration, un appareil, deux opérateurs réels ou une opération d'exploitation.

Au commit testé, les tests marqués `skip` dans le code couvrent notamment :
- S04 : connexion réelle à Keycloak et contrôle des journaux après un flux réel;
- S05 : intégration au banc/IdP, cérémonie navigateur WebAuthn, facteur physique, séparation humaine et révocation globale hors périmètre;
- S06 : IdP/API/session réels, suspension et rejeu sous mandat, replique/cache absents, panne réelle non autorisée, horloges multiples et seuil d'acceptation métier inconnu.

Cette liste provient des descriptions des cas de test du dépôt à la version indiquée; le rapport utilisateur ne ventilait pas chaque skip. Les 18 skips sont **non exécutés**, pas des réussites ni des échecs fonctionnels. Les histoires demeurent à leur état d'acceptation précédent; aucune n'est déclarée `ACCEPTÉE` par ce rapport.

## 3. Chronologie et provenance

Le rapport inscrit `2026-12-24T18:40:17.4026300+01:00`; sa date civile est le 24 décembre 2026, identique à la date de référence indiquée pour la pièce source. Il n'y a donc pas, sur ces seules dates, de postériorité établie. L'horodatage est conservé tel que reçu, sans normalisation ni explication attribuée au fuseau; l'exécution elle-même n'a pas été rejouée indépendamment dans cette revue.

## 4. Suite recommandée

**Recommandation :** conserver le rapport comme preuve locale de non-régression (130 réussis, 0 échec, 18 ignorés), tout en gardant les essais d'intégration et l'acceptation story `NON EXÉCUTÉS` ou `BLOCKED` selon leurs prérequis. Il n'est pas nécessaire de relancer les quatre suites pour retrouver les compteurs. Si le détail individuel des skips devient nécessaire pour un arbitrage, capturer le journal complet de ces cas en `.txt` expurgé; ne jamais lever un skip de sécurité ou de mandat uniquement pour obtenir un résultat vert.

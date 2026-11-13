# 06 — Audit de cohérence entre les documents

## 1. Cohérence du nom et du périmètre

Le cahier officiel s’intitule EM AUTH et la description `app/package.json` porte `em-auth-app-synthetique`; le BFF, fixtures, bench et cahier visent le laboratoire EM Auth. Les documents produits désignent principalement le projet par EM AUTH/EM Auth. Les occurrences MLOps sont limitées à l’explication du modèle éditorial historique dans 00 et aux sources de transfert. **Pas de confusion fonctionnelle majeure détectée**, mais les sources d’archive d’un autre projet doivent rester présentées uniquement comme provenance, non comme sources produit.

## 2. Cohérence chronologique

| Élément | Dates déclarées dans les sources | Restitution dans les anciens documents | Verdict |
|---|---|---|---|
| Cahier v3 | 01-11-2026 | 00 donne la date et hash exact. | Cohérent. |
| HEAD local / point de départ | 219b91a, 03-11-2026 | 00 identifie HEAD local. | Cohérent avec métadonnées de l’objet; la date système et l’ascendance sont autres questions. |
| Livrables S01/S02 | 04-11-2026 | 01/02 attribuent la date et la réservent dans 00. | Date présente et signalée future relativement à la session. |
| S03/S04/S05 premières preuves | principalement 04–08-11 | 00 signale les dates et distingue poste/sandbox. | L’ordre relatif est décrit, mais pas de timeline complète par commit. |
| S05.6/5.7/5.8, S06.1–6.5 | fichiers/commits 09–12-11; S06 precheck/bilan disent session 03-11 | 05/06 exposent l’incohérence. | Fondamentalement non réconcilié; ne peut être « corrigé » par inférence. |
| Rapport technique déposé | daté 08-11; déclare 47 commits jusqu’au 07/08 | 00 explique qu’il diffère du rapport joint mais ne donne pas l’écart d’historique/branches complet. | Couverture partielle. |
| Rapports court et long | court sans date apparente dans ses pages; long daté 08-11 | 00 les distingue par hash, pages et résultats. | Conforme sur différence de document; juxtaposition chronologique à expliciter davantage. |

La date de référence est le 3 novembre 2026. Les commits d’après le 3 novembre ont des auteurs/committer timestamps du 4 au 12 novembre. Git ne détecte pas un problème de fuseau horaire permettant de tout ramener au 3 novembre; les commits affichent UTC/+01 cohérents avec leurs timestamps déclarés. Il reste possible que la date de session ou certaines données de provenance aient été reportées/synthétiques, mais **aucune preuve indépendante ne permet de choisir**. Le bon statut est `À RÉCONCILIER`, pas « faux » et pas « validé ».

### Problème Git parallèle

`origin/main` (racine `a80a478`, 08-11) est indépendant dans le graphe observable de la racine de branche de travail `219b91a` (03-11). Il n’y a aucun merge-base ni merge commit. Les documents antérieurs signalent une divergence/branche non synchronisée, mais n’expliquent pas cette relation observée des refs. La fiche 08 contient HEAD local et pointe distante, sans donner le résultat `NO_MERGE_BASE`. Une clarification humaine est indispensable avant de présenter une chronologie « branchement puis intégration dans main ».

## 3. Cohérence des statuts fonctionnels à travers les documents

| Sujet | 00 | Fiches sprint | 07–09 | Vérification par sources | Cohérence |
|---|---|---|---|---|---|
| OIDC/BFF réel de laboratoire | Implémenté, preuve poste; session mémoire | 04 décrit connexion et limites | 07/08/09 gardent la limite | `keycloak.mjs`, `server.mjs`, commit `6ba12dd`, preuve S04 poste | Globalement cohérent. Le « réel » vaut pour connexion précise de labo, pas service produit. |
| Session, rôle, révocation | Snapshot rôle expliqué | 04 dit rôle chargé au login; 06 parle mesure future | 08/09 disent S06 non acquis | code `authz.mjs` et `server.mjs`; tests S06 cherchent module absent | Cohérent; renforcer la distinction entre logout local, IdP et jetons. |
| MFA/WebAuthn | Enrôlement capturé sous réserve date | 05 donne l’évolution de preuve | 07/09 distinguent les cas capturés/non testés | code SimpleWebAuthn; 5.7 BLOCKED puis 5.8 `ENROL_OK`/UV true | Cohérent dans le fond; la trace S05.6–5.8 mérite plus de précision. |
| Double contrôle | Simulation par choix de rôles | 05 affirme séparation humaine non démontrée | 07/09 répètent la limite | `s05-lab.mjs` et guides S05 | Cohérent; la formule « double contrôle » seule pourrait être surinterprétée. |
| S06 | modules absents, tests rouges, mesures inconnues | 06 dit BLOCKED | 08/09 dit pas de délai/mesure | `tests-s06/load-s06.mjs` importe `app/lib/lifecycle/*`; aucun chemin de ce nom | Cohérent et techniquement précis. À expliquer que `app/lib/mfa/lifecycle.mjs` est autre scope. |
| Maquette/produit | `code.html` séparé, simulation | — | 07 signale SSR et pas React; 09 ne présente pas les vues comme déjà livrées | maquette externe vs `server.mjs` et `s05-lab.mjs` | Cohérent mais cartographie insuffisante par vue. |
| CI | workflow manuel seul, déclencheurs automatiques retirés | S04 parle blocage de facturation | 08/09 parlent manuel | `.github/workflows/ci.yml`; commits 6b1c808/a246a05/8a0198b | État final cohérent, transition et statut distant non vérifié. |

## 4. Contradictions ou tensions entre documents source et synthèses

### 4.1 Matrice de traçabilité produit et résultats tests

Le rapport technique de 8 novembre note que la matrice 36 exigences marque toujours tout `NON EXÉCUTÉ` alors que des validations partielles S03–S05 existent (p. 7, §4.4). La rétro-documentation mentionne elle aussi ces résultats, mais n’effectue pas une réconciliation exigence-par-exigence; le guide 00 souligne que la matrice S01 est documentaire et que la trace n’est pas une preuve de test. La tension reste donc **ouverte dans les sources produit**; ne pas prétendre que la matrice est mise à jour.

### 4.2 Rapport court et rapport technique

Le rapport court affirme « 90 tests sans aucun échec » et dit que l’essai navigateur WebAuthn reste à jouer. Le rapport technique long distingue des états et compte 81 succès, 0 échec, 9 non exécutés sur 90, et date son état au 8 novembre. Les preuves S05 ultérieures du dépôt ajoutent la déclaration, les captures de blocage puis l’enrôlement réussi. Le guide 00 signale cette différence mais ne fournit pas une grille complète de chaque compteur par environnement. Il faut éviter de dire « les deux rapports sont contradictoires » en bloc : leurs périmètres/dates et disponibilité de preuves diffèrent.

### 4.3 Architecture cible vs code de laboratoire

Le guide 00 distingue expressément React/proxy/stockage persistant/haute disponibilité souhaités du serveur Express SSR, Map en mémoire, API fictive, et profil localhost. Les docs 04/07/08/09 restent compatibles. L’omission concerne le détail des écarts, pas la confusion directe.

### 4.4 S05 retrait vs S06 lifecycle

Le code S05 inclut `app/lib/mfa/lifecycle.mjs` pour retirer un credential/traiter poste partagé. Les tests S06 cherchent modules distincts dans `app/lib/lifecycle/` pour suspension, retrait de rôle, sessions/jetons. Les anciens documents parlent successivement de « retrait d’un facteur » et « retrait/révocation S06 »; la distinction est correcte mais insuffisamment mise en évidence comme homonymie de dossiers et de portée.

## 5. Liens, structure et traçabilité interne

L’audit précédent a validé 11 fichiers de rétro-documentation et aucun lien Markdown local cassé. L’index README renvoie aux bons noms de fichiers dans le dossier précédent. Les références aux sources de sprint sont généralement des liens, mais les assertions ne sont pas munies de commit précis, line range, provenance ou hash pour chaque preuve. Plusieurs références hors dépôt (`code.html`, rapport court, captures originales) ne peuvent pas être ouvertes dans le checkout Git; elles demeurent dans l’espace de pièces jointes de la session.

**État Git des anciens livrables :** ils sont des fichiers non suivis dans le HEAD local, même si leur contenu a été comparé précédemment aux blobs de la pointe distante pour 154 fichiers. Il n’y a pas de commit de documentation rétro dupliqué sur cette branche locale actuelle; la traçabilité d’auteur/version/date des textes produits vient donc du workspace et de l’état de session, pas d’un commit Git local de ces documents.

## 6. Résultats du contrôle de cohérence

- **Cohérence fonctionnelle générale :** plutôt bonne sur les limites, S06, simulations et lab-vs-produit.
- **Cohérence chronologique absolue :** non vérifiable en raison des timestamps futurs et de l’écart de branches.
- **Cohérence des détails par sprint :** partielle; les omissions rendent certains changements impossibles à suivre de bout en bout.
- **Cohérence technique :** largement bonne dans les descriptions majeures, mais clarifier S05 lifecycle vs S06 lifecycle, test suite environnementale et changements CI.
- **Cohérence de traçabilité :** liens présents, chaîne vers commit/preuve insuffisante.

**Verdict cohérence : Partiellement conforme.** Aucun conflit majeur montrant que la rétro-documentation attribue le S06 à une réalisation opérationnelle n’a été trouvé; l’écart principal est l’insuffisance de granularité et la chronologie non résolue.

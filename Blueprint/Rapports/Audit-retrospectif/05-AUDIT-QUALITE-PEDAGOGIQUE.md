# 05 — Audit de la qualité pédagogique

## 1. Verdict

La volonté de parler à un directeur non développeur est visible : le guide 00 définit BFF, IdP, OIDC, CSRF, session, jetons, WebAuthn, UV, tests et statuts; les documents par sprint donnent des synthèses en français; le guide 09 propose une ouverture orale, un déroulé et des réponses aux questions. Cela apporte une **accessibilité d’orientation**.

La progression demandée n’est toutefois pas assurée dans chaque sprint. Les fiches 01–06 compriment plusieurs sous-sprints en 39–48 lignes et utilisent beaucoup d’IDs, de versions, d’acronymes et de noms de fichiers sans exemples ni démonstration des étapes. Les rubriques prescrites « Ce que je peux dire au directeur » et « Ce que je dois absolument comprendre » sont absentes de toutes les fiches de sprint. Le lecteur est renvoyé aux sources et au code pour obtenir les détails qui auraient dû être expliqués.

**Verdict pédagogie : Partiellement conforme.** Le général/FAQ est utilisable pour une première lecture; la documentation des étapes et une présentation technique complète ne sont pas autonomes.

## 2. Vérification des rubriques pédagogiques exigées

Recherche textuelle exacte dans `Blueprint/Rapports/Retro-documentation/` : les expressions « Ce que je peux dire au directeur » et « Ce que je dois absolument comprendre » ne figurent dans aucun document. Les seuls usages de « directeur » sont l’audience du README, l’introduction du guide 00 et les questions du document 09.

| Document / exigence | État | Exemple de constat | Verdict |
|---|---|---|---|
| Fiche S01 : quoi expliquer au directeur / notions maîtrisées | Aucune section dédiée | 01 comporte synthèse, décisions, bilan et sources; ne fait pas l’exercice de reformulation ni la liste de notions. | Non conforme à la rubrique prévue; amélioration P1/P2. |
| Fiche S02 | Aucune section dédiée | 02 emploie G1/G2, D1–D4 et juridique sans exemple accessible de décision. | Non conforme à la rubrique prévue. |
| Fiche S03 | Aucune section dédiée | 03 distingue Docker/CI/T-10 mais n’explique pas en séquence comment diagnostiquer le test ni ce que représente un conteneur. | Non conforme à la rubrique prévue. |
| Fiche S04 | Aucune section dédiée | 04 explique BFF/PKCE en général mais ne permet pas de raconter une connexion précise du navigateur au callback. | Non conforme à la rubrique prévue. |
| Fiche S05 | Aucune section dédiée | 05 emploie UV, RP ID, challenge, WebAuthn, R5 sans lexique local/exemple du flux. | Non conforme à la rubrique prévue. |
| Fiche S06 | Aucune section dédiée | 06 est exacte sur BLOCKED/INCONNU mais T0–T4, access/refresh token et cibles ne sont pas expliqués par analogie ou chronologie d’événements. | Non conforme à la rubrique prévue. |
| Document 09 de présentation | Remplacement partiel, pas équivalent | FAQ répond à plusieurs questions; aucune section « comprendre absolument » ni contrôle du niveau de compréhension. | Partiel. |

## 3. Concepts techniques : explication accessible vs. mémorisation d’acronymes

Le glossaire général couvre des notions très utiles, avec une bonne distinction identité/droits, rôle de l’IdP, cookie/session et double/simulation. Il ne remplace pas une explication contextualisée dans la fiche qui introduit le concept. Des termes récurrents restent insuffisamment expliqués ou sans exemple concret :

- **Code + PKCE / state / nonce / callback** : besoin de raconter la redirection et le retour, qui garde le secret PKCE, et ce que bloque chaque validation.
- **JWKS / issuer / audience / signature / claims** : les documents les nomment, sans illustrer un jeton fictif ni les conséquences d’une mauvaise valeur.
- **Cookie opaque / CSRF / SameSite / HttpOnly** : les propriétés sont listées, sans scénario concret d’une requête autorisée/refusée ou distinction entre CSRF et contrôle d’accès.
- **WebAuthn / challenge / RP ID / origin / UV** : le flux capturé est mentionné, mais pas expliqué en étapes et avec un schéma d’acteurs (site, navigateur, authentificateur). Le terme biométrie doit être nuancé : le serveur vérifie une assertion, il n’a pas preuve d’avoir reçu une empreinte ou image du visage.
- **JWT access / refresh / session** : ils ne sont pas interchangeables; l’ancienne doc l’indique par fragments, mais sans exemple pédagogique S06 de ce qui reste utilisable après retrait.
- **Test-first rouge/vert/SKIP/BLOCKED** : 00 définit les catégories, mais les fiches n’illustrent pas suffisamment pourquoi un échec attendu n’est pas un bug et pourquoi un SKIP n’est jamais un succès.
- **Docker/Compose, volume, digest, CI, runner/branch protection** : termes repris sans explication graduée pour le directeur; le risque du volume PostgreSQL 18 est énoncé sans diagramme d’un conteneur vs données persistantes.
- **RPO/RTO/SLO/TCO/AAL, RP ID, SSR, API** : présents ou évoqués, pas systématiquement développés dans le document qui les emploie.

## 4. Progression pédagogique constatée

| Étape attendue | Présence dans documents précédents | Commentaire |
|---|---|---|
| 1. Contexte et besoin | Présent dans le README / 00 et le guide oral 09 | Le problème métier est résumé, mais le cahier et les parcours utilisateur ne sont pas reliés à chaque sous-sprint. |
| 2. Concepts nécessaires | Glossaire 00, partiel | Il n’est pas répété au bon endroit, certains termes ou relations manquent. |
| 3. Solution retenue | Schéma de haut niveau 00, descriptions 04–07 | La solution cible et le laboratoire sont distingués; les choix de chaque phase ne sont pas narrés. |
| 4. Fonctionnement | Partiel | Résumé OIDC/WebAuthn; flux de séquence et erreurs par étape manquent. |
| 5. Implémentation | Faible | Peu de modules/routes, commits, fixtures et mécanismes concrets sont expliqués dans les synthèses par sprint. |
| 6. Résultats obtenus | Présent en compteurs/statuts | Les provenances sont parfois indiquées; première observation rouge et corrections intermédiaires souvent absentes. |
| 7. Limites/perspectives | Bon au niveau des grandes réserves | 06 et 08 sont prudents; roadmap n’est pas reliée précisément aux critères d’acceptation officiels. |

## 5. Accessibilité visuelle et exemples

Les schémas de 00 sont textuels et clairs; les tables de statut sont faciles à scanner. Les documents n’offrent pas de scénario illustré de bout en bout (ex. un compte fictif `alice` se connecte puis demande `/api/notes`; quel composant répond et quelle preuve établit le résultat?). Ils n’ont pas de petits encadrés « image mentale », « ce que cela ne signifie pas » ou glossaire par sprint. Un lecteur peut retenir les conclusions mais n’apprend pas suffisamment le fonctionnement.

Le document 09 contient des réponses préparatoires adaptées, notamment « pas un produit déployable », « l’enrôlement est capturé mais pas toute la politique », et « S06 non mesuré ». C’est le meilleur support oral, mais il ne pallie pas les lacunes pédagogiques de S01–S06.

## 6. Recommandations de pédagogie (sans correction exécutée)

Pour chacune des six fiches, une phase ultérieure devrait ajouter les deux rubriques demandées, puis :

1. reformuler l’objectif en une phrase non technique;
2. définir 3–6 termes du sprint au moment où ils arrivent;
3. inclure une séquence ou un schéma annoté;
4. montrer un exemple fictif positif et un négatif;
5. lier le résultat à son test, sa preuve, son environnement et son niveau;
6. donner un « discours directeur » sans acronyme inutile et une liste de points que le présentateur doit réellement maîtriser;
7. terminer par une phrase « ce que cela ne prouve pas ».

Pour le guide 09, ajouter après autorisation seulement une fiche opératoire séparée, avec prérequis, commande vérifiée, résultat attendu, arrêt sûr, repli statique par captures, et classification simulé/réel. Ne pas inventer des commandes à partir des commentaires de commit.

**Axe pédagogique : Partiellement conforme — valeur de synthèse, profondeur d’apprentissage insuffisante.**

# 14 — Second audit documentaire — Phase 6

## Mandat et indépendance du contrôle

Ce contrôle réapplique la grille des audits initiaux et du plan de remédiation aux **11 livrables initiaux** de `Retro-documentation/` (README, 00–09), à l’annexe de mapping 22 vues et aux matrices/contrôles 11–13. Les documents 01–10 de l’audit initial restent le **référentiel historique des constats de départ**, pas le verdict courant après correction. La décision globale est séparée dans [16 — Décision de clôture](16-DECISION-CLOTURE-DOCUMENTAIRE.md); les statuts détaillés sont dans [15 — Matrice finale](15-MATRICE-CONFORMITE-FINALE.md).

La méthode est une **seconde réapplication distincte de la grille**, avec contrôles statiques reproductibles, comparaison des sources et livrables, vérification des liens selon `github-slugger`, et relecture des rubriques, matrices, statuts et limites. Il s’agit d’un contrôle documentaire attribué à l’Assistant Arena, **pas d’une contre-signature ni d’un audit effectué par une seconde personne indépendante**. Les sources dont la provenance est inconnue restent non vérifiables. Aucun test applicatif, poste, navigateur, CI, serveur, endpoint ou service externe n’a été exécuté.

## Conclusion exécutive — défauts gardés visibles

**Résultat global : PARTIELLEMENT CONFORME; clôture documentaire finale non recommandée à ce stade.** Des exigences de remédiation ont bien été satisfaites : les 32 unités sont inscrites dans une matrice, les deux rubriques pédagogiques figurent dans chacune des six fiches de sprint, le mapping traite les 22 vues, la roadmap fait le lien S01–S12, et le guide 09 privilégie le parcours statique sans inventer de résultat live. Ces conformités circonscrites ne lèvent pas les décisions P0 de provenance ni les réserves de preuve.

Deux P0 requièrent une réponse humaine/source :

1. **P0 — Chronologie réelle :** les horodatages d’artefacts et commits du 4–12 novembre 2026 restent en tension avec la date de référence `2026-11-03`; en particulier, la preuve S06.3 porte `2026-11-09T12:43:18Z` alors que le précheck dit faire foi au `2026-11-03`. L’audit conserve les dates déclarées et ne peut pas décider laquelle est erronée.
2. **P0 — Lignée `main` :** la note de branche nomme `219b91a` comme base historique, tandis que les refs observées `origin/main` et la branche de travail n’ont pas de merge-base commun. Aucune ascendance, fusion ou intention de déplacement de `main` ne peut être inventée.

Écarts P1 ouverts : 113 occurrences de cibles locales absentes demeurent dans les Markdown primaires S01–S06 (26/19/16/17/17/18). Les liens vers les dossiers d’origine/candidats historiques et les modèles absents sont qualifiés dans la matrice 12, sans substitution silencieuse. La consultation exhaustive des sources par l’auteur initial ne peut pas être prouvée; la revue sémantique ligne à ligne de tous les diffs Git n’a pas été effectuée. Ces limites empêchent de qualifier l’ensemble de « référence exhaustive ».

## Reprise de la grille initiale

La matrice 15 marque **chaque critère** `CONFORME`, `PARTIEL`, `NON CONFORME` ou `NON VÉRIFIABLE`, et fournit une référence précise. Les changements majeurs de statut par rapport à l’audit initial sont :

- A-03 / R-04 — couverture sous-sprint : **conforme pour la couverture et la traçabilité des 32 unités** dans l’annexe 11; fidélité complète des sources et consultation de l’auteur initial : **partielle/non vérifiable**, pas « toutes les sources lues ».
- A-05 / R-06 — rubriques pédagogiques : les deux rubriques sont présentes dans S01–S06 et les contenus sont spécifiques à chaque sprint (**conforme sur l’exigence formelle**); l’autonomie pédagogique complète reste **partielle**.
- A-06 / R-07 — maquette : les 22 IDs sont distincts, avec événements simulés, liens au code/à l’absence, preuve et formulation sûre (**conforme au mapping demandé**); source HTML hors Git et exécution navigateur restent non vérifiables/non exécutées.
- A-07 / R-08 — démonstration : le parcours statique, commandes de consultation et statuts `NON TESTÉ` sont explicites (**conforme au mandat documentaire**). Cela ne certifie pas une démonstration live, qui est exclue sans autorisation distincte.
- R-09 — roadmap : douze lignes S01–S12 reliées aux exigences candidates, portes, dépendances, sorties, état et décideur (**conforme comme plan proposé**); aucune approbation n’est constatée.
- A-01/A-02 — dates et refs Git : **non vérifiables, P0 ouverts**; l’écriture plus précise des réserves ne résout pas les faits eux-mêmes.

### Résultat de navigation — correction apportée pendant le second audit

Le contrôle final porte sur les **30 Markdown** des deux dossiers Rapport, après ajout des livrables 14–17 : **399 liens relatifs**, avec **0 destination absente**. Le contrôle des ancres a été fait avec `github-slugger@2.0.0`, afin de suivre les slugs Unicode réellement produits par ce générateur.

Ce test a révélé un défaut du contrôle Phase 5 : son script translitté les accents en ASCII et a donc accepté à tort neuf ancres. Les liens concernés étaient six références des fiches S01–S06 vers §3 de 00, deux références de l’audit 08 (vers 02 §3 et 01 §3) et une référence de l’audit 11 vers 02 §3. **Les neuf liens ont été corrigés** pour correspondre aux ancres générées. Après correction et ajout des livrables Phase 6 : **13 ancres Markdown contrôlées, 0 ancre non résolue** sur les 30 fichiers finaux. Cette constatation est ajoutée au rapport Phase 5 pour garder visible la limite de sa première vérification.

Contrôle séparé des sources de sprint : 85 Markdown S01–S06, 636 cibles relatives, **113 occurrences absentes**, réparties S01 26, S02 19, S03 16, S04 17, S05 17, S06 18. Ces références primaires historiques ne sont pas réécrites pendant ce second audit; elles sont conservées comme écart de navigation et de provenance, non converties en absence de preuve technique.

## Contrôle de portée et de preuve

Les corrections de Phase 5/6 sont limitées à des documents de rapport, index et renvois Markdown. Au snapshot de contrôle, les modifications ne touchent ni code, configuration, workflow, dépendance/lockfile, livrable primaire S01–S06, capture, preuve ou pièce source. Le seul contrôle fonctionnel est explicitement **NON EXÉCUTÉ**. Les résultats repris de preuves historiques restent attribués à leur environnement et à leur source; aucun résultat laboratoire n’est transposé en production.

La matrice finale marque séparément « existence/couverture dans la documentation », « fidélité à la preuve » et « vérifiabilité ». Une entrée présente dans la matrice 11 ne signifie pas que l’activité a été exécutée, que la source historique a une provenance validée, ou que l’auteur original l’a consultée en totalité.

## Recommandations explicites

1. **Avant clôture historique :** obtenir du propriétaire des pièces une réponse datée sur la référence temporelle, le contexte des dates postérieures et la discordance S06.3/précheck. Sans réponse, garder P0 `NON VÉRIFIABLE` et la documentation provisoire.
2. **Avant toute affirmation d’ascendance Git :** faire confirmer par le propriétaire du dépôt la ref `main` attendue et la relation voulue avec `219b91a`; ne pas merger, rebaser ou déplacer de ref sur la base de ce rapport.
3. **Sources historiques :** garder les 27 candidats homonymes `INCONNUS`, les deux modèles DOCX/PDF `ABSENTS`, l’archive voisine `INCONNUE` et `code.html` hors dépôt. Ne remplacer un lien qu’après preuve d’identité/version.
4. **Sources S01–S06 :** les 113 liens primaires absents peuvent être réconciliés dans une passe documentaire autorisée, en conservant les chemins historiques comme alias/absence et sans modifier les preuves sources.
5. **Traçabilité Git :** ajouter à terme des références de diff plus fines pour les écarts P1/P2 si l’objectif est un dossier de détail historique. Ne pas prétendre que la matrice 11 constitue une revue ligne à ligne des 54 patches.
6. **Ne pas exécuter le runbook live** sans mandat séparé; conserver le chemin statique et les mentions `NON TESTÉ`.

## Portée de la décision

Ce second contrôle peut être considéré comme **effectué** et ses livrables remis. Il ne recommande pas de déclarer close la documentation comme référence historique/technique fiable tant que les P0 humains restent ouverts. La décision de clôture correspondante est explicitée en document 16; aucune approbation humaine n’est présumée.

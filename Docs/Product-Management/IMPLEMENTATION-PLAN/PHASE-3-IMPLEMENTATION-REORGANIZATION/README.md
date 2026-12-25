# Phase 3 — Nouvelle organisation des implémentations

## Statut

**Proposition structurée, non exécutée.** Ce dossier réorganise les capacités de Phase 2 en 10 livraisons fonctionnelles. Il ne modifie ni les identifiants/textes du backlog, ni les AC, ni les R01–R14 existants; il ne démarre pas de sprint, n’autorise aucune opération cible et n’affirme aucune acceptation.

La séquence précédente E00/I01–I07 reste une base de comparaison. La Phase 3 introduit des IDs `IMP-01`…`IMP-10` plus précis, notamment en scindant l’exploitation (incident/support vs continuité/SLI) et en isolant la chaîne logicielle comme garde transversale. Les Rxx sont conservés pour ne pas perdre la planification déjà traçable.

## Livrables

- [`IMPLEMENTATION-FICHES.md`](IMPLEMENTATION-FICHES.md) — fiche complète des 10 implémentations avec tous les éléments obligatoires : domaine, objectif, problème, capacités, epics, stories exactes, IDs AC, historique récupérable, dépendances, risques, sprints, démonstration, clôture et réemploi technique.
- [`IMPLEMENTATION-CATALOG.csv`](IMPLEMENTATION-CATALOG.csv) — mêmes fiches en format filtrable, avec références historiques et justification du séquencement.
- [`IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md`](IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md) — ordre proposé, dépendances fonctionnelles/techniques, graphe, réutilisation et conditions d’ajustement.
- [`CAPABILITY-IMPLEMENTATION-CROSSWALK.csv`](CAPABILITY-IMPLEMENTATION-CROSSWALK.csv) — 24 capacités CF → IMP → epics/stories/AC → Rxx et démo.
- [`AC-IMPLEMENTATION-CROSSWALK.csv`](AC-IMPLEMENTATION-CROSSWALK.csv) — 66 AC conservés individuellement, chacun affecté à une seule IMP candidate, avec incrément, préparation de test, parcours, historique et statut source.
- [`COVERAGE-AND-DECISIONS.md`](COVERAGE-AND-DECISIONS.md) — répartition complète story/AC et arbitrages de découpage.

## Résumé des 10 implémentations proposées

| ID | Résultat fonctionnel | Capacité / périmètre | Rxx | AC |
|---|---|---|---|---:|
| IMP-01 | Périmètre de l’application et traitement des données qualifiés, demande minimisée dirigée au bon responsable | CF-01, CF-18, CF-19 | R01, R07 | 6 |
| IMP-02 | Chaque build/dépendance contrôlé et versionné; réévaluation après mise à jour | CF-24 | R02 + contrôle transversal | 2 |
| IMP-03 | Identité, ordre d’accès, rôles et audit gouvernés | CF-02, CF-03, CF-04 | R03, partie R12 | 8 |
| IMP-04 | Connexion fédérée, accès de la ressource et session locale vérifiables | CF-05, CF-06, CF-07 | R04–R05 | 11 |
| IMP-05 | Actions sensibles protégées et récupération sans contournement; urgence décidée | CF-08, CF-09, CF-10 | R06, R08, partie R12 | 12* |
| IMP-06 | Suspension et retrait mesurés par cible; action refusée si état nécessaire inconnu | CF-11, CF-12, CF-13 | R10–R11 | 11 |
| IMP-07 | Parcours français/accessibles et usage sûr sur poste partagé | CF-20, CF-21 | R09 | 4 |
| IMP-08 | Incident et assistance acheminés vers un relais habilité | CF-14, CF-16 | partie R13 | 4 |
| IMP-09 | Reprise après sauvegarde sans réactivation d’accès et objectifs de service convenus | CF-15, CF-17 | partie R13 | 4 |
| IMP-10 | Export sous mandat réconcilié et comparaison économique équivalente avant engagement | CF-22, CF-23 | R14 | 4 |

\* US-012 contribue 2 AC **conditionnels** : ils ne disparaissent pas; l’applicabilité doit être tranchée et motivée par l’autorité compétente.

## Contrôle de couverture et choix de découpage

- 8 epics, 29 stories, 66 AC; **66/66 AC affectés une seule fois** à une IMP proposée. Toutes les stories restent intactes dans le backlog et sont listées sous leur titre exact.
- Les capacités CF sont regroupées dans des domaines d’implémentation compréhensibles, pas sous forme de couches techniques (API, base, écran).
- Les regroupements restent à frontières vérifiables : connexion ≠ autorisation; récupération ≠ session; suspension ≠ révocation par cible; sondes ≠ verdict global; support/incident ≠ restauration/objectif de service; export ≠ étude TCO.
- IMP-08 et IMP-09 partagent R13 mais ont des propriétaires, préconditions et démonstrations distincts. IMP-02 a seulement deux AC car le cycle de chaîne logicielle est un contrôle mainteneur récurrent sur chaque build/update, pas une mini-feature ponctuelle.
- IMP-07 est un incrément UX/sécurité cohérent mais la conception inclusive débute dès IMP-04/05; sa clôture ne peut précéder l’existence d’une interface réelle à tester.
- Les associations `IMP ↔ Rxx` sont des correspondances proposées. Un Rxx peut contribuer à plusieurs IMP; aucun Rxx n’est relancé ou renommé.

## Architecture et preuve

Réutiliser là où cela réduit le risque : BFF/OIDC/session/CSRF/authz S04; logique WebAuthn et MFA S05; modèles de cycle de vie S06; lockfiles, workflow CI, guides de données et d’exploitation. La fiche précise les limites : l’API `/api/notes` est synthétique, les modules S05/S06 ont doubles/simulations, le stockage BFF est en mémoire et aucune app métier/console admin cible n’est identifiée.

La sortie attendue de chaque IMP est un scénario lisible par un tiers, relié à ses AC, exécuté au niveau requis sur cible identifiée, avec cas négatifs, retour/rollback lorsqu’il y a mutation, preuves datées et limites. Une référence historique ou un test de modèle n’est jamais un PASS actuel ni une acceptation.

## Validation documentaire

Contrôles : 10 IMP, couverture de 24 capacités, 29 titres US exacts, 66 AC exacts et uniques, 66 affectations individuelles, liens locaux et absence de changement d’AC. `git diff --check` est exécuté. **Aucun test produit n’est lancé**, car la Phase 3 porte sur l’organisation et la planification.

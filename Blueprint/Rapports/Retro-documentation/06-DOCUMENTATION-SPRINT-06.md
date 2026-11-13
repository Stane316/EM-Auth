# 06 — Sprint 06 : retrait, révocation et mesure du dernier accès

## Synthèse exécutive

S06 cherche à mesurer le délai entre un retrait/suspension et le dernier accès encore accepté, sur des cibles synthétiques distinctes. Le contrat limite l’observation à C1 (session BFF) et C3 (Keycloak), avec C4 (`/api/notes`) comme conséquence de C1. Il prévoit un compte dédié `revoke-target.lab`, aucun seuil préalable, et les règles `NON OBSERVÉ = INCONNU` et panne d’environnement = `BLOCKED`.

Le comportement S06 n’est pas implémenté dans le code observé : les modules lifecycle attendus par les tests sont absents. L’exécution réelle S06.4 est déclarée **BLOCKED** dans le précheck : aucun IdP, DB, BFF/API accessible, aucun compte cible vérifiable et aucune dépendance applicative installée. Il n’y a donc **aucune mesure t0–t4** et aucun délai de révocation mesuré. Le bilan S06.5 est provisoire/incomplet, pas une clôture réussie.

## Mandat et périmètre

Les sources sont le [mandat S06.1](../../Sprints/Sprint-06/Livrables/S06-1-FICHE-MANDAT-PREREQUIS.md), les [décisions et contrat de mesure S06.2](../../Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md), le [catalogue de tests S06.3](../../Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md), le [précheck S06.4](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt) et le [bilan relais provisoire S06.5](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-5-BILAN-RELAIS-PROVISOIRE.md).

Périmètre autorisé : labo localhost synthétique ; cible dédiée `revoke-target.lab` ; suspension réversible, retrait de rôle et révocation de sessions/jetons selon le contrat. Les comptes S05 et l’administrateur restent intouchables. L’extension de mandat exclut toute panne provoquée ; aucun essai destructif ou sur tiers/production n’est autorisé par ces pièces.

## Mesure visée et langage

Le contrat détermine le dernier refus observable sur chaque cible, sans inventer un seuil d’acceptation avant mesure. Les cibles ne sont pas fusionnées : C1 est l’état de session BFF, C3 l’état côté IdP ; C4 est une ressource dépendante du BFF et non une cible indépendante. Les jetons d’accès et de renouvellement ont des comportements distincts : supprimer une session locale ne révoque pas automatiquement une session IdP ou un jeton déjà émis.

- `PASS` est réservé à une assertion effectivement vérifiée dans l’environnement autorisé.
- `INCONNU / NON OBSERVÉ` signifie qu’aucune observation ne permet de déterminer l’état.
- `BLOCKED` décrit une précondition absente ou un environnement indisponible ; ce n’est pas un refus fonctionnel.
- Un chiffre de délai nécessite des événements horodatés et des sondes réellement exécutées. Les intervalles décrits dans le contrat sont un protocole proposé, pas des observations.

## État du code et tests

Le catalogue S06-first, les fixtures (`app/fixtures/s06-contract.json`, `s06-scenarios.json`) et les tests sont présents. Dans le checkout observé, les modules `app/lib/lifecycle/` attendus sont absents ; aucun code métier ne réalise le nouveau cycle de vie. Le test-first S06 échoue sur des comportements manquants.

Rejeu des tests de doubles consigné dans l’audit : **67 tests, 26 réussis, 31 échecs fonctionnels attendus, 10 ignorés**. Cette suite teste des assertions préparées ; son rouge confirme que les comportements attendus ne sont pas implémentés, pas que Keycloak ou une API réelle ont refusé l’accès. Les échecs ne doivent pas être appelés « incident de révocation en production ».

## Précheck et mesures

Le précheck S06.4 constate Docker/Podman absents, aucune écoute sur les ports locaux de PostgreSQL, Keycloak ou BFF/API, `app/node_modules` absent, modules lifecycle absents et compte `revoke-target.lab` non créé/vérifiable dans cet environnement. Aucune installation, démarrage, requête applicative, création/suspension de compte, retrait de rôle, révocation, rejeu de jeton, panne ou mesure n’a été effectuée lors du précheck.

| Cible | Dernière acceptation observée | Premier refus stable | Délai |
|---|---|---|---|
| C1 — session BFF | Aucune | Aucun | **INCONNU** |
| C3 — IdP | Aucune | Aucun | **INCONNU** |
| C4 — `/api/notes` | Aucune | Aucun | **INCONNU** |
| C2 — access/refresh tokens | Aucun jeton manipulé/observé | Aucun | **INCONNU** |
| t0–t4 | Aucune mesure | — | **Non mesuré** |

Le résultat de test-first archivé indique un horodatage du 9 novembre, alors que le précheck donne le 3 novembre comme date faisant autorité. Le précheck le juge chronologiquement incohérent et ne le valide pas comme preuve temporelle. Cette rétrospective conserve les deux constats au lieu de choisir arbitrairement une chronologie.

## Bilan et suite

**État prudent :** tests-first préparés et exécutés dans l’audit avec rouge dû au code manquant ; opération réelle BLOCKED ; aucune performance ou délai d’invalidation démontré ; bilan relais provisoire.

Pour reprendre, il faut d’abord réconcilier les dates des pièces, rendre disponible un environnement de labo autorisé et reproductible (services, dépendances, ports locaux), confirmer l’état de la cible dédiée et suivre le protocole de mesure approuvé. Toute extension au-delà du mandat, notamment essai de panne, nécessite une autorisation distincte. Voir aussi le [guide de déblocage S06.4](../../Sprints/Sprint-06/Livrables-S06-4-5/GUIDE-DEBLOCAGE-S06-4.md).

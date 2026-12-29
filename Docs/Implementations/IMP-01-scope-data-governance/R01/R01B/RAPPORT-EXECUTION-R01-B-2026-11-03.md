# Rapport d’exécution — R01-B

**Date :** 2026-11-03 UTC
**Unité :** IMP-01 / R01 / R01-B — Recenser les entrées, routes, API et chemins directs
**Branche :** `arena/b6e9d1a0-em-auth`
**Commit de départ :** `58f5993d2a6bf03b5a5a65d699e8b9fa8ff9c470` (workspace propre au début de l’exécution)
**Scénario :** `EMAUTH-SYNTH-WEB-01`, local et synthétique seulement
**Résultat de réalisation :** `RÉALISÉE` pour l’inventaire statique des routes présentes et la déclaration des limites/hors-couverture de ce dépôt.
**AC-US001-02 :** `NON EXÉCUTÉ` au registre canonique / `NON ACCEPTÉ`; aucune application cliente réelle ni ingress n’a été revue.

## 1. Préflight et mandat appliqué

La demande explicite du porteur est d’implémenter R01-B après R01-A. R01-A est réalisée pour le cadrage du laboratoire au rapport `R01A/RAPPORT-EXECUTION-R01-A-2026-11-03.md`; l’AC-US001-01 n’est pas accepté. Le périmètre R01-B est ici borné aux sources synthétiques en lecture dans `app/`, aux fixtures, à la classification des chemins connus/inconnus et aux tests locaux déjà présents.

Aucune route n’a été appelée contre un service externe, aucune exploration d’hôte réel n’a eu lieu, aucune cible cliente n’a été nommée, aucun secret/donnée réelle n’a été utilisé. Aucun code produit n’a été modifié : l’observable de cette sous-phase est une qualification documentaire des routes et limites, et non un changement comportemental.

Sources d’autorité consultées pour le besoin et les statuts : `WORKFLOW_DE_TRAVAIL.md`; masters IMP-01/R01; backlog US-001, registre de statut, registre d’acceptation et baseline; crosswalk AC, trace R01-B, guide `US-001.md`, stratégie de vérification et matrice Phase 6. AC-US001-02 est bien l’AC primaire de R01-B. Les sources `Blueprint/` ont été traitées comme références historiques uniquement.

## 2. Inventaire obtenu

L’inspection statique des déclarations Express a trouvé **25 handlers explicites** : 7 dans `app/server.mjs` et 18 dans `app/lab/s05-lab.mjs`. Le détail par méthode, chemin, contrôle apparent, owner agrégé, source et classification se trouve dans [`MATRICE-SURFACES-R01-B-2026-11-03.md`](MATRICE-SURFACES-R01-B-2026-11-03.md).

Constats déterminants :

- Le BFF n’expose qu’une ressource fictive d’API principale `/api/notes`; `app/lib/authz.mjs` ne définit une politique que pour cette ressource (`reader` en lecture, `writer` en écriture; refus des ressource/actions inconnues).
- Le BFF a des handlers de connexion/callback/logout et d’émission CSRF; l’inventaire statique ne remplace pas un test d’intégration OIDC réel.
- Les routes `/lab/*` sont le laboratoire MFA. Elles utilisent leur propre cookie `emauth_lab_sid` et un sélecteur de rôles explicitement simulé, distinct du cookie de session OIDC BFF.
- **`POST /lab/session/ouvrir`** permet de choisir un rôle fictif sans session préalable ni CSRF; **`GET /lab/journal`** n’impose pas de session et sert les événements du laboratoire. Ces chemins directs sont explicitement marqués **hors couverture** d’une véritable frontière d’authentification.
- La fixture `app/fixtures/s05-routes.json` décrit 7 écrans synthétiques, mais n’est pas un inventaire exhaustif des API/handlers. Elle omet notamment la majorité des endpoints `/lab/api/*` et les ressources JavaScript.
- Aucun reverse proxy, ingress, routeur frontal ou registre de routes de RP cliente n’a été trouvé dans le périmètre de fichiers inspecté. Chemins non listés, autres méthodes, aliases, paramètres, hôtes/ports et comportement effectif des voies non configurées demeurent `INCONNU` et hors couverture.
- Le code lie le serveur à `127.0.0.1` par défaut, avec `EMAUTH_HOST` configurable; aucune variante d’exposition n’a été vérifiée.

Owner : le porteur s’est déclaré owner métier, applicatif et technique d’EM AUTH le 2026-11-03, selon R01-A. Les sources ne donnent pas une allocation individuelle distincte de propriétaire pour chaque endpoint; la matrice l’indique sans inventer de responsables de routes.

## 3. Vérifications exécutées

Les commandes exécutées depuis la racine du dépôt :

| Commande | Résultat | Niveau et limite |
|---|---|---|
| `rg -n '^\s*(router|app)\.(get|post|put|patch|delete|all)\(' app/server.mjs app/lab/s05-lab.mjs` | 25 handlers déclarés répertoriés : 7 BFF, 18 labo. | Inspection statique; ne découvre pas une route générée par configuration externe et ne prouve pas l’accès effectif de chaque URI. |
| Contrôle Python ponctuel d’extraction des déclarations statiques + comparaison avec les cellules méthode/chemin de la matrice | 25 handlers, 25 lignes de matrice, 0 manquant, 0 en trop. | Extraction regex limitée aux déclarations littérales dans les deux fichiers; ne découvre pas les routes dynamiques ou externes. |
| `node --test app/tests/04-authz-dependency.test.mjs` | 2 tests, 2 réussis, 0 échec, 0 ignoré. | Tests logiques avec doubles pour l’autorisation de la ressource fictive et un échec IdP injecté; pas un inventaire HTTP exhaustif. |
| `node --test app/tests/07-http-security-boundaries.test.mjs` | 2 tests, 2 réussis, 0 échec, 0 ignoré. | Serveur HTTP local pour cookie malformé et callback OIDC lié au navigateur/rejeu; adaptateurs OIDC doublés, aucune intégration réelle. |
| `git diff --check` | PASS sur la livraison documentaire. | Hygiène du diff uniquement. |
| `python scripts/phase5/check_phase5_plan.py` | PASS statique : 14 sprints, 43 sous-phases et 66/66 AC primaires; liens/sources vérifiés. | Contrôle de structure Phase 5 uniquement, ni preuve d’exécution produit ni acceptation d’AC. |

Aucun lancement du banc Docker/Keycloak, test navigateur, balayage de routes, essai de proxy ni requête sur une cible externe n’a été effectué. Les deux suites ciblées ne vérifient pas tous les 25 handlers individuellement.

## 4. AC et statut

AC-US001-02 demande qu’un chemin direct non maîtrisé soit déclaré hors couverture et que l’application ne soit pas présentée comme entièrement protégée. La matrice répond à cet observable documentaire pour le scénario limité : les deux chemins directs sans contrôle d’authentification réel sont marqués hors couverture, et le rapport ne revendique pas une protection globale.

Cette revue n’est ni une approbation indépendante de l’inventaire d’une application candidate réelle, ni une vérification de ses chemins directs. Elle ne permet donc pas de promouvoir le statut canonique. **AC-US001-02 demeure `NON EXÉCUTÉ` / `NON ACCEPTÉ`** dans les registres; aucun backlog, AC, registre canonique d’acceptation ou statut produit canonique n’a été modifié.

| Élément | Réalisation de cette tranche | Vérification / acceptation |
|---|---|---|
| R01-B — inventaire documentaire local | `RÉALISÉE` pour les 25 handlers explicitement présents et leurs limites | Matrice statique, synthétique et bornée; chemins inconnus explicités |
| AC-US001-02 | Observable « hors couverture / pas de claim global » documenté pour le laboratoire | `NON EXÉCUTÉ` au registre canonique; `NON ACCEPTÉ` |
| Routes d’une RP cliente / ingress réel | `INCONNU`, hors périmètre | `NON EXÉCUTÉ`; aucune couverture revendiquée |

## 5. Livrables et condition d’arrêt

- Matrice de routes : `MATRICE-SURFACES-R01-B-2026-11-03.md`.
- Présent rapport : `RAPPORT-EXECUTION-R01-B-2026-11-03.md`.
- Prompt et index R01-B actualisés pour refléter l’exécution et pointer vers ces résultats.

R01-B s’arrête ici. R01-C n’est pas démarrée automatiquement. La matrice est un inventaire du laboratoire synthétique, pas une revue approuvée des routes d’un client, ni une attestation qu’EM AUTH protège intégralement une application.

# Rapport d’exécution — R01-A

**Date d’exécution :** 2026-11-03 UTC
**Unité :** IMP-01 / R01 / R01-A — Désigner la cible, son propriétaire et les frontières de mandat
**Branche :** `arena/b6e9d1a0-em-auth`
**Commit d’entrée :** `af29e746d0905f71589e823b4b853acb749f1c21` (égal à `origin/arena/b6e9d1a0-em-auth` au contrôle d’entrée)
**Conclusion de réalisation :** `RÉALISÉE` pour le cadrage borné du produit EM AUTH et du scénario local synthétique.
**AC-US001-01 :** vérification de l’AC `NON EXÉCUTÉE` pour l’inventaire complet et approuvé qu’il exige; acceptation `NON ACCEPTÉE`.
**Portée :** documentaire et tests locaux existants, uniquement sur le checkout et les fixtures synthétiques; aucune cible cliente réelle.

## 1. Autorité et portée réellement appliquées

Le porteur a demandé l’exécution complète de R01-A, a validé les recommandations de route et accordé les autorisations requises dans leur périmètre. Les autorisations appliquées ici couvrent l’inspection du dépôt, les documents de cadrage et les tests locaux existants sur données synthétiques. Elles ne sont pas étendues à un client, à un système tiers, à des données réelles, à une dépense, à un déploiement ou à une décision d’acceptation d’AC.

L’implémentation de R01-A est un livrable de cadrage et de frontières, non une demande de changement fonctionnel. Aucun code produit n’a été modifié : la sous-phase ne requiert pas de modifier `/api/notes` ou de créer une application cliente pour remplir son objet. La ressource demeure explicitement une ressource fictive du BFF de laboratoire.

## 2. Cible, propriétaire et limites établis

### Produit EM AUTH

- **Produit :** EM AUTH, produit réel en construction; première version Web, évolution mobile ultérieure, selon les précisions du porteur et le cahier officiel référencé dans la fiche de cadrage.
- **Propriétaire/owner métier, applicatif et technique :** le porteur s’est désigné pour ces rôles dans sa déclaration du 2026-11-03. Cette attribution est une déclaration datée du porteur, pas une preuve d’attribution de rôles dans une organisation cliente.
- **Audit global :** le porteur indique que le directeur le réalisera à un stade avancé/final. Aucun audit ni approbation du directeur n’est revendiqué dans ce rapport.

### Scénario synthétique

- **Nom de travail validé :** `EMAUTH-SYNTH-WEB-01` — scénario synthétique local de démonstration Web d’EM AUTH.
- **Version de référence du checkout inspecté :** commit d’entrée `af29e746d0905f71589e823b4b853acb749f1c21`; les tests ont été exécutés sur ce checkout, sans modification de code.
- **Base existante :** `app/` est un BFF OIDC/laboratoire et `bench/` contient une configuration de banc. Les fixtures `app/fixtures/lab-config.json` et `users.json` se déclarent synthétiques; les utilisateurs utilisent des domaines de test réservés.
- **Ressource d’exemple :** `/api/notes`, implémentée dans `app/server.mjs`, est une ressource/API fictive dans le BFF. Son existence ne démontre ni une RP autonome, ni une intégration cliente complète, ni la couverture de toutes les routes d’une application réelle.
- **Environnement autorisé et effectivement utilisé :** checkout local, runtime Node `v22.22.3`, npm `10.9.8`; suites Node locales. Le banc Docker/Keycloak réel n’a pas été démarré.

### Frontières et règles d’arrêt

**Inclus :** cadrage du produit et du scénario fictif, inspection statique des sources nécessaires, réexécution des suites locales existantes et consignation des preuves/réserves.

**Exclus :** client/RP réel et ses routes, intégration autonome d’une application métier, comptes/données réels, systèmes ou services externes, scans/contacts, production, achats/dépenses et déploiement. La réalisation de R01-A ne démarre pas R01-B, R01-C ni un autre sprint.

## 3. Revue, approbation et inconnues restantes

Le porteur est l’owner du produit EM AUTH et du travail synthétique selon sa déclaration; il a aussi donné l’autorisation de réaliser ce cadrage. La revue globale du directeur est prévue plus tard, selon cette même déclaration, et n’a pas été exécutée. Aucun approbateur de cible cliente ou owner d’une RP réelle n’est nommé. Le scénario étant synthétique et local, ces rôles client ne sont pas inventés ni requis pour poursuivre les tests locaux autorisés.

Restent `INCONNU` : l’application cliente réelle à protéger, son organisation et son owner, ses routes/API/chemins, son environnement, ses approbateurs, et les modalités d’une éventuelle intégration. Ces inconnues bloquent les affirmations de couverture cliente et toute action réelle correspondante, mais ne bloquent pas le cadrage synthétique livré ici.

## 4. Résultats de vérification exécutés

Les commandes suivantes ont été exécutées depuis le checkout de référence :

| Commande | Résultat observé | Limite |
|---|---|---|
| `npm --prefix app run test:all` | 148 tests; 130 réussis, 0 échec, 18 ignorés/bloqués; code de sortie 0. | Les cas ignorés restent bloqués/non exécutés, notamment l’intégration réelle absente. Un test vert n’est pas une preuve d’intégration ni une acceptation d’AC. |
| `npm --prefix bench test` | 17 tests; 16 réussis, 0 échec, 1 ignoré/bloqué (T-10); code de sortie 0. | Contrôles de configuration/fixtures; disponibilité réelle des conteneurs non vérifiée. Docker/Keycloak n’a pas été démarré. |
| `python scripts/phase5/check_phase5_plan.py` | PASS statique : 14 sprints, 43 sous-phases, 66/66 AC primaires. | Vérifie la structure documentaire Phase 5 uniquement, pas le produit ni une acceptation. |
| `git diff --check` | PASS sur le diff de livraison final. | Vérifie les erreurs d’espacement/diff uniquement. |
| Recherche globale du nom | La recherche de l’identifiant antérieur ne retourne aucun résultat; le nom validé apparaît dans les documents R01-A. | Contrôle de chaîne documentaire, pas une preuve produit. |

Les tests app ont aussi rapporté les tests d’intégration réel comme ignorés/bloqués selon leurs préconditions. Aucun « ignoré » n’est requalifié en succès fonctionnel.

## 5. AC et statut de réalisation/acceptation

**AC primaire attribué : AC-US001-01.** Il exige qu’après approbation de l’inventaire d’une application candidate, chaque entrée, API, propriétaire et responsable soit identifié et relié à une preuve datée.

R01-A a désigné et borné un scénario de travail synthétique et son owner de cadrage; elle n’a pas produit ni fait approuver l’inventaire exhaustif des entrées/API et responsables exigé par l’AC. L’inventaire des routes est hors du livrable de cette sous-phase et `/api/notes` ne peut être extrapolé à une application cliente.

| Élément | Réalisation | Vérification de l’AC | Acceptation |
|---|---|---|---|
| R01-A — cadrage produit/laboratoire et frontières | `RÉALISÉE` dans le périmètre documentaire/synthétique défini ici | Les faits et limites de cadrage sont documentés; cela ne vérifie pas l’inventaire complet de l’AC | Sans objet comme décision d’acceptation globale |
| AC-US001-01 | Cadrage préparatoire uniquement; inventaire AC non livré | `NON EXÉCUTÉE` pour l’observable complet | `NON ACCEPTÉE` |
| Application cliente réelle | `INCONNUE` / hors périmètre de cette exécution | `NON EXÉCUTÉE` | `NON ACCEPTÉE` |

Aucun texte d’AC, backlog, registre de statut ou registre canonique d’acceptation n’a été modifié. Ces statuts décrivent le résultat de cette exécution; ils ne changent pas les registres sources.

## 6. Décisions et suite

- Le nom validé `EMAUTH-SYNTH-WEB-01` est retenu uniformément. La recherche globale ne retourne aucun résultat pour l’identifiant antérieur.
- Le travail local/synthétique peut avancer indépendamment de la sélection d’un client réel.
- La recommandation d’étudier ensuite les écarts de baseline en R02 reste une recommandation de route : ce rapport n’ouvre pas R02.
- **R01-B n’est pas démarrée et n’est pas autorisée automatiquement par la clôture de cadrage R01-A.** Une décision ultérieure et son preflight restent nécessaires selon les portes applicables.
- Toute intégration réelle, tout pilote, contact externe, accès à une cible, usage de données réelles ou déploiement requiert ses propres autorisations et preuves.

## 7. Fichiers de preuve et état Git

- Fiche de cadrage actualisée : `CADRAGE-CIBLE-R01-A-2026-11-03.md` (addendum d’exécution, section 11).
- Procédure/statut actualisés : `PROMPT.md`.
- Recommandations conservées comme recommandation approuvée, sans les transformer en décision du directeur : `RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md`.
- Préflight initial conservé comme photographie historique : `PREFLIGHT-REPORT-2026-11-03.md`.
- Sources techniques consultées : `app/README.md`, `app/server.mjs`, `app/fixtures/lab-config.json`, `app/fixtures/users.json`, `app/package.json`.
- État Git à l’entrée : branche de session, HEAD égal à la référence distante et aucun changement suivi/non suivi (`git status --short --branch`).
- Aucun changement de code, aucun secret ajouté et aucune action externe.

## Addendum — décision de gouvernance consolidée du porteur

Après le relevé de ce rapport, le porteur a précisé qu’il est l’unique owner et décideur produit/technique du projet EM AUTH. Le directeur n’intervient que pour l’arbitrage monétaire/budgétaire lorsqu’une dépense de service est requise et pour la revue-cadrage finale/avancée; il n’est pas un approbateur projet de routine. Cette décision clarifie la gouvernance interne mais ne nomme toujours aucune application cliente ni n’autorise une cible/donnée réelle. La Voie A synthétique reste prioritaire; la Voie B réelle reste distincte et soumise à mandat spécifique. Référence : [`DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).

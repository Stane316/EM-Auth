# Guides de vérification opératoires — US-001 à US-029
[← Remonter au dossier parent — Product Management](../README.md)

Ces 29 guides sont des **procédures de préparation** à exécuter avec l’équipe au moment où chaque story est autorisée et réalisée. Ils ne signalent pas que ces tests ont déjà été effectués et ne prennent aucune décision d’acceptation.

## Utilisation par un tiers

1. Identifier la story et ses AC canoniques dans `../PRODUCT_BACKLOG.md`; consulter les références/tests proposés dans `../IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` et les préparations détaillées dans `../IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`.
2. Lire le mode opératoire Phase 6 de la fiche US : les prérequis sont à confirmer avant l’essai. Préparer seulement des comptes/données synthétiques et obtenir les mandats/acteurs prévus. Un prérequis manquant signifie `BLOCKED` ou `INCONNU`, jamais un succès présumé.
3. Pour chaque AC, suivre le scénario, la commande exacte si un test existant est cité, l’observable attendu et le niveau de preuve. Une suite de tests ne prouve pas un AC du seul fait qu’elle passe. Revue documentaire/table-top et observation visuelle ne sont pas converties en tests automatisés fictifs.
4. Remplir `../AC_VERIFICATION_RECORD_TEMPLATE.md` avec le commit, versions, date, environnement, scénario, commande/étapes, résultat, statut, limites et lien vers preuve expurgée.
5. Reporter le verdict AC dans le registre approprié; l’acceptation métier est une décision séparée, référencée par son autorité.

## Niveaux et statuts

Les niveaux sont décrits dans `../IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`. En particulier, un double n’atteste pas un service réel, le labo MFA n’est pas l’interface cible produit, et une preuve d’un seul navigateur/cible/personne ne démontre pas la couverture générale. Distinguer `PLANIFIÉ`, `NON EXÉCUTÉ`, `BLOCKED`, `INCONNU`, `ÉCHEC`, `ÉCART ATTENDU` et `PASS`; conserver les `skip` avec leur raison.

## Guides

| Story | Guide |
|---|---|
| US-001 | [Guide de vérification](./US-001.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-002 | [Guide de vérification](./US-002.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-003 | [Guide de vérification](./US-003.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-004 | [Guide de vérification](./US-004.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-005 | [Guide de vérification](./US-005.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-006 | [Guide de vérification](./US-006.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-007 | [Guide de vérification](./US-007.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-008 | [Guide de vérification](./US-008.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-009 | [Guide de vérification](./US-009.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-010 | [Guide de vérification](./US-010.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-011 | [Guide de vérification](./US-011.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-012 | [Guide de vérification](./US-012.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-013 | [Guide de vérification](./US-013.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-014 | [Guide de vérification](./US-014.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-015 | [Guide de vérification](./US-015.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-016 | [Guide de vérification](./US-016.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-017 | [Guide de vérification](./US-017.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-018 | [Guide de vérification](./US-018.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-019 | [Guide de vérification](./US-019.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-020 | [Guide de vérification](./US-020.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-021 | [Guide de vérification](./US-021.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-022 | [Guide de vérification](./US-022.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-023 | [Guide de vérification](./US-023.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-024 | [Guide de vérification](./US-024.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-025 | [Guide de vérification](./US-025.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-026 | [Guide de vérification](./US-026.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-027 | [Guide de vérification](./US-027.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-028 | [Guide de vérification](./US-028.md) — section **Mode opératoire Phase 6**, un scénario par AC. |
| US-029 | [Guide de vérification](./US-029.md) — section **Mode opératoire Phase 6**, un scénario par AC. |

## Commandes générales existantes

Depuis la racine du dépôt, l’installation/test local se fait avec `Push-Location app; npm ci --no-audit --no-fund; npm test; npm run test:s05; npm run test:s06; Pop-Location`. `bench/` utilise `npm test` sans dépendance npm. Référence détaillée et conditions d’intégration : `../IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`. Ne pas confondre ces suites avec l’acceptation d’un AC individuel.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Guides de vérification, un par story utilisateur, reliant les AC aux scénarios, observables, prérequis et preuves attendues.

### Fichiers présents
#### [`US-001.md`](US-001.md)

Document de référence intitulé **Guide de vérification — US-001**. Il expose notamment : « Epic : EPIC-01 — Qualification, mandat et identité » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-002.md`](US-002.md)

Document de référence intitulé **Guide de vérification — US-002**. Il expose notamment : « Epic : EPIC-01 — Qualification, mandat et identité » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-003.md`](US-003.md)

Document de référence intitulé **Guide de vérification — US-003**. Il expose notamment : « Epic : EPIC-01 — Qualification, mandat et identité » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-004.md`](US-004.md)

Document de référence intitulé **Guide de vérification — US-004**. Il expose notamment : « Epic : EPIC-02 — Authentification et accès aux ressources » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-005.md`](US-005.md)

Document de référence intitulé **Guide de vérification — US-005**. Il expose notamment : « Epic : EPIC-02 — Authentification et accès aux ressources » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-006.md`](US-006.md)

Document de référence intitulé **Guide de vérification — US-006**. Il expose notamment : « Epic : EPIC-02 — Authentification et accès aux ressources » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-007.md`](US-007.md)

Document de référence intitulé **Guide de vérification — US-007**. Il expose notamment : « Epic : EPIC-02 — Authentification et accès aux ressources » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-008.md`](US-008.md)

Document de référence intitulé **Guide de vérification — US-008**. Il expose notamment : « Epic : EPIC-03 — Sessions et preuve fraîche » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-009.md`](US-009.md)

Document de référence intitulé **Guide de vérification — US-009**. Il expose notamment : « Epic : EPIC-03 — Sessions et preuve fraîche » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-010.md`](US-010.md)

Document de référence intitulé **Guide de vérification — US-010**. Il expose notamment : « Epic : EPIC-04 — Récupération et accès d'urgence » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-011.md`](US-011.md)

Document de référence intitulé **Guide de vérification — US-011**. Il expose notamment : « Epic : EPIC-04 — Récupération et accès d'urgence » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-012.md`](US-012.md)

Document de référence intitulé **Guide de vérification — US-012**. Il expose notamment : « Epic : EPIC-04 — Récupération et accès d'urgence » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-013.md`](US-013.md)

Document de référence intitulé **Guide de vérification — US-013**. Il expose notamment : « Epic : EPIC-05 — Suspension, retrait, droits et administration » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-014.md`](US-014.md)

Document de référence intitulé **Guide de vérification — US-014**. Il expose notamment : « Epic : EPIC-05 — Suspension, retrait, droits et administration » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-015.md`](US-015.md)

Document de référence intitulé **Guide de vérification — US-015**. Il expose notamment : « Epic : EPIC-05 — Suspension, retrait, droits et administration » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-016.md`](US-016.md)

Document de référence intitulé **Guide de vérification — US-016**. Il expose notamment : « Epic : EPIC-05 — Suspension, retrait, droits et administration » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-017.md`](US-017.md)

Document de référence intitulé **Guide de vérification — US-017**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-018.md`](US-018.md)

Document de référence intitulé **Guide de vérification — US-018**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-019.md`](US-019.md)

Document de référence intitulé **Guide de vérification — US-019**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-020.md`](US-020.md)

Document de référence intitulé **Guide de vérification — US-020**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-021.md`](US-021.md)

Document de référence intitulé **Guide de vérification — US-021**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-022.md`](US-022.md)

Document de référence intitulé **Guide de vérification — US-022**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-023.md`](US-023.md)

Document de référence intitulé **Guide de vérification — US-023**. Il expose notamment : « Epic : EPIC-07 — Données, minimisation et inclusion » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-024.md`](US-024.md)

Document de référence intitulé **Guide de vérification — US-024**. Il expose notamment : « Epic : EPIC-07 — Données, minimisation et inclusion » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-025.md`](US-025.md)

Document de référence intitulé **Guide de vérification — US-025**. Il expose notamment : « Epic : EPIC-07 — Données, minimisation et inclusion » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-026.md`](US-026.md)

Document de référence intitulé **Guide de vérification — US-026**. Il expose notamment : « Epic : EPIC-07 — Données, minimisation et inclusion » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-027.md`](US-027.md)

Document de référence intitulé **Guide de vérification — US-027**. Il expose notamment : « Epic : EPIC-08 — Sortie et économie » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-028.md`](US-028.md)

Document de référence intitulé **Guide de vérification — US-028**. Il expose notamment : « Epic : EPIC-08 — Sortie et économie » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`US-029.md`](US-029.md)

Document de référence intitulé **Guide de vérification — US-029**. Il expose notamment : « Epic : EPIC-06 — Journaux, incidents, panne et exploitation » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

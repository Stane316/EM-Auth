# Guides de vérification opératoires — US-001 à US-029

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
| US-001 à US-029 | Fichiers `US-001.md` à `US-029.md` de ce répertoire; chacun a une section **Mode opératoire Phase 6** dédiée et une ligne par AC. |

## Commandes générales existantes

Depuis la racine du dépôt, l’installation/test local se fait avec `Push-Location app; npm ci --no-audit --no-fund; npm test; npm run test:s05; npm run test:s06; Pop-Location`. `bench/` utilise `npm test` sans dépendance npm. Référence détaillée et conditions d’intégration : `../IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`. Ne pas confondre ces suites avec l’acceptation d’un AC individuel.

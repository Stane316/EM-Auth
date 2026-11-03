# Sous-sprint 03.3 — Tests d'abord et vérification continue

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après autorisation, définir et écrire les premiers tests exécutables avant les configurations ou fonctions du banc qu'ils vérifient, et choisir une chaîne de vérification réellement disponible. Établir des preuves distinctes pour préconditions, échecs attendus et succès observés.

## Entrées
Mandat et limites de [03.1](SS-03-1-MANDAT-FAISABILITE.md) ; références exactes de [03.2](SS-03-2-VERSIONS-DEPENDANCES.md) ; [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md), [CI sécurisée](../../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md) et [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md).

## Activités
1. Définir les préconditions testables : accès machine et chemins autorisés, runtime disponible, composants requis et jeux fictifs. Vérifier la validité de l'environnement avant d'interpréter un test de comportement.
2. Établir un catalogue de tests pour S03 : génération/reconnaissance de jeux fictifs, séparation des configurations et données de test, configuration locale contrôlée, exclusion de secrets des preuves, démarrage/arrêt des composants et vérification de leur disponibilité. Ne pas déclarer couverts les scénarios complets OIDC, MFA ou retrait réservés aux sprints suivants.
3. Après autorisation d'écriture et d'exécution, écrire chaque test **exécutable** avant le comportement ou la configuration qu'il vise. Enregistrer commande, préconditions et résultat attendu, puis exécuter dans un environnement valide : échec dû au comportement/configuration manquant = rouge attendu. Panne de runtime ou dépendance = BLOCKED, pas rouge fonctionnel.
4. Établir les cas négatifs et assertions qui demeureront après implémentation ; ne pas modifier la suite uniquement pour obtenir un PASS. Documenter toute correction légitime d'un test, sa justification, l'ancien résultat et le retest.
5. Étudier la vérification locale et la CI : dépôt privé, accès, restrictions de branche, réviseur indépendant, limites de ressources et absence de secrets. GitHub Free privé ne fournit pas la protection classique des branches selon la source antérieure ; vérifier plan et fonctionnalités réellement disponibles. Ne pas créer de compte ni activer un service sans autorisation.
6. Si la CI n'est pas autorisée ou disponible, exécuter les vérifications locales seulement si permises, et marquer CI et protections non exécutées/bloquées. Le repli local n'offre pas automatiquement la même protection qu'une branche techniquement protégée.

## Matrice de scénarios proposée

| Scénario | Préconditions et rouge attendu | Après changement autorisé / preuve |
|---|---|---|
| Configuration du banc | Harness fonctionnel, configuration contrôlée absente : le test de présence/validation échoue pour le motif attendu. | Même assertion passe lorsque la configuration autorisée est présente ; enregistrer version et commandes. |
| Séparation des données fictives | Environnement valide et contrôle de séparation manquant : test du contrôle échoue. | Même test et cas de refus passent après mise en place ; pas de données réelles. |
| Vérification de disponibilité | Composant réellement accessible et droits établis ; c'est d'abord une **précondition**. | Panne de conteneur = BLOCKED, pas rouge fonctionnel ; documenter la reprise. |
| Secrets et preuves | Fixture synthétique et règle de vérification absente : échec attendu du contrôle. | Même contrôle s'exécute avec fixture positive et négative ; aucune fuite de secret réel. |

Ces scénarios doivent être adaptés en tests effectivement exécutables lors de la réalisation ; la table n'est ni du code ni un rapport d'exécution.

## Critères de sortie
Traçabilité entre scénario, test, commande, préconditions, échec attendu, changement, résultat et preuve expurgée. Tests avec doubles identifiés ; les essais de composants réels sont documentés après disponibilité. CI et protections ont chacune un état propre, sans PASS en l'absence de preuve.

## Sorties si exécuté
Catalogue et tests autorisés, journal de résultats rouge/vert, inventaire du dépôt/CI ou rapport de repli, réserves et dépendances. Transmettre les tests et préconditions à [03.4](SS-03-4-BANC-SYNTHETIQUE.md).

## Risques
Tests créés après comportement, échec d'installation confondu avec test rouge, suppression d'assertions, exposition de secrets, protection GitHub supposée. Chacun invalide la conclusion correspondante jusqu'à correction et retest.

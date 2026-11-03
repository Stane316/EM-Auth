# Sous-sprint 08.3 — Tests d'abord et scénarios de panne

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat, écrire avant les comportements de sauvegarde, alerte et restauration des tests exécutables, y compris la réconciliation et les mesures. Séparer tests sur composants de laboratoire réellement exécutés et simulations.

## Entrées et préconditions
[08.1](SS-08-1-MANDAT-PREREQUIS.md), [08.2](SS-08-2-STRATEGIE-REPRISE.md), [exercices P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md), [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md), [traçabilité P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md). Écriture et exécution autorisées, cibles isolées et données fictives.

## Activités
1. Détailler S08-T01 à T10 : périmètre, version, scénario, préconditions, assertion, cible, clé fictive, données, contrôles de sortie réseau, seuil de laboratoire, mesure, mode de preuve et procédure d'arrêt.
2. Après autorisation, écrire les tests **avant** les configurations ou comportements visés. Dans un environnement valide, exécuter au moins le test nominal du comportement manquant et consigner l'échec attendu. Outil ou stockage indisponible, clé manquante ou cible inaccessible = précondition BLOCKED/INCONNUE, pas rouge fonctionnel.
3. Écrire les cas négatifs en amont : copie corrompue, clé ou droit absent, trace indépendante indisponible, notification fictive en échec, panne IdP/DB et collecte d'alertes absente. Un refus sûr déjà présent peut passer : le conserver sans affaiblir la sécurité pour provoquer un rouge.
4. Préparer un scénario avec sauvegarde fictive, puis suspension et retrait fictifs postérieurs conservés dans une trace de test indépendante, puis restauration isolée et refus vérifié sur les cibles. Un test sans trace doit constater fermeture et INCONNU.
5. Instrumenter les mesures `t0`, `tp`, `tr`, `tv` et les écritures de référence, sans donner l'heure de fin de copie comme point récupérable. Définir cadence, horloges et incertitudes ; distinguer seuil local et objectif métier.
6. Distinguer panne contrôlée de composant réel de laboratoire, simulateur SMTP, double unitaire et test de restauration réel dans la cible isolée. Un double seul ne démontre ni restauration ni délivrabilité réelle.
7. Rejouer les mêmes assertions après réalisation ; ne jamais les supprimer ou affaiblir pour forcer PASS. Documenter toute correction légitime et son retest ; aucune clé ou donnée réelle dans les preuves.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S08-T05 — retrait fictif postérieur à la sauvegarde. |
| Préconditions | Copie chiffrée synthétique, cible isolée autorisée, trace de retrait distincte et fiable pour le test. |
| Assertion | Retrait réconcilié et refus vérifié sur les cibles incluses avant toute réouverture. |
| Mesure | `t0`, `tp`, `tr`, `tv`, cadence, dernières écritures récupérables et limites. |
| Résultat | Seuil de laboratoire et état métier séparés ; absence de trace ou de cible = INCONNU. |

## Critères et sorties
Tests réellement exécutables et observation initiale pertinente avant 08.4 ; préconditions, scénarios, modes de preuve et mesures identifiés. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à [08.4](SS-08-4-EXERCICES-SYNTHETIQUES.md).

## Risques
Panne confondue avec rouge, simulateur présenté comme preuve réelle, test négatif affaibli, source de retrait non indépendante, notification réelle accidentelle. Toute confusion invalide la conclusion correspondante.

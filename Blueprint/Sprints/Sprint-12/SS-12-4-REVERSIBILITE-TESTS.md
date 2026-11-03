# Sous-sprint 12.4 — Tests-first de sortie et réenrôlement

[Retour au sprint](README.md) · **Statut :** plan proposé, non exécuté · **Estimation :** agent 3 h, humain 2 h ; total 5 h, soit 1,25 jour théorique de 4 h.

## Objectif
Définir puis, après autorisation expresse, exercer une sortie synthétique contrôlée. Démontrer les limites de l'export et du réenrôlement sans prétendre migrer des facteurs non exportables ou fermer un service réel.

## Entrées et préconditions
[12.1](SS-12-1-MANDAT-PERIMETRE.md), [12.3](SS-12-3-CONTRATS-SECURITE.md), [exercices OP17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md), [tests de révocation](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md), [cycle identité](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md). Définir mandat et propriétaires de l'environnement, cibles, opérateurs, versions, données fictives, destination isolée, réseau et procédure d'arrêt. Aucun système client ou transfert réel sans accord spécifique.

## Activités
1. Faire l'inventaire des objets exportables, de leur destinataire autorisé et format, des mappings, dépendances et droits par ressource. Séparer données synthétiques, secrets/jetons exclus et facteurs ou clés non exportables ; établir le mode de réenrôlement.
2. Définir avant toute configuration ou code les tests exécutables : export autorisé/intègre, accès non autorisé refusé, absence de secrets, sortie incomplète, indisponibilité de cible, retrait et rejeu, réenrôlement sûr et restauration d'accès métier. Avant un changement autorisé, exécuter les tests sur un environnement valide et consigner le rouge fonctionnel attendu du nominal non réalisé.
3. Un refus sûr déjà PASS reste intact ; une panne ou cible absente est BLOCKED/INCONNU, pas un rouge produit. Ne pas retirer ou affaiblir une assertion ; correction justifiée du test versionnée puis retestée. Les revues papier sont évaluées par critères documentaires, pas comme des tests logiciels.
4. Exécuter uniquement sous mandat l'export synthétique, vérifier autorisations, complétude, intégrité, format et absence de secrets ; documenter toute étape simulée. Export chiffré et accès restreint selon périmètre validé ; aucune destination publique ou réelle par défaut.
5. Simuler la sortie et tester retrait des sessions/jetons et droits sur chaque cible réellement incluse : IdP, application et API si présentes. Dernier refus constaté depuis ordre autorisé et seuil convenu si existant ; cible inobservable = INCONNU et escalade, aucun succès global.
6. Tester le réenrôlement d'un facteur fictif non transférable avec vérification indépendante de l'identité et double contrôle pour récupération sensible ; ne pas transférer une clé privée ni dégrader MFA silencieusement. Vérifier droits métier et application après réconciliation.
7. Tester export incomplet ou destination indisponible : arrêter et préserver les accès/données dans un état sûr selon mandat, signaler les inconnues, ne pas prétendre migration terminée. Conservation/suppression et fin de service seulement selon accord applicable ; ne rien effacer par défaut.
8. Rejouer les mêmes assertions après réalisation autorisée, documenter versions, cibles, dates, méthodes, mesures, preuves expurgées, limites et écarts. Les tests de composants réels sur banc ne prouvent pas une migration d'organisation réelle.

## Livrables futurs et critères
Plan de sortie, inventaire et responsabilités, catalogue de tests, preuve d'exécution autorisée et rapport d'écarts si réalisés. Aucun PASS sans observation et aucune portabilité universelle promise. Transmettre à [12.5](SS-12-5-BILAN-G5.md).

## Risques
Export de secrets, perte de facteurs, droits persistants ou perte de données. Arrêter et escalader si mandat, intégrité ou cible manquent ; aucun contrôle ne doit être contourné.

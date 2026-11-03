# Sous-sprint 04.3 — Tests d'abord et scénarios négatifs

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat, écrire les tests OIDC, de session et d'autorisation **avant le comportement à construire**, distinguer préconditions et preuve fonctionnelle, et préparer les essais sur composants réels et doubles contrôlés.

## Entrées et préconditions
[04.1](SS-04-1-MANDAT-PREREQUIS.md), [04.2](SS-04-2-CONTRAT-OIDC.md), [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md), [intégration P09](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md), [traçabilité P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md). Vérifier le mandat d'écriture et d'exécution, l'existence du banc et des composants autorisés avant toute action technique.

## Activités
1. Spécifier les scénarios S04-T01 à T09 du [sprint](README.md), avec préconditions, données fictives, requêtes, assertions, résultat attendu, niveau de test, commande et preuve. Vérifier la correspondance de sens avec P13, sans déclarer toute exigence couverte par un seul test.
2. Préparer un harness et des fixtures autorisés ; écrire les tests exécutables **avant** le comportement du BFF à réaliser. Un test du flux nominal absent doit échouer pour le comportement manquant dans un environnement valide ; consigner le motif, la commande et les versions.
3. Écrire les cas négatifs avant la réalisation : `state` erroné/rejoué, nonce, issuer/audience/signature/expiration, redirect URI, vérificateur PKCE, CSRF, fixation de session, droits insuffisants et dépendance indisponible. Un refus sûr peut déjà faire passer un test négatif : le conserver, ne pas affaiblir l'assertion pour obtenir artificiellement rouge.
4. Prévoir des essais sur Keycloak réel, BFF et navigateur de test ; utiliser PostgreSQL réel lorsque nécessaire. Tester également les cas malveillants par dispositif ou double contrôlé si un IdP réel ne peut produire une réponse intentionnellement malformée. Identifier mode, portée et limites de chaque preuve.
5. Classer un IdP non démarré, une panne réseau ou un certificat de laboratoire non approuvé comme **BLOCKED/INCONNU**, pas comme rouge du comportement. Vérifier les préconditions puis relancer sous mandat.
6. Protéger les données de test et les secrets dans les fixtures, rapports et logs ; ne pas conserver de jetons ou secrets réutilisables dans les preuves. Rejouer ultérieurement les mêmes assertions après implémentation, sans les supprimer ni les affaiblir.

## Fiche de preuve type

| Champ | À consigner |
|---|---|
| ID et objectif | Ex. S04-T02 : refuser un `state` différent ou rejoué. |
| Préconditions | Banc autorisé, transaction fictive, Keycloak réel ou double explicitement identifié. |
| Assertion | Aucune session authentifiée issue d'un callback invalide ; traces expurgées. |
| Avant réalisation | Résultat réellement observé ; un refus sûr peut déjà être PASS, une panne d'infrastructure = BLOCKED. |
| Après réalisation | Même assertion, résultat observé, preuve, version et date ; aucune modification destinée à forcer PASS. |

## Critères et sorties
Une suite réellement exécutable avec traçabilité scénario/test/précondition/assertion et première observation est requise avant 04.4. Toutes les catégories d'essais sont identifiées ; un double ne tient pas lieu d'intégration réelle. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à [04.4](SS-04-4-INTEGRATION-BFF.md).

## Risques
Test écrit après fonctionnalité, panne d'IdP assimilée à un rouge, preuve négative par mock présentée comme résultat de Keycloak, test négatif affaibli, secret dans un rapport. Tout écart exige correction et nouvelle preuve.

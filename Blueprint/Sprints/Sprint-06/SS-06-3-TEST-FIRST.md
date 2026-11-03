# Sous-sprint 06.3 — Tests d'abord et scénarios de rejeu

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat, écrire des tests exécutables avant les comportements de cycle de vie et de retrait, y compris les cas négatifs et les mesures par cible. Séparer les preuves sur API de test réelle, les doubles et les pannes d'infrastructure.

## Entrées et préconditions
[06.1](SS-06-1-MANDAT-PREREQUIS.md), [06.2](SS-06-2-CONTRAT-MESURE.md), [STT P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md), [traçabilité P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md), [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md). Écriture et exécution autorisées, comptes fictifs et environnement de laboratoire valides.

## Activités
1. Détailler S06-T01 à T10 : préconditions, cibles/sessions/répliques fictives, ordre autorisé, assertions, seuil de laboratoire, cadence, moyen d'observation, mode de preuve et résultat attendu. Vérifier le sens des références P07/P13.
2. Après autorisation, écrire les tests **avant** le comportement ou la configuration visés. Dans un environnement valide, exécuter au moins le test nominal du comportement manquant et conserver l'échec attendu, sa cause, la commande et les versions.
3. Écrire avant réalisation les cas de rejeu, retrait de rôle avec JWT encore valide, renouvellement, panne, session sur poste partagé, cache/événement retardé et opération en cours. Un refus sûr déjà présent peut faire passer un test négatif : le conserver ; ne pas désactiver la sécurité pour fabriquer un rouge.
4. Tester sur IdP, BFF/application et **API de test réellement exécutée** lorsque concernés. Un double ou une panne simulée sert un scénario identifié, mais ne remplace pas une preuve de comportement d'API réelle de laboratoire.
5. Préparer le protocole de mesure t0–t4, les horloges, la cadence et l'incertitude. Tester la collecte de résultats sans journaliser de cookie, code, jeton, secret ou donnée réelle.
6. Classer un IdP/API/base non démarré, un réseau indisponible ou une horloge non vérifiable comme BLOCKED/INCONNU, non comme rouge fonctionnel. Répéter les mêmes assertions après réalisation ; ne pas les supprimer ou affaiblir pour obtenir PASS. Toute correction légitime de test est motivée et suivie d'un retest.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S06-T04 — rôle retiré avec jeton d'accès fictif encore valide. |
| Préconditions | API réelle de laboratoire autorisée, cible et cache identifiés, jeton fictif, seuil de laboratoire décidé. |
| Assertion | Refus selon le mécanisme et la borne définis ; dernière acceptation et premier refus observés. |
| Résultat métier | INCONNU si aucun seuil client/métier n'est convenu, même si le scénario de laboratoire réussit. |
| Limite | Une cible ou réplique non observée reste INCONNUE ; un double n'est pas une API réelle. |

## Critères et sorties
Suite exécutable préparée avant le comportement et résultat nominal initial documenté ; tests et préconditions distingués ; catégories réel/double, cadence, seuil et marges précisés ou marqués inconnus. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à [06.4](SS-06-4-ESSAIS-SYNTHETIQUES.md).

## Risques
Confondre panne avec rouge, test négatif déjà passant avec échec, résultat de mock avec preuve réelle ou absence d'acceptation observée avec révocation instantanée. Chaque confusion interdit la conclusion correspondante.

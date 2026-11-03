# Sous-sprint 10.3 — Tests d'abord et dossier de décision G3

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h, hors attente de revue ou de décision.

## Objectif
Préparer les scénarios de qualification et le paquet G3 ; écrire les tests avant tout comportement ou changement autorisé, puis recueillir uniquement les preuves que les mandats permettent de produire.

## Entrées et préconditions
[10.1](SS-10-1-MANDAT-PREPARATION.md), [10.2](SS-10-2-CAS-DONNEES.md), [interopérabilité P09](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md), [tests P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md), [portes de preuves P16](../../../EM-AUTH/07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md), [exercices P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md). Le simple plan ne donne aucun droit d'accès.

## Activités
1. Définir S10-T01–T10 : périmètre, propriétaire, mandat, environnement, données, préconditions, scénario positif/négatif, assertion, seuil, preuve, impact, fenêtre et arrêt. Les contrôles critiques restent obligatoires ou disposent d'une alternative approuvée et démontrée.
2. Pour tout comportement à construire après autorisation, écrire des tests exécutables avant le changement. En environnement valide, consigner l'échec attendu du nominal manquant ; une permission, application, connexion ou infrastructure absente = BLOCKED/INCONNU, non un rouge fonctionnel.
3. Écrire les refus en amont : mauvais émetteur/audience/redirect, accès direct non maîtrisé, droits insuffisants, MFA faible, récupération frauduleuse, jeton encore valide, cible indisponible et restauration sans réconciliation. Un refus sûr déjà PASS est conservé ; ne pas l'affaiblir pour fabriquer un rouge.
4. Si nécessaire et **avant G3**, réaliser seulement des essais de qualification limités sur l'environnement de l'application réelle après mandat écrit du propriétaire, fenêtre, données fictives si possible et autorisations pertinentes. Ils ne sont ni pilote ni production. Sans accès autorisé : NON EXÉCUTÉ.
5. Établir les preuves de revue de sécurité par une personne compétente indépendante de l'auteur, et les demandes d'avis juridique ; aucun résultat d'audit ou avis n'est inventé. Évaluer interop, retrait par cible, support, reprise et sortie ; seuils métier et critères à convenir.
6. Préparer le dossier G3 : version, périmètre, mandats, obligations/contrats, tests et résultats, écarts, risques résiduels, responsabilités, budget et proposition de décision. Toute acceptation de risque est attribuée au responsable habilité uniquement après preuve.
7. Rejouer les mêmes assertions après les changements autorisés ; ne pas les supprimer ou affaiblir. Qualifier tests sur système réel autorisé, doubles et simulations, sans exposer secrets ou données personnelles inutiles.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S10-T05 — retrait d'accès pour une cible dans le périmètre autorisé. |
| Mandat | Propriétaire, environnement, fenêtre, opérateur et compte fictif ou donnée réelle explicitement autorisée. |
| Assertion | Dernière acceptation et premier refus stable observés par cible dans le seuil convenu ; cible non observée = INCONNU. |
| Preuve | Versions, horloges, cadence, résultat et limites expurgés ; pas de cookie, code ou jeton. |
| Décision | Résultat technique et acceptation du risque séparés ; G3 signée seulement par personne habilitée. |

## Critères et sorties
Tests exécutables préparés avant changements autorisés ; observation initiale pertinente seulement si environnement accessible ; chaque preuve G3 présente, manquante ou NON EXÉCUTÉE avec portée. Livrables futurs : catalogue de tests, journal, dossier d'arbitrage et demandes de revue ; transmettre à [10.4](SS-10-4-PILOTE-AUTORISE.md).

## Risques
Tester un système avant mandat, assimiler examen fictif à interopérabilité réelle, produire un PASS par assouplissement du test ou attribuer une décision à la direction. Toute preuve ou autorisation absente laisse G3 BLOCKED.

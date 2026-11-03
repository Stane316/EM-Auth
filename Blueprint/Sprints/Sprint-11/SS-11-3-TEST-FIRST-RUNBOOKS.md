# Sous-sprint 11.3 — Tests d'abord et runbooks d'exploitation

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Préparer les procédures, leurs critères d'exercice et les tests exécutables avant les comportements ou configurations à réaliser. Distinguer vérification documentaire, simulation humaine et essai technique réel.

## Entrées et préconditions
[11.1](SS-11-1-MANDAT-ETAT.md), [11.2](SS-11-2-ORGANISATION-SERVICE.md), [runbooks P17](../../../EM-AUTH/08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md), [exercices OP17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md), [stratégie P16](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md). L'écriture et l'exécution techniques exigent mandat et environnement de test valides.

## Activités
1. Pour chaque runbook, définir déclencheur, périmètre, opérateur et suppléant à confirmer, préconditions, étapes, permissions, communication, preuve minimale, escalade, arrêt et autorité de réouverture. Aucune personne ni plage n'est inventée.
2. Préparer scénarios S11-T01 à T11 : relais, alerte manquante, compte/facteur compromis, secret/clé fictifs, retrait partiel, restauration et réconciliation, mesure de reprise, certificat TLS de test, incident et décision G4.
3. Après autorisation, écrire les tests exécutables **avant** la configuration ou le comportement visé ; sur environnement valide, observer l'échec attendu du nominal manquant et le consigner. Une panne d'outil, de clé ou de service est BLOCKED/INCONNU, pas un rouge fonctionnel.
4. Écrire les cas négatifs avant réalisation : alerte non reçue, ancienne clé refusée après rotation, historique de retraits absent, cible non observable, certificat expiré et accès sensible sans état fiable. Un refus sûr déjà PASS reste valable ; ne pas affaiblir la sécurité pour obtenir rouge.
5. Pour un exercice de procédure ou de relais humain, fixer d'abord les critères et documenter les écarts observés : cela n'est pas un test logiciel exécuté. Simulation de rôles distincte d'un relais réellement disponible et habilité.
6. Préparer le test TLS sur domaine/environnement de test autorisés, ACME de staging ou mécanisme de test adapté ; aucune émission ou modification de certificat/domaine réel sans autorisation distincte. Vérifier confiance dans le contexte testé, expiration, renouvellement et alerte, avec leurs limites.
7. Préparer la mesure `t0/tp/tr/tv`, écritures récupérables, incertitudes et réconciliation des retraits ; aucune valeur RTO/RPO ou SLA inventée. Les mêmes assertions sont rejouées après réalisation ; toute correction légitime du test est motivée et retestée.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S11-T07 — retrait fictif postérieur au point sauvegardé. |
| Préconditions | Copie fictive chiffrée, cible isolée, trace postérieure indépendante et mandat. |
| Assertion | Réconciliation et refus par cible avant réouverture ; sans trace fiable, accès concernés fermés et état INCONNU. |
| Catégorie | Exercice sur composants de laboratoire réellement exécutés ; double et procédure humaine signalés. |
| Mesure | `t0/tp/tr/tv`, pertes, horloges et incertitudes ; objectif métier non défini = conformité INCONNUE. |

## Critères et sorties
Catalogue, runbooks candidats, tests exécutables autorisés et premier résultat pertinent disponibles avant 11.4 ; catégories de preuve et actions à risque précisées. Livrables futurs : procédures versionnées, grille d'exercice, tests et rapport initial ; transmettre à [11.4](SS-11-4-EXERCICES-CONTROLES.md).

## Risques
Panne d'outil confondue avec rouge, simulateur présenté comme astreinte réelle, test affaibli, certificat réel modifié sans mandat. Chaque situation invalide la conclusion correspondante.

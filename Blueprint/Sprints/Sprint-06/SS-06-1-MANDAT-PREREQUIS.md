# Sous-sprint 06.1 — Mandat et prérequis de révocation

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Vérifier la portée des autorisations et la disponibilité des prérequis avant toute création, suspension ou tentative de rejeu en laboratoire. Ne pas supposer que S05 ou les sprints précédents sont exécutés.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [plan S05](../Sprint-05/README.md), [bilan S05 attendu](../Sprint-05/SS-05-5-BILAN-TRANSITION.md), [sessions et jetons P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md), [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Les fiches de bilan prévues ne sont pas des preuves de réalisation.

## Activités
1. Rechercher la décision G2 et déterminer si elle couvre précisément S06 : opérateur, machine, comptes et rôles fictifs, sessions, jetons, API de test, réseau, tests de panne/rejeu, horloges, fenêtre, arrêt et conservation. Sans portée suffisante : demander extension ; toute exécution est BLOCKED.
2. Examiner les résultats réels de S04/S05 s'ils existent : versions, IdP, BFF, application, API, banque de tests, sécurité MFA et limites. Consigner les éléments non démontrés sans fabriquer de bilans.
3. Inventorier les cibles effectivement autorisées : IdP, BFF, application/RP, API de test réelle, sessions, éventuelles répliques et caches. Une cible ou un équipement absent est INCONNU/NON EXÉCUTÉ, non couvert par défaut.
4. Vérifier, avec accord du propriétaire, les ressources, droits, réseau, disponibilité d'au moins deux contextes fictifs lorsque nécessaire et possibilité d'observer horloges/événements. Aucun accès réel ni test destructif ou de charge n'est implicite.
5. Définir les conditions d'arrêt : donnée ou compte réel détecté, réseau externe non autorisé, cible hors périmètre, secret exposé, panne critique, retrait du mandat. Ne pas supprimer ni désactiver de ressource hors périmètre.
6. Distinguer G2 pour les essais synthétiques et G1 avant construction cible ; toute autorisation de pilote reste ultérieure et séparée.

## Critères et sorties
Avant action : mandat et préconditions vérifiables. Après revue : chaque cible et permission est sourcée ou marquée INCONNUE/BLOCKED ; aucune preuve ni validation inventée. Livrables futurs : fiche de mandat, inventaire de cibles, contraintes et règles d'arrêt ; transmettre à [06.2](SS-06-2-CONTRAT-MESURE.md).

## Risque
Désactiver par erreur un compte réel ou interpréter un plan S05 comme preuve de MFA opérationnelle. Sans mandat et limites explicites, rester en mode documentaire.

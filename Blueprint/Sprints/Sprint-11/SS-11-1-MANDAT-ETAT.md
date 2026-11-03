# Sous-sprint 11.1 — Mandat, état du pilote et moyens

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Qualifier les décisions, preuves et moyens disponibles avant tout exercice d'exploitation, sans présumer que le pilote S10 a été effectué ou qu'une équipe est disponible.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [plan S10](../Sprint-10/README.md), [bilan S10 attendu](../Sprint-10/SS-10-5-BILAN-TRANSITION.md), [guide P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_GUIDE.md), [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Une fiche de bilan prévue n'est pas une preuve de pilote.

## Activités
1. Rechercher les preuves J3/G3 et S10 réellement disponibles : organisation, périmètre, autorisations, incidents, sécurité, support et limites. Si absentes, conserver INCONNU/BLOCKED pour le service réel.
2. Vérifier la portée des mandats pour S11 : documentation, exercices synthétiques, configurations, panne, restauration, rotation de secret, certificats de test, communication, réseau, conservation et arrêt. G2 ne vaut pour S11 que si son périmètre le couvre.
3. Qualifier séparément les autorisations d'accès aux systèmes d'une organisation, de données personnelles, de coupures, de notifications ou de services externes. Aucun accès ou exercice réel sans propriétaire et conditions applicables.
4. Inventorier avec accord du propriétaire les ressources existantes : environnement de test, version, stockage, cible isolée, outil de surveillance, moyen TLS de test et éventuels opérateurs. Pas de compte, budget ou fournisseur inventé.
5. Définir arrêts : donnée/secret réel hors mandat, cible de restauration non isolée, émission de notification réelle, changement de certificat ou panne sur service non autorisé, personne non mandatée ou retrait d'autorisation.
6. Distinguer la préparation documentaire et les exercices synthétiques d'une décision G4 d'exploitation ; aucune extension automatique d'un pilote à un service permanent.

## Critères et sorties
Chaque preuve et autorisation a une source ou un état INCONNU/BLOCKED. Livrables futurs : fiche des portes, inventaire des moyens, limites et règles d'arrêt ; transmettre à [11.2](SS-11-2-ORGANISATION-SERVICE.md).

## Risque
Confondre plan S10 et pilote réalisé, ou agir sur un environnement réel sans accord. En l'absence de preuve ou de mandat, rester en documentation.

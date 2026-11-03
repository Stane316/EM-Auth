# Sous-sprint 08.1 — Mandat et prérequis de reprise

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Qualifier l'autorisation des opérations de S08, les preuves réellement disponibles de S07 et les moyens d'isoler les sauvegardes, pannes et restaurations avant toute action technique.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [plan S07](../Sprint-07/README.md), [bilan S07 attendu](../Sprint-07/SS-07-5-BILAN-TRANSITION.md), [guide d'exploitation P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_GUIDE.md), [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Une fiche de bilan attendue n'est pas une preuve d'exécution.

## Activités
1. Vérifier si G2 couvre explicitement S08 : opérateur, machine, composants fictifs, sauvegarde, chiffrement, gestion de clés de test, cible séparée, pannes DB/IdP/SMTP, alertes, réseau, conservation, fenêtre et arrêt. Sinon demander extension et marquer l'action BLOCKED.
2. Rechercher les résultats S07 réellement disponibles : versions, contrôles, risques, dépôt, CI et dépendances ; ne pas supposer que le banc ou une protection est opérationnel.
3. Inventorier avec l'accord des propriétaires les cibles synthétiques et supports : base, IdP, application, stockage, clé de test, service ou simulateur SMTP, dispositif d'alerte et environnement isolé. Les ressources absentes restent INCONNUES.
4. Prévoir autorisations distinctes pour hébergement externe, création de compte, achat, sortie réseau ou notification vers un tiers ; ne jamais en déduire l'existence du fait de la roadmap.
5. Définir les règles d'arrêt : donnée/secret réel détecté, cible de restauration identique à la source, route réseau externe non autorisée, notification réelle possible, clé manquante, stockage insuffisant ou retrait de mandat. Ne pas détruire de copie ou volume hors périmètre.
6. Distinguer G2 pour le laboratoire de G1 pour la construction cible et G3 avant pilote réel ; un exercice synthétique n'ouvre pas ces portes automatiquement.

## Critères et sorties
Chaque droit, ressource et cible possède une preuve ou un statut INCONNU/BLOCKED ; aucune réutilisation de système réel sans mandat. Livrables futurs : fiche de mandat, inventaire et règles d'arrêt ; transmettre à [08.2](SS-08-2-STRATEGIE-REPRISE.md).

## Risque
Une panne ou restauration sur la mauvaise cible peut être destructive même avec données fictives. Avant toute action, vérifier séparément identité, isolation, périmètre et permissions ; sinon rester en documentation.

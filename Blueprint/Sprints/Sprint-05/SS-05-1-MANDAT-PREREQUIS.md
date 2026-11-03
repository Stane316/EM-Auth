# Sous-sprint 05.1 — Mandat et prérequis MFA

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Qualifier l'autorisation de S05, les preuves disponibles de S04 et les moyens de test, sans supposer qu'un produit, un IdP ou des authentificateurs existent.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) ; [plan S04](../Sprint-04/README.md) ; [bilan S04 attendu](../Sprint-04/SS-04-5-BILAN-TRANSITION.md) ; [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Une fiche de bilan attendue n'est pas une preuve d'exécution.

## Activités
1. Rechercher l'accord G2 et vérifier s'il couvre **S05** : machine, configuration, code/tests, navigateurs, authentificateurs, identités et supports fictifs, opérateurs, réseau, conservation et arrêt. Sinon demander extension et marquer l'exécution BLOCKED.
2. Vérifier l'existence et la portée des résultats S04 : banc, connexion OIDC fictive, versions et contrôles observés. Si banc ou preuve manquent, ne pas les supposer ; leur préparation ou remise en état exige le mandat approprié.
3. Recenser avec autorisation les navigateurs, authentificateurs virtuels et physiques, capacités WebAuthn, contexte sécurisé et contraintes d'accessibilité. Aucun appareil n'est supposé disponible et aucun achat n'est permis implicitement.
4. Décrire les rôles fictifs nécessaires : demandeur, support initiateur, approbateur distinct et observateur si disponible. Ne pas identifier de personne réelle ni affirmer un double contrôle humain effectif sans preuve.
5. Définir les règles d'arrêt : donnée réelle ou secret détecté, appareil non autorisé, exposition hors périmètre, facteur bloqué, contrôle de sécurité désactivé ou retrait du mandat. Pas de suppression de compte/facteur/volume hors autorisation.

## Critères et sorties
Chaque précondition est justifiée ou marquée INCONNUE/BLOCKED ; absence de preuve physique ou humaine classée séparément. Livrables futurs : fiche de mandat, inventaire autorisé, limitations et questions ; transmettre à [05.2](SS-05-2-POLITIQUE-PARCOURS.md).

## Risque
Confondre rôles simulés et opérateurs indépendants, ou faire porter un essai à un appareil non autorisé. Sans preuve des droits, limiter le travail à la documentation.

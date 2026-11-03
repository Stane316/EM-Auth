# Sous-sprint 09.1 — Mandat et prérequis du MVP synthétique

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Qualifier l'autorisation de S09, les preuves S08 et la disponibilité de la pile synthétique, des appareils et du support sans présumer d'exécution antérieure.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [plan S08](../Sprint-08/README.md), [bilan S08 attendu](../Sprint-08/SS-08-5-BILAN-TRANSITION.md), [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Une fiche attendue n'atteste pas de sauvegarde ou restauration effective.

## Activités
1. Rechercher G2 et vérifier sa portée explicite pour **S09** : code/tests, environnement, comptes fictifs, appareils, coupures, support simulé, données, réseau, coûts, conservation et arrêt. Sinon demander extension ; exécution BLOCKED.
2. Identifier les résultats S03–S08 réellement disponibles, avec versions et preuves ; ne pas supposer intégration, MFA, révocation, CI ou restauration parce que leurs plans existent.
3. Inventorier IdP, BFF/application, API, base, navigateurs, authentificateurs, support et moyen de restauration autorisés. Pour chaque scénario, préciser composant réellement exécuté, double, disponibilité et limite.
4. Préparer les critères éthiques et juridiques si participation humaine envisagée : mandat, information, volontariat, pauses/arrêt, minimisation et traitement autorisé. Aucun enregistrement ou recrutement sans autorisation distincte ; aucune donnée sensible réelle.
5. Vérifier les moyens et les éventuels coûts ; toute dépense, service externe, envoi réel ou accès à tiers exige autorisation spécifique. Ne pas confondre poste étudiant et sandbox.
6. Définir arrêts : donnée réelle, secret, cible non autorisée, panne hors périmètre, intervention d'une personne non consentante ou retrait du mandat. Aucune suppression de ressource hors autorisation.

## Critères et sorties
Chaque permission et précondition possède une preuve ou un statut INCONNU/BLOCKED. La disponibilité d'un participant ou d'une équipe de support n'est pas présumée. Livrables futurs : fiche de mandat, inventaire et limitations ; transmettre à [09.2](SS-09-2-PERIMETRE-COUVERTURE.md).

## Risque
Traiter un plan antérieur comme preuve de fonctionnement ou faire intervenir un utilisateur sans cadre approprié. Sans droit, rester en documentation.

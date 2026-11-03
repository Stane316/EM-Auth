# Sous-sprint 10.4 — Intégration et pilote sous autorisation

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h, hors attentes et imprévus.

## Objectif
Uniquement après décision G3 et autorisations spécifiques, accompagner une intégration et exécuter les essais du pilote sur le périmètre exact choisi. Cette fiche ne lance aucun pilote et ne présume qu'un client existe.

## Préconditions cumulatives
- Organisation, application, propriétaire, fenêtres, contacts et mandat écrit ; G3 effectivement décidée par les personnes habilitées pour la version et la portée exactes.
- Compatibilité et sécurité qualifiées ; tests, seuils, revue indépendante, contrôles d'accès et de retrait par cible, MFA sensible et récupération contrôlée ; écarts critiques levés ou décision explicitement documentée sans supprimer une protection indispensable.
- Traitements, rôles, base applicable, contrats, information, formalités et transferts vérifiés avec les acteurs compétents et autorisations réellement obtenues ; consentement recueilli uniquement si pertinent ou requis. Pas de données réelles avant ces conditions.
- Hébergement et budget autorisés ; support, suppléant, deuxième approbateur et réponse incident identifiés et disponibles ; sauvegarde/restauration/réconciliation et stratégie de sortie adaptées au périmètre.
- Tests [10.3](SS-10-3-TEST-FIRST-G3.md) écrits avant changements et premier échec attendu documenté lorsqu'applicable ; calendrier, moyen d'arrêt et retour arrière contrôlés.

## Activités futures
1. Vérifier immédiatement avant action la validité des mandats, des autorisations et de la cible ; refuser toute extension de périmètre non approuvée. Préférer données fictives lorsque possible.
2. Réaliser l'intégration accompagnée et les configurations explicitement autorisées ; appliquer contrôle des droits côté ressource, accès directs maîtrisés et secrets hors journaux. Pas de développement de protocole ou crypto maison.
3. Exécuter les mêmes tests préalables et les essais négatifs autorisés : interop, droits, MFA/récupération et retrait avec observation par cible. En cas d'absence de cible ou de seuil : INCONNU, escalade et pas de succès global.
4. Exercer support, incident et restauration dans les limites permises ; pas de coupure réelle, notification externe ou test destructif hors mandat. Si un défaut critique survient, arrêter les opérations concernées, conserver des preuves expurgées et alerter les responsables.
5. Vérifier la réversibilité et l'export seulement selon contrat et autorisation ; les facteurs non portables peuvent nécessiter réenrôlement. Ne pas promettre suppression d'une copie ou d'un système non contrôlé.
6. Documenter résultats, incidents, cibles, versions, frais effectivement engagés et décision d'arrêt ou de poursuite. Ne pas prolonger le pilote ou convertir en exploitation continue sans décision et conditions G4.

## Critères de sortie
Seuls les scénarios exécutés dans leur périmètre peuvent être qualifiés PASS/FAIL ; doubles, outils et cibles absentes identifiés. Aucune conformité, sécurité globale ou acceptation métier n'est déduite d'un résultat partiel. Si condition juridique, sécurité ou support critique manquante : BLOCKED et pas de pilote.

## Sorties si exécuté
Rapport d'intégration et d'essais, preuves expurgées, registre d'incidents/écarts, coûts et bilan du pilote ; transmettre à [10.5](SS-10-5-BILAN-TRANSITION.md). Aucune exécution n'est réalisée par cette fiche.

## Risque majeur
Une action au-delà du mandat ou un traitement non autorisé expose les personnes et l'organisation. Arrêter, préserver les faits, prévenir les responsables et suivre la procédure applicable sans inventer de délai légal.

# Sous-sprint 09.2 — Périmètre et couverture M01–M13

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 2 h ; total 5 h, soit 1,25 journée théorique de 4 h.

## Objectif
Établir la traçabilité du MVP synthétique : besoins M01–M13, exigences et tests candidats, parcours et preuves disponibles. Séparer capacité technique de laboratoire, décision métier et exigence juridique.

## Entrées
[09.1](SS-09-1-MANDAT-PREREQUIS.md), [périmètre P12](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/MVP_SCOPE.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [matrice P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md), [tests UX P14](../../../EM-AUTH/05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md), [audit sémantique P18](../../../EM-AUTH/09-VALIDATION/COHERENCE_AUDIT.md).

## Activités
1. Définir les champs : besoin, exigence, scénario, précondition, composant/cible, mode de preuve, résultat, seuil, responsable pressenti, décision et limite. Identifier sources et versions.
2. Revoir les 13 besoins et les 36 exigences candidates ; rattacher les scénarios S09/P13/P14 applicables sans supposer qu'un seul parcours couvre entièrement un besoin.
3. Cartographier parcours : qualification, enrôlement, accès fort, autorisation, récupération, retrait, session et panne, journaux, sauvegarde, assistance et sortie. Les correspondances de risques doivent conserver le sens corrigé en P18.
4. Qualifier les points non démontrables purement en laboratoire : mandat client réel, droits/traitements, deux opérateurs effectifs, seuils métier, SLA, validation d'utilité, coût total et contrat. Les conserver INCONNUS ou NON EXÉCUTÉS.
5. Définir les seuils **de laboratoire** si une autorité les décide ; ne pas en faire des objectifs métier. N/A seulement après justification et vérification d'un contrôle équivalent quand nécessaire.
6. Vérifier critères de J2 : intégration, sécurité, UX, support et restauration démontrés dans le périmètre contrôlé, avec écarts revus ; si une preuve manque, J2 BLOCKED/INCONNU selon le cas.

## Critères et sorties
Avant revue : grille de couverture et liste de critères. Après revue : M01–M13 et 36 exigences recensés, correspondances sémantiques vérifiées ou à confirmer, aucune preuve ou validation client inventée. Livrables futurs : matrice versionnée, liste des parcours et décisions ; transmettre à [09.3](SS-09-3-TEST-FIRST-E2E.md).

## Risque
Assimiler « exigence recensée » à « besoin satisfait ». Conserver séparément couverture documentaire, résultat du test, acceptation et porte de décision.

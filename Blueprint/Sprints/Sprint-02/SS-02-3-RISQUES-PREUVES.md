# Sous-sprint 02.3 — Risques, exigences et preuves

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Relier les menaces aux frontières de confiance, exigences candidates, scénarios négatifs et preuves nécessaires. Préparer des critères de décision sans déclarer les tests exécutés ni attribuer des scores arbitraires.

## Entrées
Sorties réelles de [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md) et [02.2](SS-02-2-DONNEES-FRONTIERES.md), si elles existent ; [modèle de menaces P04](../../../EM-AUTH/02-SECURITY-RESEARCH/THREAT_MODEL.md), [récupération P06](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md), [sessions P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [traçabilité P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md), [audit de cohérence P18](../../../EM-AUTH/09-VALIDATION/COHERENCE_AUDIT.md). En l'absence de résultats antérieurs, travailler sur hypothèses et signaler les éléments manquants.

## Activités
1. Fixer avant analyse la structure : menace, actif/frontière, scénario, impact, condition, contrôle proposé, exigence, test futur, preuve existante, propriétaire à désigner et décision liée. Qualifier vraisemblance/impact sans inventer de statistiques ; utiliser « non évalué » si absence d'information.
2. Revoir phishing et adversary-in-the-middle, enrôlement et récupération frauduleuse, perte de facteur, accès privilégié, usurpation de session, contournement d'application, révocation incomplète, fuite de données ou secrets, panne et compromission de dépendance.
3. Pour chaque scénario, rechercher l'exigence candidate et le test associé ; contrôler le sens de toute correspondance avec le registre et les corrections P18. Si le lien n'est pas établi, le marquer « à confirmer » plutôt qu'utiliser un identifiant au hasard.
4. Identifier les paramètres et preuves absents : personnes pour le double contrôle, politique MFA et appareils compatibles, seuil de retrait par cible, RTO/RPO, SLO, conservation, niveaux de support, configuration réelle et résultats de test.
5. Préparer des critères négatifs testables pour faux domaine/AiTM, récupération usurpée, retrait avec session/jeton existant, autorisation manquante et restauration d'une sauvegarde antérieure à un retrait. Les seuils restent à convenir ; aucun système n'est testé ici.
6. Décrire la réponse et le décideur pressenti, l'étape bloquée et les conditions de preuve. Ne pas conclure « risque résiduel accepté » sans décision documentée de la personne habilitée.

## Correspondances prioritaires à vérifier

| Scénario | Exigence candidate / futur test | Résultat attendu, non observé |
|---|---|---|
| Phishing, privilèges | REQ-13-05 / T13-05 | MFA résistante au phishing pour privilège et action sensible ; refus d'un OTP seul. |
| Reprise frauduleuse | REQ-13-08 / T13-08 | Preuve indépendante et double contrôle ; refus sans contrôles. |
| Retrait multi-cibles | REQ-13-12 / T13-12 | Refus observé sur chaque cible dans un seuil à convenir ; cible non observée = INCONNU. |
| Autorisation métier | REQ-13-14 / T13-14 | Accès direct ou action sans droit refusé côté ressource. |
| Session et panne | REQ-13-18 et 21 / T13-18 et 21 | Protection du cookie ; refus sûr d'une action sensible si contrôle indisponible. |
| Restauration | REQ-13-27 / T13-27 | Réconcilier les retraits post-sauvegarde avant réouverture. |

Ces correspondances sont des points de départ à vérifier dans les sources, pas des résultats de test ni une liste exhaustive de risques.

## Critères et contrôle documentaire
Avant correction : relever les écarts entre risques, exigences et scénarios. Après correction : chaque relation comporte justification et référence ; les situations sans preuve restent NON EXÉCUTÉES ou INCONNUES selon le cas. Aucun niveau de conformité, résistance, délai ou disponibilité n'est affirmé sans essai et décision appropriés.

## Sorties et transfert
Livrables futurs : registre de risques daté avec sens et sources, tableau exigences–scénarios–preuves, paramètres ouverts et priorités conditionnelles ; transmettre à [02.4](SS-02-4-ARBITRAGE-TRANSITION.md).

## Risques propres
Fausse assurance par tests purement nominaux, double utilisé comme preuve d'intégration, confusion d'identifiants de risques, acceptation implicite d'une vulnérabilité. Toute lacune critique est explicite et rattachée à la porte concernée.

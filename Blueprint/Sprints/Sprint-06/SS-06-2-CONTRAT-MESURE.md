# Sous-sprint 06.2 — Contrat de retrait et protocole de mesure

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Définir avant code et essais les transitions fictives, responsabilités, limites des jetons et mesures par cible. Aucun seuil réel n'est imposé ou considéré comme approuvé.

## Entrées
[06.1](SS-06-1-MANDAT-PREREQUIS.md), [modèle de sessions P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md), [tests et mesure P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md), [cycle P06](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md), [architecture](../../../EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md), [exigences](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md).

## Activités
1. Cartographier identité et source d'autorité, rôle, ordre de retrait, compte IdP, session BFF/RP, access token, refresh token, API et caches. Indiquer responsable, frontière, état, preuve et inconnu pour chaque objet.
2. Définir les transitions candidates : création approuvée, suspension, retrait de rôle, déconnexion locale, révocation IdP et réconciliation. Éviter de confondre désactivation d'un facteur, fermeture de session et retrait de toutes les autorisations.
3. Décrire par cible comment vérifier l'état et refuser : session locale, nouvel accès IdP, API réelle de test, token autonome, renouvellement et caches. Le mécanisme de contrôle réel est à choisir et tester ; un JWT accepté jusqu'à expiration peut créer une fenêtre résiduelle.
4. Définir le comportement des demandes en cours, le traitement d'une cible non répondante, la réconciliation et l'alerte. Action sensible : refus lorsque l'état nécessaire est invérifiable. Les cas non sensibles dépendent d'une politique documentée à approuver.
5. Définir avant mesure : t0 ordre autorisé, t1 traitement source, t2 effet IdP, dernière acceptation et premier refus stable t3, confirmation t4 ; cadence, horloges, critères de stabilité, cibles/répliques, seuils fictifs et incertitude. Une réponse 200 n'est pas une preuve de propagation.
6. Séparer un seuil **de laboratoire** explicitement choisi pour un test d'un seuil métier/client à définir. Si aucun seuil d'acceptation métier n'existe, conclusion métier INCONNUE même après un test technique concluant.

## Exemple de fiche de cible

| Champ | Valeur à renseigner au moment du test |
|---|---|
| Cible / rôle | IdP, BFF/RP ou API fictive ; version et réplique observées. |
| Contrôle | Session, droit, JWT ou refresh ; mécanisme et cache effectivement configurés. |
| Chronologie | t0, t1/t2 si observables, dernière acceptation, premier refus stable, cadence et incertitude. |
| Seuil | Valeur et autorité l'ayant définie ; sinon INCONNU. |
| Résultat | PASS/FAIL seulement selon observation et seuil applicable ; INCONNU si cible non observée. |

## Contrôles et sorties
Avant revue : grille de complétude pour cibles, transitions, pannes et mesure. Après revue : chaque élément est sourcé ou explicitement inconnu ; aucune promesse de propagation instantanée. Livrables futurs : contrat logique, matrice cibles et protocole de mesure ; transmettre à [06.3](SS-06-3-TEST-FIRST.md).

## Risque
Assimiler une déconnexion IdP ou réponse 200 à la fin d'un jeton autonome sur une API. Vérifier séparément chaque cible et informer si une fenêtre résiduelle subsiste.

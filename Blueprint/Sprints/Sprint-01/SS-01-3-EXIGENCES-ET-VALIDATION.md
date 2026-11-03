# Sous-sprint 01.3 — Exigences et stratégie de validation

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Établir que chaque exigence candidate du cahier a un critère vérifiable, un scénario de test et un état de preuve clairement séparé de la décision d'approbation. Préparer la validation future ; ne pas exécuter de tests produit dans ce sous-sprint documentaire.

## Entrées
Version du cahier transmise par [01.2](SS-01-2-CAHIER-ET-COHERENCE.md) ; [REQ-13-01 à 36](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) ; [T13-01 à 36](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) ; [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md) ; [audit sémantique P18](../../../EM-AUTH/09-VALIDATION/COHERENCE_AUDIT.md).

## Activités
1. Définir avant vérification les colonnes minimales : ID exigence, besoin M01–M13, formulation, scénario T13, résultat attendu, précondition, responsable à désigner, environnement, preuve, état et décision manquante.
2. Contrôler les 36 exigences et leur test correspondant ; relever manquants, doublons, écarts de sens, tests non applicables au profil et protections équivalentes à définir.
3. Examiner particulièrement : enrôlement et récupération à double contrôle (REQ-13-04/08/09), MFA résistante au phishing (05), retrait mesuré par cible (11–13), autorisation côté ressource (14), contrôles OIDC (16), sessions et jetons (18–21/36), sauvegarde et réconciliation (26/27), accessibilité (30/31), sortie (32).
4. Qualifier les paramètres non définis : profil d'authentification, durée et fraîcheur, seuil de retrait par cible, RTO/RPO, SLO, conservation, disponibilité support, appareils et acceptation UX. Sans seuil ni preuve, résultat **INCONNU ou NON EXÉCUTÉ** selon le cas ; ne pas choisir de valeur arbitraire.
5. Réconcilier la sémantique des liens de risques avec P18 ; identifier les différences éventuelles sans modifier les registres historiques.
6. Préparer la procédure d'exécution future : écrire les tests exécutables et observer un échec du comportement manquant avant code autorisé ; distinguer tests à doubles et intégration sur composants réels. Réserver les accès, les données réelles et l'infrastructure à leurs autorisations.

## Exemple de fiche de vérification proposée

| Champ | Exemple documentaire |
|---|---|
| Exigence | REQ-13-12 — retrait effectif sur toutes les cibles incluses. |
| Scénario | T13-12 : ordre autorisé, chronométrer jusqu'au dernier refus observé par application et API. |
| Résultat attendu | Chaque cible refuse dans le seuil convenu ; si une cible ne répond pas : INCONNU et escalade, jamais succès global. |
| Préconditions | Cibles et seuils approuvés, environnement de test et opérateur autorisés. |
| État actuel | NON EXÉCUTÉ ; aucun temps de révocation ni résultat produit mesuré. |
| Preuve future | Date, versions, cible, mesures, logs expurgés, résultat et décision. |

## Critères et tests documentaires
Avant correction : liste des correspondances et écarts. Après correction : **36 identifiants uniques, 36 scénarios correspondants**, sans disparition d'assertion ni substitution d'un test simulé à une preuve réelle. Toute inapplicabilité est motivée. Les critères critiques sans seuil ou responsable restent explicitement ouverts.

## Sorties et transfert
Matrice de traçabilité datée, registre des critères/seuils ouverts, scénarios prioritaires et rapport de contrôle ; transmettre les points d'arbitrage à [01.4](SS-01-4-ARBITRAGE-ET-TRANSITION.md). Les matrices de ce plan sont des livrables attendus **si le sous-sprint est exécuté**, pas des fichiers déjà créés.

## Risques
Confondre test décrit et test réussi ; sélectionner un seuil sans contexte ; attribuer incorrectement un risque malgré un identifiant valide ; accepter un échec d'infrastructure comme échec fonctionnel prévu. Toute situation est consignée et empêche une conclusion positive non justifiée.

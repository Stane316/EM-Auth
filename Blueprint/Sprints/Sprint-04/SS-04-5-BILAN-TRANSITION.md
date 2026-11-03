# Sous-sprint 04.5 — Bilan et relais vers S05

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 2 h, humain actif 1 h ; total 3 h, soit 0,75 journée théorique de 4 h, hors attente de décision.

## Objectif
Rassembler les preuves et réserves de l'intégration synthétique et préparer la suite sur la MFA et la récupération sans lancer automatiquement S05.

## Entrées
Résultats effectivement disponibles de [04.1](SS-04-1-MANDAT-PREREQUIS.md), [04.2](SS-04-2-CONTRAT-OIDC.md), [04.3](SS-04-3-TEST-FIRST.md) et [04.4](SS-04-4-INTEGRATION-BFF.md) ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md). Si une étape n'a pas été exécutée, le préciser et ne rien supposer.

## Activités
1. Rassembler mandat, versions, environnement, données fictives, composants réels et ressources conservées ; noter ce qui n'a pas été autorisé.
2. Consolider scénarios S04-T01 à T09 : préconditions, test avant code, résultat initial, même assertion après, preuve et limites. Séparer intégration Keycloak réelle, tests à doubles et scénarios impossibles à observer sur un IdP réel.
3. Qualifier les écarts de session, CSRF, jetons, contrôle de droits, indisponibilité et secret ; tout risque critique ou preuve manquante bloque le scénario ou la clôture correspondante.
4. Décrire ce que S04 démontre et ne démontre pas : la connexion et les contrôles testés ne prouvent ni MFA résistante au phishing, ni récupération sûre, ni révocation globale, ni disponibilité de production, ni conformité.
5. Préparer S05 : critères candidats WebAuthn, enrôlement, perte, fraude au support et double contrôle ; besoins d'authentificateurs et d'opérateurs à confirmer. Ce sont des objectifs futurs, pas des résultats de S04.
6. Présenter le bilan et consigner toute décision réelle avec auteur, date, version, périmètre et réserves. Ne pas créer le dossier détaillé S05 ni l'exécuter sans demande et autorisations appropriées.

## Critères de sortie et statuts
Bilan reproductible, sans secrets ; états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur les preuves ; CI et doubles identifiés le cas échéant ; clôture technique non déclarée si un scénario critique manque. Accord sur la suite seulement si preuve explicite ; sinon EN ATTENTE.

## Sorties si exécuté
Rapport de scénarios, tableau d'écarts, état des ressources et autorisations, bilan S04 et fiche de transmission S05. Ces livrables sont attendus lors de l'exécution, non créés par ce plan.

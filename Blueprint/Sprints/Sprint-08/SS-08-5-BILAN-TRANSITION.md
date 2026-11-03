# Sous-sprint 08.5 — Bilan et relais vers S09

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h, hors attentes de décision.

## Objectif
Rassembler les preuves réellement obtenues sur sauvegarde, pannes, alertes et restauration ; présenter les limites et préparer S09 sans prétendre que le MVP ou le pilote est prêt.

## Entrées
Résultats effectifs de [08.1](SS-08-1-MANDAT-PREREQUIS.md), [08.2](SS-08-2-STRATEGIE-REPRISE.md), [08.3](SS-08-3-TEST-FIRST.md) et [08.4](SS-08-4-EXERCICES-SYNTHETIQUES.md), s'ils existent ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md). Une fiche de plan n'atteste pas une exécution.

## Activités
1. Relever uniquement les mandats, versions, composants, copies fictives, clés et cibles réellement documentés ; indiquer les étapes non réalisées et leurs raisons.
2. Consolider S08-T01 à T10 : préconditions, résultats initial/final, mode réel/double, preuve expurgée, cible, rôles et limites. Distinguer copie créée, déchiffrement, restauration et reprise métier sûre.
3. Présenter `t0`, `tp`, `tr`, `tv`, écritures récupérées/perdues, incertitudes et seuils locaux. L'heure de fin de sauvegarde n'est pas automatiquement `tp` ; sans RTO/RPO métier approuvé, état de conformité métier INCONNU.
4. Vérifier l'état de la trace indépendante et des retraits réconciliés, ainsi que les cibles non observées. Signaler toute réouverture non autorisée ou preuve absente ; cas critique échoué bloque la porte de pilote correspondante.
5. Préparer S09 : parcours intégrés synthétiques, UX, support, coupure réseau et exigences M01–M13 ; indiquer les dépendances et résultats qui doivent être revérifiés. Ces travaux sont futurs, non exécutés.
6. Présenter la décision et enregistrer auteur habilité, date, version, périmètre et réserves si réellement reçue ; sinon EN ATTENTE. Ne pas créer le dossier S09 ni exécuter ses travaux sans demande et autorisation.

## Critères et sorties
Bilan reproductible et expurgé ; états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Aucune preuve de délivrabilité réelle déduite d'un simulateur, ni de service réel déduite d'un laboratoire. Livrables futurs : rapport S08, mesures, écarts, état des ressources et relais S09.

## Risque majeur
Présenter une copie ou un démarrage de base comme une reprise métier sûre ; exiger une restauration contrôlée, réconciliation et vérification des accès réellement observées.

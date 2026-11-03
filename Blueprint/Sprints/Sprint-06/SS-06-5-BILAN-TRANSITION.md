# Sous-sprint 06.5 — Bilan et relais vers S07

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h, hors attentes de décision.

## Objectif
Rassembler les observations de retrait par cible, les incertitudes et les preuves de non-régression, puis préparer le durcissement et la chaîne CI de S07 sans lancer automatiquement ce sprint.

## Entrées
Résultats réellement disponibles de [06.1](SS-06-1-MANDAT-PREREQUIS.md), [06.2](SS-06-2-CONTRAT-MESURE.md), [06.3](SS-06-3-TEST-FIRST.md) et [06.4](SS-06-4-ESSAIS-SYNTHETIQUES.md) ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md). Une fiche de plan ne constitue pas une preuve d'exécution.

## Activités
1. Relever seulement mandats, versions, banc, API, comptes fictifs, cibles et répliques réellement documentés ; indiquer toute étape non réalisée.
2. Consolider S06-T01–T10 : préconditions, assertions, observation initiale et finale, vrais composants ou doubles, cibles, cadence, horloges, seuil de laboratoire, résultats et preuves expurgées.
3. Présenter pour chaque cible dernière acceptation observée, premier refus stable, marge et statut ; si une cible manque ou un seuil métier est absent, conserver INCONNU pour la conclusion concernée. Ne pas prétendre que toutes les sessions ou répliques sont closes.
4. Examiner écarts et risques : JWT encore valide, session résiduelle, refresh accepté, cache, action en cours, échec de réconciliation, poste partagé, donnée/secret exposé ou API de test absente. Aucun risque n'est déclaré accepté sans décision réelle.
5. Préparer S07 : inventaire des versions, correctifs et exceptions, protection des dépôts, tests de fuite de secrets, contrôle de dépendances et CI avec protections effectivement disponibles. Ce sont des travaux futurs, pas des résultats de S06.
6. Présenter la décision de clôture et la suite ; consigner auteur habilité, date, version, portée et réserves uniquement si preuve explicite. Ne pas créer le dossier détaillé S07 ni l'exécuter sans demande et autorisations.

## Critères et sorties
Bilan reproductible et expurgé ; statut PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ conforme aux preuves ; distinction laboratoire/métier et réel/double. Cas critique manquant ou cible non observée bloque la conclusion correspondante. Livrables futurs : bilan S06, tableau de mesures, écarts, risques, état des ressources et relais S07.

## Risque majeur
Présenter un refus observé dans une fenêtre limitée comme une garantie de révocation globale et permanente. Limiter explicitement la portée de chaque mesure et soumettre les seuils à validation.

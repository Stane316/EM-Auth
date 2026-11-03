# Sous-sprint 07.4 — Contrôles, revue et protection de branche

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Sous mandat et après tests-first, appliquer les contrôles nécessaires au laboratoire, exécuter les scans appropriés et vérifier sur les moyens réellement disponibles les protections de dépôt et la revue distincte. Cette fiche n'exécute aucune action.

## Préconditions cumulatives
- G2 couvre S07 ainsi que chaque scan, configuration, dépôt, branche, runner, accès réseau et opérateur ; aucun compte ou achat sans autorisation spécifique.
- Les résultats et versions pertinentes des sprints précédents sont réellement disponibles, ou les tests concernés sont marqués NON EXÉCUTÉS.
- Outils, tests [07.3](SS-07-3-TEST-FIRST-CI.md) et environnement valides ; échec attendu du contrôle manquant documenté avant changement ; fixtures non fonctionnelles et données fictives uniquement.
- Plan de forge, fonctionnalités privées, droits administrateurs et disponibilité d'un réviseur compétent distinct établis si protection de branche et revue sont testées.

## Activités futures
1. Revoir les limites du mandat et les composants effectifs ; aucun scan ou test d'abus sur un système tiers ou de production sans autorisation expresse.
2. Appliquer les corrections autorisées aux dépendances et configurations ; si body-parser est présent, vérifier la version réellement résolue contre les avis actuels, corriger si requis et rejouer les tests ; s'il est absent, justifier N/A.
3. Exécuter les contrôles de secrets avec marqueurs synthétiques non fonctionnels, analyse de dépendances/licences, analyse statique et contrôles de configuration/images si applicables. Consigner outils, versions, règles, couverture, exceptions et limites sans valeurs secrètes.
4. Sur une forge privée réellement autorisée, vérifier la règle technique de branche : tentative d'action interdite, exigence de revue par une personne distincte et résultat observé, sans contourner les règles ni toucher un dépôt tiers. Ne pas créer de compte, changer de plan ou engager de dépense sans accord.
5. Exécuter si autorisé la CI avec permissions minimales, sans secrets de production et sans exécuter du code ou des artefacts non fiables dans un contexte privilégié. Sinon exécuter les contrôles locaux permis et déclarer CI/branche **NON EXÉCUTÉE ou BLOCKED** ; le repli n'est pas une équivalence.
6. Produire si faisable SBOM, empreintes et provenance liés à la source et au build ; vérifier ce qui est réellement attesté et documenter les limites. Un digest ne prouve pas que le code est sain.
7. Rejouer les mêmes tests et les non-régressions disponibles, en distinguant doubles et composants réels. Ne pas supprimer d'assertion ; consigner toute correction légitime et retest. En cas de secret réel détecté, interrompre, ne pas republier la valeur, escalader selon le mandat et faire qualifier révocation/rotation par le responsable.

## Critères de sortie
Résultats liés aux versions, outils, périmètres, règles, observations et preuves expurgées. Scanner absent ou dépôt non autorisé = INCONNU/NON EXÉCUTÉ ; aucune preuve de branche protégée sans contrôle effectif. Faille critique non traitée ou revue indispensable absente bloque la porte correspondante. Les contrôles locaux ne sont pas présentés comme une certification.

## Sorties si exécuté
Rapport de tests/scans, inventaire des versions et avis, preuve de branche/revue si obtenue, SBOM/provenance si faisables, registre d'écarts et état des ressources ; transmettre à [07.5](SS-07-5-BILAN-TRANSITION.md).

## Risques
Fuite de secrets, privilèges excessifs, détection incomplète, installation ou facturation non autorisée, fusion sans réviseur. Suspendre l'action hors mandat et documenter la portée des preuves.

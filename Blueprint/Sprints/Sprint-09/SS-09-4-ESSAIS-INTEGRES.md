# Sous-sprint 09.4 — Essais intégrés de sécurité, support et UX

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Sous mandat et après tests-first, relier les composants synthétiques disponibles et exécuter les parcours E2E autorisés, y compris sécurité, poste partagé, coupure réseau, assistance et restauration. Ce document n'exécute aucun essai.

## Préconditions cumulatives
- G2 couvre explicitement S09 et chacune des actions : code/tests, appareils, identités fictives, composants, panne, support, sauvegarde/restauration, réseau, conservation et arrêt ; services externes, participants, achats et données réelles exigent d'autres autorisations.
- Pile de laboratoire avec IdP, BFF/application, API et base nécessaires réellement disponibles, versions documentées ; prérequis S08 et éventuelles preuves de restauration identifiés sans les supposer.
- Couverture [09.2](SS-09-2-PERIMETRE-COUVERTURE.md), tests [09.3](SS-09-3-TEST-FIRST-E2E.md) et premier échec attendu du comportement nominal manquant documenté sur environnement valide.
- Jeux, comptes, canaux et opérateurs fictifs ; aucun secret réel dans les preuves. Participants humains, s'il y en a, informés, volontaires et autorisés ; collecte minimale et droit d'arrêt.

## Activités futures
1. Relire mandat, réseau, cibles, versions et jeux ; arrêter si présence de données réelles, service tiers non autorisé, personne non consentante ou sortie réseau hors périmètre.
2. Relier les composants autorisés et rejouer les tests S09-T01–T04 : enrôlement, authentification forte, autorisation côté ressource, récupération fictive et retrait par cible. Qualifier IdP réel de laboratoire, doubles, facteurs virtuels/physiques et rôles simulés ; ne pas déduire une équipe de support réelle.
3. Exécuter S09-T05–T06 : poste partagé, rejeu et coupure avant émission puis après effet avant réponse. Si effet serveur non observable : INCONNU ; vérifier l'état sous mandat et ne pas réémettre automatiquement la mutation.
4. Exercer S09-T07 : navigation clavier, focus, erreurs et aide ; lecteur d'écran et équipements autorisés si disponibles. Énoncer combinaisons et limites ; ne pas revendiquer une conformité WCAG globale.
5. Vérifier S09-T08–T10 selon leur disponibilité : restauration isolée avec trace de retrait indépendante et refus par cible, journaux/alertes minimisés, export/mapping fictifs et coûts encore inconnus. Un support joué ou simulateur ne prouve ni une restauration réelle ni une délivrabilité fournisseur.
6. Rejouer les mêmes assertions, notamment négatives ; ne pas supprimer ou affaiblir un test. Documenter toute correction légitime et son retest. Pannes de précondition, cibles indisponibles et contrôles non exécutés restent distincts des FAIL fonctionnels.
7. Expurger les preuves ; aucun mot de passe, OTP, code, jeton, cookie, secret, biométrie ou justificatif réel. Arrêter ou conserver les ressources selon mandat, sans suppression hors périmètre.

## Critères de sortie
Résultats datés par scénario, composants, version, appareil, mode de preuve et limite ; état métier inconnu si seuil ou validation client manque. Aucune clôture J2 si support/restauration de son périmètre restent non démontrés ; aucune conclusion de pilote sans G3.

## Sorties si exécuté
Rapport E2E/UX/sécurité, couverture mise à jour, preuves expurgées, écarts, état des ressources et limitations ; transmettre à [09.5](SS-09-5-BILAN-TRANSITION.md).

## Risques
Fuite de données, prétention de conformité, faux retour utilisateur, panne après effet provoquant un doublon ou résurrection de droits. Suspendre l'essai hors mandat et conserver INCONNU quand la cible n'est pas observée.

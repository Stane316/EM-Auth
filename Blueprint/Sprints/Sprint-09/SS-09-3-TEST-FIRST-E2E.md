# Sous-sprint 09.3 — Tests d'abord et parcours intégrés

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat, écrire avant tout changement les tests exécutables des parcours intégrés synthétiques et des contrôles critiques, avec scénarios négatifs, UX et panne. Distinguer composants réellement exécutés, doubles et participation humaine.

## Entrées et préconditions
[09.1](SS-09-1-MANDAT-PREREQUIS.md), [09.2](SS-09-2-PERIMETRE-COUVERTURE.md), [tests P16](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md), [tests UX P14](../../../EM-AUTH/05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md), [tests P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md). Mandat d'écriture/exécution, données fictives, environnement valide et composants autorisés.

## Activités
1. Définir S09-T01–T10 : préconditions, acteurs fictifs, composants, cibles, appareils, assertions, résultats attendus, seuil de laboratoire éventuel, modes de preuve, procédure d'arrêt et trace minimale. Associer les besoins et exigences pertinents sans fausse couverture.
2. Après autorisation, écrire les tests exécutables **avant** le comportement ou changement visé ; exécuter au moins le test nominal du comportement manquant en environnement valide et enregistrer l'échec attendu. Panne de navigateur, d'IdP, de base ou appareil absent = BLOCKED/INCONNU, pas rouge fonctionnel.
3. Écrire aussi les refus avant réalisation : invitation invalide, droits absents, facteur insuffisant, fraude à la récupération, cible de retrait inaccessible, session rejouée et perte de réseau. Un refus sûr déjà présent peut passer ; ne pas affaiblir la sécurité pour fabriquer un rouge.
4. Préparer des E2E sur IdP, BFF/application, API et base **réellement exécutés en laboratoire** ; identifier mocks et dispositifs virtuels. Les doubles servent des cas limités et ne remplacent pas la preuve intégrée réelle.
5. Prévoir les deux moments de coupure réseau : avant émission et après effet serveur mais avant réponse. Dans le second cas, enregistrer résultat INCONNU, vérifier l'état sous autorisation et éviter toute réémission automatique pouvant provoquer un doublon.
6. Préparer protocoles clavier, focus, lecteur d'écran si disponible, poste partagé et assistance sans demander secrets ou données personnelles réelles. Participation humaine et enregistrements nécessitent mandat et cadre adéquat ; aucun participant n'est présumé.
7. Préparer vérification de support et restauration : preuve indépendante de réconciliation des retraits, cible isolée et communications externes neutralisées ; simulation à qualifier. Rejouer après changement les mêmes assertions, sans suppression ni affaiblissement ; documenter toute correction légitime et retester.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S09-T06 — coupure après effet serveur et avant réception de la réponse. |
| Préconditions | Pile de laboratoire autorisée, mutation fictive, moyen d'observer l'effet sans secret. |
| Assertion | État initial INCONNU, pas de réémission automatique ; vérification autorisée évitant le doublon. |
| Catégorie | E2E sur composants réellement exécutés ; dispositif de coupure et éventuels doubles identifiés. |
| Résultat | État réellement observé, versions, preuves expurgées et limites ; aucun PASS présumé. |

## Critères et sorties
Suite réellement exécutable et résultat nominal initial attendu avant 09.4 ; cas négatifs, niveaux de preuve et besoins de participation identifiés. Livrables futurs : catalogue, tests autorisés, rapport initial et écarts ; transmettre à [09.4](SS-09-4-ESSAIS-INTEGRES.md).

## Risques
Un mock déclaré E2E, un échec d'infrastructure présenté comme rouge fonctionnel, une panne après effet provoquant un doublon, ou un test d'accessibilité présenté comme certification. Corriger les preuves et garder les limites explicites.

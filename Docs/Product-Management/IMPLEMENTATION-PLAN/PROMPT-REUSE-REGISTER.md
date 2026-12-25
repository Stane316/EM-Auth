# Registre de réemploi et de préparation des prompts

**Statut :** inventaire et préparation uniquement. Les prompts historiques restent archivés; aucun prompt définitif de la nouvelle bibliothèque n’est rédigé ou autorisé par ce plan.
**Registre historique :** [`PROMPT-REUSE-REGISTER.csv`](PROMPT-REUSE-REGISTER.csv) (58 unités avec prompt historique repéré + 56 fiches génériques PP proposées précédemment = 114 lignes). Pour le découpage Phase 5 à jour, les 56 PP-Rxx génériques sont conservées comme trace et remplacées par les [43 sous-phases adaptées](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md) et leur [registre structuré](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv). Aucun prompt final n'est rédigé ou autorisé.

## Constat des fichiers historiques

Chaque `Blueprint/Sprints/Sprint-XX/PROMPTS-SOUS-SPRINTS.md` comporte un tronc commun et instructions par unité; il est référencé dans le CSV pour chaque sous-phase correspondante. Sa présence n’est pas une autorisation courante et certaines formulations sont devenues obsolètes ou incompatibles avec l’autorité actuelle. Ne pas exécuter en bloc ni faire confiance au contenu sans relire la source officielle, les décisions présentes et le code actuel.

| Fichier source | Utilité à conserver | Risque / traitement proposé |
|---|---|---|
| S01 | Cadrage, sources, décisions à tracer et distinction documentation/test. | Plusieurs mentions de cahier non approuvé sont dépassées par la confirmation utilisateur v3; réviser l’autorité avant reprise. |
| S02 | Rôles/données/frontières/risques et états inconnus. | Éviter les assertions historiques de statut/porte; conserver comme étude et questionnaire. |
| S03 | Préconditions, reproductibilité, tests-first, banc synthétique. | Reprendre seulement les deltas R02; ne pas refaire le banc ni confondre le T-10 bloqué à Docker avec un échec produit. |
| S04 | Contrat OIDC, tests négatifs, limites BFF. | Intégrer les corrections Phase 7; distinguer doubles/HTTP local/IdP réel et user app target. |
| S05 | Parcours MFA/récupération, niveaux matériels/humains, préflight. | Les captures de parcours ont une portée limitée; ne pas répéter la preuve d’enrôlement comme acceptation de la suite. |
| S06 | Contrat de retrait, mesures par cible, arrêt sûr, test-first. | Modèles actuels ne sont pas appels réels; intégrer le blocage S06.4 et clarifier les résultats de tests par date/version avant préparation. |
| S07 | Durcissement et contrôles de forge. | Réaffecter à R02 / fini transverse; éviter duplication du travail S03, achat ou activation implicite d’un service. |
| S08 | Reprise, incidents, sauvegarde. | Fusionner/scinder avec R13 sur architecture choisie; aucune panne/restauration réelle sans mandat. |
| S09 | Scénarios intégrés et couverture transversale. | Remplacer le « sprint MVP tout-en-un » par tests intégrés par Ixx; conserver J2 comme revue, non nouvelle story. |
| S10 | Paquet de préparation G3 et conditions pilote. | Strictement conditionnel; aucun contact, compte ou pilote sans autorisation distincte. |
| S11 | Opérations, runbooks, tests/reprise, G4. | Réaffecter la préparation à R13; G4 ne précède pas les preuves d’un pilote G3 autorisé. |
| S12 | Économie, sortie, contrats, sécurité, G5. | R14 pour capacités de sortie/TCO; avis légal, engagement et commercialisation restent hors prompt d’exécution technique automatique. |

## Anciennes fiches PP01–PP04 génériques (conservées comme trace)

Le CSV réserve encore quatre enregistrements génériques pour chacun des R01–R14, soit 56 fiches historiques de préparation. Elles ne décrivent plus le découpage détaillé à utiliser. Pour la Phase 5, suivre les 43 unités métier-spécifiques du nouveau registre; ne pas reconstituer automatiquement quatre PP par sprint.

Le modèle PP historique décrit :

1. **PP01 readiness/mandat** — sources et état courant, cible/version, parties prenantes, porte, permissions, inconnues, condition d’arrêt.
2. **PP02 contrat/tests** — AC couverts, cas positifs/négatifs, préconditions, environnement, niveau de preuve, test-first, résultats attendus et statut si infrastructure absente.
3. **PP03 réalisation** — liste finie de tâches autorisées, code existant à réutiliser, fichiers probables (à confirmer), tests, périmètre non touché, restrictions de données/secrets/services.
4. **PP04 démonstration/clôture** — replays identiques, preuve par AC, revue de sécurité/UX pertinente, critères de fini, mise à jour des registres et point d’arrêt avant le sprint suivant.

Ces entrées ne sont que des fiches de préparation. Elles ne contiennent pas les instructions détaillées à copier dans un agent et ne doivent pas être transformées automatiquement en prompts exécutables avant validation du plan, du Rxx et de ses prérequis.

## Exigences de qualité du prompt définitif futur

- Ancrage des AC par identifiant stable et liens de source; aucune paraphrase qui change leur sens.
- Distinguer le mandat du sprint de l’autorisation sur chaque action externe/réelle; l’absence de prérequis met le cas en BLOCKED.
- Inventorier avant de modifier; réutiliser la réalisation existante; tests-first pour tout comportement/configuration réellement nouveau sous mandat.
- Garder assertion originale après changement; résultats avant/après même commande, version et environnement; distinguer rouge fonctionnel, erreur d’outil et comportement déjà PASS.
- Décrire explicitement données fictives, secrets interdits, surface autorisée, sauvegarde/restauration, arrêt et retour arrière; pas d’accès tiers, d’achat, de publication, de pilote ou de production sans décision correspondante.
- Terminer à l’unité autorisée, avec preuves expurgées, AC mis à jour dans registre canonique, limites/décisions et transmission. Pas d’exécution du Rxx suivant.

La génération complète de prompts finaux est volontairement **hors livrable de cette étape**; elle sera un travail distinct après décision de validation.

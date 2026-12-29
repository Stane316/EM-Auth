# Registre de réemploi et de préparation des prompts

**Statut :** registre historique et bibliothèque de prompts finalisés pour ouverture au préflight. Les 67 prompts sont prêts à être utilisés comme modes opératoires d’unité; aucun n’a été exécuté et aucun mandat d’action produit n’en découle.
**Registre unifié :** [`PROMPT-REUSE-REGISTER.csv`](PROMPT-REUSE-REGISTER.csv) conserve 114 lignes historiques (58 unités avec prompt repéré + 56 propositions génériques PP-Rxx) et ajoute 91 fiches cible avec IDs, chemins exacts, AC et références : 10 masters d’implémentation + 10 prompts de lancement d’implémentation, 14 masters de sprint + 14 prompts de lancement de sprint, et 43 prompts de sous-phase.

Les 24 masters sont des références de périmètre/décision/clôture, pas des prompts autonomes. Les 67 prompts (10 + 14 + 43) sont finalisés selon le standard Phase 7 et prêts à ouvrir pour le préflight de leur unité. Ils conservent les portes d’autorité, d’environnement et de données; finalisation du prompt ≠ mandat d’implémentation, test produit, accès réel, dépense, déploiement ou acceptation d’AC. Les 56 PP-Rxx restent historiques; le découpage courant est celui des [43 sous-phases Phase 5](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md) et de leur [registre structuré](PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv).

## Bibliothèque finalisée — contrôle et ouverture

Le CSV énumère chaque élément avec son type, son ID d’unité, son chemin exact, ses AC et ses sources. La vue 16.5, [`PROMPT-PREPARATION-CONTROL-MATRIX.csv`](PROMPT-PREPARATION-CONTROL-MATRIX.csv), consolide les 91 éléments avec Implementation/Sprint/Sous-phase, documents obligatoires et dépendances. Les lignes `TARGET-*` de type lancement/sous-phase pointent vers les prompts finalisés; les lignes master pointent vers les documents de référence. L’ordre de lecture et les conditions à revalider sont propres à chaque unité. Ouvrir seulement le prompt de l’unité choisie; suivre son préflight et stopper l’action dépendante si une source, autorité ou précondition manque.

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

## Contrat maintenu des prompts d’exécution finalisés

- Ancrage des AC par identifiant stable et liens de source; aucune paraphrase qui change leur sens.
- Distinguer le mandat du sprint de l’autorisation sur chaque action externe/réelle; l’absence de prérequis met le cas en BLOCKED.
- Inventorier avant de modifier; réutiliser la réalisation existante; tests-first pour tout comportement/configuration réellement nouveau sous mandat.
- Garder assertion originale après changement; résultats avant/après même commande, version et environnement; distinguer rouge fonctionnel, erreur d’outil et comportement déjà PASS.
- Décrire explicitement données fictives, secrets interdits, surface autorisée, sauvegarde/restauration, arrêt et retour arrière; pas d’accès tiers, d’achat, de publication, de pilote ou de production sans décision correspondante.
- Terminer à l’unité autorisée, avec preuves expurgées, AC mis à jour dans registre canonique, limites/décisions et transmission. Pas d’exécution du Rxx suivant.

Ces 67 prompts sont finalisés comme instructions d’exécution d’unité et prêts à ouvrir. Ils imposent la revue des sources courantes, du contexte, des tests, des prérequis et des autorisations avant toute action produit; leur présence ne fait pas office de mandat et ne lance jamais automatiquement la sous-phase, le sprint ou l’implémentation suivante.

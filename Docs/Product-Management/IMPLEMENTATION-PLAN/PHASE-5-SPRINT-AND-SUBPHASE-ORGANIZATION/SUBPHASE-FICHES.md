# Phase 5 — Fiches de préparation des sous-phases

Chaque fiche ci-dessous décrit une unité bornée, relayable via un prompt autonome après mandat propre. Ce document n'est pas lui-même une autorisation d'exécution : aucune cible réelle, dépense, notification, export, restauration, pilote ou production n'est autorisé par le plan.

Les AC sont attribués à la sous-phase pour la préparation et la vérification; leur texte canonique demeure dans le backlog. Une sous-phase peut préparer plusieurs AC, mais ne déclare aucune acceptation. Les fichiers et commandes sont des points probables/à confirmer contre le commit d'entrée.

## R01-A — Désigner la cible, son propriétaire et les frontières de mandat

**Sprint :** R01 — Qualification de la cible, des chemins et des données

**1. Identifiant :** R01-A
**2. Intitulé :** Désigner la cible, son propriétaire et les frontières de mandat
**3. Objectif :** Rendre explicites la cible étudiée, l'autorité de revue et les limites d'investigation.
**4. Périmètre :** Recueillir candidat/version/environnements, owners techniques et métier, approbateur, finalité d'étude, actifs exclus et règles d'arrêt. Aucun accès ou contact externe n'est induit par cette fiche.
**5. Capacités concernées :** CF-01
**6. User stories concernées :** US-001
**7. AC concernés :** AC-US001-01. Responsabilité primaire : AC-US001-01
**8. Prérequis :** Mandat de planification autorisé; si le candidat ou l'owner manque, inscrire INCONNU/BLOCKED avec responsable attendu.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md)
**10. Fichiers/composants probablement concernés :** Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md; Blueprint/Documentation/00-GOVERNANCE/OPEN_QUESTIONS.md; aucun registre produit de cible n'est présumé.
**11. Travail attendu :** Créer une fiche cible avec identifiant/version/environnements, propriétaires, approbateur, flux couverts/exclus, source/date de chaque fait, questions et conditions d'arrêt.
**12. Tests à préparer :** Relecture croisée des sources; vérifier qu'une donnée manquante n'est pas remplacée par une hypothèse. Aucun test runtime attendu.
**13. Vérifications techniques :** Vérifier sources, dates, approbateur et distinction fait/hypothèse/inconnu; contrôler qu'aucune portée ne s'étend à une cible tierce.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Sans objet sauf si une surface de gouvernance existe déjà; ne pas concevoir de maquette fictive.
**16. Commandes envisagées :** git diff --check; python scripts/phase5/check_phase5_plan.py
**17. Résultats attendus :** Fiche de cadrage traçable ou statut BLOCKED explicite; aucune couverture globale revendiquée.
**18. Livrables :** Fiche cible et mandat; liste d'inconnues/arrêts.
**19. Conditions de sortie :** Candidat/version, owner et périmètre sont sourcés, ou l'absence est enregistrée sans décision inventée.
**20. Sous-phase suivante :** R01-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R01-B — Recenser les entrées, routes, API et chemins directs

**Sprint :** R01 — Qualification de la cible, des chemins et des données

**1. Identifiant :** R01-B
**2. Intitulé :** Recenser les entrées, routes, API et chemins directs
**3. Objectif :** Identifier les surfaces protégées et non maîtrisées à partir de la configuration réellement disponible.
**4. Périmètre :** Inventorier les points d'entrée et chemins directs, relier chaque route/API à owner et preuve; distinguer exemples synthétiques des routes de la cible.
**5. Capacités concernées :** CF-01
**6. User stories concernées :** US-001
**7. AC concernés :** AC-US001-02. Responsabilité primaire : AC-US001-02
**8. Prérequis :** R01-A terminé; sources de configuration accessibles en lecture. Une cible non disponible limite le travail à un inventaire documentaire/synthétique explicitement étiqueté.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md`](../../../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md)
**10. Fichiers/composants probablement concernés :** app/server.mjs et app/lib/authz.mjs uniquement comme exemple/labo; fichiers de déploiement ou inventaire cible à localiser, non identifiés à ce jour.
**11. Travail attendu :** Comparer routes documentées, code/configuration disponible et parcours directs; annoter couvert/hors-périmètre/inconnu, owner, source et date; lister les voies d'accès non observées.
**12. Tests à préparer :** Échantillonner chemins autorisés, inconnus et directs dans un environnement synthétique; comparer inventaire au routage réel si disponible.
**13. Vérifications techniques :** Contrôle de traçabilité route→owner→source/version; aucun chemin inconnu ne peut être silencieusement classé protégé.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Observer la table/légende des états si une interface documentaire existe; aucune UI utilisateur requise.
**16. Commandes envisagées :** git diff --check; node --test app/tests/04-authz-dependency.test.mjs (si l'inventaire s'appuie sur le labo; ne prouve pas la cible)
**17. Résultats attendus :** Matrice des surfaces avec couverture bornée, chemins directs inconnus explicitement exclus.
**18. Livrables :** Inventaire routes/API/entrées; exceptions et références de configuration.
**19. Conditions de sortie :** Chaque route connue est reliée à une source/owner, et les non-maîtrisées sont marquées hors couverture.
**20. Sous-phase suivante :** R01-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R01-C — Qualifier flux, finalités et décisions sur les données

**Sprint :** R01 — Qualification de la cible, des chemins et des données

**1. Identifiant :** R01-C
**2. Intitulé :** Qualifier flux, finalités et décisions sur les données
**3. Objectif :** Relier les flux de données et finalités aux responsables et décider ce qui reste inconnu avant toute collecte réelle.
**4. Périmètre :** Cartographier données/champs, finalités, destinataires, rétention si sourcée, rôles et bases de décision; préparer les questions pour l'autorité compétente sans rendre d'avis juridique.
**5. Capacités concernées :** CF-18
**6. User stories concernées :** US-023
**7. AC concernés :** AC-US023-01; AC-US023-02. Responsabilité primaire : AC-US023-01; AC-US023-02
**8. Prérequis :** R01-A et R01-B; responsable des flux/approbateur identifié ou absence maintenue comme BLOCKED.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-1-ECOSYSTEM-ANALYSIS/README.md`](../PHASE-1-ECOSYSTEM-ANALYSIS/README.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Documentation/00-GOVERNANCE/SOURCE_REGISTER.md`](../../../../Blueprint/Documentation/00-GOVERNANCE/SOURCE_REGISTER.md)
**10. Fichiers/composants probablement concernés :** Blueprint/Documentation/01-DISCOVERY/; app/fixtures/ uniquement pour les exemples synthétiques; schéma de données cible non identifié.
**11. Travail attendu :** Tracer source→champ→finalité→destinataire/owner; marquer champ nécessaire/superflu à confirmer; construire un registre de décisions et demandes d'arbitrage.
**12. Tests à préparer :** Revue de complétude et échantillons synthétiques; vérifier qu'aucun champ inconnu n'est exporté/collecté dans le dossier.
**13. Vérifications techniques :** Contrôler sources/dates, minimisation proposée, décisions réservées et absence d'affirmation juridique non autorisée.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Revue de lisibilité des tableaux et libellés pour propriétaires non techniques; pas de parcours d'écran présumé.
**16. Commandes envisagées :** git diff --check; python scripts/phase5/check_phase5_plan.py
**17. Résultats attendus :** Matrice de flux/finalités exploitable par R07 et les implémentations, avec décisions et inconnues explicites.
**18. Livrables :** Matrice données/flux; décision register; jeu d'exemples synthétiques si requis.
**19. Conditions de sortie :** US-023 est documentée avec sources/owner ou BLOCKED; aucun traitement réel ni décision juridique n'est implicite.
**20. Sous-phase suivante :** R01 clôture → R03/R04/R07 peuvent consommer les décisions disponibles.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R02-A — Établir la baseline reproductible du dépôt

**Sprint :** R02 — Baseline de la chaîne logicielle et contrôles de livraison

**1. Identifiant :** R02-A
**2. Intitulé :** Établir la baseline reproductible du dépôt
**3. Objectif :** Mesurer l'état au commit de départ et éviter la duplication du banc, des lockfiles et des workflows déjà présents.
**4. Périmètre :** Inspecter versions, commandes, dépendances, répertoires tests, scripts et workflow; exécuter seulement les contrôles locaux disponibles et consigner skips/environnement.
**5. Capacités concernées :** CF-24
**6. User stories concernées :** US-029
**7. AC concernés :** AC-US029-01. Responsabilité primaire : AC-US029-01
**8. Prérequis :** Checkout identifié, Node/Python versions observables; ne pas modifier la chaîne avant baseline.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`app/README.md`](../../../../app/README.md); [`app/package.json`](../../../../app/package.json); [`.github/workflows/ci.yml`](../../../../.github/workflows/ci.yml)
**10. Fichiers/composants probablement concernés :** app/package.json et package-lock.json; bench/package.json; .github/workflows/ci.yml; tests app/tests, tests-s05, tests-s06 et bench/tests.
**11. Travail attendu :** Rejouer les scripts définis; noter versions, commit, durée pertinente, pass/fail/skip, services requis et limites; comparer workflow local et forge sans activer de service.
**12. Tests à préparer :** Tests documentaires et suites locales existantes; vérifier que les préconditions et skips n'ont pas été comptés PASS.
**13. Vérifications techniques :** Node/npm/lockfile/workflow cohérents; commande reproductible; ne pas réinstaller ou mettre à jour sans raison documentée.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Sans objet pour un plan CI; vérifier seulement lisibilité de rapports de build.
**16. Commandes envisagées :** node --version; npm --version; npm --prefix app test; npm --prefix app run test:s05; npm --prefix app run test:s06
**17. Résultats attendus :** Baseline versionnée avec commandes et limites reproductibles, sans revendication de CI hébergée si non exécutée.
**18. Livrables :** Inventaire de baseline et journal de résultats; liste des contrôles déjà présents.
**19. Conditions de sortie :** Commit/versions/commandes/états sont renseignés; duplications identifiées avant toute modification.
**20. Sous-phase suivante :** R02-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R02-B — Qualifier les dépendances et les règles de mise à jour

**Sprint :** R02 — Baseline de la chaîne logicielle et contrôles de livraison

**1. Identifiant :** R02-B
**2. Intitulé :** Qualifier les dépendances et les règles de mise à jour
**3. Objectif :** Définir un contrôle vérifiable pour chaque dépendance, licence, vulnérabilité et exception sans achat ou politique implicite.
**4. Périmètre :** Inspecter lockfiles et sources d'advisory disponibles; distinguer audit local, scan CI, décision de risque et exception approuvée.
**5. Capacités concernées :** CF-24
**6. User stories concernées :** US-029
**7. AC concernés :** AC-US029-02. Responsabilité primaire : AC-US029-02
**8. Prérequis :** R02-A; sources/outil locaux disponibles; owner d'exception à identifier, sinon le processus d'exception reste ouvert.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`](../TEST-AND-DEMONSTRATION-STRATEGY.md); [`WORKFLOW_DE_TRAVAIL.md`](../../../../WORKFLOW_DE_TRAVAIL.md)
**10. Fichiers/composants probablement concernés :** app/package-lock.json; bench lockfiles; .github/workflows/ci.yml; configuration forge à localiser et à examiner en lecture.
**11. Travail attendu :** Lister dépendances directes/transitives, licences et méthode/version de contrôle; définir preuves attendues lors d'une mise à jour et la voie d'exception/owner.
**12. Tests à préparer :** Audit de dépendances local si disponible et vérification d'un cas synthétique d'exception; aucune conclusion sans rapport daté.
**13. Vérifications techniques :** Vérifier couverture lockfiles, déclencheurs, versions outil, séparation alertes/décisions et secrets absents des logs.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Revue de lisibilité pour mainteneur; aucune UI produit.
**16. Commandes envisagées :** npm --prefix app audit --package-lock-only; npm --prefix app ls --depth=0; (commande d'audit de forge uniquement si le workflow configuré la documente)
**17. Résultats attendus :** Politique de contrôle attachée au build/update, avec gaps et dépendances à l'owner visibles.
**18. Livrables :** Matrice dépendance→contrôle→preuve→décideur; proposition de traitement des exceptions.
**19. Conditions de sortie :** Les contrôles exécutés sont distingués des contrôles prévus; personne n'est réputé avoir approuvé une exception.
**20. Sous-phase suivante :** R02-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R02-C — Exercer un cycle de mise à jour et de non-régression

**Sprint :** R02 — Baseline de la chaîne logicielle et contrôles de livraison

**1. Identifiant :** R02-C
**2. Intitulé :** Exercer un cycle de mise à jour et de non-régression
**3. Objectif :** Vérifier que le dispositif détecte un changement et produit une preuve comparable, sans modifier la cible ni inventer une CI permanente.
**4. Périmètre :** Sur branche/environnement de travail local, choisir un changement autorisé et réversible ou un scénario contrôlé; mesurer tests avant/après et preuve du workflow.
**5. Capacités concernées :** CF-24
**6. User stories concernées :** US-029
**7. AC concernés :** AC-US029-01; AC-US029-02. Responsabilité primaire : Préparation/vérification transverse; couverture primaire portée par une sous-phase liée
**8. Prérequis :** R02-A/B; changement d'exercice explicitement choisi; aucun merge/deploy de production.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`](../TEST-AND-DEMONSTRATION-STRATEGY.md); [`app/package.json`](../../../../app/package.json); [`.github/workflows/ci.yml`](../../../../.github/workflows/ci.yml)
**10. Fichiers/composants probablement concernés :** Lockfiles et tests existants; configuration CI réellement trouvée; aucun nouveau fichier applicatif nécessaire sauf gap autorisé distinct.
**11. Travail attendu :** Exercer le cycle sur fixture/changement sûr, produire différentiel, jouer tests définis, consigner version et rapport de contrôle de dépendance.
**12. Tests à préparer :** Comparer les mêmes commandes avant/après; contrôler sorties de sécurité et comportement; distinguer CI locale et run hébergé.
**13. Vérifications techniques :** Vérifier stabilité des rapports et que les logs ne divulguent pas de secret.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Aucune interface produit n'est présumée; si une surface visuelle existe, contrôler uniquement le rapport de build et la lisibilité de la preuve.
**16. Commandes envisagées :** npm --prefix app test; npm --prefix app run test:s05; npm --prefix app run test:s06; git diff --check
**17. Résultats attendus :** Cycle démontré au niveau exécuté; toute étape forge inaccessible reste BLOCKED et n'est pas appelée contrôle continu.
**18. Livrables :** Procédure reproductible d'update; résultats avant/après; delta restant.
**19. Conditions de sortie :** Même baseline/commandes re-exécutées, résultats contextualisés et statut CI hébergée précis.
**20. Sous-phase suivante :** R02 terminé → garde de fini transversale pour R03–R14.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R03-A — Définir source d'identité, rôle et contrat d'ordre

**Sprint :** R03 — Ordres d'accès, identité et liaison de compte

**1. Identifiant :** R03-A
**2. Intitulé :** Définir source d'identité, rôle et contrat d'ordre
**3. Objectif :** Établir le modèle minimal de sujet, demande, approbation et refus avant d'invoquer une identité externe.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir le modèle minimal de sujet, demande, approbation et refus avant d'invoquer une identité externe. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-02
**6. User stories concernées :** US-002
**7. AC concernés :** AC-US002-01; AC-US002-02. Responsabilité primaire : AC-US002-01; AC-US002-02
**8. Prérequis :** R01 cible/owner si connue; source authoritative, rôles et approbateur identifiés ou décisions en suspens; compte synthétique par défaut.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md`](../../../../Blueprint/Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/order.mjs; app/lib/authz.mjs; app/fixtures/s06-contract.json; API/console cible non identifiée.
**11. Travail attendu :** Spécifier états d'ordre, actor/approbation, idempotence, erreurs expurgées et événement minimal id/temps; lister décisions d'autorité restantes.
**12. Tests à préparer :** Tests de transition valide, absent, hors rôle, interdit, répétition et non-mutation; ne pas appeler IdP réel sans cible/mandat.
**13. Vérifications techniques :** Contrat cohérent, autorisation évaluée à chaque commande, horodatage/correlation id source définis, aucune identité par email seule si ambiguë.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Si console existante, observer messages distincts d'acceptation/refus sans exposer existence d'un compte; sinon revue de scénario.
**16. Commandes envisagées :** npm --prefix app run test:s06 -- --test-name-pattern='contrat|ordre|suspension'; python scripts/phase5/check_phase5_plan.py
**17. Résultats attendus :** Contrat testable de demande approuvée/refusée, sans attribuer de droits via login.
**18. Livrables :** Contrat d'ordre et jeux de cas synthétiques; décisions à arbitrer.
**19. Conditions de sortie :** Valid/invalid orders donnent transition attendue et refus ne mute pas l'état.
**20. Sous-phase suivante :** R03-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R03-B — Lier identité et invitation sans collision ni rejeu

**Sprint :** R03 — Ordres d'accès, identité et liaison de compte

**1. Identifiant :** R03-B
**2. Intitulé :** Lier identité et invitation sans collision ni rejeu
**3. Objectif :** Valider que l'invitation autorisée n'active que le sujet visé, tandis qu'une correspondance ambiguë est suspendue.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Valider que l'invitation autorisée n'active que le sujet visé, tandis qu'une correspondance ambiguë est suspendue. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-03
**6. User stories concernées :** US-003
**7. AC concernés :** AC-US003-01; AC-US003-02. Responsabilité primaire : AC-US003-01; AC-US003-02
**8. Prérequis :** R03-A; source de vérité et identifiant subject décidés pour le scénario; destinataires fictifs ou environnement explicitement autorisé.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-2-POLITIQUE-ET-PARCOURS.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-2-POLITIQUE-ET-PARCOURS.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/order.mjs; app/lib/keycloak.mjs uniquement comme intégration labo; stockage/invitation métier à identifier.
**11. Travail attendu :** Définir liaison subject, unicité, expiration, consommation atomique/rejeu, escalade en collision et expurgation; réutiliser les mécanismes existants seulement après vérification.
**12. Tests à préparer :** Deux sujets synthétiques même email; invitation valide, expirée, rejouée, destinataire différent; assertion qu'aucun autre sujet n'est activé.
**13. Vérifications techniques :** Contrôle collisions, expiration UTC, usage unique et atomicité; aucune trace de jeton/lien secret.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Observer états d'invitation/erreurs génériques si UI présente; aucun email ni canal réel sans autorisation.
**16. Commandes envisagées :** npm --prefix app run test:s06; node --test app/tests/02-token-validation.test.mjs
**17. Résultats attendus :** Le lien est non ambigu et invitation invalide/rejouée ne produit aucun accès.
**18. Livrables :** Matrice de liaison/collision; tests synthétiques et écarts d'intégration.
**19. Conditions de sortie :** Cas collision, expiré et replay échouent sans mutation; seul sujet attendu activable.
**20. Sous-phase suivante :** R03-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R03-C — Attribuer des rôles limités et tracer l'opération minimale

**Sprint :** R03 — Ordres d'accès, identité et liaison de compte

**1. Identifiant :** R03-C
**2. Intitulé :** Attribuer des rôles limités et tracer l'opération minimale
**3. Objectif :** Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Fermer la boucle d'autorisation en gardant l'événement d'ordre distinct de l'audit de service complet. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-02
**6. User stories concernées :** US-002
**7. AC concernés :** AC-US002-01; AC-US002-02. Responsabilité primaire : Préparation/vérification transverse; couverture primaire portée par une sous-phase liée
**8. Prérequis :** R03-A/B; matrice de rôle et acteurs test connus; R12 n'est pas prérequis à l'événement minimal.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md)
**10. Fichiers/composants probablement concernés :** app/lib/authz.mjs; app/lib/lifecycle/order.mjs; app/server.mjs; rôle admin produit cible non identifié.
**11. Travail attendu :** Appliquer least privilege, séparer approbateur/opérateur si politique, associer l'événement minimal à l'ordre; documenter frontières avec US-017.
**12. Tests à préparer :** Tests rôle habilité/non habilité, action en double, tentative de modification directe et événement accept/refuse.
**13. Vérifications techniques :** Vérifier identité actor, cible, type, timestamp, résultat sans secret; contrôle de non-mutation sur refus.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Écran admin n'étant pas établi, inspection UI est conditionnelle; tester messages opérateur si disponibles.
**16. Commandes envisagées :** npm --prefix app test; npm --prefix app run test:s06
**17. Résultats attendus :** Ordre et attribution de rôle sont vérifiables, et les limites de l'audit complet sont explicitement transmises à R12.
**18. Livrables :** Matrice de rôles; test reports; contrat d'événement minimal.
**19. Conditions de sortie :** Pas de privilege escalation; IDs/temps/results liés à l'ordre; aucune prétention US-017.
**20. Sous-phase suivante :** R03 clôture → R04/R05/R12.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R04-A — Décider le contrat de profil et les claims requis

**Sprint :** R04 — Profil d'authentification et fédération OIDC

**1. Identifiant :** R04-A
**2. Intitulé :** Décider le contrat de profil et les claims requis
**3. Objectif :** Lever la dépendance cyclique en décidant le profil minimal avant le flux sans prétendre avoir satisfait US-004.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Lever la dépendance cyclique en décidant le profil minimal avant le flux sans prétendre avoir satisfait US-004. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-05
**6. User stories concernées :** US-006
**7. AC concernés :** AC-US006-01. Responsabilité primaire : AC-US006-01
**8. Prérequis :** R01 registre de décision/risque; R03 subject identifier; owner du profil et environnement de test connus ou statut INCONNU.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md`](../IMPLEMENTATION-ROADMAP.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md`](../../../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md)
**10. Fichiers/composants probablement concernés :** app/lib/oidc.mjs et app/lib/keycloak.mjs comme implémentations labo; profile policy/claim config cible à localiser.
**11. Travail attendu :** Établir issuer/audience/subject, claims strictement nécessaires, profils et réponse inconnue/absente; séparer décision de politique du comportement OIDC.
**12. Tests à préparer :** Revue de matrice claim attendu/requis/optionnel/ignoré; cas de claims manquants/extra/contradictoires.
**13. Vérifications techniques :** Contrat respecte source subject et ne transforme aucun claim en droit métier sans mapping autorisé.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Vérifier libellés de profil/erreurs côté login si présents; pas d'écran supposé.
**16. Commandes envisagées :** python scripts/phase5/check_phase5_plan.py; git diff --check
**17. Résultats attendus :** Contrat de profil versionné ou BLOCKED au responsable; base non circulaire pour le parcours.
**18. Livrables :** Matrice de profils/claims et décision de politique.
**19. Conditions de sortie :** Owner/decision source/date et claim rules clairement délimités; aucune acceptation produit annoncée.
**20. Sous-phase suivante :** R04-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R04-B — Exécuter la transaction fédérée avec validation stricte

**Sprint :** R04 — Profil d'authentification et fédération OIDC

**1. Identifiant :** R04-B
**2. Intitulé :** Exécuter la transaction fédérée avec validation stricte
**3. Objectif :** Valider le round-trip OIDC et ses frontières contre un IdP de test autorisé ou des doubles explicitement limités.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Valider le round-trip OIDC et ses frontières contre un IdP de test autorisé ou des doubles explicitement limités. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-05
**6. User stories concernées :** US-006
**7. AC concernés :** AC-US006-02; AC-US006-03. Responsabilité primaire : AC-US006-02; AC-US006-03
**8. Prérequis :** R04-A contrat; R03 subject; redirect URIs et secrets de test disponibles sous mandat; sans IdP, seuls tests locaux avec doubles.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md`](../../../../Blueprint/Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md)
**10. Fichiers/composants probablement concernés :** app/lib/oidc.mjs; app/server.mjs; app/tests/01-oidc-transaction.test.mjs; app/tests/02-token-validation.test.mjs; Keycloak labo.
**11. Travail attendu :** Réutiliser OIDC BFF; contrôler state/nonce/PKCE selon contrat, callback, issuer/audience/signature, redirect allowlist et erreurs; n'exposer aucun token.
**12. Tests à préparer :** Tests transaction valide, replay, CSRF, mauvais issuer/aud/nonce/state, redirect hostile; intégration autorisée séparément.
**13. Vérifications techniques :** Vérifier limites de session, validation signature/claims, secret management, redaction et absence de redirect ouvert.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Parcours navigateur manuel si web app test est prête; observer callback, erreur et retour sans capturer tokens/PII.
**16. Commandes envisagées :** node --test app/tests/01-oidc-transaction.test.mjs app/tests/02-token-validation.test.mjs; npm --prefix app run test:stable
**17. Résultats attendus :** Flux fédéré est testé au niveau réellement disponible; intégration réelle est distinguée des doubles.
**18. Livrables :** Résultats OIDC par cas; rapport d'environnement/limites.
**19. Conditions de sortie :** Assertions attendues passent ou sont BLOCKED selon précondition; aucun secret/ticket réel dans preuve.
**20. Sous-phase suivante :** R04-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R04-C — Vérifier la connexion par profil et le refus sûr

**Sprint :** R04 — Profil d'authentification et fédération OIDC

**1. Identifiant :** R04-C
**2. Intitulé :** Vérifier la connexion par profil et le refus sûr
**3. Objectif :** Fermer le comportement US-004, y compris le refus d'échec/inconnu, sans énumération de comptes ni octroi de droits.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Fermer le comportement US-004, y compris le refus d'échec/inconnu, sans énumération de comptes ni octroi de droits. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-05
**6. User stories concernées :** US-004
**7. AC concernés :** AC-US004-01; AC-US004-02. Responsabilité primaire : AC-US004-01; AC-US004-02
**8. Prérequis :** R04-A/B; profil approuvé, scénario de risque, sujet synthétique et routes R05 isolées du claim d'authentification.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv)
**10. Fichiers/composants probablement concernés :** app/server.mjs; app/lib/oidc.mjs; app/lib/session.mjs; app/tests/02-token-validation.test.mjs.
**11. Travail attendu :** Exécuter profil conforme, politique absente/inconnue et credentials invalides; vérifier session/authentication status sans grants ressource.
**12. Tests à préparer :** Cas positifs/négatifs, non-enumération, session créée seulement si transaction complète; vérification claims minimaux.
**13. Vérifications techniques :** Contrôle de séparation authN/authZ, affichage d'erreur compréhensible et pas d'identifiant d'un autre compte dans réponses/logs.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Vérifier login/error/focus/logout visuellement si UI présente; sinon marquer non applicable au composant backend et conserver le parcours à R09.
**16. Commandes envisagées :** npm --prefix app run test:stable; node --test app/tests/02-token-validation.test.mjs
**17. Résultats attendus :** Connexion conforme donne une session authentifiée sans droits métier; échec/inconnu refuse de façon non révélatrice.
**18. Livrables :** Matrice profil→scénario→verdict; tests de connexion et de refus.
**19. Conditions de sortie :** AC-US004-01/02 et 006 sont distingués; aucune autorisation de route inférée.
**20. Sous-phase suivante :** R04 clôture → R05/R06/R09.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R05-A — Mapper les droits à chaque ressource et accès direct

**Sprint :** R05 — Autorisation des ressources et cycle de session locale

**1. Identifiant :** R05-A
**2. Intitulé :** Mapper les droits à chaque ressource et accès direct
**3. Objectif :** Rendre vérifiable l'autorisation de chaque API/route identifiée, y compris les accès qui contournent l'interface.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Rendre vérifiable l'autorisation de chaque API/route identifiée, y compris les accès qui contournent l'interface. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-06
**6. User stories concernées :** US-007
**7. AC concernés :** AC-US007-01; AC-US007-02. Responsabilité primaire : AC-US007-01; AC-US007-02
**8. Prérequis :** R01 routes/owners; R03 rôles; R04 session authentifiée. Surface inconnue reste hors couverture.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/SURFACE-AND-ROLE-MAP.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/SURFACE-AND-ROLE-MAP.md); [`Blueprint/Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md`](../../../../Blueprint/Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md)
**10. Fichiers/composants probablement concernés :** app/lib/authz.mjs; app/server.mjs; app/tests/04-authz-dependency.test.mjs; routes cible non identifiées hors labo.
**11. Travail attendu :** Construire matrice route→ressource→action→rôle→policy; distinguer endpoint API, navigation, accès direct; noter exclusions et owner.
**12. Tests à préparer :** Tests acteur autorisé/non autorisé, direct URL/API, ressource d'un autre sujet, route inconnue et fail closed.
**13. Vérifications techniques :** Vérifier contrôles serveur par requête, absence de confiance UI-only, logs redacted et default deny.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Observer messages accès refusé si UI existe; vérifier qu'un contrôle visuel ne divulgue pas ressource/compte.
**16. Commandes envisagées :** node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs
**17. Résultats attendus :** Matrice exhaustive du scope observé et interdiction prouvée sur accès directs hors rôle.
**18. Livrables :** Matrice de route/permission et tests de frontière.
**19. Conditions de sortie :** Chaque endpoint couvert a owner/matrice/test; inconnu est explicitement exclu.
**20. Sous-phase suivante :** R05-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R05-B — Protéger session locale, cookie et requêtes mutantes

**Sprint :** R05 — Autorisation des ressources et cycle de session locale

**1. Identifiant :** R05-B
**2. Intitulé :** Protéger session locale, cookie et requêtes mutantes
**3. Objectif :** Vérifier l'isolation de la session BFF, sa rotation et les protections CSRF pour opérations mutantes.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier l'isolation de la session BFF, sa rotation et les protections CSRF pour opérations mutantes. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-06; CF-07
**6. User stories concernées :** US-007; US-008
**7. AC concernés :** AC-US007-03; AC-US008-01; AC-US008-02. Responsabilité primaire : AC-US007-03; AC-US008-01; AC-US008-02
**8. Prérequis :** R05-A; session store et cookie policy du périmètre établis; test user fictif; ne pas faire de session multi-instance claim sur stockage mémoire.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`](../TEST-AND-DEMONSTRATION-STRATEGY.md); [`Docs/Product-Management/PHASE_3_VERIFICATION_PLAYBOOK.md`](../../PHASE_3_VERIFICATION_PLAYBOOK.md); [`Blueprint/Sprints/Sprint-04/Livrables/S04-3-CATALOGUE-TESTS.md`](../../../../Blueprint/Sprints/Sprint-04/Livrables/S04-3-CATALOGUE-TESTS.md)
**10. Fichiers/composants probablement concernés :** app/lib/session.mjs; app/lib/csrf.mjs; app/server.mjs; app/tests/03-session-csrf.test.mjs.
**11. Travail attendu :** Examiner SameSite/Secure/HttpOnly/Path/Domain, rotation post-auth, durée, fixation, CSRF token/origin; clarifier mémoire vs persistance.
**12. Tests à préparer :** Tests CSRF missing/invalid, fixation/rotation, cookie flags, cross-user session et expiration.
**13. Vérifications techniques :** Contrôle en-têtes, méthode/idempotence, stockage du secret et fermeture; tout claim multi-instance reste à éprouver séparément.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Observer cookies sans exposer leur valeur; clavier/focus seulement sur contrôle de formulaire existant.
**16. Commandes envisagées :** node --test app/tests/03-session-csrf.test.mjs app/tests/07-http-security-boundaries.test.mjs
**17. Résultats attendus :** Session locale isolée et requêtes mutantes non authentifiées/non-CSRF refusées.
**18. Livrables :** Matrice cookie/session/CSRF; preuve HTTP expurgée.
**19. Conditions de sortie :** Aucun cookie/token en preuve; session initiale et rotation/expiration clairement testées.
**20. Sous-phase suivante :** R05-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R05-C — Fermer la session locale et qualifier les frontières de logout

**Sprint :** R05 — Autorisation des ressources et cycle de session locale

**1. Identifiant :** R05-C
**2. Intitulé :** Fermer la session locale et qualifier les frontières de logout
**3. Objectif :** Démontrer ce qui est effectivement fermé lors du logout local et ce qui reste sous contrôle d'autres RP/IdP.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Démontrer ce qui est effectivement fermé lors du logout local et ce qui reste sous contrôle d'autres RP/IdP. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-07
**6. User stories concernées :** US-008
**7. AC concernés :** AC-US008-03. Responsabilité primaire : AC-US008-03
**8. Prérequis :** R05-B; navigateur et IdP seulement si test autorisé; sinon délimiter logout local par tests serveur.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt`](../../../../Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt); [`Blueprint/Sprints/Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md)
**10. Fichiers/composants probablement concernés :** app/lib/session.mjs; app/server.mjs; app/tests/03-session-csrf.test.mjs; browser app/lab si pertinent.
**11. Travail attendu :** Tester logout/invalid session/back-forward/cache selon surface; documenter IdP session, autres RP, API tokens non invalidés si non pris en charge.
**12. Tests à préparer :** Tests session invalidation et accès après logout; test navigateur seulement pour le parcours réel identifié.
**13. Vérifications techniques :** Vérifier que les réponses privées restent fermées après logout, aucune fausse promesse de global SSO logout.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Contrôle navigateur cache/back/forward et état visuel si UI prête; screenshot expurgé éventuel.
**16. Commandes envisagées :** node --test app/tests/03-session-csrf.test.mjs; npm --prefix app test
**17. Résultats attendus :** Logout local ferme la session BFF; frontières externes sont explicitement qualifiées.
**18. Livrables :** Scénario logout et limites; rapport par surface.
**19. Conditions de sortie :** Session testée inutilisable après logout au niveau observé; limites IdP/other RP nommées.
**20. Sous-phase suivante :** R05 clôture → R06/R09/R10/R11.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R06-A — Classer l'action sensible et fixer la politique de preuve

**Sprint :** R06 — Facteur fort et fraîcheur des actions sensibles

**1. Identifiant :** R06-A
**2. Intitulé :** Classer l'action sensible et fixer la politique de preuve
**3. Objectif :** Établir la règle de décision avant de choisir un facteur ou d'implémenter une cérémonie.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir la règle de décision avant de choisir un facteur ou d'implémenter une cérémonie. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-08
**6. User stories concernées :** US-005
**7. AC concernés :** AC-US005-01. Responsabilité primaire : AC-US005-01
**8. Prérequis :** R03-R05; owner risque/sécurité/métier et action réelle ou synthétique définis; politique non approuvée reste BLOCKED.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-2-POLITIQUE-ET-PARCOURS.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-2-POLITIQUE-ET-PARCOURS.md)
**10. Fichiers/composants probablement concernés :** app/lib/mfa/sensitive-action.mjs; app/lib/mfa/_contrat.mjs; policy fixture synthétique; UI d'action cible à qualifier.
**11. Travail attendu :** Définir action/classification, facteur admissible, âge max/freshness, fail states, relation au sujet/session et refus; ne pas inventer niveau assurance.
**12. Tests à préparer :** Table de décision avec preuve absente/invalide/faible/ancienne/compromise; tests de non-mutation en logique.
**13. Vérifications techniques :** Policy explicite et versionnée; défaut deny pour catégorie inconnue; aucune action exécutée lors du refus.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Analyser si le message utilisateur permet de reprendre sans affaiblir le contrôle; surface visuelle dépend de l'UI réelle.
**16. Commandes envisagées :** node --test app/tests-s05/03-action-sensible.test.mjs app/tests-s05/07-niveaux-preuve.test.mjs
**17. Résultats attendus :** Politique d'action/facteur approuvée ou état BLOCKED, prête à être utilisée par la cérémonie.
**18. Livrables :** Table action→preuve→fraîcheur→refus; décision risk owner.
**19. Conditions de sortie :** Chaque politique a source, owner, date; refus absent/invalid/old est exigé.
**20. Sous-phase suivante :** R06-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R06-B — Lier la cérémonie WebAuthn au sujet, à l'action et à la session

**Sprint :** R06 — Facteur fort et fraîcheur des actions sensibles

**1. Identifiant :** R06-B
**2. Intitulé :** Lier la cérémonie WebAuthn au sujet, à l'action et à la session
**3. Objectif :** Exercer ou adapter la cérémonie forte sans permettre rejeu, substitution d'origin ou transfert d'action.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Exercer ou adapter la cérémonie forte sans permettre rejeu, substitution d'origin ou transfert d'action. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-08
**6. User stories concernées :** US-005
**7. AC concernés :** AC-US005-02; AC-US005-03. Responsabilité primaire : AC-US005-02; AC-US005-03
**8. Prérequis :** R06-A; RP ID/origin, navigateur, authenticator et compte de test fictif identifiés; facteur matériel non disponible = BLOCKED pour preuve navigateur.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-3-CATALOGUE-TESTS.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-3-CATALOGUE-TESTS.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md)
**10. Fichiers/composants probablement concernés :** app/lib/mfa/webauthn-ceremony.mjs; app/lib/mfa/enrolment.mjs; app/tests-s05/03-action-sensible.test.mjs; browser lab seulement comme prototype.
**11. Travail attendu :** Vérifier challenge unique, RP ID/origin, user verification requise, action-context binding, expiration, consumable response; conserver tests existants et ne les dupliquer qu'en gap.
**12. Tests à préparer :** Valid ceremony, invalid signature, wrong origin/RP, replay, changed action/session, UV absent; distinguish double/unit and browser proof.
**13. Vérifications techniques :** Vérifier crypto library contract, storage/replay protections et aucun challenge/credential secret dans logs.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Parcours avec clavier/focus, prompt authenticator, erreurs recovery et état final; l'échantillon ne devient pas claim d'accessibilité général.
**16. Commandes envisagées :** node --test app/tests-s05/03-action-sensible.test.mjs app/tests-s05/07-niveaux-preuve.test.mjs
**17. Résultats attendus :** Seule la preuve vérifiée et liée à l'action ouvre la décision autorisée au niveau observé.
**18. Livrables :** Rapport tests logique/navigateur distingué; mapping action-context.
**19. Conditions de sortie :** Cas positif/négatifs passent; si matériel/acteur manquant, ces assertions restent BLOCKED.
**20. Sous-phase suivante :** R06-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R06-C — Appliquer la fraîcheur et fermer les échecs sans contournement

**Sprint :** R06 — Facteur fort et fraîcheur des actions sensibles

**1. Identifiant :** R06-C
**2. Intitulé :** Appliquer la fraîcheur et fermer les échecs sans contournement
**3. Objectif :** Vérifier la durée, la consommation et le comportement de reprise après timeout, annulation ou preuve réutilisée.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier la durée, la consommation et le comportement de reprise après timeout, annulation ou preuve réutilisée. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-08
**6. User stories concernées :** US-009
**7. AC concernés :** AC-US009-01; AC-US009-02. Responsabilité primaire : AC-US009-01; AC-US009-02
**8. Prérequis :** R06-A/B; valeur fraîcheur définie par autorité; horloge de test maîtrisée; expérience de refus déterminée.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Blueprint/Sprints/Sprint-05/Livrables/S05-3-CATALOGUE-TESTS.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-3-CATALOGUE-TESTS.md)
**10. Fichiers/composants probablement concernés :** app/lib/mfa/sensitive-action.mjs; app/lib/mfa/webauthn-ceremony.mjs; app/tests-s05/03-action-sensible.test.mjs; 07-niveaux-preuve.
**11. Travail attendu :** Exercer timeout, challenge expiré, second usage, horloge décalée, abandon et retry; s'assurer que retry exige preuve fraîche et même contexte.
**12. Tests à préparer :** Tests frontière sur bornes d'âge, replay et horloge; vérification actions restent non-mutées à l'échec.
**13. Vérifications techniques :** Vérifier valeur freshness calculée côté serveur, source d'horloge et invalidation atomique.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Observer le message, focus et chemin de récupération sûr; aucune voie d'assistance ne doit bypasser MFA.
**16. Commandes envisagées :** npm --prefix app run test:s05
**17. Résultats attendus :** Preuve trop ancienne/inconnue est refusée et l'utilisateur reçoit un parcours sûr sans réduction du facteur.
**18. Livrables :** Cas boundary et résultat; défauts/gaps associés au AC.
**19. Conditions de sortie :** Aucun cas stale/replay/timeout ne produit d'action; seuil approuvé référencé.
**20. Sous-phase suivante :** R06 clôture → R08/R09.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R07-A — Définir le catalogue minimal de données demandables

**Sprint :** R07 — Demande de données et minimisation

**1. Identifiant :** R07-A
**2. Intitulé :** Définir le catalogue minimal de données demandables
**3. Objectif :** Établir les catégories, champs et finalités nécessaires à une demande sans copier un corpus réel.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir les catégories, champs et finalités nécessaires à une demande sans copier un corpus réel. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-19
**6. User stories concernées :** US-024
**7. AC concernés :** AC-US024-01. Responsabilité primaire : AC-US024-01
**8. Prérequis :** R01-C a source/owner ou BLOCKED; catégories d'identité et périmètre de demande définis.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-1-ECOSYSTEM-ANALYSIS/README.md`](../PHASE-1-ECOSYSTEM-ANALYSIS/README.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Documentation/01-DISCOVERY/PHASE-4-CONDITIONS-REALES-EXPLOITATION.md`](../../../../Blueprint/Documentation/01-DISCOVERY/PHASE-4-CONDITIONS-REALES-EXPLOITATION.md)
**10. Fichiers/composants probablement concernés :** Schémas de data et app/fixtures synthetic; formulaire ou API de demande produit non identifié.
**11. Travail attendu :** Construire liste allowlist champ→finalité→source→owner→sensibilité; exclure champs de test inutiles et secrets; décider ce qu'un demandeur peut recevoir.
**12. Tests à préparer :** Comparer demandes exemples minimal/large; test qu'un champ hors allowlist n'est ni extrait ni affiché.
**13. Vérifications techniques :** Contrôle source/destination, minimisation et expurgation; aucune donnée réelle dans fixture ou rapport.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Revue de compréhension du formulaire si présent; termes clairs, aucune promesse de délai non sourcée.
**16. Commandes envisagées :** python scripts/phase5/check_phase5_plan.py; git diff --check
**17. Résultats attendus :** Catalogue de demandes minimal et explicite; champs non qualifiés restent exclus.
**18. Livrables :** Catalogue champ/finalité/role; données synthétiques d'essai.
**19. Conditions de sortie :** Chaque champ justifié/owner, aucun champ inconnu inclus automatiquement.
**20. Sous-phase suivante :** R07-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R07-B — Autoriser le demandeur et acheminer vers le bon responsable

**Sprint :** R07 — Demande de données et minimisation

**1. Identifiant :** R07-B
**2. Intitulé :** Autoriser le demandeur et acheminer vers le bon responsable
**3. Objectif :** Vérifier la décision d'accès à la demande et le chemin de refus/absence d'identité ou de rôle.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier la décision d'accès à la demande et le chemin de refus/absence d'identité ou de rôle. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-19
**6. User stories concernées :** US-024
**7. AC concernés :** AC-US024-02. Responsabilité primaire : AC-US024-02
**8. Prérequis :** R07-A; R03 rôles/subject; canal et owner réels connus ou exercice tabletop fictif annoncé.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md`](../../../../Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md)
**10. Fichiers/composants probablement concernés :** app/lib/authz.mjs seulement comme brique à inspecter; support/canal/application cible non identifié.
**11. Travail attendu :** Définir demandes authentifiées, autorité de traitement, double rôle si décidé, ID de suivi et refus générique; route vers owner vérifié.
**12. Tests à préparer :** Cas demandeur vérifié, non vérifié, rôle incorrect, owner absent, transmission non autorisée et fuite d'existence.
**13. Vérifications techniques :** Vérifier ACL, séparation des rôles, idempotence et données redacted dans journal/canal.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Parcours visible doit être compréhensible et ne pas exposer le dossier d'une autre personne; UI cible à déterminer.
**16. Commandes envisagées :** node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs
**17. Résultats attendus :** Demande correcte atteint le rôle légitime; sinon l'état est refusé/indisponible sans divulgation.
**18. Livrables :** Matrice rôle→demande→destination; cas de test.
**19. Conditions de sortie :** Le destinataire est identifié ou absence signalée; aucune donnée n'est remise au mauvais rôle.
**20. Sous-phase suivante :** R07-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R07-C — Vérifier la réponse minimale et tracer la décision

**Sprint :** R07 — Demande de données et minimisation

**1. Identifiant :** R07-C
**2. Intitulé :** Vérifier la réponse minimale et tracer la décision
**3. Objectif :** Démontrer la restitution limitée et la traçabilité d'une demande sans lancer de transfert réel non autorisé.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Démontrer la restitution limitée et la traçabilité d'une demande sans lancer de transfert réel non autorisé. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-19
**6. User stories concernées :** US-024
**7. AC concernés :** AC-US024-01; AC-US024-02. Responsabilité primaire : Préparation/vérification transverse; couverture primaire portée par une sous-phase liée
**8. Prérequis :** R07-A/B; mandat explicite si un export réel est envisagé; sinon uniquement dataset synthétique.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md`](../../../../Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md)
**10. Fichiers/composants probablement concernés :** Système de stockage/export cible non identifié; fixtures synthétiques éventuelles; registre canonique d'acceptation en lecture.
**11. Travail attendu :** Comparer demande, éléments autorisés, décision et restitution; fixer purge/rétention à confirmer; inscrire les écarts comme décisions.
**12. Tests à préparer :** Tests d'absence de champs supplémentaires, contrôle checksum seulement si export exists, transfert non-exécuté si mandat absent.
**13. Vérifications techniques :** Vérifier audit minimal/expurgé, corrélation sans secret et conservation selon politique décidée.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Revue de lisibilité du résultat et de l'état « indisponible/en attente » si UI existe.
**16. Commandes envisagées :** git diff --check; node scripts/phase6/Check-StoryTracking.mjs
**17. Résultats attendus :** Réponse synthétique contrôlée ou blocked, avec audit trail sans fuite.
**18. Livrables :** Rapport de simulation, preuve de minimisation et questions de rétention.
**19. Conditions de sortie :** Sortie ne contient que les éléments justifiés; décision/limitations consignées.
**20. Sous-phase suivante :** R07 clôture → R09/R14.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R08-A — Définir les preuves et rôles indépendants de récupération

**Sprint :** R08 — Récupération et facteur perdu sans contournement MFA

**1. Identifiant :** R08-A
**2. Intitulé :** Définir les preuves et rôles indépendants de récupération
**3. Objectif :** Établir qui peut demander, vérifier et approuver une reprise sans réduire la MFA à un email ou une information publique.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir qui peut demander, vérifier et approuver une reprise sans réduire la MFA à un email ou une information publique. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-09
**6. User stories concernées :** US-010
**7. AC concernés :** AC-US010-01; AC-US010-02. Responsabilité primaire : AC-US010-01; AC-US010-02
**8. Prérequis :** R03 subject/source; R06 risk policy; autorités et méthode de preuve approuvées ou statut BLOCKED.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md)
**10. Fichiers/composants probablement concernés :** app/lib/mfa/recovery.mjs; app/tests-s05/04-recuperation.test.mjs; acteurs réels/canal non identifiés dans le labo.
**11. Travail attendu :** Construire scénario preuve indépendante, identité, approbateur distinct, niveau, timeout, refus; cartographier conflits/intérêts et appel secours.
**12. Tests à préparer :** Cases preuve bonne/insuffisante, acteur auto-approuve, identity mismatch, absence owner, replay.
**13. Vérifications techniques :** Vérifier separation-of-duties non simulée comme réelle; rôle d'approbateur et piste audit.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Évaluer compréhension du parcours et messages sûrs; ne pas révéler données personnelles/énumérer utilisateurs.
**16. Commandes envisagées :** node --test app/tests-s05/04-recuperation.test.mjs
**17. Résultats attendus :** Politique de reprise approuvée ou indisponibilité explicite; pas de mécanisme faible inventé.
**18. Livrables :** Matrice preuve/rôle/decision/risque et tests du modèle.
**19. Conditions de sortie :** Chaque méthode et owner est sourcé; test double qualifié comme modèle seulement.
**20. Sous-phase suivante :** R08-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R08-B — Exécuter une récupération et retirer l'ancien facteur

**Sprint :** R08 — Récupération et facteur perdu sans contournement MFA

**1. Identifiant :** R08-B
**2. Intitulé :** Exécuter une récupération et retirer l'ancien facteur
**3. Objectif :** Vérifier que le parcours valide rétablit le bon compte et invalide l'ancien facteur sans réutilisation.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier que le parcours valide rétablit le bon compte et invalide l'ancien facteur sans réutilisation. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-09
**6. User stories concernées :** US-010; US-011
**7. AC concernés :** AC-US010-03; AC-US011-01. Responsabilité primaire : AC-US010-03; AC-US011-01
**8. Prérequis :** R08-A; compte/facteur synthétique; autorisation de changement/rollback; factor lifecycle adapté; si appareil réel manquant, l'intégration reste BLOCKED.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Blueprint/Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md)
**10. Fichiers/composants probablement concernés :** app/lib/mfa/recovery.mjs; lifecycle.mjs; enrolment.mjs; app/tests-s05/04-recuperation.test.mjs et 05-cycle-vie.
**11. Travail attendu :** Parcours end-to-end synthétique: approbation, retrait du facteur perdu, nouvel enrôlement; mettre à jour seulement modules existants après gap identifié.
**12. Tests à préparer :** Mauvaise preuve, ancien facteur, nouvel appareil, répétition, partial failure; état avant/après et rollback.
**13. Vérifications techniques :** Atomicité des états, ancien credential rejeté, audit et session/token invalidation expectations séparées.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Observer succès/erreur, navigation et reprise clavier sur UI existante; navigateur/clé réelle seulement si test target qualifié.
**16. Commandes envisagées :** node --test app/tests-s05/04-recuperation.test.mjs app/tests-s05/05-cycle-vie.test.mjs
**17. Résultats attendus :** L'ancien facteur ne permet plus authentification et l'accès n'est restauré qu'au sujet validé.
**18. Livrables :** État avant/après et test de révocation facteur.
**19. Conditions de sortie :** Toutes actions ont reversibilité/rollback documentée; invalidation observée à la portée réelle.
**20. Sous-phase suivante :** R08-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R08-C — Vérifier la notification, la livraison et les scénarios de panne

**Sprint :** R08 — Récupération et facteur perdu sans contournement MFA

**1. Identifiant :** R08-C
**2. Intitulé :** Vérifier la notification, la livraison et les scénarios de panne
**3. Objectif :** Confirmer que les notifications partent via le canal autorisé après décision et qu'une absence/échec ne constitue pas une notification.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Confirmer que les notifications partent via le canal autorisé après décision et qu'une absence/échec ne constitue pas une notification. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-09
**6. User stories concernées :** US-011
**7. AC concernés :** AC-US011-02. Responsabilité primaire : AC-US011-02
**8. Prérequis :** R08-B; destinataire/canal et template validés; environnement de notification isolé; aucune notification réelle sans mandat.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Blueprint/Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md)
**10. Fichiers/composants probablement concernés :** Module notification à localiser; app fixture/messages synthétiques si appropriés; canal externe absent tant que non autorisé.
**11. Travail attendu :** Vérifier événement de notification après mutation validée, contenu minimal, livraison/échec, retry et destinataire; aucun secret de récupération inclus.
**12. Tests à préparer :** Tests mock mail distincts de livraison réelle; échec channel, mauvais destinataire, duplicate/out-of-order.
**13. Vérifications techniques :** Vérifier audit de tentative/livraison sans divulgation, et procédure BLOCKED en cas de canal absent.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Revue visuelle du texte, langue et lisibilité; aucune capture de données personnelles.
**16. Commandes envisagées :** npm --prefix app run test:s05
**17. Résultats attendus :** Notification testable au niveau atteint; mock indiqué comme double; absence canal réel reste BLOCKED.
**18. Livrables :** Template contrôlé, journal d'envoi/échec et limites.
**19. Conditions de sortie :** Pas de fausse confirmation d'envoi; destinataire et contenu vérifiés à la portée autorisée.
**20. Sous-phase suivante :** R08 clôture → R09; suites de retrait R11 selon écart.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R09-A — Vérifier la langue française et la navigation clavier

**Sprint :** R09 — Parcours en français, accessibilité et poste partagé

**1. Identifiant :** R09-A
**2. Intitulé :** Vérifier la langue française et la navigation clavier
**3. Objectif :** Évaluer les parcours nommés sur une UI réellement disponible, incluant focus, textes et récupération compréhensible.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Évaluer les parcours nommés sur une UI réellement disponible, incluant focus, textes et récupération compréhensible. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-20
**6. User stories concernées :** US-025
**7. AC concernés :** AC-US025-01. Responsabilité primaire : AC-US025-01
**8. Prérequis :** Version UI/browser et parcours login/action/recovery identifiés; si aucune UI produit n'est disponible, faire la revue documentaire sur labo et marquer l'AC réel BLOCKED.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Blueprint/Documentation/05-UX-UI/`](../../../../Blueprint/Documentation/05-UX-UI)
**10. Fichiers/composants probablement concernés :** app/lab/ et HTML minimal comme prototype seulement; UI produit et fichiers d'internationalisation non identifiés.
**11. Travail attendu :** Parcourir textes de statut/erreur/aide; vérifier clavier seul, ordre/focus, libellés, contraste observable et retour après erreur.
**12. Tests à préparer :** Revue manuelle scriptée sur chemin positif/négatif; tests automatiques d'accessibility si projet les possède, sans les confondre avec audit humain.
**13. Vérifications techniques :** Consigner navigateur/viewport, clavier, focus, messages, contrastes et défaut reproductible.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** C'est le cœur de cette unité: contrôle visuel clavier, zoom de base, terminologie française cohérente; aucune maquette non implémentée.
**16. Commandes envisagées :** (commande de lancement à confirmer dans app/README.md); revue manuelle; npm --prefix app test si code UI existant
**17. Résultats attendus :** Constats rattachés à la version et parcours; aucune revendication globale sans échantillonnage complet.
**18. Livrables :** Journal UX, défauts localisés et captures expurgées si autorisées.
**19. Conditions de sortie :** Parcours a début/fin/erreurs et résultats reproductibles; UI inconnue reste BLOCKED pour acceptance.
**20. Sous-phase suivante :** R09-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R09-B — Exercer les technologies d'assistance et le responsive pertinent

**Sprint :** R09 — Parcours en français, accessibilité et poste partagé

**1. Identifiant :** R09-B
**2. Intitulé :** Exercer les technologies d'assistance et le responsive pertinent
**3. Objectif :** Tester les modes d'assistance réellement disponibles et la mise en page aux tailles d'écran prescrites par les parcours.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Tester les modes d'assistance réellement disponibles et la mise en page aux tailles d'écran prescrites par les parcours. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-20
**6. User stories concernées :** US-025
**7. AC concernés :** AC-US025-02. Responsabilité primaire : AC-US025-02
**8. Prérequis :** R09-A; appareil/browser/AT et target defined; test data fictive; scope tests approved.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/SURFACE-AND-ROLE-MAP.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/SURFACE-AND-ROLE-MAP.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`](../TEST-AND-DEMONSTRATION-STRATEGY.md); [`Blueprint/Documentation/05-UX-UI/`](../../../../Blueprint/Documentation/05-UX-UI)
**10. Fichiers/composants probablement concernés :** UI files à identifier; app/lab n'est pas l'application finale; styles/ARIA components existent seulement s'ils sont trouvés.
**11. Travail attendu :** Tester lecteur d'écran/labels/announcements, zoom/reflow, orientation, touch-target ou reduced-motion selon les parcours pertinents; rendre défaut reproductible.
**12. Tests à préparer :** Automated semantics checks si disponibles; revue manuelle avec version d'AT et commandes/gestes utilisés.
**13. Vérifications techniques :** Vérifier navigation, lecture de validation/erreur et reflow sans perte de contenu/contrôle.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Inspection visuelle responsive et accessibility; préférer observation utilisateur/AT autorisée à un score automatique seul.
**16. Commandes envisagées :** (commandes de vérification à documenter à partir des outils réellement présents); git diff --check
**17. Résultats attendus :** Évidence par combo browser/AT/viewport ou BLOCKED avec équipement manquant.
**18. Livrables :** Matrice navigateur/AT/viewport/parcours; défauts et limites.
**19. Conditions de sortie :** AC scoped, versions exactes et résultat reproductible; aucune conformité universelle déduite d'un petit sample.
**20. Sous-phase suivante :** R09-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R09-C — Vérifier l'isolation d'un poste partagé entre deux sujets

**Sprint :** R09 — Parcours en français, accessibilité et poste partagé

**1. Identifiant :** R09-C
**2. Intitulé :** Vérifier l'isolation d'un poste partagé entre deux sujets
**3. Objectif :** Démontrer fermeture locale/cache et absence de fuite entre deux utilisateurs, sans prétendre fermer les sessions globales externes.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Démontrer fermeture locale/cache et absence de fuite entre deux utilisateurs, sans prétendre fermer les sessions globales externes. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-21
**6. User stories concernées :** US-026
**7. AC concernés :** AC-US026-01; AC-US026-02. Responsabilité primaire : AC-US026-01; AC-US026-02
**8. Prérequis :** R05-C logout local; deux comptes synthétiques autorisés; appareil/browser de test remis à l'état initial; R08 help path si applicable.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Docs/Product-Management/PHASE_3_VERIFICATION_PLAYBOOK.md`](../../PHASE_3_VERIFICATION_PLAYBOOK.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md)
**10. Fichiers/composants probablement concernés :** app/lib/session.mjs; app/server.mjs; browser storage; app/lab uniquement synthétique.
**11. Travail attendu :** Utilisateur A login, activité fictive, logout; B ouvre fresh flow; contrôler cache/back/forward/local storage/cookies/API; documenter IdP/other RP limits.
**12. Tests à préparer :** Test replay cookie/session, browser back, stale API, shared storage; data separation A/B and clean state.
**13. Vérifications techniques :** Vérifier invalidation locale, absence d'accès A pour B, redaction and cleanup between runs.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Visuellement confirmer changement d'identité, message logout et absence de contenu précédent; enregistrer device/browser.
**16. Commandes envisagées :** node --test app/tests/03-session-csrf.test.mjs; parcours navigateur manuel si UI et browser disponibles
**17. Résultats attendus :** Deuxième utilisateur ne récupère pas l'état de l'utilisateur précédent à la surface testée.
**18. Livrables :** Checklist poste partagé; enregistrement anonymisé; limites SSO externe.
**19. Conditions de sortie :** Tous états et navigateurs testés reportés; échec produit, erreur d'outil et inconnu distincts.
**20. Sous-phase suivante :** R09 clôture → correctifs vers IMP-04/05; clôture implémentation IMP-07 dépend de gate UI.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R10-A — Contrôler l'autorité et l'effet sur les nouvelles connexions

**Sprint :** R10 — Suspension du compte et des nouvelles connexions

**1. Identifiant :** R10-A
**2. Intitulé :** Contrôler l'autorité et l'effet sur les nouvelles connexions
**3. Objectif :** Vérifier qu'une suspension n'est exécutable que par acteur/règle autorisée et bloque une nouvelle authentification.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier qu'une suspension n'est exécutable que par acteur/règle autorisée et bloque une nouvelle authentification. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-11
**6. User stories concernées :** US-013
**7. AC concernés :** AC-US013-01. Responsabilité primaire : AC-US013-01
**8. Prérequis :** R03 roles, R04 contract, test IdP/account and rollback approved; absent target means model-only.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md`](../../../../Blueprint/Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/suspension.mjs; app/lib/lifecycle/order.mjs; app/tests-s06/02-suspension.test.mjs; IdP adapter only if present.
**11. Travail attendu :** Recheck account scope, allowed operator, idempotent suspension, denial for unauthorized target; call target only under written mandate.
**12. Tests à préparer :** Positive suspend, unauthorized operator, wrong subject, repeated request, subsequent new login denied; test-only account.
**13. Vérifications techniques :** Verify transaction boundary, evidence timestamp and no mass action; restore plan established before execute.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Operator-facing confirmation and refusal if UI exists; no user-visible reason revealing sensitive admin data.
**16. Commandes envisagées :** node --test app/tests-s06/02-suspension.test.mjs; npm --prefix app run test:s06
**17. Résultats attendus :** New login behavior observed at model or target level with exact scope named.
**18. Livrables :** Protocol and result for new logins; target adapter gaps.
**19. Conditions de sortie :** Unauthorized request leaves state unchanged; authorized case blocks new login at observed surface.
**20. Sous-phase suivante :** R10-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R10-B — Séparer sessions en cours, fenêtre d'effet et rétablissement

**Sprint :** R10 — Suspension du compte et des nouvelles connexions

**1. Identifiant :** R10-B
**2. Intitulé :** Séparer sessions en cours, fenêtre d'effet et rétablissement
**3. Objectif :** Mesurer si les sessions existantes restent actives, définir limites temporelles et rétablir le compte sans confusion de résultats.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Mesurer si les sessions existantes restent actives, définir limites temporelles et rétablir le compte sans confusion de résultats. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-11
**6. User stories concernées :** US-013
**7. AC concernés :** AC-US013-02; AC-US013-03. Responsabilité primaire : AC-US013-02; AC-US013-03
**8. Prérequis :** R10-A; existing test session and timestamp protocol; target/time threshold authorized; restoration runbook confirmed.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md`](../../../../Blueprint/Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/suspension.mjs; app/lib/lifecycle/measure.mjs; app/tests-s06/04-sessions-jetons.test.mjs; target session records if authorized.
**11. Travail attendu :** Distinguer sessions existantes, nouvelles, token refresh and local logout; horodater effect; restore status and verify no lingering unknown.
**12. Tests à préparer :** Sessions before/after suspension, refresh, resume, reenable; repeat measurement with same commands.
**13. Vérifications techniques :** Check clock sync, negative evidence and target count; restore test account and report residues/INCONNU.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** No user UI unless active session or re-login surfaces available; verify message/status only in scope.
**16. Commandes envisagées :** node --test app/tests-s06/02-suspension.test.mjs app/tests-s06/04-sessions-jetons.test.mjs app/tests-s06/06-mesure.test.mjs
**17. Résultats attendus :** Impact by new vs existing sessions documented and reversible; no global claim from single target.
**18. Livrables :** Time series, state matrix and restore proof.
**19. Conditions de sortie :** Initial state restored or clearly BLOCKED; each surface independently classified.
**20. Sous-phase suivante :** R10 clôture → R11 (measure/revoke distinct).

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R11-A — Fixer un protocole de retrait et d'observation acyclique

**Sprint :** R11 — Retrait par cible, mesure et décision fail-closed

**1. Identifiant :** R11-A
**2. Intitulé :** Fixer un protocole de retrait et d'observation acyclique
**3. Objectif :** Définir cibles, horloges, signaux et fenêtres avant de mesurer, sans dépendre du verdict final d'US-014.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Définir cibles, horloges, signaux et fenêtres avant de mesurer, sans dépendre du verdict final d'US-014. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-12
**6. User stories concernées :** US-015
**7. AC concernés :** AC-US015-01. Responsabilité primaire : Préparation/vérification transverse; couverture primaire portée par une sous-phase liée
**8. Prérequis :** R01 paths/owners; R10 state distinction; authorized target list/threshold owner, test accounts and rollback.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md`](../IMPLEMENTATION-ROADMAP.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md); [`Blueprint/Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md`](../../../../Blueprint/Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/measure.mjs; app/lib/lifecycle/withdrawal.mjs; target inventory and probes only after scope approval.
**11. Travail attendu :** Define command time, propagation, target list, existing/new sessions, API/RP endpoint, signal, sample window, error, end state, rollback.
**12. Tests à préparer :** Unit-test protocol parser and simulated time series including silence, delay, duplicate, clock skew.
**13. Vérifications techniques :** Ensure no unobserved target counts success; source of threshold and clock recorded.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Operator report readability and status labels PASS/FAIL/INCONNU/BLOCKED; no global badge without coverage.
**16. Commandes envisagées :** node --test app/tests-s06/06-mesure.test.mjs app/tests-s06/05-rejeu-cibles.test.mjs
**17. Résultats attendus :** Frozen protocol and test matrix suitable for independent probes.
**18. Livrables :** Protocol version, target register, test plan and stop/rollback criteria.
**19. Conditions de sortie :** Every target/action has owner, observable and safe reset; missing inputs BLOCKED.
**20. Sous-phase suivante :** R11-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R11-B — Exercer les sondes de retrait US-015 par cible

**Sprint :** R11 — Retrait par cible, mesure et décision fail-closed

**1. Identifiant :** R11-B
**2. Intitulé :** Exercer les sondes de retrait US-015 par cible
**3. Objectif :** Collecter réponses/états par cible sans agréger prématurément ni interpréter silence comme révocation.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Collecter réponses/états par cible sans agréger prématurément ni interpréter silence comme révocation. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-12
**6. User stories concernées :** US-015
**7. AC concernés :** AC-US015-01; AC-US015-02; AC-US015-03. Responsabilité primaire : AC-US015-01; AC-US015-02; AC-US015-03
**8. Prérequis :** R11-A; target-specific probes and test identity; account mutation authorized or simulate only.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md`](../../../../Blueprint/Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/withdrawal.mjs; app/lib/lifecycle/revocation.mjs; app/tests-s06/03-retrait-droits.test.mjs; 05-rejeu-cibles.test.mjs; actual target adapters unknown.
**11. Travail attendu :** Exercise direct resource/API probes and session/token replay; record target id, event time, request/response and source; restore test state.
**12. Tests à préparer :** For each target: denied/access still active/unreachable/timeout; repeat after event and within approved window.
**13. Vérifications techniques :** Validate probe identity, TLS/auth, no production traffic, per-target logs and cleanup.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Where a user-facing action exists, inspect status only; focus is technically observed access decision, not redesign.
**16. Commandes envisagées :** node --test app/tests-s06/03-retrait-droits.test.mjs app/tests-s06/05-rejeu-cibles.test.mjs
**17. Résultats attendus :** Target observations collected independently; unreachable or ambiguous target is INCONNU/BLOCKED.
**18. Livrables :** Per-target observation ledger and rollback/cleanup evidence.
**19. Conditions de sortie :** No silent omission; state and timestamp preserved for every in-scope target.
**20. Sous-phase suivante :** R11-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R11-C — Agrégation et mesure temporelle US-014

**Sprint :** R11 — Retrait par cible, mesure et décision fail-closed

**1. Identifiant :** R11-C
**2. Intitulé :** Agrégation et mesure temporelle US-014
**3. Objectif :** Calculer verdict/latence depuis observations US-015 sans dépendance circulaire et sans élargir le domaine mesuré.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Calculer verdict/latence depuis observations US-015 sans dépendance circulaire et sans élargir le domaine mesuré. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-12
**6. User stories concernées :** US-014
**7. AC concernés :** AC-US014-01; AC-US014-02; AC-US014-03. Responsabilité primaire : AC-US014-01; AC-US014-02; AC-US014-03
**8. Prérequis :** R11-B observations available; threshold and method approved; all target identities stable.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/AC-IMPLEMENTATION-CROSSWALK.csv`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/AC-IMPLEMENTATION-CROSSWALK.csv); [`Blueprint/Sprints/Sprint-06/Livrables/S06-3-ECARTS-ET-LIENS.md`](../../../../Blueprint/Sprints/Sprint-06/Livrables/S06-3-ECARTS-ET-LIENS.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/measure.mjs; app/tests-s06/06-mesure.test.mjs; observation ledger from R11-B.
**11. Travail attendu :** Implement/review aggregation: per-target start/end, delay formula, threshold, confidence, missing/failed probes, partial coverage; no hidden average over unknowns.
**12. Tests à préparer :** Boundary timing, empty dataset, mixed target statuses, delayed response, clock skew, threshold equality and missing target.
**13. Vérifications techniques :** Verify reproducibility, data lineage and separate functional outcome from test/tool failure.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Review dashboard/report visual categories; unknown should not appear green; inspect table sorting/labels if UI exists.
**16. Commandes envisagées :** node --test app/tests-s06/06-mesure.test.mjs
**17. Résultats attendus :** Per-target metrics and aggregate coverage report correctly; partial observation remains partial.
**18. Livrables :** Measurement code/test report or method; aggregation examples and interpretation.
**19. Conditions de sortie :** All metrics reproduce from raw observations; missing target status not silently passed.
**20. Sous-phase suivante :** R11-D

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R11-D — Appliquer fail-closed US-019 sur état invérifiable

**Sprint :** R11 — Retrait par cible, mesure et décision fail-closed

**1. Identifiant :** R11-D
**2. Intitulé :** Appliquer fail-closed US-019 sur état invérifiable
**3. Objectif :** Vérifier qu'une action requérant une preuve de retrait refuse quand l'état/probe ne peut être confirmé et que le rapport classe la cause exactement.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier qu'une action requérant une preuve de retrait refuse quand l'état/probe ne peut être confirmé et que le rapport classe la cause exactement. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-13
**6. User stories concernées :** US-019
**7. AC concernés :** AC-US019-01; AC-US019-02. Responsabilité primaire : AC-US019-01; AC-US019-02
**8. Prérequis :** R11-A-C; injected outage/unknown isolated; dependent action and expected nonmutation defined; restore plan.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-06/Livrables/S06-3-ECARTS-ET-LIENS.md`](../../../../Blueprint/Sprints/Sprint-06/Livrables/S06-3-ECARTS-ET-LIENS.md)
**10. Fichiers/composants probablement concernés :** app/lib/lifecycle/measure.mjs; app/lib/lifecycle/withdrawal.mjs; app/tests-s06/07-refus-deja-effectifs.test.mjs; model-boundaries.test.mjs.
**11. Travail attendu :** Fault-inject unavailable/ambiguous observation; execute dependent action as simulation; produce verdict BLOCKED vs INCONNU; verify no state transition.
**12. Tests à préparer :** Tests no response, tool error, observed access persists, positive proof; assert refusal state unchanged and report accurately categorized.
**13. Vérifications techniques :** Separate product failure from inability to observe; logs redact; rollback restores fixture.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Ensure operator/user error usable and indicates no completion; don't show green success for unobserved path.
**16. Commandes envisagées :** node --test app/tests-s06/07-refus-deja-effectifs.test.mjs app/tests-s06/09-model-boundaries.test.mjs
**17. Résultats attendus :** Action refuse and report never counts missing observation as PASS; observed functional failure remains distinct.
**18. Livrables :** Fault-injection report, verdict mapping and restore record.
**19. Conditions de sortie :** No mutation in unknown case; cause classification follows protocol; test limitations explicit.
**20. Sous-phase suivante :** R11 clôture → R12/R13; unresolved targets remain named blockers.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R12-A — Décider l'applicabilité et l'autorité de l'accès d'urgence

**Sprint :** R12 — Administration, audit protégé et décision d'accès d'urgence

**1. Identifiant :** R12-A
**2. Intitulé :** Décider l'applicabilité et l'autorité de l'accès d'urgence
**3. Objectif :** Établir par l'autorité compétente si cette capacité est nécessaire et quelles limites s'appliquent, avant toute réalisation.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir par l'autorité compétente si cette capacité est nécessaire et quelles limites s'appliquent, avant toute réalisation. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-10
**6. User stories concernées :** US-012
**7. AC concernés :** AC-US012-01; AC-US012-02. Responsabilité primaire : AC-US012-01; AC-US012-02
**8. Prérequis :** Autorité décisionnelle identifiée, critères risque/données accessibles, options d'urgence et alternatives documentées. Sans décision compétente, statut BLOCKED/INCONNU.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/COVERAGE-AND-DECISIONS.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/COVERAGE-AND-DECISIONS.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/DECISIONS-AND-COVERAGE.md`](../PHASE-4-HISTORICAL-RECONCILIATION/DECISIONS-AND-COVERAGE.md); [`Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md`](../../../../Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md)
**10. Fichiers/composants probablement concernés :** app/lib/mfa/recovery.mjs comme modèle seulement; emergency access implementation not identified; decision register/authority.
**11. Travail attendu :** Présenter besoin, risques, conditions, alternative de refus/non-applicabilité, approbateur, garde-fous, expiration, monitoring et review; ne pas implémenter l'accès.
**12. Tests à préparer :** Revue des scénarios sans exécuter d'accès; vérifier que décision porte autorité/date/rationale/conditions.
**13. Vérifications techniques :** Séparer décision métier/sécurité de l'analyse technique; pas d'accès réel ni bypass MFA dans cette unité.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Revoir lisibilité pour décideur et distinctions applicabilité/acceptation.
**16. Commandes envisagées :** python scripts/phase5/check_phase5_plan.py; git diff --check
**17. Résultats attendus :** Décision formelle motivée ou statut BLOQUÉ avec décideur attendu; aucun chemin d'urgence actif.
**18. Livrables :** Dossier de décision US-012 et conditions/owner.
**19. Conditions de sortie :** Autorité compétente, date, rationale et scope sont présents; aucune acceptation de l'AC par défaut.
**20. Sous-phase suivante :** R12-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R12-B — Autoriser les opérations d'administration et borner les rôles

**Sprint :** R12 — Administration, audit protégé et décision d'accès d'urgence

**1. Identifiant :** R12-B
**2. Intitulé :** Autoriser les opérations d'administration et borner les rôles
**3. Objectif :** Vérifier que les rôles admin permettent uniquement les opérations approuvées, avec séparation et retrait contrôlables.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier que les rôles admin permettent uniquement les opérations approuvées, avec séparation et retrait contrôlables. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-02
**6. User stories concernées :** US-016
**7. AC concernés :** AC-US016-01; AC-US016-02. Responsabilité primaire : AC-US016-01; AC-US016-02
**8. Prérequis :** R03 base roles; owner de service et matrice de permission; synthetic account; production operations prohibited.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md`](../../../../Blueprint/Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md)
**10. Fichiers/composants probablement concernés :** app/lib/authz.mjs; app/lib/lifecycle/order.mjs; app/server.mjs; admin console product not identified.
**11. Travail attendu :** Map admin permissions to specific actions/data; least privilege, approval, deprovisioning, break-glass separation and no shared identity.
**12. Tests à préparer :** Tests role allowed/disallowed, privilege escalation/direct route, role removal, separation of duties, stale session.
**13. Vérifications techniques :** Audit all high-risk operations, secure role storage, verify least privilege and revoke effects; no admin surface assumption.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** If operator surface available inspect visible role/source/reason; no console mockup.
**16. Commandes envisagées :** node --test app/tests/04-authz-dependency.test.mjs app/tests/07-http-security-boundaries.test.mjs
**17. Résultats attendus :** Admin functions have explicit boundaries and refusal for non-authorized subjects.
**18. Livrables :** Role/operation matrix and tests; deprovision scenario.
**19. Conditions de sortie :** All admin actions mapped to approved role; no implicit elevated access.
**20. Sous-phase suivante :** R12-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R12-C — Protéger l'audit complet, l'accès et la rétention

**Sprint :** R12 — Administration, audit protégé et décision d'accès d'urgence

**1. Identifiant :** R12-C
**2. Intitulé :** Protéger l'audit complet, l'accès et la rétention
**3. Objectif :** Vérifier événements, champs minimaux, contrôle d'accès, altération et règles de rétention décidées.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier événements, champs minimaux, contrôle d'accès, altération et règles de rétention décidées. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-04
**6. User stories concernées :** US-017
**7. AC concernés :** AC-US017-01; AC-US017-02. Responsabilité primaire : AC-US017-01; AC-US017-02
**8. Prérequis :** R12-B and owner/retention decision; event scope; test actors/readers; R03 minimal event available but not a substitute.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md`](../../../../Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md)
**10. Fichiers/composants probablement concernés :** Audit module/storage/access path not identified; app/server.mjs and tests boundaries are inspection points, not assumed complete audit.
**11. Travail attendu :** Inventory events actor/type/target/time/result; exclude password/OTP/cookie/token/secret; define reader/admin ACL, tamper evidence and retention owner; implement only approved scope.
**12. Tests à préparer :** Tests complete/missing fields, secret grep, unauthorized read/write, event integrity, retention behavior/expiry using synthetic records.
**13. Vérifications techniques :** Check immutable/append-only property if requirement design chooses it; prove source of timestamps and audit failure response.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Review audit table/report has clear filters and no secret content; accessibility only if UI exists.
**16. Commandes envisagées :** node --test app/tests/07-http-security-boundaries.test.mjs; git diff --check
**17. Résultats attendus :** Audit trail sufficiently specified/tested within source and evidence scope; no secrets logged.
**18. Livrables :** Event schema, ACL/tamper/retention evidence and residual gaps.
**19. Conditions de sortie :** Read/write unauthorized are denied and test event logged per policy; retention decision owner cited.
**20. Sous-phase suivante :** R12 clôture → R13; US012 branch depends on decision.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R13-A — Qualifier les scénarios d'incident et les limites de preuve

**Sprint :** R13 — Incident, support, continuité et objectifs de service

**1. Identifiant :** R13-A
**2. Intitulé :** Qualifier les scénarios d'incident et les limites de preuve
**3. Objectif :** Établir une taxonomie utile aux opérations et distinguer incident observé, incident supposé, preuve manquante et erreur d'outil.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir une taxonomie utile aux opérations et distinguer incident observé, incident supposé, preuve manquante et erreur d'outil. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-14
**6. User stories concernées :** US-018
**7. AC concernés :** AC-US018-01. Responsabilité primaire : AC-US018-01
**8. Prérequis :** R01 target/owners; R12 event definitions; synthetic incident only; no real incident/data.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/USER-JOURNEY-WALKS.md); [`Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md`](../../../../Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md)
**10. Fichiers/composants probablement concernés :** Blueprint/Documentation/08-OPERATIONS/; app/tests/07-http-security-boundaries.mjs as test reference; incident-management product tooling not identified.
**11. Travail attendu :** Define reportable event, severity owner, evidence redaction, decision log, retention and stop/containment boundary; separate legal notification questions.
**12. Tests à préparer :** Tabletop cases: compromised factor, unknown withdrawal state, lost channel; verify correct routing/no invented deadlines.
**13. Vérifications techniques :** Check actor, event, evidence source, timestamp, classification, no PII/token leakage and accountability.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Review clarity of incident instructions and visual severity states if a UI exists; no emergency contact invented.
**16. Commandes envisagées :** python scripts/phase5/check_phase5_plan.py; git diff --check
**17. Résultats attendus :** Incident classification and escalation packet understandable, with missing authority clearly visible.
**18. Livrables :** Scenario cards, decision/escalation matrix and redaction policy.
**19. Conditions de sortie :** Each case shows who decides/acts, data allowed, stop condition and unknown path.
**20. Sous-phase suivante :** R13-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R13-B — Exercer support, relais et absence de canal habilité

**Sprint :** R13 — Incident, support, continuité et objectifs de service

**1. Identifiant :** R13-B
**2. Intitulé :** Exercer support, relais et absence de canal habilité
**3. Objectif :** Vérifier qu'un cas reçoit un destinataire/owner réel ou que l'absence de service est signalée plutôt que contournée.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier qu'un cas reçoit un destinataire/owner réel ou que l'absence de service est signalée plutôt que contournée. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-14; CF-16
**6. User stories concernées :** US-018; US-021
**7. AC concernés :** AC-US018-02; AC-US021-01; AC-US021-02. Responsabilité primaire : AC-US018-02; AC-US021-01; AC-US021-02
**8. Prérequis :** R13-A; named support owner, backup, channel and coverage or tabletop explicitly fictional; no external notification without mandate.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/SURFACE-AND-ROLE-MAP.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/SURFACE-AND-ROLE-MAP.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md`](../../../../Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md)
**10. Fichiers/composants probablement concernés :** Runbooks in Blueprint/Documentation/08-OPERATIONS; support UI/ticketing/roster not identified.
**11. Travail attendu :** Trace scenario through channel, identity check, role, owner/suppléant, receipt/failed delivery and escalation; no service hours/delay invented.
**12. Tests à préparer :** Tabletop success and missing-owner cases; verify acknowledgment and no untrusted recipient.
**13. Vérifications techniques :** Verify data minimization, access restrictions, audit and channel test environment.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Inspect support wording, French messages, keyboard accessibility if user-facing channel exists; state hours only if approved.
**16. Commandes envisagées :** (Tabletop checklist; no automated command exists until channel identified); git diff --check
**17. Résultats attendus :** Support reaches an authorized person or explicitly reports unavailable; no ad hoc privilege transfer.
**18. Livrables :** Tabletop record, roster/channel decision and unresolved obligations.
**19. Conditions de sortie :** Recipient/role/receipt or absence are documented; legal timing left to competent authority.
**20. Sous-phase suivante :** R13-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R13-C — Restaurer isolément sans réactiver un retrait post-snapshot

**Sprint :** R13 — Incident, support, continuité et objectifs de service

**1. Identifiant :** R13-C
**2. Intitulé :** Restaurer isolément sans réactiver un retrait post-snapshot
**3. Objectif :** Vérifier l'intégrité du restore et réconcilier un retrait intervenu après la sauvegarde avant tout accès.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Vérifier l'intégrité du restore et réconcilier un retrait intervenu après la sauvegarde avant tout accès. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-15
**6. User stories concernées :** US-020
**7. AC concernés :** AC-US020-01; AC-US020-02. Responsabilité primaire : AC-US020-01; AC-US020-02
**8. Prérequis :** Storage architecture, independent revocation source, isolated environment, synthetic data, restore authority/rollback and R11 protocol; absent = BLOCKED.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Sprints/Sprint-08/`](../../../../Blueprint/Sprints/Sprint-08)
**10. Fichiers/composants probablement concernés :** bench/compose.yaml as local lab only; app/lib/lifecycle/measure.mjs and app/tests-s06 are models; product persistence/backup not identified.
**11. Travail attendu :** Define snapshot, checksum, independent revocation log, restore isolation, reconciliation ordering, verify access remains denied; no real restore without explicit scope.
**12. Tests à préparer :** Fixture restore/repeat, corrupted snapshot, revoked-after-snapshot, independent source unavailable; assert no access before reconciliation.
**13. Vérifications techniques :** Check encryption/key scope if selected, backups not exposed, idempotency, isolation and full cleanup.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Operational console/report review, not end-user UI; visually inspect state labels restored/reconciled/unknown.
**16. Commandes envisagées :** (no product restore command identified); docker compose -f bench/compose.yaml config only as lab config validation; node --test app/tests-s06/06-mesure.test.mjs
**17. Résultats attendus :** Restore proof remains separated from access reactivation; unknown source keeps access closed.
**18. Livrables :** Restore runbook, integrity and post-revoke reconciliation evidence or blocked prerequisites.
**19. Conditions de sortie :** Hash/state checks match, revoked identity remains disabled; environment unchanged outside isolation.
**20. Sous-phase suivante :** R13-D

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R13-D — Définir mesures de service, objectifs et portée de conclusion

**Sprint :** R13 — Incident, support, continuité et objectifs de service

**1. Identifiant :** R13-D
**2. Intitulé :** Définir mesures de service, objectifs et portée de conclusion
**3. Objectif :** Établir méthode/owner/seuil d'indicateurs, calculer sur observations datées et préserver INCONNU si service/source ne sont pas mesurés.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Établir méthode/owner/seuil d'indicateurs, calculer sur observations datées et préserver INCONNU si service/source ne sont pas mesurés. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-17
**6. User stories concernées :** US-022
**7. AC concernés :** AC-US022-01; AC-US022-02. Responsabilité primaire : AC-US022-01; AC-US022-02
**8. Prérequis :** R11 measurement, source availability, BIA and decision-maker; no RTO/RPO/SLO invented or assumed.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-ORDER-AND-DEPENDENCIES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/DECISIONS-AND-COVERAGE.md`](../PHASE-4-HISTORICAL-RECONCILIATION/DECISIONS-AND-COVERAGE.md); [`Blueprint/Documentation/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md`](../../../../Blueprint/Documentation/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md)
**10. Fichiers/composants probablement concernés :** Blueprint/Documentation/08-OPERATIONS/; bench/ diagnostics only as local exercise; production SLI source not identified.
**11. Travail attendu :** Define indicator, numerator/denominator, sample window, exclusions, target owner, threshold decision, limitations; label negotiated vs measured vs proposed.
**12. Tests à préparer :** Recompute metrics from synthetic/raw sample; missing data and source outage produce INCONNU; threshold equality tests.
**13. Vérifications techniques :** Check lineage, clock, independence, observed coverage, no 24/7 or SLA claim from local bench.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Review dashboard/report visual state for missing/stale data and understandable scope.
**16. Commandes envisagées :** node --test app/tests-s06/06-mesure.test.mjs; git diff --check
**17. Résultats attendus :** Service objective method and evidence scope are clear; if not approved/observed, verdict remains INCONNU.
**18. Livrables :** Metric definition, sample calc, decision record and gaps.
**19. Conditions de sortie :** Decision-maker/owner and method or missing state recorded; no inferred availability promise.
**20. Sous-phase suivante :** R13 clôture → R14; G4 is a separate authorization gate.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R14-A — Fixer mandat de sortie, périmètre et formats cibles

**Sprint :** R14 — Réversibilité, export sous mandat et comparaison économique

**1. Identifiant :** R14-A
**2. Intitulé :** Fixer mandat de sortie, périmètre et formats cibles
**3. Objectif :** Définir qui peut autoriser l'export, quelles données/finalités et destination sont incluses, avant toute extraction.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Définir qui peut autoriser l'export, quelles données/finalités et destination sont incluses, avant toute extraction. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-22
**6. User stories concernées :** US-027
**7. AC concernés :** AC-US027-01. Responsabilité primaire : AC-US027-01
**8. Prérequis :** R01 inventory; R03 roles; R07 data classification; destination owner, mandate and allowed format identified.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.md); [`Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md`](../../../../Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md)
**10. Fichiers/composants probablement concernés :** Export service/schema not identified; app/fixtures synthetic only; source/destination systems to locate.
**11. Travail attendu :** Specify export authority, target entity, fields, format, destination, encryption, checksum, expiry, retention, approval and stop condition.
**12. Tests à préparer :** Review allowlist against synthetic dataset; test unauthorized/expired/wrong-target mandates; no payload export until approved.
**13. Vérifications techniques :** Verify no secrets/credentials/factors in allowlist; audit trail and ownership.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Review operator export confirmation/denial UI if present; no download link or user UI assumed.
**16. Commandes envisagées :** python scripts/phase5/check_phase5_plan.py; git diff --check
**17. Résultats attendus :** Export mandate and schema defined or BLOCKED; no real data leaves system.
**18. Livrables :** Mandate checklist, allowed field schema, destination acceptance criteria.
**19. Conditions de sortie :** Authority/scope/destination and expiry explicit; synthetic-only where decision absent.
**20. Sous-phase suivante :** R14-B

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R14-B — Tester intégrité d'export et écarts de portabilité d'identité

**Sprint :** R14 — Réversibilité, export sous mandat et comparaison économique

**1. Identifiant :** R14-B
**2. Intitulé :** Tester intégrité d'export et écarts de portabilité d'identité
**3. Objectif :** Démontrer la complétude des objets autorisés et lister explicitement secrets/facteurs non exportables à ré-enrôler.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Démontrer la complétude des objets autorisés et lister explicitement secrets/facteurs non exportables à ré-enrôler. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-22
**6. User stories concernées :** US-027
**7. AC concernés :** AC-US027-02. Responsabilité primaire : AC-US027-02
**8. Prérequis :** R14-A; only synthetic export fixture; mapping/source identity and destination format agreed; no migration of live accounts.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`](../PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md); [`Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md`](../../../../Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md); [`Blueprint/Sprints/Sprint-12/`](../../../../Blueprint/Sprints/Sprint-12)
**10. Fichiers/composants probablement concernés :** Export/mapping module not identified; app fixture patterns may be reused only for synthetic data.
**11. Travail attendu :** Generate/inspect synthetic artifact, checksum, counts, required attributes mapping, orphan/duplicate detection, nonportable factors and re-enrollment plan.
**12. Tests à préparer :** Roundtrip/import fixture; tamper/checksum mismatch, missing field, duplicate subject, wrong mapping, excluded secrets.
**13. Vérifications techniques :** Verify completeness independently, canonical identity handling, no credential export, cleanup of artifacts.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Inspect report for clear warnings/action required and no success claim for partial mapping.
**16. Commandes envisagées :** (no export command exists; define after component discovery); python scripts/phase5/check_phase5_plan.py
**17. Résultats attendus :** Synthetic export reconciles exactly within selected mapping; unsupported factors appear as tasks, not portable secrets.
**18. Livrables :** Mapping matrix, checksum/reconciliation report, re-enrollment runbook.
**19. Conditions de sortie :** All allowed entities accounted for; excluded/nonportable attributes enumerated; no live data used.
**20. Sous-phase suivante :** R14-C

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

## R14-C — Comparer le TCO sur des offres et hypothèses équivalentes

**Sprint :** R14 — Réversibilité, export sous mandat et comparaison économique

**1. Identifiant :** R14-C
**2. Intitulé :** Comparer le TCO sur des offres et hypothèses équivalentes
**3. Objectif :** Construire une comparaison sourcée d'options, services et horizons sans traiter prix absent comme zéro ou recommander un achat par défaut.
**4. Périmètre :** Périmètre borné à l'objectif suivant : Construire une comparaison sourcée d'options, services et horizons sans traiter prix absent comme zéro ou recommander un achat par défaut. Le travail reste limité aux AC listés, au scénario identifié et aux prérequis de la fiche; toute extension de cible ou d'action est hors périmètre.
**5. Capacités concernées :** CF-23
**6. User stories concernées :** US-028
**7. AC concernés :** AC-US028-01; AC-US028-02. Responsabilité primaire : AC-US028-01; AC-US028-02
**8. Prérequis :** R01/R07 dataset scope, R03 identity, R13 support/capacity; offers/prices dated and decision owner; absent prices remain unknown.
**9. Documents obligatoires à consulter :** [`Docs/Product-Management/PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`](../PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md); [`Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`](../PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv); [`Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`](../DECISIONS-AND-RISKS.md); [`Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md`](../../../../Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md); [`Blueprint/Documentation/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md`](../../../../Blueprint/Documentation/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md)
**10. Fichiers/composants probablement concernés :** TCO model/documentation available; live vendor quote/source not presumed; decision workbook source to inspect.
**11. Travail attendu :** Compare same horizon, volumes, support, availability, migration, exit, labor and assumptions; show source/date/currency and sensitivity; separate one-time/recurring.
**12. Tests à préparer :** Recalculate totals and sensitivities; test missing/expired/incomparable price handling; independent arithmetic review.
**13. Vérifications techniques :** No hidden zero defaults, double-counting or unsupported savings; procurement/legal decisions remain human-owned.
**14. Vérifications fonctionnelles :** Comparer chaque comportement observé aux AC attribués à cette sous-phase; vérifier cas autorisé/refusé et non-mutation quand l'AC le requiert.
**15. Vérifications visuelles et UX :** Review chart/table legibility, axes and cost ranges; label missing estimates visually distinct from zero.
**16. Commandes envisagées :** (no authoritative price fetch command; use source documents only); python scripts/phase5/check_phase5_plan.py
**17. Résultats attendus :** Decision-grade comparison only to scope of dated sources; incompleteness and tradeoffs explicit.
**18. Livrables :** Comparable cost model, assumptions/sources ledger and open decision.
**19. Conditions de sortie :** Formula reproducible, source dated, unknown cost marked unknown, no purchase/contract triggered.
**20. Sous-phase suivante :** R14 clôture → dossier décisionnel humain/G5 optionnel; pas de migration/purchase.

**Porte d'exécution :** prompt de réalisation à rédiger et autorisation explicite à vérifier séparément; si un prérequis externe, humain ou d'accès manque, consigner BLOCKED/INCONNU et s'arrêter sans contourner la porte.

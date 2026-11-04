# Readiness — préparation au développement effectif

**Évaluation au 4 novembre 2026 : NOT READY.** Aucun code produit, banc, donnée réelle, test produit ou GitHub réel n'a été exécuté ou vérifié durant cette mission. Évaluation limitée à la documentation accessible et aux sources publiques consultées ; une preuve dans un autre environnement pourrait modifier le verdict après examen.

## 1. Périmètre de la décision

La décision porte sur **le démarrage de la réalisation technique de laboratoire**, d'abord S03.3 puis S03.4, et sur sa transition vers le premier comportement BFF en S04.4. Elle ne déclare pas qu'il faut résoudre dès maintenant tous les prérequis de pilote, production ou commercialisation ; ces derniers ont des portes propres. G2 n'autorise les actions et sous-sprints que dans le périmètre écrit. La construction cible reste dépendante de G1 ; S04 de l'accord couvrant explicitement S04 et des preuves de S03.

## 2. Grille de preuve

| Condition essentielle | Preuve attendue | État actuel / responsable de la preuve | Bloque quoi ? |
|---|---|---|---|
| Cahier actif V3 | PDF et SHA comparé, approbation | **DOCUMENTÉ** : PDF présent, empreinte `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` ; approbation rapportée par utilisateur ; signature distincte non fournie | Confirmer transfert intégral au futur agent. |
| Roadmap et tâches | Roadmap retenue, sous-sprints, priorités ; audit des contradictions | **DOCUMENTÉ** : S01–S12 et 58 plans ; compléments proposés, pas encore approuvés | Statuts anciens à lire sous V3 ; validation des compléments si retenus. |
| Preuves de préparation S01/S02 | Dossier de décisions, risques et moyens réellement clôturé ou équivalent validé, écarts tracés | **NON ATTESTÉ** : recherches et consolidation existent, mais exécution/clôture des sprints non démontrées ; utilisateur/agent à réconcilier | Passage contrôlé vers S03. |
| Dépôt et droits | URL exacte, origine, statut Git, branches, fichiers non committés, règles et accès démontrés sans secrets | **INCONNU** : vrai dépôt non disponible/audité ; utilisateur et futur agent | Toute écriture, commit, CI/push ciblé ; un fetch ne vaut pas merge. |
| Politique Git compatible | Preuve des permissions et règles, branche dédiée et revue sans PR | **INCONNU** ; utilisateur et responsable de forge | Toute collaboration via forge ; si PR imposée, arrêt et décision. |
| Mandat G2 / S03.3–.4 | Décision explicite datée avec machine, opérateur, écriture/exécution des tests, conteneurs, réseau, données, secrets, volumes, conservation, arrêt, limites et dépenses | **NON FOURNI** ; utilisateur et propriétaire machine | Tests exécutables, installation et banc. |
| Machine et ressources | Inventaire autorisé OS, CPU, RAM, disque, réseau, moteur, droits, capacités ; test mesuré plus tard si nécessaire | **INCONNU** ; propriétaire machine | Faisabilité technique et reproductibilité S03. |
| Versions, licences, avis et empreintes | Matrice des composants S03 au jour de l'exécution, compatibilité et risques acceptés | **PARTIEL** : familles V3 et références documentées ; patches/digests/versions transitives pour environnement réel non fixés | Installation/usage des composants concernés. |
| Données synthétiques | Schéma minimal, provenance, cas positifs/négatifs, isolation, protection des secrets et interdiction d'envoi, validation stratégie | **PROPOSITION** : [stratégie documentaire](04-DATASETS-ET-STRATEGIE.md), aucun jeu créé | Création/utilisation des fixtures en laboratoire. Aucun dataset ML n'est nécessaire par défaut. |
| Test-first | Scénarios, harness autorisé et exécutable, préconditions valides, observation rouge comportement absent ; refus existants préservés | **SCÉNARIOS DOCUMENTAIRES** : pas de tests banc ni produit exécutés | Avant configuration ou fonctionnalité testée ; pas de rouge sur une panne. |
| Chaîne et secrets | Emplacements, variables sans valeur, stockage sécurisé, commandes reproductibles ; CI autorisée ou repli local qualifié | **INCONNU** ; propriétaire machine et forge | Avant écriture, exécution et conservation des preuves concernées. |
| Premier contrat BFF | S03 clôturé, mandat S04, contrat OIDC, stratégie session et tests S04.3 avec rouge nominal | **NON FOURNI/NON EXÉCUTÉ** : fiche [S04.4](../Sprints/Sprint-04/SS-04-4-INTEGRATION-BFF.md) est un plan | Début de la fonctionnalité BFF ; pas une condition de la préparation documentaire S01/S02. |
| G1 construction cible | Ressources, cadre produit et version de stack approuvés selon gouvernance | **PARTIEL / NON ATTESTÉ** : familles V3 approuvées selon utilisateur ; moyens et décision globale non prouvés | Construction cible, non toute lecture documentaire. |
| G3–G5 | Client/app et conditions réelles, sécurité indépendante, juridique, support, exploitation et offre | **NON ÉTABLIS**, aucun client ou accord supposé | Pilote, exploitation et commercialisation respectivement ; pas à résoudre pour lire la doc. |

## 3. Transitions de statut

- **NOT READY → READY WITH CONDITIONS** : envisageable uniquement lorsque les conditions indispensables **au premier incrément explicitement autorisé** sont prouvées : dépôt et environnement d'action identifiés, mandat spécifique et G2 dans sa portée, capacité et contrôles minimaux vérifiés, stratégie de fixtures approuvée, versions/licences et accès déterminés pour l'action, sécurité Git sans PR résolue, plan de tests-first et arrêt établis. Les conditions restantes doivent être non bloquantes pour cet incrément, affectées d'un responsable et d'une échéance ; aucune condition touchant sécurité/autorisation de l'action ne peut être reportée en silence.
- **READY** : toutes les conditions essentielles du périmètre évalué sont effectivement remplies et acceptées par le responsable ; les portes ultérieures demeurent indépendantes. L'agent ne décide pas à la place de l'utilisateur.
- **Aujourd'hui** : mandat, machine, dépôt et preuves de préparation manquent ; le statut reste **NOT READY**, pas READY WITH CONDITIONS.

## 4. Demandes et prochain travail documentaire

1. Examiner le [rapport](00-AUDIT-ROADMAP-ET-DEPART.md), la [recherche](02-RECHERCHE-TECHNIQUE.md), les [données](04-DATASETS-ET-STRATEGIE.md) et les [compléments proposés](07-COMPLEMENT-ROADMAP.md). Valider, modifier ou refuser ces propositions séparément de tout ordre de développement.
2. Fournir, lorsque disponible, la référence du dépôt et un moyen d'accès autorisé, ainsi que le document de recherche EM Auth distinct si un tel document existe ; ne jamais transmettre de secrets en clair.
3. Produire ou retrouver les preuves d'arbitrage S01–S02 et, avant tout code, faire examiner et approuver une fiche G2/S03 définissant machine, actions, permissions, réseau, ressources, données, arrêt et responsabilités.
4. Le nouvel agent audite les documents et le dépôt réel sans modification, puis présente risques et plan. L'utilisateur autorise expressément chaque sous-sprint ; S03.3 n'est pas S04.4 et aucune clôture automatique n'est acceptée.

La présente mission documentaire ne crée ni PR, ni branche, ni code produit, ni compte, ni banc, ni facture. La suppression de l'archive historique reste en attente.

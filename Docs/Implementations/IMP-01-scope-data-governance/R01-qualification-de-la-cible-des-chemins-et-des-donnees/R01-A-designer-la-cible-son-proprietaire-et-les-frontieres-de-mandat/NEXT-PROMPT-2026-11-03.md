# Prompt de reprise conditionnel — R01-A

**Mission :** IMP-01 → R01 → R01-A — Désigner la cible, son propriétaire et les frontières de mandat.
**État au 2026-11-03 UTC :** préflight documentaire accompli; R01-A est `BLOCKED` pour démarrage tant qu’un candidat réel ou un scénario synthétique nommé, son owner et l’autorité/mandat de revue ne sont pas explicitement fournis.
**Condition impérative :** ne commencer cette reprise qu’après réception d’une désignation explicite et d’une autorisation documentaire correspondante. Ce prompt n’est pas une autorisation en soi.

## 1. Sources de contexte et ordre à respecter

Avant toute action, relire dans cet ordre et vérifier la version courante :

1. `WORKFLOW_DE_TRAVAIL.md`.
2. `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.
3. `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/SPRINT-MASTER.md`.
4. Ce rapport : `PREFLIGHT-REPORT-2026-11-03.md`; puis le prompt canonique : `PROMPT.md`.
5. Besoin et état : `Docs/Product-Management/PRODUCT_BACKLOG.md` (US-001/AC-US001-01), `Docs/Product-Management/STORY_STATUS_REGISTER.csv`, `Docs/Product-Management/ACCEPTANCE_REGISTER.md`, `Docs/Product-Management/PRODUCT_BASELINE.md`.
6. Traçabilité : `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`; Phase 2 `PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`; Phase 5 `PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`, `SUBPHASE-REGISTER.csv`, `SUBPHASE-FICHES.md`, `SPRINT-CATALOG.csv`, `SPRINT-FICHES.md`.
7. Guide et vérification : `Docs/Product-Management/Verification-Guides/US-001.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`, `VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`, et `DEPENDENCY-AND-READINESS-MATRIX.csv` (ligne R01).
8. Sources de contexte R01-A : `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv`, `IMPLEMENTATION-FICHES.md`; Phase 4 `HISTORICAL-TO-IMP-CROSSWALK.csv` et `PARTIAL-WORK-RECOVERY.md`; enfin `DECISIONS-AND-RISKS.md`. Consulter `Blueprint/` seulement en dernier, comme archive historique et si une question précise l’exige.

N’approfondir que les parties directement pertinentes à R01-A. Marquer `N/A` avec raison les sources/sujets hors sous-phase. La source canonique courante prévaut sur une copie ou un historique. Si une référence obligatoire manque ou contredit une source d’autorité, inscrire le problème et bloquer seulement l’action qui en dépend; ne pas réparer silencieusement le plan.

## 2. Mandat et limites

L’objectif est de produire une fiche de cadrage traçable ou d’enregistrer un blocage explicite. Pour une cible expressément désignée, recueillir seulement :

- identifiant et description minimale du candidat;
- version, commit ou autre référence datée, si elle existe;
- environnements inclus et exclus;
- owner technique, owner métier et approbateur/autorité de revue, avec source/date de chaque attribution;
- finalité de l’étude et actifs/périmètres hors mandat;
- limitations d’investigation et conditions d’arrêt;
- questions non résolues et responsable attendu pour les résoudre.

Ne pas inventer un nom, rôle accepté, route, environnement, version, approbation ou décision. Une mention de rôle dans une source ne prouve pas qu’une personne l’assume. Si une information manque, écrire `INCONNU` et, lorsque cela bloque une étape, `BLOCKED`, avec l’owner/décision attendu s’il est réellement connu.

### Choix de cible obligatoire

- Si l’autorité nomme une **cible réelle**, ne faire que la préparation documentaire délimitée. Aucune connexion, requête, scan, navigation sur cible, collecte de données, contact du propriétaire, changement de configuration ou test réel sans autorisation dédiée explicite.
- Si l’autorité nomme un **scénario synthétique**, consigner son identifiant, son caractère fictif, ses limites et son owner/approbateur. N’utiliser que des données synthétiques autorisées; ne pas l’assimiler à une cible cliente, ni extrapoler ses résultats au produit ou à une cible réelle.
- Si aucun candidat/scénario n’est explicitement nommé, ou si owner/autorité manque, **s’arrêter avant toute fiche qui pourrait sembler approuvée**. Consigner le blocage et demander seulement la décision/entrée manquante. Ne jamais remplacer par `app/`, `/api/notes`, le labo MFA, le dépôt ou une cible supposée sans désignation expresse.

## 3. Garde Git et état d’entrée

Au début de la reprise, relever branche, HEAD, `git status --short --branch`, versions utiles et état des livrables. La dernière observation antérieure à ce prompt était la branche `arena/b6e9d1a0-em-auth`, HEAD `219b91a1144187fe805148507ae6321127bc6e03`, avec de nombreux changements préexistants modifiés et non suivis. Il s’agit d’un état historique de préflight, à revalider, pas d’une baseline actuelle garantie.

Préserver tout changement préexistant. Ne jamais nettoyer/réinitialiser l’arbre, changer de branche ou inclure des fichiers sans rapport. Ajouter uniquement les nouveaux livrables explicitement autorisés. Appliquer la séquence commit → push → vérification de `WORKFLOW_DE_TRAVAIL.md` pour le travail documentaire; si un commit/push est bloqué, indiquer précisément l’état local et distant sans prétendre à la synchronisation.

## 4. Travail et critères pour R01-A

Après validation des entrées et du mandat documentaire :

1. Comparer AC-US001-01 à son texte exact courant dans le backlog et vérifier son lien à IMP-01/R01-A dans les traces. Ne pas modifier l’AC ni attribuer à R01-A l’AC-US001-02, attribué à R01-B, ou les AC US-023, attribués à R01-C.
2. Examiner la portée du dossier candidat uniquement dans les sources autorisées et disponibles. Séparer fait observé, déclaration d’un owner, hypothèse, historique, décision en attente et inconnue.
3. Créer ou compléter une fiche distincte de cadrage R01-A dans l’emplacement documentaire approprié, sans écraser un document préexistant. Chaque fait doit porter sa source et sa date. Décrire clairement les exclusions et les limites; aucune phrase ne doit suggérer une couverture globale non démontrée.
4. Pour l’AC-US001-01, ne pas déclarer « inventaire approuvé », `PASS`, `CONFORME` ou `ACCEPTÉ` sur la seule désignation de cible/owner. R01-A prépare le candidat, l’autorité et les frontières; la complétude et l’approbation de tous les points d’entrée/API/owners doivent être démontrées avec la preuve requise, à l’étape appropriée et par l’autorité compétente.
5. Si cible/version/owner/approbateur ne sont pas établis, produire seulement un résultat de cadrage `BLOCKED`/`INCONNU`, préciser qui doit décider seulement si cette personne est sourcée, puis s’arrêter. Ne pas passer à R01-B.

## 5. Vérification, preuves et contrôles

- Pour une préparation documentaire uniquement, utiliser revue croisée, sources datées, liens, périmètre et séparation fait/déclaration/hypothèse/inconnu. Aucun faux test runtime ne doit être écrit ou exécuté.
- Inspecter les manifests, scripts et modules seulement après les sources et si cela répond à une question de la cible désignée. Le laboratoire existant n’est pas la cible par défaut.
- Les commandes historiques de référence doivent être vérifiées au checkout courant avant usage. `git diff --check` ne peut servir qu’au contrôle du diff concerné; `python scripts/phase5/check_phase5_plan.py` est un contrôle structurel Phase 5, pas un test produit. Le test `node --test app/tests/04-authz-dependency.test.mjs` ne prouve pas la cible candidate. Ne lancer aucune commande de test produit, service, navigateur ou intégration sans mandat correspondant; pour cette sous-phase documentaire, ne pas les lancer par routine.
- Conserver les preuves sans données réelles superflues ni secret : chemin/ID, commit/version, date UTC, source, méthode, état observé et limites. Ne jamais enregistrer cookie, jeton, mot de passe, OTP, secret ou renseignement personnel sensible.
- Distinguer `BLOCKED` (prérequis/mandat manquant), `INCONNU` (fait non observé), `ÉCHEC` (vérification faite et échouée), `PASS` (vérification documentée réussie, sans acceptation automatique). L’absence de candidat n’est pas un échec produit.

## 6. Livrables et compte rendu

Fournir :

- fiche de cadrage R01-A versionnée, ou blocage explicite si ses préconditions ne sont pas réunies;
- tableau des faits, sources/dates, déclarations, hypothèses, inconnues, décisions requises et exclusions;
- trace des AC concernés — AC-US001-01 seulement pour cette sous-phase — sans modifier les registres canoniques d’acceptation sans mandat;
- branche/HEAD/statut d’entrée, chemins et diff des seuls fichiers concernés, commandes réellement exécutées et codes de sortie, preuves expurgées, écarts, risques et limites;
- statut de réalisation et statut d’acceptation séparés. Ne faire aucune promotion d’état à partir de la création de la fiche.

S’arrêter à la sortie R01-A. Aucun lancement de R01-B, R01-C, d’un autre sprint, test produit, accès cible, modification de comportement, déploiement ou décision d’acceptation n’est inclus.

## 7. Décision manquante au moment de ce préflight

Le rapport `PREFLIGHT-REPORT-2026-11-03.md` constate qu’aucun candidat/scénario nommé ni owner/approbateur individuel n’a été établi par les sources disponibles. Avant utilisation de ce prompt, obtenir explicitement : (a) cible réelle ou scénario synthétique avec identifiant/périmètre; (b) owner technique/métier et approbateur de revue, ou désignation du responsable habilité à les confirmer; (c) mandat documentaire et limites de consultation. Cette demande ne sollicite ni accès réel ni acceptation de l’AC.

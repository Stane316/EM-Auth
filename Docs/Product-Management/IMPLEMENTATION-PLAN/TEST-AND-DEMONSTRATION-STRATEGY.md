# Phase 6 — stratégie de tests, qualité et démonstration

**Statut du livrable :** stratégie et plan de vérification préparés; ce document ne démarre aucune story ni aucun sprint.
**Périmètre traçable :** 66 critères `AC-USxxx-yy`, 29 guides opératoires `US-001` à `US-029`.
**Portée des résultats consignés :** contrôles locaux rejoués le 2026-11-03 dans cette session; aucun test d’acceptation produit, test Keycloak réel, exercice humain, parcours navigateur, ni décision d’acceptation n’a été effectué.

## 1. Sources de vérité et règles de décision

- Formulations canoniques et lien AC↔story : `Docs/Product-Management/PRODUCT_BACKLOG.md` et `ACCEPTANCE_REGISTER.md`.
- Relation AC↔tests proposés, implémentations et état historique : `IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`.
- Préparation de démonstration et revue visuelle envisagées : `PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`.
- Planification des stories et sous-phases : Phase 5; elle n’est pas exécutée par le présent plan.
- État d’exécution et acceptation restent dans `STORY_STATUS_REGISTER.csv` et `ACCEPTANCE_REGISTER.md`; les livrables Phase 6 ne les modifient pas.

Un verdict ne monte jamais d’un niveau par extrapolation : un double teste seulement le comportement sous ce double; HTTP local avec OIDC simulé n’est pas une intégration IdP; un parcours UI observé ne démontre pas la conformité générale; un modèle logique ne démontre aucun effet sur un IdP, un jeton réel, une session existante, une API ou une cible non observée. `PASS` ne signifie pas « accepté » sans décision d’acceptation enregistrée.

## 2. PDD : déroulement obligatoire pour chaque incrément

1. **Analyser** les AC exacts du backlog, leur exigence, rôle, surface, résultat observable, cible, décision de politique requise et dépendances. Résoudre les ambiguïtés auprès de l’autorité prévue; ne pas inventer seuil, rôle ou cible.
2. **Qualifier l’environnement** avant d’interpréter un résultat : commit/version, Node et dépendances, configuration, données fictives, service réellement disponible, horloge et mandat. Échec de précondition → `BLOCKED`, pas échec fonctionnel.
3. **Concevoir les cas** positifs, négatifs et limites à partir du comportement demandé. Relier chaque cas à un `AC_ID`; identifier preuve attendue, testeur, observables, sécurité et voie de restauration.
4. **Test-first quand un comportement logiciel doit être créé/modifié** : écrire assertions ciblées avant l’implémentation; exécuter une fois l’environnement valide. Un rouge est pertinent seulement si l’assertion de comportement échoue et que l’environnement est valide. Ne pas fabriquer du rouge pour un comportement sûr déjà présent; conserver le PASS initial et ajouter les cas qui manquent.
5. **Exception explicite** : aucune implémentation n’est autorisée par cette préparation. Pour une vérification documentaire/table-top ou une inspection UX, une assertion de code n’est pas le bon test; utiliser le scénario, la checklist et le résultat observable. Si un AC est candidat à une implémentation future et n’a pas de test automatisé démontrant exactement son comportement, le test est à écrire avant ce changement. Les tests historiques déjà existants seront rejoués tels quels; les modifier pour les faire passer exige un défaut démontré et une assertion au moins aussi forte.
6. **Exécuter par niveaux**, d’abord unité/doubles, puis service HTTP, intégration réelle, navigateur, rôle humain ou cible autorisée selon AC. Les couches sont distinguées et résultats séparés; pas de « suite verte » qui masque les `skip`.
7. **Corriger et retester** uniquement le périmètre autorisé; comparer le même cas, config et cible avant/après; conserver les échecs, écarts attendus, `INCONNU` et preuves expurgées.
8. **Conclure AC par AC** : résultat, niveau, limites et preuve. Aucune acceptation sans décideur/trace indépendante dans le registre.

## 3. Niveaux et types de vérification

| Niveau/type | Vérifie | Ne permet pas de conclure |
|---|---|---|
| Statique / documentation | cohérence de fichiers, liens, couverture du backlog, règles de configuration | exécution, comportement produit ou acceptation |
| Unitaire / modèle avec doubles | logique pure et réponse à des dépendances contrôlées | service réel, navigateur ou humain |
| HTTP local | statuts, cookies, en-têtes, routes, CSRF et erreurs sur serveur local réellement lancé | échange OIDC réel lorsque ses adaptateurs sont doublés |
| Intégration locale réelle | interaction des versions/services effectivement démarrés (Keycloak, BFF, base/API) | toute cible non incluse, conditions de production ou SLA |
| Navigateur/UX/visuel | rendu, navigation, focus, erreurs, persistance visible et appareil/version exercés | accessibilité universelle, compatibilité globale ou comportement non observé |
| E2E | chaîne d’un scénario de bout en bout et de ses dépendances réellement actives | cibles absentes, parcours non joués ou effet non observé |
| Session/persistance | fermeture/ouverture, expiration, retour arrière, session existante, restauration selon cas | révocation globale si non mesurée dans chaque RP/API |
| Sécurité | abus d’entrées, contrôle d’accès, rejeu, secrets, frontière et refus | audit indépendant/pentest ou garantie absolue |
| Humain/opérations | personnes, séparation de tâches, escalade et runbook effectivement joués | opération réelle future, compétence universelle ou astreinte non déclarée |
| CI/chaîne logicielle | workflow/commit réellement exécutés et artefacts observés | CI continue : le workflow actuel est manuel seulement |

## 4. Baseline réellement rejouée pour cette préparation

Les dépendances applicatives ont été installées depuis le lockfile avec `npm ci --no-audit --no-fund` dans `app/`. Versions observées : Node `v22.22.3`, npm `10.9.8`; l’application requiert Node `>=22`, la CI configure `24.22.2`. Docker est absent dans cet environnement. Résultats datés de la session, sans artefact de preuve brut conservé :

| Commande exacte (répertoire) | Résultat exécuté | Limite interprétative |
|---|---|---|
| `bench: npm test` | 17 tests, 16 pass, 0 fail, 1 skip (`T-10`, Docker absent) | Contrôle de configuration/fixtures/logique; banc Keycloak/PostgreSQL non démarré. |
| `app: npm test` | 26, 24 pass, 0 fail, 2 skip | Tests S04; doubles et HTTP local; 2 vérifications réelles bloquées (Docker). |
| `app: npm run test:s05` | 51, 45 pass, 0 fail, 6 skip | Contrat/modèles et doubles; intégration IdP, authentificateur physique et séparation humaine non démontrés. |
| `app: npm run test:s06` | 71, 61 pass, 0 fail, 10 skip | Modèles logiques en mémoire; tests d’IdP/API/session réels bloqués ou inconnus. |

Les quatre commandes ci-dessus **ont été exécutées dans cette préparation** (pas seulement référencées). Les transcriptions stdout/stderr et leurs SHA-256 sont conservés dans [`Phase6-Verification-Evidence/README.md`](../Phase6-Verification-Evidence/README.md); les nombres indiquent des compteurs de test et non 4 verdicts d’acceptation. `npm run test:stable` et `npm run test:all` figurent dans `app/package.json`, mais n’ont pas été lancés séparément pendant cette session. Le job CI reste déclenchable par `workflow_dispatch`; aucun run distant n’a été demandé ou observé. Aucune commande ne valide les 66 AC à elle seule.

### Commandes exactes reproductibles (PowerShell, depuis la racine du dépôt)

```powershell
# Installer les versions verrouillées; aucune installation globale
Push-Location app
npm ci --no-audit --no-fund
npm test
npm run test:s05
npm run test:s06
npm run test:stable
npm run test:all
Pop-Location

# Banc : tests node:test sans dépendance npm du banc
Push-Location bench
npm test
Pop-Location

# Test explicite d’intégration Keycloak après préparation autorisée du banc
Push-Location app
node --test tests/06-real-integration.test.mjs
Pop-Location

# Démarrage applicatif local (dans un terminal dédié, après le setup Keycloak)
Push-Location app
npm start
# Arrêter avec Ctrl+C; un second terminal peut exécuter les étapes navigateur prévues
Pop-Location
```

Ne pas lancer la suite `06-real-integration` en la présentant comme réelle si Docker/Keycloak/realm/client ne sont pas prêts : le test signale alors `skip/BLOCKED`. Le setup `npm run setup:keycloak` crée la configuration de laboratoire et secrets locaux; il ne doit être lancé que dans le cadre de la préparation du banc, secrets hors Git. Pour le banc, commandes existantes et non destructives : `Push-Location bench; docker compose up -d; docker compose ps; docker compose down; Pop-Location`; `down` ne reçoit pas `-v`. Aucun service n’a été démarré par cette préparation.

## 5. Stratégie visuelle, UX, navigateur et bout en bout

Les surfaces observées dans `app/server.mjs` et `app/lab/s05-lab.mjs` sont celles d’un laboratoire synthétique : `/` (connexion BFF), `/api/notes`, `/lab`, `/lab/enrolement`, `/lab/action-sensible`, `/lab/support/ouvrir`, `/lab/support/approuver`, `/lab/journal`. Le sélecteur de rôle MFA du laboratoire est explicitement simulé; les routes `/lab` ne remplacent pas une authentification réelle. Avant d’utiliser un écran comme preuve, confirmer qu’il correspond à l’AC et noter la cible/version.

À chaque AC pour lequel une surface visuelle existe : ouvrir la page dans le navigateur effectivement déclaré, suivre le parcours nominal puis erreurs/refus, direct URL/back/refresh si pertinent; observer le rendu, libellés français, focus clavier, ordre de tabulation, zoom, états chargement/erreur/succès, réponse HTTP et absence d’exposition de jetons. Les captures doivent exclure secrets/PII et inclure navigateur/version/date/AC. Si aucune UI cible n’existe (gouvernance, capacité future, runbook), marquer visuel `non applicable à cette surface / revue documentaire requise`, pas « testé visuellement ».

Pour un E2E réel : données fictives dédiées, versions figées et composants nommés; exercer la chaîne de l’IdP jusqu’à la ressource autorisée, puis au moins le refus demandé, fermeture/session et rejeu selon AC. Contrôler côté navigateur et serveur sans copier de cookies/jetons dans la preuve. Une exécution avec doubles reste de niveau double. L’accès direct à une cible/API, l’état pré/post, les sessions déjà émises et les rôles distincts sont vérifiés séparément lorsque l’AC le requiert.

Aucune automatisation navigateur n’est déclarée présente dans le dépôt. Le guide demande une observation manuelle jusqu’à ce qu’un navigateur/outil automatisable soit effectivement identifié et configuré; ne pas inventer de commande Playwright/Selenium.

## 6. Verdicts et fiche de preuve

Employer ces états distincts : `PLANIFIÉ` (prévu, non lancé), `EXÉCUTÉ` (résultat rapporté avec preuve), `BLOCKED` (précondition nécessaire indisponible), `INCONNU` (observable ou décision manquante), `NON EXÉCUTÉ` (aucune tentative), `PASS`, `ÉCHEC`, et `ÉCART ATTENDU` (comportement connu à signaler, ne pas le traduire en succès). `SKIP` technique du runner doit être interprété comme son motif explicite, pas automatiquement comme `PASS`.

Pour chaque exécution, utiliser `AC_VERIFICATION_RECORD_TEMPLATE.md` et enregistrer au minimum : AC exact, scénario/ID, statut/verdict/niveau, date UTC, commit/version, machine/environnement et versions, préconditions/mandat, données fictives, rôles, commande ou étapes navigateur exactes, résultat attendu et obtenu, captures/logs expurgés, fichiers de preuve, écarts, limites et décisionnaire d’acceptation. Conserver les traces brutes non sensibles; ne jamais inclure mot de passe, code, OTP, cookie, jeton, secret client, clé privée ou donnée personnelle.

## 7. Guide opérationnel par US et matrice AC

- `VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` est la matrice exécutable de préparation : 66 AC uniques, type/niveau, scénario opératoire, commande exacte si un test existant la couvre comme référence, résultat attendu, preuve et statut. La commande d’une suite complète ne signifie pas que chaque AC est couvert par une assertion; la colonne de limitation le précise.
- `../Verification-Guides/README.md` indexe les 29 guides enrichis. Chaque `US-xxx.md` comporte contexte/prérequis, consignes pour exécuter les AC, commande/procédure, résultat requis, dossier de preuve, dimension interface quand pertinente et conclusion. Ces guides sont des plans, pas des résultats exécutés.
- Les liens des critères sont conservés vers les sources canoniques. Toute modification d’AC exige une mise à jour explicite des sources et une vérification de cohérence.

## 8. Contrôle de cohérence du dossier Phase 6

Depuis la racine du dépôt, lancer :

```powershell
python scripts/phase6/check_phase6_verification.py
node scripts/phase6/Check-StoryTracking.mjs
git diff --check
```

Le premier contrôle vérifie le nombre/unicité des AC, correspondance exacte avec le backlog, couverture guides/matrice, colonnes de préparation et absence de faux statut d’exécution. Le deuxième contrôle la structure du registre de suivi, pas le produit. `git diff --check` contrôle les espaces/diff. Aucun de ces contrôles ne prouve la qualité des tests ni n’accepte un AC.

## 9. Hors périmètre / portes indépendantes

Pas de nouvelle story, de correction produit, de configuration d’intégration, de désactivation de compte, de destruction de données, de panne injectée réelle, d’appel vers cible réelle, d’achat matériel, de seuil SLA inventé ni de fusion vers `develop`. Toute intégration réelle, essai d’accessibilité utilisateur, opération à risque ou acceptation métier exige le mandat, les ressources, personnes, cible et autorité définis par le workflow et les US. Les écarts de couverture et préparations non faisables sont conservés comme tels.
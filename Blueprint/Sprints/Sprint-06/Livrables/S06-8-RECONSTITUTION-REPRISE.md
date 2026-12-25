# Phase 8 — Reconstitution et reprise structurée du Sprint 06

**Version :** 1.0 · **Date :** 2026-11-03 UTC · **Statut :** revue terminée, reprise technique 06.4 partiellement exécutée; intégration réelle toujours non exécutée
**Branche :** `arena/b6e9d1a0-em-auth`
**Sources de référence :** `Blueprint/Sprints/Sprint-06/README.md`, fiches SS-06-1 à SS-06-5, livrables S06-1/S06-2/S06-3, tests `app/tests-s06/`, contrat et catalogue `app/fixtures/s06-*.json`, exigences/traçabilité P13 et code S04.

## Décision immédiate — ne pas recommencer le Sprint 06 depuis zéro

**Recommandation : reprendre au point de passage vers SS-06.4, sans déclarer les sous-sprints antérieurs clos au-delà de leurs preuves.**

- SS-06.1 a produit un dossier de mandat, de prérequis et de cibles; sa portée locale et ses décisions ultérieures sont documentées. Il faut **revalider le précontrôle actuel**, pas réécrire l'inventaire ni recommencer la recherche de zéro.
- SS-06.2 a livré les décisions Q1–Q5 (toutes A) et un contrat candidat. Il faut **préserver ces arbitrages** et corriger les contradictions documentaires ciblées, pas réouvrir les questions sans motif nouveau.
- SS-06.3 a produit le catalogue et les tests-first; le rouge de 67 tests a été rejoué dans cette session et confirmé par la sortie PowerShell fournie par l'utilisateur. Une nouvelle capture datée est archivée pour ne pas dépendre uniquement de l'ancien artefact à date future.
- SS-06.4 est le **point courant** : les modèles logiques locaux ont été ajoutés et leurs tests passent. Le travail reste partiel : aucune route du BFF ni aucun service Keycloak/API réel n'est intégré ou testé.
- SS-06.5 est un relais provisoire existant; il ne peut devenir un bilan de clôture qu'après des résultats réels de 06.4 ou après déclaration explicite des éléments impossibles à exécuter.

La remontée à 06.1 est une **porte de vérification**, non un redémarrage complet : revalider mandat, version du code, Docker/services, compte dédié et état du volume avant toute opération réelle. Le fait que les tests locaux passent ne prouve pas que ces préconditions existent sur le poste utilisateur.

## 10.1 — Reconstitution du Sprint 06

### Objectif initial et exigences

Le Sprint 06 vise à examiner, dans un laboratoire synthétique, le cycle de vie des accès : création/suspension réversible d'un compte fictif dédié, retrait de rôle, sessions BFF/IdP, access token et refresh token, rejeu contrôlé, partage de poste et mesure du refus **par cible**. Il ne promet ni révocation instantanée, ni propagation globale, ni aptitude de production.

Exigences les plus directement rattachées dans `REQUIREMENTS.md` et `REQUIREMENTS_TRACEABILITY.md` :

- REQ-13-11 : suspendre les nouvelles authentifications du compte ciblé;
- REQ-13-12 : retirer/invalider les accès sur les cibles incluses et classer les cibles non observées INCONNU;
- REQ-13-13 : réévaluer les droits retirés lorsque l'autorisation est obsolète;
- REQ-13-18/19 : session locale, rejouabilité du cookie et déconnexion de portée exacte;
- REQ-13-20/21 : fraîcheur de preuve et refus lorsque l'état nécessaire est invérifiable;
- REQ-13-31/36 : poste partagé et validation des jetons/destination.

Les fiches distinguent les objectifs du plan des preuves : un scénario S06 n'acquitte pas à lui seul une exigence P13 complète.

### Décisions Q1–Q5 retenues

Le livrable S06-2 et le relais S06-5 enregistrent la réponse utilisateur « A » pour chaque question :

| Décision | Portée retenue | Limite conservée |
|---|---|---|
| Q1 — cibles | C1 session BFF et C3 IdP mesurées; C4 `/api/notes` observée comme conséquence de C1. | C4 n'est pas indépendante; aucun second RP n'est ajouté. |
| Q2 — compte | Compte fictif dédié `revoke-target.lab`, suspension `enabled=false` réversible. | Comptes S05 et admin intouchables; aucune suppression. |
| Q3 — révocation | Révoquer le refresh côté IdP et supprimer la session BFF; observer l'access token existant. | Pas de back-channel ni d'introspection; cela ne prouve pas la fin d'une session IdP. |
| Q4 — seuil | Aucun seuil a priori. | Acceptation métier reste INCONNUE même si les tests techniques passent. |
| Q5 — mesure | Horodatages et refus observés par cible. | Cible non observée = INCONNU; panne = BLOCKED; pas d'extrapolation globale. |

### Dépendances reconstituées

1. **SS-06.1** : mandat et périmètre vérifiables, environnement/cibles inventoriés, règles d'arrêt, acquis S04/S05 réévalués sans présomption.
2. **SS-06.2** : décisions et modèle de cible/états/mesure cohérents avec 06.1; aucun seuil inventé.
3. **SS-06.3** : tests-first exécutables sur les contrats retenus; rouge initial fonctionnel, non crash de harness; refus S04 déjà présents conservés.
4. **SS-06.4** : mêmes assertions rejouées après implémentation; opérations réelles de laboratoire seulement avec préconditions et mandat; preuves expurgées.
5. **SS-06.5** : bilan construit à partir des résultats 06.1–06.4 réellement disponibles, pas des seuls documents de planification.

Le plan historique reste l'ordre cohérent. Aucun déplacement de sous-sprint n'est recommandé. Les validations documentaires de 06.1/06.2 peuvent être reprises sans répéter tout leur travail; les étapes réelles restent séquentiellement bloquées par l'environnement et les preuves.

### Précontrôle Windows transmis après la première revue

Sorties successives fournies par l'utilisateur depuis `C:\Users\HP\Downloads\Mes Projets\EM Consulting\EM Auth` :

- Première photographie Git : branche `develop`, HEAD `0750744`, `ahead 12`; `Test-Path` indiquait alors que `app/lib/lifecycle/order.mjs` et `measure.mjs` étaient absents.
- Photographie Git Windows la plus récente fournie : branche `develop`, HEAD `c38be45`, `develop...origin/develop [ahead 18]`, sans modifications signalées par `git status --short --branch`. Elle remplace les photographies antérieures (`0750744`/ahead 12 puis `9e52f13`/ahead 16). Préserver les 18 commits locaux; aucun changement de branche, reset ou push n'est conseillé. Ne pas confondre ce checkout avec la branche de tâche Arena.
- À HEAD `c38be45`, `Test-Path` confirme **True** pour `app/lib/lifecycle/order.mjs` et `measure.mjs`. Cette présence ne démontre pas que tout le checkout correspond à la pointe Arena ni que ses tests sont passés.
- Docker Desktop 4.92.0 / Engine 29.8.0 est joignable avec contexte `desktop-linux`, endpoint `npipe:////./pipe/dockerDesktopLinuxEngine`.
- `emauth-bench-postgres` est indiqué `healthy`, `emauth-bench-keycloak` `Up`; les mappings affichés sont `127.0.0.1:5433->5432` et `127.0.0.1:8080->8080`.
- Le volume `emauth_bench_pgdata` est présent. Les références PostgreSQL 18.6 et Keycloak 26.8.1 par digest sont en cache local selon `docker image inspect`; aucun pull n'apparaît dans ces sorties.
- Un GET de découverte OIDC vers l'issuer lu dans la configuration locale renvoie **HTTP 200** et `metadata.issuer` est égal à l'issuer configuré. Cela prouve que la métadonnée de découverte est servie, pas un login, un appel admin ou le statut d'un compte.
- `bench/.env` et `app/lab-secrets.json` sont présents et ignorés par Git; leur contenu n'a pas été communiqué et doit rester privé.
- L'utilisateur a réussi à ouvrir la console avec le compte bootstrap `admin`. Le bandeau Keycloak indique une session d'administrateur temporaire et recommande de créer un admin permanent puis de supprimer le temporaire; aucune de ces mutations n'a été faite. L'utilisateur confirme le realm `emauth-lab`; la liste visible indique les deux seuls résultats `alice` et `bob` (1–2), sans `revoke-target.lab`. Le compte cible est donc **ABSENT** dans ce realm à cette inspection; son état Enabled et ses rôles sont sans objet/non applicables. Les comptes visibles n'ont pas été modifiés. L'utilisateur a ensuite explicitement confirmé la transition de l'inspection à la **préparation du seul compte dédié `revoke-target.lab`** sous mandat, puis a rapporté que le compte a été créé, `Enabled = oui`, avec les rôles `reader` et `writer` et sans écart. Ce résultat est **rapporté par l'utilisateur**, pas observé indépendamment par l'agent. Aucune autre mutation de compte n'est rapportée.
- Le poste a créé un worktree détaché propre sur `origin/arena/b6e9d1a0-em-auth`, SHA `3226f2d`; `order.mjs` et `measure.mjs` y sont présents. Cela donne une copie de test alignée sur la pointe Arena sans changer `develop` ni ses 18 commits locaux.
- Dans ce worktree, Node `v24.14.0`, npm `11.21.2`; `npm ci --offline` rapporte 94 paquets ajoutés, 95 paquets audités et 0 vulnérabilité. `npm ls --depth=0` résout les quatre dépendances directes. La suite `npm run test:s06` sort avec code 0 : **71 tests, 61 réussis, 0 échec, 10 ignorés**. Les skips d'intégration réelle restent explicitement BLOCKED/INCONNU/non autorisés selon les cas; ces résultats sont des tests locaux/modélisés, pas une preuve IdP/BFF/API réelle. `git diff --check` passe, le worktree est propre, et `.env` / `lab-secrets.json` sont confirmés ignorés par Git.
- Le `lab-config.json` du worktree expose seulement la configuration candidate : issuer `http://localhost:8080/realms/emauth-lab`, client `emauth-bff-lab`, redirect `http://localhost:3000/auth/callback`, PKCE `S256`, port BFF `3000`. Cela ne confirme pas la configuration du client Keycloak réel. `Test-Path app/lab-secrets.json` donne **False dans le worktree**; aucun secret client ni mot de passe cible n'y est disponible pour un flux réel. Ne pas copier/afficher l'ancien fichier secret d'un autre checkout; préparer un fichier local ignoré dédié seulement après inspection de la configuration réelle.
- Le contexte Docker est `desktop-linux`; Keycloak est `Up`, PostgreSQL `healthy`, avec `127.0.0.1:8080` et `127.0.0.1:5433`. Aucun flux d'authentification BFF/API n'est fourni. Le dernier relevé de ports via `Get-NetTCPConnection` ne retournait aucune ligne pour 3000/3001; ces ports n'ont pas été retestés dans la sortie récente, donc aucun listener BFF/API n'est encore rapporté.
- La première sortie affichait `2026-11-28T12:37:45Z`, après la date de référence de session `2026-11-03`; cette incohérence chronologique demeure. Les sorties récentes ne fournissent pas de nouvel horodatage UTC.

**Verdict précontrôle actualisé :** Docker local, PostgreSQL `healthy`, images en cache et découverte OIDC locale **PASS rapportés**. L'accès console Keycloak fonctionne avec un admin temporaire. Après l'observation initiale d'absence, l'utilisateur rapporte que `revoke-target.lab` a été préparé dans `emauth-lab`, activé et doté des rôles `reader` et `writer`; c'est un résultat utilisateur, non vérifié directement par l'agent. Le bandeau de sécurité de l'admin temporaire n'a pas été suivi d'une création/suppression d'admin. `order.mjs` et `measure.mjs` sont présents dans `develop` à `c38be45` (18 commits locaux d'avance), et un worktree détaché propre à `3226f2d` fournit maintenant le code Arena sans toucher à ces commits. Node/npm et dépendances passent les vérifications offline; `test:s06` donne 71/61/0/10 au niveau doubles. Aucun listener 3000/3001 n'est rapporté (pas retesté dans la dernière sortie), et aucun test d'intégration réelle BFF/API n'a été ajouté ou exécuté. La porte de l'intégration réelle S06.4 reste **BLOCKED** jusqu'à vérification en lecture seule du client OIDC réel, préparation des secrets dans un fichier ignoré propre au worktree, et préparation du parcours BFF/API sur loopback. Aucun test d'intégration n'a été lancé depuis l'agent.

## 10.2 — Revue individuelle des sous-sprints

| SS | Objectif et critères de clôture tirés de la fiche | Travaux et qualité observés | Écarts, risques et corrections requises | État actuel |
|---|---|---|---|---|
| **06.1 — Mandat/prérequis** | Démontrer la portée des autorisations, rechercher les résultats S04/S05, inventorier les cibles et établir préconditions/règles d'arrêt. Toute cible non sourcée est INCONNUE; pas d'action si mandat insuffisant. | `S06-1-FICHE-MANDAT-PREREQUIS.md` détaille les cibles C1–C7 et les limites. Le guide 06.4/relais archive une extension G2 limitée à localhost, comptes fictifs, suspension réversible, rôle, sessions, tokens et API; aucune panne réelle. Le relevé utilisateur confirme Docker Desktop local et images en cache. | Le rapport S06-POINT-AVANCEMENT historique dit encore 06.3 « non engagé/0 test »; le précheck 06.4 est une photographie ancienne. L'inspection Keycloak en lecture seule a d'abord confirmé l'absence de `revoke-target.lab`; les seuls utilisateurs listés étaient `alice` et `bob`. L'utilisateur rapporte ensuite la préparation du compte cible (Enabled, rôles `reader` et `writer`), sans modification d'autres comptes. L'administrateur connecté est temporaire; le bandeau de console n'a pas été suivi d'une modification. Le checkout utilisateur `develop` demeure à HEAD `c38be45` avec 18 commits locaux d'avance. Un worktree détaché propre à `3226f2d` est aligné sur la branche Arena pour les vérifications; `develop` n'a pas été modifié. | **Livrable documentaire présent; porte opérationnelle partiellement validée.** Ne pas recommencer l'inventaire ni changer de branche sans préserver les commits locaux (18 d'avance au dernier relevé). |
| **06.2 — Contrat/mesure** | Définir transitions, cibles, comportements, t0–t4, stabilité, cadence, seuils et inconnues avant exécution. | `S06-2-DECISIONS-CONTRAT-MESURE.md`, `app/fixtures/s06-contract.json`, `s06-scenarios.json`; tests CTR-01–11 vérifient les décisions et le mapping des scénarios. | Libellés de décisions dans la fixture sont déclarés « proposés » même si Q1–Q5 sont consignées comme décidées; noms de repères diffèrent entre cahier, README et tests; vérifier la sémantique finale. Aucun seuil ne doit être ajouté. Liens P07/P13 historiquement cassés, certains écarts signalés. | **Contrat documentaire suffisamment établi pour les modèles logiques; revue ciblée de vocabulaire/traçabilité avant service réel.** |
| **06.3 — Tests-first** | Écrire les assertions avant code, observer un rouge nominal attendu sans crash, classer doubles/réel/INCONNU/BLOCKED, conserver mêmes assertions. | Catalogue 67 tests, helper, fixtures; contrôle négatif et skip par niveau. Exécution avant code de cette reprise : 67 tests, 26 pass, 31 fail, 10 skip; les 31 rouges attribués aux cinq modules absents. La sortie Windows fournie confirme 67/26/31/10. Nouvelle preuve locale horodatée créée. | L'ancien `S06-3-PREUVE-ROUGE-INITIAL.txt` porte `2026-11-09`, après la date faisant autorité `2026-11-03`; préservé mais non utilisé seul. Le helper initial avalait toute erreur d'import comme « module absent »; il est corrigé pour retourner `null` seulement si le fichier cible n'existe pas. Une assertion confondait champ `code` d'état et code OIDC secret; corrigée pour interdire `authorization_code` et vérifier le statut enuméré. | **Tests-first établi et rouge observé; preuve initiale maintenant rapprochée. En attente de revue des contrats et de l'intégration.** |
| **06.4 — Essais / implémentation** | Implémenter le minimum après test-first, rejouer les mêmes tests, puis vérifier suspension/retrait/sessions/tokens sur IdP, BFF et API réellement exécutés; mesurer par cible et expurger les preuves. | Cinq modules purs ont été ajoutés sous `app/lib/lifecycle/` dans la branche de tâche. Ils utilisent le contrat synthétique; `modeledOnly`, `idpRequestPerformed:false`, `resourceObserved:false`, `globalRevocationProven:false` distinguent le modèle de l'action réelle. Quatre tests de garde confirment absence d'effets et non-mutation. Le relevé utilisateur indique Keycloak `Up`, PostgreSQL `healthy`, ports publiés uniquement sur `127.0.0.1`, volume présent et deux images exactes déjà en cache. | Le checkout Windows `develop` reste à `c38be45` avec 18 commits locaux préservés. Un worktree détaché propre sur `3226f2d` fournit désormais le code de tâche et ses deux modules lifecycle. Node/npm et dépendances offline sont disponibles; `npm run test:s06` y a réussi avec 71 tests, 61 pass, 0 fail, 10 skipped — preuve au niveau doubles uniquement. La dernière commande `Get-NetTCPConnection` n'a retourné aucune ligne pour les ports 3000/3001, mais cela ne démontre pas à lui seul l'absence de publication Docker; ces ports n'ont pas été retestés dans la sortie actuelle. Après l'absence initiale, l'utilisateur rapporte que `revoke-target.lab` a été créé, activé et doté des rôles `reader` et `writer`; le constat reste rapporté, non revérifié par l'agent. Le harnais d'intégration réelle S06 n'existe pas encore dans `app/tests-s06/`; aucun refresh réel révoqué, session/cookie manipulé ni endpoint testé. | **Précontrôle Docker/stockage et worktree Arena PASS rapportés; modèles S06 passent au niveau doubles. Intégration réelle non exécutée et harnais S06 réel absent. SS-06.4 reste non clos.** |
| **06.5 — Bilan/relais** | Consolider versions, mandats, tests, vraies observations, seuils, limites et écarts; transmettre sans démarrer S07. | `S06-5-BILAN-RELAIS-PROVISOIRE.md` est explicite : incomplet, 06.4 bloqué, aucun résultat réel. | Le document provisoire contient des observations anciennes (« node_modules absent », modules absents, code 0) désormais contredites par la reprise locale et les tests exécutés. Il doit rester comme preuve historique, puis être supplanté par un nouveau bilan final, pas réécrit comme si les constats passés n'avaient pas existé. | **Provisoire; aucun bilan final possible avant la décision sur les services réels et la portée des preuves.** |

### État des implémentations préexistantes

- S04 contient la session BFF en mémoire, rôles instantanés, logout local, autorisation `canAccess` et cookies; aucune fonction réelle de révocation IdP, d'introspection ou de back-channel n'a été trouvée.
- S06 ne comportait pas de modules `app/lib/lifecycle/` avant cette reprise; ce constat est corroboré par les tests initiaux.
- Le compte `revoke-target.lab`, Keycloak actif, PostgreSQL du banc et un client/API de test en service ne sont pas établis par les artefacts de code seuls.
- Les anciennes preuves S04/S05 et les tests sur doubles sont préservés; ils ne sont pas transformés en preuve S06 réelle.

## 10.3 — Préservation, corrections et raisons

**Conservés sans suppression :** les fiches SS-06-1 à SS-06-5, le README et les prompts, décisions Q1–Q5, tests S06 existants, fixtures, rapport de rouge historique, précheck et relais provisoire. Ils restent des traces de leurs états respectifs.

**Corrigés ou ajoutés dans cette reprise :**

1. Nouveaux modules de logique locale, explicitement sans accès réseau ni mutation de l'IdP, pour couvrir les comportements attendus en tests-first.
2. Helper de test : ne transforme plus les erreurs de syntaxe/dépendance en « module lifecycle absent », afin qu'une vraie panne de code ressorte comme telle.
3. Fixture de session S06 marquée explicitement fictive; tests de limite ajoutés pour non-mutation, compte interdit, absence d'appel réel et expurgation récursive.
4. Assertion S06-T07c corrigée : `code` est un statut de décision (`SESSION_BFF_REVOKED`), non un code d'autorisation OIDC; le champ sensible interdit est nommé `authorization_code`. La vérification de non-divulgation est conservée et précisée, pas retirée.
5. README/manifest de l'app actualisés pour signaler que les tests S06 peuvent maintenant passer sur modèles, sans confondre cela avec la clôture 06.4.
6. Preuve de rouge reprise créée avec la date de session courante; l'artefact daté du futur n'est pas modifié.

**Aucun travail n'a été supprimé ou réécrit.** Les cinq modules sont des modèles synthétiques, non une implémentation opérationnelle du cycle de vie. L'ajout est limité à l'écart fonctionnel test-first et ne branche ni endpoint ni fournisseur réel.

## 10.4 — Ordre de reprise recommandé

1. **Porte SS-06.1 — vérifier l'état courant** : confirmer que l'autorisation limitée documentée couvre encore le poste, le logiciel, les opérations; relever les versions et le statut Docker/ports/services/compte sans secret. Si un élément ne concorde pas, rester documentaire/BLOCKED et demander une décision seulement si la portée change.
2. **SS-06.2 — geler une version du contrat** : conserver Q1–Q5; traiter les écarts de vocabulaire, sources P07/P13 et calendrier; aucune nouvelle cible ni seuil sans arbitrage utilisateur.
3. **SS-06.3 — conserver le test-first** : utiliser le rouge archivé du 2026-11-03 comme référence avant cette implémentation; reproduire avec mêmes assertions et différencier les cas modèles des skips d'intégration. Ne pas re-supprimer les modules pour fabriquer un rouge.
4. **SS-06.4a — modèles logiques (fait, en progrès)** : validation unitaires et garde-fous, déjà verts dans ce checkout. Revue de code puis raccordement seulement si l'architecture de l'application le prévoit et sans masquer l'écart T04.
5. **SS-06.4b — services réels (non commencé)** : seulement lorsque l'opérateur fournit un banc réellement disponible et que Docker/images/dépendances sont autorisés. Utiliser le seul compte cible dédié, rester sur loopback, pas de panne. Suivre le guide de déblocage, capturer t0–t4 et restaurer l'état selon mandat.
6. **SS-06.5 — bilan final** : établir PASS/FAIL/BLOCKED/INCONNU par cible à partir des journaux expurgés et tests réellement rejoués; préserver le bilan provisoire précédent comme historique.

Cet ordre n'inverse pas le plan : il évite seulement de refaire les activités 06.1–06.3 déjà documentées/testées tout en réimposant leurs portes avant 06.4 réelle.

## 10.5 — Exécution et vérifications de cette reprise

| Vérification | Résultat obtenu dans ce checkout | Portée réelle |
|---|---:|---|
| Baseline S06 avant modules, `cd app; npm run test:s06` | **67 tests : 26 pass, 31 fail, 10 skip**, sortie 1 | Test-first logique avec doubles; les 31 assertions signalaient précisément les cinq modules absents. Aucun service réel. |
| S06 après modules + tests de limites | **71 tests : 61 pass, 0 fail, 10 skip** | Modèles logiques/unitaires, données fictives; skips conservent niveaux réels bloqués/inconnus/non autorisés. |
| S04+S05+S06, `cd app; npm run test:all` | **148 tests : 130 pass, 0 fail, 18 skip** | Non-régression locale avec doubles et HTTP local de S04; 18 skips ne sont pas des passes. |
| `cd bench; npm test` | **17 tests : 16 pass, 0 fail, 1 skip** | Contrôles statiques et doubles du banc; disponibilité réelle Docker bloquée/ignorée. |
| `node --check` pour tous les `app/**/*.mjs` | PASS | Syntaxe seulement. |
| `npm audit` / `npm ls --depth=0` | 0 vulnérabilité signalée; dépendances directes résolues | Audit du registre actuel et arbre local; ne certifie pas sécurité générale. |
| Services Keycloak/PostgreSQL/API, Browser, CI | **Précontrôle utilisateur partiel; aucun essai applicatif exécuté** | Dans le sandbox agent Docker est absent. La sortie fournie ensuite par l'utilisateur montre le moteur local, Keycloak `Up`, PostgreSQL `healthy`, mappings loopback, volume présent et images épinglées en cache. Aucun GET/health-check Keycloak, compte cible, BFF/API, navigateur ni CI distante n'est vérifié. |

Les vérifications locales antérieures S04 `24/0/2` et S05 `45/0/6` restent cohérentes avec la combinaison; l'exécution intégrale actuelle les inclut. Le rejeu Windows de l'utilisateur avant implémentation confirme la phase rouge S06, pas le comportement post-implémentation sur son poste.

## 10.6 — Statuts de clôture et blocages

| SS | Peut-il être déclaré terminé ? | Critère restant |
|---|---|---|
| 06.1 | **Livrable documentaire terminé; statut global conditionnel** | actualiser les préconditions du poste et distinguer mandat local des services effectivement présents. |
| 06.2 | **Contrat et Q1–Q5 établis; clôture documentaire à confirmer** | résoudre les écarts de libellés/traçabilité sans inventer de seuil ni réouvrir des décisions sans cause. |
| 06.3 | **Critères test-first couverts sur doubles; preuve initiale corroborée** | conserver les métadonnées/capture et refaire une validation complète si code ou contrat change; services réels ne sont pas critères 06.3. |
| 06.4 | **NON TERMINÉ** | Le checkout `develop` de Windows reste intact à `c38be45` (18 commits locaux d'avance); worktree détaché de la branche Arena à `3226f2d` propre et validé. Node `v24.14.0`, npm `11.21.2`, dépendances installées offline; `npm run test:s06` = 71 tests, 61 pass, 0 fail, 10 skipped (DOUBLES, code de sortie 0). L'utilisateur rapporte le compte cible préparé (activé, rôles `reader`/`writer`). Le `lab-config.json` du worktree correspond aux valeurs candidates (issuer/client/redirect/PKCE/port), mais la configuration du client Keycloak réel n'est pas encore inspectée; `app/lab-secrets.json` est absent du worktree. Avant preuve réelle, inspecter en lecture seule le client OIDC, puis préparer localement le fichier ignoré à partir des secrets autorisés (sans les afficher ni copier d'un autre checkout sans validation), et écrire/exécuter d'abord le test d'intégration réelle avec préconditions explicites. Les tests `test:all`, `test:stable`, le BFF et les flux authentifiés ne sont pas lancés. Confirmer les bindings loopback et les ports 3000/3001 avant démarrage contrôlé du BFF. Ne toucher ni à `alice`, `bob`, S05, ni à l'admin temporaire/permanent; aucune panne provoquée. Les conteneurs et images sont rapportés prêts, aucun refresh réel révoqué, session/cookie manipulé ni endpoint testé. |
| 06.5 | **NON TERMINÉ — provisoire seulement** | bilan final après 06.4 ou documenter l'impossibilité résiduelle sans annoncer S06 clos. |

**Sprint 06 non clos.** Le code de sortie vert de `test:all` démontre seulement les assertions locales actuelles et les modèles; il ne déclare ni révocation réelle, ni REQ-13-11/12/13 satisfaite, ni acceptation métier.

## 10.7 — Livrable, risques et arbitrages

### Inventaire de cette reprise

| Fichier | Action | Justification |
|---|---|---|
| `app/lib/lifecycle/_contract.mjs` | créé | Chargement partagé du contrat synthétique et validation du compte/ordre dédié. |
| `app/lib/lifecycle/order.mjs` | créé | Valider l'ordre fictif avant transition; refuser cible/identité non autorisée. |
| `app/lib/lifecycle/suspension.mjs` | créé | Modèle suspendu/réactivé et refus de nouvelle authentification, sans requête IdP. |
| `app/lib/lifecycle/withdrawal.mjs` | créé | Retrait à la source, décision sur snapshot S04 et issue d'action explicitement non observée. |
| `app/lib/lifecycle/revocation.mjs` | créé | Modèle des sessions/refresh/access et logout local, sans muter un vrai BFF ou appeler l'IdP. |
| `app/lib/lifecycle/measure.mjs` | créé | Outils purs de classement mesure, état de cible, stabilité, plan et expurgation. |
| `app/tests-s06/load-s06.mjs` | modifié | Ne classe absent que le module cible réellement absent; marque les sessions d'essai fictives. |
| `app/tests-s06/04-sessions-jetons.test.mjs` | assertion corrigée | Distinguer le statut de décision `code` du champ sensible `authorization_code`. |
| `app/tests-s06/09-model-boundaries.test.mjs` | créé | Vérifier absence d'effets réels, non-mutation et expurgation. |
| `app/README.md`, `app/package.json` | modifiés | État et compteurs actualisés; avertissement qu'un test vert n'est pas la preuve de 06.4 réelle. |
| `.github/workflows/ci.yml` | commentaire actualisé | Retirer l'affirmation devenue obsolète que les tests S06 sont encore rouges; job S04 reste ciblé sans changement de périmètre. |
| `Blueprint/Sprints/Sprint-06/Livrables/S06-3-PREUVE-ROUGE-REPRISE-20261103.txt` | créé | Trace datée du rouge S06 observé dans cette session avant implémentation. |
| `Blueprint/Sprints/Sprint-06/Livrables/S06-8-RECONSTITUTION-REPRISE.md` | créé | Présente synthèse Phase 8 et registre de reprise. |
| `Blueprint/Documentation/INDEX.md` | modifié | Entrée de navigation vers ce bilan. |

Aucun fichier supprimé. Aucun changement des fiches de planification originales. Aucun paquet/technologie ajoutés.

### Risques ouverts

- **P1 — confondre les modèles et les effets réels :** noms de retour tels que `REFRESH_REVOKED` décrivent seulement un modèle. Les modules exposent `modeledOnly:true` et `idpRequestPerformed:false`; aucun appel externe n'existe.
- **P1 — T04 et propagation :** le rôle instantané de la session peut laisser l'accès autorisé. Le scénario prévoit de publier cet écart, pas de le réparer pendant la mesure réelle.
- **P1 — environnement réel partiellement prêt :** le sandbox agent n'a pas Docker; le relevé Windows confirme l'Engine local, les images en cache, PostgreSQL healthy et Keycloak Up. Readiness HTTP, compte cible, BFF/API et version exacte de code à tester restent inconnus/non alignés.
- **P2 — intégrité chronologique :** preuve historique au 9 novembre impossible à concilier avec la date de session du 3 novembre; fichier conservé, nouvelle preuve du 3 novembre enregistrée, sortie Windows utilisateur sans métadonnées complètes.
- **P2 — plan et docs obsolètes :** S06-POINT-AVANCEMENT et S06-5 décrivent un état antérieur et contiennent des affirmations aujourd'hui dépassées. Ils sont préservés; ce document les supplante pour l'état courant, sans réécriture historique.
- **P2 — non-validation métier :** aucun seuil métier/client n'est convenu; conclusion métier INCONNUE.

### Arbitrages

Aucun nouvel arbitrage stratégique n'est requis pour les modèles locaux et les tests synthétiques exécutés : aucune dépense, donnée réelle, cible tierce, service réel, panne ou opération irréversible n'a été engagé. L'extension G2 archivée reste strictement limitée à localhost et aux identités fictives; toute panne réelle, cible additionnelle, téléchargement ou autre dépense demeure hors mandat. Si l'intégration réelle exige l'un de ces écarts, arrêter et solliciter l'arbitrage avant l'action.

## Conclusion

**Position exacte : on ne repart pas de SS-06.1; on reprend après SS-06.3, à SS-06.4.** Les fondations 06.1/06.2 sont conservées et revalidées à la porte; le test-first 06.3 est corroboré; le travail logique 06.4 vient de démarrer et passe maintenant sur modèles locaux. **La partie 06.4 qui rendrait le Sprint 06 probant sur un vrai laboratoire reste à faire et à autoriser par ses préconditions.** SS-06.5 reste provisoire jusqu'à preuve ou blocage final explicitement documenté.

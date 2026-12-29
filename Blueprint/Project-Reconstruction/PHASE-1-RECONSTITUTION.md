# Phase 1 — Audit et reconstitution du projet EM AUTH

**Statut :** rapport de reconstitution initiale livré; aucune nouvelle fonctionnalité développée.  
**Branche demandée :** `arena/b6e9d1a0-em-auth`.  
**Date de référence de la mission :** 2026-11-03. Les horodatages Git plus tardifs sont signalés comme incohérence, non normalisés.

## 1. Résumé exécutif

EM AUTH vise une plateforme d'authentification et de gestion des accès intégrable à une application web interne, d'abord démontrée avec des données fictives. La source de référence remise avec la mission est le cahier des charges v3.0, 14 pages, daté du 1er novembre 2026. Son empreinte SHA-256 est `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf`; elle est identique à `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf`. La présente mission confirme explicitement que le cahier v3 est approuvé et que la roadmap validée reste indicative, non un calendrier rigide. Cette confirmation prévaut sur des mentions historiques contradictoires dans certains documents.

Le dépôt contient un prototype technique conséquent : banc Docker synthétique, BFF Express/OIDC, code de sessions/CSRF/autorisation, modèles logiques MFA/récupération, et modèles purs de cycle de vie S06. Ces composants et leurs tests ne constituent pas à eux seuls une plateforme complète ni une acceptation produit. Il n'y a pas, dans le périmètre applicatif observé, d'interface cible React, de persistance métier, de connexion à un IdP client, ni d'intégration S06 réelle de suspension/révocation. L'API `/api/notes` est une ressource de démonstration locale, pas une API client.

La reconstitution n'assimile pas les anciens rapports à une clôture des sprints : conformément à la directive de cette mission, **S01–S05 ne sont pas réputés exécutés ou acceptés**. Des preuves historiques et résultats de tests existent et sont référencés ci-dessous; ils restent des éléments de preuve à rattacher et qualifier, et non une clôture globale automatique.

## 2. Objectif, méthode et niveaux de preuve

Travaux effectués : lecture du cahier v3 joint et comparaison par empreinte avec le PDF du dépôt; lecture des README et fiches S06, du registre des exigences, PRD/FRD/MVP, de l'architecture, de la roadmap et gouvernance; examen des rapports rétrospectifs, preuves S04/S05/S06 et du code/tests applicatifs et du banc; récupération des références Git distantes pour rendre l'historique visible; exécution de suites locales autorisées dans le bac de l'agent.

Les constats sont qualifiés ainsi :

- **Source approuvée** : cahier v3 et déclarations de décision explicites de la mission/utilisateur.
- **Décision documentée** : registre/décision ou guide historique, à distinguer d'un résultat technique.
- **Code observé** : comportement ou structure présents au checkout visible; ne prouve pas seul une opération réelle.
- **Test exécuté ici** : sortie de cette session, dans le bac Linux de l'agent.
- **Preuve historique** : rapport, capture ou journal archivé; non rejoué dans cette phase.
- **Rapport poste Windows** : sortie fournie antérieurement par l'utilisateur; non observée directement par l'agent.
- **Déduction/recommandation** : interprétation de l'audit, pas une exigence nouvelle.

Aucun accès au Keycloak Windows, au poste de l'utilisateur, à un client ou à un tiers n'a été effectué pendant cette phase. Aucun compte, rôle, session ou jeton n'a été modifié.

## 3. Produit : besoin, utilisateurs et limites

### 3.1 Vision et résultats visés — cahier v3

Le problème visé est l'accès aux applications de criticité variable avec une authentification robuste, intégrable, utilisable et maîtrisable en coût. Le parcours de bout en bout envisagé est : qualifier l'application et ses chemins d'accès; enrôler; authentifier et autoriser; récupérer un compte; retirer les accès par cible; exploiter, sauvegarder, restaurer et sortir.

Acteurs mentionnés par les documents : utilisateur ordinaire; utilisateur privilégié; demandeur et approbateur métier; administrateur/ opérateur mandaté; support; propriétaire de l'application/RP et de son API; responsable de traitement et fournisseur selon contrat. La séparation et les responsabilités client ne sont pas à présumer acquises.

Frontières explicites : une organisation et une application web interne comme première tranche; les autorisations métier restent à l'application; aucune promesse de protection si un chemin direct demeure non maîtrisé. Multi-organisation/SaaS universel, haute disponibilité, SAML/SCIM, facturation automatisée, accès hors ligne et disponibilité continue sont hors de la première tranche décrite. Aucune conformité, certification, disponibilité cible ou SLA n'est démontré par la documentation seule.

### 3.2 Exigences et décisions

Le cahier recense **36 exigences REQ-13-01 à REQ-13-36**, groupées en 13 modules, et associe à chacune un test T13 attendu. Elles couvrent : qualification/mandat/identité/enrôlement; authentification et récupération; suspension/retrait et contrôle ressource; fédération, contournement, sessions et jetons; audit/incidents; données et minimisation; sauvegarde/restauration; support et objectifs de service; accessibilité/postes partagés; sortie/TCO/maintenance.

Les exigences de service (seuil de retrait, SLO/RTO/RPO, disponibilité, conservation, capacité, coûts) demeurent à fixer avec le responsable pertinent avant un service réel. La directive récente indique que le cahier v3 est approuvé; les documents P12/P13/P15 sont néanmoins explicitement marqués « proposés/candidats » et ne doivent pas être élevés au rang de décisions produit approuvées sans décision traçable.

Décisions techniques/documentaires importantes retrouvées : OIDC Code + PKCE S256 comme profil de démonstration; BFF et jetons côté serveur; Keycloak/PostgreSQL pour le banc local; MFA résistante au phishing pour privilèges/actions sensibles comme exigence cible; récupération sensible avec preuve indépendante et double contrôle; refus par défaut si l'état nécessaire à une action sensible est inconnu; mesure de retrait par cible et résultat non observé = INCONNU.

## 4. Architecture et état fonctionnel observé

### 4.1 Implémenté dans l'arbre de travail visible

| Capacité | Implémentation observée | Vérification et acceptation dans cette phase |
|---|---|---|
| Banc d'identité | `bench/compose.yaml` épingle Keycloak 26.8.1 et PostgreSQL 18.6; ports hôte loopback 8080/5433; volume nommé conservé; fixtures fictives et tests de configuration. | 16/17 tests du banc réussis ici; le test T-10 de disponibilité réelle est ignoré car Docker est absent du bac agent. Windows a auparavant rapporté les conteneurs en état `Up`/`healthy`; ce n'est pas une observation actuelle de l'agent. |
| BFF OIDC | `app/server.mjs`, `app/lib/keycloak.mjs`, `oidc.mjs`; flux Code + PKCE, state/nonce/liaison transaction, callback, session opaque, cookie, CSRF, routes `/auth/login`, `/auth/callback`, `/auth/logout`, `/api/csrf`, `/api/notes`. | Suite S04 exécutée ici : 24 réussis, 0 échec, 2 ignorés; les deux cas d'intégration réelle sont ignorés pour absence de Docker. Les tests sont essentiellement à doubles/HTTP local avec doubles. Le rapport historique revendique 22/22 sur poste Windows, non rejoué ici. |
| Autorisation échantillon | `app/lib/authz.mjs` applique les rôles à `/api/notes`; GET exige `reader`, POST exige `writer` et CSRF. | Vérifié par tests locaux/doubles; pas une intégration client ni validation d'une API métier réelle. |
| MFA / récupération S05 | `app/lib/mfa/` contient décisions, enrôlement, action sensible, récupération et gestion logique; `app/lab/s05-lab.mjs` sert les parcours labo. Les bibliothèques SimpleWebAuthn sont déclarées. | S05 local : 45 pass, 0 fail, 6 skip. Cela valide les tests exécutés selon leur niveau, pas le sprint entier. Des preuves historiques navigateur/HTTP sont présentes dans les livrables, avec réserves de provenance/statut à réconcilier; la mission n'accepte pas S05 par défaut. |
| Cycle de vie S06 | `app/lib/lifecycle/{order,suspension,withdrawal,revocation,measure}.mjs` sont des transformations de modèles synthétiques. Les champs de garde empêchent de les présenter comme appels de service réel. | S06 local : 61 pass, 0 fail, 10 skip. Tests avec doubles uniquement; aucun effet Keycloak, session réelle ou API réelle n'est exécuté par ces modules. |
| Interface produit | L'app est un BFF/API avec routes de laboratoire; la pile cible mentionne React, mais aucune application React produit n'a été observée dans `app/`. Des maquettes/rapports existent séparément. | Non applicable à la suite technique ici; interface produit non vérifiée/absente du code applicatif observé. |
| Persistance et exploitation métier | PostgreSQL sert au stockage Keycloak du banc; les sessions BFF observées sont en mémoire de processus. Les docs décrivent audit, backup, restauration et exploitation cible. | Pas de stockage métier persistant, exercice de restauration ou opération client démontrée dans l'app testée. Documents de cadrage ne valent pas exercice réalisé. |
| Réplicas/cache/multi-RP | Non présents dans le code recensé. | S06 T08 est explicitement INCONNU; aucune réplica créée pour fabriquer une preuve. |
| CI | `.github/workflows/ci.yml` est manuel (`workflow_dispatch`); les déclencheurs push/PR sont commentés selon décision historique Option D, pour un blocage de facturation signalé. | Aucun run CI ni checks GitHub vérifiés pendant cette phase; les tests locaux ne sont pas une preuve CI. |

### 4.2 Réserves techniques concrètes

- `app/lib/lifecycle` n'appelle ni l'API Admin Keycloak, ni un endpoint RFC 7009; aucun connecteur de suppression de session BFF S06 n'est raccordé aux modules purs.
- Dans le BFF actuel, les rôles sont un instantané de session; le modèle/documentation S06 prédit que le retrait de rôle côté IdP ne retire pas automatiquement le droit conservé par la session existante. C'est un comportement à mesurer dans le périmètre autorisé, pas une correction déjà appliquée.
- Une session BFF en mémoire n'est pas partagée entre processus et n'offre pas de persistance. Aucun SLO, HA ou multi-tenant n'en découle.
- Les scripts de setup Keycloak sont capables de créer/modifier des objets d'IdP et d'utiliser les fixtures historiques `alice`/`bob`; ils ne doivent pas être lancés sans vérifier précisément leur portée. L'API de test de l'application n'est pas une API client.
- Le `lab-config.json` est déclaré candidat dans son commentaire; les valeurs ne démontrent pas la configuration réelle du client Keycloak.

## 5. Audit des tests et preuves

### 5.1 Exécutions réellement faites pendant cette phase (bac agent)

Installation `npm ci --no-audit --no-fund` a réussi après un échec de `npm ci --offline` dû à l'absence du paquet `wrappy@1.0.2` dans le cache. Dépendances directes : `@simplewebauthn/browser 14.0.0`, `@simplewebauthn/server 14.1.0`, `express 5.3.0`, `openid-client 6.8.9`. Environnement observé : Node `v22.22.3`, npm `10.9.8` (différent de Node 24 des rapports poste/CI). `npm audit --audit-level=low` : 0 vulnérabilité signalée.

| Commande | Résultat observé | Portée |
|---|---:|---|
| `cd app && npm test` | 26 tests : 24 pass, 0 fail, 2 skip | S04 logique / HTTP locale à doubles; intégration Keycloak ignorée. |
| `cd app && npm run test:s05` | 51 : 45 pass, 0 fail, 6 skip | S05 logique/modèles; navigateur/IdP/humain non établi par cette suite. |
| `cd app && npm run test:s06` | 71 : 61 pass, 0 fail, 10 skip | S06 modèles/doubles; essais IdP/BFF/API réelle ignorés. |
| `cd app && npm run test:stable` | 77 : 69 pass, 0 fail, 8 skip | S04 + S05. |
| `cd app && npm run test:all` | 148 : 130 pass, 0 fail, 18 skip | S04 + S05 + S06; n'équivalent pas à un test réel global. |
| `cd bench && npm test` | 17 : 16 pass, 0 fail, 1 skip | Configuration/fixtures; disponibilité réelle Docker ignorée. |
| `node --check` tous les `.mjs`/`.js` de `app` et `bench` | PASS, aucune sortie d'erreur | Syntaxe uniquement. |
| `git diff --check` | PASS | Aucun whitespace error détecté dans le diff suivi. |

Les suites ci-dessus ont toutes terminé avec code 0. Aucun navigateur, Docker/Keycloak local de l'agent, test d'intégration S06, service HTTP de l'app ou CI n'a été lancé. Pas de tests de charge, pas de panne induite.

### 5.2 Preuves historiques ou fournies, sans réexécution

- Les archives S04 contiennent catalogue, rouge test-first, intégration poste et bilan; le bilan et l'historique mentionnent des tests réels sur Windows. Ils ne sont pas rejoués dans cette phase.
- Les archives S05 contiennent sorties tests/doubles, HTTP, captures navigateur et corrections/rectifications. Les dossiers exposent aussi que certaines preuves navigateur ont d'abord été contradictoires puis qu'une capture ultérieure a été déclarée comme succès d'enrôlement; la séparation humaine n'est pas démontrée. Conformément au mandat de reconstitution, ces faits restent de l'historique, pas une déclaration que S05 est accepté.
- S06 : preuve test-first 67 tests historique (avant modèles), puis modèles actuels avec 71 tests; guide et précheck réel. Les sorties Windows récentes rapportées par l'utilisateur montrent worktree détaché `3226f2d`, Node 24.14.0, npm 11.21.2, `npm ci --offline`, S06 61/0/10, Keycloak/PG publiés sur loopback. L'utilisateur a rapporté `revoke-target.lab` créé et rôles `reader`,`writer`; l'agent n'a pas inspecté le compte ni effectué d'essai réel.
- Découverte OIDC du realm local : l'utilisateur a rapporté HTTP 200 et issuer conforme. Ce n'est pas la preuve d'un login S06 ou de la révocation.

## 6. Reconstitution Git

### 6.1 Photographie réelle de cette session

- Branche locale active : `arena/b6e9d1a0-em-auth`, HEAD `219b91a` (commit de base `219b91a1144187fe805148507ae6321127bc6e03`).
- `origin/arena/b6e9d1a0-em-auth` après fetch : `99f1868`; la branche locale est son ancêtre, **0 commits devant / 76 derrière**. `origin/main`/`main` : `a80a478`.
- Base commune visible entre main et pointe Arena : `6a9f913`; après cette base, `main` a 26 commits qui ne sont pas sur Arena et Arena a 30 commits qui ne sont pas sur main. Ne pas inférer un merge ou une intégration dans `develop`.
- Références visibles : main et la branche Arena seulement. Aucun autre nom de branche distant n'a été récupéré/visible dans cette photographie; cela ne prouve pas qu'il n'existe pas d'autres branches GitHub non fetchées.
- HEAD de la branche locale étant très ancien, il ne contient localement aucun des 76 commits récents; les fichiers de travail courants comprennent 12 chemins modifiés et 19 chemins non suivis par rapport à ce HEAD. Cette zone de travail préexistante est précieuse : aucune synchronisation, checkout, reset, rebase, clean, stage ou commit n'a été fait pendant l'audit. `npm ci` a seulement créé `app/node_modules` (ignoré); références distantes ont été fetchées pour la lecture de l'historique.

### 6.2 Jalons traçables de la pointe distante Arena

| Commit | Contribution lue dans l'historique | Qualification |
|---|---|---|
| `6a9f913` | Base commune visible avec main; implémentation S05 précédente. | Historique/code, ne vaut pas acceptation produit. |
| `91fcbde`, `9dddcf9`, `1345656`, `6a9f913` | Mandat/contrat et travaux S05; rectifications d'observations et WebAuthn. | Rapports et tests; niveaux de preuve distincts, human separation non démontrée. |
| `375e32e` | Tests-first S06 (67 assertions, rouge attendu documenté). | Tests présents; pas de composant réel S06. |
| `6500f6f`, `af10712` | Guide/précontrôle S06.4. | Préparation documentaire; pas un essai de révocation. |
| `a22015a`, `ac2636c`, `bf8dcf5`, `75ec47d`, `14c0d57`, `d5737a4` | Audit rétrospectif, matrices, corrections documentaires et reconstitution S01–S06. | Sources secondaires utiles; contradictions et traçabilité signalées dans ces mêmes audits. |
| `1993f6b` | Durcissement des frontières de transaction OIDC. | Correction code; les tests présents ne démontrent pas tous les scénarios de production. |
| `f4921ad` | Ajout des cinq modèles lifecycle purs S06.4. | Implémentation de modèles locaux, sans effet de bord réel. |
| `54f33b1`, `dc4bb4e`, `acbdc7a`, `a42e6f8`, `b51b6b1`, `3226f2d`, `6dfef46`, `99f1868` | Preuves/précontrôles Windows, statut du compte et écart du checkout consignés progressivement. | Documentation; la cible Windows reste une preuve fournie, non introspection par l'agent. |

Les sujets Git, rapports et diffs attestent l'évolution du code et des livrables, mais ne prouvent pas à eux seuls une fonctionnalité opérationnelle. Les anciens rapports rétrospectifs (`Blueprint/Rapports/Audit-retrospectif/`) contiennent une matrice plus étendue S01–S06 et des références à commits antérieurs; ils ont été utilisés comme aides à la navigation et non traités comme source supérieure au cahier v3 ou aux preuves exécutées.

### 6.3 Anomalies de chronologie

La date de référence de cette mission est 2026-11-03, alors que des commits de la pointe Arena sont horodatés du 9 au 28 novembre 2026; certains livrables évoquent aussi des dates après cette date de référence. Ce décalage est matériel et non résolu. Les dates Git sont consignées comme métadonnées observées et ne sont pas présentées comme chronologie calendrier validée.

## 7. État documentaire et contradictions à conserver visibles

1. **Cahier approuvé** : confirmation explicite de la mission + PDF v3 identique au dépôt. Plusieurs documents historiques le disent encore « soumis/non approuvé »; c'est une mention obsolète à tracer plus tard, pas à corriger pendant cette phase.
2. **Roadmap** : l'utilisateur confirme qu'elle est validée à titre indicatif; les documents de gouvernance indiquent aussi flexibilité et absence de dates contractuelles. Aucun calendrier n'a été établi ici.
3. **S01–S05** : la mission indique qu'ils ne sont pas réputés exécutés. Les rapports présentent pourtant des sorties, preuves déclarées et parfois des statuts « clos ». Conserver les rapports, qualifier leurs preuves par type et ne pas reprendre les statuts de clôture comme fait central sans arbitrage de la règle de reprise.
4. **S06/G2** : les documents S06.1 initiaux listent des opérations non couvertes avant Q1–Q5; les décisions/guide et échanges ultérieurs décrivent une portée locale limitée incluant le compte fictif dédié, suspension réversible, retrait de rôle, session BFF, jetons et API réelle sur localhost. La portée limitée ne couvre ni panne provoquée ni charge; cette reconstitution n'ajoute pas d'autorisation.
5. **P12/P13/P15** : ces spécifications sont explicitement « candidates/proposées » dans leurs entêtes, malgré l'approbation du cahier directeur. Les exigences fonctionnelles du cahier sont la source; les décisions ultérieures devront être distinguées, pas assimilées automatiquement.
6. **Liens** : les anciens audits comptent de nombreux chemins historiques `EM-AUTH/...` introuvables dans le clone actuel. Le README S06 contient des références externes à `EM-AUTH/...`; l'existence de certaines cibles n'est pas confirmée. Aucun lien n'a été réparé. Les documents définitifs Phase 7 doivent rester sous `Docs/Product-Management/`; aucun export n'est produit ici.

## 8. Matrice synthétique — implémentation vs acceptation

| Domaine | Implémentation (constat) | Vérification/acceptation (constat) |
|---|---|---|
| Cahier, vision, exigences | Documentés; cahier v3 confirmé approuvé par l'utilisateur. | Approbation du cahier ≠ acceptation du logiciel. |
| Banc synthétique | Compose, images épinglées, fixtures, contrôles de config présents. | Tests de configuration 16/17 ici; T-10 BLOCKED ici; Windows précédemment rapporté opérationnel. |
| OIDC/BFF/session/CSRF/API de démonstration | Implémentés dans l'app Node/Express. | Tests locaux passants; preuve réelle historique rapportée; intégration absente ici et pas de validation client. |
| S05 MFA/récupération | Modules logiques et routes de laboratoire présents. | Doubles 45/0/6 ici; historiques navigateur/HTTP à qualifier; S05 non réputé exécuté selon la mission. |
| S06 cycle de vie | Modèles purs et tests locaux présents. | 61/0/10 ici; aucune révocation/suspension/session réelle ou API réelle testée; S06 non accepté. |
| UI produit cible | Non observée dans `app/`; maquette/démonstration documentaire séparée. | Non vérifiée. |
| Exploitation/résilience/CI | Documentation cible et workflow manuel présents; services simulés/local bench. | CI non exécutée dans cette phase; backup/restore, HA, service tiers et opérations client non démontrés. |

## 9. Constats, recommandations et limites

### Faits établis

- Le PDF fourni est identique au PDF officiel placé dans Blueprint.
- Le dépôt distingue bien les règles candidates, le code de démonstration et les preuves de niveaux différents, mais les statuts historiques nécessitent une reclassification compatible avec la directive de mission.
- Tests locaux S04/S05/S06 et banc exécutés ici sont verts hors skips, sous leurs niveaux indiqués; l'intégration réelle n'est pas exécutée ici.
- Les modèles lifecycle S06 sont purement synthétiques et le rapport l'énonce correctement.
- Le checkout courant est fortement en retard sur la pointe distante et contient une quantité importante de fichiers modifiés/non suivis; il faut les préserver.

### Recommandations (non décision produit)

- Avant de passer à la Phase 2, traiter ce rapport comme baseline d'audit, puis rapprocher les 36 REQ du code et des preuves sans écraser les statuts sources.
- Traiter `implémentation` et `acceptation` comme deux axes indépendants; associer toute preuve à son environnement, son commit et son niveau (double/HTTP local/IdP réel/navigateur/CI).
- Ne pas corriger maintenant les références, le README, les statuts de sprint ni le code; ces interventions appartiennent à une décision ultérieure après le feu vert de Phase 2 ou à une correction documentaire explicitement permise.
- Ne pas déclarer de fonctionnalité produit « acceptée » à partir d'un test avec doubles, d'un commit ou d'un rapport historique seul.

### Limites

- Pas d'accès à la machine Windows ni au Keycloak du laboratoire depuis le bac agent; l'état actuel du realm, du compte et du BFF n'a pas été vérifié directement pendant Phase 1.
- Pas d'examen de toute configuration du client Keycloak réel, secrets locaux, logs sensibles ou UI réelle; aucun contenu secret n'a été lu.
- Les tests exécutés ici tournent sous Node 22.22.3, pas Node 24 du poste/CI; les tests d'intégration réelle sont SKIP/BLOCKED.
- Les branches GitHub non explicitement fetchées ne sont pas inventoriées; seuls `main` et la branche Arena sont disponibles dans les refs examinées.
- Les dates Git et certaines preuves historiques sont chronologiquement incohérentes avec la date de référence et ne peuvent être validées depuis ce clone.

## 10. Modifications, contrôles et transmission

- **Nouveau livrable de Phase 1 :** `Blueprint/Project-Reconstruction/PHASE-1-RECONSTITUTION.md`.
- Aucun document existant modifié, déplacé ou supprimé. Aucun backlog, guide de vérification, roadmap reconstituée, code fonctionnel ou nouveau test n'a été créé.
- Activités de l'environnement : installation de dépendances Node après échec offline (paquet absent du cache), installation temporaire d'un parseur PDF dans `/tmp` pour lire le fichier joint, fetch des références Git distantes; aucune donnée de projet ou secret n'a été envoyé à un service tiers autre que les registres de paquets autorisés pour l'installation.
- Contrôles : suites ci-dessus, `npm audit` sans vulnérabilité, syntaxe JS/MJS, `git diff --check`.
- État Git : HEAD local toujours `219b91a`; remote Arena `99f1868`; travail préexistant non touché (12 chemins suivis modifiés, 19 chemins non suivis avant création de ce rapport; ce rapport ajoute un nouveau chemin). Aucun commit/push effectué : la branche locale est 76 commits derrière sa pointe distante et la zone de travail est non propre; resynchroniser pendant l'audit exigerait modifier index/branche ou mettre de côté des fichiers utilisateur, opérations volontairement évitées par la règle de préservation.

**Conclusion de Phase 1 :** reconstitution initiale disponible; elle distingue source approuvée, historique, code et résultats réexécutés. La phase 1 est présentée pour revue. **Aucune phase suivante n'est commencée.** Attendre le feu vert explicite pour la Phase 2 (backlog produit complet).

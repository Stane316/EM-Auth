# 00 — Guide général et fondations d’EM AUTH

## 1. Objet et public

EM AUTH vise à organiser l’authentification et le retrait des accès à une application web. Cette rétrospective explique le projet à deux niveaux :

- **Pour le directeur et le lecteur non technique :** quel problème le projet cherche à traiter, ce qui a été montré, ce qui reste incertain et pourquoi les limites comptent.
- **Pour le porteur et le lecteur technique :** quelles briques existent, comment elles communiquent, quels tests ont réellement tourné et quelles preuves les étayent.

Le document reconstitue l’historique ; il ne constitue ni une nouvelle spécification, ni une autorisation de développement, ni une certification de sécurité. Aucun fichier de code ni réglage du projet n’a été modifié pendant l’audit.

## 2. Sources : ordre de confiance et portée

### 2.1 Référence des objectifs

Le cahier des charges officiel v3.0 du 1er novembre 2026 est la référence fonctionnelle et technique. La copie jointe au dépôt a la même empreinte SHA-256 que le PDF transmis :

`25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf`.

Le document vise d’abord une organisation et une application web intégrable, avec un banc de démonstration sur données fictives. Il décrit 36 exigences, 12 sprints, une architecture envisagée et des critères prévisionnels. Une exigence ou une architecture décrite est un **objectif**, pas une fonctionnalité réputée livrée.

Référence : [cahier officiel v3.0](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) et [notice de référence](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md).

### 2.2 Référence des réalisations

Pour décrire l’état technique, la priorité va aux fichiers et comportements présents dans le dépôt : code, configuration, tests, preuves, captures, puis diffs Git. Un message de commit seul ne prouve ni que son résumé est exact ni que le code fonctionne ; les rétrospectives de sprint sont des sources importantes, mais doivent être vérifiées contre les fichiers qu’elles citent.

La documentation de recherche sous [`Blueprint/Documentation/`](../../Documentation/) contient aussi des propositions et analyses de conception. Son statut doit être lu dans chaque document : plusieurs sont explicitement `PROPOSED`, et P18 maintient le MVP cible et le pilote réel `BLOCKED` tant que leurs conditions ne sont pas satisfaites.

### 2.3 Sources d’historique et de conception à ne pas confondre

- Les `README.md`, fiches et prompts `Blueprint/Sprints/Sprint-01` à `Sprint-12` décrivent des plans ; ils ne prouvent pas à eux seuls que le sprint a été exécuté.
- Les sous-dossiers `Livrables` et les journaux contiennent des bilans et des preuves ; chaque revendication doit être lue avec son niveau, son environnement et ses réserves.
- Le fichier joint `code.html` est une **maquette/démonstration autonome**. Il déclare des données synthétiques, contient des états initiaux simulés et des commandes de démonstration. Il ne correspond pas au serveur `app/server.mjs`.
- Les pièces de test produites sur le poste utilisateur sont des preuves rapportées et archivées par le dépôt. Elles ne sont pas devenues des essais indépendants de la sandbox de cette session.

### 2.4 Les deux rapports d’avancement sont différents

| Document | Fichier / provenance | Empreinte SHA-256 | Portée constatée |
|---|---|---|---|
| « Premier rapport EM Authentification » fourni en pièce jointe | `/tmp/arena-coding-uploads/Premier_rapport_EM_Authentification.pdf` (hors dépôt) | `5770d43c304938f182b9bc2fbea1056eeaaaf9b2bbabb794af513b2ecb42aa8f` | 5 pages (couverture + 4 pages de contenu). Il parle notamment de 90 tests cumulés sans échec, d’un essai HTTP 10/10 et d’une cérémonie WebAuthn encore à jouer dans un navigateur réel. |
| Rapport technique d’avancement daté du 8 novembre présent dans le dépôt | [`Rapport_Avancement_EM_Auth_Premier_Semestre.pdf`](../Rapport_Avancement_EM_Auth_Premier_Semestre.pdf) | `281bb353fb0cb24eb686d1cd2994837429d7da40b277c1aaf6f6e764add98d51` | 12 pages ; explicite 81 succès, 0 échec et 9 non exécutés sur 90 observations/tests, selon les suites et environnements qu’il décrit. Le DOCX associé a l’empreinte `717ae9d097822fcd9e0fcb52fd8b71b8139f03e799203e6d02c9380a409dc07e`. |

Ces rapports ne sont pas des copies l’un de l’autre. Le plus court mentionne une connexion OIDC réelle sur le poste et présente l’essai WebAuthn comme restant à jouer ; les sources de sprint ultérieures du dépôt décrivent ensuite une déclaration, des captures contradictoires, puis une capture de l’enrôlement réussie. Il faut respecter cette séquence de pièces sans réécrire le rapport antérieur. Les chiffres « 90 » désignent le cumul des suites recensées, pas nécessairement une seule exécution uniforme : certaines suites utilisent la sandbox, d’autres le poste, des tests à doubles ou des composants réels.

## 3. Chronologie : réserve majeure de provenance

### 3.1 Ce qui est daté dans les pièces

- Le cahier des charges porte la date du 1er novembre 2026.
- Le rapport technique du dépôt est daté du 8 novembre.
- Les journaux de sprint et commits du dépôt portent des dates du 4 au 12 novembre 2026 ; des éléments S05/S06 ultérieurs sont décrits comme les événements des 9 et 12 novembre.
- Le précheck S06.4 et le bilan provisoire S06.5 portent une date de session faisant autorité au 3 novembre, tout en discutant des fichiers et événements associés à des dates postérieures.

### 3.2 Qualification

La date de référence de cette session étant le **3 novembre 2026**, les horodatages du 4 au 12 novembre portés par les artefacts sont postérieurs à cette date. Leur ordre relatif dans Git et dans les documents est observable ; leur occurrence chronologique réelle par rapport à la date de session est **à réconcilier**. En conséquence :

1. cette documentation peut constater qu’un commit, une capture ou un test **figure dans l’état de la branche distante consultée** ;
2. elle ne transforme pas un horodatage futur en fait de calendrier indépendamment vérifié ;
3. elle distingue les preuves matérielles, les déclarations d’opérateur, le contenu des commits et les dates inscrites dans ces sources ;
4. la réserve est particulièrement importante pour S05.6–S05.8 et S06.1–S06.5.

Cette anomalie n’autorise ni à supprimer les pièces, ni à réécrire les journaux, ni à déclarer leurs résultats faux. Elle impose de qualifier la chronologie et de demander une réconciliation si une date opposable est nécessaire.

## 4. État Git et changements de la rétrospective

### 4.1 Snapshot de l’audit initial — historique, non état courant

Au snapshot initial documenté par l’audit, la branche locale `arena/b6e9d1a0-em-auth` était à `219b91a1144187fe805148507ae6321127bc6e03`, tandis que la pointe distante alors lue était `af107127bd01a76bf715e562a73772bd86609f84`. Le checkout avait 154 fichiers non suivis, byte-identiques aux blobs distants correspondants. Aucun reset, clean, merge, pull, commit ou push n’a été lancé **pendant cette passe initiale**; les tests et scripts de cette passe n’ont modifié aucun fichier du dépôt. Ces constats restent un relevé historique, pas une description du HEAD actuel.

### 4.2 Avancement ultérieur documenté

Les commits de la branche active consignent ensuite les livraisons successives : audit et Phase 1 (`a22015a`, `ac2636c`), réécriture S01–S03 (`bf8dcf5`), S04–S06 (`75ec47d`), puis maquette/roadmap/runbook (`14c0d57`). Le dernier de ces commits a ajouté le mapping dédié des 22 vues. Ces livraisons ont porté sur les documents indiqués par leurs commits; aucun changement de code/configuration ou dépendance n’est attribué à ces phases documentaires.

Au début de la Phase 5, le checkout local était encore au commit de base `219b91a` et affichait 179 fichiers non suivis; chacun a été comparé au blob du même chemin dans `origin/arena/b6e9d1a0-em-auth` à `14c0d578b62b56594c2aa44d4a6109b41424d541`, avec contenus identiques et aucun conflit. Une tentative de fast-forward direct a été bloquée par Git pour protéger ces fichiers non suivis. L’index et le pointeur de la branche active ont ensuite été réconciliés avec l’arbre distant **uniquement après vérification de l’identité de l’arbre**; aucun contenu de fichier n’a été remplacé ou supprimé. Le contrôle de Phase 5 porte donc sur le snapshot `14c0d57` plus les seuls documents de consolidation explicitement listés dans son rapport.

La note de branche donne `219b91a` comme base historique. La relation entre `origin/main` observé et le `main` auquel cette note se réfère reste non réconciliée; ne pas inférer une ascendance différente. Voir [rapport Git](../Audit-retrospectif/03-AUDIT-HISTORIQUE-GIT-ET-COMMITS.md) et [contrôle croisé Phase 5](../Audit-retrospectif/13-CONTROLE-CROISE-PHASE-5.md).

## 5. Architecture expliquée simplement

### 5.1 Architecture visée par le cahier

Le cahier propose ce parcours logique :

```text
Navigateur
   │ HTTPS
   ▼
Proxy / interface et BFF ───────► Fournisseur d’identité (Keycloak)
   │                                  │
   └──────────────► Application/API ◄─┘
                         │
                         ▼
              PostgreSQL (données isolées)
```

Le **fournisseur d’identité** vérifie qui se connecte. Le **BFF** (serveur intermédiaire) conduit l’échange avec ce fournisseur et garde les éléments sensibles côté serveur. L’application ou son API reste responsable de ses droits métier : être authentifié ne donne pas automatiquement le droit de lire ou modifier une ressource.

Cette représentation est un objectif de conception. Le proxy HTTPS, React, une application cliente réelle, un stockage de session persistant, la haute disponibilité et l’exploitation ne sont pas établis par la seule présence de ce schéma.

### 5.2 Laboratoire effectivement présent dans les sources

```text
Navigateur du poste (localhost)
       │
       ├── OIDC Code + PKCE ──► Keycloak de laboratoire
       │                            │
       ▼                            ▼
Serveur Express / BFF ◄────── PostgreSQL du banc
       │
       ├── session BFF en mémoire (Map)
       ├── API fictive /api/notes et rôles de test
       └── routes /lab MFA : WebAuthn + parcours de récupération simulé
```

Les fichiers principaux sont [`bench/compose.yaml`](../../../bench/compose.yaml), [`app/server.mjs`](../../../app/server.mjs), [`app/lib/keycloak.mjs`](../../../app/lib/keycloak.mjs), [`app/lib/session.mjs`](../../../app/lib/session.mjs), [`app/lib/authz.mjs`](../../../app/lib/authz.mjs) et [`app/lab/s05-lab.mjs`](../../../app/lab/s05-lab.mjs).

Éléments constatables dans les sources :

- Le banc définit Keycloak `26.8.1` et PostgreSQL `18.6`, épinglés par digest. Les ports hôtes sont liés à `127.0.0.1:8080` et `127.0.0.1:5433`. Le volume `emauth_bench_pgdata` est nommé ; l’arrêt non destructif est une contrainte explicite. Le service n’a pas été démarré pendant cet audit.
- Le BFF utilise Express 5 et `openid-client` 6 pour la découverte OIDC, le flux Code + PKCE S256 et le traitement du retour. Les jetons sont conservés côté serveur ; le navigateur reçoit un cookie opaque de session. Le profil HTTP et le contournement TLS de laboratoire sont explicitement réservés à `localhost`, pas à la production.
- La session est une `Map()` en mémoire, donc liée au processus et non persistante. Elle est destinée au laboratoire, pas à démontrer la résilience d’un service.
- `/api/notes` est une ressource fictive. Le code appelle une décision d’autorisation à chaque requête, mais cette décision s’appuie sur `session.roles`, chargé à la connexion : ce n’est pas une relecture fraîche des droits dans Keycloak. C’est l’écart architectural que S06 prévoyait d’observer ; il ne faut pas dire qu’un retrait de rôle IdP se propage automatiquement à une session BFF existante.
- Les routes S05 séparant les parcours WebAuthn et récupération comportent des niveaux distincts : cérémonie WebAuthn réelle avec bibliothèque spécialisée ; sélection des rôles de support et preuve de récupération en simulation explicite. La simulation ne prouve pas l’identité ou l’indépendance de deux personnes.

## 6. Notions à connaître avant de lire les sprints

| Notion | Explication accessible | Limite à garder en tête |
|---|---|---|
| **Authentification** | Vérifier qui est la personne ou le compte. | Ne décide pas à elle seule ce que cette identité peut faire. |
| **Autorisation** | Vérifier si une action est permise sur une ressource donnée. | Doit être contrôlée par la ressource/API, avec des droits à jour. |
| **IdP / fournisseur d’identité** | Service qui gère la connexion et les identités ; ici Keycloak dans le laboratoire. | L’IdP du banc n’est ni un client ni un service de production. |
| **OIDC** | Protocole standard qui permet à une application de déléguer la connexion à un fournisseur d’identité. | Un test unitaire du protocole n’est pas une intégration réelle avec un IdP. |
| **Code + PKCE S256** | Méthode de connexion où le serveur échange un code à usage limité, protégé par une preuve cryptographique liée à la demande initiale. | La preuve de sécurité dépend aussi de l’issuer, de l’audience, de l’état et du callback corrects. |
| **BFF** | « Backend for Frontend » : serveur placé entre le navigateur et les services d’identité/métier. | Dans le laboratoire, le BFF est un prototype Express ; son existence ne prouve pas un service exploitable en production. |
| **Session** | État de connexion conservé côté serveur et repéré par un cookie. | Effacer une session locale n’invalide pas forcément la session de l’IdP ou d’autres applications. |
| **Jeton d’accès / jeton de renouvellement** | Le premier sert à accéder à une ressource ; le second peut obtenir de nouveaux jetons. | Révoquer le renouvellement ne retire pas nécessairement les jetons d’accès déjà émis. |
| **CSRF** | Attaque qui tente de faire envoyer par le navigateur une action non voulue. | Un contrôle CSRF ne remplace pas l’autorisation métier. |
| **MFA** | Vérification par plusieurs facteurs distincts. | Le nom « passkey » ou un écran réussi n’accorde pas automatiquement un niveau de certification. |
| **WebAuthn / passkey** | Standard d’authentification à clé publique, lié à un site et utilisé ici par une bibliothèque. | L’essai avec un authentificateur virtuel ne couvre pas tous les appareils ni les attaques réelles. |
| **UV (User Verification)** | Drapeau indiquant qu’une vérification locale de l’utilisateur a été effectuée par l’authentificateur. | UV obtenue ne démontre à elle seule ni identité légale, ni séparation humaine, ni niveau d’assurance officiel. |
| **Double / simulation** | Remplacement contrôlé d’un composant réel par une donnée ou fonction de test. | Prouve la logique testée, pas le comportement d’un IdP, navigateur, appareil ou opérateur réel. |
| **Test-first** | Écrire une vérification avant le comportement, constater l’échec attendu, puis rejouer les mêmes assertions après réalisation. | Un échec dû à une machine absente est BLOCKED, pas un échec fonctionnel. |
| **CI** | Exécution de tests automatisés par la forge lors d’événements définis. | Un workflow configuré ou manuel n’est pas une CI automatique active. |
| **`localhost` / `127.0.0.1`** | Adresse qui désigne la machine elle-même. | Dans le banc, elle borne l’écoute au poste ; elle ne signifie pas service exposé au public. |

## 7. Vocabulaire commun des statuts et niveaux de preuve

Les statuts s’attachent à **une affirmation ou un scénario précis**, pas à un sprint entier. Les fiches 01–09 et la matrice de preuves doivent utiliser ces distinctions :

- **CONÇU / DOCUMENTÉ** — idée, contrat ou procédure décrite; aucune implémentation n’est déduite.
- **PROPOSÉ / FUTUR / PLANIFIÉ** — figure dans une recommandation/roadmap qui n’est pas nécessairement approuvée.
- **APPROUVÉ / VALIDÉ** — décision humaine explicitement attestée, dans le mandat et la portée indiqués; ce n’est ni une preuve technique ni une approbation de l’étape suivante.
- **IMPLÉMENTÉ** — code/configuration présent; ne signifie ni démarré ni fonctionnel.
- **PARTIEL** — un sous-parcours ou un niveau seulement est démontré; les cas restants demeurent distincts.
- **TESTÉ** — commande/scénario exécuté, avec assertions, environnement et sortie précisés. **PASS** signifie que les assertions nommées ont réussi; **FAIL** qu’une assertion a échoué dans un environnement valide. Ce sont des résultats limités au scénario.
- **SIMULÉ / DOUBLE** — rôle ou composant remplacé par un état/fonction de test; cela vérifie la logique exercée, pas l’acteur ou l’infrastructure réelle.
- **CAPTURÉ** — trace consultable (sortie texte, journal ou capture) établissant un résultat délimité; la provenance et le fait qu’elle ait été rejouée ou non doivent être nommés.
- **DÉCLARÉ** — résultat rapporté par un opérateur, sans trace ou rejeu indépendant de même portée.
- **NON EXÉCUTÉ** — aucune tentative pour le scénario considéré; aucun résultat positif ou négatif.
- **BLOCKED** — précondition ou autorisation manquante avant le test; ce n’est ni FAIL ni PASS.
- **INCONNU / NON OBSERVÉ** — les éléments disponibles ne permettent pas de conclure, y compris quand une cible ou un statut n’a pas répondu.
- **ABSENT / NON IMPLÉMENTÉ** — code/route/composant recherché non trouvé dans le périmètre du checkout; ce constat ne prouve pas son absence hors de ce périmètre.

Une preuve de niveau élevé sur un cas ne rehausse pas les autres cas : une connexion OIDC réelle ne prouve pas les cas négatifs de signature, une récupération simulée ne prouve pas deux humains distincts, et une cérémonie WebAuthn réussie n’établit pas une résistance générale au phishing. `BLOCKED`, `NON EXÉCUTÉ` et `INCONNU` sont des statuts différents, conservés séparément.

## 8. Dépendances, outils et environnements

### 8.1 Dépendances applicatives inscrites dans le lockfile

| Élément | Version résolue dans `app/package-lock.json` | Rôle |
|---|---:|---|
| `express` | 5.3.0 | serveur HTTP du BFF et des routes de laboratoire |
| `openid-client` | 6.8.9 | client OIDC et flux Code + PKCE |
| `@simplewebauthn/server` | 14.1.0 | génération/vérification des cérémonies WebAuthn côté serveur |
| `@simplewebauthn/browser` | 14.0.0 | appels WebAuthn côté navigateur ; bundle servi localement |
| `node:test` et modules `node:*` | fournis par Node | tests et fonctions natives ; pas un paquet tiers |

Le `package.json` emploie des plages compatibles (`^`), tandis que le lockfile enregistre les versions résolues. Pendant l’audit, `app/node_modules` était absent ; **aucune installation depuis le registre n’a été tentée**. Les versions résolues ne signifient donc pas que les dépendances sont installées dans ce checkout.

### 8.2 Outils et services externes au code

- **Docker Engine / Docker Compose** : font tourner les conteneurs du banc ; ce sont des prérequis d’environnement, pas des bibliothèques Node de l’application. Docker n’était pas disponible dans cette sandbox.
- **Keycloak et PostgreSQL** : services du banc en conteneur, et non services constatés en cours d’exécution pendant l’audit.
- **Navigateur et authentificateur virtuel DevTools** : nécessaires aux essais WebAuthn réels documentés. Aucun navigateur n’a été lancé dans cette session.
- **Git / GitHub Actions** : l’historique atteste un workflow dont le déclenchement automatique a été retiré dans la décision appelée option D ; le fichier actuel indique `workflow_dispatch` uniquement. L’exécution distante n’a pas été vérifiée pendant cet audit.
- **Tailwind et Lucide dans `code.html`** : chargés par CDN par la maquette ; ils ne sont pas des dépendances de `app/`. L’aperçu hors réseau peut donc perdre style ou icônes.
- PowerShell et scripts de diagnostic apparaissent dans les preuves de poste ; ils ne sont pas nécessaires à l’exécution du BFF sous Node.

Il faut distinguer : une dépendance **mentionnée** dans une proposition, une dépendance **déclarée** dans `package.json`, une version **résolue** dans le lockfile, un paquet **installé**, et un composant **effectivement exécuté**. Ces états ne sont pas équivalents.

## 9. État provisoire des sprints — résumé, pas remplacement des dossiers détaillés

| Sprint | Éléments observés | État prudent à retenir |
|---|---|---|
| **S01** | Livrables documentaires détaillés : état/décisions, revue du cahier, matrice de 36 exigences, paquet de décision. Les livrables disent que les tests produit restent non exécutés. | Exécution **documentaire** attestée par les fichiers et commits de la branche consultée ; pas d’implémentation produit ni de tests T13 validés. La revue humaine et la clôture sont qualifiées dans les livrables. |
| **S02** | Inventaire des contraintes, cartographie des données/frontières, analyse de risques et paquet de 9 décisions ; addendum de reprise. G1/G2 alors non franchies. | Travail **documentaire** ; aucun test produit exécuté dans les livrables ; obstacles et inconnues explicites. |
| **S03** | Banc Compose avec Keycloak 26.8.1 et PostgreSQL 18.6, fixtures synthétiques et tests du banc. Des preuves de poste rapportent un démarrage réel et une écoute locale ; une capture T-10 est identifiée comme à archiver dans certains bilans. | Configuration et tests présents. Le démarrage sur le poste est étayé par des pièces de la branche, mais n’a pas été rejoué ici : Docker absent. Test de banc actuel dans cette sandbox : **17 tests, 16 réussis, 0 échec, 1 ignoré** (précondition Docker). CI/protections ne sont pas équivalentes à ce repli local. |
| **S04** | BFF Express, OIDC par `openid-client`, session mémoire, CSRF, API fictive. Une preuve de poste archive une connexion Keycloak et 22/22 tests sur cet environnement ; les cas négatifs fins restent des doubles. | Implémentation de laboratoire présente et preuves historiques de connexion réelle. Audit courant : **20 tests logiques exécutés, 20 réussis** ; les 2 tests d’intégration réelle n’ont pas été inclus dans ce rejeu et `node_modules` est absent. Aucune production. |
| **S05** | Logique d’enrôlement/action/récupération, routes `/lab`, cérémonie WebAuthn avec bibliothèque, mais récupération par sélecteur de rôles simulé. Essais HTTP 10/10 et suites 51 au total dans les preuves. Capture postérieure à la déclaration montre l’enrôlement réel en navigateur avec authentificateur virtuel, `ENROL_OK` et `UV obtenue: true`. | Enrôlement circonscrit capturé ; 51 tests actuels : **45 réussis, 0 échec, 6 ignorés**. Les autres réserves restent : action sensible et refus OTP navigateur à capturer, séparation humaine, matériel physique, accessibilité, résistance en conditions adverses, conformité et révocation globale non démontrées. Dates à réconcilier (voir §3). |
| **S06** | Fixtures, contrat candidat et artefact tests-first présents; aucun module `app/lib/lifecycle/` correspondant n’est présent. L’artefact S06.3 inscrit 67 tests (26 PASS, 31 rouges attribués aux comportements manquants, 10 SKIP), mais porte `2026-11-09T12:43:18Z`, postérieur à la date faisant autorité `2026-11-03` du précheck; ses compteurs ne sont pas validés comme preuve temporelle dans cette passe. | S06.4 est **BLOCKED** selon le précheck; aucun test applicatif n’y a été rejoué, aucun essai réel ni mesure t0–t4. Les compteurs restent ceux déclarés par l’artefact à réconcilier, pas un rejeu confirmé. |
| **S07–S12** | Plans et fiches de préparation présents pour des travaux futurs ; le code audité ne prouve pas leur réalisation. | **Planifiés / proposés**, non à décrire comme implémentés. Cette mission n’engage pas S07. |

Les états ci-dessus ne constituent pas une note globale d’avancement. Un sprint contient des sous-étapes et des preuves de niveaux différents ; les documents 01–06 ci-joints explicitent leur portée respective sans agréger les statuts.

### Lecture guidée de S01 à S03 : du cadrage au banc isolé

**S01 — décider ce qu’il faut savoir avant de construire.** S01.1 établit les états/décisions; S01.2 vérifie le cahier sans l’approuver; S01.3 relie les 36 exigences aux 36 scénarios T13; S01.4 prépare le paquet de revue et transmet les questions. Les commits documentaires observés sont `fe68e31`, `b0ed4bc`, `3f49f9f` et `0b5847c` (journal/index `5aa2878`). Résultat essentiel : les scénarios sont définis, mais `NON EXÉCUTÉS`; le travail de rédaction ne prouve ni l’application, ni une porte technique ouverte.

**S02 — comprendre le contexte et exposer les inconnues.** S02.1 recense contraintes/ressources; S02.2 cartographie acteurs, données et frontières sans conclure au juridique; S02.3 relie menaces, exigences et preuves attendues; S02.4 assemble les décisions ARB-S02-01 à ARB-S02-09, encore en attente dans le paquet. L’addendum 02.5 documente ensuite quatre sujets de reprise (réconciliation préparation/dépôt, preuve machine partielle, droits Git, choix de références et données fictives D1–D4). Les commits de livrables principaux sont `9204253`, `42951ae`, `0366ff1`, `173ffe0`, puis `adb52cb` pour l’addendum. Les états G1/G2 non franchis consignés dans les livrables S02 ne sont pas effacés par des preuves ou décisions consignées dans des étapes ultérieures.

**Préparer la machine avant S03 — diagnostic, actions de l’utilisateur, puis re-mesure.** Les rapports/scripts de reprise sont présentés dans l’ordre des pièces, dont les dates de novembre restent à réconcilier. Le round initial (10:02) rapporte 6,31 Go libres sur disque C:, environ 2,2 Go de RAM disponible, Docker installé mais moteur arrêté; Node, Java et WSL2 sont indiqués présents. Après des actions décrites comme effectuées par l’utilisateur (libération de disque et démarrage de Docker Desktop), le round 2 rapporte 18,24 Go libres et Docker opérationnel, mais seulement 1,56 Go de RAM disponible, car Docker/WSL2 consomment de la mémoire. Le round 3 rapporte 5,94 Go disponibles après libération de mémoire par l’utilisateur, 18,24 Go de disque et Docker opérationnel; un rapport processus ultérieur indique 6,76 Go libres et qu’aucune fermeture supplémentaire n’est nécessaire. Les scripts de diagnostic cités sont en lecture seule; ils constatent/rapportent, ils ne libèrent pas eux-mêmes RAM ou disque. Cette séquence est une preuve de poste à ses instants déclarés, pas une caractéristique permanente ni une preuve en sandbox.

Le dernier diagnostic détecte également dix processus `postgres` et `pg_ctl` exécutés directement sur Windows; leur présence suggère un PostgreSQL natif pouvant occuper le port hôte 5432. La décision de conception de S03 est alors de **ne pas toucher à cette instance** et de publier le PostgreSQL du conteneur sur le port hôte **5433**, tout en gardant son port interne 5432 : dans Compose, `5433:5432`. Ce choix isole le banc du service déjà présent. Les commits de préparation incluent `59a029b`, `10cc4ed`, `1ca8dcc`, `17de236` et `6c63383`; les autorisations et décisions de l’utilisateur sont rapportées dans les mêmes dossiers, avec la réserve de chronologie du §3.

**S03 — tests d’abord, réalisation du banc ensuite, puis deux corrections.** S03.1 fixe mandat/ressources et conclut à une faisabilité documentaire; aucune opération technique n’y est réalisée (`12300ac`). S03.2 compare les versions/licences et prépare les références; les digests restent d’abord à fixer, sans téléchargement (`a67edb8`). S03.3 écrit 12 tests avant Compose : la preuve sandbox donne 9 rouges dus à la configuration absente, 2 verts sur contrôles négatifs et 1 `BLOQUÉ` (Docker absent). CI et protections de branche ne sont pas exécutées/vérifiées (`8168e9c`).

En S03.4, la première configuration utilise un montage PostgreSQL historique `/var/lib/postgresql/data`. Avec PostgreSQL 18, le démarrage poste échoue parce que l’image attend le volume au niveau `/var/lib/postgresql` (le répertoire de données versionné est dessous). Le cas T-11 est ajouté test-first : le rouge est observé, Compose est corrigé vers `/var/lib/postgresql`, puis le même contrôle passe. Le test a également été ajusté pour ignorer les commentaires YAML : un commentaire citant l’ancien chemin ne doit pas être confondu avec le montage actif; c’est une correction du contrôle contre un faux positif, pas l’abandon de l’exigence. Le retest de cette étape rapporte 13 tests, 12 PASS et 1 BLOCKED (T-10 dans la sandbox sans Docker) (`de13830`).

Un second défaut concernait T-10 : le stub, même lorsque Docker existait, disait « banc non démarré » sans interroger les services. Des tests à doubles T-12/T-12neg reproduisent l’erreur (2 FAIL contre le stub); la correction collecte ensuite l’état des services, la santé PostgreSQL, une réponse HTTP Keycloak et une connexion TCP au port 5433. Les **mêmes assertions à doubles** passent après correction; le retest sandbox rapporte 17 tests, 16 PASS, 0 FAIL, 1 `SKIP/BLOCKED` car Docker y manque (`0c70f2f`). Cela valide la logique et conserve la précondition bloquée; cela ne prétend pas que le banc réel a été sondé dans la sandbox. Séparément, les rapports/preuves de poste disent que Keycloak et PostgreSQL réels étaient disponibles et que T-10 a été déclaré vert sur ce poste. S03.4/03.5 signalaient encore une capture T-10 à archiver dans leur bilan; une preuve de poste est ensuite présente dans les livrables S04. Les deux niveaux de preuve ne doivent pas être fusionnés.

S03.5 rassemble les résultats, classe CI comme non exécutée/bloquée et les protections comme inconnues, conserve l’écart de ressources mesurées et prépare le relais vers S04 sans démarrer ce sprint (`4f2783a`). Les noms PostgreSQL/Keycloak et un test vert ne signifient donc ni application EM Auth complète, ni résilience, ni production.

> **À retenir :** `FAIL` veut dire que l’assertion fonctionnelle échoue dans un environnement jugé valide; `BLOCKED/SKIP` signifie qu’une précondition, telle que Docker, manque; `PASS` ne couvre que l’assertion et l’environnement nommés. En test-first, on garde les mêmes assertions avant/après la correction et on documente toute correction légitime d’un test. La porte G2 est une autorisation bornée au banc synthétique; elle n’est pas une autorisation de réaliser ou exposer le produit cible.

## 10. Résultats de vérification et réserve de rejouabilité

Les lignes ci-dessous rapportent les exécutions consignées par la passe initiale d’audit, pas des tests lancés pendant les phases documentaires 2–5. Elles ont été effectuées sans installation de dépendances, démarrage de service ou contact de cible externe. La réserve chronologique propre à S06 est indiquée séparément :

| Vérification | Résultat historique consigné | Portée / limite |
|---|---|---|
| `bench`: `node --test` | 17 tests : 16 PASS, 0 FAIL, 1 SKIP ; sortie 0 | Suite du banc. Docker absent ; test de disponibilité réelle ignoré. |
| S04 logique, tests 01–05 | 20 tests : 20 PASS, 0 FAIL, 0 SKIP ; sortie 0 | Tests unitaires/doubles et contrôles. Les 2 cas d’intégration réelle n’étaient pas inclus. |
| S05: `node --test tests-s05/*.test.mjs` | 51 tests : 45 PASS, 0 FAIL, 6 SKIP ; sortie 0 | Résultats de logique/contrat ; six niveaux de preuve demeurent explicitement ignorés. |
| S06 test-first — commande consignée dans S06.3 | L’artefact inscrit 67 tests (26 PASS, 31 FAIL, 10 SKIP) et une sortie 1; **non validé comme résultat temporel dans le précheck** | L’artefact porte `2026-11-09T12:43:18Z`; le précheck fait autorité pour sa passe au `2026-11-03`, constate l’incohérence et ne valide pas cette preuve. Aucun test applicatif n’est rejoué dans S06.4; ne pas compter ce résultat comme un rejeu confirmé par la rétrospective. |

Les trois premiers résultats sont des rejeux consignés avec Node `v22.22.3` sur sandbox Linux; ils ne remplacent pas les preuves de poste Windows, Keycloak réel ou navigateur. La preuve S06.3 est conservée comme artefact déclaré sous réserve, pas assimilée à ces rejeux validés. Aucune des phases documentaires ultérieures (Phases 2–5) n’a lancé de test applicatif, `npm install`, `npm ci`, Docker, serveur, requête réseau ou opération sur volume/compte.

## 11. Maquette et interface : ne pas confondre

La pièce HTML hors Git `/tmp/arena-coding-uploads/code.html` fait **101 460 octets et 1 784 lignes**, avec 22 vues (E01–E13 et A01–A09) et des gestionnaires intégrés; son SHA-256 observé est `c743333a555052b827947744fdb99657a04662cd4eb0af499c3943018ab120b9`. L’analyse statique relève `initialSimState`, `setPersona` et des boutons qui simulent des succès ou des états. Le document déclare un contexte de données synthétiques; plusieurs contrôles sont indiqués comme non démontrés ou nécessitant un BFF réel. Tailwind et Lucide sont référencés par CDN. Aucun test navigateur de ce HTML n’a été exécuté.

Le véritable laboratoire `/lab` est rendu par le serveur Express et possède un autre ensemble de routes et d’états. Il ne faut donc pas présenter les 22 vues du HTML comme 22 pages livrées dans l’application. Le [mapping écran par écran](07-MAPPING-22-VUES-MAQUETTE.md) indique les vues, états simulés, routes/modules présents ou absents, preuves et formulations sûres; le document [07](07-DOCUMENTATION-MAQUETTE-ET-VISION-CIBLE.md) en donne la synthèse.

## 12. Limites persistantes et langage à employer

- Aucune preuve ici ne permet de dire « sécurité globale validée », « conforme », « prêt pour le client » ou « produit déployable ».
- Un test à double valide une règle dans le code, pas le comportement de toutes les infrastructures réelles.
- Une capture WebAuthn d’enrôlement prouve l’événement visible dans ce laboratoire et avec cet authentificateur virtuel seulement ; elle ne prouve ni une attaque d’hameçonnage, ni une compatibilité matérielle générale.
- Une simulation de double contrôle ne prouve pas que deux personnes physiques indépendantes détiennent effectivement les habilitations.
- Pour S06, une cible non observée vaut **INCONNU** et une précondition manquante vaut **BLOCKED**. Les 5 comptes S05 et l’administrateur ne sont pas des cibles d’essai ; seul `revoke-target.lab` est autorisé par les documents de périmètre, et il ne doit pas être déclaré créé sans preuve.
- Aucun document de maquette ou de roadmap ne transforme un objectif en réalisation. Aucun développement S07 n’est inclus dans la présente mission.

## 13. Sources techniques consultées pour ce guide

- Cahier et référence : [`Documentation/`](../../Documentation/), PDF v3.0 et notice officielle.
- Sprint 01 : [index](../../Sprints/Sprint-01/Livrables-SS-01/00-INDEX.md), livrables SS-01.1 à SS-01.4.
- Sprint 02 : [index](../../Sprints/Sprint-02/Livrables-SS-02/00-INDEX.md), livrables SS-02.1 à SS-02.5.
- Préparation de poste / transition S02→S03 : [analyse environnement](../../Audit-reprise/05-ANALYSE-ENVIRONNEMENT-POSTE.md), [guide de préparation](../../Audit-reprise/GUIDE-PREPARATION-POSTE.md), scripts de diagnostic en lecture seule et preuves horodatées.
- Sprint 03 : [bilan](../../Sprints/Sprint-03/Livrables/S03-5-BILAN-SPRINT-03.md), [bilan banc](../../Sprints/Sprint-03/Livrables/S03-4-BILAN-BANC-SYNTHETIQUE.md), preuves associées.
- Sprint 04 : [catalogue d’intégration](../../Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md), [bilan](../../Sprints/Sprint-04/Livrables/S04-5-BILAN-RELAIS-S05.md), preuve réelle de poste et code `app/`.
- Sprint 05 : [rapport d’essais](../../Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md), [rectification S05.7](../../Sprints/Sprint-05/Livrables/S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md), [capture d’enrôlement S05.8](../../Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md) et tests/captures.
- Sprint 06 : [contrat S06.2](../../Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md), [catalogue S06.3](../../Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md), [précheck S06.4](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt), [bilan provisoire S06.5](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-5-BILAN-RELAIS-PROVISOIRE.md).
- Maquette hors dépôt : [`code.html` cartographiée en 07](07-MAPPING-22-VUES-MAQUETTE.md); source originale et captures sous `/tmp/arena-coding-uploads/`, provenance Git inexistante.
- Contrôle documentaire : [rapport Phase 5](../Audit-retrospectif/13-CONTROLE-CROISE-PHASE-5.md), incluant checklist, périmètre des 12 fichiers de la série, résultats de liens, questions ouvertes et limites de la signature interne.

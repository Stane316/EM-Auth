# Phase 7 — Bilan de consolidation technique et qualité

**Version :** 0.1 · **Statut :** CONSOLIDATION DU DÉPÔT LIVRÉE / VALIDATIONS RÉELLES PARTIELLEMENT BLOQUÉES · **Date :** 2026-11-03
**Périmètre :** architecture de laboratoire, scripts, dépendances, configurations, sécurité, suites de tests, documentation et reproductibilité locales.
**Décision de périmètre :** corriger les défauts prouvés et les ambiguïtés de validation; ne pas implémenter le sous-sprint S06.4 ni créer d’infrastructure pour obtenir artificiellement des preuves.
**Branche :** `arena/b6e9d1a0-em-auth`.

## 1. Synthèse

La consolidation a révélé et corrigé deux problèmes techniques vérifiables, puis a rendu la validation plus reproductible :

1. **L’initiation OIDC ne liait pas `state` au navigateur.** L’état était à usage unique mais conservé dans une table serveur globale; un callback avec le bon `state` pouvait donc être présenté par un autre navigateur. Le flux lie maintenant chaque transaction à un secret aléatoire dans un cookie `HttpOnly`, spécifique à l’état et limité à cinq minutes. Le callback ne consomme pas une transaction si la liaison manque ou diffère.
2. **Le callback reconstruisait son URL depuis `Host`.** Il utilise désormais la `redirectUri` configurée et n’incorpore que le chemin/query reçus, sans faire confiance à `Host`/`X-Forwarded-Host` pour l’origine.
3. **Un cookie mal encodé pouvait faire lever une exception lors de son décodage.** Il est maintenant ignoré comme absent; le parcours non authentifié renvoie le refus JSON normal au lieu d’une erreur serveur.
4. **La CI appelait l’auto-découverte `node --test` dans `app/`.** Elle découvrait également les tests S06 volontairement rouges avant S06.4. Le job BFF appelle maintenant `npm test`, qui cible la suite S04 prévue et validée localement. Les déclencheurs CI restent manuels, conformément à la contrainte de facturation existante.
5. **Les niveaux de preuve étaient faciles à confondre.** Le manifeste app déclare maintenant Node `>=22`, une suite `test:stable` distingue S04/S05 des tests-first S06, et le README explique les niveaux réels et les commandes ciblées. Le script PowerShell de capture utilise un reporter TAP, compatible avec ses expressions de comptage, et ses compteurs S04 reflètent les nouveaux tests.

Aucune dépendance ni technologie n’a été ajoutée. Le rapport **ne certifie pas** le produit, le navigateur, l’intégration à un IdP réel, une CI GitHub exécutée ou une aptitude à la production.

## 2. 09.1 — Fondations examinées

| Domaine | Constat dans le dépôt | Vérification et limite |
|---|---|---|
| Architecture | Deux périmètres isolés : `app/` (BFF Express/OIDC, application synthétique et tests) et `bench/` (compose Keycloak/PostgreSQL, fixtures et harness). Les modules OIDC/session/CSRF/autorisation et MFA sont séparés; les sessions et transactions restent en mémoire pour le labo. | Lecture des fichiers et des tests; pas de diagramme généré à partir d’un service démarré. Le stockage multi-processus de production n’existe pas. |
| Dépendances | `app/package-lock.json` fixe les dépendances directes/transitives; app et banc ciblent Node 22 minimum et CI épingle Node 24.22.2. | `npm ci` propre exécuté : 94 paquets installés; `npm ls --depth=0` propre. Aucun paquet ajouté ni version flottante modifiée. |
| Configuration | `lab-config.json` et fixtures déclarent un labo synthétique; Compose épingle Keycloak/PostgreSQL par tags et digests et publie les ports sur `127.0.0.1`. `.env`/secrets locaux ignorés. | Tests statiques et contrôles de fixtures verts. `docker compose config` et démarrage des services impossibles ici : `docker` absent. Les digests n’ont pas été résolus à nouveau pendant cette phase. |
| Scripts | Scripts npm séparent S04, S05, S06 et la suite stable; les scripts PowerShell sondent l’environnement ou produisent des rapports. | Scripts Node vérifiés. Le script de capture S05 a été corrigé, mais PowerShell n’est pas installé dans ce poste Linux : aucun script `.ps1` n’a été exécuté. |
| Sécurité | OIDC Code + PKCE S256, validation via `openid-client`, cookie de session `HttpOnly`/`SameSite`, CSRF et autorisation côté ressource présents. Une absence de liaison navigateur pour `state` et le recours à `Host` dans le callback ont été corrigés. | Tests HTTP locaux et tests unitaires avec doubles; aucune connexion à Keycloak, revue indépendante, fuzzing, pentest ni preuve cryptographique de bout en bout. |
| Tests | Suites S04 et S05 exécutables localement; S06 est une suite test-first dont les modules attendus n’existent pas encore. Les niveaux service réel/navigateur sont identifiés dans les skip. | Résultats ci-dessous. Les doubles, l’HTTP en processus local, la vraie intégration, le navigateur et la CI sont séparés explicitement. |
| Documentation | README app avait des compteurs devenus obsolètes et une commande détaillée susceptible de découvrir les tests S06 rouges. La documentation S06 indique déjà que ses modules sont en attente de 06.4. | README corrigé; INDEX et présent rapport mis à jour. Les documents d’historique de sprint ne sont pas réécrits rétrospectivement. |
| Intégrations/services | L’intégration conçue est Keycloak → BFF → ressource fictive; PostgreSQL est présent dans le compose du banc, mais non utilisé par le stockage de session actuel. | Docker/Keycloak/PostgreSQL inaccessibles ici; aucune intégration réelle ne peut être revendiquée. |
| Environnements/reproductibilité | Lockfile npm, version Node minimale, CI et commandes ciblées de tests sont maintenant cohérents pour les suites stables. | Installation verrouillée et tests locaux rejoués. CI GitHub non exécutée; workflow conservé en `workflow_dispatch` seulement. |
| Données/logs | Les fixtures sont synthétiques et réservées; aucun `.env` ou secret de labo n’est suivi. L’application stocke les jetons côté serveur et n’enregistre pas de données réelles dans ce travail. | Tests de fixtures/secrets verts; recherche statique de motifs de secrets réels dans le dépôt sans résultat. Le contrôle de logs après parcours réel est bloqué avec le banc. |
| Erreurs/comportements | Le décodage des cookies invalides est désormais tolérant et les transactions OIDC expirent après cinq minutes, sont liées au navigateur et à usage unique. | Tests de doubles et HTTP local passent. Les erreurs et délais du véritable IdP ne sont pas évalués ici. |

## 3. 09.2 — Corrections réellement effectuées

### 3.1 Liaison de la transaction OIDC au navigateur — sécurité

**État avant :** `createTransactionStore` indexait les transactions par `state` et la route de callback les consommait avec le seul `state`. La table étant partagée au sein du BFF, l’usage unique et le nonce ne démontraient pas que le retour provenait du navigateur ayant initié la connexion.

**Correction :**
- chaque transaction dispose d’un secret de liaison CSPRNG de 32 octets;
- le secret est posé dans un cookie `HttpOnly`, `SameSite=Lax`, limité à `/auth/callback`, spécifique à l’état, avec une durée de cinq minutes;
- le magasin refuse état expiré, liaison absente ou liaison erronée; un mauvais navigateur ne consomme pas la transaction légitime;
- après correspondance, la transaction est consommée et son cookie effacé;
- le comportement HTTP est testé avec un double OIDC, y compris refus sans échange, réussite unique et rejeu refusé.

**Portée de la preuve :** correction du code et du comportement HTTP local démontrée; aucune authentification à un IdP réel n’a été réalisée.

### 3.2 Origine du callback OIDC

La route ne dérive plus l’URL complète depuis l’en-tête `Host` de la requête. Elle part de `redirectUri` dans la configuration et ne reprend que le chemin et les paramètres de la requête. Un test envoie `Host: attacker.invalid` et vérifie que l’origine transmise à l’adaptateur OIDC reste celle de la redirection configurée.

### 3.3 Cookies malformés

`decodeURIComponent` est maintenant protégé : un cookie mal encodé est ignoré. Le test lance un vrai serveur Express local, envoie un cookie invalide et vérifie un `401` JSON attendu, plutôt qu’une erreur `500`. La session n’est pas créée et le cookie ne constitue jamais une identité.

### 3.4 Ciblage de la CI et reproductibilité

- Le workflow app exécute `npm test`, non l’auto-découverte de tous les répertoires tests.
- Le manifeste précise `engines.node >=22`; le lockfile reflète cette exigence.
- `test:stable` groupe S04/S05; `test:all` conserve tous les tests et retourne une erreur tant que S06.4 est volontairement incomplet.
- Le README explique cette distinction et les preuves réellement fournies par chaque commande.
- Le captureur PowerShell utilise `--test-reporter=tap` puisque ses expressions attendent les lignes `# pass`, `# fail`, `# skipped`; les compteurs S04 du README de capture ont été actualisés.

Ces changements ne réactivent pas les déclencheurs automatiques GitHub Actions et n’ajoutent aucune dépendance.

## 4. 09.3 — Prévention des régressions

| Modification | Fonctionnalités concernées / état de référence | Contrôle après correction |
|---|---|---|
| Liaison navigateur + TTL transaction | Login OIDC Code/PKCE et callback; référence : state à usage unique, nonce et PKCE existants; risque de login-CSRF inter-navigateurs identifié à la lecture du flux. | Tests unitaires du magasin (liaison absente/fausse, bonne liaison, expiration, rejeu) et HTTP local sur initiation/callback/rejeu; suite S04 et S05 rejouée. |
| Origine callback fixe | Échange du code; l’URI de redirection déjà définie dans fixture; ancien chemin composait une URL depuis `Host`. | Test HTTP avec Host forgé; adaptateur reçoit encore l’origine/path configurés. |
| Parsing cookie robuste | Lecture de session sur routes protégées; l’ancien `decodeURIComponent` pouvait lever sur séquence `%` incorrecte. | Test HTTP invalide → 401 JSON; tests d’autorisation et sessions S04/S05 rejoués. |
| Commande CI ciblée | Workflow app annonçait la suite BFF, mais Node découvrait également les tests-first S06. | Reproduction de l’ancienne commande observée : 140 tests, 31 échecs attendus S06; nouvelle commande locale `npm test` : 24 réussis, 0 échec, 2 bloqués. Aucun workflow GitHub n’a été déclenché. |
| Lockfile et scripts de test | Installation initialement absente dans l’environnement; scripts distinguent suites stables et test-first. | `npm ci` suivi de `npm run test:stable` : 69 réussis, 0 échec, 8 bloqués/ignorés; lockfile non dérivé d’une mise à jour non contrôlée. |

Aucune assertion existante n’a été supprimée ni assouplie. La suite S06 a été conservée intacte; ses échecs demeurent visibles comme travail fonctionnel planifié, pas maquillés en skips ou en succès.

## 5. 09.4 — Matrice des preuves de test

Résultats obtenus avec Node **v22.22.3**, npm **10.9.8** dans cet environnement de travail :

| Portée réelle | Commande / test | Résultat | Ce que cela prouve — et ne prouve pas |
|---|---|---|---|
| Tests unitaires/logique avec doubles | `cd app; npm test` | **26 : 24 pass, 0 fail, 2 skip** | La logique testée et les refus contrôlés passent. Deux essais liés à Keycloak/Docker sont bloqués; ce n’est pas une intégration. |
| Tests avec doubles S05 | `cd app; npm run test:s05` | **51 : 45 pass, 0 fail, 6 skip** | Les contrats, règles de récupération et cas simulés passent; ne démontre pas navigateur, matériel physique, habilitations humaines ou IdP réel. |
| Tests stables combinés | `cd app; npm run test:stable` | **77 : 69 pass, 0 fail, 8 skip** | Régression locale des suites S04/S05; les huit ignorés/bloqués demeurent exclus du succès. |
| Tests-first S06 | `cd app; npm run test:s06` | **67 : 26 pass, 31 fail, 10 skip; code 1** sur l’environnement local Linux. L’utilisateur a ensuite fourni un rejeu Windows/PowerShell avec les mêmes compteurs. | Les 31 échecs sont explicitement des comportements manquants dans `app/lib/lifecycle/` avant S06.4; ils ne constituent ni une panne introduite par cette consolidation ni une preuve de comportement S06. Aucun module n’a été ajouté pour escamoter ce chantier. La sortie Windows est une preuve rapportée par l’utilisateur, non reproduite ici. |
| Test HTTP local avec doubles OIDC | `app/tests/07-http-security-boundaries.test.mjs`, dans `npm test` | **2 nouveaux tests pass** | Requêtes HTTP vers Express lancé en processus; les appels de découverte/échange OIDC sont doublés. Ne prouve pas la connexion Keycloak réelle. |
| Tests de configuration/données fictives et doubles banc | `cd bench; npm test` | **17 : 16 pass, 0 fail, 1 skip** | Manifeste, digests déclarés, ports locaux, fixtures, secrets et logique de verdict vérifiés statiquement/avec doubles. T-10 réel est bloqué faute de Docker. |
| Syntaxe JavaScript | `node --check` sur tous les `.mjs` | **PASS** | Tous les fichiers parsés par Node; ne prouve pas tous les chemins d’exécution. |
| Installation reproductible | `cd app; npm ci --ignore-scripts --no-audit --no-fund` puis suite stable | **PASS**, 94 paquets; stable 69 pass / 0 fail / 8 skip | Lockfile installationnel cohérent; les scripts de cycle de vie npm ont été volontairement ignorés pour cette installation locale. |
| Audit de dépendances | `cd app; npm audit` | **0 vulnérabilité signalée** | Instantané du registre au moment de l’analyse; ne prouve pas l’absence de vulnérabilité inconnue ou future. |
| Recherche statique de secrets suivis | `git grep` motifs clés privées/AWS/GitHub et vérification des fichiers ignorés | **Aucun motif réel trouvé**; `app/node_modules`, `bench/.env`, `app/lab-secrets.json` ignorés | Contrôle ciblé du dépôt, pas un scanner exhaustif de secrets ni une analyse des secrets d’un poste externe. |

**Niveaux non exécutés :**

- **Service réel / intégration OIDC :** Docker n’est pas installé (`docker: command not found`). Keycloak, PostgreSQL, Compose et le test complet de login n’ont pas été lancés.
- **Navigateur / WebAuthn :** les tests S05 qui nécessitent un navigateur/authentificateur restent ignorés; aucune cérémonie, authentificateur physique, accessibilité ou test manuel n’a été exécuté.
- **Performance :** aucun benchmark de charge, latence, endurance ou consommation n’a été exécuté.
- **Sécurité externe :** aucun pentest, DAST contre un déploiement, revue indépendante ou test d’intrusion n’a été exécuté.
- **CI :** le workflow GitHub est toujours manuel (`workflow_dispatch`); aucune exécution CI réelle n’a été demandée ou réalisée. Le résultat `npm test` local n’est pas un résultat CI.
- **PowerShell :** les scripts sont des fichiers Windows et aucun PowerShell n’est disponible dans l’environnement; correction du captureur relue, mais non exécutée.

## 6. 09.5 — Problèmes résiduels, risques et arbitrages

| Priorité | Résiduel / risque | Traitement / condition de reprise |
|---|---|---|
| Élevée avant réel | Le laboratoire n’est pas une base de production : stockage session/transactions en mémoire, issuer HTTP local, profil de cookie de labo et aucune revue d’exploitation/données réelle. | Interdire toute mise en production sur cette preuve. Une architecture et un mandat de production nécessitent une approbation et une revue sécurité séparées. |
| Élevée pour S06 | 31 tests-first rouges et modules lifecycle de S06.4 absents. | Conserver le rouge explicite; implémenter seulement dans le sprint/périmètre correspondant, avec revue de chaque dépendance à des seuils, IdP et API réels. |
| Élevée pour validation réelle | Docker absent : aucune disponibilité de Keycloak/PostgreSQL, aucun échange réel, pas de test sur les digests ou les journaux de services. | Rejouer sur un poste autorisé lorsque Docker est disponible; suivre la procédure du banc. Ne pas déclarer la mesure effectuée ici. |
| Moyenne | Actions CI automatiques maintenues désactivées par la contrainte de facturation; aucune vérification distante. | Réactivation uniquement après résolution de la contrainte et autorisation prévue dans la gouvernance CI. Le workflow reste lançable manuellement. |
| Moyenne | Les règles nouvellement sécurisées sont validées sur Express local avec doubles, non sous proxy TLS ni avec un navigateur réel. | Vérifier `SameSite=Lax`, Secure, cookies multi-onglets et parcours réel Keycloak au prochain essai autorisé. |
| Moyenne | `npm audit` = zéro signalement maintenant, dépendances indirectes restent à surveiller. | Rejouer `npm audit` avant une livraison ou mise à jour de lockfile; toute mise à jour dépendance doit repasser les tests. |
| Faible/connue | Parseur PowerShell de preuve corrigé mais non exécuté sur Windows. | Exécuter le captureur sur PowerShell 5.1/7 lors du prochain contrôle du poste; comparer les compteurs réels. |

**Arbitrage requis : aucun pour les corrections locales effectuées.** Elles sont ciblées, réversibles, sans achat, sans données réelles ni accès tiers. Aucun choix stratégique, fournisseur, seuil métier, modèle de production ou acceptation de risque n’a été pris. Le périmètre S06.4 a été laissé à son étape dédiée, car l’implémenter n’était pas nécessaire à la consolidation qualité et créerait un changement produit au-delà du strict correctif.

## 7. Inventaire de livraison

| Fichier | Changement | Motif |
|---|---|---|
| `.github/workflows/ci.yml` | Commande app remplacée par `npm test`; commentaire de portée ajouté. | Éviter l’auto-découverte des tests S06 volontairement rouges. |
| `app/lib/oidc.mjs` | TTL cinq minutes, expiration contrôlée, liaison facultative vérifiée en temps constant. | Éviter transactions OIDC longues et lier le callback au navigateur sans casser les tests purs non liés. |
| `app/server.mjs` | Cookie de liaison state-specific, URI callback configurée, parsing cookie résistant aux valeurs malformées; injection OIDC pour test local. | Corrections sécurité et testabilité du BFF. |
| `app/tests/01-oidc-transaction.test.mjs` | Cas liaison navigateur et expiration. | Verrouiller mismatch/non-consommation, bon navigateur et TTL. |
| `app/tests/07-http-security-boundaries.test.mjs` | Nouveau test HTTP local avec doubles. | Vérifier cookie malformed, login-CSRF, host forgé, effacement et rejeu. |
| `app/package.json`, `app/package-lock.json` | Node minimal déclaré, script `test:stable`, description actualisée et lock sync. | Reproductibilité et interprétation honnête des suites. Aucun paquet ajouté. |
| `app/README.md` | Matrice des suites, preuve, commandes et limites actualisées. | Éviter de confondre doubles, HTTP local, service réel et suite test-first. |
| `scripts/capturer-validation-s05.ps1` | Reporter TAP et compteurs S04 actualisés. | Les expressions de capture attendaient le format TAP, pas le reporter spec. |
| `Blueprint/Documentation/INDEX.md` | Entrée de ce bilan ajoutée. | Index documentaire à jour. |
| `Blueprint/Documentation/09-VALIDATION/PHASE-7-TECHNICAL-CONSOLIDATION.md` | Présent bilan. | Résultats, preuves, limites et risques de Phase 7. |

**Fichiers supprimés : aucun.** Aucun fichier du banc `bench/` ou aucune intégration externe n’a été changé.

## 8. Conclusion de phase

Les fondations versionnées et les suites locales stables sont maintenant plus cohérentes et vérifiables; trois défauts ciblés — état OIDC non lié au navigateur, confiance en `Host`, cookie malformé — ont une correction avec tests de non-régression HTTP/doubles. Le job CI utilise la bonne suite ciblée, les environnements Node sont explicites et les commandes de tests indiquent leurs niveaux de preuve.

**Phase 7 est livrée pour le dépôt et le laboratoire synthétique, pas pour un service réel.** Le résultat du dépôt est proprement séparé des validations encore bloquées. S06.4 demeure un chantier test-first explicite; Keycloak, PostgreSQL, navigateur WebAuthn, PowerShell et CI GitHub restent à exécuter dans leurs environnements autorisés.

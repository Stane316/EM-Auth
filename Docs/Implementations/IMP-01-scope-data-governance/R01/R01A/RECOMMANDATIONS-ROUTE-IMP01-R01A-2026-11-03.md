# Recommandations de cadrage et de route — EM AUTH / IMP-01 / R01-A

- **Date :** 2026-11-03 UTC
- **Nature :** recommandation de travail préparée à partir du cahier des charges officiel, du dépôt et des précisions du porteur. Ce document n’est ni une décision du directeur, ni une approbation d’AC, ni une autorisation de pilote réel.
- **État :** nom du scénario validé par le porteur; travail local sur données synthétiques seulement.

## 1. Recommandation exécutive

**Ne pas attendre un client réel pour continuer à construire EM AUTH.** Le cahier des charges officiel v3.0, signalé comme approuvé par le directeur, prescrit de commencer par un banc de démonstration sur données fictives, pour une organisation et une application web interne intégrable (PDF, pp. 1–5). Le dépôt contient déjà un laboratoire EM AUTH synthétique. Le porteur précise maintenant qu’EM AUTH est le produit réel à construire, qu’il porte les responsabilités techniques, métier et applicatives, et que la première version est Web; une évolution mobile est souhaitée ensuite.

La route recommandée est donc :

1. **Produit en construction :** EM AUTH, plateforme réelle d’authentification et de gestion des accès, version initiale Web.
2. **Premier environnement de preuve :** laboratoire local, isolé, à coût nul et entièrement synthétique, fondé sur les éléments déjà présents dans `app/` et `bench/`; il sert à faire progresser le produit, pas à prétendre qu’un client ou son application a été qualifié.
3. **Premier cas de démonstration :** scénario de travail **EMAUTH-SYNTH-WEB-01**, validé par le porteur le 2026-11-03 : une organisation et une application métier Web fictives, avec une ressource/API fictive. Le chemin existant `/api/notes` peut être le point de départ du scénario de démonstration, après vérification de son rôle exact dans l’architecture; ne pas l’appeler « RP client » ni prétendre qu’il s’agit d’une intégration complète tant qu’une RP distincte et le flux réel ne sont pas démontrés.
4. **Première tranche fonctionnelle :** conserver les 13 modules M01–M13 et les exigences du cahier; les livrer par parcours verticaux, pas en un gros sprint ni en une page de connexion isolée.
5. **Cible réelle d’un client :** non identifiée. Cela bloque une promesse de protection ou un pilote client, mais **ne bloque pas** la poursuite du laboratoire synthétique ni les tests locaux autorisés.
6. **Mobile natif :** le garder comme évolution future, hors première tranche Web. Préserver une conception API/identité réutilisable, sans commencer maintenant une seconde interface mobile ni promettre la compatibilité avant un besoin et des appareils spécifiés.

Cette distinction corrige le blocage trop global de la première lecture : le produit est identifié; c’est l’application cliente réelle à protéger qui reste inconnue. Il faut maintenir les deux faits séparés.

## 2. Sources et faits à ne pas confondre

| Sujet | Fait/signal de référence | Conséquence recommandée |
|---|---|---|
| Produit | Le PDF officiel nomme EM AUTH comme une plateforme d’authentification et de gestion des accès (pp. 1–4); le porteur confirme que c’est le système réel à construire. | Nommer EM AUTH comme produit en cours; ne pas le confondre avec une application métier cliente qui se connectera à lui. |
| Première forme | Le cahier limite la première tranche à une organisation et une application Web interne intégrable; banc synthétique d’abord (pp. 1, 4–6). Le porteur précise Web maintenant, mobile ensuite. | Web d’abord; mobile natif en phase ultérieure à arbitrer. |
| Démo | Le PDF prescrit une démonstration sur données fictives; le dépôt contient un BFF/laboratoire synthétique, des comptes fictifs et `/api/notes` (PDF pp. 4–8; `app/README.md`, `app/fixtures/users.json`). | Réutiliser le dépôt existant; inventorier ce qu’il démontre et ses limites avant d’ajouter une autre application de démonstration. |
| Propriétaire | Le porteur se désigne responsable technique, métier et propriétaire de l’application EM AUTH. | Enregistrer cette attribution comme déclaration du porteur, datée; elle vaut pour EM AUTH, pas automatiquement pour un futur client/RP. |
| Audit | Selon le porteur, le directeur fera l’audit de l’ensemble à un stade avancé / à la fin. | Ne pas bloquer les changements réversibles du dépôt ou les tests synthétiques en attente de cet audit final; constituer dès maintenant des preuves et une liste de réserves. |
| Cible client | Le cahier identifie une catégorie de cas, pas une application cliente nommée; aucun client/RP réel n’est désigné dans le dépôt consulté. | Garder client, propriétaire RP, IdP et chemins de production `INCONNU`; ne pas déclarer AC-US001-01 accepté pour une application réelle. |
| Autorité du porteur | Le porteur est stagiaire et signale que certaines décisions restent du ressort de l’entreprise/du directeur. | Il peut proposer et piloter la spécification dans le dépôt selon son mandat; les engagements de société, budget, contrat, accès à des tiers et exploitation réelle restent soumis aux autorités applicables. |

Le PDF est consulté directement sous `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf`. Les p. 5–8 fixent les limites Web, les 13 modules et les mécanismes essentiels; les p. 9–13 décrivent l’architecture cible, le test-first, les données fictives et les critères de succès. Les détails d’une future application mobile ne sont pas spécifiés dans cette version du cahier.

## 3. Proposition de désignation pour R01-A

### 3.1 Objet de cadrage actuel

- **Produit réel cadré :** EM AUTH, plateforme Web d’authentification et de gestion des accès, au stade du dépôt courant.
- **Owner produit / métier / application EM AUTH :** porteur, d’après sa déclaration du 2026-11-03.
- **Owner technique EM AUTH :** porteur, d’après la même déclaration.
- **Audit global :** directeur de stage, au jalon de revue finale indiqué par le porteur; aucune approbation de ce document n’est présumée.
- **Version de travail :** HEAD observé à l’ouverture de cette reprise; le commit exact doit être relevé dans le rapport de chaque tranche. L’application métier cliente n’a pas de version/build désigné.
- **Environnement autorisé par la présente route :** checkout du dépôt, outils locaux, tests locaux et fixtures synthétiques. Le cahier v3.0 et les instructions du porteur autorisent le banc synthétique; ils n’autorisent pas à extrapoler cet accès à un client réel.

### 3.2 Candidat synthétique pour le banc

**Nom de travail validé par le porteur le 2026-11-03 :** `EMAUTH-SYNTH-WEB-01` — « démonstrateur local d’authentification EM AUTH avec ressource Web/API fictive ». Ce nom désigne le scénario synthétique uniquement, pas un client ni une application métier réelle.

- **Base existante à réutiliser :** `app/` (BFF OIDC de laboratoire et logique d’authentification/session) et `bench/` (banc à vérifier avant démarrage).
- **Ressource fictive visible :** `/api/notes`, avec fixtures `alice@example.com` et `bob@example.org`; les fichiers indiquent explicitement des données fictives.
- **Limite :** l’API de notes est une ressource de démo du BFF, pas une preuve d’une application cliente autonome, d’un client réel ou de toutes les routes d’une future RP.
- **Niveau de preuve courant :** tests locaux/logiques et simulation; le flux contre un Keycloak réellement démarré et les tests d’intégration réels ne sont pas établis par le seul résultat des tests locaux.
- **Exclusions :** aucun compte ou système réel, aucune donnée réelle, aucune connexion à un client, aucune production, dépense, notification ou modification d’infrastructure externe.

Cette proposition répond au besoin de rendre le chemin d’implémentation concret immédiatement, tout en empêchant de présenter le laboratoire comme une application métier réelle. Elle n’autorise pas une exploration active d’un système tiers. L’accès au dépôt et aux fixtures n’est pas une autorisation d’appeler une personne; aucun contact externe ne sera initié sans instruction distincte.

### 3.3 État des responsabilités et des décisions

| Élément | État proposé | Responsable / décision |
|---|---|---|
| Vision fonctionnelle de l’authentification EM AUTH | Définie par le cahier officiel; porter les écarts comme propositions explicites. | Porteur spécifie et recommande; directeur audit/arbitre au moment indiqué. |
| Owner produit, métier et propriétaire EM AUTH | Déclaré par le porteur dans son message du 2026-11-03. | Porteur. Ne pas généraliser cette responsabilité à une application cliente. |
| Owner technique du dépôt/laboratoire | Déclaré par le porteur. | Porteur; l’agent peut inspecter, proposer, coder et tester dans le périmètre autorisé, avec traçabilité. |
| Revue intermédiaire des incréments | Le porteur indique que le directeur n’effectuera pas la revue complète avant la fin. | Recommandation : auto-revue du porteur à chaque incrément, CI/tests, revue de diff et limites explicites; revue indépendante de sécurité avant tout pilote/service réel, selon autorité à confirmer. |
| Approbateur d’un client/RP, responsable de traitement, opérateur/support client | Aucun nom/organisation donné. | `INCONNU`; nécessaire avant intégration réelle, données réelles ou pilote, pas pour le banc synthétique. |
| Budget, contrat, données, production ou contact externe | Aucun mandat spécifique fourni. | Pas d’action; demander une autorisation dédiée avant tout engagement ou effet externe. |

## 4. Périmètre fonctionnel recommandé et rattachement aux stories

Le cahier officiel présente un parcours complet : **qualifier → enrôler → accéder → récupérer → retirer → exploiter/sortir** (PDF pp. 4–8). Le backlog le répartit en 29 US et 66 AC. Garder ce périmètre de valeur; séquencer la réalisation pour obtenir un produit sûr, sans affaiblir un contrôle parce qu’il est difficile.

### Écart de baseline à traiter avant d’annoncer un MVP exploitable

Le cahier v3.0 (pp. 8–9) décrit une pile cible avec Keycloak 26.x, PostgreSQL 18.x, Node 24/TypeScript, Express 5, `openid-client` 6, React 19/Vite et conteneurs. La baseline réelle du dépôt est plus limitée : `app/` est un BFF de laboratoire Express/OIDC (Node `>=22`), la session de labo est en mémoire, PostgreSQL n’est pas implémenté comme persistance produit, et les dépendances de l’application ne comprennent pas encore React/Vite/TypeScript. `bench/compose.yaml` contient déjà le banc Keycloak 26.8.1 + PostgreSQL 18.6, lié à localhost; cela ne signifie pas que le produit EM AUTH utilise PostgreSQL pour ses sessions/données.

**Recommandation R02 :** comparer le cahier, les versions réellement verrouillées, la CI et les tests avant d’aligner les versions ou d’ajouter une UI/DB. Réutiliser le code et le banc quand ils satisfont les AC; consigner les écarts, risque, effort et preuves; ne pas réécrire l’OIDC ni reconstruire le banc. L’interface utilisateur Web et le stockage d’exploitation doivent ensuite devenir des livrables explicites avant la prétention à un MVP déployable. Ne pas commencer le mobile avant le Web end-to-end et ses frontières API/session.

| Epic / domaine | Stories | Ce que le produit doit démontrer dans la première tranche |
|---|---|---|
| EPIC-01 — Qualification, mandat, identité | US-001–US-003 | Périmètre et responsabilités sourcés; opérations autorisées; identité non ambiguë et enrôlement contrôlé. Pour la démo : application fictive, non client. |
| EPIC-02 — Authentification et accès | US-004–US-007 | Politique proportionnée; MFA forte pour privilèges/actions sensibles; fédération selon le profil choisi; décisions d’autorisation à la ressource/API. |
| EPIC-03 — Sessions et preuve fraîche | US-008–US-009 | Session locale protégée, CSRF et fermeture dont la portée est honnête; preuve forte/fraîche liée à une action sensible. |
| EPIC-04 — Récupération et urgence | US-010–US-012 | Récupération indépendante, séparation d’approbation, retrait du facteur et notification; décider explicitement si l’accès d’urgence s’applique au cas. |
| EPIC-05 — Suspension, retrait, droits, administration | US-013–US-016 | Suspension, propagation mesurée par cible, retrait de droits, administration à privilèges limités et séparation requise. |
| EPIC-06 — Audit, incidents, panne, exploitation | US-017–US-022 et US-029 | Journaux minimisés/protégés, incidents, échec sûr, sauvegarde/restauration, support, objectifs et chaîne logicielle. |
| EPIC-07 — Données, minimisation, inclusion | US-023–US-026 | Finalités et flux, réponses minimales, parcours français/accessibles, traitement sûr des postes partagés. |
| EPIC-08 — Sortie et économie | US-027–US-028 | Export sous mandat, réenrôlement des facteurs non portables et TCO sourcé. |

**Hors première tranche selon le cahier (PDF p. 5–6), à ne pas commencer sans nouvel arbitrage :** multi-organisation/multi-tenant, SaaS mutualisé, haute disponibilité, fédération SAML, provisioning SCIM, facturation automatisée, accès hors ligne, disponibilité continue. **Mobile natif :** évolution souhaitée par le porteur mais non détaillée dans le cahier v3.0; la garder en phase ultérieure après validation de besoins/appareils et du parcours natif. Conserver une frontière API et des contrats d’identité propres; ne pas faire passer cette option future avant la preuve Web.

Ces exclusions sont des limites de la première tranche, pas une réduction des exigences de sécurité du périmètre retenu. Si le cas synthétique ou client exige un de ces éléments pour être sûr, le remettre à arbitrage : l’implémenter avant ce cas ou déclarer le cas hors périmètre.

## 5. Route d’implémentation recommandée

Les R01–R14 ci-dessous reprennent le séquencement indicatif déjà présent dans `Docs/Product-Management/SPRINT_ROADMAP.md`; ils ne sont pas des sprints démarrés, des dates ou une nouvelle autorisation. **R01-B ne démarre pas par cette recommandation** : son lancement reste une porte séparée.

| Ordre | Incrément / stories | Recommandation d’exécution |
|---|---|---|
| 0 — cadrage présent | R01-A / US-001; R01-C / US-023 plus tard selon dépendances | Consigner EM AUTH comme produit réel, Web d’abord; distinguer laboratoire et client; lister décisions et inconnues sans aller chercher des données client. Aucune acceptation d’AC n’est déduite. |
| 1 — établir le socle | R02 / US-029, en parallèle du cadrage | Rejouer l’état de départ réel, commandes/tests, dépendances, CI, versions et gaps. Réutiliser le banc et les lockfiles existants; ne pas réécrire ni mettre à jour les dépendances sans justification. |
| 2 — ordre et identité | R03 / US-002–003 | Stabiliser les rôles et l’ordre d’accès synthétique, puis lier/enrôler une identité de test sans ambiguïté. Étiqueter les doubles et fixtures. |
| 3 — connexion Web end-to-end | R04 / US-006 et US-004 | Vérifier l’OIDC Code + PKCE S256 contre le banc autorisé; fermer les cas négatifs (state/nonce/issuer/audience/redirect/rejeu); définir le profil ordinaire. Ne pas faire d’IdP maison. |
| 4 — contrôle ressource et session | R05 / US-007–008 | Inventorier routes du laboratoire, vérifier les droits côté serveur, chemins directs, jetons, cookie, CSRF et portée du logout. Ne pas annoncer une RP complète à partir de `/api/notes`. |
| 5 — facteur fort | R06 / US-005 et US-009 | Relier WebAuthn/preuve fraîche à l’action et à la session; refus si facteur absent/incompatible; aucune baisse silencieuse vers OTP/SMS pour privilèges/actions sensibles. |
| 6 — récupération | R08 / US-010–011 | Tester d’abord les cas synthétiques de preuve indépendante, initiateur/approbateur distincts, retrait du facteur et notification simulée; aucun canal humain réel sans autorisation. |
| 7 — accessibilité et données | R09 / US-025–026; R01-C / US-023 avant R07 | Revoir la langue, le clavier, la compatibilité assistive et le poste partagé sur l’interface réellement existante; définir finalités/flux synthétiques avant demande de données. |
| 8 — suspension et retrait | R10 / US-013 puis R11 / US-015, US-014, US-019 | À commencer en local/synthétique; connecter l’IdP de test uniquement dans le banc documenté; mesurer chaque cible, session et API; une cible absente reste INCONNU. Pas de panne destructrice ni de client réel sans mandat. |
| 9 — administration et audit | R12 / US-016–017; US-012 si applicable | Définir rôles d’administration, actions et événements minimaux; protéger l’audit; décider l’applicabilité de l’accès d’urgence, ne pas l’omettre en silence. |
| 10 — exploitation | R13 / US-018, US-020–022 | Exiger opérateur/suppléant, incident, sauvegarde/restauration isolée, objectifs mesurés et réconciliation des retraits avant service réel. Les noms de personnes, SLA, RTO/RPO restent des décisions, pas des constantes inventées. |
| 11 — sortie/économie | R14 / US-027–028 | Terminer le modèle d’export et le TCO avec sources/devis datés et hypothèses visibles; aucune offre, achat ou engagement fournisseur sans l’autorité compétente. |
| 12 — revue intégrée | Jalon de synthèse après les preuves des incréments | Revue interne du porteur à chaque étape; préparer un dossier final lisible par le directeur : exigences, états, architecture, résultats, limites, risques, coûts et décisions ouvertes. Le directeur audite selon le moment qu’il a prévu. |

### Parcours vertical à livrer d’abord dans le laboratoire

Pour obtenir rapidement un résultat défendable sans couper la sécurité, je recommande un chemin synthétique minimal :

1. utilisateur fictif habilité et utilisateur fictif sans rôle;
2. connexion Web fédérée au Keycloak de laboratoire avec les contrôles OIDC négatifs;
3. accès à une seule ressource/API fictive autorisée, refus de l’accès sans rôle et des accès directs non maîtrisés;
4. session locale, CSRF, logout et mesure de ce que le logout ne révoque pas;
5. enrôlement WebAuthn et action sensible/fraîche quand la cérémonie réelle est disponible; sinon résultat simulé explicitement distinct;
6. récupération, suspension, changement de rôle et retrait à partir de comptes entièrement fictifs;
7. journaux expurgés, arrêt/reprise et sauvegarde lorsque les composants de persistance retenus sont présents;
8. revue des tests, écarts et exigences liées, sans déclarer d’acceptation tant que les critères et niveaux de preuve ne sont pas démontrés.

Ne pas ajouter une autre application de démo avant d’avoir déterminé si l’application et le banc déjà présents couvrent ce parcours. Si une RP autonome est indispensable au cahier pour démontrer l’intégration, la proposer comme petite application fictive distincte, versionnée et incluse seulement après arbitrage du porteur; ne pas la confondre avec EM AUTH BFF.

## 6. Règles de décision et de preuve — clarifiées par le porteur

Le porteur est l’unique owner et décideur produit, métier et technique du projet EM AUTH. Il prend les décisions de périmètre produit, de priorité, d’architecture dans le mandat, de parcours, de fixtures et d’exclusions; il conduit le projet à terme. L’agent réalise les décisions techniques réversibles dans le champ convenu, les explique et les vérifie; les choix qui modifient une politique, une portée ou un risque sont documentés pour décision du porteur, pas renvoyés automatiquement au directeur.

Le directeur intervient uniquement dans le circuit décrit par le porteur :

1. décision/approbation monétaire ou budgétaire si un service implique une dépense, sur demande motivée du porteur;
2. revue-cadrage finale ou à un jalon avancé, pour vérifier la correspondance au cahier et signaler les améliorations.

Il n’est pas un approbateur opérationnel courant, owner produit/technique ou arbitre des changements internes sans coût. Cette règle ne crée aucune dépense, souscription ou obligation externe.

Les accès à des systèmes de tiers, les données réelles, les contrats, la production et les obligations légales propres à une organisation cliente demeurent hors du mandat synthétique et requièrent leur propre base/autorisation; ces frontières ne réattribuent pas au directeur le rôle courant de décideur projet.

### Décisions de route reçues

Le porteur confirme Voie A laboratoire local/synthétique en priorité et Voie B application cliente réelle distincte à une étape ultérieure, après identification de la cible et du mandat adéquat. Il confirme aussi, pour la seule démonstration R07-A, `subject` + `email` fictifs inclus, avec rôles et secrets exclus. Voir [`DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).

### Dossier de preuve par story/AC

Pour chaque AC, conserver séparément : version/commit, environnement, méthode, préconditions et autorisation, résultat attendu/réel, statut `PASS`/`ÉCHEC`/`INCONNU`/`BLOCKED`, skip et sa raison, écart et retest, lien vers preuve expurgée et limite de généralisation. Distinguer explicitement : test unitaire/double, serveur local, IdP intégré réel de laboratoire, navigateur/appareil, revue humaine indépendante, application cliente et exploitation. Aucun `PASS` technique ne vaut acceptation métier ou auditeur.

## 7. Arbitrages reçus et précisions restant à maturer

### Arbitrages reçus du porteur

- **Nom de travail du scénario :** `EMAUTH-SYNTH-WEB-01`, validé explicitement par le porteur le 2026-11-03.
- **Produit et propriétaire :** EM AUTH est le produit réel à construire; le porteur assume les responsabilités technique, métier et applicative d’EM AUTH.
- **Plateforme :** première version Web; l’évolution mobile vient ensuite. Cela concorde avec la première tranche Web du cahier; le détail mobile sera cadré avant son incrément, pas maintenant.
- **Mandat de travail :** inspection de tout le dépôt, recherche documentaire et tests locaux/synthétiques autorisés; aucune personne ne sera contactée sans instruction distincte.
- **Audit :** le directeur fera l’audit global à une étape avancée/finale, selon l’indication du porteur. Les changements locaux réversibles n’attendent pas cet audit; leurs preuves et limites seront conservées.

### Informations différées, non bloquantes pour le laboratoire

Il n’est pas nécessaire d’obtenir maintenant un client, un IdP client, un owner RP externe, une URL ou des données réelles pour continuer le prototype synthétique. Ces informations seront requises avant une intégration ou une preuve cliente réelle. Le mandat de dépense, les engagements au nom d’EM Consulting, les contacts externes, l’accès à des systèmes tiers et la mise en production exigent toujours une instruction/autorisation distincte.

Le circuit d’auto-revue de chaque incrément et une revue indépendante de sécurité avant un pilote restent des recommandations d’assurance; elles ne sont pas enregistrées comme rôles déjà attribués.

## 8. État du blocage après les nouvelles précisions

| Niveau | État recommandé maintenant | Motif |
|---|---|---|
| Définition du produit EM AUTH et objectif Web-first | **Renseigné par le cahier et la déclaration du porteur; cadrage local peut avancer.** | Le produit est nommé; le cahier officiel précise la plateforme et le banc fictif de départ. |
| Propriétaire d’EM AUTH | **Renseigné par déclaration du porteur.** | Le porteur assume les responsabilités technique, métier et propriétaire d’application pour EM AUTH; consigner l’origine de cette attribution. |
| Laboratoire local synthétique | **Travail et tests locaux autorisés dans les limites ci-dessus.** | Cahier officiel + instruction du porteur; les fixtures du dépôt sont fictives. |
| Application cliente réelle à protéger / owner RP | **Toujours INCONNU; pas un bloqueur du laboratoire.** | Aucune organisation/client ni RP réelle nommée. Bloque une déclaration de couverture cliente et tout accès réel. |
| AC-US001-01 sur un inventaire approuvé d’application réelle | **NON EXÉCUTÉ / NON ACCEPTÉ; ne pas prétendre le satisfaire.** | Aucun inventaire d’une application cliente et de ses owners/API avec preuve datée et approbation. Une démo synthétique ne remplace pas cet observable. |
| Revue finale du directeur | **Différée au jalon indiqué par le porteur.** | Ne pas exiger son audit final pour chaque changement local; ne pas présenter un artefact non audité comme approuvé par lui. |
| R01-B | **NON DÉMARRÉE.** | La présente recommandation ne démarre pas une sous-phase ultérieure. Toute revue/inventaire distinct devra suivre sa propre autorisation et son périmètre. |
| Pilote, production, données/contact externes | **BLOCKED jusqu’aux autorisations qui leur sont propres.** | Aucun mandat client/entreprise de ces actions n’a été donné. |

Ce découpage remplace le message simplificateur « tout R01-A est bloqué faute de client ». **Le travail produit/laboratoire peut avancer; les affirmations de couverture d’un client et les AC qui l’exigent restent bloqués.** Les registres canoniques d’acceptation ne sont pas modifiés par cette recommandation.

## 9. Vérifications de dépôt réalisées pour étayer la recommandation

- Source officielle consultée : PDF `CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf`, v3.0, 14 pages; les sections pertinentes sont pages 1–13.
- `app/README.md`, `app/package.json`, fixtures `app/fixtures/lab-config.json`, `app/fixtures/users.json` et `app/fixtures/s06-contract.json` inspectés. La documentation qualifie le BFF de laboratoire; les fixtures marquent les utilisateurs comme fictifs.
- Runtime observé : Node `v22.22.3`, npm `10.9.8`. Le cahier liste Node 24 et ses autres technologies comme références de déploiement; vérifier la différence lors de R02 avant de changer de version ou de réécrire l’app.
- `npm --prefix app ci --ignore-scripts --no-audit --no-fund`, puis `npm --prefix app run test:all` : **148 tests, 130 réussis, 0 échec, 18 ignorés/bloqués**. Les tests d’intégration qui nécessitent le banc réel ne sont pas assimilés à des succès; Docker/Keycloak n’a pas été démarré ici.
- `npm --prefix bench test` : **17 tests, 16 réussis, 0 échec, 1 ignoré/bloqué** (T-10, Docker absent). Les contrôles statiques du manifeste/fixtures passent; la disponibilité réelle du banc n’a pas été vérifiée.
- `python scripts/phase5/check_phase5_plan.py` : PASS statique, 14 sprints, 43 sous-phases, 66/66 AC primaires; ce contrôle valide la structure documentaire uniquement.
- Aucun contact externe, accès à une cible cliente, traitement de données réelles ou déploiement n’a été effectué.

## 10. Références

- `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf` — source fonctionnelle approuvée indiquée par la notice officielle; pages 1–8 pour la première tranche et exigences, pages 9–13 pour architecture, méthode et résultats.
- `Blueprint/Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md` — règle de priorité du cahier.
- `Docs/Product-Management/PRODUCT_BACKLOG.md` — 29 stories/66 AC, statut non accepté.
- `Docs/Product-Management/PRODUCT_BASELINE.md` — état documentaire du produit.
- `Docs/Product-Management/SPRINT_ROADMAP.md` — séquence indicative R01–R14 et dépendances.
- `Docs/Implementations/IMP-01-scope-data-governance/R01/R01A/CADRAGE-CIBLE-R01-A-2026-11-03.md` — fiche de cadrage et présent addendum.
- `app/README.md`, `app/package.json`, `app/fixtures/` — portée et preuves locales du laboratoire.

## 10. Mise à jour de gouvernance — directive du porteur du 2026-11-03

Cette section **remplace toute formulation antérieure** de ce document qui présentait le directeur comme arbitre courant de décisions produit/techniques ou comme approbateur routinier. Le porteur confirme être l’unique owner et décideur produit, métier et technique d’EM AUTH et conduire lui-même le projet. Le directeur est sollicité pour les décisions monétaires/budgétaires si un service implique une dépense; à la fin/à un jalon avancé, il exerce le rôle de revue-cadrage (vérifier la conformité aux attentes et signaler les améliorations). Aucune approbation intermédiaire du directeur n’est un prérequis aux choix locaux réversibles.

Le porteur a validé la route **Voie A prioritaire (labo local synthétique)** et **Voie B ultérieure (application cliente réelle séparée)**, ainsi que `subject` + `email` fictifs pour la démo R07-A, avec rôles et secrets exclus. Voir la décision opératoire consolidée [`DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).

Cette gouvernance interne n’annule pas les obligations légales/contractuelles d’une application tierce et n’autorise pas un accès, contact, traitement, service payant ou déploiement externe. La Voie B reste conditionnée à la cible et au mandat applicables; ce n’est pas une approbation du directeur pour chaque étape.

# Audit final de l'écosystème agentique — EM AUTH

**Date :** 3 novembre 2026 · **Portée :** environnement de cette conversation et preuves disponibles à cette date · **Statut :** audit partiel, à actualiser après accès et mesures supplémentaires.  
[Capacités et étapes](01-MATRICE-CAPACITES.md) · [Collaboration VS Code/GitHub et prérequis](02-COLLABORATION-ET-PREPARATION.md) · [Comparaison des écosystèmes et limites](03-OPTIONS-ET-DECISIONS.md) · [Cahier officiel](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) · [Consolidation](../Consolidation-Partie-I/00-REFERENCE-GLOBALE-EM-AUTH.md) · [Sprints d'origine](../Sprints/Sprint-01/README.md).

## 1. Verdict

**Partiellement : des éléments doivent être ajoutés ou vérifiés avant d'affirmer que l'écosystème actuel peut accompagner le développement de bout en bout.** L'agent peut contribuer à la documentation, à l'analyse et, sur mandat, à la production et aux tests de code dans un environnement approprié. Le dossier ne prouve pas l'accès au dépôt du projet, la disponibilité des composants Keycloak/PostgreSQL/navigateur, les appareils WebAuthn, les permissions, l'hébergement, l'équipe, les autorisations réelles ou la faisabilité sur votre ordinateur. L'intervention humaine restera nécessaire pour les décisions, droits, contrôles indépendants, responsabilités et exploitation.

Ce verdict concerne **les moyens observés aujourd'hui**, non une impossibilité générale de réaliser EM AUTH. Aucun développement de la plateforme, installation de stack, déploiement, compte ou dépense n'a été effectué pour cet audit. Une autorisation d'audit n'est pas une autorisation d'implémentation.

## 2. Contexte et rappel documentaire

- Le PDF v3, approuvé selon l'utilisateur, fixe notamment Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS, TypeScript/Express 5/openid-client 6, React 19/Vite, Docker Compose, Nginx, Vitest et Playwright. Versions exactes et conditions de support à vérifier avant installation. Une organisation et une application web initiales ; MFA résistante au phishing, récupération avec double contrôle, autorisations par ressource et retrait observé par cible.
- Les [12 dossiers existants](../Sprints/Sprint-01/README.md) ont été conservés. Le dossier parallèle `Blueprint/Roadmap-ingenierie/` et ses 11 fichiers ont été supprimés à la demande expresse de l'utilisateur ; les 92 fichiers présents dans `Sprints`, `Documentation` et `Consolidation-Partie-I` ont été comparés par SHA-256 avant/après : **92 inchangés**. Pas de suppression des sprints.
- Les plans originaux de sprint datent d'avant la réception du PDF officiel ; certains mentionnent l'ancien cahier non approuvé et les choix comme candidats. La [notice officielle](../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le PDF priment. Il faut réconcilier ces plans au moment de les utiliser, sans réécrire silencieusement le cahier ou changer la roadmap.
- S01–S12 ont des dossiers documentaires ; leur **exécution** et la validation des résultats produit ne sont pas attestées. P18 est un constat historique, non automatiquement résolu par l'approbation du cahier.

## 3. Éléments observés, méthode et limites

| Contrôle | Résultat directement observé | Ce que cela ne démontre pas |
|---|---|---|
| Workspace et Git | `pwd` = `/home/user` ; `git rev-parse --show-toplevel` et `git status` : pas de dépôt dans ce répertoire ; recherche de répertoires `.git` sous `/home/user` : aucun trouvé. Git 2.47.3 présent. | Pas de conclusion sur le dépôt GitHub ou votre ordinateur ; fichiers Git de forme non standard et dépôts hors workspace non inspectés. |
| Git local synthétique | Dépôt temporaire isolé dans `/tmp` : création, ajout, commit et nouvelle branche réussis ; supprimé après test. Pas de push/remote/PR. | Droits sur le véritable dépôt, protection, synchronisation et push restent non vérifiés. |
| Lecture/écriture et commandes | Lecture et écriture de fichiers de mission, commandes shell et comparaisons de hachage réellement effectuées. | Ni accès à votre machine, ni permission générale sur des systèmes externes. |
| Tests simples | Assertion Python et assertion Node synthétiques PASS. | Aucun test EM AUTH, Keycloak, PostgreSQL, OIDC, navigateur ou sécurité n'a été effectué. |
| Réseau public | Requêtes HEAD vers `modelcontextprotocol.io` et `registry.npmjs.org` : HTTP 200 ; recherche web utilisée. | Les autres domaines, API authentifiées, installations et transferts ne sont pas garantis. |
| Outils détectés | Python 3.13.16, Node v20.20.2, npm 10.8.2 et curl trouvés dans le PATH ; Docker, Podman, Chromium, Firefox et `code` non trouvés dans le PATH. | Une absence du PATH ne prouve pas qu'un outil ne peut être installé ou qu'un autre service navigateur existe ; aucun outil n'a été installé dans cet audit. |
| Versions de référence | Node 20 présent **diffère de Node 24 LTS fixé par le PDF** ; Node indique que la ligne 24 est LTS et supportée jusqu'à avril 2028 ([source officielle](https://nodejs.org/en/blog/migrations/v22-to-v24)). | Le numéro exact de Node 24 corrigé n'est pas choisi ; ne pas installer ou changer d'environnement sans mandat. |
| Ressources sandbox | Linux x86_64, 2 processeurs logiques annoncés, `/proc/meminfo` ~1,94 Gio total et ~1,46 Gio disponible lors du contrôle ; `df` affichait ~21 Gio libres. | Valeurs instantanées et environnement sandbox uniquement ; limites de conteneur, mémoire garantie, performance réelle et caractéristiques du PC utilisateur non établies. |
| GitHub et connecteurs | Recherche d'un connecteur GitHub via le mécanisme disponible : résultat **unsupported**. Aucun compte ou dépôt n'a été consulté. | Cela ne prouve pas l'absence de dépôt GitHub, ni l'impossibilité d'un accès via Git ou un autre outil configuré ultérieurement ; aucun accès authentifié n'est établi. |
| Interface web | Lecture de pages et recherche web disponibles ; aucune session de navigateur interactif, contrôle de console ou automatisation graphique n'a été vérifié dans cet audit. | Impossible de conclure que login, clics, MFA ou administration de services sont automatisables ici. |
| MCP | La documentation publique a pu être lue ; aucun client, serveur MCP ou connexion authentifiée n'a été identifié ou testé dans cette session. | L'absence de serveur exposé ici ne prouve pas qu'il n'en existe pas ailleurs. MCP n'est pas exigé par le PDF pour le produit initial. |
| Persistance | Les fichiers créés dans le workspace sont visibles dans la conversation ; persistance de dossiers de dépendances ou de processus externes et reprise après changement d'environnement non testées comme garantie durable. | Ne pas traiter un processus vivant, un conteneur ou une installation temporaire comme service permanent ou sauvegarde. |

Le sondage GitHub ne nécessite ni identifiant ni secret. Aucun contenu de variable d'environnement, clé, cookie ou compte n'a été recherché ou collecté.

## 4. Blocages et prérequis critiques

1. **Dépôt et droits :** URL ou dossier du dépôt réellement autorisé, branche de référence, état de travail, accès de lecture/écriture, règles de protection et stratégie de synchronisation non établis. Le connecteur de cette interface ne fournit pas d'accès GitHub ; une connexion Git séparée peut être envisageable mais n'est pas prouvée.
2. **Environnement réel :** Docker/Podman et navigateur non détectés dans le PATH de la sandbox ; Node observé 20 plutôt que 24. Installation, compatibilité Keycloak/PostgreSQL et capacité mémoire du banc restent non testées. D'autres environnements peuvent convenir, après mandat et essai.
3. **Machine personnelle :** OS, CPU, mémoire, stockage, virtualisation, réseau, VS Code et installations non fournis. Aucun dimensionnement ni modèle local ne peut être garanti.
4. **MFA et contrôle indépendant :** navigateurs, authentificateurs physiques, éventuels postes partagés, opérateurs et deuxième approbateur n'ont pas été identifiés ; tests réels et revue indépendante nécessitent personnes, matériel, mandat et temps.
5. **Données et pilote :** organisation, application, responsable de traitement, pays, contrats, droits, conseil, hébergement et financement inconnus ; aucune donnée réelle ni pilote sans décisions et autorisations appropriées.
6. **Service continu :** pas de preuve de support/relève, sauvegarde, restauration, alertes, RTO/RPO/SLO, équipe ou budget. Un agent ponctuel n'est ni astreinte permanente ni responsable légal.

La documentation des sprints peut être exploitée avec ces inconnues, mais la réalisation de chaque étape technique doit être autorisée séparément et les portes G1/G2/G3/G4/G5 restent distinctes.

## 5. Réponse par niveau de capacité

- **Expliquer / planifier :** oui pour les sources disponibles, avec limites et consultation du PDF officiel.
- **Produire du code :** possible sous instruction et dans le workspace, mais **aucun code EM AUTH n'a été produit ni validé dans cet audit**.
- **Exécuter :** shell, Python et Node observés ; la pile complète et le navigateur ne sont pas disponibles/prouvés dans le PATH actuel.
- **Vérifier :** assertions synthétiques et Git local simples confirmés ; tests produits, sécurité, authentificateurs, intégrations, charge et restauration non vérifiés.
- **Permissions :** lecture/écriture workspace prouvées ; dépôt distant, comptes, appareils, API authentifiées et systèmes réels non prouvés.
- **Maintenir :** documentation possible pendant les sessions ; disponibilité continue, surveillance, support, mise à jour et reprise ne sont pas démontrés.

La [matrice](01-MATRICE-CAPACITES.md) détaille chaque capacité et chaque étape de bout en bout.

## 6. Compatibilité Git et interdiction des PR

Le workflow branche dédiée → tests → commit → push → revue par l'utilisateur est **partiellement vérifié** : seul Git local isolé l'est. Le push dépend d'un dépôt et de permissions, actuellement non vérifiés. L'agent ne crée jamais de pull request, ne pousse pas automatiquement vers une branche protégée et ne fusionne, rebase ni écrase des modifications sans autorisation expresse.

GitHub indique que les protections classiques de branche privée dépendent du plan ([documentation officielle](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)). Certaines règles peuvent exiger une PR : si elles sont activées, le workflow sans PR **est bloqué** tant que les responsables n'ont pas choisi une politique compatible avec les protections et l'interdiction ; ne pas créer de PR ni contourner la règle. Le [guide pratique](02-COLLABORATION-ET-PREPARATION.md) détaille les étapes et alternatives.

## 7. MCP et services personnalisés

Aucun serveur MCP n'est prévu par le cahier pour la première tranche. Le développement du BFF et l'intégration OIDC fonctionnent conceptuellement sans MCP. Si un futur outil d'agent requiert réellement MCP, décider après inventaire client/serveur/opérations, droits, données et tests : outil existant ou serveur personnalisé selon besoin démontré. Ne pas confondre un outil disponible dans une interface avec un serveur MCP testé.

La [spécification MCP](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) décrit notamment schémas d'entrée, contrôle d'accès, validation et confirmation humaine des opérations sensibles. Ce sont des exigences/recommandations de conception, pas la preuve d'une configuration présente. Aucun serveur, API ni intégration personnalisée n'a été installé ou testé ici.

## 8. Coûts, alternatives et répartition

Pas de tarif effectif, abonnement, crédit API, dimensionnement, opérateur ou devis communiqué ; **coût total inconnu**. Ne pas recommander d'achat ou de service payant automatiquement. La comparaison [locale / cloud / hybride](03-OPTIONS-ET-DECISIONS.md) fournit une recommandation provisoire : préserver la stack retenue et tester un montage hybride ou local **après** inventaire matériel et autorisations, sans présumer qu'il convient.

**Agent, sous mandat :** analyse, documentation, code et tests dans son environnement, diagnostic, préparation de branche et preuves lorsque les outils/droits existent. **Utilisateur :** contrôle des accès et secrets, installation ou délégation autorisée, accès à son matériel, validation, décisions, revue des changements et coordination des tiers. **Responsables qualifiés :** revue de sécurité indépendante, décisions juridiques, budget, exploitation, support et approbation des portes. L'agent peut aider à préparer ces activités mais ne se substitue pas à eux.

## 9. Minimum avant la première implémentation autorisée

1. Décider quel est le premier travail techniquement autorisé, relire le PDF et le dossier de sprint correspondant ; délimiter unité, mandat et checkpoint. S01/S02 sont principalement documentaires ; S03 exige G2 pour le banc fictif, G1 pour les décisions de construction visées selon la roadmap.
2. Mettre à disposition un dépôt ou espace de travail clairement identifié, branche et règles de collaboration, état non commité préservé et aucun PR ; si aucun dépôt, statuer sur une alternative de fichiers/patch.
3. Inventorier matériel et environnement de test ; sélectionner et autoriser un environnement compatible avec la pile cible, Node 24 corrigé, conteneurs, navigateur et composants requis. Ne pas présumer que la sandbox actuelle suffit.
4. Préparer données fictives, moyens de test, permissions réseau, procédure de sauvegarde et d'arrêt, versions/digests et outils, sans exposer de secrets ; pas de client ni données réelles.
5. Vérifier conditions G1/G2 et autres mandats applicables, dépenses et responsables ; commencer une seule unité autorisée, avec test-first, preuve et point d'arrêt. **Aucune porte n'est déclarée franchie par cet audit.**

## 10. Limites et décisions à prendre

L'utilisateur peut choisir de fournir plus tard les caractéristiques non sensibles de son poste, les modalités d'accès au dépôt et les responsables/ressources. Ne pas transmettre de jeton ou mot de passe en conversation. Les tests d'outils complémentaires, capacité machine, connectivité authentifiée, navigateurs, MFA, stack, sécurité et budget nécessitent un mandat distinct ; leur absence est indiquée dans la matrice et empêche une conclusion « de A à Z » aujourd'hui. Les estimations et coûts de la roadmap restent inchangés.

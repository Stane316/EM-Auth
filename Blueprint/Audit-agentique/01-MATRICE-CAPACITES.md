# Matrice des capacités et étapes de réalisation

[Retour au rapport](00-AUDIT-FINAL-ECOSYSTEME.md) · Date : 3 novembre 2026.  
`CONFIRMÉ` = action pertinente effectivement observée dans ce périmètre ; `CONFIRMÉ SOUS CONDITIONS` = capacité constatée mais dépendante d'une autorisation ou d'une ressource ; `PARTIEL` = une partie seulement vérifiée ; `NON DISPONIBLE` = outil ou accès non offert par le mécanisme observé, et non impossibilité universelle ; `NON VÉRIFIÉ` = aucune preuve suffisante ; `NON NÉCESSAIRE` = pas requis par le périmètre initial du PDF. Les permissions et coûts peuvent modifier ces états.

## 1. Matrice opérationnelle

| Capacité / sprint | Importance | Statut, preuve et limite | Prérequis, humain, repli / impact |
|---|---|---|---|
| Lire/écrire fichiers de travail S01–S12 | Importante | CONFIRMÉ : documents lus et écrits sous workspace. | Mandat, droits et protection sources ; utilisateur arbitre. Pas d'impact si portée autorisée. |
| Terminal / commandes S01–S12 | Importante | CONFIRMÉ : shell et programmes utilisés. | Limités au sandbox et mandat ; pas PC utilisateur. Repli terminal local autorisé. |
| Dépôt réel et branche S01/S03 | Critique | NON VÉRIFIÉ : aucun dépôt `.git` local détecté. | Chemin/droits réels ou export de fichiers autorisé ; sans cela Git projet bloqué. |
| Préserver modifications non commitées S01–S12 | Critique | NON VÉRIFIÉ sur dépôt réel. | `git status`, inspection et accord ; ne pas écraser ; bloqué sans dépôt. |
| Créer branche locale S03–S12 | Importante | CONFIRMÉ SOUS CONDITIONS : essai isolé réussi, pas sur projet. | Dépôt, base et mandat ; aucun impact si disponible. |
| Commit local S03–S12 | Importante | CONFIRMÉ SOUS CONDITIONS : essai isolé réussi. | Identité Git et revue des fichiers autorisés ; pas de secret. |
| Fetch/push branche dédiée | Importante | NON VÉRIFIÉ : aucun remote/authentification ni push. | Autorisation, connexion et droits ; repli export/patch ; synchronisation bloquée sinon. |
| Branch protection / CI privée S07 | Critique | NON VÉRIFIÉ : aucun plan ou dépôt. | Contrôler règles, coût et interdiction PR ; sans politique compatible, bloqué. |
| Interdiction PR | Critique | CONFIRMÉ comme instruction ; aucune PR créée dans cet audit. | Vérifier règles/workflows, arrêt si PR obligatoire ; ne pas contourner. |
| Résoudre un conflit Git | Importante | NON VÉRIFIÉ sur dépôt réel. | Accord explicite, état préservé ; utilisateur peut résoudre et fournir résultat. |
| Node / npm | Critique | PARTIEL : Node 20/npm présents ; Node 24 requis non détecté comme version active. | Environnement Node 24 corrigé et autorisé ; retester compatibilité ; S03 bloqué sinon. |
| Dépendances / installation | Importante | PARTIEL : npm présent et registre public HTTP 200 ; aucune installation de pile testée. | Licence, réseau, espace, mandat, versions ; repli machine utilisateur adaptée. |
| Tests automatisés simples | Importante | CONFIRMÉ : assertions Python/Node synthétiques. | Tests propres au produit et outillage à développer sur mandat ; ne prouve pas S03–S09. |
| Vitest / analyse statique | Importante | NON VÉRIFIÉ : aucune suite EM AUTH ni commande d'outillage examinée. | Dépôt/versions et exécution autorisée ; S03/S07. |
| Conteneurs Compose | Critique | NON VÉRIFIÉ : Docker/Podman absents du PATH de cette sandbox. | Installer/configurer ailleurs après mandat, ou environnement existant autorisé ; S03 bloqué sans banc. |
| Keycloak + PostgreSQL réels | Critique | NON VÉRIFIÉ : aucun service du projet exécuté ou testé. | Environnement, images corrigées et données fictives ; S03–S09. |
| Navigateur / Playwright | Critique | NON VÉRIFIÉ : navigateur et commande Playwright non détectés dans le PATH. | Navigateur et outil installés/autorisés ; tests S04/S09 nécessitent vrai navigateur. |
| Automatisation console graphique | Importante | NON VÉRIFIÉ : aucune session interactive ni permissions d'interface testées. | Outil compatible et consentement ; repli guide humain. |
| Lecture web publique | Importante | CONFIRMÉ : recherche et HTTP public observés. | Réseau, source fiable et limites d'accès ; versions/prix à revérifier. |
| API externes authentifiées | Importante | NON VÉRIFIÉ : requêtes publiques seulement. | Autorisation, méthode sécurisée et scopes ; utilisateur crée/autorise si nécessaire. |
| Accès au connecteur GitHub | Importante | NON DISPONIBLE via le mécanisme de connecteurs testé : résultat unsupported. | Autre voie autorisée possible mais non testée ; export/patch comme repli. |
| Configurer GitHub/console | Importante | NON VÉRIFIÉ : pas de compte/droits/interaction testés. | Administrateur et politique ; guide humain, ne pas contourner protections. |
| Client MCP / serveur MCP | Secondaire | NON VÉRIFIÉ : aucun client/serveur testé ; lecture doc uniquement. | Client/serveur réellement requis, permissions, sécurité ; pas requis pour MVP selon PDF. |
| Développer serveur MCP | Secondaire | NON NÉCESSAIRE au périmètre initial ; capacité d'exécution d'un serveur MCP NON VÉRIFIÉE. | Justifier cas d'usage puis mandat, outillage et tests ; aucune substitution de stack. |
| Identité / OIDC / BFF | Critique | NON VÉRIFIÉ : pas d'implémentation ni interopérabilité testées. | IdP réel de test, navigateur et données fictives ; S04. |
| WebAuthn / MFA | Critique | NON VÉRIFIÉ : ni authentificateur ni navigateur qualifié. | Appareils et opérateurs mandatés, parcours virtuel et physique distingués ; S05. |
| Récupération double contrôle | Critique | NON VÉRIFIÉ : aucune équipe ou procédure exercée. | Deux personnes autorisées, preuve indépendante et canal ; S05/S10. |
| Autorisation par ressource | Critique | NON VÉRIFIÉ : aucune application cible ou API connue. | Application fictive puis propriétaire réel et mandat ; S04/S09/S10. |
| Retrait par cible | Critique | NON VÉRIFIÉ : aucune cible ni seuil mesuré. | Inventaire RP/API, horloges, preuve dernier refus ; cible non observée = INCONNU ; S06/S10. |
| Sécurité applicative et dépendances | Critique | NON VÉRIFIÉ : scans, revue indépendante et tests non effectués. | Outillage, environnement, spécialiste indépendant ; S07/S10. |
| Secrets et contrôle d'accès | Critique | PARTIEL : aucun secret exposé dans les contrôles effectués ; gestion future non configurée. | Méthode approuvée, scopes et rotation ; utilisateur contrôle accès. |
| Logs / supervision | Importante | NON VÉRIFIÉ : aucun collecteur ni alerte configuré. | Outils, rétention et opérateur autorisés ; S08/S11. |
| Sauvegarde et restauration | Critique | NON VÉRIFIÉ : aucune sauvegarde du produit ni restauration exercée. | Cible isolée, clés, trace des retraits et opérateur ; S08/S11. |
| Déploiement / certificats | Critique | NON VÉRIFIÉ : domaine, hébergement, TLS et autorisations non établis. | Propriétaire, budget, domaine et tests ; S08–S11. |
| Support / astreinte / incidents | Critique | NON VÉRIFIÉ : opérateur, relais, couverture et budget inconnus. | Désigner et financer ; un agent ne garantit pas 24/7 ; S10/S11. |
| Juridique / conformité / contrat | Critique | NON VÉRIFIÉ : pas d'avis ni contrat. | Responsable et conseil compétent ; données réelles bloquées sans qualification. |
| Coût / quotas / licences | Importante | NON VÉRIFIÉ pour le périmètre réel ; prix historiques ne sont pas des devis. | Inventaire, devis et horizon ; pas de souscription automatique. |
| Machine et VS Code utilisateur | Critique | NON VÉRIFIÉ : aucune observation du poste ou de ses outils. | Relevé volontaire non sensible, essai supervisé ; calcul de capacité. |
| Modèle local | Secondaire | NON VÉRIFIÉ : matériel, logiciels et modèles absents d'inventaire. | Tester localement coûts, qualité, sécurité et performances ; aucun achat implicite. |
| Réversibilité / export | Critique | NON VÉRIFIÉ : aucun export ni réenrôlement testés. | Banc fictif, droits, test de sortie ; S12. |

## 2. Étapes de bout en bout — sept niveaux

Légende : **P** planifier, **D** documenter, **C** coder, **E** exécuter, **T** tester, **V** vérifier sur résultat réel, **M** maintenir. `O` = possible sous mandat sur sources disponibles ; `?` = non vérifié ou dépend de moyens ; `—` = non applicable au travail essentiellement documentaire. Un `O` ne constitue pas une autorisation.

| Étape | P | D | C | E | T | V | M | Conditions / limites |
|---|---|---|---|---|---|---|---|---|
| Préparation / dépôt | O | O | — | ? | ? | ? | ? | Dépôt, OS, droits et politiques inconnus. |
| Stack / services de test | O | O | O | ? | ? | ? | ? | Node 24, conteneurs, mémoire et versions à fournir. |
| Composants applicatifs / API | O | O | O | ? | ? | ? | ? | Code uniquement sous instruction ; aucun projet réel testé. |
| MCP personnalisé, si justifié | O | O | O | ? | ? | ? | ? | Aucun besoin initial démontré ; client/serveur non testés. |
| Services externes / intégration | O | O | O | ? | ? | ? | ? | Autorisations, comptes et interfaces réelles absents. |
| Unitaires | O | O | O | O | O | ? | ? | Assertions synthétiques prouvées ; suite EM AUTH et environnement non vérifiés. |
| Intégration Keycloak/Postgres | O | O | O | ? | ? | ? | ? | Composants réels, données fictives et outils à établir. |
| Fonctionnel / navigateur | O | O | O | ? | ? | ? | ? | Playwright/navigateurs/appareils non établis. |
| Sécurité et revue indépendante | O | O | O | ? | ? | ? | ? | Expertise indépendante, mandat, périmètre et preuves humaines. |
| Conformité aux exigences | O | O | — | ? | ? | ? | ? | 36 exigences à tester ; conformité légale par acteurs compétents. |
| Documentation | O | O | — | O | O | O | ? | Documenter et contrôler liens confirmés ; maintenance continue non garantie. |
| Pilote / exploitation | O | O | O | ? | ? | ? | ? | Client, G3/G4, contrats, hébergement et support inconnus. |
| Sortie et réenrôlement | O | O | O | ? | ? | ? | ? | Export et facteurs à tester en environnement autorisé. |

Le tableau résume une capacité de contribuer, pas une certification du code ni un feu vert de développement. Les capacités réelles, permissions et couvertures devront être réévaluées au démarrage de chaque sous-sprint.

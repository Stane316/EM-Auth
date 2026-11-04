# Analyse comparative et recommandations

Comparaison ciblée d'architectures répondant à des problèmes différents ; aucune notation globale ni promesse qu'EM Auth est supérieur. Preuves et dates : [recherche](02-RECHERCHE-TECHNIQUE.md) et [fiches GitHub](03-INVENTAIRE-GITHUB.md). Les tests upstream n'ont pas été exécutés pour le projet.

## 1. Comparaison par problème

| Solution | Fonctions observées / maturité apparente | Ce qui correspond / intérêt | Écarts et raisons de ne pas copier |
|---|---|---|---|
| [Keycloak](https://github.com/keycloak/keycloak) | IdP IAM Java avec doc, tests et mainteneurs ; solution utilisée par V3 | Serveur OIDC, facteurs et gestion d'identités déjà disponibles ; évite serveur maison | Ne fournit pas à lui seul politiques métier spécifiques, preuves de retrait par cible ou récupération avec double contrôle, TCO ou exploitation ; notre configuration doit être éprouvée. |
| [Keycloak quickstarts Node](https://github.com/keycloak/keycloak-quickstarts/tree/main/nodejs/resource-server) | Exemple maintenu, Express, routes publiques/roles et tests présents dans l'arbre | Lecture rapide de l'intégration Keycloak et contrôle par rôle | Exemples en Express 4, `keycloak-connect`, direct grant et mode dev ; pas le BFF Express 5 du PDF, pas un test de droits par objet, ne pas exporter ses données et secrets de démo. |
| [openid-client](https://github.com/panva/openid-client) | Bibliothèque TypeScript/ESM avec exemples, tests et dossiers de conformance | Implémente les primitives client OIDC 6 retenues ; découverte et échange | Pas d'application, de modèle métier, de stockage de session, de processus de récupération ni preuve d'accès ressource ; exemple logue tokens, adapter. |
| [csams/oauth2-example](https://github.com/csams/oauth2-example) | Démo Python/Flask Keycloak, client et serveur ressource séparés | Comprendre séparation de responsabilités et validation d'audience/rôle | Session côté client et affichage de jetons, dépendances datées, licence non détectée ; pas la pile, pas preuve de validation d'issuer ou de sécurité complète ; inspiration seulement. |
| [express-session](https://expressjs.com/en/resources/middleware/session/) | Middleware de session documenté pour Express | Peut contribuer au BFF côté serveur | Magasin par défaut non production, magasin réel non décidé, protection de l'état et révocation à concevoir ; pas une solution OIDC complète. |
| [OpenID RP tests](https://openid.net/certification/connect_rp_testing/) | Suite de scénarios pour client OIDC utilisant un faux fournisseur | Scénarios négatifs cohérents et granularité de preuves | Faux fournisseur ne démontre pas intégration réelle Keycloak ; compte et conditions à vérifier ; jamais une certification sans procédure effective. |
| [Testcontainers Node](https://github.com/testcontainers/testcontainers-node) / Compose | Outillage de lancement de composants conteneurisés | Reproductibilité potentielle du banc | Dépendances et moteur/ressources nécessaires, gestion de volumes ; Compose figure déjà dans V3. Choix à étudier, aucun test ni comparatif de coût. |

## 2. Approche EM Auth proposée, non performance démontrée

- **Réutiliser sous mandat :** Keycloak, PostgreSQL, `openid-client`, React/Vite et outils de tests de la stack V3 ; contrôler versions, licences, provenance et avis au moment de l'usage.
- **Adapter :** configuration IdP et contrat d'intégration à une organisation/application ; politique WebAuthn, paramètres de session et exemples ; journal expurgé. Code d'exemple sous licence compatible uniquement avec notices et revue, pas copie globale.
- **S'inspirer :** séparation client/ressource des exemples, scénarios négatifs OpenID/OWASP et études FIDO, sans reprendre leurs défauts connus ou inventer une protection.
- **Construire spécifiquement :** parcours et orchestration EM Auth, contrôles côté ressource, gestion du mandat et double contrôle, instrumentation de retrait par cible et de reprise. Les mécanismes précis restent à concevoir et tester ; ne pas réinventer cryptographie ou IdP.
- **Éviter :** serveur OIDC maison, TOTP comme substitut silencieux WebAuthn, jetons dans navigateur ou logs, `MemoryStore` en production, exemples en mode dev, faux IdP permissif comme preuve, DLP/ML et multi-tenant importés.
- **Expérimenter sous mandat :** magasin de session compatible, scénarios JWKS, authentificateur virtuel versus physique, ressources du poste et stratégie de tests de conteneurs ; tests réels et simulations séparés.
- **Arbitrages :** mandat S03 et S04 ; machine et opérateur ; dépôt et règles sans PR ; versions/digests ; magasin de session, contexte TLS, données, rétention et seuils ; moyens de support et double contrôle ; revue externe. Ces derniers ne sont pas tous bloquants pour la préparation documentaire, mais le sont avant les actions ou portes concernées.

La différenciation **proposée** réside dans l'intégration accompagnée, la récupération contrôlée, le retrait observé par cible, une UX accessible et la transparence des coûts et preuves. Ce sont des objectifs de conception issus du cahier, non des avantages commerciaux ou techniques démontrés face à chaque référence.

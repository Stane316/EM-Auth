# 04 — Sprint 04 : fédération OIDC, BFF et sessions

## Synthèse

S04 est le premier sprint d’implémentation applicative du laboratoire observé. Le BFF Express conduit un flux OpenID Connect Code + PKCE vers Keycloak ; le serveur valide le retour, conserve les jetons côté serveur, crée une session opaque et protège une ressource API synthétique. Les sources rapportent une connexion réelle au Keycloak de labo sur le poste. La sandbox de cet audit a rejoué 20 tests logiques ; elle n’a pas relancé l’intégration Keycloak réelle.

## Parcours simplifié

1. Le navigateur demande une connexion au BFF.
2. Le BFF prépare une transaction OIDC (state, nonce et PKCE), puis redirige vers Keycloak.
3. Keycloak authentifie le compte de laboratoire et renvoie un code.
4. Le BFF échange le code côté serveur et valide le résultat selon la bibliothèque `openid-client`.
5. Une session opaque est associée à un cookie du navigateur ; les jetons ne sont pas remis au JavaScript client.
6. Les requêtes protégées vérifient session, CSRF pour les mutations et autorisation sur la ressource fictive.

Ce schéma décrit le code du laboratoire, pas une mise en production. Les sources d’implémentation comprennent [`app/server.mjs`](../../../app/server.mjs), [`app/lib/oidc.mjs`](../../../app/lib/oidc.mjs), [`app/lib/keycloak.mjs`](../../../app/lib/keycloak.mjs), [`app/lib/session.mjs`](../../../app/lib/session.mjs), [`app/lib/csrf.mjs`](../../../app/lib/csrf.mjs) et [`app/lib/authz.mjs`](../../../app/lib/authz.mjs).

## Contrôles et limites techniques

- La bibliothèque `openid-client` prend en charge les primitives de protocole ; le projet ne réimplémente pas la cryptographie OIDC.
- Les scénarios de tests couvrent transactions, validation des jetons, session, CSRF, autorisation et cas négatifs. Plusieurs contrôles négatifs sont exercés avec des doubles et des objets de jeton synthétiques.
- La session est stockée dans une `Map` en mémoire : redémarrage du processus, réplication et disponibilité multi-instance ne sont pas traités.
- Les rôles sont copiés dans la session au moment de la connexion. La vérification de rôle à chaque requête sur `/api/notes` consulte cet état de session ; elle ne relit pas les droits Keycloak à chaque appel. Un retrait d’accès côté IdP ne doit donc pas être présenté comme propagé instantanément à une session active.
- Les paramètres de confiance/TLS de laboratoire sont limités à l’usage local décrit par le code. L’existence d’un flux fonctionnel n’est pas une revue de sécurité de production.

## Tests et preuves

Les pièces de S04 rapportent **22/22 tests réussis sur le poste**, avec une distinction entre intégration réelle et cas à doubles. Une preuve de poste rapporte une connexion réelle au Keycloak du banc. Elle est conservée sous [`S04-4-PREUVE-REEL-POSTE.txt`](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-REEL-POSTE.txt), avec le catalogue d’intégration et son [bilan](../../Sprints/Sprint-04/Livrables/S04-5-BILAN-RELAIS-S05.md).

Rejeu d’audit de la suite logique : **20 tests, 20 réussis, aucun échec ni saut**. Ce sous-ensemble ne comprend pas les deux vérifications d’intégration réelle identifiées dans le bilan. Il ne faut donc pas substituer le résultat du rejeu sandbox à la preuve poste.

Le bilan mentionne par ailleurs un problème de facturation GitHub Actions, workflow passé au déclenchement manuel et contrôles de protections de branche non établis. Le workflow actuellement lu est manuel (`workflow_dispatch`) ; aucune exécution distante automatique n’a été vérifiée pendant l’audit.

## Bilan S04

**Démontré dans le périmètre du labo :** intégration BFF/IdP et authentification, avec une preuve réelle de poste rapportée ; règles logiques de session, CSRF et autorisation testées.

**Non démontré :** persistance, haute disponibilité, révocation des sessions/jetons multi-cibles, propagation immédiate du retrait de rôle, application cliente réelle, déploiement, surveillance, politique de secrets et exploitation.

Sources : [contrat OIDC et modèle de menaces](../../Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md), [catalogue de tests](../../Sprints/Sprint-04/Livrables/S04-3-CATALOGUE-TESTS.md), [catalogue d’intégration](../../Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md), et [diagnostic CI](../../Sprints/Sprint-04/Livrables/S04-CI-DIAGNOSTIC-FACTURATION.md). Les dates postérieures au 3 novembre demandent la réserve de chronologie du guide 00.

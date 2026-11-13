# 04 — Sprint 04 : fédération OIDC, BFF et sessions

## En bref pour le décideur

S04 met en œuvre dans le laboratoire un serveur BFF qui connecte une application fictive à Keycloak par OIDC. Les essais ont progressé du contrat aux tests rouges, puis au code et au rejeu. La preuve transmise depuis le poste utilisateur rapporte une intégration Keycloak+BFF réelle réussie; la sandbox a séparément vérifié la logique avec des doubles et n’avait pas Docker pour l’intégration. La CI GitHub n’est pas démontrée comme exécutée avec succès : ses jobs ont d’abord été empêchés de démarrer par un blocage de facturation, puis les déclencheurs automatiques ont été retirés.

**Conclusion circonscrite :** le parcours nominal de laboratoire et plusieurs règles de session sont éprouvés dans les niveaux indiqués ci-dessous. Cela ne vaut ni déploiement, ni revue de sécurité complète, ni validation de production.

## Architecture et parcours expliqué

Un BFF (« backend for frontend ») est un serveur placé entre le navigateur et les services d’identité/API. Le navigateur reçoit un cookie de session opaque; le serveur garde les jetons OIDC et exécute les opérations sensibles. Dans ce labo, le navigateur ne reçoit pas directement les jetons d’accès.

1. `GET /auth/login` prépare une transaction de connexion avec `state`, `nonce` et un couple PKCE, puis redirige vers Keycloak.
2. Keycloak authentifie le compte fictif et retourne le navigateur au callback avec un code d’autorisation.
3. Le BFF échange ce code côté serveur et vérifie le résultat au moyen de `openid-client` (découverte OIDC, échange, validation du jeton d’identité/JWKS et des revendications attendues).
4. Le BFF crée une session serveur et remet un cookie opaque au navigateur. La session de ce labo est conservée en mémoire.
5. Les routes protégées vérifient la session; les mutations exigent un contrôle CSRF; la ressource fictive applique une autorisation fondée sur les rôles.

Sources de code : [`app/server.mjs`](../../../app/server.mjs), [`app/lib/oidc.mjs`](../../../app/lib/oidc.mjs), [`app/lib/keycloak.mjs`](../../../app/lib/keycloak.mjs), [`app/lib/session.mjs`](../../../app/lib/session.mjs), [`app/lib/csrf.mjs`](../../../app/lib/csrf.mjs), [`app/lib/authz.mjs`](../../../app/lib/authz.mjs). Le protocole est confié à `openid-client`; le projet ne prétend pas réinventer la cryptographie.

## Du contrat au comportement : historique test-first

Le contrat et le modèle de menaces précisent notamment l’URI de retour exacte, la protection contre rejeu, les validations du jeton, la session, CSRF et les contrôles d’accès ([contrat](../../Sprints/Sprint-04/Livrables/S04-2-CONTRAT-OIDC-MODELE-MENACES.md), [catalogue](../../Sprints/Sprint-04/Livrables/S04-3-CATALOGUE-TESTS.md)). Les tests ont précédé le BFF : les tests à doubles vérifiaient le comportement attendu alors que les modules applicatifs n’étaient pas encore présents.

La première preuve de rouge archivée rapporte **16 rouges fonctionnels attendus, 4 contrôles verts et 2 intégrations bloquées** sur 22 tests. Un incident de classification a été corrigé : sur le poste utilisateur, T01-reel avait été compté à tort rouge parce que le test vérifiait la disponibilité de Keycloak avant de vérifier que le BFF existait. Le banc était joignable, mais le BFF n’était pas implémenté; ce n’était donc pas un défaut de comportement observable de l’application. La précondition BFF est désormais vérifiée d’abord : absence du BFF = **BLOCKED**, et non rouge. Le rouge fonctionnel demeure couvert par les tests à doubles. Les assertions n’ont pas été affaiblies. La preuve corrigée précise aussi que le premier relevé poste avait 17 échecs, puis donne le retest corrigé **16 rouges / 4 verts / 2 bloqués**. Voir [preuve tests-first corrigée](../../Sprints/Sprint-04/Livrables/S04-3-PREUVE-TESTS-ROUGE.txt).

Après implémentation du BFF (`6ba12dd`), les mêmes assertions ont été rejouées sans affaiblissement. Résultats à ne pas confondre :

| Exécution | Résultat | Ce que cela établit |
|---|---:|---|
| Sandbox, après implémentation | **22 : 20 PASS, 0 FAIL, 2 SKIP/BLOCKED** | La logique à doubles et les contrôles passent. Les deux tests d’intégration réelle restent bloqués car Docker/banc manquent dans la sandbox. Source : [preuve sandbox](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt). |
| Poste utilisateur, rapport transmis | **22/22 PASS**, dont T01-reel et T09 | Le rapport déclare Keycloak+BFF réels au poste : connexion scriptée Code+PKCE avec compte fictif, session, accès à `/api/notes`, puis vérification journaux/arrêt. Ce n’est pas une exécution de la sandbox. Source : [preuve poste](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-REEL-POSTE.txt). |
| CI GitHub | **Aucun PASS CI établi** | Les runs observés ont échoué en 2–4 secondes, avec `steps: []`; l’annotation GitHub indique un blocage de facturation avant checkout. Plus tard, l’option D a retiré `push`/`pull_request` et conservé `workflow_dispatch`. Le workflow courant est donc manuel; aucune exécution manuelle réussie n’est consignée ici. Voir [diagnostic](../../Sprints/Sprint-04/Livrables/S04-CI-DIAGNOSTIC-FACTURATION.md), [workflow](../../../.github/workflows/ci.yml), commits `6b1c808` et `8a0198b`. |

Les cas négatifs fins de signature, issuer, audience, expiration et algorithme sont validés par doubles/objets synthétiques; ils ne sont pas des réponses négatives de Keycloak réel. L’indisponibilité IdP de T08 est également une panne **injectée**, pas une panne réelle. Cette limite fait partie du résultat, non une omission à compléter par supposition.

## Comprendre les mots du sprint

- **OIDC (OpenID Connect)** : couche d’identité construite sur OAuth 2.0. Elle permet au client de recevoir une preuve d’authentification/identité sous forme de jeton d’identité, avec un émetteur et un client destinataire attendus. Dans ce flux, Keycloak est le fournisseur d’identité; le BFF est le client.
- **Code + PKCE** : le navigateur reçoit un code temporaire; le BFF l’échange contre les jetons. PKCE ajoute un secret aléatoire propre à la transaction (`code_verifier`) et son empreinte (`code_challenge`), afin qu’un code intercepté seul ne suffise pas à l’échanger. `state` rattache le callback à la demande initiée; `nonce` lie le jeton d’identité à la transaction.
- **Cookie de session** : petit identifiant envoyé automatiquement par le navigateur. Ici il est opaque; les données/jetons restent côté serveur. `HttpOnly` empêche le JavaScript de le lire, `SameSite` réduit certains envois cross-site, et `Secure` est destiné au transport HTTPS. Ces attributs ne remplacent pas tous les contrôles CSRF.
- **CSRF** : attaque où un site tiers tente de faire envoyer au navigateur déjà connecté une requête indésirable. Le serveur exige un jeton CSRF valide pour une mutation. Un cookie de session correctement configuré aide, mais n’est pas à lui seul une preuve que toutes les routes sont protégées.
- **Sessions et jetons** : session BFF = état local du serveur associé au cookie; jeton d’accès = autorisation destinée à une API; jeton d’identité = preuve d’authentification destinée au client OIDC; jeton de renouvellement = moyen d’obtenir de nouveaux jetons selon la politique IdP. Ce sont des objets différents. Une session mémoire disparaît au redémarrage et n’offre pas de persistance multi-instance.
- **WebAuthn et UV** : WebAuthn est une cérémonie à clés publiques, généralement liée à un site via son origine et son RP ID; l’UV (« user verification ») signale que l’authentificateur a vérifié l’utilisateur localement, par exemple par PIN ou biométrie. S04 ne met pas en œuvre WebAuthn; ce sujet est repris en S05. Un indicateur UV ne prouve pas à lui seul une identité civile, une certification ou un AAL.
- **Révocation** : invalider un jeton ou une session est une opération distincte de retirer un rôle. La session S04 est volatile et les rôles sont copiés à la connexion; un changement côté IdP n’est donc pas automatiquement relu sur chaque requête active. S04 ne mesure ni ne démontre une révocation globale ou un délai de retrait.

Références normatives : [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html), [RFC 7636 — PKCE](https://www.rfc-editor.org/rfc/rfc7636), [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [W3C WebAuthn](https://www.w3.org/TR/webauthn-3/), [RFC 7009 — révocation OAuth](https://www.rfc-editor.org/rfc/rfc7009).

## Ce que je peux dire au directeur

> « Nous avons un BFF de laboratoire qui connecte un compte fictif à Keycloak avec OIDC Code+PKCE. Les règles logiques ont passé 20 tests sur 20 dans la sandbox; deux vérifications nécessitant le banc réel y étaient bloquées. Une preuve séparée transmise depuis le poste rapporte 22/22, incluant la connexion réelle au Keycloak de labo et le contrôle des journaux. La CI GitHub n’a pas donné de résultat vert : elle a été bloquée par la facturation et son déclenchement automatique a ensuite été désactivé. Rien de cela ne constitue une validation de production. »

## Ce que je dois absolument comprendre

1. Un PASS à double vérifie la logique exercée, pas que Keycloak ou l’infrastructure a réellement répondu. Le test d’intégration poste a une portée distincte et sa provenance est celle du rapport transmis.
2. « Authentifié » ne signifie pas « autorisé » : le BFF vérifie aussi les rôles pour la ressource. Et le rôle conservé dans une session peut rester inchangé après une mise à jour de l’IdP.
3. Le cookie n’est pas le jeton OIDC; CSRF reste nécessaire pour les mutations. Les jetons côté serveur réduisent leur exposition au navigateur, mais ne prouvent pas à eux seuls une sécurité globale.
4. La session en mémoire, l’absence de révocation mesurée, les doubles négatifs et la CI bloquée sont des limites explicites à communiquer, pas des détails à effacer.

## Bilan et limites

**Établi :** implémentation BFF de laboratoire, tests logiques rejoués sans modification, et rapport de poste faisant état d’une intégration nominale Keycloak réelle. **Non établi :** exécution réussie de la CI, persistance/haute disponibilité, retrait instantané des rôles, révocation globale, résilience, déploiement, conformité ou sécurité de production.

Sources complémentaires : [bilan S04.5](../../Sprints/Sprint-04/Livrables/S04-5-BILAN-RELAIS-S05.md), [catalogue d’intégration](../../Sprints/Sprint-04/Livrables/S04-4-CATALOGUE-INTEGRATION.md). Les dates portées par les preuves sont conservées comme dates déclarées; leur relation à la date de référence de cette session reste à réconcilier, conformément au [guide chronologique](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--reserve-majeure-de-provenance).

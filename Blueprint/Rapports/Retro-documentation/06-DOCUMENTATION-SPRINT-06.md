# 06 — Sprint 06 : retrait, révocation et mesure du dernier accès

## En bref pour le décideur — S06 n’est pas réalisé

S06 définit un protocole pour mesurer combien de temps certains accès peuvent rester utilisables après déconnexion, retrait de rôle, suspension ou révocation. Le contrat et les tests-first existent en tant qu’artefacts. En revanche, les modules d’implémentation attendus sous `app/lib/lifecycle/` sont absents; le banc local et les dépendances étaient indisponibles au précheck; aucun compte cible n’a été créé ou vérifié; **aucune mesure t0–t4 ni opération réelle n’a été exécutée dans cette passe**. Le sous-sprint S06.4 est **BLOCKED**, et S06.5 est un bilan provisoire/incomplet, non une clôture du sprint.

La preuve archivée S06.3 rapporte 67 cas (26 PASS, 31 rouges fonctionnels, 10 SKIP), mais son horodatage porté est le 9 novembre 2026 alors que le précheck indique le 3 novembre comme date de session faisant autorité. Le précheck juge cette chronologie incohérente et ne valide pas l’artefact comme preuve temporelle dans cette passe. Ces compteurs sont donc décrits comme **résultat inscrit dans un artefact**, pas comme test rejoué/confirmé ici.

## Ce que le contrat voulait mesurer

Le mandat et les décisions S06.2 visent un laboratoire synthétique sur localhost, compte fictif dédié `revoke-target.lab`, suspension réversible, retrait de rôle et traitement de sessions/jetons. Les comptes S05 et l’administrateur sont exclus. Une panne provoquée n’est pas autorisée par l’extension de mandat consignée; aucune panne ne devait être simulée.

Les cibles sont séparées :

- **C1 — session BFF** : la session locale conservée côté serveur.
- **C3 — IdP (Keycloak)** : compte/session d’identité et opérations de cycle de vie côté fournisseur.
- **C4 — `/api/notes`** : conséquence observable de C1, pas une cible indépendante.
- Les jetons d’accès et de renouvellement sont suivis selon leur comportement propre; ils ne sont pas assimilés à la session BFF.

Le contrat prévoit des transitions (logout BFF, retrait de rôle, suspension, révocation de refresh token, rejeu de cookie, réactivation) et un protocole d’horodatage serveur. Il ne fixe **aucun seuil d’acceptation a priori** : il faut mesurer avant de proposer un délai-cible. Une cible non observée reste **INCONNU**, jamais « réussite »; une cible indisponible par précondition manquante est **BLOCKED**, pas un refus fonctionnel. Voir [décisions et contrat](../../Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md).

## Tests-first : artefact et limites de preuve

Le catalogue prévoit des tests avant implémentation, et la preuve initiale archivée donne les compteurs suivants : **67 tests, 26 pass, 31 fail, 10 skipped**. Les 31 échecs y sont attribués à l’absence des cinq modules `measure.mjs`, `order.mjs`, `revocation.mjs`, `suspension.mjs` et `withdrawal.mjs`; l’artefact indique zéro `MODULE_NOT_FOUND` de harness et classe le rouge comme comportement manquant. Il indique aussi que les tests sont des doubles/logique pure et qu’aucun composant réel n’a démarré. Source : [preuve rouge S06.3](../../Sprints/Sprint-06/Livrables/S06-3-PREUVE-ROUGE-INITIAL.txt), [catalogue](../../Sprints/Sprint-06/Livrables/S06-3-CATALOGUE-TESTS.md).

**Qualification indispensable :** ces nombres et l’attribution sont ceux écrits dans le fichier de preuve; son horodatage déclaré `2026-11-09T12:43:18Z` est postérieur à la date faisant autorité portée par le précheck (`2026-11-03`). Il n’est pas permis de résoudre cette discordance par une hypothèse. Le précheck refuse de valider l’artefact comme preuve temporelle. Les tests n’ont pas été rejoués dans le précheck de cette rétrospective : dépendances, banc et modules manquaient. Le document de bilan S06.5 maintient donc l’anomalie comme **à réconcilier**.

Même si le rouge décrit est correctement attribué dans l’artefact, il signale des comportements non implémentés; il ne signifie pas qu’un compte réel a continué d’accéder, qu’un jeton a résisté à une révocation, ou qu’un IdP a échoué. Les tests n’établissent aucun délai réel.

## Précheck S06.4 : pourquoi BLOCKED

Le [précheck](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt) consigne, en lecture seule :

- Node v22.22.3 présent, mais `app/node_modules` absent;
- Docker et Podman absents;
- aucun service PostgreSQL sur `127.0.0.1:5433`, Keycloak sur `:8080`, ni BFF/API sur `:3000` ou `:3001`;
- modules `app/lib/lifecycle/` attendus absents;
- compte `revoke-target.lab` non créé/vérifiable dans cet environnement;
- test-first archivé avec la discordance de date décrite ci-dessus.

Conséquence : S06.4 **BLOCKED par préconditions cumulatives**, et non FAIL de révocation. Le précheck précise qu’aucune installation npm, exécution applicative, requête, création/suspension de compte, retrait de rôle, révocation ou manipulation de cookie/jeton n’a eu lieu. **Aucune panne n’a été provoquée.** Le plan de mesures t0–t4 n’a donc pas été exécuté.

| Élément visé | Observation effective dans le précheck | Statut à rapporter |
|---|---|---|
| C1 — session BFF | aucune session observée, aucun test d’accès/rejeu | **INCONNU / NON EXÉCUTÉ** |
| C3 — IdP | Keycloak non disponible; aucun compte cible observé | **INCONNU / BLOCKED** |
| C4 — `/api/notes` | API non démarrée; aucune requête envoyée | **INCONNU / NON EXÉCUTÉ** |
| Access/refresh tokens | aucun jeton manipulé ou observé | **INCONNU / NON EXÉCUTÉ** |
| t0–t4 / délai par cible | aucun horodatage de mesure ni sonde | **NON MESURÉ** |
| Modules lifecycle | absents | comportement S06 **NON IMPLÉMENTÉ** dans le checkout observé |

Le [bilan S06.5](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-5-BILAN-RELAIS-PROVISOIRE.md) confirme : **S06 incomplet, S06.4 BLOCKED, critères de sortie non atteints, aucun PASS global**.

## Sessions, jetons et révocation — modèle mental

Le code antérieur S04 et le contrat S06 séparent plusieurs objets. Le contrat indique : session BFF et instantané des rôles conservés en mémoire; jetons stockés côté serveur; session IdP gérée par Keycloak. Le contrat décrit les effets attendus d’actions, mais ces effets n’ont pas été mesurés par S06.

- **OIDC** : protocole d’identité entre le BFF (client) et Keycloak (fournisseur d’identité). Le jeton d’identité sert au client pour comprendre le résultat d’authentification; ce n’est pas la session du navigateur.
- **PKCE** : protection du retour Code+PKCE de S04 par un vérificateur temporaire et son challenge. Elle protège l’échange du code; elle n’implémente pas la révocation et ne dit pas combien de temps un accès survit.
- **Cookie / CSRF** : le cookie opaque associe le navigateur à une session BFF; les informations d’authentification restent côté serveur. CSRF est le risque qu’une requête déclenchée depuis un autre site profite de l’envoi automatique du cookie; un jeton CSRF est requis sur les mutations. Cela protège les actions contre certaines requêtes forgées, mais n’invalide pas une session.
- **Session BFF** : état local du backend (par exemple session + rôles) qui peut continuer à autoriser des requêtes tant qu’il existe et que la politique le permet. Dans S04, le stockage est une `Map` en mémoire et les rôles sont copiés lors de la connexion; le contrat note qu’un retrait côté IdP ne change pas automatiquement cet instantané.
- **Jeton d’accès** : credential présenté à une API; s’il est autonome, il peut rester valide jusqu’à expiration même après certaines actions d’IdP, selon la configuration et la vérification de l’API. **Refresh token** : permet potentiellement d’obtenir de nouveaux jetons; sa révocation empêche un renouvellement si l’IdP l’applique, mais n’efface pas nécessairement un access token déjà délivré.
- **Révocation** : demande d’invalidation d’un jeton ou d’une session sur une portée déterminée. Révoquer un refresh token, supprimer une session BFF, fermer une session IdP et retirer un rôle sont des opérations différentes; chacune exige sa propre observation. « Révoqué » ne signifie pas automatiquement que toutes les copies, caches et sessions ont disparu à l’instant même.
- **WebAuthn / UV** : WebAuthn est une cérémonie cryptographique à clé publique liée à l’origine et au RP ID. UV (« user verification ») rapporte une vérification locale par l’authentificateur. La capture S05.8 d’enrôlement virtuel n’est pas une preuve de révocation de sessions ou de jetons; S06 ne l’a pas mesurée.

Références de protocole et bonnes pratiques : [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html), [RFC 7636 — PKCE](https://www.rfc-editor.org/rfc/rfc7636), [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [RFC 7009 — OAuth Token Revocation](https://www.rfc-editor.org/rfc/rfc7009), [W3C WebAuthn](https://www.w3.org/TR/webauthn-3/).

## Ce que je peux dire au directeur

> « S06 n’a pas mesuré la révocation. Le contrat et des tests-first sont archivés, mais l’implémentation lifecycle est absente et le précheck a bloqué l’exécution : pas de Keycloak, base ou API disponible, pas de compte cible vérifié, pas de dépendances applicatives. Aucun t0–t4, délai, suspension, retrait de rôle ni révocation n’a été réalisé. Une preuve rouge archivée rapporte 67 tests, mais sa date portée est incohérente avec la date de session faisant autorité; je la conserve comme artefact à réconcilier, pas comme résultat confirmé dans cette passe. »

## Ce que je dois absolument comprendre

1. **BLOCKED n’est pas FAIL et n’est pas PASS.** Les préconditions manquantes arrêtent l’essai avant que le système puisse répondre. Aucun résultat de révocation ne peut en être déduit.
2. **Le contrat n’est pas une mesure.** Les seuils, intervalles de sonde et cibles décrivent un protocole futur. Sans événements horodatés réels, aucun délai t0–t4 n’existe.
3. **Les compteurs S06.3 sont non réconciliés temporellement.** On peut rapporter ce que l’artefact affirme, en précisant qu’il n’a pas été validé comme preuve temporelle au précheck; ne pas le présenter comme une nouvelle exécution.
4. **Session, cookie, jetons et rôle sont distincts.** La suppression d’un cookie, la suppression d’une session, le retrait d’un rôle et la révocation de jetons ne sont pas interchangeables. Le traitement doit être observé par cible.
5. **Aucun effet attendu ne doit être raconté comme effectif.** La fenêtre de vie d’un access token, l’invalidation d’un refresh token et l’accès résiduel à l’API sont des questions ouvertes jusqu’à un essai autorisé et mesuré.
6. **Les limites d’autorisation demeurent.** La panne provoquée n’est pas autorisée; comptes S05/admin et toute cible réelle restent hors périmètre. Le mandat localhost ne justifie aucune extension vers la production.

## Conditions de reprise sans anticiper le résultat

Avant une éventuelle reprise : réconcilier l’horodatage de la preuve test-first; fournir un environnement de laboratoire autorisé et accessible; résoudre la disponibilité des dépendances sans dépasser les limites réseau; vérifier le compte synthétique dédié; puis refaire le précheck. Les assertions devraient être rejouées sans affaiblissement avant l’intégration, et les observations consignées séparément par cible. Toute panne provoquée exige une autorisation distincte. Aucune de ces étapes n’est affirmée comme accomplie ici.

Sources principales : [S06.1 mandat](../../Sprints/Sprint-06/Livrables/S06-1-FICHE-MANDAT-PREREQUIS.md), [S06.2 contrat](../../Sprints/Sprint-06/Livrables/S06-2-DECISIONS-CONTRAT-MESURE.md), [S06.3 preuve archivée](../../Sprints/Sprint-06/Livrables/S06-3-PREUVE-ROUGE-INITIAL.txt), [S06.4 précheck](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt), [S06.5 bilan provisoire](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-5-BILAN-RELAIS-PROVISOIRE.md). Les dates sont rapportées telles qu’écrites dans les artefacts; leur chronologie réelle demeure à réconcilier, voir [guide 00](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--reserve-majeure-de-provenance).

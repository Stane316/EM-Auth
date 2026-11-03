# P07 — Sessions, jetons et fédération
**Version :** 0.1 | **Statut :** RESEARCH | **Date :** 28-10-2026  
Dépendances : [P04 menaces](THREAT_MODEL.md) · [P05 méthodes](AUTHENTICATION_METHODS.md) · [P06 cycle de vie](IDENTITY_LIFECYCLE.md) · [P03 données](../01-DISCOVERY/LEGAL_ASSESSMENT.md). [Plan de mesure et tests](SESSION_REVOCATION_TESTS.md) · [Sources J07-01–J07-12](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p07) · [bilan](../00-GOVERNANCE/P07_PHASE_REPORT.md).

**Cadre :** scénario B2B hypothétique avec une application web intégrable ; IdP, RP, protocole, jetons, topologie, utilisateurs, seuils et disponibilité inconnus. OIDC/OAuth et SAML sont des **branches conditionnelles**, pas des choix. Pas de test, PoC, essai de révocation, compatibilité fournisseur ou accord client réalisé ; durées d'essai ci-dessous non contractuelles et aucune conformité NIST revendiquée. Les références sont normes techniques dans leur champ ou recommandations, pas lois béninoises automatiques. Tout accès/donnée réelle reste soumis aux portes P03 et aux autorisations appropriées.

## 1. Modèle et propriétés à ne pas confondre
```text
Utilisateur + navigateur -- session RP --> Application (RP) -- autorisation métier --> Ressource
          |                                   |
          +-- session IdP --> IdP/OP ou AS <--+ échange d'assertion ou code si fédération
                                               +-- éventuellement accès API via jeton --> API/RS
```

| Objet / détenteur | Fonction / frontière | Fin et limite |
|---|---|---|
| Session **IdP/OP** | L'IdP reconnaît une authentification antérieure sur son navigateur ; propriété de l'IdP. | Sa fin ne détruit pas automatiquement une session RP existante. |
| Session **RP** | L'application associe un navigateur à un état authentifié et vérifie ses propres droits. | La suppression du cookie côté navigateur ne suffit pas ; invalider côté serveur et toutes répliques concernées. |
| Code d'autorisation si OAuth/OIDC | Artefact de courte durée et à usage unique échangé par le client au token endpoint. | Code ≠ session ; PKCE et liaison à la requête à vérifier. |
| **ID token** OIDC si retenu | Assertion d'authentification de l'OP destinée au client RP, pas jeton d'autorisation API. | Son expiration borne son acceptation comme assertion, **pas automatiquement** la session RP déjà créée. |
| **Access token** si API | Autorisation limitée à une ressource et action ; bearer utilisable par qui le détient. | Peut survivre à la session RP/IdP et ne prouve pas présence actuelle de l'utilisateur. |
| **Refresh token** si émis | Permet au client de demander de nouveaux jetons à l'AS ; jamais destiné à l'API métier. | Peut survivre à la déconnexion si politique ne le révoque pas ; rotation/lien et durée à définir. |
| Assertion SAML si retenue | Déclaration utilisée par le service provider (SP) dans le profil applicable. | Expiration assertion et session SP sont distinctes ; le logout exige intégration et mesures réelles. |

La suppression d'un facteur P06 n'invalide pas nécessairement sessions et jetons. La suspension d'identité, un départ, une compromission, un changement de droits et un logout sont des événements différents ; leurs effets doivent être définis et vérifiés séparément.

## 2. États et sémantique d'expiration
**Session RP** : `NON_AUTHENTIFIÉ → ACTIVE → RÉAUTHENTIFICATION_REQUISE → ACTIVE ou TERMINÉE` ; `ACTIVE → RÉVOQUÉE` sur événement applicable ; expiration/inactivité, logout et révocation conduisent à refuser les requêtes protégées selon la politique du RP. Une nouvelle session exige authentification conforme, vérification du compte actif et droits actuels. La session IdP possède ses propres états et temporisations.

- **Inactivité** : temps depuis dernière action considérée comme activité utilisateur légitime ; définir précisément les événements qui la prolongent. Un simple rafraîchissement en arrière-plan ne doit pas maintenir indéfiniment une session abandonnée.
- **Durée depuis authentification / réauthentification** : borne après laquelle une véritable réauthentification est nécessaire, même si active. Une réauthentification réussie peut relancer cette borne selon politique ; elle ne doit pas être remise à zéro par un simple refresh technique ou une assertion obtenue silencieusement.
- **Plafond de session continue** éventuellement distinct : durée depuis création initiale de la session, même en cas de réauthentification ; option de politique supplémentaire à définir selon cas. Ne pas confondre avec la limite NIST depuis dernière réauthentification.
- **Action sensible** : exiger un niveau et une fraîcheur d'authentification adaptés ; l'IdP encore actif peut émettre une assertion silencieuse sans nouvelle preuve utilisateur. Si OIDC retenu, étudier `max_age`, `auth_time` et mécanismes de réauthentification/`acr` selon profil ; le RP valide la fraîcheur et la méthode réellement obtenue, pas seulement le paramètre demandé. Si information absente ou non fiable, ne pas affirmer que le step-up a réussi.
- Pour les opérations en cours, définir l'instant d'évaluation et le comportement d'annulation/reprise ; expiration d'un écran ne garantit pas interruption d'un traitement déjà autorisé. Sauvegarde du travail et avertissement doivent éviter toute fuite sur poste partagé.

### Durées de travail, exemples explicites non validés
NIST SP 800-63B-4 suggère dans son cadre AAL2 un délai global depuis authentification/réauthentification d'au plus **24 h** et une inactivité d'au plus **1 h** (SHOULD), et à AAL3 au plus **12 h** (SHALL), inactivité **15 min** (SHOULD). Ces valeurs sont des références techniques américaines, non niveau attribué au projet ni obligations locales ; elles ne fixent ni durée d'access token ni SLA de révocation.

| Paramètre | Exemple de laboratoire à comparer, non engagement | Raison et limites / mesure |
|---|---|---|
| Session RP utilisateur ordinaire sur poste individuel | **30 min d'inactivité ; 8 h depuis dernière authentification forte** | Plus court que repère AAL2 1 h/24 h ; sécurité/confort à tester, pas d'assertion AAL. Expiration côté serveur et renouvellement réellement authentifié. |
| Session RP privilégiée ou poste partagé | **15 min d'inactivité ; 4 h depuis dernière authentification forte** | Exposition plus forte ; tester gêne, conservation de travail, step-up et poste partagé. Éventuel plafond continu distinct à décider. |
| Access token hypothétique | **5 min** de validité maximale d'essai | Borne un JWT autonome seulement si pas de renouvellement après retrait, expiration vérifiée et horloges maîtrisées ; un token volé reste utilisable durant cette période. |
| Cache d'introspection hypothétique | **0 seconde pour action sensible**, comparer **30 secondes** pour action ordinaire | Plus de fraîcheur versus disponibilité et charge ; ne jamais dépasser `exp`, tenir compte de propagation, panne et d'autres caches. Aucun délai effectif garanti. |
| Refresh token hypothétique | **Désactivé par défaut dans le prototype** ; si besoin démontré, comparer **8 h max** et **30 min d'inactivité**, rotation ou liaison | Éviter extension non maîtrisée ; ces chiffres ne garantissent ni re-auth forte ni révocation du jeton d'accès existant ; tester charge et UX. |

Ces profils **sont des valeurs d'expérimentation**, pas des objectifs approuvés ou des paramètres imposés à un IdP. Chaque choix est à vérifier avec criticité, applications, appareils et mesures ; raccourcir la durée peut augmenter demandes d'accès, coût support et contournements. Avant pilote, propriétaire fixe limites et exceptions justifiées, après test et examen légal/contractuel ; éviter d'attribuer une valeur observée inexistante.

## 3. Comparaison des stratégies de session et révocation
| Option | Sécurité / effets | Disponibilité, coût et condition d'invalidation |
|---|---|---|
| Session RP avec état serveur, cookie opaque | Invalidation serveur possible si toutes instances respectent le même état ; cookie compromis utilisable avant invalidation. Protéger stockage et CSRF/XSS. | État partagé ou cohérence et reprise à opérer ; invalider si une instance ou cache continue d'accepter une session révoquée. |
| Jeton opaque + introspection | API demande état à AS ; contrôle `active` et audience/autorisations selon réponses/profil ; cache peut retarder retrait. | Dépendance réseau et charge à chaque requête selon cache, credentials du RS à protéger ; invalider si AS ne reflète pas le retrait ou si fenêtre mesurée excède besoin. |
| JWT access token autonome court | Validation locale, moins d'aller-retours ; signature valide ne prouve ni état actuel du compte ni absence de révocation ; exposition jusqu'à expiration sauf autre contrôle. | Moins de dépendance immédiate, coût de clés/horloges ; invalider si retrait exigé plus tôt que la borne effectivement vérifiée, si refresh encore actif ou si API n'applique pas contrôle additionnel. |
| JWT + contrôle d'état ou événement | Peut réduire temps résiduel si les RS consomment et confirment les changements ; l'événement perdu ou cache périmé change la borne. | Distribution, résilience, stockage, réconciliation et surveillance ; invalider si perte/panne non détectée ou si propagation non démontrée. |
| Jeton lié à un émetteur (DPoP ou mTLS) | Réduit le rejeu du jeton seul par un tiers si AS, client et RS vérifient la preuve ; n'est pas une révocation ni protection contre malware/XSS pilotant client. | Gestion des clés, anti-rejeu, support proxy et compatibilité à évaluer ; invalider si RS accepte en bearer ou si preuve/binding absente. |
| Navigateur + backend intermédiaire (BFF) | Peut maintenir jetons côté serveur et limiter leur exposition directe au JavaScript ; cookie demeure exploitable par requêtes XSS et nécessite protection CSRF. | Infrastructure serveur, stockage, sécurité et exploitation supplémentaires ; pas de garantie automatique, RFC 10017 vise clients OAuth navigateur. |

**DEC-11 RECOMMANDÉ** : conserver l'existant comme baseline ; pour l'étude d'une application web intégrable, privilégier une session RP avec contrôle serveur et des jetons non exposés au navigateur lorsqu'un backend le permet ; comparer introspection et JWT courts avec les mécanismes d'état nécessaires pour le délai réel. Pas de choix produit ou protocole. Invalider un scénario si l'application ne peut terminer ses propres sessions, si sa révocation dépasse l'exigence approuvée ou si contournement existe ; ne pas annoncer « révocation immédiate » sur la seule base d'un endpoint.

## 4. Événements et portée attendue — à confirmer par client
| Événement | Effets candidats | Particularités / erreur à éviter |
|---|---|---|
| Déconnexion locale volontaire | Invalider la session RP courante côté serveur, effacer cookie ; informer clairement de la portée. | Session IdP et autres RP peuvent rester ouvertes ; même navigateur peut être reconnecté silencieusement sauf politique. |
| Déconnexion globale demandée | Local d'abord ; si possible notifier IdP et RPs, révoquer les grants/refresh associés selon intention et politique ; suivre confirmations. | Un message émis ou une redirection ne prouvent pas toutes sessions fermées ; noter succès/échec par cible. |
| Inactivité ou limite de réauthentification | Fermer session RP et demander preuve fraîche ; contrôle métier et protection des données après reprise. | Un IdP toujours actif peut réémettre sans réauth ; RP doit vérifier `auth_time`/politique si OIDC. |
| Départ/désactivation | Refuser nouvelles authentifications ; retrait droits, sessions IdP/RP, refresh et accès API selon chaîne P06 ; vérifier les applications et comptes locaux. | Différence ordre administratif, prise en compte IdP et refus effectif de chaque cible. |
| Perte de facteur / suspicion | Suspendre moyen, examiner et révoquer les sessions et grants selon risque ; capacité d'urgence P06. | Révocation d'un facteur ne signifie pas automatiquement rejet de cookies et tokens existants. |
| Changement de droits | Appliquer retrait côté application/API, invalider ou réévaluer états et claims selon propagation ; empêcher usage des anciennes autorisations. | Un JWT statique peut conserver anciens rôles jusqu'à expiration ou contrôle d'état. |
| Compromission clé de signature ou fournisseur | Isoler, évaluer attestations émises, rotation/révocation de clés et cache JWKS, sessions et grants, communication incident P03. | Rotation de clé seule n'efface pas toutes sessions déjà créées ; cache et choix de trust doivent être mesurés. |

## 5. Délai de retrait : mesure et limites
Pour chaque ressource et chemin : `t0` = ordre autorisé horodaté, `t1` = décision/révocation acceptée à la source, `t2` = prise en compte IdP/AS, `t3` = première observation d'un refus **durable** sur RP/API, `t4` = réconciliation des cibles. Mesurer `t3 − t0` pour départ (P06) et `t3 − t2` pour propagation technique ; indiquer horloges, précision, cadence d'essai, toutes répliques et sessions parallèles. Un seul 401 isolé ne prouve pas refus durable : vérifier les autres nœuds, caches, routes, session RP et refresh ; si cible injoignable, résultat **INCONNU/EN ÉCHEC**, pas zéro.

Pour un JWT validé **uniquement localement**, dernier usage possible approximatif jusqu'à `exp + tolérance d'horloge` après émission ; fenêtre résiduelle à partir de `t2` dépend de `exp − t2`, du skew et de la configuration. Un token renouvelé juste avant la révocation peut allonger l'exposition ; un refresh toujours actif ou un RP qui crée des sessions indépendantes peut empêcher de borner par TTL. Pour introspection : cache positif, propagation AS, cache intermédiaire et politique en panne influencent la fenêtre ; ne pas additionner des chiffres comme garantie sans bornes vérifiées. Réessais, réplication asynchrone ou panne peuvent rendre la borne inconnue. La mesure de refus est par chemin, et la borne totale est la plus tardive des cibles applicables.

**Panne d'introspection ou état incertain :** recommander défaut sécurisé : refuser ou suspendre les nouvelles décisions protégées sensibles si validité/vérification ne peut être établie, afficher indisponibilité, journaliser et escalader ; une politique de cache borné éventuelle pour un usage ordinaire n'est envisageable qu'après analyse et approbation du risque, sans dépasser expiration et sans renouveler un cache périmé silencieusement. Sessions établies, opérations en cours et secours ont chacun leur politique documentée ; aucune authentification hors ligne promise. En cas d'échec de logout, maintenir localement la session terminée, marquer autres cibles **non confirmées**, réessayer de façon bornée et alerter ; ne pas rétablir l'accès local.

## 6. Profils conditionnels de fédération
### 6.1 OIDC / OAuth, si retenus
- Utiliser flux code et **PKCE S256** pour les clients étudiés, protection CSRF et liaison de transaction ; RFC 9700 impose PKCE aux clients publics et le recommande aux confidentiels. URI de redirection exactes, sans redirection ouverte, HTTPS ; ne pas utiliser le grant mot de passe et éviter l'implicite selon RFC 9700. Décision de support conditionnelle.
- RP vérifie ID token selon OIDC Core : signature et clés de l'émetteur de confiance, `iss` exact, audience incluant son client, `azp` si applicable, `exp`/temps et `nonce` quand envoyé ; appliquer les autres règles du flux retenu. Mapper identité par `(iss, sub)`, pas e-mail seul. Exiger `auth_time` quand `max_age` ou politique de fraîcheur le requiert ; vérifier valeurs d'`acr`/`amr` réellement contractées, elles ne prouvent pas seules une classification universelle.
- API vérifie **access token** selon son profil, émetteur, signature ou introspection, audience, portée, dates et autorisation par ressource/action ; ne jamais accepter un ID token comme access token. JWT signé n'est pas chiffré par défaut : minimiser claims et ne pas y déposer de secrets ou données superflues.
- Refresh émis seulement si nécessaire ; le serveur lie client et grant, protège au repos/transit, fixe limite d'inactivité et maximum selon politique. RFC 9700 : pour clients publics, rotation **ou** liaison à l'émetteur pour détection de rejeu ; pour clients confidentiels, liaison au client et authentification applicables, rotation/liaison supplémentaires selon risque. Si rotation, gérer course multi-onglets, réponse perdue, erreur/rejeu, famille et suspension/re-auth sans masquer une attaque ; tester cas d'usage simultanés.
- RFC 7009 : réception HTTP 200 peut signifier jeton déjà invalide ; réponse 200 ne démontre pas propagation sur toutes APIs. Réponse 503 : considérer jeton potentiellement encore valide et réessayer selon politique. Cascades refresh/access dépendent du serveur ; valider la politique effective et chaque RS.
- Logout OIDC **RP-initiated** demande à l'OP de terminer une session ; front-channel dépend navigateur ; **back-channel** dépend de la joignabilité et de l'implémentation du RP, pas garantie universelle. Si back-channel retenu, vérifier Logout Token signé : algorithme accepté, `iss`, `aud`, `iat`, `exp`, `events`, `sub` ou `sid`, absence de `nonce`, selon errata 1 ; anti-rejeu `jti` comme défense supplémentaire et traitement idempotent à tester. Corréler `sid` à l'émetteur, ne pas confondre tokens. Échec de livraison et réconciliation à surveiller ; une confirmation RP ne prouve pas le retrait dans une API séparée.

### 6.2 SAML, si retenu
Valider métadonnées de confiance et certificat, signature sur élément effectivement consommé, émetteur, destinataire/audience, dates, `InResponseTo` selon profil, identifiant anti-rejeu et contexte ; protection contre XML signature wrapping par bibliothèque maintenue et configuration. Étudier `SessionIndex` et protocole Single Logout du profil réellement supporté, signatures et réponses partielles. OASIS indique que les échanges via navigateur peuvent être interrompus : ne pas promettre un logout global même avec SLO. Tester SP/IdP, sessions, erreurs et horloges ; aucun support SAML présumé.

### 6.3 Cookies, secrets et clés
Cookie de session opaque aléatoire, `Secure`, `HttpOnly`, domaine/chemin minimal, `SameSite` adapté et protection CSRF adéquate ; préférer préfixe `__Host-` si architecture compatible. Rotation après authentification et élévation, invalidation serveur sur fin ; empêcher fixation, fuites de session et secrets en URL ou logs. Ces attributs ne bloquent pas l'exécution d'actions via XSS, ni toutes variantes CSRF. Isoler et renouveler clés ; ne pas accepter algorithme ou clé choisis arbitrairement par le jeton, `none` refusé pour profils signés ; tester rotation et cache JWKS. Éviter dépendance à entêtes non fiables pour issuer ou origines.

## 7. Exigences, preuves et passage
| ID | Besoin → menace P04 / contrôle | Essai et critère à démontrer |
|---|---|---|
| ST-01 | TH03/14 : session RP sûre et expiration côté serveur | STT-01/02 : fixation refusée, expiration et déconnexion locale effectivement refusées, cookie et CSRF vérifiés. |
| ST-02 | TH03/09 : départ et retrait effectif sur RP/API | STT-03/04 : mesure par cible et tous nœuds, comparaison seuil client futur, échec non masqué. |
| ST-03 | TH05/06 : intégrité de fédération et fraîcheur | STT-05/06/07 : signature, type, issuer/audience, anti-rejeu, `auth_time` ou profil SAML vérifiés ; cas invalides rejetés. |
| ST-04 | TH03/09 : limiter renouvellement et rejeu | STT-08/09 : rotation ou liaison selon client, course et réponse perdue, aucun refresh après révocation selon politique. |
| ST-05 | TH10/20 : absence de contournement pendant panne | STT-10/11 : état incertain, cache, panne IdP/RS et logout partiel gérés selon politique documentée. |
| ST-06 | TH12/13 : secrets et clés protégés | STT-12/13 : aucune valeur sensible dans journaux ; rotation, clé inconnue et perte de confiance gérées. |
| ST-07 | TH03 : éviter rejeu de jeton seul si liaison utilisée | STT-14 : preuve absente, autre clé ou preuve rejouée refusée ; XSS reste risque résiduel. |

**Clôture P07 :** documentaire seulement. Avant pilote, fixer limites par rôle et ressource, propriétaire, protocole et moyens réellement disponibles ; exécuter le [plan STT](SESSION_REVOCATION_TESTS.md) sur application véritable avec autorisations et portes P03, traiter échecs et obtenir acceptation responsable. P08–P11 comparent intégration, infrastructure et TCO ; P14/P18 tracent résultats et risques ; les recherches peuvent continuer sans approbation intermédiaire. Aucun critère n'est réputé réussi.

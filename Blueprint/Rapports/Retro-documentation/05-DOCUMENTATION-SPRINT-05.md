# 05 — Sprint 05 : MFA, WebAuthn et récupération

## En bref pour le décideur

S05 ajoute au laboratoire des parcours fictifs d’enrôlement WebAuthn, d’action sensible, de récupération et de retrait logique de facteur. La progression est documentée : politique/contrat → tests-first rouges → implémentation → rejeu des mêmes assertions → essais HTTP et corrections → rectification de la preuve navigateur. Les doubles et les essais HTTP ont vérifié des règles logiques; une capture ultérieure rapporte une cérémonie d’enrôlement WebAuthn réussie avec authentificateur virtuel et UV obtenue. L’action sensible positive et le refus OTP seul en navigateur restent non capturés. Les rôles de support sont simulés : l’indépendance de deux humains n’est pas démontrée.

**Conclusion circonscrite :** un parcours d’enrôlement de laboratoire est capturé; ce n’est ni une validation MFA universelle, ni une preuve d’appareil physique, ni une approbation de production.

## Architecture et parcours

Les décisions de politique sont dans [`app/lib/mfa/`](../../../app/lib/mfa/); les écrans/routes dans [`app/lab/s05-lab.mjs`](../../../app/lab/s05-lab.mjs). Le serveur s’appuie sur `@simplewebauthn/server`; le navigateur utilise le client servi localement. La cryptographie WebAuthn n’est pas réimplémentée par le projet. Les parcours principaux sont :

1. **Enrôlement :** invitation temporaire, à usage unique et liée à un compte fictif; challenge WebAuthn; vérification de l’origine, du RP ID, du challenge et du résultat d’authentificateur.
2. **Action sensible :** politique de preuve fraîche et de vérification utilisateur; OTP seul est insuffisant selon la règle testée.
3. **Récupération :** ouverture de dossier, décisions de preuve et rôles d’initiateur/approbateur; changement de rôle via l’interface est un sélecteur de simulation, pas une connexion d’opérateur.
4. **Retrait :** retrait logique du facteur dans le laboratoire. Il ne signifie pas déconnexion globale ni révocation de sessions ou de jetons.

Le flux OIDC/BFF S04 existe en amont; S05 n’en fait pas une preuve d’indépendance humaine ou de révocation.

## Progression des preuves et corrections

### 1. Contrat et tests avant implémentation

La politique précise les niveaux d’action, la fraîcheur, l’exigence UV, les invitations et les garde-fous ([mandat](../../Sprints/Sprint-05/Livrables/S05-1-FICHE-MANDAT-PREREQUIS.md), [politique/parcours](../../Sprints/Sprint-05/Livrables/S05-2-POLITIQUE-ET-PARCOURS.md)). Le catalogue établit **51 tests**. Avant le code, la preuve sandbox rapporte 15 PASS de préconditions/contrat/héritage S04, **30 rouges fonctionnels** car les comportements S05 manquaient, et **6 SKIP** pour des niveaux non exécutés. Aucun crash de harness n’a été constaté dans cette preuve. Un PASS de contrat vérifie ici la cohérence des décisions/fixtures, pas une cérémonie en fonctionnement. Voir [preuve tests-first](../../Sprints/Sprint-05/Livrables/S05-3-PREUVE-TESTS-SANDBOX.txt).

### 2. Implémentation, rejeu et essais HTTP

Les modules de décision, la cérémonie, les écrans du labo et le banc HTTP ont été implémentés. Les mêmes assertions ont ensuite été rejouées : **45 PASS, 0 FAIL, 6 SKIP** sur 51; les 30 rouges sont devenus verts sans modifier les tests. Les suites S04 ont également été rejouées dans la sandbox : **20 PASS, 0 FAIL, 2 SKIP/BLOCKED** (les deux vérifications d’intégration réelle restaient bloquées faute de banc dans cet environnement). Le rapport S05 consigne par ailleurs **10/10 essais HTTP de laboratoire conformes**.

Une rectification de logique concerne R5 : avec habilitations mutuellement exclusives, le contrôle d’habilitation se déclenchait avant celui d’auto-approbation et rendait inaccessible le refus plus précis attendu. Le contrôle d’auto-approbation a été placé en premier. Le refus de sécurité n’a pas été retiré; c’est son ordre/message qui a été corrigé. Un message de contrat supplémentaire a été ajouté; les assertions existantes n’ont pas été affaiblies. Sources : [rapport d’essais et rectification](../../Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md), [preuve HTTP](../../Sprints/Sprint-05/Livrables/S05-4-PREUVE-HTTP-SANDBOX.txt), [rejeu sandbox](../../Sprints/Sprint-05/Livrables/S05-4-PREUVE-REJEU-SANDBOX.txt).

### 3. Rectification des preuves navigateur

- Le rapport d’essais initial indique que le navigateur/authentificateur n’était pas encore exécuté dans la sandbox. Des premières déclarations opérateur ont ensuite été confrontées aux captures reçues.
- La rectification S05.7 classe l’enrôlement B0ter **BLOCKED** (`NotAllowedError` / authentificateur virtuel non effectif sur l’onglet). Il s’agit d’un blocage de précondition de cérémonie, pas d’un échec métier prouvant un refus correct.
- La capture ultérieure S05.8 montre l’écran de laboratoire et le panneau WebAuthn DevTools : `ENROL_OK`, `UV obtenue : true`, RP ID `localhost`, origine `http://localhost:3000`, UV exigée, authentificateur virtuel `ctap2/internal`, un credential et compteur de signature 1. Le bilan qualifie **l’enrôlement uniquement** de conforme/capturé. La capture est une pièce fournie par l’opérateur, non une exécution navigateur rejouée par la sandbox.

Voir [rectification S05.7](../../Sprints/Sprint-05/Livrables/S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md), [levée ciblée S05.8](../../Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md) et [capture](../../Sprints/Sprint-05/Livrables/S05-8-CAPTURE-B0TER-ENROL-OK.png). S05.8 laisse explicitement à capturer l’action sensible positive et le refus OTP seul en navigateur. La capture n’établit pas l’usage d’un authentificateur physique, une résistance générale au phishing, un AAL, une conformité ou l’accessibilité.

## Simulation, rôles et indépendance humaine

Les essais HTTP matérialisent des états/sessions de laboratoire et vérifient notamment les refus de mauvais approbateur, auto-approbation, même compte sous deux sessions, preuve indépendante manquante et OTP seul. Cela établit le comportement du code face aux cas testés. Le sélecteur de rôle de support, toutefois, n’authentifie pas la personne choisissant le rôle. Les comptes sont synthétiques; les rôles sont simulés par un opérateur unique selon les pièces. Donc : **règles logiques de double contrôle testées, deux humains distincts et indépendants non prouvés**.

WebAuthn n’est pas non plus une approbation humaine indépendante : il s’agit d’une cérémonie cryptographique entre un site et un authentificateur. L’UV observée est un drapeau renvoyé par l’authentificateur; la preuve enregistrée ne révèle pas et ne permet pas de conclure une biométrie ou une identité civile.

## Comprendre les mots du sprint

- **OIDC** : OpenID Connect permet à une application d’obtenir du fournisseur d’identité une preuve d’authentification. En S04, le BFF échange le code et garde les jetons côté serveur. S05 réutilise l’application de labo; cela ne transforme pas les rôles simulés en identités d’opérateurs.
- **PKCE** : protection du flux OIDC/OAuth par un vérificateur secret temporaire et son challenge dérivé. Le code d’autorisation seul ne doit pas permettre à un intercepteur de conclure l’échange. PKCE protège la transaction, pas contre toute compromission du poste ou de l’application.
- **Cookie et CSRF** : le navigateur envoie automatiquement le cookie de session; le BFF garde l’état correspondant. `HttpOnly`, `SameSite` et `Secure` sont des attributs utiles, pas une autorisation. CSRF est la tentative d’utiliser cette envoi automatique pour provoquer une action; le serveur doit contrôler un jeton CSRF sur les mutations. Les tests S05 héritent de ces règles S04.
- **WebAuthn** : le site émet un défi; un authentificateur produit une réponse liée au site (origine/RP ID) avec une paire de clés. L’application vérifie le défi et les données cryptographiques. Une capture de cérémonie virtuelle réussie ne démontre pas une compatibilité matérielle générale ou une certification.
- **UV (User Verification)** : indicateur que l’authentificateur a effectué une vérification locale de l’utilisateur selon sa configuration (p. ex. PIN/biométrie). Dans la preuve S05.8, le serveur affiche `UV obtenue : true`; cela satisfait le critère de cette cérémonie, mais ne prouve pas qui est la personne, quel geste exact a été fait, ni un niveau AAL.
- **Session et jetons** : session = état serveur associé au cookie; jeton d’accès = jeton destiné à une API; jeton d’identité OIDC = assertions d’identité pour le client; jeton de renouvellement = permet potentiellement d’obtenir de nouveaux jetons. Le retrait d’un facteur n’invalide pas automatiquement ces objets.
- **Révocation** : opération d’invalidation d’une session ou d’un jeton; portée et délai dépendent du système. Retirer un credential WebAuthn local ne prouve pas que toutes les sessions, jetons et copies synchronisées sont invalidés. C’est pourquoi la révocation générale demeure hors S05 et non démontrée.

Références : [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html), [RFC 7636 — PKCE](https://www.rfc-editor.org/rfc/rfc7636), [W3C WebAuthn](https://www.w3.org/TR/webauthn-3/), [OWASP CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [RFC 7009 — révocation OAuth](https://www.rfc-editor.org/rfc/rfc7009).

## Ce que je peux dire au directeur

> « Le laboratoire a passé 45 tests logiques sur 51; six niveaux restent explicitement ignorés ou non exécutés dans ce rejeu. Dix essais HTTP ont été conformes. Une capture ultérieure établit un enrôlement WebAuthn avec authentificateur virtuel et UV obtenue. L’action sensible positive et le refus OTP seul restent sans capture navigateur, et les rôles d’approbation sont simulés : nous n’avons pas prouvé que deux personnes distinctes ont agi. Ce n’est ni une MFA validée sur tous les appareils ni une autorisation de production. »

## Ce que je dois absolument comprendre

1. **Un résultat de test n’a qu’un périmètre.** Les doubles valident des règles logiques; l’essai HTTP vérifie l’application de labo; la capture WebAuthn prouve seulement la cérémonie visible et ses champs. Aucun de ces niveaux ne remplace les autres.
2. **`UV=true` ne signifie pas “identité humaine prouvée”.** Cela indique une vérification locale par l’authentificateur, pas l’identité civile, l’indépendance d’un approbateur ou une certification AAL.
3. **La simulation de rôles ne vaut pas double contrôle humain.** Deux comptes/sessions ou deux rôles dans l’interface peuvent être manipulés par une seule personne.
4. **Le retrait d’un facteur n’est pas une révocation de session/jeton.** Une session BFF, un jeton d’accès et un facteur ont des cycles de vie distincts; S05 n’a pas mesuré leur invalidation générale.
5. **Les limites résiduelles restent visibles :** navigateur action sensible et OTP seul non capturés; matériel physique, accessibilité, conformité et résistance adverse générale non démontrés.

## Bilan S05

**Établi dans le laboratoire :** implémentation et rejeu des tests sans modification, 10/10 essais HTTP déclarés, cérémonie d’enrôlement virtuelle capturée avec UV vraie. **À ne pas affirmer :** authentificateur physique, deux humains indépendants, action sensible/OTP seul capturés dans le navigateur, révocation globale, AAL/conformité ou production.

Les livrables portent des dates déclarées (dont 5–9 novembre); leur chronologie réelle par rapport à la date de référence de session du 3 novembre demeure à réconcilier, sans réécriture par supposition. Voir [bilan S05.5](../../Sprints/Sprint-05/Livrables/S05-5-BILAN-RELAIS-S06.md) et [réserve du guide 00](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--réserve-majeure-de-provenance).

# R01-B — Matrice documentaire des surfaces du laboratoire

**Date :** 2026-11-03 UTC
**Scénario :** `EMAUTH-SYNTH-WEB-01` (laboratoire synthétique; aucune RP cliente autonome n’est qualifiée)
**Commit inspecté :** `58f5993d2a6bf03b5a5a65d699e8b9fa8ff9c470`
**Méthode :** inspection statique des handlers Express et fichiers de configuration; aucune exploration d’hôte réel, aucun scan, aucune requête HTTP exhaustive.
**Résultat :** 25 handlers route/méthode explicites repérés : 7 dans `app/server.mjs`, 18 dans `app/lab/s05-lab.mjs`.

## 1. Limite de couverture — lire avant la matrice

Cette matrice décrit uniquement les routes que le code du checkout courant enregistre. Elle ne décrit pas une application métier cliente, un reverse proxy, un ingress, un déploiement, un hôte public, ni l’ensemble des chemins qui pourraient exister hors du dépôt. **EMAUTH-SYNTH-WEB-01 n’est pas présentée comme entièrement protégée.** Les chemins non observés, méthodes non déclarées et routes d’une future RP sont explicitement `INCONNU` / hors couverture.

Pour toutes les lignes, le propriétaire produit / applicatif et owner technique d’EM AUTH est **le porteur, selon sa déclaration du 2026-11-03** (référence : `R01A/CADRAGE-CIBLE-R01-A-2026-11-03.md`, §10–11). Le code ne contient pas d’attribution de propriétaire différente ou nominative par endpoint. Par conséquent, le **responsable de route individuel** reste `NON SPÉCIFIÉ`; le porteur est le owner agrégé déclaré du produit/laboratoire, pas une preuve d’affectation ou de revue indépendante pour chaque route.

`Connu` signifie « handler déclaré dans le code lu », non « couverture de sécurité vérifiée ». Les indications d’accès ci-dessous proviennent de conditions visibles dans le handler; elles ne représentent pas une preuve de test de chaque route. `/lab` est un simulateur MFA avec un cookie de rôle fictif distinct de la session OIDC du BFF.

## 2. Routes du BFF dans `app/server.mjs`

| Méthode | Chemin | Fonction observée / contrôle visible | Statut de couverture et propriétaire | Source datée |
|---|---|---|---|---|
| GET | `/` | Page d’état du laboratoire; lit la session BFF si présente, sinon affiche le lien de connexion. | Route connue, page publique; ne protège aucune ressource par elle-même. Owner de route distinct : non spécifié. | `app/server.mjs` L114–126; owner agrégé : porteur déclaré. |
| GET | `/auth/login` | Démarre une transaction OIDC, pose le cookie de liaison navigateur, redirige vers l’IdP; erreur de dépendance/configuration annoncée en 503. | Point d’entrée volontairement public; comportement OIDC réel non démontré dans cet inventaire. Hors toute promesse d’intégration cliente. | `app/server.mjs` L128–146; owner agrégé : porteur déclaré. |
| GET | `/auth/callback` | Vérifie le chemin de callback configuré, state et liaison navigateur; consomme la transaction à usage unique avant échange de code. | Endpoint de protocole public mais conditionné à une transaction valide; requête directe sans état correspondant renvoie 400 selon le handler. Test HTTP ciblé de callback existant, avec adaptateurs OIDC simulés. | `app/server.mjs` L148–198; `app/tests/07-http-security-boundaries.test.mjs`; owner agrégé : porteur déclaré. |
| POST | `/auth/logout` | Si une session BFF existe, exige un jeton CSRF; supprime cette session locale et redirige. Sans session, efface le cookie et redirige. | Endpoint connu; le logout est local à cette session et ne démontre pas la déconnexion de l’IdP/autres RP. | `app/server.mjs` L200–210; owner agrégé : porteur déclaré. |
| GET | `/api/csrf` | Exige une session authentifiée BFF; renvoie 401 sinon, et un jeton CSRF de cette session sinon. | Route connue, session requise; aucun test de couverture client ou d’intégration distante déduit ici. | `app/server.mjs` L212–220; owner agrégé : porteur déclaré. |
| GET | `/api/notes` | Appelle `canAccess` pour `/api/notes`/`read`; 401 sans session, 403 si authentifié mais non autorisé; renvoie deux notes fictives au rôle `reader`. | Seule ressource BFF explicitement soumise à la politique `reader` observée; ressource fictive, pas RP autonome ni toute la surface protégée. | `app/server.mjs` L222–231; `app/lib/authz.mjs` L1–41; `app/fixtures/users.json`; owner agrégé : porteur déclaré. |
| POST | `/api/notes` | Exige session + jeton CSRF, puis `canAccess` pour l’action `write`; rôle `writer` requis. | Route connue; refus si CSRF invalide/absent ou rôle manquant. Réponse de succès est une mutation fictive, pas une intégration de notes réelle. | `app/server.mjs` L233–246; `app/lib/authz.mjs` L1–41; owner agrégé : porteur déclaré. |

## 3. Routes du laboratoire MFA dans `app/lab/s05-lab.mjs`

| Méthode | Chemin | Fonction observée / contrôle visible | Statut de couverture et propriétaire | Source datée |
|---|---|---|---|---|
| GET | `/lab` | Page d’accueil et sélecteur de comptes/roles fictifs. | Accessible sans authentification; le sélecteur est explicitement une simulation, pas une preuve d’identité. Hors couverture d’authentification réelle. | `app/lab/s05-lab.mjs` L92–112; owner agrégé : porteur déclaré. |
| POST | `/lab/session/ouvrir` | Crée une session `emauth_lab_sid` à partir d’un compte sélectionné; aucune session préalable ni CSRF n’est exigée. | **Chemin direct non maîtrisé pour une frontière d’authentification réelle; explicitement HORS COUVERTURE.** L’ouverture de rôle est volontairement simulée et ne doit jamais être présentée comme connexion sécurisée. | `app/lab/s05-lab.mjs` L114–128; owner agrégé : porteur déclaré. |
| POST | `/lab/session/fermer` | Ferme la session fictive après contrôle CSRF puis efface son cookie. | Route connue et protégée par le CSRF de la session synthétique; ne révoque pas la session BFF OIDC ni les sessions globales. | `app/lab/s05-lab.mjs` L130–141; owner agrégé : porteur déclaré. |
| GET | `/lab/enrolement` | Sans cookie fictif, affiche une instruction; avec session fictive, génère une invitation locale de deux minutes et la page WebAuthn. | Page directement accessible; la création d’invitation est conditionnée à la session simulée. Aucun statut de protection client ne s’en déduit. | `app/lab/s05-lab.mjs` L143–161; owner agrégé : porteur déclaré. |
| POST | `/lab/api/enrolment/options` | Vérifie la session fictive et le CSRF, puis crée des options WebAuthn. | Refus 403 sans session/CSRF; API de laboratoire seulement. | `app/lab/s05-lab.mjs` L163–168; owner agrégé : porteur déclaré. |
| POST | `/lab/api/enrolment/verify` | Vérifie session/CSRF, résultat WebAuthn et invitation liée au sujet avant l’enregistrement fictif du facteur. | Refus 403 sans session/CSRF; la cérémonie peut être réelle dans un navigateur, mais la route reste dans le laboratoire et l’intégration cliente n’est pas démontrée. | `app/lab/s05-lab.mjs` L170–201; owner agrégé : porteur déclaré. |
| GET | `/lab/action-sensible` | Affiche la page de l’action sensible; sans session, montre l’instruction de sélection d’un compte. | Présentation accessible sans authentification réelle; le contrôle de l’action se trouve dans les POST distincts. | `app/lab/s05-lab.mjs` L203–215; owner agrégé : porteur déclaré. |
| POST | `/lab/api/action/options` | Exige session fictive + CSRF; produit un challenge WebAuthn d’authentification. | API du laboratoire; aucun effet sur une ressource métier réelle. | `app/lab/s05-lab.mjs` L217–221; owner agrégé : porteur déclaré. |
| POST | `/lab/api/action/verify` | Exige session fictive + CSRF; vérifie la cérémonie et décide l’action synthétique `data.export`. | API du laboratoire; preuve WebAuthn et décision restent liées à la simulation, aucune AAL n’est attribuée. | `app/lab/s05-lab.mjs` L223–244; owner agrégé : porteur déclaré. |
| POST | `/lab/api/action/otp-only` | Exige session fictive + CSRF puis teste le refus d’OTP seul pour l’action sensible. | API de refus synthétique; ne prouve pas un contrôle dans une RP réelle. | `app/lab/s05-lab.mjs` L246–255; owner agrégé : porteur déclaré. |
| GET | `/lab/support/ouvrir` | Affiche la page de récupération; sans rôle fictif, affiche une instruction. | Route de présentation directe; l’acteur est un sélecteur fictif, sans authentification opérateur réelle. | `app/lab/s05-lab.mjs` L257–280; owner agrégé : porteur déclaré. |
| POST | `/lab/support/ouvrir` | Exige session fictive + CSRF; appelle la logique de récupération sur comptes/canaux fictifs et peut simuler un échec de notification. | API de démonstration uniquement; l’indépendance humaine et le canal réel ne sont pas démontrés. | `app/lab/s05-lab.mjs` L282–306; owner agrégé : porteur déclaré. |
| GET | `/lab/support/approuver` | Affiche la page d’approbation; le contenu présente les références de dossiers disponibles si la session simulée existe. | Page directement adressable; rôles de support simulés, séparation humaine non démontrée. | `app/lab/s05-lab.mjs` L308–322; owner agrégé : porteur déclaré. |
| POST | `/lab/support/approuver` | Exige session fictive + CSRF; appelle la logique d’approbation synthétique. | API locale simulée; journal indique explicitement que l’indépendance humaine n’est pas prouvée. | `app/lab/s05-lab.mjs` L324–338; owner agrégé : porteur déclaré. |
| POST | `/lab/facteur/retirer` | Exige session fictive + CSRF; retire les credentials de la cérémonie en mémoire. | Mutation locale du laboratoire seulement; le code précise que les sessions ne sont pas révoquées. | `app/lab/s05-lab.mjs` L340–354; owner agrégé : porteur déclaré. |
| GET | `/lab/journal` | Affiche les 60 derniers événements conservés en mémoire; le handler n’impose pas de session. Les événements sont aussi ajoutés à un fichier de journal local par la fonction `log`. | **Accès direct sans authentification; HORS COUVERTURE.** Les entrées sont censées être synthétiques; aucune exposition publique n’est autorisée ou évaluée. | `app/lab/s05-lab.mjs` L44–48, L356–362; owner agrégé : porteur déclaré. |
| GET | `/lab/vendor/simplewebauthn.js` | Sert le bundle navigateur local; répond 503 si le fichier de dépendance est absent. | Ressource statique du laboratoire, accessible directement; pas une ressource métier à protéger démontrée. | `app/lab/s05-lab.mjs` L364–371; owner agrégé : porteur déclaré. |
| GET | `/lab/client.js` | Sert le JavaScript de client WebAuthn du laboratoire. | Ressource statique du laboratoire, accessible directement; pas une preuve de routes de RP. | `app/lab/s05-lab.mjs` L373–375; owner agrégé : porteur déclaré. |

## 4. Écarts, chemins directs et inconnues déclarés hors couverture

Les points suivants sont consignés comme non couverts, non vérifiés ou inconnus; ils ne doivent pas être décrits comme protégés :

1. **`POST /lab/session/ouvrir`** : sélection de rôle fictif accessible sans authentification/CSRF; mécanisme de simulation uniquement.
2. **`GET /lab/journal`** : handler sans exigence de session; renvoie des événements fictifs locaux. Aucun claim d’accès restreint.
3. **Toutes les routes `/lab/*`** : écrans et API de laboratoire; même les POST munis d’un cookie/CSRF fictif ne constituent pas des routes d’application cliente réelle.
4. **Toute route/chemin hors des 25 déclarations ci-dessus**, tout autre verbe HTTP, toute route paramétrée ou réécrite par proxy, tout alias, sous-domaine, port ou ingress : `INCONNU` et hors couverture. Aucun proxy, routeur frontal ou configuration de déploiement n’a été identifié dans le périmètre inspecté.
5. **Routes non déclarées :** aucun handler `app.use('*')`, wildcard, middleware catch-all ou politique explicite de réponse 404 n’a été observé après les déclarations. Le comportement effectif de toutes les combinaisons chemin/verbe non reconnues n’a pas été sondé; il demeure hors couverture de cette revue statique.
6. **Méthodes implicites Express (HEAD/OPTIONS)** : elles ne figurent pas comme handlers déclarés dans l’inventaire; leur réponse n’a pas été vérifiée ici. Ne pas les assimiler à des règles de protection.
7. `app/fixtures/s05-routes.json` est une carte synthétique de **7 écrans**, pas un registre exhaustif d’API. Elle omet la plupart des handlers `/lab/api/*`, les deux ressources JavaScript et les endpoints BFF; elle ne peut servir seule de preuve de complétude.
8. Le serveur de laboratoire écoute `127.0.0.1` par défaut, mais `EMAUTH_HOST` peut le remplacer (`app/server.mjs` L251–266). Aucune configuration d’exposition alternative n’a été examinée ou testée; l’override ne vaut pas autorisation de l’exposer.

## 5. Résultat pour AC-US001-02

L’observable documentaire demandé est traité pour le scénario délimité : deux routes directes sans contrôle d’authentification réel (`POST /lab/session/ouvrir` et `GET /lab/journal`) sont explicitement déclarées hors couverture, et le laboratoire n’est pas présenté comme une application entièrement protégée.

Cependant, cette revue statique n’est pas une approbation indépendante d’un inventaire de cible, ne couvre pas une application cliente réelle et ne vérifie pas les chemins d’un ingress. **AC-US001-02 reste `NON EXÉCUTÉ` au registre canonique et `NON ACCEPTÉ`; aucun registre canonique ni texte d’AC n’est modifié.** Le résultat de R01-B est une matrice locale, synthétique et bornée, pas un verdict d’acceptation.

## 6. Sources et preuve

- `app/server.mjs` (handlers BFF et binding localhost), version inspectée au commit indiqué en tête.
- `app/lab/s05-lab.mjs` (handlers MFA/support et journal du labo).
- `app/lib/authz.mjs` et `app/fixtures/users.json` (politique limitée à `/api/notes`).
- `app/fixtures/s05-routes.json` (carte d’écrans synthétique; non exhaustive, voir §4).
- `app/README.md` (description du niveau laboratoire et tests).
- `Docs/Implementations/IMP-01-scope-data-governance/R01/R01A/RAPPORT-EXECUTION-R01-A-2026-11-03.md` (scénario, owner agrégé et limites R01-A).

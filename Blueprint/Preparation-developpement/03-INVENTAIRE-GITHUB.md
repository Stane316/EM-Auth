# Inventaire raisonné des dépôts GitHub

Consultation publique et métadonnées API le 4 novembre 2026. Dates ci-dessous = dernier `pushed_at` API observé, **pas** date de dernière version stable ni engagement de maintenance. `Non archivé` = indicateur GitHub, non garantie de support. Les licences SPDX indiquées par l'API décrivent le dépôt, pas tous ses composants et données ; examiner le texte, les sous-dossiers, avis et dépendances à la version choisie. Les structures ou exemples mentionnés ont été observés sur pages publiques ; aucun dépôt n'a été cloné, exécuté ou audité exhaustivement. Les statuts de réutilisation restent conditionnels.

## 1. Keycloak — IdP déjà retenu

- **URL :** https://github.com/keycloak/keycloak ; docs https://www.keycloak.org/documentation ; Java ; Apache-2.0 ; non archivé ; push 2026-11-03.
- **Objet/architecture :** serveur IAM Java, modules serveur, documentation et `testsuite`, OIDC et WebAuthn. Déploiement officiel en conteneur, base relationnelle ; compatibilité familles à la [source officielle](https://www.keycloak.org/server/supported-configurations).
- **Rôle EM Auth :** composant IdP du banc S03 puis fournisseur d'identité S04–S06. Réutilisation du logiciel **déjà retenue** par V3, sous réserve d'un patch et digest vérifiés, du mandat et des licences transitives. Pas d'ajout d'un second IdP.
- **Tests/maturité/risques :** tests upstream présents dans l'arbre, non inspectés dans leur ensemble et non exécutés ici ; maintenance visible, disponibilité, durcissement, contrôle des accès et restauration non démontrés pour notre configuration. Configuration `start-dev` et mots de passe d'exemples ne sont pas une configuration cible.

## 2. Keycloak Quickstarts — intégration et serveur ressource

- **URL :** https://github.com/keycloak/keycloak-quickstarts ; [Node ressource](https://github.com/keycloak/keycloak-quickstarts/tree/main/nodejs/resource-server), [code](https://github.com/keycloak/keycloak-quickstarts/blob/main/nodejs/resource-server/app.js), [manifeste](https://github.com/keycloak/keycloak-quickstarts/blob/main/nodejs/resource-server/package.json). Java/JS ; Apache-2.0 ; non archivé ; push 2026-10-27.
- **Objet/structure :** exemples `js/spa`, `nodejs/resource-server`, `proxy`, `spring`, `extension` ; le serveur Node montre des routes publiques et protégées par rôle avec middleware ; présence d'un dossier `test` et scripts de création/suppression de realm, non exécutés.
- **Constat concret :** le manifeste observé utilise Express `^4.18.2` et `keycloak-connect`, alors que V3 retient Express 5 et `openid-client` 6 ; le README montre un démarrage dev et password grant. **INSPIRATION**, pas installation/copie du projet ; analyser route par route avec contrôles d'objet, MFA et négatifs propres. Licences Apache : conserver notices en cas de réutilisation autorisée.

## 3. openid-client — client OIDC retenu

- **URL :** https://github.com/panva/openid-client ; [OIDC exemple](https://github.com/panva/openid-client/blob/main/examples/oidc.ts), [manifeste](https://github.com/panva/openid-client/blob/main/package.json). TypeScript/ESM ; MIT ; non archivé ; push 2026-11-02.
- **Architecture :** découverte, Code+PKCE, échange et validation via bibliothèques ; sous-arbres `examples`, `test`, `conformance`. Dépendances `jose` et `oauth4webapi` observées sur `main`, à confirmer au tag installé. Le manifeste `main` indique 6.8.9 ; **ce n'est pas une preuve de version publiée ni d'un choix de patch**.
- **Évaluation :** bibliothèque retenue V3, compatible en principe avec Node 24 sous réserve du tag et tests. Exemple OIDC montre génération/stockage de verifier et nonce, mais contient affichage de jetons et stratégie conditionnelle de nonce ; adapter au profil strict et au BFF, sans exposer de secrets. Couverture des tests upstream non mesurée ; vérifier avis et licences transitives.

## 4. express-session — candidat, pas décision

- **URL :** https://github.com/expressjs/session ; [documentation](https://expressjs.com/en/resources/middleware/session/). JavaScript ; MIT ; non archivé ; push 2026-10-08.
- **Objet :** middleware Express conservant un identifiant côté cookie et l'état côté serveur. Arbres `session` et `test`, tests non exécutés. Dépendances du tag à vérifier.
- **Intégration candidate :** S04 session BFF ; étudier option de magasin externe, rotation, expiration, TLS, CSRF, révoquer et panne. `MemoryStore` par défaut est explicitement non adapté à production ; ne pas supposer qu'il est durable ni qu'un store précis est déjà retenu. Alternatives : autre middleware compatible ou solution minimale dûment justifiée ; coût, exploitation et tests restent à établir.

## 5. jose — candidat pour API ressource

- **URL :** https://github.com/panva/jose ; TypeScript ; MIT ; non archivé ; push 2026-11-02.
- **Objet :** opérations JOSE, JWT et JWKS ; dossiers `src`, `test`, `docs`, `cookbook`. Présente un ensemble de tests upstream, non rejoués. `openid-client` le déclare comme dépendance de sa branche courante ; ceci n'est pas une autorisation de l'importer comme dépendance directe.
- **Utilité :** étudier la validation côté ressource des signatures, algorithmes, issuer, audience, temps et rotation JWKS dans S04. **Candidat**, pas décision ; comparer à la fonctionnalité et aux API disponibles dans la version retenue, politique JWKS et gestion des erreurs. Une signature valide ne vaut pas droit sur un objet.

## 6. Playwright — tests E2E retenus

- **URL :** https://github.com/microsoft/playwright ; [doc](https://playwright.dev/docs/auth). TypeScript ; Apache-2.0 ; non archivé ; push 2026-11-03.
- **Objet :** automatisation navigateur et isolation de contextes ; tests Playwright décrits upstream, non exécutés. Famille retenue par V3, version et navigateurs à vérifier sur machine autorisée.
- **Utilité :** S04 flux réel, S05 authentificateur virtuel possible et S09 E2E ; protéger fichiers `storageState`, cookies et traces. Un navigateur automatisé et authentificateur virtuel ne démontrent ni vraie clé physique ni acceptabilité humaine.

## 7. Testcontainers Node — alternative expérimentale

- **URL :** https://github.com/testcontainers/testcontainers-node ; [doc](https://node.testcontainers.org/). TypeScript ; MIT ; non archivé ; push 2026-11-02.
- **Objet :** instances de services jetables à partir de conteneurs ; `packages` et `docs`, tests mentionnés dans le projet. Potentiellement utile S03/S04 pour tests réels isolés.
- **Classification :** candidat facultatif à comparer avec Compose V3, pas un remplacement imposé. Moteur conteneurs, images, RAM et droits inconnus ; contrôle impératif des volumes et de leur suppression, téléchargements et licences. Aucun gain temporel mesuré.

## 8. Faker — générateur facultatif

- **URL :** https://github.com/faker-js/faker ; [licence](https://github.com/faker-js/faker/blob/next/LICENSE). TypeScript ; non archivé ; push 2026-11-03.
- **Objet :** génération/seed de données, dossiers `src`, `test`, `docs`. Le README indique MIT ; l'API GitHub renvoie `NOASSERTION` et le fichier LICENSE contient des notices MIT historiques multiples : vérifier l'ensemble à la version choisie.
- **Classement :** facultatif S03, à écarter si fixtures manuelles suffisent. Une identité plausible peut correspondre à une personne réelle ; éviter envoi, noms réels et addresses hors domaine réservé. Seed reproductible jamais utilisée pour des secrets cryptographiques. Aucune métrique de gain.

## 9. csams/oauth2-example — exemple proche mais incompatible en l'état

- **URL :** https://github.com/csams/oauth2-example ; [serveur](https://github.com/csams/oauth2-example/blob/main/backend.py), [dépendances](https://github.com/csams/oauth2-example/blob/main/requirements.txt). Python/Flask/PyJWT ; non archivé ; push 2025-08-21 ; **licence non détectée par l'API**, aucune permission de copie supposée.
- **Architecture :** Keycloak, client confidentiel `frontend`, service `backend` ressource, `realm-data`, `scripts`, `data.json`, templates. Le code vérifie une audience et un rôle ; le README précise que l'exemple utilise le stockage de session côté client, expose les jetons, et des secrets/données de démo en mode dev. Le fichier de dépendances est figé sur un ensemble daté de 2024.
- **Utilité :** inspiration conceptuelle pour séparation RP/ressource et analyse d'écarts ; pas un BFF Express, pas de preuve de validation issuer par le code lu, pas de stockage de session conforme à V3, pas de tests complets observés. Ne pas copier ou utiliser comme service. La licence et la qualité de maintenance exigent une vérification particulière.

## 10. fake-oidc — exemple de double à ne pas confondre avec IdP réel

- **URL :** https://github.com/bradenrayhorn/fake-oidc ; Go ; MIT ; non archivé ; push 2025-06-14.
- **Objet :** petit serveur faux OIDC en mémoire pour développement, avec dossier `oidc`, `go.mod` et code. README déclare tout redirect accepté et n'importe quel utilisateur ; aucun résultat de test validé ici.
- **Classement :** **à éviter comme preuve de sécurité ou remplaçant Keycloak**. Son principe illustre qu'un double peut répondre positivement à des scénarios qui devraient échouer. Si un double particulier est requis pour jetons invalides, rechercher une autre option puis l'isoler et qualifier son comportement ; ne jamais exposer cet exemple.

## 11. SimpleWebAuthn — documentation et expérience, pas nouvel IdP

- **URL :** https://github.com/MasterKale/SimpleWebAuthn ; [discussion tests](https://github.com/MasterKale/SimpleWebAuthn/discussions/678). TypeScript ; MIT ; non archivé ; push 2026-10-28.
- **Objet :** bibliothèques browser/server WebAuthn ; discussion illustrant un authentificateur virtuel via Playwright/CDP. Structure et tests non audités exhaustivement ; les fragments communautaires ne constituent pas une validation officielle de notre configuration.
- **Classement :** **inspiration et piste de test** S05. Keycloak assure déjà l'IdP ; ne pas ajouter une bibliothèque serveur WebAuthn concurrente sans nécessité, analyse et décision. Le virtuel ne démontre pas les appareils humains réels.

## 12. OWASP ASVS — référentiel, pas dépendance exécutable

- **URL :** https://github.com/OWASP/ASVS ; HTML/données documentaires ; CC-BY-SA-4.0 selon GitHub ; non archivé ; push 2026-10-29.
- **Objet :** exigences de vérification sécurité ; utile pour compléter matrice REQ↔test et plan de revue. Documentation et fichiers présents, contenu et versions à figer avant reproduction ; licence et partage à l'identique à examiner au cas par cas.
- **Classification :** **référence théorique** S02/S04/S07 ; ne pas déclarer certification ou couverture totale. Pas de données d'entraînement.

## 13. Vérifications transversales encore nécessaires

La popularité ou présence d'un répertoire `test` ne prouve pas sa qualité. Avant toute réutilisation effective : identifier version/tag et fichiers ; vérifier licence et notices, gouvernance et sécurité de la distribution, provenance et dépendances ; analyser compatibilité Node/Express et moteur, maintenance, coût, aspects juridiques et risque de retrait ; réaliser seulement les essais autorisés, sur données fictives, et qualifier les résultats. Aucun dépôt ou code tiers n'a été copié dans EM Auth lors de cette mission.

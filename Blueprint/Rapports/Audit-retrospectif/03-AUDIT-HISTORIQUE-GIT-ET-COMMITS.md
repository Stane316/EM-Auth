# 03 — Audit de l’historique Git et des changements

## 1. Refs, lignée et limites de provenance

Constats produits par commandes Git en lecture seule :

- Branche de session : `arena/b6e9d1a0-em-auth`, HEAD `219b91a1144187fe805148507ae6321127bc6e03`.
- Pointe distante de cette branche : `af107127bd01a76bf715e562a73772bd86609f84` (12 novembre 2026 déclaré).
- `origin/main` : `a80a47855277ae851679790b56d7e640c7e9b41d` (8 novembre 2026 déclaré).
- `git merge-base origin/main origin/arena/b6e9d1a0-em-auth` ne renvoie aucun commit; les deux pointes sont des commits-racines différents dans le graphe observé. `origin/main..origin/arena/...` compte 54 commits, dont la racine de travail `219b91a`; la comparaison HEAD local→pointe distante est 0/53 commits.
- La lignée de travail est linéaire dans les refs visibles : **0 merge commit** parmi les commits inspectés. `git branch -a` ne montre que branche locale/remote de travail, `main`, `origin/main` et `origin/HEAD`; aucune branche `develop` n’est visible dans ce checkout.
- Le rapport technique de dépôt (commit `d5a8614`) affirme un historique de 47 commits sur la branche de travail et `develop` à jour au 8 novembre; cet instantané précède les ajouts S05.6–S06.4 et ne correspond pas au graphe distant courant à 54 commits. Il cite aussi des branches/documentations (`develop`, Preparation-developpement, DRI) absentes du workspace/refs de cette session.

**Conséquence :** l’audit peut décrire les objets et diffs de la lignée de travail consultée, mais ne peut ni reconstruire une fusion vers la branche principale observée, ni confirmer que le remote `main` actuel est l’ancêtre de la branche de session. Le nom de branche seul ne prouve pas l’ascendance. Ne pas réparer ou fusionner sans validation humaine.

## 2. Reconstitution par phases à partir des diffs

Pour les 54 objets de la lignée observée, le journal des commits, les parents et les statistiques/noms de fichiers ont été extraits; les métadonnées auteur/date ne sont pas vérifiées indépendamment. Le contenu des diffs des changements qui portent le code et les corrections principales a été examiné (notamment S03 volume/T-10, S04 intégration et test-precondition, CI, S05 logique MFA/R5, S06 tests-first). Les changements documentaires sont comparés aux fichiers source/produits correspondants. Ce n’est **pas** une lecture sémantique ligne par ligne des 54 patches : les commits généraux de transfert/environnement et plusieurs mises à jour documentaires ne sont pas retracés individuellement ici. Toute conclusion qui nécessiterait cette exhaustivité reste à compléter en phase de remédiation/audit approfondi.

| Phase | Commits / date portée | Changements observables dans le diff | Ce que les anciens documents disent / couverture |
|---|---|---|---|
| Préparation initiale | `219b91a` (Stane, 03-11) ; `d48dc7d`, `d45dbce` | Racine de travail et documents de cadrage/transfert; registre/directives ajoutés, puis journal mis à jour. | Le guide 00 explique surtout un état Git local/distant; le récit S01 ne relie pas ses bases aux commits de préparation. |
| S01 | `fe68e31`, `b0ed4bc`, `3f49f9f`, `0b5847c`, `5aa2878` (04-11) | Livrables documentaires : décisions, revue cahier, matrice, paquet/index; aucune implémentation produit. | 01 résume le résultat mais ne nomme pas les commits ni la séquence/variations de livrables. |
| S02 | `9204253`, `42951ae`, `0366ff1`, `173ffe0`, `9ccdf54`; reprise `0cc1530`, `adb52cb`, `838dd2a`, `ed8526b` (04-11) | Contraintes, données/frontières, risques, arbitrage; puis addendum, décisions recommandées, script environnement lecture seule et correctifs documentaire. | 02 note l’addendum mais ne retranscrit pas la séquence des rounds machine, décisions IDs et modifications associées. |
| Préparation machine / entrée S03 | `59a029b`, `99b2c9e`, `10cc4ed`, `45f9b4a`, `1ca8dcc`, `17de236`, `6c63383`, plus journaux `6f41a68` (04-11) | Rapport machine initial (outils connus, ressources/daemon Docker bloquants), diagnostic de disque, puis séries de diagnostics qui modifient le statut machine de BLOCKED/ressources insuffisantes vers PRÊTE; scripts PowerShell lecture seule et détection d’un PostgreSQL natif conduisant au port 5433. Fichiers `Audit-reprise/05-ANALYSE-ENVIRONNEMENT-POSTE.md`, preuves datées, `GUIDE-PREPARATION-POSTE.md`, scripts. | 02 dit diagnostic partiel/inconnu au niveau addendum mais ne reprend pas les mesures/évolution round par round; 03 donne le port 5433 mais pas son origine ni les mesures RAM/disque. Omission importante de phase préparatoire, dates à réconcilier. |
| S03.1–3 | `12300ac`, `3762262`, `a67edb8`, `8168e9c` (04-11) | Mandat/faisabilité; matrice versions/licences/digest; ajout d’un harness `bench/`, 12 tests test-first et étude CI. | 03 donne banc/test-first en résumé; ne détaille pas le 9 rouge / 2 vert / 1 bloqué initial et la CI non démarrée. |
| S03.4 corrections | `cb58e77`, `de13830`, `0c70f2f`, `0933969` (04-11) | Ajout Compose/fixtures; correction du volume PostgreSQL 18 test-first; correction du faux BLOQUÉ T-10 et sondes Docker/HTTP/TCP; ajout de preuves/bilan. | 03 mentionne les incidents; n’attribue pas chaque correction aux diffs ni l’évolution 11→13→17 tests et correction légitime de T-11. |
| S03.5 | `4f2783a` (04-11) | Bilan/transmission séparant tests à doubles, composants réels, CI, protections de branche et limites. | 03 n’expose qu’une partie de ces catégories. |
| S04.1–4.2 | `907ed43`, `6b1c808`, `ef1b201` (04-11) | Fiche mandat/CI; premier workflow push/PR (permissions `contents:read`); contrat OIDC et modèle de menaces. | 04 ne retrace pas le fait que l’activation CI a évolué après plusieurs décisions, ni la portée G2/les questions Q. |
| S04.3 test-first et correction | `9968f3f`, `e055b02` (04-11) | 22 scénarios tests-first : 16 rouges fonctionnels, 4 refus déjà verts, 2 intégrations bloquées; `e055b02` déplace le contrôle BFF avant la précondition Docker pour classer l’intégration comme SKIP/BLOCKED au lieu du faux 17e rouge, sans affaiblir l’assertion. | 04 omet l’incident du « 17e échec », l’ordre initial, la correction et la signification des 16/4/2. C’est un changement important de qualité de mesure. |
| S04.4 BFF | `6ba12dd` (04-11) | Diff de 16 fichiers : `app/server.mjs`, `app/lib/keycloak.mjs`, `oidc.mjs`, `session.mjs`, `csrf.mjs`, `authz.mjs`, tests d’intégration, `setup-keycloak-client.mjs`, lockfile; ajout du serveur Express, découverte OIDC `openid-client`, Code+PKCE S256, validation Id token/JWKS/iss/aud/exp/nonce, cookie session opaque, API fictive; CI étendue alors aux tests app. | 04 rapporte les capacités et limitations mais ne fournit ni inventaire de fichiers/fonctions, ni diff/commit, ni interaction de setup. |
| S04.5 et CI | `075d634`, `a246a05` (04-11) | Bilan distinguant S04-T01–09, réelle/double et réserves; diagnostic de facturation GitHub Actions; options d’activation et guide T-10. | 04 mentionne le blocage facturation et workflow manuel mais fusionne les étapes et ne relie pas aux changements concrets. |
| Transition S04→S05 | `8a0198b` (04-11) | Choix D applique `workflow_dispatch` seul (push/PR commentés); archive T-10; ouvre S05 documentaire et inscrit mandat S05 bloquant. | 04 évoque le workflow actuel, mais pas le commit qui a changé les triggers ni le contexte décisionnel. |
| S05.1–2 | `8a0198b`, `4674da1` (04–05-11) | Documents mandat, politique, rôles simulés, séparation humaine et règles WebAuthn candidates (challenge/TTL/UV/fraîcheur) ; pas de code dans ces commits. | 05 résume certaines décisions, mais sans identifiants Q/D/R et paramètres candidats. |
| S05.3 test-first | `2e64343` (05-11) | Ajout des fixtures contrats/comptes/messages, 51 tests, loader tolérant aux modules absents, script de capture; 15 PASS / 30 rouges fonctionnels / 6 SKIP initialement. | 05 ne mentionne que le résultat final 45/0/6; progression rouge attendue et contrats testables absents du récit. |
| S05.4 implémentation | `6a9f913` (07-11) | Ajout `app/lib/mfa/{enrolment,sensitive-action,recovery,lifecycle,webauthn-ceremony}.mjs`, `app/lab/s05-lab.mjs`, client/server SimpleWebAuthn, routes labo; modification du message de refus R5, scripts HTTP, tests. La suite rejouée passe 45/0/6; HTTP 10/10 selon pièces. `lifecycle.mjs` traite credential/facteur, pas la révocation S06. | 05 reconnaît les grandes fonctionnalités mais n’explique pas le diff de R5 ni la distinction entre `app/lib/mfa/lifecycle.mjs` et modules S06 attendus sous `app/lib/lifecycle/`. |
| S05.6–7 corrections de preuve et S06.1–2 | `91fcbde`, `9dddcf9` (09-11) | Déclaration navigateur initiale et ouverture mandat S06; puis captures contredisant l’enrôlement, rectification BLOCKED, décisions Q1–Q5 et contrat/mesure S06. | 05 raconte la séquence mais ne cite pas ces commits ni les verdicts détail par cas; 06 ne déroule pas le changement de mandat/mesure. |
| S05.8 et S06.2–3 | `1345656`, `375e32e` (09-11) | Capture `ENROL_OK`, UV true et bilan; tests S06-first, fixtures JSON et loader. Diff S06 de 17 fichiers: tests et contrats, aucun module lifecycle d’implémentation. | 05 note la capture; 06 indique module absent et tests rouges mais sans rappeler que le commit n’a ajouté que les tests/fixtures et des scripts. |
| S06.4 precheck | `6500f6f`, `af10712` (12-11) | Guide/precheck et bilan provisoire; dernier patch ajoute précisions préflight Docker et protection du volume. Aucun code d’implémentation S06. | 06 dit BLOCKED sans historique de correction du précheck. Toutes les dates sont postérieures au 03-11 de la session. |

## 3. Diffs examinés : exemples concrets

### S04

`git show 6ba12dd -- app/lib/keycloak.mjs app/lib/session.mjs app/server.mjs` établit que la connexion réelle est déléguée à `openid-client` : découverte de configuration, state/nonce/verifier PKCE, échange back-channel et claims. Les options `allowInsecureRequests` et `secure:false` sont limitées dans les commentaires/code au localhost de labo; `session.mjs` utilise un identifiant aléatoire 32 octets et cookie HttpOnly/SameSite, avec `secure:true` production. `server.mjs` conserve les sessions dans une `Map` et possède les routes `/auth/login`, `/auth/callback`, `/auth/logout`, `/api/csrf`, `/api/notes`. Le résumé précédent en donne les limites principales, mais pas le mécanisme/pointeur code par code.

`git show e055b02 -- app/tests/06-real-integration.test.mjs` montre un changement important de classification : vérifier l’absence du BFF avant Docker, afin que le BFF absent dans les tests-first donne une précondition bloquée/skip au test réel au lieu d’un rouge de fonctionnalité. Ce n’est pas une fonctionnalité, mais un correctif de validité des résultats qui devrait figurer dans la chronologie technique.

### S05

`git show 6a9f913 --name-status` montre l’ajout des cinq modules MFA, du routeur de labo et des scripts HTTP. Le code distingue la cérémonie WebAuthn réelle (bibliothèque SimpleWebAuthn) du flux de récupération à rôles simulés. La présence de `app/lib/mfa/lifecycle.mjs` concerne retrait de credential/poste partagé et n’équivaut pas à `app/lib/lifecycle/*`, chemin recherché par les tests S06. La fiche 05 évite l’affirmation de révocation globale, mais cette différence de chemins et d’objets doit être explicitée pour prévenir la confusion.

La séquence des preuves navigateur change réellement : `91fcbde` documente une déclaration opérateur; `9dddcf9` ajoute les captures qui montrent B0ter BLOCKED; `1345656` ajoute la réussite ultérieure et le code/capture correspondant. Cette évolution doit être rapportée comme une correction de verdict, non comme une réussite continue.

### S06

`git show 375e32e --stat` montre ajout de deux fixtures et des tests-s06, modification du `package.json` pour le runner et documentation. Le loader `app/tests-s06/load-s06.mjs` importe les modules attendus depuis `app/lib/lifecycle/`, renvoie `null` s’ils manquent, et transforme cette absence en assertion rouge fonctionnelle pour les doubles. Le diff n’ajoute pas de modules `app/lib/lifecycle/*.mjs` ni de comportement d’API/IdP. `6500f6f`/`af10712` sont du déblocage/preflight documentaire, pas des correctifs fonctionnels.

## 4. Matrice de traçabilité Git résumée

| Sprint / phase | Commits repères | Nature des fichiers observée | Restitution dans rétro-documentation | Verdict |
|---|---|---|---|---|
| S01 | `fe68e31`–`5aa2878` | Docs et matrices seulement | Résultat mentionné, commits/décisions non tracés | Partielle |
| S02 | `9204253`–`adb52cb` | Docs, scripts de diagnostic, annexes de reprise | Addendum cité, séquence et commits absents | Partielle |
| S03 | `12300ac`–`4f2783a` | Docs + banc/test harness/Compose/fixtures/corrections | Deux incidents mentionnés; évolution et étapes partielles | Partielle |
| S04 | `907ed43`–`8a0198b` | Contrat, tests, correction de test, BFF, CI et switch manuel | Fonction et résultats décrits; traces/diffs/steps insuffisants | Partielle |
| S05 | `4674da1`–`1345656` | Documents, 51 tests, code MFA, routes, correction R5, preuves navigateur | Grands états correctement réservés; évolution/commit mapping insuffisant | Partielle |
| S06 | `375e32e`–`af10712` | Tests-first/fixtures et documents de précheck, pas implementation lifecycle S06 | Blocage bien mentionné; changelist et chronology peu développés | Partielle |

## 5. Changements importants insuffisamment documentés dans les anciennes fiches

1. Passage de CI push/PR dans `6b1c808` au workflow manuel par option D dans `8a0198b` : doit être expliqué comme une décision et un changement effectif, non une propriété constante.
2. Correction du faux rouge d’intégration réelle dans `e055b02` : essentielle pour comprendre les nombres de tests.
3. Correction du volume PostgreSQL 18 (`de13830`) et du faux BLOQUÉ T-10 (`0c70f2f`) : les résumés disent les incidents, pas leur cause/solution/test-first.
4. Correction de l’ordre d’autorisation de récupération / code R5 dans `6a9f913` : le rapport et la synthèse ne donnent pas la séquence précise.
5. Verdict navigateur S05 a changé de déclaration conforme à `BLOCKED`, puis réussite capturée (`91fcbde`→`9dddcf9`→`1345656`); essentiel pour fidélité historique.
6. `375e32e` a ajouté des tests d’acceptation de S06 sans implémentation lifecycle; il faut garder séparés code S05 credential-lifecycle et S06 account/session revocation.
7. Le nombre de commits et l’état des branches changent entre le rapport du 8 novembre et la pointe distante; la version à laquelle s’applique chaque compte doit être datée/identifiée.

**Évaluation Git de l’ancienne rétro-documentation : Partiellement conforme (faible traçabilité).** Les grands changements sont souvent décrits correctement, mais aucune des fiches de sprint ne donne un tableau commits→fichiers→comportement→preuve. Une narration complète des changements ne peut donc pas se vérifier en lecture seule de ces fiches sans refaire l’audit Git.

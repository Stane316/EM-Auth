# PHASE 3 — GUIDE OPÉRATIONNEL DE VÉRIFICATION

**Version :** 1.0 — référentiel de vérification détaillé du backlog Phase 2
**Statut :** plan complet livré pour revue; les opérations de vérification par story restent à exécuter et à faire accepter séparément.
**Référentiel :** [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md), cahier des charges officiel v3.0, exigences REQ-13-01 à REQ-13-36.
**Revue de conformité :** [`PHASE_3_CONFORMITY_REVIEW.md`](PHASE_3_CONFORMITY_REVIEW.md).
**Portée :** modes opératoires pour les 29 stories et leurs 66 critères AC, niveaux de preuve, préconditions, résultats attendus, preuves et règles de verdict.
**Hors portée :** développement de fonctionnalités, approbation d'une politique métier, pilote/données réelles, panne provoquée, déploiement ou acceptation automatique d'un sprint.

> **Conclusion de phase :** ce guide décrit comment vérifier; il ne constitue pas l'exécution des 66 critères. Aucune story n'est acceptée par ce livrable. Aucun seuil métier, client, responsable ou contrat manquant n'est inventé.

## 1. Principes d'emploi

### 1.1 Règles de sûreté non négociables

1. Utiliser uniquement des comptes, données et services fictifs explicitement autorisés dans un laboratoire isolé. Ne jamais substituer un compte personnel, client, administrateur partagé ou compte d'un ancien sprint.
2. Ce guide n'élargit aucun mandat existant. Pour une opération qui modifie un compte, un rôle, un facteur, une session ou un IdP, s'arrêter tant que le mandat ne nomme pas précisément l'opération, la cible, l'opérateur, la restauration et l'arrêt. Les prérequis S06 restent ceux de leurs documents dédiés.
3. Ne pas provoquer de panne, couper un réseau, purger un stockage, supprimer un compte ou volume, lancer une restauration sur un système réel, appeler un fournisseur externe, engager un coût ou envoyer une notification réelle dans le cadre de cette Phase 3.
4. Ne jamais copier mot de passe, secret client, code MFA, cookie, jeton, clé privée, justificatif d'identité ou donnée personnelle dans une preuve. Capturer les résultats expurgés seulement.
5. Un échec de prérequis n'est pas un échec fonctionnel : noter `BLOCKED` si le test n'a pas pu commencer et `INCONNU` si l'état ou la preuve est indéterminé. Ne jamais convertir l'un ou l'autre en `PASS`.
6. Tester d'abord au niveau le moins risqué (revue documentaire, tests unitaires/doubles, HTTP local), puis passer à un niveau supérieur seulement après autorisation et prérequis. Un test avec double ne prouve pas l'IdP, le navigateur, une personne distincte ou une opération réelle.

### 1.2 Verdicts normalisés

| Verdict | Sens | Usage |
|---|---|---|
| `NON EXÉCUTÉ` | Aucun essai de ce critère n'a été effectué. | État initial de ce guide pour les AC individuels. |
| `BLOCKED` | L'essai est empêché par un prérequis, un environnement, un mandat ou une disponibilité absente. | Nommer le prérequis bloquant; ne pas conclure sur le comportement. |
| `INCONNU` | Une preuve ne permet pas de trancher, ou la cible/mesure n'a pas été observée. | Conserver l'incertitude et expliquer ce qui manque. |
| `ÉCHEC` | Essai valide et autorisé, critère contredit par le résultat. | Conserver le cas, la sortie expurgée et l'étape; ne pas affaiblir l'assertion. |
| `PASS — niveau N` | Le cas a réussi au niveau de preuve indiqué. | Résultat de test seulement; pas une acceptation de story. |
| `ACCEPTÉ` | Tous les AC applicables sont satisfaits avec le niveau exigé, preuves relues et décision d'acceptation attribuée. | Écrire qui accepte, quand, pour quel périmètre/version; jamais déduit d'un test vert. |

Niveaux : `D` revue documentaire/table-top; `U` test unitaire ou modèle avec double; `H` serveur HTTP local réel, appels externes simulés; `I` intégration réelle à un IdP/API de laboratoire explicitement autorisés; `B` navigateur/appareil réel; `O` exercice opérationnel avec responsables désignés. Indiquer le niveau réellement atteint pour chaque preuve.

### 1.3 Fiche de preuve obligatoire pour chaque essai

Pour chaque AC, enregistrer dans un rapport `.txt` ou un compte rendu équivalent :

- identifiants `US`, `AC`, `REQ-13` et test `T13` concernés;
- date/heure avec fuseau, version/commit testé, OS, versions Node/npm si pertinent;
- environnement (double/local/IdP fictif/navigateur/table-top), cible fictive exacte et mandat applicable;
- préconditions vérifiées, étape exécutée, résultat observé, verdict, niveau et lien/nom de la pièce expurgée;
- anomalies, cibles non observées, skips, limites et responsable de la revue.

Ne pas inclure le nom d'utilisateur du poste, une URL privée, un dump d'environnement, des identifiants ou des captures d'écran contenant des secrets. Le modèle de rapport est en section 6. Le script [`scripts/phase3/Collect-LocalVerification.ps1`](../../scripts/phase3/Collect-LocalVerification.ps1) collecte les sorties des seules suites locales et produit un fichier texte; il ne fait pas de test navigateur, IdP réel, modification de compte, panne ou acceptation.

## 2. Préparation, commandes et état de preuve local

### 2.1 Précontrôles communs

Avant un essai :

1. Relire les critères AC et le périmètre de la cible dans le backlog; inscrire ce qui n'est pas défini comme `INCONNU`, sans choisir une valeur par commodité.
2. Vérifier la version exacte du commit et du produit, la branche, l'environnement, les dépendances et l'horloge. Si l'environnement poste et l'environnement Agent divergent, garder les résultats distincts.
3. Vérifier que données et identité sont fictives, que les services sont limités au loopback quand le mandat l'exige, et qu'aucune cible réelle/tiers n'est configurée.
4. Arrêter avant l'exécution si un mandat, propriétaire, approbateur, compte-cible, politique, seuil ou procédure de restauration requis manque.

### 2.2 Commandes locales fournies

Depuis PowerShell à la racine du dépôt, le collecteur sans installation s'exécute ainsi :

```powershell
.\scripts\phase3\Collect-LocalVerification.ps1
```

Il écrit `EM-AUTH-PHASE3-LOCAL-TESTS-<horodatage>.txt` à la racine. Il appelle les quatre suites déjà déclarées par `app/package.json`, sans faire `npm install`, `npm ci`, `docker compose`, setup Keycloak, appel réseau, démarrage serveur ou changement d'état. Le code de sortie de chaque commande est inscrit. Les sorties sont des tests de régression locaux et leur succès n'accepte aucune story.

Pour rejouer manuellement depuis `app/` :

```powershell
npm test
npm run test:s05
npm run test:s06
npm run test:all
```

Attendu sur l'état du dépôt vérifié lors de la préparation de ce guide : `npm test` 26 tests, 24 pass, 0 fail, 2 skip; `test:s05` 51, 45 pass, 0 fail, 6 skip; `test:s06` 71, 61 pass, 0 fail, 10 skip; `test:all` 148, 130 pass, 0 fail, 18 skip. Si l'état de code ou les dépendances changent, les nombres peuvent changer : conserver la sortie réelle, ne pas recopier ces résultats comme preuve d'une nouvelle exécution.

La sandbox Agent ne disposait pas de `pwsh`, `powershell` ni de Docker. Les suites Node ont été exécutées dans le dépôt avec les dépendances déjà présentes. Les skips d'intégration réelle restent `BLOCKED`/`NON EXÉCUTÉS`; il n'y a eu ni login réel, ni activité Keycloak, ni test navigateur, ni mutation d'un compte.


### 2.3 Conventions et outillage observés

- L’application est un projet Node.js ESM (`"type": "module"`), Node `>=22`; les tests utilisent le runner natif `node:test` et des fichiers `*.test.mjs`.
- Nommage observé : suites S04 dans `app/tests/`, S05 dans `app/tests-s05/`, S06 dans `app/tests-s06/`; les noms de tests portent un identifiant stable (`S04-T…`, `S05-T…`, `S06-T…`). Les utilitaires et scripts de preuve sont sous `app/scripts/`.
- Les commandes de test officielles sont celles déclarées dans `app/package.json` (`test`, `test:s05`, `test:s06`, `test:stable`, `test:all`). Le workflow `.github/workflows/ci.yml` est déclenché manuellement (`workflow_dispatch`) et cible le périmètre S04 décrit par ce workflow; ne pas le présenter comme une CI continue couvrant toutes les suites.
- **Formatage/lint :** aucun script `format`/`lint`, fichier de configuration ESLint/Prettier/Biome ni convention automatisée équivalente n’a été trouvé dans le périmètre examiné. Aucun outil ou standard supplémentaire n’est imposé ici. Conserver le style des fichiers voisins; une règle de formatage ou de lint ne pourra être déclarée que lorsqu’elle sera décidée et ajoutée au dépôt.
- Les critères du backlog sont formulés en BDD (« Étant donné / lorsque / alors »). Leur traduction en fiches et tests utilise les outils existants; aucun framework BDD n’est ajouté.

### 2.4 Correspondance des suites présentes

| Référence | Commande / fichier | Ce que cela peut étayer | Ce que cela ne prouve pas |
|---|---|---|---|
| S04 | `npm test`; `app/tests/*.test.mjs` | Logique OIDC, claims, session, CSRF, autorisation sur doubles; tests HTTP localhost S07. | Client réel, Keycloak, application cliente, appareil utilisateur ou acceptation. |
| S05 | `npm run test:s05`; `app/tests-s05/*.test.mjs` | Modèles de facteur, récupération, action sensible, refus sur fixtures/doubles. | Cérémonie WebAuthn physique, opérateur humain distinct, source d'identité cliente ou canal de notification réel. |
| S06 | `npm run test:s06`; `app/tests-s06/*.test.mjs` | Transformations immuables, refus et mesures synthétiques en mémoire. | Suspension/révocation dans Keycloak, session ou API réelles, panne réelle, mesure métier. |
| Agrégée | `npm run test:all` | Non-régression locale des suites ci-dessus. | Réussite des cas `SKIP`, conformité, disponibilité, acceptation de sprint/story. |
| Dépendances | `npm audit --audit-level=low` (commande distincte, après décision d'exécution) | État de l'audit npm au moment de la commande. | Veille continue, licence complète, politiques de blocage, sécurité du produit ou absence de vulnérabilité future. |

Le contrôle structurel des stories, AC, liens directs et lignes T13 se rejoue depuis la racine sans dépendances avec `node scripts/phase3/Check-ProductDocs.mjs`. Il ne lance aucun test applicatif et ne constitue aucune preuve d’acceptation.

Pour isoler un fichier de tests lié à un critère, exécuter depuis `app/` (les chemins sont relatifs à ce répertoire) :

```powershell
node --test tests/01-oidc-transaction.test.mjs tests/02-token-validation.test.mjs
node --test tests/03-session-csrf.test.mjs tests/04-authz-dependency.test.mjs tests/07-http-security-boundaries.test.mjs
node --test tests-s05/02-enrolement.test.mjs tests-s05/03-action-sensible.test.mjs tests-s05/04-recuperation.test.mjs
node --test tests-s06/02-suspension.test.mjs tests-s06/03-retrait-droits.test.mjs tests-s06/04-sessions-jetons.test.mjs tests-s06/05-rejeu-cibles.test.mjs tests-s06/06-mesure.test.mjs
```

Ces commandes ciblent des **fichiers existants**, pas un AC isolé si le fichier contient plusieurs tests. Pour un cas individuel, reprendre l’identifiant du test dans son nom et filtrer; par exemple `node --test --test-name-pattern="S04-T01" tests/01-oidc-transaction.test.mjs`. Conserver la commande et la sortie réelle dans la fiche de preuve. Un test filtré vert ne couvre pas les autres cas du fichier ni le niveau de preuve supérieur.

Une commande de setup, une installation réseau ou une opération sur un IdP n'est pas nécessaire à la vérification locale décrite ici. N'exécuter un setup que selon un guide/mandat spécifique, après vérification qu'il ne touchera pas de compte préexistant.

## 3. Cas de vérification détaillés par user story

**Contrôle de couverture documentaire :** le backlog contient 29 stories et 66 AC; la présente section contient les 29 fiches correspondantes et chaque AC du backlog est repris dans sa fiche. La matrice de la section 4 relie les 36 REQ à leur T13, story, AC et preuve attendue. Des liens directs par identifiant US sont fournis depuis le backlog. Ce contrôle de structure ne vaut ni exécution, ni preuve, ni acceptation.

**État initial de tous les cas ci-dessous : `NON EXÉCUTÉ` au niveau AC.** Les commandes globales ci-dessus ont été rejouées pour la préparation du guide; elles sont un signal de régression, pas une requalification AC par AC. Toute couverture existante est marquée `suite présente — à relier à la preuve` et les lacunes sont explicitement listées.

### EPIC-01 — Qualification, mandat et identité

<a id="us-001"></a>

#### US-001 — Qualifier une application et son périmètre

**Préconditions :** application fictive ou mandat d'inventaire documentaire; propriétaire nommé; aucun scanner ni accès réel implicite. **Niveau :** D, puis H/I uniquement sous autorisation dédiée.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US001-01 | Constituer l'inventaire de l'application candidate : domaines/points d'entrée, routes UI, API, propriétaires, responsables et date de revue. Faire relire chaque ligne par le responsable désigné; une ligne non attribuée empêche la conclusion « inventaire approuvé ». | Inventaire versionné, approbateur et date, liste des chemins contrôlés. `T13-01`; aucun inventaire d'application cible n'est établi. |
| AC-US001-02 | Dans le registre, sélectionner au moins un chemin direct explicitement hors contrôle (ou marquer le cas `INCONNU` s'il n'en existe pas de preuve). Vérifier que la couverture annoncée le nomme comme exclu; ne pas sonder une adresse réelle non autorisée. | Registre de portée et formulation de couverture approuvée; preuve de revue, pas capture d'une cible tierce. `T13-01`; test de contournement réel à définir après mandat. |

<a id="us-002"></a>

#### US-002 — Faire approuver une opération de gestion d'accès

**Préconditions :** matrice rôle/acteur/objet/action et ordre fictif. Les tests des modèles S06 sont non-mutants; la preuve d'approbation humaine réelle nécessite les deux personnes désignées.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US002-01 | Soumettre au modèle local un ordre synthétique valide avec sujet, cible, action, autorité, identifiant et horodatage; comparer l'ordre accepté aux champs fournis. | Sortie S06 expurgée et événement accepté; `npm run test:s06`, `app/tests-s06/02-suspension.test.mjs`. Double uniquement; aucun workflow humain produit. |
| AC-US002-02 | Rejouer les variantes ordre absent, rôle hors habilitation, cible hors liste et ordre incomplet. Pour chacune, confirmer qu'aucune transition d'état n'a lieu et que la réponse/log ne divulgue aucun secret. | Résultats négatifs séparés et snapshot d'état avant/après; S06 double seulement. Vérification de deux personnes distinctes encore manquante. |

<a id="us-003"></a>

#### US-003 — Lier une identité individuelle et enrôler un compte

**Préconditions :** identifiants entièrement fictifs, domaine réservé `.invalid`, règle de rapprochement et politique d'invitation approuvées. Aucun e-mail réel ne doit être envoyé.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US003-01 | Créer dans des fixtures deux sujets fictifs distincts avec la même adresse; lancer le rapprochement. Le résultat doit suspendre/escalader, ne pas fusionner et conserver deux identifiants distincts. | Fixture anonymisée et résultat de rapprochement; `app/tests-s05/02-enrolement.test.mjs` appuie l'enrôlement mais le rapprochement d'identité client n'est pas démontré. Test spécifique à écrire avant toute implémentation. |
| AC-US003-02 | Essayer une invitation fictive valide pour son sujet, expirée, rejouée et destinée à un autre sujet. Seul le cas valable doit activer exactement le sujet visé; aucun courriel réel. | Traces de chaque variante et état final; tests S05 enrollment présents à relier, intégration de source d'identité non faite. |

### EPIC-02 — Authentification et accès aux ressources

<a id="us-004"></a>

#### US-004 — Authentifier un utilisateur ordinaire selon le risque

**Préconditions :** profils et politique explicitement approuvés; à défaut, tester le refus/état inconnu, pas choisir une politique. Toutes les identités sont fictives.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US004-01 | Avec un profil de laboratoire documenté, effectuer l'authentification nominale puis vérifier qu'une session est créée sans autorisation métier implicite. Vérifier séparément qu'une action sans rôle reste refusée. | Sortie test S04 et matrice profil→facteur; `npm test`. Aucun profil métier cible accepté dans le dossier. |
| AC-US004-02 | Essayer identifiant invalide, secret invalide et politique/profil inconnu; comparer statut et message pour confirmer refus sans divulgation de l'existence d'un compte. | Résultats anonymisés, test négatif et politique référencée. Limitation d'essais REQ-13-07 requiert un cas T13-07 dédié; pas d'effet de compte réel. |

<a id="us-005"></a>

#### US-005 — Protéger privilèges et actions sensibles par MFA résistante au phishing

**Préconditions :** politique par profil, facteur requis et paramètres de fraîcheur approuvés. Les scénarios de double n'attestent pas de matériel/passkey physique.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US005-01 | Sur action fictive classée sensible, essayer preuve absente, invalide, expirée et fraîche; seules les demandes conformes à la politique peuvent poursuivre. | Cas S05, décision et état immuable; `npm run test:s05`, `app/tests-s05/03-action-sensible.test.mjs`. Seuil métier à approuver. |
| AC-US005-02 | Réaliser une cérémonie WebAuthn simulée pour vérifier liaison challenge→sujet/session→action et user-verification attendue. Une preuve navigateur réelle exige profil d'appareil et mandat de test. | Transcript expurgé de double; ensuite, si autorisé, preuve navigateur sans assertion d'attestation. Compatibilité physique non prouvée par la suite actuelle. |
| AC-US005-03 | Simuler facteur indisponible et demander l'alternative; vérifier refus de tout fallback OTP/SMS non équivalent et absence de désactivation MFA globale. | Journal de décision et cas négatifs; aucune alternative réelle ni notification n'est déclenchée. |

<a id="us-006"></a>

#### US-006 — Se connecter à un IdP par un flux OIDC lié à la transaction

**Préconditions :** `issuer`, client, redirect URI et secrets de test correctement provisionnés selon un mandat de laboratoire. Aucun setup automatique sur realm existant dans cette vérification.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US006-01 | Avec doubles, vérifier le flux Code+PKCE nominal, transaction attendue et création d'une session pour le sujet simulé; ensuite le flux réel n'est testable que sur IdP de laboratoire accessible et autorisé. | `npm test`, tests OIDC/token; test d'intégration ignoré dans la sandbox, donc niveau U seulement à ce stade. |
| AC-US006-02 | Tester state/nonce/issuer/audience/signature/redirect erronés, expirés et rejoués. Chaque variante doit échouer sans session ni consommation inattendue de code. | Résultats négatifs S04 et corrélation transactionnelle. Un skip d'intégration ne vaut pas PASS réel. |
| AC-US006-03 | Injecter des hosts/redirects non approuvés en HTTP local; confirmer que l'URL de callback vient de la configuration approuvée et qu'aucun host fourni par le client ne change la destination. | `app/tests/07-http-security-boundaries.test.mjs` et sortie `npm test`; intégrer seulement les URL localhost fictives. |

<a id="us-007"></a>

#### US-007 — Autoriser chaque requête côté ressource et bloquer les contournements

**Préconditions :** ressource d'essai locale fictive, rôle requis défini, aucune route cliente présentée comme couverte sans inventaire US-001.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US007-01 | Appeler l'API locale sans session, avec session sans rôle, avec rôle sur objet interdit puis avec rôle/objet permis. Les refus et l'accès autorisé doivent correspondre à la politique de fixture. | `npm test`, `app/tests/04-authz-dependency.test.mjs`; API `/api/notes` de démonstration seulement. |
| AC-US007-02 | Présenter jeton de mauvais type/audience, expiré, invalide, signature/claims erronés; vérifier refus côté serveur sans action métier. | `app/tests/02-token-validation.test.mjs`; tests injectés, et non validation client générale. |
| AC-US007-03 | Envoyer en-tête d'identité forgé et essayer les voies directes inventoriées; confirmer qu'aucun en-tête client ne crée une identité et qu'une voie non couverte est marquée hors périmètre. | Cas HTTP local `app/tests/07-http-security-boundaries.test.mjs`; inventaire client manquant, donc conclusion limitée au BFF de labo. |

### EPIC-03 — Sessions et preuve fraîche

<a id="us-008"></a>

#### US-008 — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions

**Préconditions :** profil localhost fictif; ne pas tester l'IdP ou d'autres RP par simple supposition.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US008-01 | Comparer session pré-auth et post-auth; confirmer rotation d'identifiant et absence d'access/ID/refresh token dans réponse ou stockage navigateur. | `npm test`, `app/tests/03-session-csrf.test.mjs`; inspection réseau navigateur réelle encore à exécuter si UI/IdP disponible. |
| AC-US008-02 | Appeler une mutation locale avec CSRF absent, erroné puis valide. Les deux premiers sont refusés; seul le dernier peut passer si autorisé par les autres contrôles. | Cas CSRF S04 et réponse HTTP expurgée; aucune mutation réelle. |
| AC-US008-03 | Invalider le logout local puis rejouer l'ancien cookie; l'API doit refuser. Vérifier les textes UI : ils ne doivent pas promettre la déconnexion IdP/autres RP non observée. | Résultat de rejeu local et capture de message sans cookie; logout fédéré reste hors portée. |

<a id="us-009"></a>

#### US-009 — Exiger une preuve fraîche pour une action sensible

**Préconditions :** politique de fraîcheur et assertion de preuve définies/validées par le responsable; une durée historique de fixture n'est pas automatiquement une décision produit.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US009-01 | Soumettre une preuve simulée fraîche, du type requis et liée à l'action attendue; vérifier qu'elle autorise seulement après les contrôles d'accès séparés. | `npm run test:s05`, `app/tests-s05/03-action-sensible.test.mjs`; preuve double uniquement. |
| AC-US009-02 | Répéter avec preuve absente, trop ancienne et refresh silencieux sans nouvelle preuve; chacune doit refuser l'action. | Matrice des âges issus de la politique approuvée, sorties expurgées; sans seuil approuvé, verdict métier `INCONNU`. |

### EPIC-04 — Récupération et accès d'urgence

<a id="us-010"></a>

#### US-010 — Récupérer un compte avec preuve indépendante et double contrôle

**Préconditions :** parcours et rôle des personnes définis. Deux sessions du même compte ne sont jamais assimilées à deux personnes indépendantes.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US010-01 | Simuler dossier sans preuve indépendante ou avec preuve insuffisante; vérifier que le facteur n'est pas remplacé et que l'état reste suspendu/refusé. | `npm run test:s05`, `app/tests-s05/04-recuperation.test.mjs`; doubles et justificatifs fictifs seulement. |
| AC-US010-02 | Utiliser le même acteur/compte initiateur et approbateur dans deux sessions distinctes; vérifier le refus. Répéter avec identités humaines distinctes uniquement dans un exercice autorisé. | Sortie modèle + matrice des rôles; séparation humaine actuelle non établie. |
| AC-US010-03 | Avec preuve synthétique autorisée et approbateur distinct fictif, compléter la procédure; vérifier trace sans facteur ni justificatif. | Trace expurgée, transitions et revue par un responsable; aucune reprise réelle ni pièce d'identité collectée. |

<a id="us-011"></a>

#### US-011 — Retirer un facteur perdu et notifier l'utilisateur

**Préconditions :** facteur fictif et canal de notification simulé; le retrait d'un facteur n'est pas une révocation de session.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US011-01 | Marquer un facteur fictif perdu, exécuter le retrait simulé, puis retester l'authentification avec ce facteur; il doit être rejeté. Mesurer séparément les sessions. | `npm run test:s05`, `app/tests-s05/05-cycle-vie.test.mjs`; aucune action réelle côté fournisseur. |
| AC-US011-02 | Forcer un échec de notification dans le double; vérifier trace de l'échec et escalade, sans statut « livré ». | Sortie simulée et état distinct `notification échouée`; aucun courriel/SMS réel. |

<a id="us-012"></a>

#### US-012 — Utiliser un accès d'urgence séparé et contrôlé

**Préconditions :** analyse d'impact, fournisseur de secours indépendant, rôle autorisé, MFA et trace définis. En leur absence, constater `INCONNU/BLOCKED`; ne créer aucun compte de secours.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US012-01 | En revue documentaire/table-top, simuler une dépendance fictive indisponible et suivre le canal de secours approuvé; confirmer indépendance, authentification et trace contrôlable. Pas de panne réelle. | Diagramme de dépendance, mandat de test/table-top, sortie de l'exercice; mécanisme produit absent. |
| AC-US012-02 | Présenter scénario avec rôle, preuve ou approbation manquante; opérateurs de table-top doivent refuser l'accès et documenter le refus. | Procès-verbal expurgé et liste des rôles; aucun contournement ou accès réel testé. |

### EPIC-05 — Suspension, retrait, droits et administration

<a id="us-013"></a>

#### US-013 — Suspendre un compte fictif afin de bloquer les nouvelles connexions

**Préconditions :** niveau U sans mutation; niveau I seulement avec compte dédié, mandat écrit exact, état avant, opérateur, procédure de retour et environnement local confirmés. Le guide ne constitue pas ce mandat.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US013-01 | Niveau U : exécuter transition sur fixture immuable et vérifier le refus simulé d'une nouvelle authentification. Niveau I : effectuer login réel du seul compte fictif mandaté après suspension, puis restaurer. | `npm run test:s06`, `app/tests-s06/02-suspension.test.mjs`; le résultat actuel est modèle, aucune suspension réelle établie. |
| AC-US013-02 | Après refus d'une nouvelle connexion, sonder séparément les sessions existantes selon la fiche de mesure; ne pas inférer leur clôture du refus de login. | Horodatage et résultat par cible/session, ou `INCONNU`; niveau réel non exécuté. |
| AC-US013-03 | Dans le test autorisé, restaurer le même compte vers l'état documenté initial; relire son état et vérifier absence de suppression ou effet sur autre compte. | Enregistrement avant/après et validation opérateur; si l'état initial diffère, arrêt et escalade, sans correction improvisée. |

<a id="us-014"></a>

#### US-014 — Mesurer le retrait d'accès séparément par cible

**Préconditions :** inventaire de cibles, cadence et source de temps documentés; seuil métier absent = aucune conclusion de SLA. Ne pas changer le comportement pendant la mesure.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US014-01 | Pour chaque cible dans le périmètre fictif, marquer t0 de l'ordre autorisé et exécuter sondes prévues jusqu'au critère d'arrêt; consigner chaque réponse et bornes temporelles distinctes. | `npm run test:s06`, `app/tests-s06/06-mesure.test.mjs` pour le modèle; feuille de mesure par cible pour une exécution réelle autorisée. |
| AC-US014-02 | Omettre volontairement une cible ou la rendre non joignable uniquement dans un double; vérifier sortie `INCONNU`/`BLOCKED` avec cause, jamais succès global. Ne pas couper un service réel. | Résultats de cible accessible/non observée et motif; pas de test de panne réel. |
| AC-US014-03 | Produire un bilan de mesure sans seuil convenu; confirmer que le résultat reste technique et ne contient ni délai garanti ni approbation métier. | Rapport expurgé avec mention explicite « seuil absent — acceptation métier INCONNUE ». |

<a id="us-015"></a>

#### US-015 — Réévaluer les droits après retrait d'un rôle

**Préconditions :** scénario fictif writer/session existante/nouvelle session; niveau réel seulement si cible IdP/API et mandat sont autorisés. Ne pas corriger le comportement pendant la mesure.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US015-01 | En double, partir d'une session avec `writer`, appliquer retrait simulé du rôle et tenter l'action sur session existante; inscrire résultat observé, y compris accès résiduel s'il survient. | `npm run test:s06`, `app/tests-s06/03-retrait-droits.test.mjs`; ne pas appeler cela une mesure IdP réelle. |
| AC-US015-02 | Ouvrir un nouveau contexte/session fictif après retrait et tester la même ressource; enregistrer ce résultat séparément de la session existante. | Deux résultats corrélés mais distincts (session existante / nouvelle); niveau U dans l'état actuel. |
| AC-US015-03 | Si aucun refus stable n'a été observé pendant la fenêtre autorisée, terminer le rapport avec délai `INCONNU/non borné`; ne pas extrapoler depuis expiration d'un token. | Rapport de mesure montrant fin de fenêtre, dernière réponse et absence de borne; seuil métier reste séparé. |

<a id="us-016"></a>

#### US-016 — Administrer des comptes individuels et des rôles limités

**Préconditions :** matrice de rôles et responsable d'approbation. Console d'administration du banc n'est pas une console EM AUTH produit.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US016-01 | Revue de design puis test sur modèle: opérateur non habilité tente création, élévation et modification; chacune doit être refusée et tracée. | Matrice rôle/action, test négatif local à créer; workflow d'administration produit absent. |
| AC-US016-02 | Simuler approbateur absent, même identité/compte ou rôle hors politique; confirmer qu'aucune opération ne s'exécute. | Cas de table de décision et trace expurgée; séparation humaine réelle à prouver par responsables distincts. |

### EPIC-06 — Journaux, incidents, panne et exploitation

<a id="us-017"></a>

#### US-017 — Consulter une trace d'audit minimale et protégée

**Préconditions :** schéma d'événement, rôles de lecture, accès d'administration et durée de conservation à approuver. Les logs de test ou console ne sont pas un journal produit.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US017-01 | Produire un événement fictif pour action sensible; rechercher acteur, type, cible, horodatage et résultat; injecter des canaris de secret dans les entrées et vérifier qu'aucun secret/token/cookie ne ressort dans logs. | Test canari expurgé, schéma minimal, contrôle de rétention; journal d'audit produit absent. |
| AC-US017-02 | Tenter lecture/modification par rôle non autorisé puis par rôle autorisé; le premier doit être refusé et son essai signalé selon la politique. | Résultat d'autorisation et trace de l'essai; politique d'accès/intégrité et composant à construire. |

<a id="us-018"></a>

#### US-018 — Qualifier et escalader un incident

**Préconditions :** exercice entièrement fictif, classification approuvée et destinataire désigné. Ne pas envoyer de notification à une autorité ou personne réelle dans cette Phase 3.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US018-01 | Jouer un incident synthétique; remplir cible, heure, faits, décision et artefacts expurgés; faire vérifier les droits d'accès au dossier. | Compte rendu d'exercice, index des preuves et revue d'accès; procédure opérationnelle non implémentée. |
| AC-US018-02 | Retirer volontairement du scénario le délai légal, l'acteur ou la base contractuelle; vérifier que l'opérateur n'invente pas ces valeurs et escalade au rôle responsable identifié. | Procès-verbal montrant « INCONNU » et chemin d'escalade; aucune échéance juridique affirmée. |

<a id="us-019"></a>

#### US-019 — Refuser une action sensible lorsque son état ne peut être vérifié

**Préconditions :** test à double ou drapeau synthétique seulement. Toute panne réelle, coupure de réseau ou erreur injectée sur un service réel est exclue sans mandat distinct.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US019-01 | Injecter dans un double l'indisponibilité du contrôle requis pendant une action sensible; confirmer refus, message utilisable et statut technique distingué du refus métier. | `npm run test:s06`, `app/tests-s06/07-refus-deja-effectifs.test.mjs` et cas de mesure; aucun failover réel testé. |
| AC-US019-02 | Préparer bilan avec une panne non observée et un état non lu; vérifier respectivement `BLOCKED`/`INCONNU`, jamais `PASS`. | Rapport modèle de statut et justification; le test de classification peut être rejoué localement sans provoquer de panne. |

<a id="us-020"></a>

#### US-020 — Sauvegarder et restaurer sans réactiver un accès retiré

**Préconditions :** approbation du propriétaire des données, copie fictive, environnement de restauration séparé et procédure de conservation. Ne pas toucher au volume PostgreSQL existant ni à une sauvegarde client.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US020-01 | Sur jeu de données fictif isolé, calculer un contrôle d'intégrité avant/après restauration et répéter la restauration; vérifier qu'aucune cible réelle n'est jointe. | Journal de restauration locale, hashes de fixtures et preuve d'isolation; aucun exercice de restauration présent. |
| AC-US020-02 | Placer dans un journal fictif un retrait postérieur au snapshot; vérifier qu'avant toute ouverture le système réconcilie ce retrait et reste fermé si la réconciliation échoue/inconnu. | Cas positif/négatif, journal de réconciliation et porte d'ouverture; aucun accès réel réactivé. |

<a id="us-021"></a>

#### US-021 — Obtenir un relais de support et d'escalade

**Préconditions :** responsables, suppléants, heures et canal approuvés; ne publier aucun numéro, adresse ou disponibilité personnelle non autorisée.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US021-01 | Table-top: suivre le canal documenté pour un cas fictif jusqu'au rôle destinataire; vérifier que responsabilités et remplacement sont lisibles et connus des participants désignés. | Fiche de relais et résultat d'exercice datés; aucun support réel/contrat actuellement établi. |
| AC-US021-02 | Rejouer le scénario sans opérateur/suppléant habilité; vérifier que capacité déclarée devient indisponible et qu'aucun acteur non autorisé n'exécute la tâche. | Compte rendu d'absence de couverture et consigne de refus; aucun SLA ou permanence inféré. |

<a id="us-022"></a>

#### US-022 — Mesurer et convenir des objectifs de service

**Préconditions :** fonctions critiques et BIA attribuées; aucun seuil n'est chiffré par le vérificateur.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US022-01 | Pour chaque fonction critique, faire renseigner indicateur, source/méthode, fenêtre, responsable et seuil par le décideur compétent; vérifier approbation et cohérence avant publication. | Registre SLI/SLO/SLA/RTO/RPO signé/daté avec source de chaque seuil; aucune valeur métier convenue aujourd'hui. |
| AC-US022-02 | Produire un rapport quand un seuil manque; confirmer qu'il marque valeur/conclusion `INCONNU` et ne présente aucun SLA/garantie. | Rapport sans seuil, validation rédactionnelle; aucun seuil ne doit être inventé pour rendre le test vert. |

<a id="us-029"></a>

#### US-029 — Maintenir les dépendances et la chaîne logicielle

**Préconditions :** lockfiles du candidat, build exact et politique d'exception approuvée. Audit ponctuel seulement; surveillances et blocages CI demandent un responsable et une décision.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US029-01 | Pour un candidat fictif, relever dépendances directes/transitives, versions verrouillées, licences et avis; rapprocher les éléments bloquants d'un correctif ou d'une dérogation autorisée. | `package-lock.json`, rapport de scanner daté et registre de décision; le scan doit être autorisé/réseau disponible. Pas d'audit npm exécuté dans la préparation de ce guide. |
| AC-US029-02 | Sur branche de test autorisée, modifier une dépendance seulement si un changement est réellement planifié; rejouer tests correspondants, mettre à jour inventaire et vérifier CI. Si aucun changement n'est prévu, conserver `NON EXÉCUTÉ` plutôt que créer un changement artificiel. | Diff de dépendance, tests et exécution CI reliés au même commit; CI présente n'établit pas encore une veille continue. |

### EPIC-07 — Données, minimisation et inclusion

<a id="us-023"></a>

#### US-023 — Qualifier les finalités et transferts avant les données réelles

**Préconditions :** responsable du traitement et conseil compétent. Le vérificateur technique ne rend pas d'avis juridique ni de conclusion de conformité.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US023-01 | Pour un flux fictif/documenté, tracer finalité, données nécessaires, rôles d'accès, sous-traitants, lieux, durées et responsabilité; faire relire par le responsable désigné. | Registre de traitement/flux versionné et approbation compétente; aucun flux client réel n'est qualifié. |
| AC-US023-02 | Introduire destination, rôle ou obligation non qualifié dans le scénario; vérifier qu'aucun transfert/traitement réel ne démarre et que le dossier est escaladé. | Point bloquant explicitement listé, preuve d'arrêt et destinataire de décision; ne pas conclure conformité. |

<a id="us-024"></a>

#### US-024 — Traiter les demandes et minimiser les données

**Préconditions :** inventaire de champs et responsable destinataire; données synthétiques uniquement.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US024-01 | Examiner chaque champ d'un parcours candidat et rattacher finalité, nécessité, accès et conservation; retirer du prototype de test tout champ sans finalité approuvée. | Matrice champ→finalité et revue datée; aucun parcours produit de demandes présent. |
| AC-US024-02 | Simuler demande fictive reçue par un rôle non compétent, identité non vérifiée et demande hors périmètre; vérifier transmission au rôle autorisé sans joindre le dossier à un acteur non habilité. | Journal de routage expurgé et résultat de contrôle de rôle; aucun délai légal présumé. |

<a id="us-025"></a>

#### US-025 — Utiliser des parcours en français et accessibles

**Préconditions :** interface cible et scénarios critiques identifiés. Le laboratoire actuel n'est pas une interface cible et une vérification automatique seule ne prouve pas l'accessibilité.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US025-01 | Parcourir au clavier seul, zoom et lecteur d'écran retenu les scénarios d'authentification, refus, récupération et action sensible; noter ordre de focus, nom/état des contrôles, erreurs et sortie de blocage. | Grille par navigateur/technologie/version, défauts reproductibles; test UI cible et audit assistif restent à faire. |
| AC-US025-02 | Table-top avec obstacle d'accessibilité : identifier une aide ou alternative sûre qui conserve facteur/autorisation; ne pas désactiver MFA ou faire agir un opérateur sans délégation. | Parcours alternatif validé par responsable et participant consentant; aucun test utilisateur réel présumé. |

<a id="us-026"></a>

#### US-026 — Protéger les données sur un poste partagé

**Préconditions :** navigateur de test propre, deux contextes/utilisateurs fictifs et BFF local. Ne pas employer un compte personnel ou un poste partagé réel sans mandat.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US026-01 | Ouvrir le parcours fictif dans contexte A, fermer session selon UI, puis ouvrir contexte B; tenter retour, navigation privée/session neuve et accès aux données de A. Aucune donnée/session de A ne doit être accessible dans les parcours couverts. | Journal de scénarios navigateur expurgé; S05 doubles ne couvrent pas cache/retour arrière UI réelle. |
| AC-US026-02 | Rejouer localement le cookie de test après invalidation, vérifier refus API; consigner séparément état des sessions IdP/autres RP (non mesuré = `INCONNU`). | Test session local `npm test`; ne jamais copier cookie de production ou joindre une session réelle au rapport. |

### EPIC-08 — Sortie et économie

<a id="us-027"></a>

#### US-027 — Exporter et quitter sous mandat

**Préconditions :** mandat d'export, schéma et jeu fictif, destination isolée. Ne pas exécuter export sur données client ou fournisseur réel.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US027-01 | Exporter jeu fictif selon format autorisé; comparer les champs au mandat, contrôler intégrité et confirmer absence de données/champs hors autorisation. | Manifeste expurgé, compte des enregistrements et contrôle d'intégrité; aucun export produit existant. |
| AC-US027-02 | Ajouter des identités, rôles ou facteurs non mappés; vérifier que l'état reste « sortie incomplète » jusqu'à réconciliation et ré-enrôlement requis. | Table de mapping avec écarts et porte de clôture; un simple fichier exporté ne vaut pas migration réussie. |

<a id="us-028"></a>

#### US-028 — Comparer le coût total de possession

**Préconditions :** options réellement comparables, horizon et hypothèses décidés; devis ou tarifs sourcés et datés. Aucun engagement financier n'est autorisé par le guide.

| AC | Procédure et résultat exigé | Preuve minimale / lacune |
|---|---|---|
| AC-US028-01 | Mettre les options sur même périmètre, volumes, durée, niveau de service et coûts directs/indirects; faire relire hypothèses au décideur budgétaire. | Feuille TCO versionnée, sources et dates, revue de comparabilité; aucun budget approuvé établi. |
| AC-US028-02 | Supprimer une source ou un poste obligatoire; vérifier total marqué incomplet/inconnu et non présenté comme budget final. | Liste des coûts manquants et avertissement visible; ne pas remplacer un devis absent par estimation non qualifiée. |

## 4. Table de couverture REQ → AC → preuve attendue

Cette matrice ferme le lien entre le cahier v3, les stories et les procédures de la section 3. `T13` désigne l'essai du cahier; référence détaillée et statut courant restent dans le backlog et le rapport d'exécution.

| REQ-13 | Test du cahier | Story / critères traités | Preuve minimale recherchée |
|---|---|---|
| 01 | T13-01 | US-001 / AC-US001-01, 02 | Inventaire qualifié, chemins hors couverture et revue datée. |
| 02 | T13-02 | US-002 / AC-US002-01, 02 | Ordre autorisé/refusé, acteur/rôle et état avant/après. |
| 03 | T13-03 | US-003 / AC-US003-01 | Cas collision d'identité sans fusion. |
| 04 | T13-04 | US-003 / AC-US003-02 | Invitation valide, expirée, rejouée, mauvais destinataire. |
| 05 | T13-05 | US-005 / AC-US005-01, 02, 03 | Action privilégiée et preuve résistante au phishing; refus de fallback. |
| 06 | T13-06 | US-004 / AC-US004-01, 02 | Politique de profil et authentification/refus correspondants. |
| 07 | T13-07 | US-004 / AC-US004-02 + essai T13-07 dédié | Limitation d'essais et message non révélateur; cas spécifique à compléter. |
| 08 | T13-08 | US-010 / AC-US010-01, 02, 03 | Récupération, preuve indépendante, double contrôle. |
| 09 | T13-09 | US-011 / AC-US011-01, 02 | Retrait du facteur et résultat réel/simulé de notification. |
| 10 | T13-10 | US-012 / AC-US012-01, 02 | Exercice d'accès d'urgence séparé et refus non autorisé. |
| 11 | T13-11 | US-013 / AC-US013-01, 02, 03 | Nouvelle connexion, session existante distincte, restauration du compte. |
| 12 | T13-12 | US-014 / AC-US014-01, 02, 03 | Horodatages et résultat par cible; inconnus et seuil métier séparés. |
| 13 | T13-13 | US-015 / AC-US015-01, 02, 03 | Session existante et nouvelle mesurées séparément; délai non borné explicite. |
| 14 | T13-14 | US-007 / AC-US007-01 | Refus/autorisation par rôle, ressource et action. |
| 15 | T13-15 | US-016 / AC-US016-01, 02; US-002 / AC-US002-02 | Test négatif de privilèges et approbation distincte. |
| 16 | T13-16 | US-006 / AC-US006-01, 02, 03 | OIDC transactionnel; assertions double et intégration isolée séparées. |
| 17 | T13-17 | US-007 / AC-US007-02, 03 | Validation jeton et refus du chemin/en-tête contourné. |
| 18 | T13-18 | US-008 / AC-US008-01 | Rotation session et non-exposition des jetons navigateur. |
| 19 | T13-19 | US-008 / AC-US008-02, 03 | CSRF, invalidation locale, limites de logout explicites. |
| 20 | T13-20 | US-009 / AC-US009-01, 02 | Preuve fraîche et refus d'absence/âge/refresh. |
| 21 | T13-21 | US-019 / AC-US019-01, 02 | Refus fail-closed et statut BLOCKED/INCONNU correct. |
| 22 | T13-22 | US-017 / AC-US017-01 | Événement minimal expurgé et test canari secret. |
| 23 | T13-23 | US-017 / AC-US017-02 | Restriction lecture/modification et signalement. |
| 24 | T13-24 | US-023 / AC-US023-01, 02 | Flux, finalités, rôles, lieux, durées et porte avant traitement. |
| 25 | T13-25 | US-024 / AC-US024-01, 02 | Nécessité champ par champ et transmission maîtrisée. |
| 26 | T13-26 | US-020 / AC-US020-01 | Restauration répétable et intégrité en isolement. |
| 27 | T13-27 | US-020 / AC-US020-02 | Réconciliation d'un retrait post-snapshot avant ouverture. |
| 28 | T13-28 | US-021 / AC-US021-01, 02 | Relais identifié, exercice, refus si aucun rôle couvert. |
| 29 | T13-29 | US-022 / AC-US022-01, 02 | SLI/SLO/seuil convenus; sinon conclusion INCONNUE. |
| 30 | T13-30 | US-025 / AC-US025-01, 02 | Parcours français, clavier/lecteur et alternative sûre. |
| 31 | T13-31 | US-026 / AC-US026-01, 02 | Séparation navigateur et rejeu de cookie après logout local. |
| 32 | T13-32 | US-027 / AC-US027-01, 02 | Export sous mandat, contrôles et mapping/ré-enrôlement. |
| 33 | T13-33 | US-028 / AC-US028-01, 02 | TCO comparable et lacunes de coûts visibles. |
| 34 | T13-34 | US-029 / AC-US029-01, 02 | Inventaire licences/advisories, correction, tests et chaîne du build. |
| 35 | T13-35 | US-018 / AC-US018-01, 02 | Incident fictif, preuve expurgée, escalade sans délai inventé. |
| 36 | T13-36 | US-007 / AC-US007-02 | Type/audience/validité de jeton vérifiés côté ressource. |

## 5. Écarts de précision relevés et recommandations

| Point | Constat | Recommandation explicite | Conséquence tant que non arbitré |
|---|---|---|---|
| REQ-13-07 — limitation des essais | REQ-13-07 est reliée à US-004, mais AC-US004-02 décrit surtout le refus et la non-divulgation; il ne fixe ni le comportement de limitation/temporisation, ni seuil, ni fenêtre, ni alerte. Le test T13-07 du registre prévoit des essais répartis et une vérification de limite/alerte. | Conserver REQ-13-07 dans US-004, sans inventer un seuil. À la prochaine revue de backlog, recommander d'expliciter un AC distinct ou un complément de AC-US004-02 après décision du responsable sécurité sur les politiques mesurables. | Le présent guide ne peut valider que le refus d'authentification générique. La limitation d'essais/alerte reste `INCONNU` et REQ-13-07 n'est pas acceptée par un simple refus d'identifiants erronés. |
| Seuils et politiques métier non fournis | Plusieurs AC demandent politique profil, fraîcheur, seuil de retrait, SLI/SLO, couverture support ou coûts; aucune valeur métier approuvée n'est présente dans le backlog. | Recommander que le responsable du domaine fournisse la décision et sa source avant le test qui en dépend; garder les cas purement négatifs/localisés exécutables sans valeur chiffrée. | Aucun chiffre d'exemple ne devient une valeur de production; le verdict métier reste `INCONNU`. |
| Étendue réelle du produit | Beaucoup de stories d'exploitation ne sont pas des routes ou composants existants. Les suites locales ne peuvent pas les accepter. | Recommander d'abord les preuves documentaires/table-top, puis construire sous mandat les capacités manquantes et tester chaque critère test-first. | Une revue de documents seule ne prouve ni l'exploitation réelle, ni l'intégration, ni les obligations légales. |

Ces constats ne modifient pas silencieusement les IDs, le périmètre ni les priorités déjà validés. Ils sont des recommandations de raffinement, pas des décisions prises au nom du porteur.

## 6. Ordre d'exécution proposé et portes

L'ordre ci-dessous est une **recommandation de sécurité**, non calendrier ni mandat supplémentaire :

1. **D — doc/gouvernance :** US-001, 002, 016–018, 021–024, 027–029. Qualifier responsabilités et politiques inconnues avant toute donnée réelle.
2. **U — doubles/local :** US-003–005, 007–011, 013–015, 019, 026; rejouer suites existantes et ajouter des tests avant de coder les lacunes identifiées.
3. **H — HTTP local :** US-006–008, 026, uniquement sur fixtures et loopback; vérifier réponses, cookies et routes sans IdP réel.
4. **I/B/O — intégration et opérations :** uniquement après mandat dédié, target fictive, opérateur, procédure de restauration, environnement compatible, preuve expurgée et arrêt non destructif. S06 réel reste séparé; une panne réelle n'est jamais couverte par ce guide.
5. **Acceptation :** revue AC par AC par personne désignée; vérifier que tous les BLOCKED/INCONNU sont résolus ou que l'histoire est explicitement refusée/non applicable avec décision; inscrire l'approbateur, la date, la version et le périmètre. Aucun test historique seul ne satisfait cette porte.

### Blocages actuellement connus

- Il n'existe pas de client/application métier cible qualifié ni d'inventaire accepté dans les preuves de Phase 1; les essais I/B restent donc hors portée pour une cible réelle.
- Les tests S04–S06 locaux existent, mais plusieurs AC demandent un flux humain, rôle, journal, incident, support, sauvegarde, restauration, export, TCO ou UI cible qui n'est pas livré dans le prototype.
- Les seuils de service, politiques de risque/fraîcheur, propriétaires, canaux, responsabilités légales et valeurs de coût restent à décider par les responsables concernés. La recommandation est de conserver ces points `INCONNU` et d'exécuter seulement les essais D/U/H actuellement sûrs; ne pas leur attribuer une valeur technique par défaut.
- Docker et PowerShell ne sont pas disponibles dans la sandbox Agent au moment de préparer ce document. Le résultat local Node ne représente pas l'environnement Windows de l'utilisateur. Le script `.ps1` est fourni pour collecte sur ce poste et n'a pas été exécuté ici.

## 7. Modèle de rapport `.txt` pour les vérifications par AC

Copier ce bloc une fois par AC ou le compléter dans un rapport de campagne; garder les rapports techniques séparés des décisions d'acceptation.

```text
EM AUTH — RAPPORT DE VÉRIFICATION
Campagne / version du guide:
Story / AC / REQ-13 / T13:
Commit testé / branche:
Date-heure + fuseau:
OS et versions pertinentes (sans nom de poste/utilisateur):
Niveau de preuve (D/U/H/I/B/O):
Environnement et identifiant fictif de cible:
Mandat/prérequis vérifié (référence; aucun secret):
Préconditions satisfaites / manquantes:
Étapes réellement exécutées:
Résultat observé (expurgé):
Verdict (NON EXÉCUTÉ / BLOCKED / INCONNU / ÉCHEC / PASS — niveau N):
Éléments de preuve et emplacement (sans secrets/données personnelles):
Écarts / limites / skips:
Vérificateur et revue:
Décision d'acceptation (si distincte; personne/date/périmètre):
```

**Règle de retour :** avant de joindre un `.txt`, relire et supprimer secrets, tokens, cookies, adresses privées, noms de poste et informations personnelles. Ne pas joindre `.env`, `lab-secrets.json`, fichiers HAR non expurgés ou captures d'écran de console administrateur.

## 8. Sources de procédure et limites

- [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md) — stories, critères AC, états et exigences reliées.
- `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf` — source approuvée v3.0 et T13.
- `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md` et `MVP_SCOPE.md` — contexte de traçabilité et priorités candidates.
- `app/README.md`, `app/package.json`, tests S04/S05/S06 — commandes et niveau de preuve des suites présentes.
- `Blueprint/Sprints/Sprint-06/Livrables-S06-4-5/GUIDE-DEBLOCAGE-S06-4.md` et `S06-4-PRECHECK-BLOCKED.txt` — bornes du travail S06; ce playbook ne les élargit pas.

Les références documentaires sont des sources de contexte; toute contradiction se résout selon la hiérarchie du backlog et du cahier v3. Une revue juridique, une inspection indépendante, une mesure réelle ou une décision de client doit être réalisée par les personnes compétentes et dûment mandatées. Ce guide n'est ni une certification ni une attestation de conformité.

---

**Fin de Phase 3 — guide complet livré pour examen.** La Phase suivante reste en attente d'un feu vert explicite de l'utilisateur.

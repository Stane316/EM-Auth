# Audit-bilan — IMP-01 : R01-A, R01-B, R01-C et R07-A

- **Date de consolidation :** 2026-11-03 UTC
- **Branche :** `arena/b6e9d1a0-em-auth`
- **Commit d’entrée de l’audit :** `967a53cb348dcb62eb78d0f3d8a05a97df12545a` (local et origin concordants; arbre propre)
- **Portée :** état documentaire, rapports d’exécution, AC et limites de preuve pour les quatre unités citées. Aucun registre canonique d’AC n’est modifié par cet audit.

## 1. Résumé exécutif

Les quatre unités ont produit du travail utile sur le produit EM AUTH et son laboratoire synthétique. Elles **n’établissent pas** la qualification d’une application cliente réelle, la conformité d’un traitement réel, ni l’acceptation des AC associés.

Distinction à garder à chaque bilan :

- **Travail de sous-phase réalisé** peut être `RÉALISÉ` pour sa portée documentaire/synthétique.
- **AC** garde ses statuts canoniques distincts d’implémentation, de vérification et d’acceptation. Les registres consultés indiquent `NON COMMENCÉE` / `NON EXÉCUTÉ` / `NON ACCEPTÉE` pour les AC concernés.
- **Banc synthétique** explique pourquoi le résultat ne s’étend pas à une application cliente. Cela ne résout pas, à lui seul, les décisions de propriétaire, finalité, rôle, destination, rétention, mandat ou approbation.
- **Manque d’application cliente** est une porte pour les affirmations et essais visant un client; ce n’est pas un empêchement à poursuivre le produit EM AUTH au moyen d’un scénario fictif clairement borné.

### État par unité

| Unité | Réalisation réellement documentée | Non exécuté / bloqué et motif principal | Synthétique seulement? | Statut des AC canoniques |
|---|---|---|---|---|
| **R01-A** | Cadrage d’EM AUTH comme produit en construction, owner déclaré, périmètre Web-first et scénario `EMAUTH-SYNTH-WEB-01`; tests locaux existants rejoués. | AC-US001-01 complet non vérifié : pas d’inventaire approuvé, daté et exhaustif d’une application candidate et de ses propriétaires/routes. L’application cliente réelle n’est pas désignée. 18 tests app ont été ignorés/bloqués; bench a 1 skip T-10 car Docker était absent. | Oui pour le scénario R01-A et les suites locales; skips liés aux préconditions d’intégration ne sont pas des succès. | Implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE`. |
| **R01-B** | Inventaire statique de **25 handlers** présents dans le checkout (7 BFF, 18 labo); 2 tests d’autorisation et 2 tests de frontière HTTP locale PASS; chemins directs non maîtrisés du labo étiquetés hors couverture. | Pas d’inventaire d’une RP cliente, ingress/proxy ni déploiement externe; toutes les routes non présentes dans les deux fichiers inspectés restent inconnues. Les tests ne prouvent pas les 25 routes individuellement ni les chemins d’un client. | Oui : résultats limités au code du laboratoire. Le banc contient des chemins de démonstration volontairement sans authentification réelle (`POST /lab/session/ouvrir`, `GET /lab/journal`). | Implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE` au registre. |
| **R01-C** | Matrice documentaire de 9 flux/lignes du labo et registre de 12 questions/décisions; aucune donnée réelle ni service démarré. | Aucun schéma client, finalité approuvée, catégorie nécessaire, propriétaire spécifique des flux, destinataire/sous-traitant réel, lieu ou durée sourcés. Le produit owner est identifié par R01-A; le rôle d’approbateur/propriétaire **des flux et décisions de données** reste à préciser. | Oui pour les chemins observés; les données de déploiement/client ne sont pas dans ce banc. | Pour AC-US023-01/02 : implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE` pour chacun. |
| **R07-A** | Catalogue candidat de 7 catégories techniques synthétiques, avec toutes exclues d’une réponse réelle; exemple `SYN-REQ-001` proposé comme procédure documentaire. | Allowlist réelle vide : ni périmètre du type de demande, ni finalité/champs autorisés, ni décideur de la nécessité ne sont déterminés. Aucun workflow produit de demande n’est présent. Aucun test produit n’a été lancé, car aucun comportement n’a changé et aucun parcours produit n’existe à tester. | En grande partie : les champs viennent de fixtures/lab. Toutefois, la définition du périmètre et l’approbation de l’allowlist sont des décisions de produit, pas un problème que la présence d’une app réelle résout toute seule. | AC-US024-01/02 : implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE` pour chacun. R07-A porte le premier AC, R07-B le second. |

**Conclusion de route :** on peut continuer les travaux synthétiques et documentaires. R07-A n’a pas encore une allowlist validée; R07-B/C réels ne sont pas prêts. Une simulation R07-B pourrait être préparée seulement comme tabletop explicitement fictif, avec ses propres limites et sans transfert de données.

## 2. Décisions déjà prises et frontière de leur portée

R01-A et les recommandations associées consignent les choix suivants comme validés/déclarés par le porteur :

1. **EM AUTH est le produit réel en construction**, à distinguer de toute application métier cliente/RP qui pourrait l’utiliser.
2. **Première version Web; mobile ensuite** comme évolution ultérieure à cadrer.
3. Le porteur se déclare **owner métier, applicatif et technique d’EM AUTH**.
4. Le scénario de labo retenu est **`EMAUTH-SYNTH-WEB-01`**; le dépôt et les fixtures synthétiques peuvent servir à des travaux locaux dans le mandat déjà donné.
5. Le directeur fera l’audit global à une étape avancée/finale, selon l’indication du porteur; cet audit final n’a pas été effectué ici.

Ces décisions débloquent le cadrage et les vérifications locales sur EM AUTH. Elles ne désignent pas un client, un owner de RP cliente, un responsable de traitement externe, un propriétaire nominatif pour chaque champ/route, un approbateur de transfert, ni une autorisation de contact, de déploiement ou de données réelles.

### Clarification d’une formulation antérieure

Le préflight initial de R01-A indiquait `BLOCKED` faute de cible/scénario. Ce relevé était une **photographie avant** les précisions du porteur. Le rapport d’exécution R01-A et son addendum (§§10–11) enregistrent ensuite le scénario synthétique et l’owner EM AUTH; ils prévalent pour l’état courant de la sous-phase. Le blocage client et l’AC-US001-01 incomplet demeurent.

De même, lorsque R01-C/R07-A indiquent « owner de flux/données non identifié », il faut lire **owner spécifique de la décision de données ou approbateur non identifié**. L’owner produit EM AUTH est déjà déclaré dans R01-A. Ce rôle produit ne vaut pas automatiquement désignation comme autorité juridique, propriétaire d’une application cliente ou approbateur de chaque transfert.

## 3. Analyse détaillée des blocages, causes et moyens de résolution

### R01-A — cadrage de cible et mandat

**Réalisé :** le produit et le scénario synthétique sont nommés et bornés; l’owner EM AUTH est déclaré; tests locaux du dépôt effectués. Le rapport qualifie R01-A de `RÉALISÉE` pour ce cadrage.

**Non exécuté :** l’observable complet AC-US001-01 n’est pas réalisé. L’AC exige un inventaire approuvé d’une application candidate — entrées, API, owners/responsables — avec preuve datée. Le cadrage d’EM AUTH et le nom d’un labo ne sont pas cet inventaire.

**Causes séparées :**
- **Limite synthétique :** `app/` et `/api/notes` démontrent des éléments du BFF/labo, pas une RP cliente autonome ou la couverture d’une application réelle.
- **Décision/cible manquante :** aucun client ou application métier à protéger, owner RP et approbateur de cet inventaire n’ont été désignés.
- **Environnement :** parmi les suites lancées, 18 tests app ont été ignorés/bloqués; le rapport ne les assimile pas à des PASS. Le bench a 1 test ignoré, T-10, avec Docker absent. Docker/Keycloak local pourrait débloquer certains tests d’intégration du laboratoire, mais ne résoudrait pas l’absence de cible/approbation cliente.

**Pour lever :** pour continuer le produit, le scénario synthétique actuel suffit. Pour l’AC client, il faudra une application précise, sa version/environnement, inventaire des routes, owner, approbateur et preuve datée; puis revoir le statut selon l’autorité compétente. La seule arrivée d’une vraie application ne donne pas automatiquement mandat d’accès ni acceptation.

### R01-B — surfaces/routes et chemins directs

**Réalisé :** 25 déclarations Express repérées statiquement dans `app/server.mjs` et `app/lab/s05-lab.mjs`. Deux tests ciblés d’autorisation et deux de frontière HTTP locale ont réussi. Le rapport a explicitement marqué hors couverture les chemins de rôle simulé et de journal non authentifiés; le produit n’est pas présenté comme entièrement protégé.

**Non exécuté :** AC-US001-02 demeure non exécuté/non accepté. La revue ne concerne ni un ingress, reverse proxy, hôte déployé, ni les routes d’une RP cliente réelle. Le résultat ne vérifie pas tous les handlers individuellement et n’est pas une découverte exhaustive des routes générées hors des fichiers observés.

**Causes séparées :**
- **Limite synthétique/périmètre :** les 25 routes sont celles du checkout du labo; aucune cible cliente n’est intégrée.
- **Niveau de preuve :** inspection statique + tests ciblés, sans scan d’hôte, parcours navigateur exhaustif ni test d’un proxy réel. Ces opérations ne sont pas nécessaires pour la matrice du labo et ne sont pas autorisées sur une cible non désignée.
- **Risque du labo lui-même :** `POST /lab/session/ouvrir` permet le choix d’un rôle fictif sans authentification/CSRF; `GET /lab/journal` ne requiert pas de session. Ils sont des surfaces de démonstration explicitement hors couverture d’authentification réelle.

**Recommandation immédiate :** maintenir le laboratoire lié à localhost et ne pas l’exposer publiquement. Avant de rendre ces routes accessibles au-delà du poste local, les protéger/retirer du chemin public et refaire les contrôles selon l’architecture autorisée. Pour un futur client, refaire un inventaire distinct à partir de son code/configuration/ingress; ne pas « transférer » les 25 routes du labo dans sa couverture.

### R01-C — finalités, transferts et décisions de données

**Réalisé :** cartographie documentaire de flux techniques synthétiques et questions structurées. Aucun service n’a été lancé; aucun test produit n’était adapté à cette tâche documentaire.

**Non exécuté :** AC-US023-01/02 restent non exécutés/non acceptés. Les matrices décrivent le comportement local, mais ne documentent pas les responsabilités et décisions exigées pour un service qualifié réel.

**Causes qui ne sont pas simplement “banc synthétique” :**
- le banc ne contient pas de schéma d’une application cliente ni un flux déployé;
- la finalité/nécessité de chaque champ et la liste de catégories retenues n’ont pas été décidées;
- l’owner produit EM AUTH existe, mais le décideur de finalité, l’approbateur des flux, les destinataires/tiers, lieux, rôle de chaque partie, durée et politique de journaux ne sont pas précisés pour le traitement considéré;
- l’autorité qui qualifie les obligations n’est pas désignée; aucun avis juridique n’est fourni ni inféré.

**Pour lever :** pour le labo, le porteur peut décider la finalité et l’allowlist du jeu fictif en tant qu’owner produit, sans conclure sur la légalité d’un traitement. Pour une app cliente réelle, son owner et les autorités/responsabilités propres au client et au déploiement devront également être fournis. Une vraie app aide à observer les champs; elle ne décide pas leur nécessité, les durées ou la responsabilité à la place des owners compétents.

### R07-A — catalogue minimal de demande

**Réalisé :** inventaire candidat de sept catégories techniques synthétiques et démonstration documentaire d’un refus par absence d’allowlist. Les candidats — subject, e-mail, rôles, notes synthétiques, métadonnées WebAuthn, secrets/cookies/tokens et événements de journal — sont exclus d’une réponse réelle.

**Non exécuté :** AC-US024-01 n’est pas vérifié; aucun parcours de demande produit, jeu de champs approuvé ou test de non-export n’existe. AC-US024-02 relève d’abord de R07-B.

**Causes séparées :**
- **Limite du labo :** fixtures de comptes/notes ne sont pas un corpus de données de demande et ne démontrent pas un workflow.
- **Décision de produit requise, même en synthétique :** type de demande à simuler, catégorie/champs fictifs à autoriser, but de la démonstration, champs à exclure et owner qui approuve cet allowlist de démonstration.
- **Dépendance à R03/R07-B :** identité/sujet, rôle, responsable et canal n’ont pas de workflow produit effectif. Les rôles dans une fixture sont des doubles, non une preuve d’habilitation humaine.

**Pour lever :** valider d’abord un scénario de démonstration synthétique et sa mini-allowlist; ensuite table-top séparé R07-B peut exercer le refus/routage avec des acteurs fictifs. Aucune de ces étapes ne mettra à jour l’acceptation canonique ou n’autorisera un export réel.

## 4. Recommandation de route la plus faisable

### Option recommandée : deux voies séparées, avec le labo comme voie immédiate

**Voie A — continuer EM AUTH local/synthétique :**
1. Maintenir `EMAUTH-SYNTH-WEB-01`, Web-first et l’owner EM AUTH déclaré.
2. Garder le service localhost; traiter les deux routes directes R01-B comme hors couverture tant qu’elles ne sont pas corrigées/isolées.
3. Pour R07, obtenir une décision du porteur sur le scénario de demande et les champs de démonstration avant de revendiquer un catalogue minimal. Puis effectuer R07-B/C uniquement en tabletop/fixture et documenter les doubles.
4. Revoir les tests ignorés du rapport R01-A : démarrer Docker/Keycloak **uniquement pour le banc local** si ces cas sont encore utiles et si les préconditions du test sont satisfaites; conserver skip si le service n’est pas disponible. Cela améliore la preuve locale, pas une preuve client.
5. Préserver les statuts canoniques tant que les observables complets et la décision d’acceptation ne sont pas revus par la personne autorisée.

**Voie B — éventuelle application cliente réelle :**
1. Attendre la désignation de l’application et de son owner/approbateur; obtenir un mandat distinct avant accès/test.
2. Refaire R01-A/B/C sur cette cible : frontières et env; inventaire réel des routes/direct paths; flux et champs vérifiés avec les responsables.
3. Ne raccorder R07 à cette cible qu’après approbation de ses catégories, rôles, destinataires, lieux et durées selon les sources compétentes.
4. Rejouer les preuves adaptées par AC et soumettre l’acceptation à son autorité. Le laboratoire ne devient pas rétrospectivement une preuve d’intégration.

**Pourquoi cette option :** elle permet au produit d’avancer sans attendre un client, limite l’investissement à des tests réversibles et réutilise le travail déjà livré. En parallèle, elle empêche que des tests en mémoire, fixtures et routes de démonstration soient présentés comme couverture d’une application cliente.

## 5. Recommandation concrète soumise au porteur — R07-A

Pour lever le blocage de **la démonstration synthétique seulement**, je recommande une demande fictive par une personne fictive concernant son propre profil de laboratoire, avec la mini-allowlist candidate suivante :

| Proposition pour l’exercice seulement | Statut proposé |
|---|---|
| `subject` (identifiant synthétique) et `email` (adresse de domaine réservé) | Champs candidats de la démo; nécessité à valider par le porteur comme owner EM AUTH. Aucune donnée réelle. |
| `roles` | Exclu de la réponse de la démo par défaut : claim d’autorisation interne, pas automatiquement une donnée à restituer. Peut être changé par décision du porteur pour le scénario fictif. |
| Credential IDs, clés privées, assertion/challenge, mot de passe, OTP, session cookie, jetons, secret client et journal complet | Exclus définitivement du jeu de preuve et de la réponse synthétique. Ne pas demander ni afficher de valeurs. |
| Destination, durée, destinataire et responsabilité de service réel | `INCONNU`; ne pas remplir avec des valeurs de laboratoire. |

Cette proposition **n’est pas encore une décision prise** : elle ne s’appuie pas sur une obligation juridique et ne fixe pas le catalogue client. Le choix recommandé est d’autoriser ces deux champs seulement pour le scénario synthétique, garder les rôles exclus et n’ouvrir aucun export réel. Le porteur peut valider ou corriger cette recommandation.

### Décisions à valider/contredire avant R07-B

1. **Portée de l’owner EM AUTH :** confirmez-vous que votre rôle d’owner métier/applicatif inclut la décision sur la finalité et les champs du seul scénario `EMAUTH-SYNTH-WEB-01` — sans vous attribuer par défaut le rôle d’autorité de traitement d’un client réel?
2. **Mini-allowlist synthétique :** validez-vous `subject` + `email` comme sortie fictive du scénario, avec `roles` et toutes les données d’authentification/log exclues? Sinon, donnez la correction voulue, en restant sur les fixtures fictives.
3. **RP séparée :** recommandation actuelle : ne pas créer une nouvelle application de démonstration et ne pas assimiler `/api/notes` à une gestion de profil; garder une fixture/tabletop distincte pour R07. Un endpoint/app de demande ne se justifiera qu’après décision d’architecture et test-first.

Aucune réponse à ces questions n’est présumée dans cet audit. R07-B réel, données réelles, transfert externe et acceptation restent bloqués jusqu’aux décisions et autorités nécessaires.

## 6. État AC — synthèse sans promotion

| AC | Sous-phase primaire | Implémentation | Verdict de vérification | Acceptation | Ce que les quatre unités ont apporté | Ce qu’il manque pour réévaluer |
|---|---|---|---|---|---|---|
| AC-US001-01 | R01-A | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Produit/owner et scénario synthétique cadrés | Inventaire approuvé et preuve datée des entrées/API/owners d’une cible précise |
| AC-US001-02 | R01-B | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | 25 routes du dépôt inspectées; limites et chemins locaux directs hors couverture explicités | Inventaire d’une cible/application et de tous chemins directs pertinents; revue/approbation au niveau requis |
| AC-US023-01 | R01-C | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Matrice des flux techniques labo et questions d’arbitrage | Finalité/nécessité/champs, accès, sous-traitants, lieux, durée, responsabilités pour un service qualifié, sourcés et revus |
| AC-US023-02 | R01-C | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Porte d’arrêt et escalade consignée dans le scénario documentaire | Une destination/rôle/obligation réelle qualifiée ou un test d’arrêt autorisé et une escalade vers un décideur désigné |
| AC-US024-01 | R07-A | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Sept candidats synthétiques inventoriés et maintenus hors allowlist | Un parcours défini, revue champ-par-champ, finalité, besoin, décision owner et test/refus de champ non allowlist selon niveau requis |
| AC-US024-02 | R07-B | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Aucun travail R07-B n’est crédité par R07-A | Identité/rôle, owner/canal et destination déterminés ou tabletop fictif annoncé; absence d’exposition prouvée au niveau autorisé |

Le statut de réalisation de chaque sous-phase ne doit pas être substitué à ces statuts AC. La présence de la matrice, un `PASS` de script Phase 5 ou un test synthétique ne met pas à jour le registre canonique.

## 7. Convention de bilan pour toutes les prochaines sous-phases

À partir de R07-B (et ensuite pour toute phase IMP-01), le bilan devra comporter, par AC et par unité :

1. **Réalisé / non réalisé / non exécuté / bloqué / inconnu**, sans fusionner les statuts.
2. **Cause précise**, classée au minimum comme : limite du banc synthétique; prérequis d’environnement/outillage; cible/donnée/owner absent; décision produit/politique en attente; mandat/autorité manquant; exclusion volontaire.
3. **Ce qu’un passage à une vraie application résoudrait**, et ce qu’il ne résoudrait pas automatiquement (approbation, finalité, rétention, autorité, canal, tests et acceptation).
4. **Recommandation pour lever chaque blocage**, son niveau (décision du porteur, autorité organisationnelle/directeur, prérequis technique, ou cible externe) et les conséquences de l’option recommandée.
5. Statut d’implémentation, verdict de vérification, preuve/niveau, et statut d’acceptation rapportés séparément; aucune acceptation canonique sans décision habilitée.

## 8. Vérifications de cet audit

Cette consolidation est documentaire : aucune commande produit, cible, service, donnée réelle ou test runtime n’a été utilisé. Les AC/status sont rapprochés des rapports R01-A/B, des artefacts R01-C/R07-A et des registres canoniques; aucun registre canonique n’est modifié par cette note.

Contrôles exécutés pour ce document : contrôle de différences sans index (`git diff --no-index --check` contre `/dev/null`, sans erreur d’espacement après correction), vérification de ses **19 liens locaux** (aucun manquant) et `python scripts/phase5/check_phase5_plan.py` (`PASS` : 14 sprints, 43 sous-phases, 66/66 AC primaires). Le checker Phase 5 est structurel; il ne vérifie pas les conclusions de l’audit, ne lance aucun test produit et ne constitue pas une acceptation.

## 9. Sources dans le dépôt

- R01-A : [rapport d’exécution](R01/R01A/RAPPORT-EXECUTION-R01-A-2026-11-03.md), [cadrage de cible](R01/R01A/CADRAGE-CIBLE-R01-A-2026-11-03.md), [recommandations de route](R01/R01A/RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md), [préflight initial](R01/R01A/PREFLIGHT-REPORT-2026-11-03.md).
- R01-B : [rapport d’exécution](R01/R01B/RAPPORT-EXECUTION-R01-B-2026-11-03.md), [matrice des surfaces](R01/R01B/MATRICE-SURFACES-R01-B-2026-11-03.md).
- R01-C : [matrice des flux et finalités](R01/R01C/MATRICE-FLUX-FINALITES-R01-C-2026-11-03.md), [registre de décisions](R01/R01C/REGISTRE-DECISIONS-R01-C-2026-11-03.md).
- R07-A : [catalogue candidat](R07/R07A/CATALOGUE-CANDIDAT-R07-A-2026-11-03.md).
- Sources AC/statut : [backlog](../../Product-Management/PRODUCT_BACKLOG.md), [registre de statut](../../Product-Management/STORY_STATUS_REGISTER.csv), [registre d’acceptation](../../Product-Management/ACCEPTANCE_REGISTER.md), [crosswalk AC](../../Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv), [trace AC–sous-phase](../../Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv).
- Masters/stratégie : [master IMP-01](IMPLEMENTATION-MASTER.md), [master R01](R01/SPRINT-MASTER.md), [master R07](R07/SPRINT-MASTER.md), [décisions et risques](../../Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md), [stratégie de test et démonstration](../../Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md).

`Blueprint/` est consulté seulement comme source historique/corroborative; il n’est pas utilisé pour inférer un client, une approbation, une obligation ou une autorisation actuelle.

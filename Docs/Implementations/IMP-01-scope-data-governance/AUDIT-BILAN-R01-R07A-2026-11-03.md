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
| **R01-C** | Matrice documentaire de 9 flux/lignes du labo et registre de 12 questions/décisions; aucune donnée réelle ni service démarré. | Le porteur décide maintenant les finalités/champs du scénario EM AUTH synthétique. Aucun schéma client, destinataire/sous-traitant réel, lieu/région ou durée client n’est sourcé. | Oui pour les chemins observés; les données de déploiement/client ne sont pas dans ce banc. | Pour AC-US023-01/02 : implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE` pour chacun. |
| **R07-A** | Catalogue candidat de 7 catégories techniques synthétiques; mini-allowlist de démo décidée séparément par le porteur (`subject` + `email`), rôles et secrets exclus. | Allowlist réelle vide et bloquée; aucun parcours produit de demande n’existe. Le test produit n’a pas été lancé dans R07-A car aucun comportement de demande n’existait à tester. | Oui : les champs admis sont fictifs. La décision de produit est maintenant résolue pour la démo, pas pour un client. | AC-US024-01 : implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE`. R07-A porte cet AC. AC-US024-02 relève de R07-B et garde les mêmes statuts canoniques. |

**Conclusion de route mise à jour après la décision du porteur :** Voie A synthétique prioritaire; la mini-allowlist de démonstration `subject` + `email` est approuvée, avec `roles` et secrets exclus. Voie B reste une piste ultérieure distincte pour une cible réelle mandatée. R07-B peut démarrer en tabletop fictif dirigé vers le rôle logique d’owner du projet (porteur); le rapport tabletop est maintenant produit. Aucun parcours UI/API, transfert réel ou test/acceptation canonique n’en découle.

## 2. Décisions déjà prises et frontière de leur portée

R01-A et les recommandations associées consignent les choix suivants comme validés/déclarés par le porteur :

1. **EM AUTH est le produit réel en construction**, à distinguer de toute application métier cliente/RP qui pourrait l’utiliser.
2. **Première version Web; mobile ensuite** comme évolution ultérieure à cadrer.
3. Le porteur se déclare **owner métier, applicatif et technique d’EM AUTH**.
4. Le scénario de labo retenu est **`EMAUTH-SYNTH-WEB-01`**; le dépôt et les fixtures synthétiques peuvent servir à des travaux locaux dans le mandat déjà donné.
5. Le porteur est l’unique owner et décideur de produit/technique du projet EM AUTH. Le directeur intervient dans les demandes monétaires/budgétaires et la revue-cadrage finale selon la directive du porteur; cette revue finale n’a pas été effectuée ici.

Ces décisions débloquent les choix internes et vérifications locales sur EM AUTH; le porteur est l’unique décideur projet. Elles ne désignent toujours pas un client ni son owner RP/responsable externe et ne constituent pas une autorisation de contact, déploiement ou données réelles. Une autorité externe ou une obligation applicable, lorsqu’elle est pertinente pour une vraie cible, demeure à qualifier sans réattribuer au directeur un rôle projet ordinaire.

### Clarification d’une formulation antérieure

Le préflight initial de R01-A indiquait `BLOCKED` faute de cible/scénario. Ce relevé était une **photographie avant** les précisions du porteur. Le rapport d’exécution R01-A et son addendum (§§10–11) enregistrent ensuite le scénario synthétique et l’owner EM AUTH; ils prévalent pour l’état courant de la sous-phase. Le blocage client et l’AC-US001-01 incomplet demeurent.

Les rapports R01-C/R07-A reflètent leur photographie initiale. Depuis la directive du porteur du 2026-11-03, l’owner EM AUTH et décideur des choix de données **du scénario synthétique** est connu : le porteur seul. Restent inconnus les owners/responsabilités propres à toute application ou organisation cliente. L’owner produit ne vaut pas automatiquement qualité juridique ou autorité sur un tiers.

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
- pour le scénario EM AUTH local, le porteur décide maintenant la finalité de la démonstration et la mini-allowlist; les destinataires/tiers, régions, rétentions et règles de journalisation d’un déploiement réel restent inconnus;
- aucune qualification juridique ou obligation d’une application cliente n’est établie par la seule décision interne du porteur; aucun avis juridique n’est fourni ni inféré.

**État et suite :** la décision du porteur lève le blocage de décision pour le jeu fictif seulement. Pour une app cliente réelle, son owner et les responsabilités propres au client/déploiement devront être établis séparément. Une vraie app aidera à observer les champs, mais ne décidera pas à elle seule leur nécessité, les durées ou les responsabilités.

### R07-A — catalogue minimal de demande

**Réalisé :** inventaire candidat de sept catégories techniques synthétiques et démonstration documentaire d’un refus par absence d’allowlist. Les candidats — subject, e-mail, rôles, notes synthétiques, métadonnées WebAuthn, secrets/cookies/tokens et événements de journal — sont exclus d’une réponse réelle.

**Non exécuté :** AC-US024-01 n’est pas vérifié; aucun parcours de demande produit, jeu de champs approuvé ou test de non-export n’existe. AC-US024-02 relève d’abord de R07-B.

**Causes séparées :**
- **Limite du labo :** fixtures de comptes/notes ne sont pas un corpus de données de demande et ne démontrent pas un workflow.
- **Décision de produit synthétique :** désormais résolue par le porteur : `subject` et `email` admis dans la seule réponse fictive; `roles` et secrets exclus. Ce choix ne constitue pas une allowlist réelle.
- **Dépendance à R03/R07-B :** l’identité/sujet et les rôles du système réel et les canaux client n’ont pas de workflow effectif. Le propriétaire du projet est maintenant identifié comme destination logique tabletop; les rôles dans une fixture restent des doubles, non une preuve d’habilitation humaine.

**Suite :** le tabletop R07-B a été réalisé/documenté avec le porteur comme destinataire logique et sans notification. Une UI/API de demande reste absente; aucun de ces travaux ne met à jour l’acceptation canonique ou n’autorise un export réel.

## 4. Recommandation de route la plus faisable

### Option recommandée : deux voies séparées, avec le labo comme voie immédiate

**Voie A — continuer EM AUTH local/synthétique :**
1. Maintenir `EMAUTH-SYNTH-WEB-01`, Web-first et l’owner EM AUTH déclaré.
2. Garder le service localhost; traiter les deux routes directes R01-B comme hors couverture tant qu’elles ne sont pas corrigées/isolées.
3. Appliquer la décision du porteur R07-A : `subject` + `email` fictifs permis dans l’exercice seulement; rôles et secrets exclus; aucune allowlist réelle.
4. Continuer R07-B en tabletop puis concevoir la UI; le tableau d’exercice existe dans le rapport R07-B. Construire/tester le parcours produit séparément avant toute revendication AC.
5. Si les tests ignorés de R01-A restent utiles, démarrer Docker/Keycloak **uniquement pour le banc local** sur le poste qui le permet; cela améliore la preuve locale, pas une preuve client.
6. Préserver les statuts canoniques; le porteur, owner du projet, prend les décisions internes. Son choix ne remplace pas les exigences/mandats applicables à une cible externe.

**Voie B — éventuelle application cliente réelle :**
1. Attendre la désignation de l’application et de son owner/approbateur; obtenir un mandat distinct avant accès/test.
2. Refaire R01-A/B/C sur cette cible : frontières et env; inventaire réel des routes/direct paths; flux et champs vérifiés avec les responsables.
3. Ne raccorder R07 à cette cible qu’après approbation de ses catégories, rôles, destinataires, lieux et durées selon les sources compétentes.
4. Rejouer les preuves adaptées par AC et soumettre l’acceptation à son autorité. Le laboratoire ne devient pas rétrospectivement une preuve d’intégration.

**Pourquoi cette option :** elle permet au produit d’avancer sans attendre un client, limite l’investissement à des tests réversibles et réutilise le travail déjà livré. En parallèle, elle empêche que des tests en mémoire, fixtures et routes de démonstration soient présentés comme couverture d’une application cliente.

## 5. Décision du porteur enregistrée — R07-A

Le porteur a explicitement validé la recommandation pour une demande fictive concernant un profil de laboratoire, avec cette mini-allowlist **limitée au scénario synthétique** :

| Proposition pour l’exercice seulement | Statut proposé |
|---|---|
| `subject` (identifiant synthétique) et `email` (adresse de domaine réservé) | Inclus dans la réponse fictive de démonstration; décision du porteur. Aucune donnée réelle. |
| `roles` | Exclu de la réponse de la démo par défaut : claim d’autorisation interne, pas automatiquement une donnée à restituer. Peut être changé par décision du porteur pour le scénario fictif. |
| Credential IDs, clés privées, assertion/challenge, mot de passe, OTP, session cookie, jetons, secret client et journal complet | Exclus définitivement du jeu de preuve et de la réponse synthétique. Ne pas demander ni afficher de valeurs. |
| Destination, durée, destinataire et responsabilité de service réel | `INCONNU`; ne pas remplir avec des valeurs de laboratoire. |

Cette décision porte uniquement sur les fixtures et la démo EM AUTH; elle n’est ni une conclusion juridique ni un catalogue client. `roles` restent exclus et aucun export réel n’est autorisé.

### Portée confirmée et étapes restantes avant l’implémentation produit R07-B

Le porteur a confirmé qu’il prend seul les décisions projet de produit/technique; le directeur intervient pour les décisions monétaires/budgétaires et la revue-cadrage finale. Il a validé la Voie A prioritaire, la Voie B ultérieure et la mini-allowlist synthétique. La recommandation reste de ne pas créer une RP de démo séparée ni de prétendre que `/api/notes` est le parcours de demande.

R07-B peut avancer en tabletop fictif, désormais documenté dans [`RAPPORT-TABLETOP-R07-B-2026-11-03.md`](R07/R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md). La suite UI doit être définie/test-first; aucune réponse réelle, notification, accès externe ou acceptation d’AC n’est autorisé par cette décision.

## 6. État AC — synthèse sans promotion

| AC | Sous-phase primaire | Implémentation | Verdict de vérification | Acceptation | Ce que les quatre unités ont apporté | Ce qu’il manque pour réévaluer |
|---|---|---|---|---|---|---|
| AC-US001-01 | R01-A | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Produit/owner et scénario synthétique cadrés | Inventaire approuvé et preuve datée des entrées/API/owners d’une cible précise |
| AC-US001-02 | R01-B | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | 25 routes du dépôt inspectées; limites et chemins locaux directs hors couverture explicités | Inventaire d’une cible/application et de tous chemins directs pertinents; revue/approbation au niveau requis |
| AC-US023-01 | R01-C | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Matrice des flux techniques labo et questions d’arbitrage | Finalité/nécessité/champs, accès, sous-traitants, lieux, durée, responsabilités pour un service qualifié, sourcés et revus |
| AC-US023-02 | R01-C | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Porte d’arrêt et escalade consignée dans le scénario documentaire | Une destination/rôle/obligation réelle qualifiée ou un test d’arrêt autorisé et une escalade vers un décideur désigné |
| AC-US024-01 | R07-A | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Sept candidats synthétiques inventoriés et maintenus hors allowlist | Un parcours défini, revue champ-par-champ, finalité, besoin, décision owner et test/refus de champ non allowlist selon niveau requis |
| AC-US024-02 | R07-B | `NON COMMENCÉE` | `NON EXÉCUTÉ` | `NON ACCEPTÉE` | Tabletop documentaire parcouru; propriétaire logique connu dans le scénario | Un workflow UI/API testable, contrôles d’identité/rôle et absence de fuite observés dans une exécution adaptée; aucun message/canal réel n’est requis pour la simulation |

Le statut de réalisation de chaque sous-phase ne doit pas être substitué à ces statuts AC. La présence de la matrice, un `PASS` de script Phase 5 ou un test synthétique ne met pas à jour le registre canonique.

## 7. Convention de bilan pour toutes les prochaines sous-phases

Pour toute phase IMP-01, en particulier la suite de R07-B, le bilan devra comporter, par AC et par unité :

1. **Réalisé / non réalisé / non exécuté / bloqué / inconnu**, sans fusionner les statuts.
2. **Cause précise**, classée au minimum comme : limite du banc synthétique; prérequis d’environnement/outillage; cible/donnée/owner absent; décision produit/politique en attente; mandat/autorité manquant; exclusion volontaire.
3. **Ce qu’un passage à une vraie application résoudrait**, et ce qu’il ne résoudrait pas automatiquement (approbation, finalité, rétention, autorité, canal, tests et acceptation).
4. **Recommandation pour lever chaque blocage**, son niveau (décision du porteur, autorité organisationnelle/directeur, prérequis technique, ou cible externe) et les conséquences de l’option recommandée.
5. Statut d’implémentation, verdict de vérification, preuve/niveau, et statut d’acceptation rapportés séparément; aucune acceptation canonique sans décision habilitée.

## 8. Vérifications de cet audit

Cette consolidation est documentaire : aucune commande produit, cible, service, donnée réelle ou test runtime n’a été utilisé. Les AC/status sont rapprochés des rapports R01-A/B, des artefacts R01-C/R07-A et des registres canoniques; aucun registre canonique n’est modifié par cette note.

Contrôles exécutés pour ce document : contrôle de différences sans index (`git diff --no-index --check` contre `/dev/null`, sans erreur d’espacement après correction), vérification de ses **27 liens locaux** (aucun manquant) et `python scripts/phase5/check_phase5_plan.py` (`PASS` : 14 sprints, 43 sous-phases, 66/66 AC primaires). Le checker Phase 5 est structurel; il ne vérifie pas les conclusions de l’audit, ne lance aucun test produit et ne constitue pas une acceptation.

## 9. Sources dans le dépôt

- R01-A : [rapport d’exécution](R01/R01A/RAPPORT-EXECUTION-R01-A-2026-11-03.md), [cadrage de cible](R01/R01A/CADRAGE-CIBLE-R01-A-2026-11-03.md), [recommandations de route](R01/R01A/RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md), [préflight initial](R01/R01A/PREFLIGHT-REPORT-2026-11-03.md).
- R01-B : [rapport d’exécution](R01/R01B/RAPPORT-EXECUTION-R01-B-2026-11-03.md), [matrice des surfaces](R01/R01B/MATRICE-SURFACES-R01-B-2026-11-03.md).
- R01-C : [matrice des flux et finalités](R01/R01C/MATRICE-FLUX-FINALITES-R01-C-2026-11-03.md), [registre de décisions](R01/R01C/REGISTRE-DECISIONS-R01-C-2026-11-03.md).
- R07-A : [catalogue candidat](R07/R07A/CATALOGUE-CANDIDAT-R07-A-2026-11-03.md).
- Décision propriétaire et orientation : [décision du porteur](DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).
- R07-B : [prompt](R07/R07B/PROMPT.md), [rapport tabletop](R07/R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md), [guide local et captures](R07/DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md).
- Sources AC/statut : [backlog](../../Product-Management/PRODUCT_BACKLOG.md), [registre de statut](../../Product-Management/STORY_STATUS_REGISTER.csv), [registre d’acceptation](../../Product-Management/ACCEPTANCE_REGISTER.md), [crosswalk AC](../../Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv), [trace AC–sous-phase](../../Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv).
- Masters/stratégie : [master IMP-01](IMPLEMENTATION-MASTER.md), [master R01](R01/SPRINT-MASTER.md), [master R07](R07/SPRINT-MASTER.md), [décisions et risques](../../Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md), [stratégie de test et démonstration](../../Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md).

`Blueprint/` est consulté seulement comme source historique/corroborative; il n’est pas utilisé pour inférer un client, une approbation, une obligation ou une autorisation actuelle.

## 10. Mise à jour après validation du porteur — R07-B et interface

La directive du porteur du 2026-11-03 ferme les décisions proposées dans l’ancienne section 5 : le porteur est l’unique owner/décideur produit et technique; le directeur n’intervient que pour une décision budgétaire/monétaire et la revue-cadrage finale. Le porteur valide Voie A en priorité, Voie B plus tard, et la mini-allowlist synthétique `subject` + `email`, avec rôles/secrets exclus. Le document de décision [`DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md) est désormais la référence consolidée; les addenda aux rapports R01-A, R01-C et R07-A alignent leurs photographies historiques sans effacer leur état à la date de revue.

**R07-B : oui, on peut poursuivre maintenant en voie A fictive.** Un tabletop documenté figure dans [`R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md`](R07/R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md). Le porteur est la destination logique de rôle; aucune notification n’a été envoyée. Cette avancée documentaire ne change pas les registres canoniques : AC-US024-02 reste non commencé, non exécuté et non accepté, car le parcours UI/API et le canal de produit n’existent pas dans l’application.

### Banc synthétique et Figma : complémentarité, pas opposition

Le banc synthétique protège la **preuve des comportements techniques** (OIDC/session, CSRF, contrôle d’accès, refus, minimisation) tout en gardant les données fictives et les cas répétables. Figma sert à éprouver la **compréhension du parcours, la hiérarchie visuelle, les messages, la navigation et l’accessibilité**. La maquette seule ne prouve pas les contrôles serveur; le banc seul ne prouve pas que l’interface est utilisable. Le projet avait commencé par le banc sur recommandation de risque réduit et de démonstration fictive; le coût constaté est le retard de l’UX/UI. L’ajustement recommandé est de développer désormais maquette/prototype visuel et tests synthétiques en parallèle, avant d’étendre le backend de demandes.

### Captures d’écran — limite constatée et prochaine action

Le code courant sert de petits fragments HTML directement via Express; aucune page CSS/Figma de demande R07 n’a été trouvée. Dans ce sandbox, Docker/Compose et un navigateur/moteur de rendu exploitable ne sont pas disponibles; l’app OIDC nécessite en plus Keycloak et un secret local. Les dépendances Node ont été installées et `npm run test:stable` a donné **77 tests, 69 PASS, 0 échec, 8 ignorés/bloqués**. Ce sont des tests S04/S05; ils n’ajoutent aucune preuve R07 et ne produisent pas de capture. Aucune capture ou UI fictive n’est jointe en remplacement.

Le porteur peut démarrer le parcours actuel sur son poste en suivant [`R07/DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md`](R07/DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md), puis joindre des captures expurgées. Ce guide montre seulement l’interface existante; l’écran de demande R07 devra d’abord être conçu puis implémenté avant de pouvoir être capturé.

### Décision de progression

- **R07-B tabletop synthétique : démarrable maintenant; la première revue documentaire est faite.**
- **R07-B produit/UI : pas encore livré.** La prochaine tranche visuelle/fonctionnelle doit spécifier les écrans et états; implémenter avec tests-first et vérifier au navigateur local.
- **AC-US024-02 :** reste non commencé/non exécuté/non accepté jusqu’à preuve de comportement dans un workflow; le tabletop n’est pas promu en AC.
- **Voie B réelle :** pas démarrée; cible/mandat propres à cette application restent requis.
- **Décision directeur :** aucune requise pour le travail local sans frais; une dépense de service devrait être soumise au porteur pour décision budgétaire avec le directeur selon son mandat.

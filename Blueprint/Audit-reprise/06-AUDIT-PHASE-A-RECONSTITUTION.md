# Phase A — Audit et reconstitution de l’état réel d’EM AUTH

**Date de l’audit : 2026-11-03 (UTC, date de référence de la session)**
**Branche de travail :** `arena/b6e9d1a0-em-auth`
**Périmètre :** audit documentaire, Git, code, configurations et tests non live.
**Décision :** aucune réécriture ou implémentation fonctionnelle pendant cette phase. Les suites locales ont été rejouées; aucun serveur, conteneur, navigateur, compte ou service n’a été démarré.

## 1. Résumé exécutif

EM AUTH n’est ni un simple dossier de conception ni un produit prêt à déployer. Le dépôt contient un laboratoire réellement construit dans le code : banc Keycloak/PostgreSQL configuré, BFF Express/OIDC, ressource synthétique, modules MFA/récupération S05 et suites de tests. Des documents archivés rapportent des essais sur le poste utilisateur, et le mandat présent confirme que le banc a fonctionné sur poste. Ces faits sont limités à leurs périmètres de laboratoire et à leurs preuves respectives.

Le point de rupture actuel est S06 : le contrat et les tests-first existent, mais les modules applicatifs de lifecycle attendus n’existent pas. Le rejeu de la suite S06 dans ce workspace se termine par 31 échecs fonctionnels et 10 tests ignorés. Aucun comportement live de retrait/révocation n’a été observé et aucun délai n’est mesuré. La suite S07–S12 appartient au plan indicatif, pas à une exécution acquise.

La confusion G1/G2 s’explique en partie par des **portées différentes et des documents de périodes différentes** : S02 marque G1 et G2 non franchies; S03 rapporte ensuite une autorisation et une exécution de banc synthétique; G1, qui concerne le cadre produit/ressources/versions avant construction cible, n’est pas levée par le banc. Le message de mission actuel confirme le fonctionnement du banc et l’approbation de la roadmap comme guide indicatif. Les anciens documents qui disent l’inverse devront être corrigés ou annotés, pas silencieusement remplacés.

**Recommandation de suite :** conserver le code et tests utiles; clarifier/documenter les portes et la portée du laboratoire; traiter les dates/provenances contradictoires; revoir le contrat S06 avant d’implémenter; poursuivre par petites unités vérifiables. Il n’y a pas de raison établie de réécrire l’application ni d’ajouter une nouvelle technologie à ce stade.

## 2. Méthode et limites de l’audit

### Contrôles effectués

- Lecture des bilans S01–S06, des docs S02 sur les portes, des bilans S03–S05, du précontrôle S06, du contrat S06.2 et des tests/fixtures S06.3.
- Lecture de la définition des portes dans `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md`, du statut de roadmap, de la configuration CI, des manifests et des fichiers `app/package.json`, `bench/package.json`.
- Inspection statique de `app/server.mjs`, des modules BFF/MFA déjà examinés, du contenu des tests S06 et de la présence/absence des modules lifecycle.
- Vérification en lecture seule des refs Git locales/distantes et comparaison par empreinte du contenu de travail avec l’arbre de la branche Arena distante.
- Rejeu des suites `npm test` dans `bench/` et `app/`, `npm run test:s05` et `npm run test:s06` dans `app/`.

### Hors périmètre de cette phase

Aucune recherche externe stratégique ou juridique n’a encore été menée. Aucun test `test:all`, CI GitHub, test HTTP, navigateur, OIDC live, opération Keycloak, `docker compose up/down`, installation de dépendances ou commande de setup n’a été lancé. La correction documentaire et l’implémentation S06 sont réservées aux phases suivantes après cette reconstitution.

L’audit ne certifie pas chaque assertion de chaque fichier de test ligne par ligne; il vérifie les résultats des suites et examine les contrats/points d’entrée pertinents. La qualité complète de la conception des tests reste à examiner durant la reprise S06.

## 3. État du dépôt et intégrité du workspace

### État Git avant réalignement local

- Branche : `arena/b6e9d1a0-em-auth`.
- HEAD local initial : `219b91a1144187fe805148507ae6321127bc6e03`.
- Ref distante publiée constatée par `git ls-remote` : `bb384c53f21312560bc5365830395029cb3c5b04`.
- Ref distante `develop` : `8c6688d43566ae7cd89e33c839fbb9e1ed9d22e5`; aucune branche locale `develop` n’était présente.
- L’index du checkout était resté sur le commit de base, tandis que 185 fichiers de travail étaient non suivis; 196 fichiers étaient suivis par le commit de base.

Une comparaison SHA-1 Git non filtrée a vérifié **les 381 fichiers de la branche distante** contre les 381 fichiers présents dans le workspace : **0 fichier manquant ou en surplus, 0 différence de contenu**. Après cette vérification seulement, la branche de travail locale a été avancée par `git reset --mixed origin/arena/b6e9d1a0-em-auth`. Cette commande a réaligné HEAD/index sans réécrire le contenu de travail. État résultant : HEAD local = ref Arena distante `bb384c5`, workspace propre. Aucun checkout sur `develop`, merge, rebase, reset destructif ou modification de fichier de projet n’a été effectué.

### Éléments de référence

- Le guide opératoire précédent est dans le commit distant `bb384c5`.
- La branche contient également les livrables S01–S06, le code, les tests et la présente base documentaire. L’initialisation locale précédente expliquait pourquoi tous ces fichiers apparaissaient « non suivis » sans être des différences de contenu.
- Aucune donnée utilisateur, configuration locale ou dépendance n’a été ajoutée par ce réalignement. Les suites de tests ont été lancées sans installer de paquet.

## 4. État observé par sprint

| Sprint | Ce que le dépôt établit | Verdict de Phase A | À ne pas confondre avec |
|---|---|---|---|
| **S01 — cadrage** | Paquet documentaire, analyse des écarts, matrice REQ/T13 et registre de décisions. Des documents consignent des décisions documentaires et l’approbation antérieure du cahier v3. | **Documenté; décisions de cadrage consignées avec leur portée.** Les T13 ne sont pas les tests de laboratoire et ne sont pas exécutés. | Approbation du cahier ≠ approbation de toutes les exigences candidates, autorisation de développement cible ou pilote. |
| **S02 — contraintes/risques** | Inventaire de données, risques, ressources et 9 décisions en attente dans le bilan S02. | **Analyse produite; cas réel, application, ressources, responsables, seuils et aspects juridiques à qualifier.** | « EN ATTENTE » au moment de S02 ne signifie pas que tous les travaux ultérieurs sont impossibles; les autorisations postérieures doivent être retracées à part. |
| **S03 — banc** | Compose Keycloak 26.8.1/PostgreSQL 18.6, fixtures synthétiques, ports localhost et protection du volume. Les preuves S03 rapportent démarrage, T-10 et arrêt non destructif sur poste; le prompt de mission confirme que le banc a fonctionné. | **Banc de laboratoire existant et fonctionnement sur poste rapporté/confirmé dans la portée du banc.** Tests re-joués ici : 16 PASS, 0 FAIL, 1 SKIP parce que Docker manque dans la sandbox. | Un test statique de compose ou un rapport d’ancien poste ≠ banc actuellement démarré dans cette sandbox; banc opérationnel ≠ S04–S06 validés. |
| **S04 — OIDC/BFF** | `app/server.mjs`, modules transaction OIDC/session/CSRF/autorisation et routes réelles sont dans le dépôt. Rapport historique poste annonce 22/22; le rejeu présent fait 20 PASS, 0 FAIL, 2 SKIP/BLOCKED sans Docker. | **Implémenté en laboratoire; logique testée; preuve d’intégration réelle antérieure rapportée, non rejouée ici.** | Doubles et preuve poste ne sont pas la même provenance. Aucun statut de production ni CI verte. |
| **S05 — MFA/récupération** | Code de cérémonie WebAuthn réelle via navigateur; code de décision/récupération. Les tests S05 font 45 PASS, 0 FAIL, 6 SKIP. Des preuves d’archive rapportent 10/10 HTTP et une capture ciblée d’enrôlement virtuel. | **Logique MFA/récupération largement testée dans le laboratoire; preuve navigateur partielle/archivée.** | Rôles de support = simulation; humanIndependenceProven=false. Les tests sautés pour humain distinct, authentificateur physique, IdP réel, etc. ne sont pas des PASS. |
| **S06 — lifecycle/révocation** | Contrat et catalogue tests-first présents; modules `app/lib/lifecycle/{order,suspension,withdrawal,revocation,measure}` absents. Rejeu courant : 26 PASS, 31 FAIL, 10 SKIP. | **Non clos, non implémenté pour les comportements ciblés, et non mesuré en réel.** Les échecs de la suite proviennent des comportements attendus absents; les préconditions/niveaux d’intégration restent SKIP/BLOCKED. | Les tests-first archivés ne sont ni une implémentation ni une mesure réelle. Un résultat rouge attendu n’est pas un incident live; il ne faut pas effacer les assertions. |
| **S07–S12** | Plan de roadmap : sécurité/CI, reprise, MVP, pilote, exploitation, offre. | **Étapes futures indicatives, non exécutées dans ce checkout.** Les statuts et dépendances sont à maintenir à jour. | Une ligne dans un plan ≠ sprint lancé, engagement calendaire ou autorisation. |

### Fondations réelles, simulées et absentes

- **Réel dans le code/labo :** serveur Express; flux OIDC avec `openid-client`; stockage de session mémoire; protections CSRF et autorisation; intégration Keycloak prévue/configurée; véritable API de test `/api/notes`; cérémonie WebAuthn au niveau navigateur si le service et l’authentificateur compatibles sont lancés.
- **Simulé :** sélection des rôles S05; identités de support et leur indépendance; fiche de preuve; notification locale; scénarios S06 exécutés avec doubles.
- **Absent/non démontré :** modules lifecycle S06, révocation testée contre IdP réel, mesures t0–t4, second RP/cache/réplique, app cliente de production, application mobile, support/astreinte opérationnels, approbation juridique ou pilote réel.

La séparation entre « fonction codée », « test avec double », « test service réel », « preuve d’un poste antérieur », « résultat courant » et « simulation » doit rester visible dans chaque livrable futur.

## 5. Rejeu des tests — état actuel dans le workspace

| Commande | Résultat exécuté le 2026-11-03 dans cette sandbox | Interprétation |
|---|---:|---|
| `cd bench; npm test` | 17 tests : **16 pass, 0 fail, 1 skip**. T-10 bloqué parce que Docker absent; tests de configuration/fixtures/doubles passent. | N’établit pas que Keycloak/PostgreSQL tournent actuellement. |
| `cd app; npm test` | 22 tests : **20 pass, 0 fail, 2 skip**. Intégration réelle et contrôle qui en dépend bloqués faute de Docker. | Logique BFF, pas intégration OIDC actuelle. |
| `cd app; npm run test:s05` | 51 tests : **45 pass, 0 fail, 6 skip**. | Suites logiques/contrat; plusieurs niveaux navigateur, humain/physique et IdP ne sont pas exécutés. |
| `cd app; npm run test:s06` | 67 tests : **26 pass, 31 fail, 10 skip**; code de sortie 1. | Tests-first appellent explicitement les modules lifecycle absents. Confirme S06 non implémenté dans cet arbre; ne mesure pas l’IdP ni le retrait réel. |

Runtime observé : Node `v22.22.3`, npm `10.9.8`; Docker absent; `app/node_modules`, `bench/.env`, `app/lab-secrets.json` absents. `bench/package.json` accepte Node >=22 mais `bench/README.md` référence Node 24.22.2 comme cible. Ces tests n’ont nécessité aucune installation. Le workflow `.github/workflows/ci.yml` est manuel (`workflow_dispatch`); aucun run CI n’a été déclenché par cette phase.

**Aucune assertion n’a été modifiée, aucun test n’a été supprimé, et aucun test destructif ou live n’a été lancé.**

## 6. G1, G2 et autorisations — reconstitution préliminaire

Les définitions d’autorité sont dans `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md` et les décisions S02 dans les dossiers originaux.

### G1 — cadre cible avant construction de l’application visée

**Définition source :** approbation du cadre produit, des ressources et de la version de stack avant construction cible.
**Situation :** familles de technologies et scénario de travail sont décrits; le cas réel, l’application/propriétaire, les ressources disponibles, versions exactes/correctifs, exploitant, budget et plusieurs critères restent des inconnues dans les livrables S02.
**Conclusion Phase A :** **G1 n’est pas démontrée comme franchie pour la construction cible.** Cela n’empêche pas une analyse documentaire, un travail de laboratoire déjà autorisé ou des corrections de la base technique; la portée doit être indiquée. L’application réelle/client pilote reste hors de G1 tant qu’elle n’est pas qualifiée.

### G2 — autorisation du PoC synthétique

**Définition source :** autorisation distincte de la PoC synthétique, avec machine, opérateur, téléchargements, données, réseau, ressources, conservation et arrêt bornés.
**Contradiction de séquence :** S02.4 indique G2 non franchie et S03 non lancé; S03.4 indique ensuite que G2 et les actions du banc ont reçu une autorisation et rapporte les essais du poste. Le message de mission courant confirme explicitement que le banc synthétique a fonctionné sur le poste.
**Conclusion Phase A :** il est inexact de présenter **le banc S03** comme un blocage automatique ou de nier son fonctionnement : le responsable confirme dans la mission que son fonctionnement sur poste est établi, et S03.4 rapporte une autorisation explicite du banc avec des limites précises. L’autorisation est ici une **déclaration documentaire rapportée**, pas une pièce d’autorisation indépendante retrouvée dans cette passe. Elle n’est pas par elle-même une autorisation de pilote, de données réelles ou de panne provoquée. La portée des essais S06 et les conditions d’usage actuel doivent être rapprochées du mandat courant et du contrat avant toute opération sur service.

### G0 et statut de roadmap

La mission confirme que **la roadmap est approuvée comme guide indicatif, sans calendrier rigide**. La date initiale de cette approbation n’est pas établie; G0 documentaire inclut aussi le modèle éditorial rapporté reçu dans S01.
**Mise à jour Phase B :** les documents de référence actifs (`ROADMAP.md`, `README.md`, `GOUVERNANCE.md` et la matrice rétrospective) ont été réalignés. P12/P13, toutes les exigences, les portes G1–G5 et les autorisations d’exécution ne sont pas approuvés par implication.

### Dates et provenance

Le présent audit est daté du 3 novembre 2026 conformément à la date système de cette session. Certaines pièces examinées portent des dates ultérieures (4–9 novembre 2026); leur chronologie vis-à-vis de la présente session doit donc rester signalée comme incohérente/non vérifiée, sans modifier leurs dates déclarées. `S06-4-PRECHECK-BLOCKED.txt` affirme que la date de session faisant autorité est le 3 novembre et signale notamment l’artefact S06-3 déclaré le 9 novembre comme futur/incohérent. Conformément à la mission, le fait que le banc ait fonctionné sur poste est retenu; **les horodatages documentaires restent à réconcilier** avant d’utiliser les dates d’artefacts comme chronologie certaine. Il faut conserver les dates telles que déclarées, sans les réécrire ni en inventer de nouvelles.

## 7. Contradictions et défauts de cohérence à traiter

| Sujet | Source(s) / preuve | Constat | Traitement à prévoir |
|---|---|---|---|
| Roadmap approuvée | Instruction actuelle du responsable vs en-tête `ROADMAP.md` et synthèse 08 | Le responsable confirme l’approbation comme guide; fichier encore estampillé non approuvé/non exécuté. | Corriger le statut documentaire avec la portée exacte; conserver roadmap indicative, sans rigidifier calendrier ni approuver P12/P13 par implication. |
| G0/G1/G2 | S02 index/bilan, S03.4 bilan, GOUVERNANCE, instruction actuelle | S02 G2 non franchie précède S03; G2 bench ensuite rapportée obtenue. G1 produit n’est pas la même porte que G2 bench. | Distinguer dates et périmètres dans un registre de décisions unique; réconcilier sans transformer l’autorisation S03 en G1/G3. |
| Chronologie | Livrables 4–9 novembre vs date de référence 3 novembre; précheck S06 identifie cette incohérence | Des événements/documents affichent une date future au regard de la session de référence. | Demander ou trouver une provenance vérifiable; marquer comme dates déclarées jusqu’à clarification, ne pas réécrire preuves sources. |
| État S06 | `S06-POINT-AVANCEMENT.md` ancien « 0 tests », S06.3 fichiers présents, précheck S06.4 indique tests présents | Documents à des instants différents; un point d’avancement n’est pas l’état actuel. | Construire l’état courant depuis code + re-jeu; annoter le statut temporel et retirer les conclusions obsolètes des résumés. |
| S06 contrat/tests | `s06-contract.json` dit PROPOSE, codes candidats; catalogue déclare tous scénarios non exécutés | Tests et valeurs de contrat sont explicitement candidats; le test rouge n’entérine pas automatiquement chaque politique comme décision finale. | Revue sémantique des exigences/contrat/tests avant implémentation; conserver les scénarios confirmés, arbitrer seulement les choix nécessaires. |
| CI | `.github/workflows/ci.yml` | Workflow manuel; historique S03/S04 parle de facturation/403 et d’exécution CI inconnue. | Vérifier état courant des runs/permissions si la phase de recherche le justifie; ne pas annoncer CI verte tant qu’aucun run ne la prouve. |
| P12/P13 et cible | `MVP_SCOPE.md`, `REQUIREMENTS.md`, Roadmap | P12/P13 sont candidats/proposés; le problème et la cible prioritaire nécessitent la recherche stratégique de la mission. | Rechercher marché/pratiques/contextes avant de figer périmètre ou architecture client/mobile. |

## 8. Ce qu’il faut conserver, corriger, ne pas ajouter

### À conserver

- Le BFF et ses protections S04, les routes et fixtures fictives.
- Les règles de refus sûres et les tests S05 qui les couvrent.
- La séparation preuve logique / preuve HTTP / navigateur / poste.
- Les tests-first S06 comme base de discussion, avec leur statut candidat et leurs dates qualifiées.
- La configuration local-only du banc et sa règle d’arrêt non destructif.
- Les rapports/captures historiques sans les réécrire ni généraliser leur portée.

### À corriger dans les phases après l’audit

- Le statut/documentation de la roadmap et le registre des décisions G0/G1/G2.
- Les incohérences de dates/provenance, sans modifier les preuves originales.
- Les bilans S06 obsolètes afin qu’ils séparent clairement plan, tests présents, code absent, tests rejoués et intégration réelle non exécutée.
- Le modèle de critères S06/tests-first après vérification des exigences, en maintenant Q1–Q5 et les limites explicitement approuvées.

### À ne pas faire sans justification

- Ne pas réécrire toute l’architecture ou refaire les sprints historiques.
- Ne pas créer une app mobile, une UI React, un second RP, un cache, des replicas ou une architecture multitenant avant l’analyse stratégique et un besoin documenté.
- Ne pas coder deux comptes humains pour « prouver » le double contrôle; la procédure humaine et l’authentification de l’opérateur sont des sujets distincts.
- Ne pas affaiblir les assertions S06 pour obtenir un vert; son scénario central M02 attend un écart observable, pas une réussite artificielle.
- Ne pas considérer l’absence de tests live comme un verdict négatif fonctionnel; la disponibilité de l’environnement est une question séparée.

## 9. Blocages et actions recommandées pour organiser les phases suivantes

1. **Phase B — G1/G2 :** formaliser les définitions et conditions; rapprocher S02/S03 des autorisations confirmées; traiter G1 cible séparément du PoC synthétique; définir les preuves d’acceptation.
2. **Phase C — laboratoire :** enregistrer la portée confirmée, limites et état actuel; ne pas confondre banc historiquement démarré et service démarré dans cette session.
3. **Phase D/E — recherche stratégique/opérationnelle :** confronter la cible B2B initiale aux pratiques et besoins réels; documenter alternatives, responsabilités, budget, support, contraintes béninoises/régionales et exigences juridiques avec sources fiables. Cette recherche n’a pas encore été effectuée.
4. **Phase F — consolidation :** revue complète des assertions et critères, corrections de cohérence, reproduction contrôlée des tests pertinents; aucun ajout technologique avant justification.
5. **Phase G — S06 :** revoir les tests et le contrat candidat; préserver les tests-first utiles; planifier modules par ordre dépendant des scénarios; valider en doubles d’abord, puis sur les vrais services localhost autorisés; ne produire mesure que quand cible et horloge sont réellement observées; garder INCONNU/BLOCKED distincts.
6. **Phase H — livraison :** petite unité de commit, push immédiat sur la branche Arena, vérification de hash distant et protocole PowerShell local. Ne pas pousser sur `develop`; l’intégration appartient au responsable.

Les arbitrages humains demeurent requis pour les choix stratégiques majeurs, les seuils métier, les engagements de budget, une cible/app/client réelle, le traitement de données réelles, le pilote et la production. Les décisions techniques de portée ordinaire pourront ensuite être prises de façon autonome dans le périmètre accordé.

## 10. Résultat de Phase A

- **Audit documentaire/code/Git/test exécuté :** terminé pour le périmètre ciblé ci-dessus.
- **Contenu de travail :** vérifié identique à la branche Arena distante avant réalignement; branche maintenant alignée sur `bb384c5`; workspace propre avant création du présent rapport.
- **Tests rejoués :** bench 16/0/1; app 20/0/2; S05 45/0/6; S06 26/31/10.
- **Services/tests live :** non exécutés; Docker absent dans la sandbox.
- **G1 :** non démontrée pour la construction cible.
- **G2 :** fonctionnement du banc synthétique confirmé par le responsable; S03.4 rapporte l’autorisation du banc avec ses limites, sans pièce indépendante d’autorisation retrouvée dans cette passe. Ce n’est pas une permission générale pilote/production. Portée S06 à préciser avant l’opération réelle.
- **Roadmap :** son rôle indicatif est confirmé par l’instruction actuelle; textes contradictoires à réaligner.
- **Recherche cible, droit, budget, support :** pas encore effectuée; elle appartient aux phases suivantes, pas à une conclusion de cet audit.
- **S06 :** à reprendre; ne pas déclarer clôturé.
- **Modifications produit/configuration/dépendances :** aucune.

**Prochaine unité recommandée :** Phase B, avec un dossier de portes G0–G2 et un registre concis des décisions/provenances. La mission autorise la poursuite du travail; aucune réponse externe n’est nécessaire pour préparer cette clarification documentaire, mais les arbitrages qui dépassent le mandat explicite seront présentés selon le format demandé.

## Sources primaires consultées

- `Blueprint/Sprints/Sprint-02/Livrables-SS-02/00-INDEX.md`, `SS-02-1-CONTRAINTES-RESSOURCES.md`, `SS-02-4-ARBITRAGE-TRANSITION.md`.
- `Blueprint/Sprints/Sprint-03/Livrables/S03-4-BILAN-BANC-SYNTHETIQUE.md`, `S03-5-BILAN-SPRINT-03.md`, preuves T-10 et démarrage.
- `Blueprint/Sprints/Sprint-04/Livrables/S04-5-BILAN-RELAIS-S05.md` et tests S04.
- `Blueprint/Sprints/Sprint-05/Livrables/S05-5-BILAN-RELAIS-S06.md`, S05-6/S05-8 et tests S05.
- `Blueprint/Sprints/Sprint-06/Livrables/S06-1-FICHE-MANDAT-PREREQUIS.md`, `S06-2-DECISIONS-CONTRAT-MESURE.md`, `S06-3-CATALOGUE-TESTS.md`, `S06-4-PRECHECK-BLOCKED.txt`, `S06-POINT-AVANCEMENT.md`, `S06-5-BILAN-RELAIS-PROVISOIRE.md`.
- `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md`, `ROADMAP.md`.
- `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/MVP_SCOPE.md`, `REQUIREMENTS.md`.
- `app/server.mjs`, `app/lib/`, `app/lib/mfa/`, `app/tests/`, `app/tests-s05/`, `app/tests-s06/`, `app/fixtures/`, `app/package.json`.
- `bench/compose.yaml`, `bench/README.md`, `bench/package.json`, `bench/tests/`, `.github/workflows/ci.yml`.

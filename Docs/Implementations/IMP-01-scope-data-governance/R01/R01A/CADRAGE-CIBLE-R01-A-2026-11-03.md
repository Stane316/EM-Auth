# R01-A — Fiche de cadrage de la cible et du mandat

**Date de relevé :** 2026-11-03 UTC
**Version :** 0.1 — relevé de blocage documentaire
**Implementation / sprint / sous-phase :** IMP-01 / R01 / R01-A
**État R01-A :** `EN COURS` pour le cadrage d’EM AUTH et le laboratoire local synthétique; l’application cliente réelle/RP reste `INCONNUE`.
**AC-US001-01 :** non démontré pour une application cliente; le verdict demeure `NON EXÉCUTÉ` et l’acceptation `NON ACCEPTÉE`. Cette fiche n’est pas une approbation d’inventaire ni une preuve de couverture.
**Lecture temporelle :** les sections 1–9 consignent le relevé initial avant les précisions du porteur; l’état actuel est complété par l’addendum §10.

## 1. Mandat effectivement constaté

Le porteur a demandé de commencer R01-A et a fourni son prompt. Ce mandat autorise le travail documentaire borné décrit par ce prompt : réconcilier les sources et consigner la cible, les owners et les frontières, ou marquer ces éléments `INCONNU` / `BLOCKED`.

Il n’autorise pas à choisir ou contacter un client, à accéder à une application, à tester une cible réelle, à traiter des données réelles, à modifier un système, à engager des dépenses, à déployer ou à accepter un AC. La roadmap et la présence du prompt n’élargissent pas ce mandat.

## 2. Candidat et environnement

| Champ | Valeur constatée | Source / date | État |
|---|---|---|---|
| Candidat d’application réel | Non désigné dans la demande ni dans les sources produit courantes examinées. | `PRODUCT_BASELINE.md`, backlog US-001, registre et matrice de readiness R01; relevé 2026-11-03. | `INCONNU / BLOCKED` |
| Scénario synthétique nommé | Aucun identifiant/périmètre de scénario n’a été explicitement choisi pour cette sous-phase. | Sources de planification R01 et demande de reprise; 2026-11-03. | `INCONNU / BLOCKED` |
| Nom/version/build/commit de la cible | Sans objet tant que le candidat n’est pas désigné. | Non fourni. | `INCONNU` |
| Environnements inclus | Aucun environnement cible désigné. | Non fourni. | `INCONNU` |
| Environnements exclus | Aucune cible ni liste de déploiement candidate à énumérer. Toute cible tierce, production ou environnement non mandaté reste hors périmètre par défaut. | Limites de mandat R01-A; 2026-11-03. | Hors périmètre; liste spécifique `INCONNU` |
| Finalité de l’étude | Préparer le cadrage de l’application et de ses frontières conformément à US-001 / R01-A. | Prompt R01-A; demande utilisateur du 2026-11-03. | Confirmée seulement pour le travail documentaire |

**Non-substitution :** le dépôt, `app/`, `/api/notes`, le laboratoire MFA et le BFF sont des artefacts de développement/laboratoire, pas une application cible R01 désignée. Ils ne sont pas utilisés ici comme substitut.

## 3. Propriétaires, revue et décision

| Responsabilité requise | Personne/organisation | Preuve d’attribution | État |
|---|---|---|---|
| Owner technique de l’application candidate | Non désigné. | Aucune source courante ne nomme un owner pour une cible précise. | `INCONNU / BLOCKED` |
| Owner métier / propriétaire d’application | Non désigné. | Le rôle est décrit dans le backlog, mais aucune personne ou organisation n’est nommée pour une cible. | `INCONNU / BLOCKED` |
| Responsable de revue de l’inventaire | Non désigné. | Aucune désignation reliée à une application candidate. | `INCONNU / BLOCKED` |
| Approver / autorité compétente pour accepter le périmètre | Non désigné pour une cible précise. | Le master IMP-01 indique que l’autorité n’est pas identifiée dans ses sources. | `INCONNU / BLOCKED` |
| Personne appelée à résoudre ces inconnues | L’autorité du projet/porteur habilitée à désigner la cible et les responsables doit être identifiée; aucune personne n’est nommée dans les sources consultées. | Exigences du master R01 et question ouverte; 2026-11-03. | Rôle attendu seulement; identité `INCONNU` |

Une fonction générique ou une recommandation historique ne prouve pas qu’une personne a accepté le rôle ou possède le pouvoir d’approbation. Aucune approbation d’inventaire n’est consignée.

## 4. Contexte historique et décisions de travail — non réutilisés comme cible

Les pièces `Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md` et `OPEN_QUESTIONS.md` ont été consultées après les sources `Docs/`, conformément à leur statut historique/corroboratif.

- Le registre historique rapporte une orientation de travail vers une organisation privée au Bénin et une application web interne intégrable; il précise que cela ne fixe ni organisation, ni client, ni application, ni propriétaire.
- Les questions Q02, Q46, Q77 et Q89 laissent l’environnement volontaire, l’application et ses accès, la désignation du propriétaire et les chemins réels à obtenir/qualifier.
- Ces éléments confirment qu’une hypothèse générale existe, mais ne désignent pas de candidat pour R01-A et ne constituent pas une autorisation d’accès ou d’essai.

Aucune décision historique n’est donc convertie en fait cible actuel.

## 5. Frontières et règles d’arrêt

### Autorisé dans la portée actuelle

- Enregistrer les inconnues, les sources consultées et les décisions nécessaires.
- Préparer le dossier documentaire seulement après désignation explicite d’un candidat/scénario et de l’autorité de revue.
- Relire les références locales en lecture seule lorsque cela est nécessaire au cadrage.

### Hors mandat / arrêt obligatoire

- Aucun accès, scan, navigation, requête, test, inspection d’un système tiers ou contact d’un owner externe.
- Aucune donnée réelle, identifiant, configuration sensible, secret ou donnée personnelle.
- Aucun changement de configuration, code, ressource, compte ou environnement.
- Aucune dépense, opération irréversible, déploiement, déclaration de couverture, avis juridique ou acceptation d’AC.
- Ne pas passer à R01-B ni commencer l’inventaire de routes/API, qui relève de la sous-phase suivante et exige ses propres prérequis.

Si une information ou autorité manque, préserver l’état `INCONNU` / `BLOCKED`; ne pas remplir par hypothèse et ne pas élargir la portée.

## 6. AC associé et limites de conclusion

**AC primaire de R01-A : AC-US001-01.** Texte canonique : « Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée. »

La trace Phase 5 attribue cet AC à R01-A. Cette fiche n’identifie ni une application candidate, ni ses entrées/API, ni tous ses owners, et ne comporte pas de revue datée par un approbateur. Elle ne satisfait donc pas l’observable de l’AC. Elle rapporte uniquement la porte bloquante de désignation; aucun verdict `PASS`, `CONFORME` ou `ACCEPTÉ` n’est revendiqué.

| Suivi | État à cette fiche | Portée |
|---|---|---|
| Réalisation R01-A | `Bloquée` | Cadrage interrompu avant sélection de cible; aucun inventaire candidat produit. |
| Vérification AC-US001-01 | `NON EXÉCUTÉ` | Aucun inventaire candidat à examiner/revoir. |
| Acceptation AC-US001-01 | `NON ACCEPTÉE` | Aucune décision d’approbation/acceptation n’est fournie. |

Ces valeurs décrivent le dossier de travail; le registre canonique n’a pas été modifié.

## 7. Entrées nécessaires pour lever le blocage

L’autorité compétente doit fournir explicitement :

1. **Une cible réelle précisément identifiée**, ou **un scénario synthétique explicitement nommé et délimité**. Un choix synthétique ne représente pas une cible client réelle.
2. Pour le candidat : identifiant, version/build/référence datée si disponible, et environnements inclus/exclus.
3. Les owners technique et métier (ou l’autorité qui les désignera), ainsi que la personne autorisée à revoir/approuver le périmètre.
4. La finalité documentaire, les composants permis en lecture et les exclusions/conditions d’arrêt.
5. Si des actions dépassant la préparation documentaire sont envisagées, un mandat distinct décrivant exactement ces actions, leur environnement, leurs comptes/données synthétiques, leur période et leur procédure d’arrêt/retour. Aucune action réelle ne sera déduite de cette fiche.

Jusqu’à réception et vérification de ces entrées, R01-A reste `BLOCKED`. Aucune transition vers R01-B n’est autorisée par ce constat.

## 8. État du dépôt à la création de la fiche

- Branche : `arena/b6e9d1a0-em-auth`.
- HEAD observé avant cette fiche : `ac4748c92dbf40ee52767eb946c5e768d944b89e`, égal à `origin/arena/b6e9d1a0-em-auth`.
- État Git : aucun changement suivi; un répertoire préexistant non suivi `Blueprint/Project-Reconstruction/` a été préservé et n’est pas inclus dans cette fiche.
- Méthode : revue documentaire; aucun test produit/runtime, test navigateur, test d’intégration ou accès externe exécuté.

## 9. Références courantes consultées

- `WORKFLOW_DE_TRAVAIL.md`.
- `Docs/Implementations/IMP-01-scope-data-governance/IMPLEMENTATION-MASTER.md`.
- `Docs/Implementations/IMP-01-scope-data-governance/R01/SPRINT-MASTER.md`.
- `Docs/Implementations/IMP-01-scope-data-governance/R01/R01A/PROMPT.md`.
- `Docs/Product-Management/PRODUCT_BASELINE.md`, `PRODUCT_BACKLOG.md`, `STORY_STATUS_REGISTER.csv`, `ACCEPTANCE_REGISTER.md`.
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` et `PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- `Docs/Product-Management/Verification-Guides/US-001.md`.
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`, `PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`, `PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`, `PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`.
- `Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md` et `OPEN_QUESTIONS.md` — contexte historique uniquement.

## 10. Addendum — précisions du porteur reçues le 2026-11-03

Cet addendum complète le relevé initial ci-dessus; il ne réécrit pas ce qui était observable lors du préflight. La fiche initiale constatait que le produit et les responsabilités n’étaient pas nommés dans les sources examinées. Le porteur a ensuite précisé que le produit réel à construire est **EM AUTH**, d’abord une application/plateforme Web qui pourra évoluer vers le mobile; il se désigne responsable des aspects technique et métier et propriétaire de l’application EM AUTH. Il précise que le directeur effectuera l’audit global à un stade avancé/à la fin, et qu’il est autorisé à consulter le dépôt entier, à faire des recherches documentaires et à exécuter des tests dans ce cadre. Il interdit de prendre des décisions telles que contacter une personne sans autorisation.

### 10.1 Résolution et distinction essentielle

- Le cahier des charges officiel EM AUTH v3.0 nomme la plateforme d’authentification/gestion des accès, prévoit une première tranche pour une organisation et une application Web interne intégrable, et prescrit **un banc synthétique d’abord** (PDF officiel, pp. 1–6). La source et la règle de priorité sont répertoriées dans `Blueprint/Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md`.
- Il faut distinguer **le produit EM AUTH** de **l’application métier/RP cliente qu’il pourrait protéger**. Le porteur a identifié le premier; aucune application cliente réelle, son owner ou ses routes ne sont identifiés par cette réponse.
- La fiche et le prompt R01-A peuvent donc avancer pour définir le périmètre du produit et du laboratoire synthétique dans le dépôt. L’application cliente réelle demeure `INCONNUE`; aucune couverture client ne sera revendiquée.
- Le porteur valide explicitement le nom de travail **`EMAUTH-SYNTH-WEB-01`** pour le scénario synthétique le 2026-11-03. Le `app/` du dépôt, ses fixtures fictives et `/api/notes` peuvent servir de base à cette étude, sous réserve de vérifier leur rôle exact. Ne pas appeler `/api/notes` une application cliente autonome.

### 10.2 Responsabilités et limites du mandat actuel

| Sujet | Mise à jour documentée | Limite |
|---|---|---|
| Owner produit/métier/technique et propriétaire d’EM AUTH | Le porteur se désigne comme responsable; source : réponse utilisateur du 2026-11-03. | Attribution pour EM AUTH uniquement; ne nomme ni owner client/RP ni opérateur d’un service réel. |
| Audit directeur | Prévu par le porteur à une étape avancée/finale. | Aucun audit/approbation intermédiaire ou final n’est prétendu dans cette fiche. |
| Dépôt et tests synthétiques | Lecture du dépôt, recherches documentaires et tests locaux sur fixtures synthétiques sont autorisés par le porteur. | Aucun contact, accès client/externe, donnée réelle, dépense, opération de production ou déploiement n’est déduit. Toute action externe exige une instruction distincte. |
| Première version Web, mobile ensuite | Déclaration du porteur; cohérente avec la première tranche Web du cahier. | Le mobile natif reste une évolution à cadrer, non une exigence prête à implémenter pour la première tranche. |

### 10.3 État actuel par porte

- **Cadrage produit / laboratoire local :** peut se poursuivre; le produit EM AUTH, son owner et l’orientation Web-first sont identifiés à partir du cahier et de la déclaration du porteur. Les éléments supplémentaires sont classés fait, recommandation ou inconnu dans [`RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md`](RECOMMANDATIONS-ROUTE-IMP01-R01A-2026-11-03.md).
- **Application cliente réelle et AC-US001-01 pour un client :** `INCONNU` / `NON EXÉCUTÉ` / `NON ACCEPTÉ`. L’identification d’EM AUTH comme produit n’est pas un inventaire d’une RP cliente. Ce manque ne bloque pas les essais de laboratoire synthétiques, mais interdit d’affirmer un résultat de protection client.
- **R01-B :** non démarrée par cet addendum; une progression vers cette sous-phase ne se déduit pas automatiquement du cadrage.
- **Audit et service réel :** les revues finales, autorisations client, données réelles, accès externe, dépense et production conservent leurs propres portes.

### 10.4 Tests locaux exécutés après autorisation du porteur

- Runtime observé : Node `v22.22.3`, npm `10.9.8`.
- Après installation depuis le lockfile avec scripts de dépendances désactivés, `npm --prefix app run test:all` : **148 tests, 130 réussis, 0 échec, 18 ignorés/bloqués**. Les tests nécessitant une intégration réelle ne sont pas comptés comme réussis; Docker/Keycloak n’a pas été démarré.
- `npm --prefix bench test` : **17 tests, 16 réussis, 0 échec, 1 ignoré/bloqué** (T-10, Docker absent); la configuration et les fixtures passent les contrôles statiques, mais la disponibilité réelle du banc n’a pas été vérifiée.
- `python scripts/phase5/check_phase5_plan.py` : PASS statique pour 14 sprints, 43 sous-phases et 66/66 AC primaires; cela ne vérifie pas le produit et n’accepte aucun AC.
- Aucun contact externe, accès à une application cliente, donnée réelle, pilote ou déploiement n’a eu lieu.

## 11. Addendum — exécution de R01-A le 2026-11-03

Cet addendum consigne l’état courant de la sous-phase après l’autorisation du porteur de réaliser R01-A et sa validation des recommandations de route. Il complète les photographies historiques des sections 1–9 et l’addendum de désignation §10; il ne réécrit pas les faits observés au préflight initial.

### 11.1 Résultat courant de cadrage

- **Réalisation R01-A : `RÉALISÉE` dans son périmètre de cadrage documentaire et synthétique.** Le produit EM AUTH, son owner déclaré, la première forme Web et le scénario local nommé sont établis; limites, exclusions et inconnues sont consignées.
- **Scénario retenu : `EMAUTH-SYNTH-WEB-01`.** Le contrôle global de cette livraison confirme qu’aucune occurrence de l’ancien nom `ancien libellé de travail rejeté` ne subsiste dans le dépôt.
- **Référence du laboratoire examinée :** commit d’entrée `af29e746d0905f71589e823b4b853acb749f1c21`, branche `arena/b6e9d1a0-em-auth`; HEAD était égal à la référence distante et l’arbre de travail propre avant les modifications documentaires de cette exécution.
- **Périmètre concret observé :** `app/` est le BFF/laboratoire OIDC; `app/fixtures/lab-config.json` et `users.json` déclarent un contexte synthétique; `app/server.mjs` implémente `/api/notes` comme ressource fictive protégée. `/api/notes` n’est ni une RP autonome démontrée ni une intégration cliente complète.
- **Owner/revue :** le porteur assume les responsabilités métier, applicative et technique d’EM AUTH selon sa déclaration du 2026-11-03. Il a autorisé l’exécution locale/synthétique de R01-A et validé les recommandations. Le directeur est attendu pour l’audit global au jalon avancé/final selon le porteur; aucune approbation du directeur n’est prétendue ici.
- **Environnement de tests :** Node `v22.22.3`, npm `10.9.8`. Les tests locaux des suites existantes ont été lancés; Docker/Keycloak réel n’a pas été démarré.

### 11.2 Vérifications et preuve de réalisation

- `npm --prefix app run test:all` : 148 tests, 130 réussis, 0 échec, 18 ignorés/bloqués; code de sortie 0.
- `npm --prefix bench test` : 17 tests, 16 réussis, 0 échec, 1 ignoré/bloqué (T-10); code de sortie 0.
- `python scripts/phase5/check_phase5_plan.py` : PASS structurel (14 sprints, 43 sous-phases, 66/66 AC primaires); ce contrôle ne vérifie pas le produit.
- `git diff --check` : PASS sur le diff de livraison.
- Les scénarios d’intégration exigeant Keycloak/Docker restent ignorés/bloqués et ne sont pas crédités comme réussis. Aucun test client réel, navigateur ou intégration réelle n’est revendiqué.
- Le détail des commandes, résultats, classifications et limites est dans [`RAPPORT-EXECUTION-R01-A-2026-11-03.md`](RAPPORT-EXECUTION-R01-A-2026-11-03.md).

### 11.3 AC et limites de clôture

AC-US001-01 reste **`NON EXÉCUTÉ` pour son observable complet et `NON ACCEPTÉ`**. Le cadrage du scénario ne livre pas l’inventaire exhaustif et approuvé de chaque entrée, API, propriétaire et responsable avec preuve datée. Cet inventaire de routes est hors de l’objet de R01-A; il n’est pas remplacé par la seule route `/api/notes`. L’application cliente réelle, son owner, ses routes et son approbateur restent `INCONNUS`.

Aucun AC, registre canonique d’acceptation ou statut produit canonique n’a été modifié. La réalisation documentaire/synthétique de R01-A ne vaut ni conformité, ni acceptation d’AC, ni preuve de couverture client.

R01-B, R01-C, R02, tout pilote réel et tout déploiement ne démarrent pas automatiquement par cette réalisation. Toute progression ultérieure suit ses prérequis, son mandat et sa revue propres.

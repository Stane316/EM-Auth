# R01-A — Fiche de cadrage de la cible et du mandat

**Date de relevé :** 2026-11-03 UTC
**Version :** 0.1 — relevé de blocage documentaire
**Implementation / sprint / sous-phase :** IMP-01 / R01 / R01-A
**État R01-A :** `BLOCKED` — la cible et son owner ne sont pas désignés.
**AC-US001-01 :** non démontré; le verdict courant demeure `NON EXÉCUTÉ` et l’acceptation `NON ACCEPTÉE`. Cette fiche n’est pas une approbation d’inventaire ni une preuve de couverture.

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
- `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/SPRINT-MASTER.md`.
- `Docs/Implementations/IMP-01-scope-data-governance/R01-qualification-de-la-cible-des-chemins-et-des-donnees/R01-A-designer-la-cible-son-proprietaire-et-les-frontieres-de-mandat/PROMPT.md`.
- `Docs/Product-Management/PRODUCT_BASELINE.md`, `PRODUCT_BACKLOG.md`, `STORY_STATUS_REGISTER.csv`, `ACCEPTANCE_REGISTER.md`.
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` et `PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`.
- `Docs/Product-Management/Verification-Guides/US-001.md`.
- `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv`, `PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md`, `PHASE-4-HISTORICAL-RECONCILIATION/HISTORICAL-TO-IMP-CROSSWALK.csv`, `PHASE-4-HISTORICAL-RECONCILIATION/PARTIAL-WORK-RECOVERY.md`.
- `Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md` et `OPEN_QUESTIONS.md` — contexte historique uniquement.

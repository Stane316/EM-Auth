# Architecture documentaire cible — EM AUTH

**Phase :** 7 — conception, après inspection du dépôt.
**Date de référence :** 2026-11-03 UTC.
**Statut :** architecture documentaire de référence, actualisée après création des livrables Phase 7 sous `Docs/Implementations/`; elle conserve les archives et sources en place.
**Règle :** conserver les chemins et liens existants, réutiliser les documents qui remplissent déjà la fonction, n’ajouter aucun répertoire vide et ne déplacer aucun historique.

## 1. Décision d’architecture proposée

Le dépôt possède déjà une arborescence opérationnelle sous `Docs/Product-Management/`. Son sous-répertoire `IMPLEMENTATION-PLAN/` réunit les documents directeurs qui auraient autrement été placés dans un nouveau `Docs/Implementation-Planning/`. **Le garder comme emplacement canonique** évite deux plans concurrents et les ruptures de liens. La structure de référence de la demande est donc adaptée plutôt que recopiée à l’identique.

Les dossiers de produit, planification, exécution et archives doivent se distinguer par leur rôle et leur autorité :

- le backlog et les registres produit actuels restent la source des besoins, AC, verdicts et acceptations;
- `IMPLEMENTATION-PLAN/` reste le lieu des cartes, plans, décisions et répertoires de phase;
- les dossiers maîtres et 67 prompts d’exécution sont présents sous `Docs/Implementations/`; les prompts sont finalisés/prêts à ouvrir pour préflight, mais toute action produit exige readiness et mandat propres à l’unité;
- `Blueprint/Sprints/Sprint-01` à `Sprint-12` et les rapports/archives existants restent dans leur emplacement historique; ils ne sont pas renommés « Historical » ni déplacés.

La préparation documentaire crée des masters et prompts, mais ne lance aucun sprint et ne change pas l’état des 29 US / 66 AC.

## 2. État observé et écarts à la structure de référence

| Fonction recherchée | Emplacement existant observé | Traitement proposé |
|---|---|---|
| Vision/baseline produit | `Docs/Product-Management/PRODUCT_BASELINE.md` et son DOCX | Garder comme baseline; ne pas créer `Product-Vision/` juste pour reproduire l’arbre exemple. |
| Epics, stories, backlog | `PRODUCT_BACKLOG.md`, `ACCEPTANCE_REGISTER.md`, `STORY_STATUS_REGISTER.csv` directement sous `Product-Management/` | Garder les sources canoniques à leurs chemins actuels; liens depuis l’index. Pas de copies réparties dans trois dossiers. |
| Planification d’implémentation | `Product-Management/IMPLEMENTATION-PLAN/` et ses sous-répertoires `PHASE-1` à `PHASE-5`, puis la stratégie Phase 6 et ses preuves | Réutiliser; ne pas créer un second `Docs/Implementation-Planning/`. Ajouter un document d’architecture dans ce dossier existant. |
| Implémentations par capacité | `Docs/Implementations/` contient 10 unités IMP, 14 sprints, 43 sous-phases, 24 masters et 67 prompts finalisés | Ouvrir le prompt final de l’unité choisie; son préflight vérifie les sources/portes; aucun lancement d’action n’est automatique. |
| Archives historiques | `Blueprint/Sprints/`, `Blueprint/Rapports/`, audits et preuves | Maintenir en place comme source historique. Les index de plan y pointent sans déplacer ni recopier les preuves. |
| Traçabilité intégrée | `IMPLEMENTATION_TRACEABILITY.md` (récit de provenance/historique), plusieurs matrices AC/capacité/implémentation/sous-phase/vérification | Réutiliser le récit existant; définir un contrat de données commun et consolider le lien AC dans la matrice au prochain travail de traçabilité, après réconciliation des identifiants. Ne pas introduire un deuxième CSV « maître » dans cette étape. |

Les répertoires d’exemple `Product-Vision/`, `Epics/`, `User-Stories/`, `Product-Backlog/`, `Implementation-Planning/` et `Historical/` ne sont pas recréés sous `Docs/Product-Management/` : leurs fonctions sont couvertes par les sources actuelles ou les archives existantes. Les masters et prompts finaux des unités sont sous `Docs/Implementations/`; leur disponibilité n’indique ni unité lancée ni AC accepté.

## 3. Navigation cible et emplacements

```text
Docs/
└── Product-Management/
    ├── PRODUCT_BASELINE.md                         # vision/baseline produit
    ├── PRODUCT_BACKLOG.md                          # épics, US et AC canoniques
    ├── ACCEPTANCE_REGISTER.md                      # décisions/états d’acceptation
    ├── STORY_STATUS_REGISTER.csv                   # vérification courante par AC
    ├── SPRINT_ROADMAP.md                           # incréments R01–R14 indicatifs
    ├── IMPLEMENTATION_TRACEABILITY.md              # récit de traçabilité/provenance historique
    ├── Verification-Guides/                        # guides par US, vérification opérationnelle
    ├── Phase6-Verification-Evidence/               # traces Phase 6 déjà produites
    └── IMPLEMENTATION-PLAN/                        # plan directeur et index de navigation
        ├── README.md                               # point d’entrée unique du plan
        ├── TARGET-DOCUMENTATION-ARCHITECTURE.md    # présent document
        ├── FUNCTIONAL-CAPABILITY-MAP.md            # E00 + capacités proposées
        ├── USER-JOURNEY-MAP.md                     # parcours et surfaces réelles/cibles
        ├── IMPLEMENTATION-ROADMAP.md               # ordre, dépendances et portes
        ├── AC-IMPLEMENTATION-CROSSWALK.csv          # AC → capacité/implémentation/incrément
        ├── VERIFICATION-AND-DEMONSTRATION-MATRIX.csv # AC → test/préparation/preuve
        ├── HISTORICAL-SPRINT-AUDIT.md               # synthèse S01–S12
        ├── HISTORICAL-RECONCILIATION.csv             # détail historique disposition/source
        ├── PROMPT-REUSE-REGISTER.md / .csv           # historique + bibliothèque de prompts finaux prêts au préflight
        ├── TEST-AND-DEMONSTRATION-STRATEGY.md       # principes/niveaux/preuves Phase 6
        ├── DECISIONS-AND-RISKS.md                    # propositions, inconnues, risques, portes
        ├── IMPLEMENTATION-DOCUMENTATION-STANDARD.md # contrats des masters et prompts par unité
        ├── PHASE-1…PHASE-5/                          # analyses et unités de planification existantes
        └── [fiches d’exécution autorisées seulement] # ajout au moment du travail, pas maintenant

Docs/Implementations/                                # arborescence opérationnelle IMP-01…IMP-10, dossiers/sprints/sous-phases
└── <ID-IMP>-<nom-court>/                             # master, sprint masters et prompts; action sous mandat distinct
    ├── README.md                                    # index de l’unité réelle
    ├── IMPLEMENTATION-MASTER.md                     # contrat, AC liés, dépendances, clôture
    ├── IMPLEMENTATION-LAUNCH-PROMPT.md              # finalisé; prêt à ouvrir pour préflight, non mandatant
    └── Rxx-<nom-du-sprint>/                         # conserver les IDs R01–R14 du plan actuel
        ├── SPRINT-MASTER.md
        ├── SPRINT-LAUNCH-PROMPT.md                  # finalisé; préflight requis avant action
        └── Rxx-A-<nom-de-sous-phase>/                # garder l’ID exact de Phase 5
            └── PROMPT.md                            # prompt final de cette unité; préflight/mandat avant action

Blueprint/Sprints/Sprint-01…Sprint-12/               # archives existantes, inchangées
Blueprint/Rapports/                                   # rapports et audits existants, inchangés
```

L’arbre sous `Docs/Implementations/` contient les masters et prompts autonomes liés aux fiches Phase 5. Les 67 prompts sont finalisés et prêts à ouvrir; leur préflight est obligatoire et ils ne constituent pas un mandat d’action. Aucun fichier historique n’a été déplacé; aucun propriétaire, readiness, résultat d’exécution ou acceptation n’est inventé.

## 4. Rôle précis des documents directeurs

| Document cible/fonction | Source réutilisée | Contenu maître et limites |
|---|---|---|
| `README.md` | `IMPLEMENTATION-PLAN/README.md` | Objet du plan, état « documentaire/non lancé », liens vers les sources canoniques, hiérarchie des phases, navigation par capacité/incrément, règles de nommage, mise à jour, contrôles et portes. Ne pas dupliquer l’ensemble des AC. |
| `FUNCTIONAL-CAPABILITY-MAP.md` | `IMPLEMENTATION-PLAN/FUNCTIONAL-CAPABILITY-MAP.md` | E00 habilitant, capacités I proposées, US/AC associés, démonstration de sortie, état/réemploi/limites. La présence d’un prototype n’est pas une capacité acceptée. |
| `USER-JOURNEY-MAP.md` | `IMPLEMENTATION-PLAN/USER-JOURNEY-MAP.md` | Acteurs et responsabilités, parcours nominaux/négatifs, surfaces connues vs cible inconnue, preuve UX/UI appropriée, limites de chaque démonstration. Un écran fictif n’est pas une UI produit. |
| `IMPLEMENTATION-ROADMAP.md` | `IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md` et `SPRINT_ROADMAP.md` | Ordre sans calendrier, objectif/résultat de chaque incrément, dépendances, capacité, readiness/prérequis et portes de sortie. Une roadmap ne vaut pas autorisation d’exécuter. |
| `IMPLEMENTATION-TRACEABILITY.md` | `Product-Management/IMPLEMENTATION_TRACEABILITY.md`, crosswalk AC et matrices Phase 2/5/6 | Rendre navigable la chaîne Epic → US → AC → capacité → ID d’implémentation → Rxx/sous-phase → test → preuve/verdict. À l’état actuel, les informations sont réparties : le récit `IMPLEMENTATION_TRACEABILITY.md` couvre surtout la provenance/historique, `AC-IMPLEMENTATION-CROSSWALK.csv` l’association AC/capacité/implémentation, `AC-TO-SUBPHASE-TRACE.csv` le Rxx/sous-phase, la matrice Phase 6 la préparation/test/preuve et le registre canonique l’état courant. L’index doit référencer ces sources; la future consolidation devra dériver les liens, pas maintenir des copies manuelles en parallèle. |
| `HISTORICAL-SPRINT-AUDIT.md` | fichier existant + `HISTORICAL-RECONCILIATION.csv` | Synthèse sourcée S01–S12, niveau de preuve, récupération/écart/destination et limites. Pas de réécriture du journal ou des preuves historiques. |
| `PROMPT-REUSE-REGISTER.md` | fichier et CSV existants | Prompts historiques retrouvés et évalués; registre de 67 prompts finalisés et prêts au préflight, sans autorisation d’action. |
| `TEST-AND-DEMONSTRATION-STRATEGY.md` | fichier existant Phase 6 | PDD/test-first, commandes connues, niveaux, UI réelle, preuves, verdicts et séparation des intégrations réelles/simulations. La matrice et les guides sont les références opératoires par AC/story. |
| `IMPLEMENTATION-DOCUMENTATION-STANDARD.md` | nouveau standard Phase 7 | Contrat de contenu et d’autonomie pour Implementation Master/Launch Prompt, Sprint Master/Launch Prompt et PROMPT de chaque sous-phase; 24 rubriques, chemins exacts, préconditions, contrôles et sorties. Ne constitue pas à lui seul des prompts finaux ou un mandat. |
| `DECISIONS-AND-RISKS.md` | fichier existant | Décisions de plan proposées, alternatives, incertitudes, risques/propriétaire/porte; ne pas y présenter une recommandation comme approbation légale, financière ou produit. |

### Traçabilité : contrat minimal par AC

La future ligne consolidée conserve l’identifiant et le texte exact de l’AC puis référence (sans recopier le contenu maître) : epic/US, capability ID, implementation ID, Rxx/sous-phase primaire, exigences/tests reliés, scénario, type/niveau de preuve, chemin d’artefact et version, dernier verdict/date, décision d’acceptation et statut de préparation. Les champs de vérification courante appartiennent au workflow canonique; un plan proposé ou historique reste dans son champ distinct.

**Décision de nommage documentaire :** les dossiers préparés utilisent les ID `IMP-01`–`IMP-10` du catalogue Phase 3 comme clés documentaires; E00/I01–I07 restent distincts et les relations sont publiées par AC dans [`Docs/Implementations/README.md`](../../Implementations/README.md). Ces IDs ne sont pas des alias runtime. Le traitement des sprints multi-IMP est documenté sans duplication (R12 sous IMP-03, R13 sous IMP-08; liens depuis les autres masters). Conserver R01–R14 pour les sprints planifiés afin de ne pas les confondre avec les archives `Sprint-01`–`Sprint-12`.

## 5. Conventions de nommage, de lien et d’autorité

- **Répertoires stables existants :** respecter les noms réels `Product-Management`, `IMPLEMENTATION-PLAN`, `PHASE-1…PHASE-5`, `Verification-Guides`; ne pas en créer un second sous une casse ou un nom anglais différent.
- **Nouveaux documents directeurs :** `UPPERCASE-WITH-HYPHENS.md` ou `.csv`, sauf convention existante/format d’outil. Ne pas renommer `IMPLEMENTATION_TRACEABILITY.md` uniquement pour faire correspondre l’exemple.
- **IDs :** respecter les IDs exacts (`US-001`, `AC-US001-01`, `R01`, `R01-A`); les répertoires documentaires utilisent IMP-01…IMP-10 conformément au catalogue Phase 3, avec table AC-à-AC; pas d’alias Ixx/IMPxx.
- **Liens :** liens Markdown relatifs depuis le document qui les cite; les références de matrice portent le chemin et le niveau, pas une claim de réussite. Les preuves hors dépôt restent référencées de façon contrôlée, sans copier secrets ou données personnelles.
- **Sources canoniques :** backlog pour AC et user stories; registre pour état/acceptation; crosswalk pour mapping; archives Blueprint pour faits historiques; scripts de contrôle pour conformité structurelle. Les synthèses ne remplacent pas leur source.
- **Langue :** conserver la langue utilisée par la source et les utilisateurs; titres de fichiers anglais selon convention existante; termes et décisions en français lorsque le document l’est déjà.

## 6. Règles de mise à jour et cycle de vie

1. Un changement d’AC/US commence par la source backlog sous son processus autorisé; mettre à jour les matrices dépendantes et relancer leurs contrôles, sans réécriture silencieuse.
2. Une modification de capacité, d’ordre, de dépendance ou de Rxx actualise d’abord le plan/crosswalk et le registre d’incertitudes; elle ne crée pas une date ou un mandat implicite.
3. Avant une implémentation autorisée : confirmer branche/version d’entrée, Rxx/sous-phase, prérequis, readiness, autorité, prompt et procédure de preuve; les dossiers sont déjà préparés, mais cela ne lève aucune porte.
4. À la clôture d’une unité : ranger son master, ses exécutions et preuves sous son identifiant; reporter le lien et le résultat aux registres canoniques; distinguer historique de la dernière vérification. Les prompts sont des directives de travail, les journaux sont des constats, les deux ne se substituent pas.
5. Ne déplacer des artefacts existants que si une rupture fonctionnelle prouvée rend le maintien impossible; documenter les chemins de compatibilité, adapter les références et valider tous les liens. La préférence par défaut est de laisser l’archive à sa place et d’ajouter un index.
6. Le README est mis à jour avec chaque ajout réellement créé; pas d’entrée pour un dossier futur vide. Révisions et décisions majeures sont datées et liées au registre de décision.

## 7. Navigation recommandée pour le lecteur

1. Commencer par `IMPLEMENTATION-PLAN/README.md` pour comprendre le statut du plan et choisir son chemin.
2. Besoin/AC : `PRODUCT_BACKLOG.md` → `ACCEPTANCE_REGISTER.md` et `STORY_STATUS_REGISTER.csv`.
3. Capacité/parcours : `FUNCTIONAL-CAPABILITY-MAP.md` → `USER-JOURNEY-MAP.md`.
4. Ordre et préparation : `IMPLEMENTATION-ROADMAP.md` → Phase 5 `SPRINT-ORGANIZATION.md` et fiche Rxx/sous-phase.
5. Vérification : `TEST-AND-DEMONSTRATION-STRATEGY.md` → matrice Phase 6 → guide de l’US → enregistrement/preuve daté.
6. Historique : `HISTORICAL-SPRINT-AUDIT.md` → `HISTORICAL-RECONCILIATION.csv` → source originale `Blueprint/Sprints/` ou `Blueprint/Rapports/`.
7. Travail d’implémentation : ouvrir le prompt final de l’unité choisie; compléter son préflight et commencer seulement les actions explicitement autorisées; arrêter si la cible ou un prérequis manque.

## 8. Contrôles de cohérence adaptés

Depuis la racine du dépôt, les contrôles documentaires existants incluent :

```powershell
node scripts/phase3/Check-ProductDocs.mjs
python scripts/phase5/check_phase5_plan.py
python scripts/phase6/check_phase6_verification.py
node scripts/phase6/Check-StoryTracking.mjs
git diff --check
```

Ils contrôlent des invariants documentaires et des liens/IDs selon leur périmètre; ils ne valident ni l’architecture métier, ni la couverture réelle des tests, ni un produit. À la suite d’une consolidation de traçabilité, ajouter un contrôle d’unicité des IDs, liens de phase et de preuve/version afin d’éviter des mappings dédoublés.

## 9. Décisions encore requises

1. Approuver l’usage de `Docs/Product-Management/IMPLEMENTATION-PLAN/` comme emplacement unique de la planification plutôt que créer un alias `Docs/Implementation-Planning/`.
2. Consigner les relations AC entre E00/I01–I07 et IMP-01–IMP-10, et maintenir leur distinction; l’arborescence documentaire préparée utilise les clés IMP de Phase 3.
3. Décider si la consolidation du contrat de trace AC sera ajoutée au crosswalk actuel ou publiée par une vue générée; ne pas maintenir un CSV maître concurrent.
4. Pour chaque unité, vérifier les déclencheurs d’exécution, autorisations et destination des preuves; les prompts actuels restent non exécutés.

Les sources canoniques existantes restent la référence; les nouveaux dossiers de préparation sont non vides, aucune archive n’est déplacée et aucun répertoire vide n’est ajouté.

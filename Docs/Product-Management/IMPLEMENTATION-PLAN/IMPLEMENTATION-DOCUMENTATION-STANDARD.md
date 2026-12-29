# Standard documentaire des implémentations, sprints et sous-phases

**Statut :** spécification documentaire Phase 7; elle définit les contrats des livrables par unité. La bibliothèque correspondante existe sous `Docs/Implementations/`; ses 67 prompts d’exécution sont finalisés et prêts à ouvrir pour préflight, mais aucun n’a été exécuté. Ni ce standard, ni un prompt finalisé, ni sa présence ne créent une mission ou une autorisation d’exécution.

## 1. Principe d’indépendance et arborescence par unité

Chaque dossier d’implémentation doit pouvoir être compris depuis son `IMPLEMENTATION-MASTER.md` sans parcourir d’abord tous ses sprints. Chaque sprint doit pouvoir être compris depuis son `SPRINT-MASTER.md`. Chaque prompt de sous-phase doit être autonome quant à son identité, ses critères, ses références, ses commandes et ses preuves : aucun chemin documentaire ne doit être laissé à compléter à la main.

```text
Docs/Implementations/<ID-CANONIQUE>-<nom-court>/
├── README.md
├── IMPLEMENTATION-MASTER.md
├── IMPLEMENTATION-LAUNCH-PROMPT.md
└── Rxx-<nom-court>/
    ├── SPRINT-MASTER.md
    ├── SPRINT-LAUNCH-PROMPT.md
    └── Rxx-A-<nom-court>/
        └── PROMPT.md
```

L’arborescence de référence est instanciée sous `Docs/Implementations/` pour les 10 unités IMP, leurs 14 sprints et 43 sous-phases répertoriés. Les identifiants planifiés R01–R14 et Rxx-A de Phase 5 sont conservés afin de les distinguer des archives `Blueprint/Sprints/Sprint-01` à `Sprint-12`. Cette disposition documentaire rend les prompts navigables; elle ne confirme pas une cible/runtime, un propriétaire, une readiness ou un mandat d’action. Toute modification de l’arborescence doit conserver les IDs et liens canoniques et être contrôlée avant livraison.

### Arbitrage préalable sur les identifiants d’implémentation

Le rapprochement des deux crosswalks par `AC_ID` donne les références suivantes; elles montrent que les anciens `IMP-xx` ne sont pas des alias un-à-un des capacités E00/I01–I07 :

| ID de capacité du crosswalk récent | IDs d’implémentation de la Phase 3/Phase 5 rencontrés par AC | Remarque |
|---|---|---|
| E00 | IMP-01 (US-001, US-023); IMP-02 (US-029) | un enabler récent couvre des AC associés à deux anciens IMP |
| I01 | IMP-03 | relation observée sur les AC de I01 |
| I02 | IMP-04 | relation observée sur les AC de I02 |
| I03 | IMP-05 | relation observée sur les AC de I03 |
| I04 | IMP-06 | relation observée sur les AC de I04 |
| I05 | IMP-01 (US-024); IMP-07 (US-025/026) | les anciens IMP-01/07 correspondent à deux groupes AC dans I05 |
| I06 | IMP-08 (US-018/021); IMP-09 (US-020/022) | la capacité récente réunit deux anciens groupes |
| I07 | IMP-10 | relation observée sur les AC de I07 |

**Limite de correspondance :** les dossiers conservent les IDs IMP de la Phase 3/Phase 5 et les unités Rxx, tandis que les crosswalks E00/I01–I07 servent à la traçabilité. Cette correspondance descriptive n’approuve pas de renommage, alias universel, cible/runtime ni relation un-à-un; les groupes scindés/réunis restent tels que tracés par AC. Ne pas inférer de la nomenclature documentaire une décision métier ou une autorité d’exécution.

## 2. `IMPLEMENTATION-MASTER.md` — contrat maître de l’implémentation

Un master par implémentation, lisible seul et daté/versionné. Sections obligatoires :

1. **Identité** — ID canonique approuvé, éventuels anciens IDs/alias et décision les reliant, nom, version du document, propriétaire, statut et date.
2. **Objectif et résultat** — but de l’implémentation et démonstration finale observable; séparer objectif de planification et capacité effectivement livrée.
3. **Périmètre** — inclus, exclus, environnements/cibles autorisés et hypothèses; expliciter les opérations/risques hors mandat.
4. **Problèmes résolus** — besoins à satisfaire reliés à leurs sources, pas des faits nouveaux.
5. **Capacités** — IDs et noms exacts issus de la carte des capacités, limites et dépendances.
6. **Acteurs** — utilisateurs, owners, opérateurs, approbateurs et décideurs concernés; acteurs confirmés vs à qualifier.
7. **Epics, stories et AC** — IDs canoniques, noms/titres, nombre et pour chaque AC l’identifiant, une formulation verbatim issue du backlog avec référence/version source, responsabilité primaire/appui. Cette reprise est une copie de lecture contrôlée (jamais la source d’édition); le contrôle de cohérence doit la confronter au backlog et signaler tout écart.
8. **Dépendances et prérequis** — unités Rxx, décisions, cibles, données, humains, accès, outils et portes; état `PRÊT`, `BLOCKED` ou `INCONNU` sourcé.
9. **État initial** — commit/branche/version au démarrage, code/config/tests existants, environnement, données synthétiques, dettes et inconnues à revérifier; ne pas transformer une photographie antérieure en état courant.
10. **État historique** — documents/sprints/preuves réutilisables, dates, niveaux et limites; distinguer pièce présente, résultat rapporté et résultat rejoué.
11. **Architecture concernée** — composants et frontières confirmés; distinguer code observé, dépendance supposée et cible non identifiée; liens de composants exacts quand connus.
12. **Organisation des sprints** — Rxx dans l’ordre proposé, objectif, AC primaires/appui, dépendances et sorties; indiquer les Rxx transversaux et ne pas présenter la liste comme calendrier.
13. **Stratégie de tests** — lien vers la stratégie Phase 6, niveaux et scénarios applicables, test-first, régression, navigateur/UX, persistance, sécurité et preuve réelle requise; tests avec doubles explicitement limités.
14. **Démonstrations** — scénario nominal et refus/limite, acteurs/cible/données, résultat attendu et ce que la démo ne permet pas de conclure.
15. **Risques** — ID/description, conséquence, réponse, propriétaire ou décisionnaire et déclencheur de revue; signaler les risques non évalués comme tels.
16. **Conditions de clôture** — critères de sortie vérifiables, preuves requises, résolution des blocages/écarts, état des AC et décision d’acceptation séparée.
17. **État d’avancement distinct** — statut d’implémentation (`Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`) séparé du statut d’acceptation (`Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`); état par story/AC, date, source et preuve. Code présent ≠ AC accepté.
18. **Références et maintenance** — chemins exacts vers baseline produit, backlog, crosswalk, journey, roadmap, registres de statut/acceptation, sprints, stratégie, matrice, guides, décisions et archives pertinents; propriétaire/méthode de mise à jour.

Le master résume et relie les fiches sprint. Il n’a pas à contenir le détail opérationnel complet de chaque prompt.

## 3. `IMPLEMENTATION-LAUNCH-PROMPT.md` — orchestration de l’implémentation

Un prompt final par unité planifiée du registre, prêt à ouvrir pour préflight. Il doit demander à l’agent de :

- lire le master exact et chacun des documents de référence nommés avec chemin repository-relative exact;
- confirmer que ces chemins existent et lire leur contenu avant de planifier; si une référence obligatoire est absente/ambiguë, arrêter et signaler `BLOCKED`, sans fabriquer un chemin ni demander au responsable de le compléter;
- inspecter branche courante, statut Git, commit, fichiers, scripts, dépendances, architecture et état réel; respecter l’autorité de la session et préserver les travaux non liés;
- parcourir les sprints disponibles, leurs dépendances et l’ordre approuvé; faire un preflight par sprint et ne pas sauter de porte;
- vérifier chaque prérequis avant le travail correspondant, distinguer faits, hypothèses, résultats historiques, tests exécutés, inconnus et acceptation;
- exercer une initiative technique non mécanique : diagnostiquer un obstacle, consulter les sources/documentations et comparer des solutions; prendre les décisions techniques ordinaires dans l’autorité accordée; actualiser et tracer les directives lorsqu’une meilleure approche est justifiée; présenter les arbitrages structurants/sensibles; respecter les autorisations et arrêter avant toute action hors mandat, irréversible, production, dépense ou traitement de données réelles;
- ne pas lancer automatiquement tous les sprints/sous-phases simplement parce que le prompt concerne toute l’implémentation : exécuter seulement les unités effectivement prêtes et autorisées et franchir chaque transition sur ses critères documentés;
- produire l’état initial, journaux, rapports, résultats, preuves expurgées et mise à jour des registres prévus; suivre séparément statut de réalisation et statut d’acceptation par story/AC; ne pas écrire PASS/CONFORME ni ACCEPTÉ sans preuve et décision requises.

Le prompt doit citer le document maître, l’index de plan, le backlog, l’état courant, les crosswalks, les fiches Rxx, la stratégie test/démonstration et les documents d’autorité pertinents par chemin exact. Pour l’implémentation, le socle de références à examiner est : `WORKFLOW_DE_TRAVAIL.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/README.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/IMPLEMENTATION-ROADMAP.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/FUNCTIONAL-CAPABILITY-MAP.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/USER-JOURNEY-MAP.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`; `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv`; `Docs/Product-Management/IMPLEMENTATION-PLAN/DECISIONS-AND-RISKS.md`; `Docs/Product-Management/PRODUCT_BACKLOG.md`; `Docs/Product-Management/ACCEPTANCE_REGISTER.md`; et `Docs/Product-Management/STORY_STATUS_REGISTER.csv`. Ajouter le master, les guides US concernés et les sources propres à chaque cible/capacité avec leur chemin vérifié. Il explique comment actualiser ses références lorsque les sources changent; il ne contient pas de chemins à remplir.

## 4. `SPRINT-MASTER.md` — référence principale de Rxx

Un master par sprint planifié, construit à partir de la fiche/catalogue Phase 5 et lié au master d’implémentation. Il doit présenter :

- ID Rxx, titre, version, statut de réalisation et statut d’acceptation distincts, lien/ID d’implémentation et rôle primaire ou transversal;
- objectif, périmètre, capacités contributives et exclusions;
- US/AC exacts concernés, responsabilité primaire vs soutien et liens backlog/crosswalk;
- prérequis, dépendances amont/aval et résultat du preflight;
- phases/sous-phases en ordre, objectifs et sortie/condition de passage;
- documents obligatoires/complémentaires avec chemins vérifiés;
- composants/fichiers probablement touchés, état à inspecter et limites de connaissance;
- tests/scénarios par type et niveau, stratégie test-first, vérifications techniques/fonctionnelles/UI/UX/E2E/sécurité/session selon applicabilité;
- commandes de référence exactes issues des scripts/manifestes présents et procédures manuelles identifiées; si elles deviennent absentes ou inadaptées, diagnostiquer et comparer des options vérifiées, puis consigner et mettre à jour la référence avant adoption; ne jamais substituer une commande devinée;
- résultats attendus, preuves à conserver et états de blocage/écart;
- conditions de clôture et transition vers le Rxx suivant, qui ne constitue pas une autorisation automatique.

## 5. `SPRINT-LAUNCH-PROMPT.md` — démarrage borné de Rxx

Le prompt indique un ordre de lecture documentaire adapté et lit le `SPRINT-MASTER.md`, le master d’implémentation et les références obligatoires exactes; vérifier existence de ces fichiers, branche/commit/état du dépôt, versions, prérequis, mandat, données, outils et état des preuves. Son socle de planification exact comprend `Docs/Product-Management/IMPLEMENTATION-PLAN/SPRINT-ORGANIZATION.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/README.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv` et `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`; compléter par les documents de la section 3 et par toute source spécifique vérifiée. En cas de référence obligatoire absente, classer `BLOCKED`/`INCONNU` et s’arrêter avant l’action dépendante; ne pas transformer un outil ou une commande absente en impasse avant d’avoir recherché des alternatives sûres et maintenables dans l’autorité donnée. Il dirige l’agent vers les sous-phases dans l’ordre, ne commence que la première sous-phase prête et autorisée, conserve assertions et preuves, demande les contrôles/compte rendu du master et s’arrête à la sortie de ce sprint. Il ne lance pas le sprint Rxx suivant; il peut adapter la méthode lorsque le contexte change, avec justification, effets, mise à jour documentaire et qualité au moins équivalente.

## 6. `PROMPT.md` — contrat d’un prompt exécutable autonome de sous-phase

Chaque sous-phase Rxx-A possède son propre prompt. Les **24 rubriques** suivantes sont présentes dans cet ordre, chacune renseignée avec les sources exactes et les procédures de l’unité :

1. Identité de mission (ID Rxx-A, implémentation canonique, version/date/statut du prompt).
2. Contexte de l’implémentation et liens vers son master.
3. Contexte du sprint et liens vers son `SPRINT-MASTER.md`.
4. Objectif précis et observable de la sous-phase.
5. Périmètre inclus/exclu et limites/mandat.
6. User stories concernées (IDs et chemins sources).
7. AC concernés (IDs exacts, responsabilité primaire/appui; texte source canonique).
8. Documents obligatoires à consulter, chacun avec son **chemin exact**.
9. Documents complémentaires utiles avec leurs **chemins exacts** et raison d’usage.
10. Fichiers/composants concernés ou probables, chemins exacts quand confirmés et règle de revalidation.
11. État initial à vérifier : branche/commit, statut Git, versions, fichiers, tests, cible et données.
12. Tests à préparer avant implémentation si du comportement nouveau/modifié est dans le périmètre; cas positifs, négatifs et limite; exception test-first justifiée pour travail documentaire/inspection.
13. Travail autorisé, borné et séquencé, avec résultats intermédiaires.
14. Directives d’architecture, sécurité, qualité, données, secrets et réutilisation.
15. Vérifications techniques adaptées et preuves attendues.
16. Vérifications fonctionnelles liées aux AC.
17. Vérifications visuelles/UX et navigateur si une interface cible est identifiable; sinon non-applicable/bloquée motivée.
18. Commandes de référence exactes de tests/vérification ou procédure manuelle nommée; établir depuis scripts/configs du dépôt, jamais deviner. À l’exécution, les revalider au contexte réel et autoriser une meilleure solution vérifiée si son écart, sa justification, ses effets et les mises à jour de traçabilité sont documentés.
19. Résultat attendu, cas d’échec et classification `BLOCKED`/`INCONNU`/`ÉCHEC`/`PASS`, avec statuts de réalisation et d’acceptation explicitement séparés.
20. Preuves à fournir et règles d’expurgation; attacher chaque pièce à l’AC/story/sous-phase précis, au contexte d’exécution et aux limites.
21. Conditions de sortie propres à la sous-phase.
22. Initiative et gestion des problèmes selon workflow : diagnostic des causes, consultation/recherche, comparaison des alternatives, décision technique autonome dans le périmètre, recommandation ou escalade des arbitrages réservés, adoption traçable d’une meilleure stratégie/commande/test, mise à jour documentaire sans baisse de qualité.
23. Compte rendu requis (état initial, actions, commandes, résultats, diff, preuves et limites, blocages, AC touchés, statuts de réalisation et d’acceptation distincts).
24. Condition de passage à la sous-phase suivante et déclaration explicite de non-autorisation automatique.

### Règle dure sur les chemins documentaires

Le rédacteur du prompt recherche et confirme les références à partir du backlog, du master, de la fiche Phase 5, des crosswalks et des indices existants. Le socle à examiner pour chaque prompt Rxx-A est constitué de `WORKFLOW_DE_TRAVAIL.md`, `Docs/Product-Management/PRODUCT_BASELINE.md`, `Docs/Product-Management/PRODUCT_BACKLOG.md`, `Docs/Product-Management/ACCEPTANCE_REGISTER.md`, `Docs/Product-Management/STORY_STATUS_REGISTER.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-FICHES.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`, `Docs/Product-Management/IMPLEMENTATION-PLAN/TEST-AND-DEMONSTRATION-STRATEGY.md`, `Docs/Product-Management/IMPLEMENTATION-PLAN/VERIFICATION-AND-DEMONSTRATION-MATRIX.csv` et le guide exact `Docs/Product-Management/Verification-Guides/US-<ID>.md` pour chaque US citée (résoudre le nom depuis l’ID canonique et vérifier l’existence avant de rédiger le prompt; le chemin paramétrique n’est jamais inclus dans le prompt final). Ajouter le master d’implémentation, le master de sprint, les références « obligatoires » de la fiche de cette sous-phase et chaque document complémentaire utile, tous avec chemin depuis la racine et, lorsque nécessaire, le titre/ID exact de la section à lire. Les chemins sont vérifiés au commit de préparation. **Aucun « document pertinent », chemin placeholder, nom deviné ou champ de référence à remplir par l’utilisateur n’est admis.** Si un document nécessaire manque ou si son emplacement ne peut pas être confirmé : mentionner le besoin et le constat, marquer le lancement `BLOCKED`, ne pas livrer ce prompt comme prêt à exécuter et proposer la création/validation du document comme prérequis distinct. Vérifier les liens au moment de génération et de lancement; le chemin peut devenir périmé avec un changement de source.

## 7. Séparation entre prompt, autorisation et preuve

- Un prompt exécutable est un mode opératoire prêt à l’emploi, mais sa présence n’est jamais un mandat de cible réelle, une autorisation de dépense, une acceptation de risque ou un feu vert à la production.
- Le statut documentaire indique « PROMPT FINALISÉ — PRÊT À OUVRIR POUR PRÉFLIGHT; NON EXÉCUTÉ »; cet état décrit la préparation du prompt, pas une autorisation. Les rapports décrivent uniquement ce qui a réellement été tenté.
- L’agent doit conserver les changements préexistants, travailler sur la branche de session et ne faire ni merge vers `develop` ni opération externe non mandatée.
- À chaque blocage, poursuivre les préparations indépendantes, documenter l’impact et la meilleure voie sûre; ne pas affaiblir un test, inventer une référence ou avancer silencieusement à l’unité suivante.
- La clôture d’un prompt n’accepte pas automatiquement son AC, son sprint ou son implémentation. Chaque preuve est liée à un résultat précis; code présent, test vert ou sprint réalisé ne signifie pas conformité/acceptation.

## 8. Contrôle qualité documentaire à appliquer à la création

Pour chaque livraison d’implémentation/sprint/sous-phase : vérifier IDs et correspondances contre les sources canoniques, existence de tous les liens obligatoires, conformité des 18 rubriques Master et des 24 rubriques de `PROMPT.md`, commandes de référence présentes dans les manifests/scripts actuels, traitement documenté de toute adaptation ultérieure (écart, motif, alternatives, impacts et sources modifiées), ordre et conditions de transition, absence de placeholders de chemin, et cohérence des statuts. Un contrôle structural ne prouve pas que le prompt est sûr, que les tests couvrent l’AC ou qu’une unité est acceptée; une revue humaine du contenu demeure nécessaire.

Ce standard décrit le contrat et ne génère pas, à lui seul, d’arborescence ni de prompt. L’arborescence actuelle est la bibliothèque documentaire des unités planifiées; tout lancement reste soumis au préflight, à la readiness et aux autorisations propres à l’unité.


## 9. Initiative technique et adaptation au contexte réel

Les plans, tests, commandes et prompts sont des références de préparation, pas des consignes d’exécution mécanique. Au lancement, l’agent réévalue le contexte, les versions, l’architecture observée, les outils disponibles et la validité de chaque procédure. Une prescription devenue inadaptée peut être améliorée sans affaiblir les AC, la sécurité, la conformité ou le niveau de preuve.

Face à un obstacle, l’agent doit en préciser les symptômes et causes probables, examiner le dépôt et ses sources, consulter la documentation technique disponible, effectuer une recherche lorsque nécessaire, identifier et comparer des alternatives (avantages, limites, risques, coûts, compatibilité, maintenance et réversibilité), puis recommander et appliquer la meilleure option dans l’autorité déjà accordée. Il ne s’arrête pas au premier échec et poursuit les tâches indépendantes et sûres.

Une meilleure commande, stratégie de test, dépendance ou organisation peut être adoptée si elle est pertinente et vérifiée. L’agent explique le changement, sa justification, ses conséquences et les alternatives considérées; met à jour le master, prompt, plan de test, procédure, enregistrement de décision ou rapport concernés; et conserve la traçabilité des résultats. Toute adaptation maintient ou augmente le niveau d’exigence et de preuve. Une déviation non documentée est interdite.

Les choix techniques ordinaires réversibles dans le périmètre sont pris de façon autonome sans solliciter une validation mineure. Une recommandation argumentée et l’arbitrage de l’autorité restent requis si plusieurs options structurantes existent, si l’architecture, le périmètre produit ou une dépendance importante est affecté, ou si une décision produit, financière, juridique, irréversible, destructive ou à risque majeur est en jeu.

L’installation et l’usage d’outils/dépendances suivent `WORKFLOW_DE_TRAVAIL.md`, notamment les sections 5.1–5.5 : justifier les dépendances importantes, éviter les outils inutiles, privilégier une solution maintenable, respecter les contraintes du projet et rendre visibles les impacts de sécurité, coût et maintenance. Une approbation stratégique ou externe ne peut pas être remplacée par un choix technique autonome.


## 10. Ordre de lecture, preuves et clôture

Chaque prompt indique explicitement l’ordre de lecture adapté à son objectif, avec les chemins repository-relative exacts de chaque document dans sa séquence; il ne fournit pas une liste générique à parcourir mécaniquement. La séquence doit généralement prioriser : autorité/workflow et master de l’unité; baseline; sections epic/story/AC pertinentes du backlog et registres de statut; crosswalk; guide exact de vérification; masters/fiches de sprint et sous-phase; stratégie et matrice de tests; seulement ensuite le code, manifests et tests présents. Déplacer les références spécifiques plus tôt/later lorsqu’une dépendance l’exige. Ne pas imposer la lecture approfondie de documents sans lien avec le travail; noter leur non-applicabilité avec raison. Les sources `Blueprint/` ne sont examinées qu’en complément historique, après les sources actuelles `Docs/`.

La réalisation et l’acceptation sont suivies comme deux états indépendants, avec les valeurs contrôlées suivantes :

- **Implémentation :** `Non commencée`, `En cours`, `Réalisée`, `Partiellement réalisée`, `Bloquée`.
- **Acceptation :** `Non vérifiée`, `En vérification`, `Conforme`, `Partiellement conforme`, `Non conforme`, `Non applicable avec justification`.

Reporter ces deux statuts pour chaque story/AC concerné et pour l’unité agrégée; date, source, responsable/décision si connu, et lien de preuve. Ne jamais convertir automatiquement un statut de réalisation en acceptation; un non-applicable requiert une justification et une autorité compétente.

Chaque preuve est attachée à un élément précis (AC, story, test, parcours, sprint ou sous-phase) et identifiée par chemin/ID, commit/version, date, environnement/cible et méthode. Types possibles selon le besoin : résultat de test, sortie de commande, capture/vidéo, réponse API, trace d’exécution, vérification de données, rapport d’accessibilité ou résultat responsive. Fournir observable attendu/réel, résultat, niveau, expurgation et limites; absence d’une preuve requise est `BLOCKED`/`INCONNU`, pas un succès.

La clôture d’une implémentation couvre les capacités et stories prévues, tous les AC vérifiés ou explicitement justifiés, les parcours pertinents, vérifications techniques et UX applicables, démonstrations, anomalies bloquantes, risques résiduels et documentation à jour. La décision de clôture et l’acceptation restent séparées et appuyées par des preuves; le code seul ne clôt pas l’acceptation.

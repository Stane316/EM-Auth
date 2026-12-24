# IMPLEMENTATION_TRACEABILITY — Traçabilité des sprints, stories, commits et preuves

**Version :** 1.0 — consolidation documentaire Phase 7

**Date de contrôle Git :** 2026-11-03 UTC

**Branche courante :** `arena/b6e9d1a0-em-auth`

**Référentiel des besoins :** [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md), 29 US / 66 AC

**État d’acceptation :** 0/29 story acceptée dans le registre courant.

## 1. Objet et règles de lecture

Ce document rassemble les liens démontrables entre anciens sprints, user stories, code, commits, tests et preuves. L’association d’un sprint à une story est rétrospective lorsqu’elle n’était pas écrite dans le plan d’origine. Un fichier ou commit présent prouve son existence dans le dépôt, pas l’exécution d’un test, l’effet sur une cible réelle, la couverture complète d’un AC ou l’acceptation d’une story.

Les repères de preuve restent distincts :

- **Source/artefact** : fichier de code, spécification, catalogue ou fixture présent.
- **Résultat rapporté** : chiffre ou observation retranscrit dans un bilan historique; non réputé rejoué pendant la Phase 7.
- **Commit vérifié** : objet Git inspecté dans le dépôt courant; son message et ses fichiers indiquent la portée déclarée, sans certifier à eux seuls chaque assertion du message.
- **Vérification courante par AC** : verdict daté, version testée et preuve liés dans [`STORY_STATUS_REGISTER.csv`](STORY_STATUS_REGISTER.csv). Les 66 critères sont initialisés `NON EXÉCUTÉ` dans cette dimension.
- **Acceptation** : décision distincte par propriétaire habilité; elle n’est jamais déduite d’une correspondance historique.

Pour l’état d’exécution et les limites par sprint, voir [PHASE_4_SPRINT_STORY_MAP.md](PHASE_4_SPRINT_STORY_MAP.md); la matrice AC/REQ détaillée d’origine est [PHASE_4_TRACEABILITY_MATRIX.md](PHASE_4_TRACEABILITY_MATRIX.md), et les observations/acquittements sont consolidés par l’[ACCEPTANCE_REGISTER.md](ACCEPTANCE_REGISTER.md).

## 2. Correspondance anciens sprints → stories

| Sprint historique | Livrables / code observables | Stories auxquelles il contribue (rétrospectif) | Tests et résultats conservés | Limite / statut |
|---|---|---|---|---|
| S01 — cadrage | Dossiers `Blueprint/Sprints/Sprint-01/` et livrables SS-01; matrice REQ/T13 et documents de décision. | Contribution documentaire transversale; aucune story produit n’est résolue par la seule documentation. | Aucun test produit/T13 établi par les pièces recensées. | Sprint documentaire rapporté; paquet de décision distinct de l’acceptation produit. |
| S02 — contraintes et risques | Dossiers `Blueprint/Sprints/Sprint-02/`, livrables et addendum de reprise. | Contexte de cadrage pour les stories; lien direct de réalisation par AC non établi. | Pas d’exécution d’un AC produit démontrée par les livrables S02. | Études et préparation, non fonctionnement de service. |
| S03 — banc synthétique | `bench/`, fixtures, configuration et tests du banc. | Soutien technique transverse; contribution possible à US-029, sans satisfaire ses critères de chaîne logicielle de produit automatiquement. | La revue Phase 4 rapporte `cd bench && npm test`: 17 cas, 16 pass, 0 fail, 1 skip lié à Docker indisponible; portée banc local. | Le résultat concerne le banc/fixtures, pas les 29 stories produit; aucun Docker réel n’est prouvé par ce résultat. |
| S04 — BFF/OIDC | `app/server.mjs`, `app/lib/{keycloak,oidc,session,csrf,authz}.mjs`, `app/tests/`, route synthétique `/api/notes`. | US-004, US-006, US-007, US-008; contribution limitée à US-019. | Les bilans rapportent des suites locales et des essais de poste; détails et skips sont consignés dans la synthèse Phase 4 et les fiches S04. Non rejoués par ce document. | Prototype BFF et ressource de démonstration; cible cliente, politique complète, rôles métier et exploitation restent non établis. |
| S05 — MFA/WebAuthn/récupération | `app/lib/mfa/`, route/laboratoire S05, tests `app/tests-s05/`, dossiers d’essais et captures sous `Blueprint/Sprints/Sprint-05/Livrables/`. | Contribution partielle à US-003, US-005, US-009, US-010, US-011, US-025, US-026. | Les rapports citent 45/51 pass, 0 fail, 6 skip; essais HTTP cités 10/10; captures de portée limitée à des parcours précis. Résultats rapportés, pas rejoués en Phase 7. | Ne démontre pas l’ensemble des AC, les deux rôles humains réels, facteur physique, client cible ou audit d’accessibilité. |
| S06 — suspension/retrait/mesure | `app/lib/lifecycle/`, `app/tests-s06/`, fixtures et livrables S06. | Modèles/tests liés à US-002, US-013, US-014, US-015, US-019; non-régression possible US-007/US-008. | Livrables rapportent tests-first initiaux puis 61 pass / 0 fail / 10 skip sur des modèles synthétiques. Les détails sont dans `Blueprint/Sprints/Sprint-06/Livrables/`. | Les modules indiquent un fonctionnement modélisé; aucun appel à un IdP/API réel ni mesure réelle par cible ne se déduit du modèle. |
| S07–S12 | Plans et dossiers de préparation conservés dans `Blueprint/Sprints/Sprint-07/` à `Sprint-12/`. | Les stories sont maintenant affectées aux incréments R01–R14 dans la roadmap; les anciennes correspondances restent à titre de plan/documentation. | Aucun bilan d’exécution comparable établissant ces sprints comme réalisés dans les sources de Phase 4. | Planification historique seulement; ne pas comptabiliser comme travail réalisé ou story résolue. |

**Précision :** les bornes « contribution partielle » sont une correspondance de travail à revoir contre chaque AC; elles ne constituent pas un résultat de validation.

## 3. Correspondance commits vérifiés → fonctionnalités / livrables

Les SHA ci-dessous sont des commits localement inspectables et intégrés à la branche courante au contrôle de Phase 7. Les descriptions sont résumées de leur message et des fichiers du commit; la portée est celle du commit, pas une acceptation produit.

| Commit vérifié | Domaine / fichiers repères | Ce qu’il établit dans le dépôt | Ce qu’il n’établit pas |
|---|---|---|---|
| `9968f3f` — `test(S04.3)` | Tests-first OIDC/BFF sous `app/tests/` et livrables S04. | Ajout de scénarios/cas de test et d’un état initial rapporté. | Que ces assertions ont été exécutées avec succès après implémentation ou sur une application cliente. |
| `e055b02` — `fix(S04.3)` | Correction de classification/prérequis dans le harnais S04. | Changement de traitement du prérequis BFF absent et retrait d’un import inutilisé. | Validation réelle de l’IdP ou couverture de toute US-004/006. |
| `6ba12dd` — `feat(S04.4)` | BFF OIDC, logique session/CSRF/authz, tests et configuration de laboratoire. | Présence d’une intégration de démonstration et de ses tests/code. | Disponibilité production, état persistant partagé, protection d’une cible cliente ou acceptation d’AC. |
| `4674da1` — `docs(S05.2)` | Décisions/procédures et parcours candidat S05. | Présence de cadrage et recommandations de politique dans les dossiers. | Décision métier globale, conformité, compte réel ou authentificateur acheté. |
| `2e64343` — `test(S05.3)` | Suites de tests-first S05 et contrats/fixtures associés. | Tests et cas synthétiques présents dans le dépôt. | Résultat d’exécution courant, cérémonie réelle complète ou séparation humaine démontrée. |
| `6a9f913` — `feat(S05.4)` | `app/lib/mfa/`, interface/labo et validations/tests associés. | Code de laboratoire MFA/WebAuthn/récupération présent. | Acceptation de l’US complète, support matériel, opération réelle ou tous les AC testés. |
| `375e32e` — `test(S06.3)` | Tests-first de cycle de vie S06 et preuve initiale rapportée. | Cas de test initiaux et leur historique de commit. | Opération de suspension/retrait réelle; les rouges d’un test-first ne sont pas un résultat final d’AC. |
| `f4921ad` — `feat(S06.4)` | `app/lib/lifecycle/`, tests et contrats/factures S06. | Implémentations de modèles de cycle de vie présents dans le code. | Mutation d’un IdP ou observation d’une ressource réelle; le modèle indique explicitement ses limites. |
| `63812af` — `docs(product)` | Création du backlog central historique. | Introduction des 29 stories / 66 AC comme référentiel documentaire initial. | Mise en œuvre/acceptation des stories. |
| `2ba93fd`, `61d3376` — `docs(product)` | Playbook Phase 3 et workflow/documentation de vérification. | Documents et procédures de vérification conservés. | Exécution des 66 cas ou décision d’acceptation. |
| `c664f64`, `304aba5` — `docs/merge Phase 4` | Matrices, revue de qualité et synthèse sprint→story. | Livrables de consolidation Phase 4 intégrés au graphe courant. | Vérification de chaque SHA historique cité dans ces documents au moment où ils ont été rédigés; cela reste une photographie datée. |
| `d6eed3f` — `docs: propose dependency-driven Phase 5 sprint roadmap` | [`SPRINT_ROADMAP.md`](SPRINT_ROADMAP.md). | Roadmap R01–R14 et remaniement indicatif des plans. | Autorisation ou exécution d’un sprint. |
| `4bccaa8` — `docs: establish Phase 6 story tracking workflow` | Workflow, registre 66 AC, modèles de sprint et contrôle statique. | Système documentaire de suivi et règles d’acceptation. | Sprint lancé ou acceptation de story. |

**Référence de branche :** les bilans historiques S01–S06 indiquent généralement `arena/b6e9d1a0-em-auth`; c’est également la branche courante de cette consolidation. `git merge-base --is-ancestor` vérifie que les commits explicitement cités dans le tableau sont atteignables depuis la branche courante. Au contrôle documentaire précédant le commit Phase 7, `HEAD` et `origin/arena/b6e9d1a0-em-auth` étaient au commit Phase 6 `4bccaa8`. La présence sur la même lignée confirme la portée Git des objets, pas l’exécution des tests rapportés. Les autres références SHA des pièces de sprint ne sont pas toutes listées/revérifiées ici; consulter leurs bilans d’origine et `git show` avant attribution.

## 4. Tests et résultats disponibles

| Source | Résultat conservé | Nature / limite |
|---|---|---|
| Revue du banc S03 / Phase 4 | 17 tests au total; 16 pass, 0 fail, 1 skip (T-10, prérequis Docker absent). | Contrôles du banc synthétique. Aucun test de story produit n’en découle. |
| Bilans S04 | Résultats locaux et de poste rapportés dans le dossier de sprint; les comptes et skips sont détaillés dans [PHASE_4_SPRINT_STORY_MAP.md](PHASE_4_SPRINT_STORY_MAP.md). | Résultats historiques rapportés; pas rejoués dans le cadre de la consolidation Phase 7. |
| Bilans S05 | Suites rapportées 45/51 pass, 0 fail, 6 skip; HTTP 10/10 rapporté; certaines captures d’enrôlement. | Limité aux scénarios indiqués et à leurs environnements; ne vaut pas résultat courant par AC. |
| Bilans S06 | Suite de modèles rapportée 61 pass, 0 fail, 10 skip. | Tests de fonctions/modèles; pas de connecteur IdP ni observation d’une ressource réelle. |
| Contrôles Phase 3/4 | Contrôles statiques et syntaxiques documentés dans les revues correspondantes. | Structure, liens ou syntaxe uniquement; ne testent pas produit, intégration ou acceptation. |
| Phase 6 / Phase 7 | État courant par AC établi comme `NON EXÉCUTÉ` avant toute nouvelle vérification par AC. | Registre opérationnel courant; les preuves historiques sont conservées dans des colonnes séparées. |

La Phase 7 ne relance pas les suites applicatives ni les opérations réelles. Les seuls contrôles de cette consolidation sont ceux listés dans son bilan de livraison; ils doivent rester distincts des observations historiques ci-dessus.

## 5. Vérification des liens vers les artefacts de preuve

Le contrôle final de Phase 7 doit vérifier les chemins cités depuis la racine du dépôt et marquer chaque référence par l’un de ces états :

- `PRÉSENT — code ou test de référence` : l’artefact existe, mais n’est pas à lui seul preuve d’exécution;
- `PRÉSENT — rapport/résultat` : pièce de résultat disponible; examiner niveau, version, date et périmètre;
- `SHA VÉRIFIÉ` : objet commit trouvable et inspectable dans la branche courante;
- `ABSENT DU CHECKOUT` ou `RÉFÉRENCE INCOMPLÈTE` : ne pas présenter comme pièce consultable, conserver le chemin/constat avec la lacune;
- `NON REJOUÉ` : fichier conservé, aucun nouveau résultat de test dans la phase.

L’Acceptance Register note les cinq références de test historiques dont le chemin a une ponctuation terminale dans le CSV initial : après résolution de cette ponctuation, elles pointent vers des fichiers présents dans le checkout. Leur présence n’affirme pas qu’ils furent exécutés lors de la Phase 7.

## 6. Lacunes de traçabilité encore ouvertes

1. Les documents S01–S06 ont des dates, bilans et références de commits historiques; le lien vers un AC actuel est parfois une correspondance rétrospective plutôt qu’une association écrite au démarrage de l’ancien sprint.
2. Un résultat agrégé de suite n’est pas une preuve au niveau de chaque AC; la version/configuration et les cas couverts doivent être liés pour chaque nouvelle exécution.
3. Certaines procédures supposent des acteurs, politiques, cibles, délais, seuils, ressources ou autorisations encore à confirmer; aucun plan ne les remplace.
4. Les expériences synthétiques S04–S06 ne démontrent pas intégration, révoquation ou comportement de production sur un fournisseur ou une ressource réelle.
5. S07–S12 restent des dossiers de planification; R01–R14 restent une roadmap indicative jusqu’à readiness et autorisation individuelles.
6. Les rapports historiques citent commits/test paths; une référence de code/test confirme l’existence de l’artefact et non qu’il a été exécuté sur la version courante.

## 7. Règle de mise à jour

Toute nouvelle exécution doit créer/actualiser une fiche par AC selon [AC_VERIFICATION_RECORD_TEMPLATE.md](AC_VERIFICATION_RECORD_TEMPLATE.md), mettre à jour [`STORY_STATUS_REGISTER.csv`](STORY_STATUS_REGISTER.csv), consigner le commit testé et conserver le résultat précédent. Tout changement important de besoin ou de dépendance est inscrit dans le backlog avec historique. L’acceptation est enregistrée séparément pour l’US entière.

## 8. Sources de référence

- [Backlog produit central](PRODUCT_BACKLOG.md)
- [Registre courant par AC](STORY_STATUS_REGISTER.csv)
- [Matrice Phase 4 d’origine](PHASE_4_TRACEABILITY_MATRIX.md)
- [Correspondance Phase 4 sprints→stories](PHASE_4_SPRINT_STORY_MAP.md)
- [Revue qualité Phase 4](PHASE_4_QUALITY_REVIEW.md)
- [Playbook détaillé](PHASE_3_VERIFICATION_PLAYBOOK.md)
- [Index des guides par story](Verification-Guides/README.md)
- [Roadmap R01–R14](SPRINT_ROADMAP.md)

---

**Conclusion :** du code, des tests, des rapports et des plans sont conservés et reliés au backlog avec niveaux de confiance explicites. Ces artefacts n’autorisent pas à annoncer une story achevée ou acceptée sans une vérification et une décision d’acceptation propres à son périmètre.

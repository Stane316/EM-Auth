# Phase 5 — Fiches des sprints proposés R01–R14

Statut de planification : proposition documentaire; aucun sprint n'est lancé. Les identifiants R01–R14 conservent la roadmap et ne réutilisent pas les IDs d'archives S01–S12. Dépendances = ordre logique partiel, sans calendrier ni capacité d'équipe inventés.

## R01 — Qualification de la cible, des chemins et des données

- **Implémentation de rattachement :** IMP-01
- **Objectif :** Établir une cible explicitement bornée, ses propriétaires et ses flux/finalités avant toute affirmation de couverture ou traitement réel.
- **Capacités :** CF-01, CF-18
- **User stories :** US-001, US-023
- **AC :** AC-US001-01, AC-US001-02, AC-US023-01, AC-US023-02
- **Prérequis :** Mandat d'étude documentaire; candidat réel désigné ou scénario synthétique explicitement nommé. Si aucun candidat/owner n'est disponible, conserver les inconnues et ne pas substituer une cible implicite.
- **Dépendances :** Aucun; peut avancer en parallèle de R02 sur les seules sources disponibles.
- **Phases/sous-phases :** R01-A Désigner la cible, son propriétaire et les frontières de mandat; R01-B Recenser les entrées, routes, API et chemins directs; R01-C Qualifier flux, finalités et décisions sur les données
- **Résultats attendus :** Inventaire versionné des entrées/API/chemins, owners et exclusions; registre des flux, finalités et décisions ouvertes; aucune donnée réelle requise pour produire le cadrage.
- **Tests/vérifications :** Contrôle de complétude et échantillonnage de routes/configuration; vérifier le refus d'un claim de couverture sur chemin non maîtrisé. Pas de test produit si seule la documentation est disponible.
- **Conditions de clôture :** Les deux US-001 et US-023 ont des résultats traçables pour chaque AC; owners/approbateurs, exclusions et inconnues sont visibles; toute décision hors autorité reste ouverte et aucune cible réelle n'est testée.
- **Transition :** R03/R04/R07 consomment l'inventaire et les décisions de rôles/flux. Une readiness partielle permet uniquement la partie synthétique/documentaire; elle ne vaut pas accès réel.
- **État :** proposition, non lancée.

## R02 — Baseline de la chaîne logicielle et contrôles de livraison

- **Implémentation de rattachement :** IMP-02
- **Objectif :** Qualifier la chaîne réellement présente et établir des contrôles reproductibles de build/dépendances sans reconstruire les artefacts déjà existants.
- **Capacités :** CF-24
- **User stories :** US-029
- **AC :** AC-US029-01, AC-US029-02
- **Prérequis :** Accès local au dépôt et versions d'outils identifiées; disponibilité de forge/CI non présumée.
- **Dépendances :** Aucun; activités locales peuvent avancer en parallèle de R01. Les exigences découvertes deviennent garde de fini transversal.
- **Phases/sous-phases :** R02-A Établir la baseline reproductible du dépôt; R02-B Qualifier les dépendances et les règles de mise à jour; R02-C Exercer un cycle de mise à jour et de non-régression
- **Résultats attendus :** Baseline reproductible, inventaire de lockfiles/workflows et écarts, stratégie de mise à jour testée sur environnement sûr, état CI observé ou BLOCKED.
- **Tests/vérifications :** Replay du banc/tests existants, audit lockfiles et exécution contrôlée des workflows accessibles; toute indisponibilité externe rapportée comme BLOCKED.
- **Conditions de clôture :** US-029-01/02 ont références de build/version/commande/résultat; les contrôles couvrent au moins la baseline et le cycle de mise à jour; aucun scan non exécuté n'est revendiqué.
- **Transition :** Ajouter les gates pertinentes à chaque Rxx; une chaîne de livraison insuffisante n'autorise ni service réel ni déploiement.
- **État :** proposition, non lancée.

## R03 — Ordres d'accès, identité et liaison de compte

- **Implémentation de rattachement :** IMP-03
- **Objectif :** Gouverner la demande/approbation d'accès et lier une personne au bon sujet sans collision, rejeu ni privilège implicite.
- **Capacités :** CF-02, CF-03
- **User stories :** US-002, US-003
- **AC :** AC-US002-01, AC-US002-02, AC-US003-01, AC-US003-02
- **Prérequis :** R01 fournit cible/owner si disponible; source de vérité, rôles d'approbation et identifiants doivent être qualifiés. Sinon, rester sur données synthétiques.
- **Dépendances :** R01 (périmètre/owners); R02 en garde de livraison. Événement minimal R03 ne dépend pas de l'audit complet R12.
- **Phases/sous-phases :** R03-A Définir source d'identité, rôle et contrat d'ordre; R03-B Lier identité et invitation sans collision ni rejeu; R03-C Attribuer des rôles limités et tracer l'opération minimale
- **Résultats attendus :** Ordre valide accepté/refusé avec id/horodatage; liaison au sujet contrôlée; invitation expirée/rejouée/étrangère refusée; trace minimale des opérations.
- **Tests/vérifications :** Tests positifs/négatifs de rôle, collision, invitation expirée/rejeu, non-mutation sur refus; acteur humain réel seulement si explicitement mandaté.
- **Conditions de clôture :** Les quatre AC de R03 ont tests/preuves distincts et aucun effet de droits n'est induit par l'authentification seule; audit minimal reste séparé de US-017.
- **Transition :** R04/R05 s'appuient sur le sujet et l'ordre; R12 peut augmenter la trace vers audit complet.
- **État :** proposition, non lancée.

## R04 — Profil d'authentification et fédération OIDC

- **Implémentation de rattachement :** IMP-04
- **Objectif :** Qualifier le contrat de profil, puis démontrer la fédération et le refus d'accès suivant les AC sans assimiler login et autorisation métier.
- **Capacités :** CF-05
- **User stories :** US-004, US-006
- **AC :** AC-US004-01, AC-US004-02, AC-US006-01, AC-US006-02, AC-US006-03
- **Prérequis :** R01 profil/target décision disponible; R03 sujet/order; IdP/RP de test et redirect allowlist décidés pour toute intégration réelle, sinon doubles/synthétique.
- **Dépendances :** R03; décision de profil R01; sous-phases strictement contrat → OIDC → comportement profil/refus.
- **Phases/sous-phases :** R04-A Décider le contrat de profil et les claims requis; R04-B Exécuter la transaction fédérée avec validation stricte; R04-C Vérifier la connexion par profil et le refus sûr
- **Résultats attendus :** Contrat de claims/profil explicite; transaction OIDC validée et erreurs traitées; sessions seulement pour authentification conforme et refus non-éloquent.
- **Tests/vérifications :** Suites OIDC transaction/token, redirect/state/nonce/issuer/audience; intégration réelle isolée des tests à doubles; refus et non-énumération.
- **Conditions de clôture :** US-006 et US-004 tracées individuellement; aucun droit métier implicite; tout test nécessitant IdP cible absent reste BLOCKED.
- **Transition :** R05 peut qualifier routes/session; R06 utilise le niveau de session identifié. Profil inconnu bloque le cas réel sans bloquer l'analyse locale.
- **État :** proposition, non lancée.

## R05 — Autorisation des ressources et cycle de session locale

- **Implémentation de rattachement :** IMP-04
- **Objectif :** Relier chaque route/API qualifiée à des droits explicites et sécuriser session BFF, CSRF et fermeture locale.
- **Capacités :** CF-06, CF-07
- **User stories :** US-007, US-008
- **AC :** AC-US007-01, AC-US007-02, AC-US007-03, AC-US008-01, AC-US008-02, AC-US008-03
- **Prérequis :** R01 inventaire route, R03 identité/rôles, R04 profil/session; cible réelle ou labo explicitement borné.
- **Dépendances :** R04 et route list R01. Session/logout local n'attestent pas la fermeture des sessions IdP ou autres RP.
- **Phases/sous-phases :** R05-A Mapper les droits à chaque ressource et accès direct; R05-B Protéger session locale, cookie et requêtes mutantes; R05-C Fermer la session locale et qualifier les frontières de logout
- **Résultats attendus :** Matrice route→rôle vérifiable, accès direct refusé pour route non autorisée, cookie/session protégé et logout local confirmé.
- **Tests/vérifications :** Tests authz API/direct, rôles et ressource, CSRF, rotation cookie, expiration/logout local et non-regression.
- **Conditions de clôture :** Toutes routes du périmètre sont classées; AC-US007/008 prouvés par scénario, états externes distincts et limites communiquées.
- **Transition :** R06/R10/R11/R09 consomment les modèles de session et frontières de ressources; intégration supplémentaire doit être autorisée.
- **État :** proposition, non lancée.

## R06 — Facteur fort et fraîcheur des actions sensibles

- **Implémentation de rattachement :** IMP-05
- **Objectif :** Protéger une action classée sensible par preuve conforme, liée à l'action/session et suffisamment fraîche selon une décision approuvée.
- **Capacités :** CF-08
- **User stories :** US-005, US-009
- **AC :** AC-US005-01, AC-US005-02, AC-US005-03, AC-US009-01, AC-US009-02
- **Prérequis :** R03-05; classe d'action, force facteur, UV/fraîcheur et niveau décidés; navigateur/authenticator de test si cérémonie demandée.
- **Dépendances :** R03, R04 et R05. Les politiques/acteurs manquants sont blockers, pas des defaults agents.
- **Phases/sous-phases :** R06-A Classer l'action sensible et fixer la politique de preuve; R06-B Lier la cérémonie WebAuthn au sujet, à l'action et à la session; R06-C Appliquer la fraîcheur et fermer les échecs sans contournement
- **Résultats attendus :** Action sensible refusée si preuve absente/faible/ancienne; cérémonie valide liée au bon challenge et à la bonne action; audit des refus.
- **Tests/vérifications :** Réutiliser tests S05; unitaires liaison/replay/fraîcheur; cérémonie WebAuthn réelle uniquement sur RP/appareil qualifié; vérification UX d'alternative sûre.
- **Conditions de clôture :** US-005/009 prouvées séparément, niveaux assurance distingués; aucun facteur weak/old/replay permet mutation.
- **Transition :** R08 reprend la récupération sous les mêmes critères; R09 évalue l'utilisabilité et accessibilité du parcours.
- **État :** proposition, non lancée.

## R07 — Demande de données et minimisation

- **Implémentation de rattachement :** IMP-01
- **Objectif :** Permettre une demande de données bornée, identifiée et acheminée au rôle autorisé sans divulguer les données au mauvais acteur.
- **Capacités :** CF-19
- **User stories :** US-024
- **AC :** AC-US024-01, AC-US024-02
- **Prérequis :** R01 flux/finalités et champs; R03 identifiant/roles; responsables et canal connus. Utiliser cas synthétiques si canal réel absent.
- **Dépendances :** R01, R03; R07 peut être planifié tôt mais exécution d'une demande réelle exige identité/owner/canal.
- **Phases/sous-phases :** R07-A Définir le catalogue minimal de données demandables; R07-B Autoriser le demandeur et acheminer vers le bon responsable; R07-C Vérifier la réponse minimale et tracer la décision
- **Résultats attendus :** Demande minimisée traçable; contrôle d'identité/autorisation; refus ou transfert contrôlé si rôle/canal inconnu.
- **Tests/vérifications :** Tests de champ allowlist/minimisation, identité/role, demande partielle, refus mauvais rôle et tabletop du canal.
- **Conditions de clôture :** Les AC-US024-01/02 possèdent preuve séparée; aucun export réel ou divulgation n'a lieu sans mandat.
- **Transition :** R09 réutilise le parcours accessible; R14 consomme classification/format de données. Toute action d'effacement/export réel requiert une décision distincte.
- **État :** proposition, non lancée.

## R08 — Récupération et facteur perdu sans contournement MFA

- **Implémentation de rattachement :** IMP-05
- **Objectif :** Restaurer l'accès après perte selon une preuve indépendante et un processus autorisé, retirer l'ancien facteur et notifier via un canal vérifié.
- **Capacités :** CF-09
- **User stories :** US-010, US-011
- **AC :** AC-US010-01, AC-US010-02, AC-US010-03, AC-US011-01, AC-US011-02
- **Prérequis :** R03 identité/rôles; R04-05 parcours/session; R06 politique force/fraîcheur; deux rôles ou exception décidés, canal de test autorisé.
- **Dépendances :** R03-R06; R07 request scope only if support/request channel applies. Recovery cannot bypass action policy.
- **Phases/sous-phases :** R08-A Définir les preuves et rôles indépendants de récupération; R08-B Exécuter une récupération et retirer l'ancien facteur; R08-C Vérifier la notification, la livraison et les scénarios de panne
- **Résultats attendus :** Cas valide récupère le sujet attendu; preuves insuffisantes, acteurs non distincts, replay et channel absent bloqués; ancien facteur invalidé.
- **Tests/vérifications :** Rejouer tests recovery S05; négatifs preuve, approbateur, replay; test notification mock vs réelle distinct; vérification facteur précédent ne s'authentifie plus.
- **Conditions de clôture :** US-010/011 chacune prouvée par niveau; aucune story acceptée en l'absence de preuve humaine/canal quand les AC l'exigent.
- **Transition :** R09 vérifie l'accessibilité du recours; IMP-06 vérifie répercussions sur session/retrait si scope.
- **État :** proposition, non lancée.

## R09 — Parcours en français, accessibilité et poste partagé

- **Implémentation de rattachement :** IMP-07
- **Objectif :** Vérifier l'utilisabilité et la confidentialité contextuelle des parcours critiques sur interfaces et appareils effectivement identifiés.
- **Capacités :** CF-20, CF-21
- **User stories :** US-025, US-026
- **AC :** AC-US025-01, AC-US025-02, AC-US026-01, AC-US026-02
- **Prérequis :** UI/parcours client et versions de navigateur/AT réels identifiés; R04/R05 et R06/R08 parcours disponibles; participants réels soumis au consentement/mandat applicable.
- **Dépendances :** Conception commence avec R04/R06/R08; preuve finale dépend d'une interface, appareils et support disponibles. R07 fournit le canal éventuel.
- **Phases/sous-phases :** R09-A Vérifier la langue française et la navigation clavier; R09-B Exercer les technologies d'assistance et le responsive pertinent; R09-C Vérifier l'isolation d'un poste partagé entre deux sujets
- **Résultats attendus :** Constats français/accessibilité bornés aux parcours/appareils testés; second utilisateur ne voit pas l'état précédent; défauts actionnables.
- **Tests/vérifications :** Tests automatiques si disponibles plus clavier, zoom, lecteur d'écran/AT, focus, messages d'erreur et isolation poste partagé; ne pas inférer conformité globale.
- **Conditions de clôture :** Les quatre AC US-025/026 sont couverts par parcours et appareils; toute couverture manquante explicitement reportée, sans claim WCAG généralisé.
- **Transition :** Porte de qualité transversale UI pour IMP-04/05; anomalies fonctionnelles retournent à l'IMP propriétaire, pas de sous-phase de rework indéfinie.
- **État :** proposition, non lancée.

## R10 — Suspension du compte et des nouvelles connexions

- **Implémentation de rattachement :** IMP-06
- **Objectif :** Démontrer la suspension autorisée et distinguer son effet sur nouvelles connexions, sessions existantes et restauration.
- **Capacités :** CF-11
- **User stories :** US-013
- **AC :** AC-US013-01, AC-US013-02, AC-US013-03
- **Prérequis :** R03 identité/role, R04/R05 login/session, cible/IdP de test, compte fictif, autorisation et rollback; protocole de mesure préparé depuis R01.
- **Dépendances :** R03-R05 et R01. Ne pas substituer une révocation multi-cible (R11) à la suspension.
- **Phases/sous-phases :** R10-A Contrôler l'autorité et l'effet sur les nouvelles connexions; R10-B Séparer sessions en cours, fenêtre d'effet et rétablissement
- **Résultats attendus :** Nouvelles connexions bloquées selon le contrat; sessions déjà actives évaluées séparément; restauration testée après état initial.
- **Tests/vérifications :** Rejouer tests S06 model; exercer sur simulateur puis IdP de test autorisé; comparer avant/après/new/existing session.
- **Conditions de clôture :** US-013-01/02/03 séparés et preuves par surface; rollback/restore état initial attesté; cibles absentes restent inconnues.
- **Transition :** R11 prend protocole et constat des sessions existantes pour mesures de retrait par cible.
- **État :** proposition, non lancée.

## R11 — Retrait par cible, mesure et décision fail-closed

- **Implémentation de rattachement :** IMP-06
- **Objectif :** Définir un protocole acyclique, observer chaque cible puis agréger les délais et refuser l'action lorsque l'état requis est inconnu.
- **Capacités :** CF-12, CF-13
- **User stories :** US-014, US-015, US-019
- **AC :** AC-US014-01, AC-US014-02, AC-US014-03, AC-US015-01, AC-US015-02, AC-US015-03, AC-US019-01, AC-US019-02
- **Prérequis :** R10 distinction suspension/session; liste cibles/API/RP autorisées; clock, test accounts, threshold owner, probes and rollback.
- **Dépendances :** R10 plus R05 routes/sessions and R01 scope. Ordre interne: protocole → probes US-015 → agrégation US-014 → fail-closed US-019.
- **Phases/sous-phases :** R11-A Fixer un protocole de retrait et d'observation acyclique; R11-B Exercer les sondes de retrait US-015 par cible; R11-C Agrégation et mesure temporelle US-014; R11-D Appliquer fail-closed US-019 sur état invérifiable
- **Résultats attendus :** Observations timestampées par target/session; délai calculé de façon transparente; cible non observée demeure INCONNU; action dépendante échoue en sécurité.
- **Tests/vérifications :** Tests pure models, fault injection isolated, HTTP/API/IdP/RP each separate; verify negative evidence and no mutation on unknown.
- **Conditions de clôture :** 8 AC par cible et niveau de preuve; test state restored; no threshold or target coverage extrapolated; US-019 verdict distinct from functional failure.
- **Transition :** R12/R13 consume source of truth, audit and measures; any unknown target blocks only claims/actions dependent on it.
- **État :** proposition, non lancée.

## R12 — Administration, audit protégé et décision d'accès d'urgence

- **Implémentation de rattachement :** IMP-03 / IMP-05
- **Objectif :** Définir l'applicabilité de l'accès d'urgence, verrouiller les rôles administratifs et protéger l'audit complet sans confondre la trace minimale R03.
- **Capacités :** CF-02, CF-04, CF-10
- **User stories :** US-012, US-016, US-017
- **AC :** AC-US012-01, AC-US012-02, AC-US016-01, AC-US016-02, AC-US017-01, AC-US017-02
- **Prérequis :** R03 roles/orders; R01 authority/data scope; owner risk/retention; US-012 applicability adjudicator; R10/R11 context for any emergency operational effect.
- **Dépendances :** R03 first. R12-01 decision is a gate; R12 admin and audit can proceed with synthetic test data. Emergency implementation only if authorized decision says applicable.
- **Phases/sous-phases :** R12-A Décider l'applicabilité et l'autorité de l'accès d'urgence; R12-B Autoriser les opérations d'administration et borner les rôles; R12-C Protéger l'audit complet, l'accès et la rétention
- **Résultats attendus :** Décision US-012 motivée; rôles admin/revocation of admin rights; audit events minimal, access controlled, secret-free, integrity/retention decided.
- **Tests/vérifications :** Role boundary, audit filter, access, tamper, retention, event completeness; emergency scenario only if scope/authority approved.
- **Conditions de clôture :** US-012 accepted only after human decision and proof or motivated non-applicability; US016/017 tested separately; audit minimal R03 not overclaimed.
- **Transition :** R13 consumes incident/audit responsibilities and independent source; any emergency path remains separate gate with explicit approval.
- **État :** proposition, non lancée.

## R13 — Incident, support, continuité et objectifs de service

- **Implémentation de rattachement :** IMP-08 / IMP-09
- **Objectif :** Séparer la réponse humaine au support/incident des mécanismes de restauration/mesure, en qualifiant owners, source d'état et limites.
- **Capacités :** CF-14, CF-15, CF-16, CF-17
- **User stories :** US-018, US-020, US-021, US-022
- **AC :** AC-US018-01, AC-US018-02, AC-US020-01, AC-US020-02, AC-US021-01, AC-US021-02, AC-US022-01, AC-US022-02
- **Prérequis :** R01 owners/flows, R03/R12 roles/audit, R10/R11 lifecycle/measure; persistence and independent revocation source for restore; BIA decision-maker and support actors.
- **Dépendances :** IMP-08 and IMP-09 share the R13 planning increment but have separate owners, evidence and closure. R11 state source precedes restore exercise.
- **Phases/sous-phases :** R13-A Qualifier les scénarios d'incident et les limites de preuve; R13-B Exercer support, relais et absence de canal habilité; R13-C Restaurer isolément sans réactiver un retrait post-snapshot; R13-D Définir mesures de service, objectifs et portée de conclusion
- **Résultats attendus :** Tabletop incident/escalade sans promesse de canal; support availability/absence explicitly represented; isolated restore reconciles post-snapshot revoke; service objectives based on approved method or unknown.
- **Tests/vérifications :** Tabletop with named roles; restore isolated synthetic only under mandate; checksum, access denied after restore; metric calculations/threshold review.
- **Conditions de clôture :** 8 AC independently covered; named operators/channel/backup/thresholds or INCONNU; never claim 24/7, SLA, G4 or production readiness from plan.
- **Transition :** R14 can consume support/service scope; deployment or G4 remains a distinct human gate.
- **État :** proposition, non lancée.

## R14 — Réversibilité, export sous mandat et comparaison économique

- **Implémentation de rattachement :** IMP-10
- **Objectif :** Préparer une sortie contrôlée et une comparaison TCO de périmètres équivalents avant tout engagement fournisseur.
- **Capacités :** CF-22, CF-23
- **User stories :** US-027, US-028
- **AC :** AC-US027-01, AC-US027-02, AC-US028-01, AC-US028-02
- **Prérequis :** R01 inventory, R03 identity/roles, R07 data, R13 support/capability; export scope/formats/mandate and dated comparable offers/cost sources.
- **Dépendances :** Pré-screen may start earlier; full exit/export and comparative decision depend on R01/R03/R07/R13 evidence.
- **Phases/sous-phases :** R14-A Fixer mandat de sortie, périmètre et formats cibles; R14-B Tester intégrité d'export et écarts de portabilité d'identité; R14-C Comparer le TCO sur des offres et hypothèses équivalentes
- **Résultats attendus :** Export fictif allowlisted and reconciled, non-portable factors flagged/re-enrollment steps, TCO comparison with equivalent scope/horizon and explicit unknowns.
- **Tests/vérifications :** Allowlist, checksum, mapping, import/reconciliation fixture; formula/source and sensitivity review; no real export or purchase.
- **Conditions de clôture :** US027 and US028 separately evidenced; export only under mandate; missing cost not zero; no vendor, budget or G5 decision implied.
- **Transition :** Pack supports human decision G5/contract; agent stops before purchasing, migration of real users or production cutover.
- **État :** proposition, non lancée.

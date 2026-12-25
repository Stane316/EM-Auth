# Fiches des implémentations proposées

> Proposition Phase 3. Les IDs `IMP-xx` sont une nouvelle couche de regroupement; les E00/Ixx et Rxx sont préservés comme correspondances du plan existant. Aucun AC ne change et aucune implémentation/sprint n’est lancé.

## IMP-01 — Qualifie le périmètre et gouverne les données

- **Domaine :** Périmètre produit, gouvernance et protection des données
- **Objectif global :** Décider quelles applications, routes et données peuvent entrer dans le périmètre et à quelles conditions, puis acheminer/minimiser les demandes de façon compétente.
- **Problème résolu :** Sans surface et flux qualifiés, l’organisation risque de protéger une route inconnue ou de traiter des données réelles sans finalité/destination validée.
- **Capacités :** CF-01; CF-18; CF-19
- **Epics :** EPIC-01; EPIC-07
- **User stories exactes :** US-001 — Qualifier une application et son périmètre; US-023 — Qualifier les finalités et transferts avant les données réelles; US-024 — Traiter les demandes et minimiser les données
- **AC exacts (6) :** AC-US001-01; AC-US001-02; AC-US023-01; AC-US023-02; AC-US024-01; AC-US024-02
- **Historique récupérable (non acceptation) :** S01–S02: cadrage documentaire de périmètre; S02/recherche et registre de traitement; aucun workflow de demande produit constaté. Réutiliser registres et décisions, jamais comme qualification cible actuelle.
  - Références historiques croisées : Blueprint/Sprints/Sprint-01/Livrables-SS-01/; Blueprint/Sprints/Sprint-02/Livrables-SS-02/; Blueprint/Documentation/01-DISCOVERY/PROCESSING_REGISTER.md; PRODUCT_BACKLOG.md
- **Dépendances et préconditions :** Décision de cible/owner; autorité traitement/conformité; inventaire de flux, champs, destinataires et routes; pour parcours US-024, responsable et canal; UI seulement si elle existe.
- **Risques :** Risque de confondre documentation et protection effective; chemins inconnus; avis conformité implicite; données d’une demande divulguées; surface publique inventée.
- **Sprints / incréments proposés :** R01 (qualification); R07 (demande/minimisation). R01 avant toute cible/donnée réelle; R07 après décisions de rôles/canaux.
- **Démonstration :** Dossier de périmètre avec chemin couvert/exclu; flux/champs finalité, destination/rétention documentés; scénario fictif de demande minimisée dirigée au bon responsable et refus si inconnue.
- **Conditions de clôture :** Chaque route/owner et flux a source/date/revue; tout inconnu explicitement exclu ou BLOCKED; champs inutiles exclus après revue compétente; demande hors rôle/identité non vérifiée acheminée sans exposition; les deux AC de chaque US ont preuve distincte et acceptation autorisée.
- **Architecture existante / réemploi :** Pas d’interface produit cible identifiée; documents `PROCESSING_REGISTER.md` et backlog peuvent être réutilisés comme base à revalider. Aucune conformité juridique ne se déduit du code.
- **Justification de l’ordre et de la valeur :** Porte prioritaire : réduit risque de mauvais périmètre et conditionne identités, autorisations, données et démonstration réelle. Ne dépend pas d’une UI pour la partie documentaire; les essais produit restent dépendants.
- **Correspondance avec le plan antérieur :** E00 + partie I05

## IMP-02 — Établit la chaîne de livraison et le cycle de vie des dépendances

- **Domaine :** Ingénierie de livraison / sécurité de la chaîne logicielle
- **Objectif global :** Rendre chaque candidat identifiable par build et fournir le contrôle/rejeu/versionnement des versions, licences, avis et corrections, avec arbitrage explicite des exceptions.
- **Problème résolu :** Un scan ponctuel ou un lockfile isolé ne permet pas de savoir si le build livré est supporté, licencé et revérifié après mise à jour.
- **Capacités :** CF-24
- **Epics :** EPIC-06
- **User stories exactes :** US-029 — Maintenir les dépendances et la chaîne logicielle
- **AC exacts (2) :** AC-US029-01; AC-US029-02
- **Historique récupérable (non acceptation) :** S03 a produit banc/configurations/lockfiles et une contribution partielle; les manifestes/workflow actuels sont réutilisables après baseline, mais pas preuve de veille continue ou de CI active.
  - Références historiques croisées : bench/; .github/workflows/ci.yml; Blueprint/Sprints/Sprint-03/Livrables/
- **Dépendances et préconditions :** Dépôt/build/lockfiles; source d’advisories et licences; triggers CI; owner patch; définition/approbateur de blocage/exceptions; politique de fraîcheur.
- **Risques :** Faux sentiment de sécurité par scan isolé; avis stale/non-transitif; politiques de blocage inventées; dépendances ou rapport non rattachés au build; scope CI/facturation.
- **Sprints / incréments proposés :** R02 pour baseline puis contrôle transversal fini pour tous les IMP; pas un contrôle qui se termine une fois pour toutes.
- **Démonstration :** Pipeline ou procédure attachant inventaire, licences/advisories et tests à un build; démonstration d’une mise à jour avec re-scan/re-tests, plus état bloquant/exception autorisée.
- **Conditions de clôture :** Build/commit traçable; baseline et update rejouent tests/inventaire; avis bloquant corrigé ou exception explicite par autorité; rapports versionnés; cadence/owner définis. Sans politique approuvée, rendre inconnue visible, ne pas inventer un gate.
- **Architecture existante / réemploi :** Réutiliser `.github/workflows/ci.yml`, `package-lock.json`, `bench/compose.yaml`, tests et document secure engineering après inspection/rejeu; aucun scan/test n’est exécuté dans cette phase.
- **Justification de l’ordre et de la valeur :** À démarrer tôt en parallèle : les contrôles améliorent la sûreté de chaque incrément futur. L’ordre n’est pas fondé sur la seule facilité; c’est une capacité transversale de mainteneur et condition de confiance de release.
- **Correspondance avec le plan antérieur :** E00 transversal

## IMP-03 — Gouverne le cycle de vie des identités, opérations et traces

- **Domaine :** Administration des identités et gouvernance des accès
- **Objectif global :** Faire approuver une opération d’accès, lier/enrôler le seul sujet prévu, appliquer des rôles individuels limités et conserver une trace minimale protégée.
- **Problème résolu :** Les actions d’accès sont risquées si l’identité, l’approbateur, le rôle ou le résultat ne sont pas attribuables et vérifiables.
- **Capacités :** CF-02; CF-03; CF-04
- **Epics :** EPIC-01; EPIC-05; EPIC-06
- **User stories exactes :** US-002 — Faire approuver une opération de gestion d'accès; US-003 — Lier une identité individuelle et enrôler un compte; US-016 — Administrer des comptes individuels et des rôles limités; US-017 — Consulter une trace d'audit minimale et protégée
- **AC exacts (8) :** AC-US002-01; AC-US002-02; AC-US003-01; AC-US003-02; AC-US016-01; AC-US016-02; AC-US017-01; AC-US017-02
- **Historique récupérable (non acceptation) :** S05 présente de l’enrôlement MFA de laboratoire, pas une source d’identité ou provisioning complet; S06 donne modèles d’ordres synthétiques; pas d’admin produit ni audit protégé établi.
  - Références historiques croisées : app/lib/lifecycle/; app/tests-s06/; Blueprint/Sprints/Sprint-06/Livrables/; app/lib/mfa/; app/lab/; Blueprint/Sprints/Sprint-05/Livrables/; Docs/Product-Management/PRODUCT_BACKLOG.md; Blueprint/Documentation/06-ARCHITECTURE/; Blueprint/Documentation/07-ENGINEERING/
- **Dépendances et préconditions :** IMP-01 périmètre/owner; source d’identité et règle de subject; matrice rôles; approbateur/opérateur et séparation humaine; service IdP; événements et stockage audit/rétention; IMP-02 comme règle de release.
- **Risques :** Doubles/comptes distincts confondus avec séparation humaine; collision invitation; console IdP assimilée à produit; événement minimal de R03 confondu avec audit complet R12; gestion de secrets/PII.
- **Sprints / incréments proposés :** R03 d’abord pour ordre/identité; R12 ensuite pour rôles admin, audit complet et décision US-012 qui est hors de ce périmètre (US-012 dans IMP-05).
- **Démonstration :** Créer/activer un sujet fictif par ordre approuvé, refuser rôle/ordre interdit, traiter collision/rejeu, opérer un rôle limité et consulter/refuser l’accès au journal selon permissions.
- **Conditions de clôture :** AC-US002/003/016/017 prouvés chacun selon cible et rôle; pas de transition non autorisée; état final/restauration contrôlés; trace expurgée, lecture/intégrité/rétention vérifiées; approbation et acceptation formelles distinctes.
- **Architecture existante / réemploi :** Réutiliser contrats/modèles/tests `app/lib/lifecycle`, `app/lib/mfa`, S05/S06. Ce sont doubles/labo; aucun call admin Keycloak réel ou audit store n’est supposé.
- **Justification de l’ordre et de la valeur :** Fondation du contrôle opérationnel et identité : sans elle, login et reprise n’ont pas de sujet/autorité fiable. Groupé car l’acte, identité, rôle et audit font partie du même domaine d’administration, avec gates/testcases par story séparés.
- **Correspondance avec le plan antérieur :** I01; partie R12

## IMP-04 — Livre la connexion fédérée, l’autorisation métier et la session locale

- **Domaine :** Accès utilisateur / RP et ressources
- **Objectif global :** Permettre à un utilisateur de se connecter selon le profil choisi, d’accéder uniquement aux opérations autorisées par la ressource et de terminer sa session locale sans claim excessif.
- **Problème résolu :** Connexion valide sans contrôle ressource peut devenir privilège; session/jetons/cookies/CSRF mal gérés laissent accès ou font croire à une déconnexion globale.
- **Capacités :** CF-05; CF-06; CF-07
- **Epics :** EPIC-02; EPIC-03
- **User stories exactes :** US-004 — Authentifier un utilisateur ordinaire selon le risque; US-006 — Se connecter à un IdP par un flux OIDC lié à la transaction; US-007 — Autoriser chaque requête côté ressource et bloquer les contournements; US-008 — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions
- **AC exacts (11) :** AC-US004-01; AC-US004-02; AC-US006-01; AC-US006-02; AC-US006-03; AC-US007-01; AC-US007-02; AC-US007-03; AC-US008-01; AC-US008-02; AC-US008-03
- **Historique récupérable (non acceptation) :** S04 a BFF OIDC et API `/api/notes` de démo, session/CSRF/authz locale; c’est la principale base de réutilisation, mais pas RP métier, routes cliente exhaustives, persistance partagée ou acceptation IdP réelle.
  - Références historiques croisées : app/server.mjs; app/lib/oidc.mjs; app/tests/; Blueprint/Sprints/Sprint-04/Livrables/; PRODUCT_BACKLOG.md; PHASE_4_SPRINT_STORY_MAP.md; app/lib/authz.mjs; app/lib/session.mjs; app/lib/csrf.mjs
- **Dépendances et préconditions :** IMP-01 routes/owners; IMP-03 identité/role; profil d’authentification, issuer/client/redirect autorisés; ressource/API et matrice d’accès; architecture BFF/session; interface/navigateurs réels.
- **Risques :** Cycle de dépendance profil↔OIDC; cible API inconnue; accès direct non inventorié; JWT supposé si BFF; stockage mémoire/HA; logout local annoncé comme global; e2e avec doubles surinterprété.
- **Sprints / incréments proposés :** R04 fédération/profil puis R05 ressource/session. Tests de parcours navigateur doivent tenir compte de l’intégration choisie; design d’accessibilité démarre en parallèle avec IMP-07.
- **Démonstration :** Parcours navigateur de login/callback, ressource fictive autorisée/refusée, accès direct et mutation CSRF refusés, logout local et rejeu cookie refusé; montrer ce qui reste connecté côté IdP hors portée.
- **Conditions de clôture :** Tous AC des 4 US passent au niveau prévu sur les routes qualifiées; OIDC réel si l’AC/gate l’exige; aucune route inconnue déclarée couverte; rotation, cookies, CSRF et portée logout vérifiés séparément; messages visibles testés.
- **Architecture existante / réemploi :** Réutiliser `openid-client`, `app/lib/oidc.mjs`, `session.mjs`, `csrf.mjs`, `authz.mjs`, `server.mjs`, suites S04; isoler `notes` de la cible réelle. Stockage actuel en mémoire, BFF minimal.
- **Justification de l’ordre et de la valeur :** Valeur utilisateur primaire et déblocage de MFA/récupération, retrait et poste partagé; placé après identité et avant scénarios de sécurité plus élevés. Fort levier architectural, non un simple assemblage technique.
- **Correspondance avec le plan antérieur :** I02

## IMP-05 — Protège les actions privilégiées et les parcours de récupération

- **Domaine :** Authentification renforcée / reprise d’accès
- **Objectif global :** Exiger facteur fort et preuve fraîche pour actions sensibles, récupérer un compte sans contourner les contrôles, retirer un facteur perdu et décider explicitement du besoin d’urgence.
- **Problème résolu :** Les actions à risque et chemins de secours deviennent l’attaque la plus faible s’ils reposent sur preuve ancienne, auto-approbation ou fallback moins fort.
- **Capacités :** CF-08; CF-09; CF-10
- **Epics :** EPIC-02; EPIC-04
- **User stories exactes :** US-005 — Protéger privilèges et actions sensibles par MFA résistante au phishing; US-009 — Exiger une preuve fraîche pour une action sensible; US-010 — Récupérer un compte avec preuve indépendante et double contrôle; US-011 — Retirer un facteur perdu et notifier l'utilisateur; US-012 — Utiliser un accès d'urgence séparé et contrôlé
- **AC exacts (12) :** AC-US005-01; AC-US005-02; AC-US005-03; AC-US009-01; AC-US009-02; AC-US010-01; AC-US010-02; AC-US010-03; AC-US011-01; AC-US011-02; AC-US012-01; AC-US012-02
- **Historique récupérable (non acceptation) :** S05 contient logique MFA/WebAuthn et tests/démo partiels; récupération/double contrôle/notification à rôles simulés; facteur/support matériel et indépendance humaine non établis. Aucun mécanisme US-012 opérationnel.
  - Références historiques croisées : app/lib/mfa/; app/tests-s05/; Blueprint/Sprints/Sprint-05/Livrables/; Docs/Product-Management/PRODUCT_BACKLOG.md; Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md
- **Dépendances et préconditions :** IMP-03 et IMP-04; profils, actions, niveaux UV/facteur/fraîcheur; appareils et RP ID/origin; preuve indépendante, personnes/roles distincts; IdP, canal notification; analyse de risque et décision d’applicabilité US-012.
- **Risques :** Baisse silencieuse MFA; confusion modèles/acteurs distincts; notification simulée déclarée reçue; facteur retiré mais sessions non révoquées; accès urgence devient backdoor; seuil inventé.
- **Sprints / incréments proposés :** R06 (facteur/fraîcheur), R08 (récupération/perte); décision US-012 et deux AC associés dans R12 si applicable.
- **Démonstration :** Démontrer action sensible permise avec preuve décidée et refusée sans/avec preuve faible/ancienne; récupération avec approbateur distinct; facteur perdu retiré et résultat canal; rendre US-012 actif ou N/A motivé.
- **Conditions de clôture :** Profils et seuils approuvés; AC positifs/négatifs liés à action/session; cérémonie navigateur/WebAuthn au niveau requis; récupération testée avec acteurs réellement distincts là où demandé; facteur invalidé; notification vérifiée selon AC; décision d’urgence explicite.
- **Architecture existante / réemploi :** Réutiliser modules `app/lib/mfa` et tests/lab S05 comme logique seulement; séparer sélection de rôle simulée et véritable auth humaine; pas fallback ni canal réel implicites.
- **Justification de l’ordre et de la valeur :** Couvre menaces sur privilège et récupération après que login/sujet existent. Valeur élevée mais dépend d’arbitrage métier/facteur/humain; plus risqué qu’une démo de connexion de base.
- **Correspondance avec le plan antérieur :** I03; R06/R08 et décision R12

## IMP-06 — Retire l’accès et rend chaque cible vérifiable

- **Domaine :** Cycle de vie des droits / révocation et échec sûr
- **Objectif global :** Suspendre un compte, observer rôle/session par cible et refuser une décision sensible lorsque les mesures nécessaires sont inconnues.
- **Problème résolu :** Une mutation IdP n’établit pas l’invalidation globale : caches, sessions BFF et APIs peuvent continuer à accepter l’accès.
- **Capacités :** CF-11; CF-12; CF-13
- **Epics :** EPIC-05; EPIC-06
- **User stories exactes :** US-013 — Suspendre un compte fictif afin de bloquer les nouvelles connexions; US-014 — Mesurer le retrait d'accès séparément par cible; US-015 — Réévaluer les droits après retrait d'un rôle; US-019 — Refuser une action sensible lorsque son état ne peut être vérifié
- **AC exacts (11) :** AC-US013-01; AC-US013-02; AC-US013-03; AC-US014-01; AC-US014-02; AC-US014-03; AC-US015-01; AC-US015-02; AC-US015-03; AC-US019-01; AC-US019-02
- **Historique récupérable (non acceptation) :** S06 fournit modèles et tests de lifecycle/mesure, sans intégrer un IdP/RP cible ni prouver une session d’application réelle; S04 a refus local; aucun seuil multi-cible accepté.
  - Références historiques croisées : app/lib/lifecycle/; app/tests-s06/; Blueprint/Sprints/Sprint-06/Livrables/; app/lib/lifecycle/measure.mjs; app/lib/lifecycle/withdrawal.mjs; app/lib/authz.mjs; app/tests/
- **Dépendances et préconditions :** IMP-03/04; comptes et cibles autorisés; protocole commun et sondes; horloges; états sessions/tokens; source de rôle; seuil/owner BIA; rollback; rapport d’inconnu.
- **Risques :** Révoqué confondu avec suspendu; C1/C3/C4 du banc généralisées; mesure de droit résiduel prise pour conformité; cible non observée omise; rollback; état inconnu compté PASS.
- **Sprints / incréments proposés :** R10 suspension; R11 sondes US-015 puis agrégation US-014 et fail-closed US-019. Définir protocole commun avant mesures; pas dépendance circulaire entre observation et agrégation.
- **Démonstration :** Compte test suspendu; comparer login neuf et sessions préexistantes; sondes par API/RP; une cible connue muette est INCONNU; action sensible qui dépend de cette donnée est refusée; présenter rapport avec seuil inconnu sans claim global.
- **Conditions de clôture :** Résultats horodatés par cible/session; restore après essai; baseline/threshold explicite; refus fail-closed et statut de preuve vérifiés séparément; ne pas déclarer opérationnel si cible inconnue.
- **Architecture existante / réemploi :** Réutiliser `app/lib/lifecycle/*`, tests S06 modèles et `app/lib/authz`; intégration admin/sondes et observabilité des cibles à construire seulement après scope/mandat.
- **Justification de l’ordre et de la valeur :** Nécessaire à retirer un accès et décider sûreté, au-delà du succès de login. Dépend architecture de session et observabilité; risque élevé et portée de cible.
- **Correspondance avec le plan antérieur :** I04

## IMP-07 — Rend les parcours critiques inclusifs et sûrs sur postes partagés

- **Domaine :** Expérience utilisateur / inclusion et confidentialité contextuelle
- **Objectif global :** Permettre l’utilisation compréhensible et accessible des parcours de sécurité en français et séparer les données/session entre utilisateurs d’un poste partagé.
- **Problème résolu :** Un contrôle difficile ou un état résiduel sur poste partagé pousse au contournement et peut divulguer l’utilisateur précédent.
- **Capacités :** CF-20; CF-21
- **Epics :** EPIC-07
- **User stories exactes :** US-025 — Utiliser des parcours en français et accessibles; US-026 — Protéger les données sur un poste partagé
- **AC exacts (4) :** AC-US025-01; AC-US025-02; AC-US026-01; AC-US026-02
- **Historique récupérable (non acceptation) :** S05 propose textes de labo et modèle poste partagé; essais navigateur/AT complets et acceptance accessibilité non établis. Pas d’interface produit finale identifiée.
  - Références historiques croisées : app/lab/; Blueprint/Sprints/Sprint-05/Livrables/; Blueprint/Documentation/05-UX-UI/; app/lib/mfa/; app/tests-s05/
- **Dépendances et préconditions :** IMP-04/05 parcours UI, spécification français, navigateurs/zoom/AT, testeurs; cookies/cache/domains et logout; deux contextes utilisateur; canaux d’aide accessibles.
- **Risques :** Conformité annoncée sur petit échantillon; interface absente; aide affaiblit un contrôle; seul cache contrôlé alors que IdP/autres RP restent actifs.
- **Sprints / incréments proposés :** R09 après mise à disposition de l’UI; critères d’accessibilité intégrés dès conception de IMP-04/05; éviter de reporter les règles visuelles à la fin.
- **Démonstration :** Faire login/récupération/action critique au clavier/AT; fermer session sur appareil partagé; deuxième utilisateur ne voit ni données ni session du premier; vérifier cookie rejoué refusé et limite des sessions externes.
- **Conditions de clôture :** Parcours/AT/appareil réels versionnés; tests automatiques complétés par clavier, lecteur d’écran, zoom et observation ergonomique; deuxième sujet réel de test; cache/back/forward et API testés; résultats limités au périmètre.
- **Architecture existante / réemploi :** Réutiliser `app/lab` seulement comme prototype, tests lifecycle existants et plan UX accessibility; l’interface courante n’est pas une UI produit, ni accessible par défaut.
- **Justification de l’ordre et de la valeur :** Qualité de service et sécurité d’usage : transversalité traitée par une implémentation dédiée avec validation par parcours, pas simple ticket de traduction. Dépend du vrai client UI et des profils utilisateurs.
- **Correspondance avec le plan antérieur :** I05

## IMP-08 — Met en place la réponse à incident et le relais support

- **Domaine :** Opérations de support / escalade
- **Objectif global :** Permettre à un utilisateur bloqué ou opérateur de faire qualifier et acheminer un incident vers un responsable/relais habilité, ou d’indiquer explicitement l’indisponibilité.
- **Problème résolu :** Sans canal/owner/horaires, l’utilisateur peut contourner un contrôle ou signaler un incident sans prise en charge; divulgation indue possible.
- **Capacités :** CF-14; CF-16
- **Epics :** EPIC-06
- **User stories exactes :** US-018 — Qualifier et escalader un incident; US-021 — Obtenir un relais de support et d'escalade
- **AC exacts (4) :** AC-US018-01; AC-US018-02; AC-US021-01; AC-US021-02
- **Historique récupérable (non acceptation) :** Les docs/runbooks existent comme sources de travail; aucun responsable, rotation, canal, réception ou exercice opérationnel réel n’est démontré.
  - Références historiques croisées : Blueprint/Documentation/08-OPERATIONS/; Docs/Product-Management/PRODUCT_BACKLOG.md; Blueprint/Documentation/08-OPERATIONS/OPERATIONS_GUIDE.md; PRODUCT_BACKLOG.md
- **Dépendances et préconditions :** IMP-01 flux/acteurs; audit CF-04/IMP-03; propriétaires incidents, canal/suppléant/horaires et habilitations; obligations contractuelles/notifications.
- **Risques :** Procédure fictive décrite comme support disponible; escalade à un acteur non habilité; secret exposé; délais légaux inventés; l’absence d’un owner non gérée.
- **Sprints / incréments proposés :** R13 (partie incident/support), après décisions responsables/canaux; exercice de tabletop avant service réel.
- **Démonstration :** Acteur suit aide/canal, opérateur expurge/qualifie incident fictif, route au responsable; second scénario sans relais affiche indisponibilité sans transfert non autorisé.
- **Conditions de clôture :** Revue documentaire et test tabletop avec acteurs réellement désignés; destinataire/rôle, réception/échec et données expurgées vérifiés; aucune obligation légale/délai supposé.
- **Architecture existante / réemploi :** Runbooks `Blueprint/Documentation/08-OPERATIONS/` réutilisables pour cadrage; aucun centre support/UI/ticketing observé.
- **Justification de l’ordre et de la valeur :** Fonction de service après déploiement et soutien récupération, mais distingue clairement qui aide (support) de la continuité technique/mesures de niveau (IMP-09).
- **Correspondance avec le plan antérieur :** I06 partiel

## IMP-09 — Démontre la continuité et des objectifs de service convenus

- **Domaine :** Continuité opérationnelle / mesure de service
- **Objectif global :** Restaurer l’état sans réactiver un accès retiré et évaluer la fonction par indicateurs/seuils approuvés ou garder la conclusion inconnue.
- **Problème résolu :** Un restore non réconcilié ressuscite accès; sans BIA/SLI/seuil, mesure de disponibilité n’est pas une garantie de service.
- **Capacités :** CF-15; CF-17
- **Epics :** EPIC-06
- **User stories exactes :** US-020 — Sauvegarder et restaurer sans réactiver un accès retiré; US-022 — Mesurer et convenir des objectifs de service
- **AC exacts (4) :** AC-US020-01; AC-US020-02; AC-US022-01; AC-US022-02
- **Historique récupérable (non acceptation) :** Aucun exercice de restauration de produit ou seuil approuvé établi; documentation de niveaux et exercices existante comme référence, non résultats. Banc local/volume Postgres ne prouve pas backup cible.
  - Références historiques croisées : Blueprint/Documentation/08-OPERATIONS/OPERATIONS_EXERCISES.md; Blueprint/Sprints/Sprint-08/; Blueprint/Documentation/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md; PRODUCT_BACKLOG.md
- **Dépendances et préconditions :** IMP-03 audit/source de retrait indépendant; IMP-06 cibles/protocole/mesures; architecture stockage et clés; BIA, décideur, owner de fonction, méthode et seuil.
- **Risques :** Réactiver un accès retiré; backup ou restore hors cible; source indépendante absente; inventer RTO/RPO/SLO; déclarer restauration complète à partir de test unitaire.
- **Sprints / incréments proposés :** R13 (partie continuité/SLO) après choix persistance, état révoqué et acteurs; modèle de mesure peut être préparé plus tôt.
- **Démonstration :** Tabletop/restauration isolée depuis snapshot avec retrait intervenu après celui-ci, intégrité vérifiée et accès toujours bloqué; fiche par fonction avec méthode/seuil ou INCONNU.
- **Conditions de clôture :** Exercice réel isolé/mandaté avec preuve indépendante et état avant-après; tester accès résiduel et réconciliation; décision humaine sur SLI/SLO/SLA/RTO/RPO; séparer résultats de l’exercice et approbation.
- **Architecture existante / réemploi :** Réutiliser `OPERATIONS_EXERCISES.md`, modèle TCO/service-level docs et tests synthétiques; choix de persistance et environnements réels manquent.
- **Justification de l’ordre et de la valeur :** Séparer d’IMP-08: continuité/mesure a autre architecture, décideurs et critères; regrouper US020/022 car les deux déterminent si un service peut être repris et évalué, avec gates indépendants.
- **Correspondance avec le plan antérieur :** I06 partiel

## IMP-10 — Valide la sortie du service et la décision économique

- **Domaine :** Réversibilité, choix fournisseur et économie
- **Objectif global :** Savoir quitter sous mandat sans perdre contrôle identités/droits et choisir une option par coût total comparable, avec hypothèses/sources et inconnues explicites.
- **Problème résolu :** Une migration/export peut être incomplet; un TCO partiel peut faire passer une dépense ou une solution pour approuvée.
- **Capacités :** CF-22; CF-23
- **Epics :** EPIC-08
- **User stories exactes :** US-027 — Exporter et quitter sous mandat; US-028 — Comparer le coût total de possession
- **AC exacts (4) :** AC-US027-01; AC-US027-02; AC-US028-01; AC-US028-02
- **Historique récupérable (non acceptation) :** Documentation TCO existe mais aucun devis, budget ou prix confirmé; aucun export/migration produit ni exercice de sortie observé.
  - Références historiques croisées : PRODUCT_BACKLOG.md; Blueprint/Sprints/Sprint-12/; Blueprint/Documentation/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md
- **Dépendances et préconditions :** IMP-01 flux/données, IMP-03 identité/rôles, IMP-08 support, IMP-09 service/capacité; fournisseurs, formats, mandat, destination, horizon et offres datées.
- **Risques :** Exfiltration non autorisée; facteurs non portables masqués; formats/identités non mappés; coûts manquants présentés zéro; comparaison d’options non équivalente.
- **Sprints / incréments proposés :** R14; pré-screen TCO tôt possible pendant R01, clôture d’export/coût seulement après format, capacité, offres et propriétaires; terminé avant engagement réel.
- **Démonstration :** Export fictif contrôlé/checksum et mapping; lister facteurs à ré-enrôler; tableau d’options fonctions/volume/horizon/service équivalents; coût incomplet marqué INCONNU.
- **Conditions de clôture :** Mandat et format approuvés; allow-list et intégrité; mapping/ré-enrôlement réconciliés avant déclaration de sortie; sources de coûts datées; revue du décideur; aucun engagement financier implicite.
- **Architecture existante / réemploi :** Réutiliser `TCO_MODEL.md` et docs reversibility comme base; ni modèle ni feuilles ne démontrent devis réel/export produit.
- **Justification de l’ordre et de la valeur :** Impact sur lock-in/risque et engagement financier : doit être conçu avant décision fournisseur même si preuve complète est tardive. Deux stories gardent leurs verdicts distincts.
- **Correspondance avec le plan antérieur :** I07

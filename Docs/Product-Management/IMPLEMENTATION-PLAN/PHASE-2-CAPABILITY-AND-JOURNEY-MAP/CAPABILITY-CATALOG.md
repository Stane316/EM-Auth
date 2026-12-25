# Catalogue détaillé des capacités fonctionnelles

> Une capacité décrit un résultat de travail/action observable pour un acteur; pas un module, une table ou une API. Les 24 capacités ci-dessous sont des capacités métier et de service, certaines documentaire/opérationnelles plutôt qu’une UI. Les identités US et AC ne sont pas réécrites.

**Couverture :** 24 capacités fonctionnelles, 19 parcours, 29 user stories et 66 AC. Consulter `AC-TO-CAPABILITY-JOURNEY-TRACE.csv` pour le lien AC par AC vers parcours, implémentation E00/Ixx, Rxx, sous-phase de préparation et tests/preuves.

## CF-01 — Qualifier le périmètre d’une application

- **Domaine :** Qualification / gouvernance
- **Problème résolu :** Des routes, APIs ou propriétaires inconnus rendent impossible de dire ce qui est protégé.
- **Acteur(s) :** Propriétaire d’application, responsable technique, décideur autorisé
- **Situation de départ :** Application candidate désignée; état de couverture non qualifié.
- **Actions utilisateur/opérateur :** Inventorier entrées, APIs, propriétaires, responsables et chemins directs; examiner et approuver le périmètre.
- **Réponse attendue :** Relie chaque surface recensée à un owner et une preuve datée; marque tout chemin direct non maîtrisé hors couverture et refuse le claim global.
- **Résultat observable :** Matrice versionnée routes/API→owner→responsable→couverture, décision et chemins explicitement exclus.
- **Stories / AC :** US-001 — Qualifier une application et son périmètre — AC-US001-01; AC-US001-02
- **Dépendances :** Cible, mandat/revue, inventaire de routes, API, déploiements, owners.
- **Démo nécessaire :** Cible réelle ou cible synthétique clairement étiquetée; owner/approbateur disponible; exemples de route couverte et non maîtrisée.
- **Vérifications :** Revue de complétude et échantillonnage de routes; comparer inventaire et configurations; vérifier qu’un chemin inconnu n’est pas présenté comme protégé.
- **Surface / capacité de démonstration :** Gouvernance/documentaire; point d’entrée externe peut être public, mais aucun site public produit n’est identifié.
- **Implémentation / incrément proposé :** E00 / R01 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-01.
- **Pourquoi ce regroupement/découpage :** Capacité d’entrée séparée de la connexion utilisateur: décrire le périmètre ne met pas le contrôle en œuvre.

## CF-02 — Approuver et exécuter une opération d’accès gouvernée

- **Domaine :** Administration des identités et habilitations
- **Problème résolu :** Une modification d’accès peut être lancée sans autorité, portée ou responsable vérifiable.
- **Acteur(s) :** Demandeur, approbateur, opérateur habilité
- **Situation de départ :** Sujet/objet et rôle connus; ordre à soumettre; rôles d’approbation déclarés.
- **Actions utilisateur/opérateur :** Soumettre un ordre; faire approuver; réaliser une mutation ciblée; administrer individuellement comptes/rôles autorisés.
- **Réponse attendue :** Accepte l’ordre avec identifiant/horodatage; refuse ordre absent, hors rôle ou objet interdit sans transition; n’accorde que les rôles permis.
- **Résultat observable :** État avant/après de l’objet fictif, réponse de refus expurgée, identifiants de décision et acteur autorisé.
- **Stories / AC :** US-002 — Faire approuver une opération de gestion d'accès; US-016 — Administrer des comptes individuels et des rôles limités — AC-US002-01; AC-US002-02; AC-US016-01; AC-US016-02
- **Dépendances :** CF-01, mandat, matrice de rôles, source d’identité, événement minimal; audit complet CF-04 pour readiness complète.
- **Démo nécessaire :** Compte et ressource synthétiques, rôles/approbations fixés, test positif et opérateur non habilité; personne distincte si l’AC/politique l’exige.
- **Vérifications :** Tests positifs/négatifs d’autorisation et non-mutation; revue humaine du mandat/attribution; vérifier les changements de rôles à la cible permise.
- **Surface / capacité de démonstration :** Interface de gestion future ou procédure opérateur; aucun panneau d’administration produit observé. Ne pas confondre console Keycloak de laboratoire avec surface produit.
- **Implémentation / incrément proposé :** I01 / R03; R12 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-04.
- **Pourquoi ce regroupement/découpage :** US-002 autorise l’opération; US-016 définit qui peut administrer quels comptes/rôles. Même parcours gouverné, AC et assertions séparés.

## CF-03 — Lier une identité et enrôler le bon compte

- **Domaine :** Identité / onboarding
- **Problème résolu :** Une personne peut être liée au mauvais compte ou une invitation ambiguë/rejouée peut ouvrir un accès indu.
- **Acteur(s) :** Utilisateur invité, responsable d’identité, opérateur de rapprochement
- **Situation de départ :** Identité venant d’une source autorisée; aucun lien ou invitation encore consommée.
- **Actions utilisateur/opérateur :** Rapprocher identité/sujet; résoudre collision; accepter invitation uniquement après vérification et autorisation.
- **Réponse attendue :** Suspend l’association ambiguë; active seulement le sujet prévu; rejette invitation expirée, rejouée ou destinée à un autre sujet.
- **Résultat observable :** Lien d’identité auditable, statut invitation/compte, collision escaladée sans compte activé.
- **Stories / AC :** US-003 — Lier une identité individuelle et enrôler un compte — AC-US003-01; AC-US003-02
- **Dépendances :** CF-01/CF-02; source d’identité authoritative; identifiant stable et politique d’invitation.
- **Démo nécessaire :** Deux identités fictives en collision, compte attendu et invitation valide/expirée/rejouée; aucun destinataire réel.
- **Vérifications :** Tests de collision et rejeu; vérifier sujet/compte activé; essai de bout en bout de l’invitation si canal réel autorisé.
- **Surface / capacité de démonstration :** Parcours de gestion d’identité; l’invité peut démarrer via lien externe. UI d’invitation non identifiée dans le produit actuel.
- **Implémentation / incrément proposé :** I01 / R03 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-04.
- **Pourquoi ce regroupement/découpage :** Distinct de CF-02: établit le sujet/enrôlement, ne décide pas en soi des rôles d’administration.

## CF-04 — Consulter une trace d’audit minimale et protégée

- **Domaine :** Audit / exploitation
- **Problème résolu :** Une opération sensible ne peut être comprise ou investiguée, ou ses secrets sont exposés, si événements/lecture ne sont pas protégés.
- **Acteur(s) :** Opérateur, enquêteur habilité, mainteneur du service
- **Situation de départ :** Opération sensible faite ou tentative refusée; politique d’accès aux journaux en vigueur.
- **Actions utilisateur/opérateur :** Consulter une trace permise; tenter (dans un test) lecture/modification sans rôle pour vérifier le contrôle.
- **Réponse attendue :** Enregistre acteur, type, cible, horodatage et résultat sans secret; limite consultation/modification et signale tentative interdite selon politique.
- **Résultat observable :** Événement consultable par rôle autorisé; accès non autorisé refusé et signalé; absence de secret démontrée.
- **Stories / AC :** US-017 — Consulter une trace d'audit minimale et protégée — AC-US017-01; AC-US017-02
- **Dépendances :** CF-02 événements, stockage/intégrité, rôles, horloge, rétention, US-018 incident.
- **Démo nécessaire :** Jeu d’événements fictif couvrant opération acceptée/refusée; lecteur autorisé et rôle interdit; pas de données personnelles réelles.
- **Vérifications :** Tests de filtre/secrets/ACL/intégrité et revue de rétention; audit manuel des événements et horodatages.
- **Surface / capacité de démonstration :** Back-office ou accès opérateur contrôlé; aucune interface d’audit produit n’est observée.
- **Implémentation / incrément proposé :** I01 / R12 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-04.
- **Pourquoi ce regroupement/découpage :** Journal minimal attaché à CF-02 ne remplace pas le journal complet, protégé et consultable demandé ici.

## CF-05 — Se connecter via une authentification fédérée adaptée

- **Domaine :** Connexion utilisateur
- **Problème résolu :** Sans décision de profil et transaction fédérée valide, l’utilisateur ne peut obtenir une session fiable; le refus peut divulguer l’existence d’un compte.
- **Acteur(s) :** Utilisateur ordinaire; IdP et RP comme acteurs système
- **Situation de départ :** Utilisateur non connecté; profil décidé pour cette cible et IdP autorisé.
- **Actions utilisateur/opérateur :** Démarrer connexion, s’authentifier auprès de l’IdP, revenir au RP via transaction prévue.
- **Réponse attendue :** Crée une session pour le sujet attendu après callback valide; refuse échec/politique inconnue sans divulguer l’existence d’un compte.
- **Résultat observable :** Écran/login et retour intelligible; session associée au sujet attendu ou refus générique; événement technique sans tokens exposés.
- **Stories / AC :** US-004 — Authentifier un utilisateur ordinaire selon le risque; US-006 — Se connecter à un IdP par un flux OIDC lié à la transaction — AC-US004-01; AC-US004-02; AC-US006-01; AC-US006-02; AC-US006-03
- **Dépendances :** CF-03, choix profil/risque, issuer/client/redirects, bibliothèque OIDC, session CF-07.
- **Démo nécessaire :** RP/IdP de test identifiés; utilisateur fictif; redirect allowlist; parcours navigateur et erreurs callback reproductibles.
- **Vérifications :** Tests OIDC transaction/claims et refus; intégration IdP réelle séparée des doubles; contrôle visuel des retours/erreurs et non-énumération.
- **Surface / capacité de démonstration :** Entrée utilisateur (login) + surface IdP externe; pas de page publique distincte produit confirmée.
- **Implémentation / incrément proposé :** I02 / R04 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-05.
- **Pourquoi ce regroupement/découpage :** US-004 donne règle de profil/refus, US-006 réalise fédération transactionnelle; regroupés pour le résultat login, leurs AC/protocoles restent individualisés.

## CF-06 — Faire autoriser chaque opération à la ressource

- **Domaine :** Autorisation métier / API
- **Problème résolu :** Une identité authentifiée ou une route directe ne doit pas contourner les droits sur l’objet et l’action.
- **Acteur(s) :** Utilisateur connecté; propriétaire d’API/ressource
- **Situation de départ :** Session/identité authentifiée; objet et politique de rôle sont connus.
- **Actions utilisateur/opérateur :** Consulter ou demander une action sur un objet via parcours RP/API.
- **Réponse attendue :** La ressource vérifie rôle, objet, audience/type/expiration si jeton utilisé; refuse en-tête d’identité falsifié et route directe interdite.
- **Résultat observable :** Réponse autorisée uniquement pour combinaison permise; refus côté ressource; aucun secret/donnée hors objet.
- **Stories / AC :** US-007 — Autoriser chaque requête côté ressource et bloquer les contournements — AC-US007-01; AC-US007-02; AC-US007-03
- **Dépendances :** CF-01 routes, CF-05 identité, modèle rôle/objet; CF-07 si BFF/session sans jeton exposé.
- **Démo nécessaire :** Matrice route/action/objet, identité synthétique autorisée et interdite, tentative directe hors proxy.
- **Vérifications :** Tests d’autorisation par ressource, type de jeton si architecture le prévoit, host/direct path et non-mutation; API réelle seulement après autorisation.
- **Surface / capacité de démonstration :** Surface protégée RP/API, généralement derrière connexion; aucun accès métier cible réelle identifiée.
- **Implémentation / incrément proposé :** I02 / R05 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-05.
- **Pourquoi ce regroupement/découpage :** Séparée du login: être connecté ne donne pas permission. Test jeton seulement si la ressource reçoit réellement un jeton.

## CF-07 — Terminer et isoler la session locale

- **Domaine :** Session utilisateur
- **Problème résolu :** La fixation, CSRF, rejeu ou promesse erronée de logout multi-RP laisse croire que la session est close alors qu’elle ne l’est pas.
- **Acteur(s) :** Utilisateur, navigateur, RP/BFF
- **Situation de départ :** Session locale active issue du login; browser context identifié.
- **Actions utilisateur/opérateur :** Effectuer mutation protégée; se déconnecter localement; tenter de réutiliser cookie/session invalidée.
- **Réponse attendue :** Renouvelle identifiant à l’auth; garde jetons côté serveur; applique CSRF; invalide session RP et annonce explicitement la portée locale.
- **Résultat observable :** Cookie ne fonctionne plus sur RP; mutation sans CSRF refusée; UI décrit les sessions IdP/autres RP sans prétendre les fermer.
- **Stories / AC :** US-008 — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions — AC-US008-01; AC-US008-02; AC-US008-03
- **Dépendances :** CF-05, CF-06, stockage de session/cookies et politique de durée; CF-21 poste partagé.
- **Démo nécessaire :** Navigateur de test avec deux contextes, sessions fictives, possibilité de capturer cookie seulement en environnement contrôlé et sans l’exposer.
- **Vérifications :** Tests HTTP de cookie/rotation/CSRF/rejeu; essai navigateur; distinguer logout RP et état IdP/autres RP.
- **Surface / capacité de démonstration :** Session browser/RP; ce n’est pas une console admin.
- **Implémentation / incrément proposé :** I02 / R05 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-05; J-16.
- **Pourquoi ce regroupement/découpage :** AC session/CSRF/logout gardés distincts car chacun a un résultat vérifiable propre.

## CF-08 — Autoriser une action sensible avec preuve forte et fraîche

- **Domaine :** Action privilégiée / authentification renforcée
- **Problème résolu :** Une session ordinaire, facteur faible ou preuve ancienne ne doit pas suffire à une action sensible.
- **Acteur(s) :** Utilisateur privilégié; approbateur ou opérateur selon la politique
- **Situation de départ :** Session valide; action classée sensible; profil, facteur et fraîcheur décidés.
- **Actions utilisateur/opérateur :** Initier action; accomplir cérémonie requise; confirmer action si la politique exige confirmation.
- **Réponse attendue :** Refuse facteur absent/invalide/trop ancien; lie preuve WebAuthn au sujet/action/session et niveau UV attendu; pas d’abaissement silencieux.
- **Résultat observable :** Mutation permise/refusée; preuve/fraîcheur et lien à action démontrés; pas de secrets dans feedback.
- **Stories / AC :** US-005 — Protéger privilèges et actions sensibles par MFA résistante au phishing; US-009 — Exiger une preuve fraîche pour une action sensible — AC-US005-01; AC-US005-02; AC-US005-03; AC-US009-01; AC-US009-02
- **Dépendances :** CF-05, CF-07, profil/facteur/action et seuil fraîcheur décidés.
- **Démo nécessaire :** RP ID/origin/appareil navigateur et authentificateur de test; contexte d’action synthétique; seuil et niveau approuvés.
- **Vérifications :** Tests logique challenge/liaison/rejeu; cérémonie WebAuthn sur navigateur/authentificateur choisi; cas facteur faible/ancien; UX accessible de refus.
- **Surface / capacité de démonstration :** Surface authentifiée et possiblement interface d’administration, selon action; pas un panneau spécifique supposé.
- **Implémentation / incrément proposé :** I03 / R06 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-06.
- **Pourquoi ce regroupement/découpage :** US-005 apporte la force/phishing resistance; US-009 apporte la fraîcheur. Un seul parcours action, sous-assertions séparées; AC-012 conditionnel distinct.

## CF-09 — Récupérer un compte et retirer un facteur perdu

- **Domaine :** Récupération et reprise d’identité
- **Problème résolu :** Un utilisateur bloqué ne doit pas contourner MFA au moyen d’une preuve faible ou auto-approuvée, et le facteur perdu ne doit plus fonctionner.
- **Acteur(s) :** Utilisateur bloqué; approbateur distinct; opérateur IdP; canal notification
- **Situation de départ :** Facteur déclaré perdu; sujet vérifié; récupération non encore autorisée.
- **Actions utilisateur/opérateur :** Demander récupération; fournir preuve indépendante; obtenir approbation distincte; retirer facteur; recevoir notification ou état d’échec.
- **Réponse attendue :** Bloque si preuve insuffisante/non indépendante; retire le facteur autorisé seulement; trace identité/acteur et l’échec du canal sans prétendre à une notification réussie.
- **Résultat observable :** Compte récupéré ou refusé; facteur absent du profil; approbations visibles; résultat notification distingué de l’échec.
- **Stories / AC :** US-010 — Récupérer un compte avec preuve indépendante et double contrôle; US-011 — Retirer un facteur perdu et notifier l'utilisateur — AC-US010-01; AC-US010-02; AC-US010-03; AC-US011-01; AC-US011-02
- **Dépendances :** CF-03/CF-05/CF-08; preuves indépendantes, rôles séparés, canal et IdP accessibles, CF-04.
- **Démo nécessaire :** Comptes et facteurs fictifs; approbateurs réellement distincts si AC l’exige; canal de test; procédure rollback.
- **Vérifications :** Tests logique positifs/négatifs et non-auto-approbation; test IdP/facteur réel et notification; revue humaine des preuves. La réception du message n’est pas dans les AC actuels explicitement.
- **Surface / capacité de démonstration :** Parcours self-service utilisateur + workflow opérateur; la capacité a un volet utilisateur et un volet restreint.
- **Implémentation / incrément proposé :** I03 / R08 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-07.
- **Pourquoi ce regroupement/découpage :** US-010 décide la reprise; US-011 traite retrait/notification après perte. Regroupés comme parcours reprise, mais démonstrations et verdicts par story séparés.

## CF-10 — Accéder à un chemin d’urgence séparé si le risque le justifie

- **Domaine :** Accès d’urgence
- **Problème résolu :** Une panne peut inciter à contourner les contrôles; l’absence d’un chemin approuvé doit rester un état explicite.
- **Acteur(s) :** Opérateur d’urgence, approbateur habilité, propriétaire de service
- **Situation de départ :** Dépendance indisponible; analyse de risque décide si chemin d’urgence est requis ou N/A motivé.
- **Actions utilisateur/opérateur :** Activer chemin de secours indépendant; s’authentifier et demander uniquement l’action autorisée; clôturer/examiner après usage.
- **Réponse attendue :** Exige preuve forte/indépendante, rôle et approbation; refuse preuve insuffisante; journalise; si non applicable, expose décision motivée plutôt qu’un chemin implicite.
- **Résultat observable :** Résultat d’applicabilité autorisé; si actif, action très limitée et attribution retrouvable; sinon décision de non-applicabilité.
- **Stories / AC :** US-012 — Utiliser un accès d'urgence séparé et contrôlé — AC-US012-01; AC-US012-02
- **Dépendances :** Analyse de risque, autorité, CF-02/04/08, dépendance défaillante spécifiée.
- **Démo nécessaire :** Décision compétente avant toute conception/usage; jeu fictif et panne simulée; aucun compte d’urgence réel créé en phase cartographie.
- **Vérifications :** Revue de décision N/A/applicabilité; test contrôlé de facteur/rôle/refus si actif; exercice humain seulement sous mandat.
- **Surface / capacité de démonstration :** Interface opérateur privilégiée si retenu; aujourd’hui aucune surface de secours observée.
- **Implémentation / incrément proposé :** I03 / R12 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-08.
- **Pourquoi ce regroupement/découpage :** Capacité conditionnelle, pas un parcours universel ni un écran obligatoire; absence de décision ≠ N/A.

## CF-11 — Suspendre un compte et contrôler les nouvelles connexions

- **Domaine :** Gestion de compte
- **Problème résolu :** Un compte suspendu peut encore ouvrir une nouvelle session si le changement n’atteint pas l’IdP visé.
- **Acteur(s) :** Opérateur autorisé, approbateur, propriétaire d’identité
- **Situation de départ :** Compte fictif actif; ordre et cible approuvés; état/session initial documenté.
- **Actions utilisateur/opérateur :** Émettre ordre suspendre; confirmer résultat; tenter nouvelle authentification; restaurer compte de test.
- **Réponse attendue :** N’exécute mutation que sous ordre autorisé; bloque nouvelles connexions; expose l’état des sessions existantes séparément.
- **Résultat observable :** Nouveau login refusé sur la cible; statut suspendu; sessions existantes pas présentées comme automatiquement fermées; état de test restauré.
- **Stories / AC :** US-013 — Suspendre un compte fictif afin de bloquer les nouvelles connexions — AC-US013-01; AC-US013-02; AC-US013-03
- **Dépendances :** CF-02/03/04, IdP/cible et autorisation, mesure/rollback préparés.
- **Démo nécessaire :** Un seul compte IdP test, fenêtre autorisée, captures d’état avant/après et plan de restauration.
- **Vérifications :** Test modèle puis intégration IdP réelle si mandat; vérifier nouveau login et rollback; évaluer sessions déjà ouvertes séparément.
- **Surface / capacité de démonstration :** Outil d’opérateur/IdP; la console de banc n’est pas l’interface d’administration du produit.
- **Implémentation / incrément proposé :** I04 / R10 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-09.
- **Pourquoi ce regroupement/découpage :** Action de suspension n’équivaut ni à révocation de tous les jetons ni au calcul de délai de toutes cibles.

## CF-12 — Mesurer le retrait des droits par cible et constater les droits résiduels

- **Domaine :** Révocation / observabilité
- **Problème résolu :** Un résultat global masque qu’une session, API ou RP garde encore les droits après retrait.
- **Acteur(s) :** Opérateur de mesure; propriétaire de chaque cible
- **Situation de départ :** Rôle/compte de test autorisé; cibles/sondes définies; session actuelle et nouvelle identifiées.
- **Actions utilisateur/opérateur :** Retirer/faire retirer un rôle; sonder chaque cible à t0…; comparer session préexistante et nouvelle; rapporter observation et borne.
- **Réponse attendue :** Enregistre résultat, fenêtre et cible; marque non observée INCONNU/BLOCKED; agrège sans annoncer SLA absent.
- **Résultat observable :** Table par RP/API/session avec horodatage, dernier succès/premier refus et incertitudes; conclusion métier seulement si seuil convenu.
- **Stories / AC :** US-014 — Mesurer le retrait d'accès séparément par cible; US-015 — Réévaluer les droits après retrait d'un rôle — AC-US014-01; AC-US014-02; AC-US014-03; AC-US015-01; AC-US015-02; AC-US015-03
- **Dépendances :** CF-01/06/07/11; protocole commun, inventaire des cibles, observabilité, horloges et seuil métier (CF-17).
- **Démo nécessaire :** Cibles fictives autorisées et probes contrôlées; comptes restaurables; seuil métier peut rester INCONNU et être exposé ainsi.
- **Vérifications :** Tests algorithme avec doubles + intégrations par cible; vérifier les sondes après rôle retiré et état de session; revue d’agrégation et précision.
- **Surface / capacité de démonstration :** Rapport opérateur/monitoring, pas parcours utilisateur public.
- **Implémentation / incrément proposé :** I04 / R11 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-10.
- **Pourquoi ce regroupement/découpage :** US-015 produit l’observation des droits résiduels; US-014 agrège/mesure par cible. Regroupement dans une capacité mesure justifié, AC restent individuels; le résultat peut révéler un échec de sécurité.

## CF-13 — Refuser une action quand l’état requis est invérifiable

- **Domaine :** Contrôle fail-closed
- **Problème résolu :** Panne ou donnée d’état inconnue peut être traitée à tort comme autorisation ou comme PASS de service.
- **Acteur(s) :** Utilisateur/opérateur; service qui prend une décision sensible
- **Situation de départ :** Action sensible demandée; dépendance/état nécessaire non disponible ou contradictoire.
- **Actions utilisateur/opérateur :** Tenter action et consulter statut/rapport correspondant.
- **Réponse attendue :** Refuse l’action; distingue refus sûr du statut de preuve BLOCKED/INCONNU; jamais requalifie inconnue en réussite.
- **Résultat observable :** Aucune transition; erreur/état visible et classifié; rapport préserve BLOCKED/INCONNU indépendamment du refus.
- **Stories / AC :** US-019 — Refuser une action sensible lorsque son état ne peut être vérifié — AC-US019-01; AC-US019-02
- **Dépendances :** CF-06/08/12; définition des états d’erreur et de reporting.
- **Démo nécessaire :** Injecter panne/état inconnu en environnement test; état initial non destructif; observables prévus.
- **Vérifications :** Tests de fault injection isolés, non-mutation, API/UI classification; vérifier rapport de preuve indépendamment.
- **Surface / capacité de démonstration :** Comportement d’API et message de l’interface consommante.
- **Implémentation / incrément proposé :** I04 / R11 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-10.
- **Pourquoi ce regroupement/découpage :** Comporte deux résultats à tracer séparément: sécurité de l’action et preuve du service.

## CF-14 — Qualifier et escalader un incident

- **Domaine :** Réponse à incident
- **Problème résolu :** Un signal d’incident sans responsable ni transfert expurgé peut rester sans suite ou divulguer des secrets.
- **Acteur(s) :** Opérateur, responsable incident, propriétaire du service
- **Situation de départ :** Incident fictif reçu; gravité/preuves disponibles; contacts/responsabilités à établir.
- **Actions utilisateur/opérateur :** Qualifier cible/impact; expurger secrets; transmettre au destinataire désigné; consigner escalade.
- **Réponse attendue :** Achemine au responsable identifié; n’invente pas délai ou obligation; signale BLOCKED/escalade interne si rôle/canal absent.
- **Résultat observable :** Fiche incident fictive, horodatage/destinataire/résultat; copie expurgée; accusé ou blocage documenté.
- **Stories / AC :** US-018 — Qualifier et escalader un incident — AC-US018-01; AC-US018-02
- **Dépendances :** CF-04, CF-16 relais, rôles, procédures, flux US-023.
- **Démo nécessaire :** Tabletop avec responsable désigné; incident synthétique et informations expurgées; aucune notification externe réelle sans mandat.
- **Vérifications :** Revue de procédure, exercice rôle/canal, contrôle secrets, test d’escalade et de chemin absent.
- **Surface / capacité de démonstration :** Back-office/procédure opérateur; un formulaire public de signalement n’est pas établi.
- **Implémentation / incrément proposé :** I06 / R13 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-11.
- **Pourquoi ce regroupement/découpage :** Incident et support se croisent, mais incident qualifie/route un cas; CF-16 fixe la capacité permanente de relais.

## CF-15 — Restaurer et réconcilier l’état après sauvegarde

- **Domaine :** Continuité / reprise
- **Problème résolu :** La restauration d’un snapshot peut réactiver un accès retiré depuis sa création.
- **Acteur(s) :** Opérateur de reprise, mainteneur, propriétaire d’identité
- **Situation de départ :** Snapshot autorisé; retraits ultérieurs connus dans source de preuve indépendante; environnement de reprise isolé.
- **Actions utilisateur/opérateur :** Restaurer vers environnement isolé; vérifier intégrité; rejouer les retraits post-snapshot; valider avant de rouvrir.
- **Réponse attendue :** N’ouvre pas l’accès avant la réconciliation; bloque si trace manquante/incohérente; produit états et anomalies.
- **Résultat observable :** Comparatif avant/après, integrity check, compte/rôle toujours retiré après restore et décision d’ouverture explicite.
- **Stories / AC :** US-020 — Sauvegarder et restaurer sans réactiver un accès retiré — AC-US020-01; AC-US020-02
- **Dépendances :** CF-04/11/12/17; persistance, clés, sauvegarde et journal indépendant.
- **Démo nécessaire :** Environnement isolé, données fictives, retraits injectés après snapshot, autorité/rollback.
- **Vérifications :** Test restore réel seulement sur cible de test autorisée; checksum; test de droits; preuve d’isolement et exercice manuel.
- **Surface / capacité de démonstration :** Console/runbook exploitation, pas écran utilisateur final.
- **Implémentation / incrément proposé :** I06 / R13 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-12.
- **Pourquoi ce regroupement/découpage :** Sépare backup valide de cohérence d’autorisation après restauration; snapshot du banc ne suffit pas.

## CF-16 — Joindre un relais support habilité ou signaler son indisponibilité

- **Domaine :** Support et escalade
- **Problème résolu :** Un utilisateur bloqué peut chercher un contournement si aucun interlocuteur/canal et responsabilités ne sont clairs.
- **Acteur(s) :** Utilisateur bloqué, propriétaire du service, relais habilité
- **Situation de départ :** Un refus/incidence nécessite aide; organisation/contrat devrait identifier canal, horaires et relais.
- **Actions utilisateur/opérateur :** Consulter canal, déposer demande minimale et suivre transfert au bon rôle; opérateur maintient couverture/remplaçant.
- **Réponse attendue :** Montre destinataire et responsabilités; si relais absent, indique capacité indisponible et ne transfère pas à un acteur non autorisé.
- **Résultat observable :** Canal/destinataire/horaire documentés; scénario d’acheminement ou état indisponible clairement affiché.
- **Stories / AC :** US-021 — Obtenir un relais de support et d'escalade — AC-US021-01; AC-US021-02
- **Dépendances :** CF-14 et décideurs, canaux, contrat, horaires et habilitations.
- **Démo nécessaire :** Relais/suppléant réellement désigné pour démo humaine ou scénario explicitement fictif; aucun numéro/canal inventé.
- **Vérifications :** Inspection de docs/UI, tabletop de remise; vérifier rôle/destinataire et scénario sans relais.
- **Surface / capacité de démonstration :** Entrée potentiellement accessible à utilisateur non connecté; ne pas présumer d’un portail public dédié.
- **Implémentation / incrément proposé :** I06 / R13 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-11.
- **Pourquoi ce regroupement/découpage :** Décrit la capacité de support; CF-14 décrit le traitement des événements incidents.

## CF-17 — Convenir et rapporter des objectifs de service sans inventer de SLA

- **Domaine :** Gouvernance de service / mesure
- **Problème résolu :** Les indicateurs sans méthode/seuil/responsable ne permettent pas d’évaluer un service et le total de performance peut surpromettre.
- **Acteur(s) :** Décideur métier, propriétaire de fonction, opérateur
- **Situation de départ :** Fonction critique identifiée; seuil/service non fixé ou mesure disponible.
- **Actions utilisateur/opérateur :** Définir SLI, fenêtre, méthode, responsable/seuil; examiner mesures; signaler métriques/valeurs manquantes.
- **Réponse attendue :** N’annonce SLA ou conformité si seuil absent; conclusion reste INCONNUE; sépare observation technique d’acceptation métier.
- **Résultat observable :** Fiche par fonction avec source, méthode, période, owner, seuil et statut; dashboard/rapport distingue mesuré vs inconnu.
- **Stories / AC :** US-022 — Mesurer et convenir des objectifs de service — AC-US022-01; AC-US022-02
- **Dépendances :** CF-12 mesures, BIA et décideur, CF-16 support, instrumentations définies.
- **Démo nécessaire :** Fonctions critiques et décideur identifiés; aucune valeur inventée; exemple avec seuil déclaré fictif clairement étiqueté.
- **Vérifications :** Revue humaine des seuils; recalculer métriques depuis données; vérifier présentation des inconnues et absence de SLA non approuvé.
- **Surface / capacité de démonstration :** Rapport de gouvernance/observabilité, pas partie publique sauf publication décidée.
- **Implémentation / incrément proposé :** I06 / R13 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-13.
- **Pourquoi ce regroupement/découpage :** Le code instrumente; la capacité n’existe qu’avec objectif et responsable convenus.

## CF-18 — Qualifier finalités, flux et destinations des données

- **Domaine :** Gouvernance des données
- **Problème résolu :** Données réelles peuvent être traitées sans finalité, rôle, lieu, rétention, sous-traitant ou transfert qualifié.
- **Acteur(s) :** Responsable de traitement et responsable conformité habilité
- **Situation de départ :** Candidat de flux; statut juridique/lieux/destinataires partiellement inconnus.
- **Actions utilisateur/opérateur :** Cartographier finalités/champs/acteurs/destinations/durée; obtenir revue par responsable compétent; bloquer traitement réel si item non qualifié.
- **Réponse attendue :** Présente état documenté/inconnu et escalade; n’affirme pas conformité sur la seule architecture.
- **Résultat observable :** Registre de flux versionné et décision compétente; liste des champs/lieux/roles/durations qualifiés ou en attente.
- **Stories / AC :** US-023 — Qualifier les finalités et transferts avant les données réelles — AC-US023-01; AC-US023-02
- **Dépendances :** CF-01, responsable et conseil compétents, contrats, sous-traitants, données cibles.
- **Démo nécessaire :** Flux et données fictifs pour démo; décideur nommé; aucune donnée réelle importée.
- **Vérifications :** Revue documentaire par autorité, échantillonnage de flux/configs; contrôler la porte « ne pas démarrer » si destination non qualifiée.
- **Surface / capacité de démonstration :** Processus de conformité interne; pas nécessairement une UI produit.
- **Implémentation / incrément proposé :** E00 / R01 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-02.
- **Pourquoi ce regroupement/découpage :** Capacité de qualification des flux avant CF-19 traitement des demandes; aucune des deux ne vaut avis légal automatique.

## CF-19 — Minimiser les données et acheminer les demandes au bon responsable

- **Domaine :** Droits des personnes / confidentialité
- **Problème résolu :** Collecte excessive ou demande adressée au mauvais rôle peut révéler des données et retarder un traitement compétent.
- **Acteur(s) :** Personne concernée, responsable de traitement, agent de réception
- **Situation de départ :** Parcours produit et champs présents; demande reçue avec identité/portée à confirmer.
- **Actions utilisateur/opérateur :** Revoir chaque champ/sa finalité; soumettre une demande; faire vérifier rôle et identité; acheminer le minimum nécessaire au responsable.
- **Réponse attendue :** Exclut champ non nécessaire; transfère au responsable désigné sans exposition quand rôle/identité/périmètre non établis.
- **Résultat observable :** Matrice champ-finalité et payload expurgé; destinataire/issue traçables; aucune donnée non pertinente exposée.
- **Stories / AC :** US-024 — Traiter les demandes et minimiser les données — AC-US024-01; AC-US024-02
- **Dépendances :** CF-18, canal/roles responsables, authentification du demandeur, CF-04 politique journal.
- **Démo nécessaire :** Données de test; responsable/canal identifiés; jeu de champs nécessaire et superflu explicite.
- **Vérifications :** Inspection champ-par-champ, tests de rôle/payload/redaction, revue juridique du workflow et du délai hors automatisation.
- **Surface / capacité de démonstration :** Formulaire ou contact d’assistance si confirmé; pas de formulaire public présumé.
- **Implémentation / incrément proposé :** I05 / R07 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-14.
- **Pourquoi ce regroupement/découpage :** Associe minimisation (conception) et acheminement (processus), mais l’AC-01 et l’AC-02 restent deux assertions.

## CF-20 — Utiliser les parcours de sécurité en français et de façon accessible

- **Domaine :** Accessibilité et inclusion
- **Problème résolu :** Une difficulté d’usage peut pousser à contourner la MFA ou empêche l’utilisation sûre du service.
- **Acteur(s) :** Utilisateur, y compris personnes utilisant technologies d’assistance
- **Situation de départ :** Parcours critique et appareils/technologies retenus connus; interface réellement intégrée.
- **Actions utilisateur/opérateur :** Naviguer clavier/AT/zoom; lire erreurs/consignes; demander aide et choisir alternative sûre.
- **Réponse attendue :** Rend contrôle, erreur et action identifiables; propose une alternative sans désactiver contrôle essentiel.
- **Résultat observable :** Tâches complétées ou obstacles consignés par navigateur/AT; français compréhensible; focus et retours observés.
- **Stories / AC :** US-025 — Utiliser des parcours en français et accessibles — AC-US025-01; AC-US025-02
- **Dépendances :** UI réelle, CF-05/08/09, choix de canaux et appareils, testeurs.
- **Démo nécessaire :** Interface cible publiée en environnement de test; navigateur/AT définis; utilisateurs/tâches et consentement disponibles.
- **Vérifications :** Automatisation axe accessibilité + clavier/lecteur d’écran et revue humaine; tâches UX; ne pas déclarer conformité WCAG globale à partir d’un échantillon.
- **Surface / capacité de démonstration :** Interface utilisateur visible, login/récupération/aide; aucune interface UI produit finale observée.
- **Implémentation / incrément proposé :** I05 / R09 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-15.
- **Pourquoi ce regroupement/découpage :** Qualité transversale utilisateur, non un composant ou simple traduction; démontrer chaque parcours critique.

## CF-21 — Protéger la confidentialité entre utilisateurs d’un poste partagé

- **Domaine :** Confidentialité de session / poste partagé
- **Problème résolu :** Le deuxième utilisateur peut voir contenu, cookies ou session persistants du premier après logout local.
- **Acteur(s) :** Utilisateur du premier puis du second contexte partagé
- **Situation de départ :** Premier utilisateur authentifié; données synthétiques visibles; session locale à fermer.
- **Actions utilisateur/opérateur :** Fermer session; ouvrir nouveau contexte/utilisateur; tenter retour arrière, accès direct et rejeu cookie invalidé.
- **Réponse attendue :** Nettoie/neutralise état accessible par parcours couverts; API refuse cookie invalidé; rapporte séparément sessions IdP/autres RP.
- **Résultat observable :** Second utilisateur ne récupère aucune donnée/capacité du premier dans portée testée; limites fédérées affichées.
- **Stories / AC :** US-026 — Protéger les données sur un poste partagé — AC-US026-01; AC-US026-02
- **Dépendances :** CF-07/CF-20, stockage navigateur, cache, route/API, domaines IdP/RP.
- **Démo nécessaire :** Deux identités fictives, même appareil/navigateur et contextes définis; test autorisé; facteurs pas réels.
- **Vérifications :** Test navigateur réel, cache/back-forward/cookie/rejeu et deux comptes; visuel de logout et communication de portée.
- **Surface / capacité de démonstration :** Navigateur et terminal utilisateur partagé; pas une surface d’admin.
- **Implémentation / incrément proposé :** I05 / R09 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-16.
- **Pourquoi ce regroupement/découpage :** Plus spécifique que logout standard: séparation des personnes et cache; partage avec CF-07 mais résultat de confidentialité propre.

## CF-22 — Sortir du service par export autorisé et réconciliation

- **Domaine :** Réversibilité / sortie
- **Problème résolu :** Un export peut être trop large ou laisser identités, rôles et facteurs non mappés, puis être déclaré à tort comme migration réussie.
- **Acteur(s) :** Propriétaire de service, opérateur mandaté, fournisseur
- **Situation de départ :** Décision de sortie; mandat et format approuvés; inventaire des données/identités et droits.
- **Actions utilisateur/opérateur :** Exécuter export allow-list; contrôler résultat; mapper identités/rôles; planifier ré-enrôlement des facteurs non portables.
- **Réponse attendue :** Exporte seulement autorisé; ne déclare pas sortie réussie tant que non-mappés/réconciliation/ré-enrôlement sont ouverts.
- **Résultat observable :** Manifeste/export checksum, résultats de contrôles, écarts et checklist d’identité/rôle/facteur réconciliés.
- **Stories / AC :** US-027 — Exporter et quitter sous mandat — AC-US027-01; AC-US027-02
- **Dépendances :** CF-03, CF-18, contrat/fournisseur, format et CF-21? Non; destination d’export sécurisée.
- **Démo nécessaire :** Mandat signé par autorité, schéma approuvé, données synthétiques, destination contrôlée; aucune migration réelle.
- **Vérifications :** Tests allow-list/intégrité/mapping; revue manuelle; exercice migration fictive et preuves de réenrôlement.
- **Surface / capacité de démonstration :** Workflow propriétaire/opérateur, pas parcours utilisateur public.
- **Implémentation / incrément proposé :** I07 / R14 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-17.
- **Pourquoi ce regroupement/découpage :** Export de fichier et migration aboutie sont étapes différentes; ne fusionner pas ce résultat avec le TCO.

## CF-23 — Comparer le coût total sur une base équivalente

- **Domaine :** Décision économique
- **Problème résolu :** Un coût partiel ou des options incomparables peuvent être pris pour un budget approuvé.
- **Acteur(s) :** Décideur métier et responsable budget
- **Situation de départ :** Options de solution identifiées; hypothèses volumétrie/horizon et niveau de service à fixer.
- **Actions utilisateur/opérateur :** Collecter licences, hébergement, stockage, sauvegarde, support, connectivité, énergie, migration et sortie; comparer mêmes hypothèses.
- **Réponse attendue :** Marque postes/sources/date manquants comme inconnus; ne présente pas total incomplet comme budget approuvé.
- **Résultat observable :** Tableau reproductible avec hypothèses, unités, sources/datés, inconnues et approbation séparée.
- **Stories / AC :** US-028 — Comparer le coût total de possession — AC-US028-01; AC-US028-02
- **Dépendances :** CF-16 support, CF-18 données/destinations, devis et capacité; décideur budget.
- **Démo nécessaire :** Options/périmètre/horizon équivalents; tarifs réels sourcés ou inconnus; pas de montant fictif présenté comme offre.
- **Vérifications :** Contrôle de formule et comparabilité automatisable; revue manuelle offres, dates et hypothèses; décision formelle du budget owner.
- **Surface / capacité de démonstration :** Étude documentaire/outil interne du décideur; aucune page de pricing produit présumée.
- **Implémentation / incrément proposé :** I07 / R14 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-18.
- **Pourquoi ce regroupement/découpage :** Comparaison financière n’est pas une capacité de checkout/abonnement; distincte de la sortie opérationnelle CF-22.

## CF-24 — Maintenir les composants livrés et leur chaîne logicielle

- **Domaine :** Maintenance / chaîne de livraison
- **Problème résolu :** Versions, licences ou vulnérabilités inconnues peuvent être expédiées sans arbitrage, et scan ponctuel peut être confondu avec veille continue.
- **Acteur(s) :** Mainteneur, responsable de livraison, approbateur d’exception
- **Situation de départ :** Candidat de build ou mise à jour; manifestes/lockfile identifiés; politique d’exceptions à définir.
- **Actions utilisateur/opérateur :** Contrôler versions, licences et advisories; intégrer mise à jour; rejouer tests/inventaire; documenter exception autorisée.
- **Réponse attendue :** Associe inventaire aux artefacts/build; bloque l’élément selon politique définie; conserve re-tests versionnés.
- **Résultat observable :** SBOM/inventaire et résultats par build/commit; version/exception/approbateur/fraîcheur; tests concernés attachés.
- **Stories / AC :** US-029 — Maintenir les dépendances et la chaîne logicielle — AC-US029-01; AC-US029-02
- **Dépendances :** Dépôt/build, gestionnaire paquets, source advisories, CI, responsable patch, politique de blocage.
- **Démo nécessaire :** Build synthétique et lockfile contrôlé; sources/licences accessibles; seuils approuvés pour prouver une décision; tests de CI sous workflow autorisé.
- **Vérifications :** Tests automatisés de génération/versions/advisories/licences et replay; revue d’exception humaine; démontrer scan ponctuel vs cadence définie.
- **Surface / capacité de démonstration :** Interface mainteneur/CI, pas surface publique ou administrateur utilisateur.
- **Implémentation / incrément proposé :** E00 / R02 (proposition issue de la roadmap, pas sprint lancé).
- **Parcours :** J-19.
- **Pourquoi ce regroupement/découpage :** Capacité utilisateur du mainteneur et release owner, non composant technique; contrôle continu à associer à chaque incrément.

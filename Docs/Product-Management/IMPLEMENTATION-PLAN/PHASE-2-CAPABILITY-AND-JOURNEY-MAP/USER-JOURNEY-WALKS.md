# Parcours utilisateurs — scénarios de démonstration reproductibles

Chaque fiche donne un déroulé exploitable par un tiers. Les actions métier, résultats observables et preuves attendues viennent des besoins; le scénario reste une **proposition** à configurer selon la cible. Si une UI, un rôle, un canal ou un seuil manque, ne pas l’inventer : choisir la variante documentaire/synthétique explicitement ou déclarer le parcours BLOCKED.

## J-01 — Qualifier une application et ses chemins d’accès

**Surface :** Processus propriétaire/opérateur; revue documentaire

**Acteurs et permissions :** Propriétaire d’application; responsable technique; approbateur

**Capacités / stories :** CF-01 / US-001

**Implémentation / incréments proposés :** E00 — R01 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Candidat désigné mais routes, APIs et owners pas encore entérinés.
2. **Préconditions et données :** Mandat de cadrage, sources d’inventaire, interlocuteurs nommés; aucun traitement réel requis.
3. **Action(s) de l’acteur :** Lister domaines, callbacks, routes, APIs, accès direct, owners; faire relire; assigner couvert/exclu/inconnu.
4. **Traitement / réponse système :** Relie chaque entrée/route à un responsable et preuve datée; expose hors couverture/INCONNU sans promesse globale.
5. **Résultat vérifiable :** Décision versionnée; liste de surfaces incluse/exclue et propriétaire identifiés.
6. **Feedback / éléments visuels :** Observer la table de couverture et les messages « hors périmètre »; pas de mockup utilisateur nécessaire.

**Erreurs et branches à jouer :** Owner absent, route directe découverte ou preuve manquante → hors couverture et escalade.

**Preuves à conserver :** Inventaire source, diff, approbation datée, liste des inconnues.

**Limite propre au scénario :** Démo documentaire/atelier; aucune UI publique présumée.

## J-02 — Qualifier les flux avant données réelles

**Surface :** Processus responsable traitement/conformité

**Acteurs et permissions :** Responsable de traitement; conformité; owner data

**Capacités / stories :** CF-18 / US-023

**Implémentation / incréments proposés :** E00 — R01 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Flux candidat ou champ à collecter non qualifié.
2. **Préconditions et données :** Jeu de données synthétique, interlocuteur et autorité compétente; aucune donnée réelle.
3. **Action(s) de l’acteur :** Tracer finalité, catégorie, accès, sous-traitants, lieu, transfert, durée; revue et statut de chaque point.
4. **Traitement / réponse système :** Rend inconnues visibles et bloque traitement réel si destination/rôle/obligation non qualifié.
5. **Résultat vérifiable :** Registre de flux et décision de porte; aucune conclusion juridique automatique.
6. **Feedback / éléments visuels :** Observer statut documenté/INCONNU; le produit peut n’avoir aucun écran pour ce workflow.

**Erreurs et branches à jouer :** Destination ou rôle manquant → pas de démarrage; escalade au responsable.

**Preuves à conserver :** Registre daté, commentaire d’autorité et journal de revue.

**Limite propre au scénario :** Parcours gouvernance, distinct de traitement de demande J-14.

## J-03 — Contrôler un build et une mise à jour

**Surface :** Mainteneur / CI

**Acteurs et permissions :** Mainteneur; release owner; approbateur d’exception

**Capacités / stories :** CF-24 / US-029

**Implémentation / incréments proposés :** E00 — R02 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Build/PR avec lockfile et inventaire; avis ou mise à jour à traiter.
2. **Préconditions et données :** Commit/artefact test, workflow autorisé, sources d’advisories/licences et politique/seuils.
3. **Action(s) de l’acteur :** Analyser versions/licences/advisories; mettre à jour dépendance; lancer tests/inventaire; approuver ou rejeter exception.
4. **Traitement / réponse système :** Attache résultat au build; indique bloquant selon règle; versionne inventaire et résultats; n’affirme pas veille continue à partir d’un seul scan.
5. **Résultat vérifiable :** Rapport build/SBOM/inventaire, tests concernés, décision d’exception et date.
6. **Feedback / éléments visuels :** Observer annotations CI/rapport; pas interface administrateur du produit.

**Erreurs et branches à jouer :** Source indisponible, seuil non décidé, advisory sans arbitrage → INCONNU/BLOCKED, aucun PASS inventé.

**Preuves à conserver :** Commit/build id, output scan, test logs, licences et décision signée.

**Limite propre au scénario :** Garde transversale de fini à chaque incrément, avec R02 pour baseline initiale.

## J-04 — Demander et exécuter un accès administré

**Surface :** Workflow opérateur/gestion identité

**Acteurs et permissions :** Demandeur; approbateur; opérateur; source identité; auditeur

**Capacités / stories :** CF-02; CF-03; CF-04 / US-002; US-003; US-016; US-017

**Implémentation / incréments proposés :** I01 — R03; R12 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Sujet candidat sans compte correctement lié ou rôle demandé.
2. **Préconditions et données :** CF-01 périmètre; source identité/roles validés; données synthétiques; acteurs et approbations fixés.
3. **Action(s) de l’acteur :** Créer ordre; approbateur valide; rapprocher identité; traiter collision/invitation; attribuer rôle limité; consulter événement.
4. **Traitement / réponse système :** Refuse ordre/role/objet invalides sans mutation; invitation relie seul sujet attendu; journal masque secrets et filtre lecteur.
5. **Résultat vérifiable :** Compte/rôle ciblé changé ou refusé; identifiant et trace auditable; compte collision suspendu.
6. **Feedback / éléments visuels :** Observer messages d’approbation, erreur de collision/rejeu et écran de rôle si UI cible existe; interface de gestion réelle encore inconnue.

**Erreurs et branches à jouer :** Ordre absent, opérateur hors rôle, invitation rejouée, lecture audit interdite.

**Preuves à conserver :** Ordre, trace expurgée, état avant/après, acteur/approbateur; audit attribuable.

**Limite propre au scénario :** Regroupe onboarding et opérations admin; scénarios/AC restent séparés.

## J-05 — Connexion fédérée, accès ressource puis logout local

**Surface :** Surface utilisateur RP + IdP externe + API

**Acteurs et permissions :** Utilisateur ordinaire; IdP; RP/BFF; API/owner ressource

**Capacités / stories :** CF-05; CF-06; CF-07 / US-004; US-006; US-007; US-008

**Implémentation / incréments proposés :** I02 — R04; R05 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Utilisateur non authentifié et ressource synthétique configurée.
2. **Préconditions et données :** Profil/auth explicite, issuer/client/redirect, identité fictive, matrice de ressource et navigateur/test IdP.
3. **Action(s) de l’acteur :** Ouvrir connexion; s’authentifier; retour OIDC; demander une route permise/interdite; mutation CSRF; logout local; rejouer cookie.
4. **Traitement / réponse système :** Crée session seulement après transaction valide; ressource recontrôle permission; refuse accès direct/jeton invalide; invalide cookie local et explique la portée.
5. **Résultat vérifiable :** UI de connexion/erreurs, ressource autorisée/refusée, cookie local invalide; état IdP/autres RP distinct.
6. **Feedback / éléments visuels :** Vérifier visuellement page login/retour, erreurs, focus et logout; inspecter réponse API; ne pas exposer tokens.

**Erreurs et branches à jouer :** State/nonce/issuer/audience/redirect invalide, route directe, en-tête forgé, CSRF, cookie rejoué, IdP down.

**Preuves à conserver :** Logs OIDC expurgés, réponse API, navigateur/version, cookie flags sans valeur sensible, état local après logout.

**Limite propre au scénario :** Le flux doit aller de login à ressource; suites unitaires de chaque story sont complémentaires, pas substituts E2E.

## J-06 — Confirmer une action sensible avec preuve forte et récente

**Surface :** Surface authentifiée utilisateur/privilégié

**Acteurs et permissions :** Utilisateur privilégié; politique; RP/IdP; authentificateur

**Capacités / stories :** CF-08 / US-005; US-009

**Implémentation / incréments proposés :** I03 — R06 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Session valide mais preuve n’étant pas encore liée à cette action.
2. **Préconditions et données :** Action test et classification; facteur WebAuthn; policy UV/fraîcheur décidés; origin/RP ID autorisés.
3. **Action(s) de l’acteur :** Initier action; accomplir preuve WebAuthn requise; confirmer l’action; répéter avec preuve absente/ancienne/OTP de repli.
4. **Traitement / réponse système :** Permet seulement la preuve attendue liée au sujet/action/session; refuse négatifs et ne déclasse pas MFA silencieusement.
5. **Résultat vérifiable :** Changement d’état autorisé une fois ou aucun changement; confirmation/erreur compréhensible; preuve liée.
6. **Feedback / éléments visuels :** Visuel de cérémonie, erreur, focus clavier et authentificateur; vérification ergonomique de l’alternative sûre.

**Erreurs et branches à jouer :** UV insuffisante, challenge rejoué, mauvais RP origin, preuve trop vieille, facteur indisponible.

**Preuves à conserver :** Journal action/decision expurgé, browser/authenticator/version, trace challenge non secret, état avant/après.

**Limite propre au scénario :** Politique préalable; double de cérémonie et vraie démo WebAuthn sont deux niveaux de preuve.

## J-07 — Récupérer l’accès après perte d’un facteur

**Surface :** Self-service utilisateur puis workflow opérateur restreint

**Acteurs et permissions :** Utilisateur bloqué; vérificateur; approbateur distinct; opérateur IdP

**Capacités / stories :** CF-09 / US-010; US-011

**Implémentation / incréments proposés :** I03 — R08 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Facteur perdu déclaré; accès normal bloqué; aucune approbation encore accordée.
2. **Préconditions et données :** Identité et preuve indépendante qualifiées, rôles humains distincts si requis, canal de notification de test, comptes fictifs.
3. **Action(s) de l’acteur :** Déposer demande; vérifier preuve; approbateur distinct autorise; retirer facteur; tenter réutilisation; envoyer notification ou enregistrer échec; enrôler facteur neuf.
4. **Traitement / réponse système :** Refuse preuves faibles/auto-approbation; retire seulement facteur choisi après validation; rapporte échec notification, n’invente pas accusé réception.
5. **Résultat vérifiable :** Compte récupéré ou refusé; ancien facteur ne fonctionne plus; nouveau facteur si prévu; notification et statut séparés.
6. **Feedback / éléments visuels :** Observer interface accessible de récupération, messages de refus et de notification; ne pas montrer preuve sensible.

**Erreurs et branches à jouer :** Identité non vérifiée, même personne, canal absent, IdP indisponible, récupération rejouée.

**Preuves à conserver :** Approbations/horodatage, résultat test facteur, receipt de canal ou log d’échec, acteurs vérifiés.

**Limite propre au scénario :** Le canal nominal reçu n’est pas explicitement AC; démontrer uniquement ce qui est décidé et noter la lacune.

## J-08 — Décider et exercer un accès d’urgence si applicable

**Surface :** Workflow opérateur privilégié conditionnel

**Acteurs et permissions :** Décideur de risque; opérateur d’urgence; approbateur; propriétaire dépendance

**Capacités / stories :** CF-10 / US-012

**Implémentation / incréments proposés :** I03 — R12 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Incident/panne simulée, statut d’applicabilité US-012 non encore décidé.
2. **Préconditions et données :** Décision compétente motivée; dépendance d’urgence ciblée; preuve/rôles/canal; mandat environnement de test.
3. **Action(s) de l’acteur :** Établir N/A motivé ou activer parcours; si activé, présenter preuve, demander action limitée, journaliser et fermer accès.
4. **Traitement / réponse système :** Si non-applicable, expose décision documentée; si actif, refuse preuve/role/approbation insuffisants et journalise usage.
5. **Résultat vérifiable :** Décision N/A datée, ou opération d’urgence traçable et limitée; accès fermé après exercice.
6. **Feedback / éléments visuels :** Observer état conditionnel, banner d’urgence et retours; aucune interface créée supposée.

**Erreurs et branches à jouer :** Pas de décision → pas de démo de capacité active; secours lié à la dépendance, non indépendant; rôle absent → refus.

**Preuves à conserver :** Analyse risque, décision, trace de test, contrôle post-exercice.

**Limite propre au scénario :** Le test d’applicabilité est lui-même une sortie gouvernance, pas un fallback produit accepté.

## J-09 — Suspendre un compte et vérifier le prochain login

**Surface :** Administration IdP / compte synthétique

**Acteurs et permissions :** Opérateur autorisé; approbateur; sujet test

**Capacités / stories :** CF-11 / US-013

**Implémentation / incréments proposés :** I04 — R10 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Compte synthétique actif et nouvelle session possible.
2. **Préconditions et données :** Mandat précis, IdP test, compte unique, snapshot d’état et rollback.
3. **Action(s) de l’acteur :** Présenter ordre validé; suspendre; démarrer nouvelle authentification; constater refus; restaurer et vérifier état.
4. **Traitement / réponse système :** Applique changement seulement sur sujet autorisé; bloque nouveau login; ne prétend pas détruire toutes les sessions.
5. **Résultat vérifiable :** Tentative de nouveau login refusée; statut compte et restauration documentés.
6. **Feedback / éléments visuels :** Observer l’état UI si console sandboxée; aucune console interne n’est l’interface produit.

**Erreurs et branches à jouer :** Mauvais compte, ordre invalide, mutation non vérifiée ou rollback échoué → stop.

**Preuves à conserver :** IdP transaction id, test login avant/après, state snapshot et résultat rollback.

**Limite propre au scénario :** Les étapes d’accès existant et session ouverte vont au parcours J-10; aucune action hors compte test.

## J-10 — Mesurer le retrait par cible et refuser si une preuve manque

**Surface :** Sondes ressources / rapport opérateur

**Acteurs et permissions :** Opérateur de mesure; owner RP/API; utilisateur de test

**Capacités / stories :** CF-12; CF-13 / US-014; US-015; US-019

**Implémentation / incréments proposés :** I04 — R11 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Rôle attribué et sessions/jetons connues dans plusieurs cibles fictives.
2. **Préconditions et données :** Liste cible, horloges, protocole, sonde nouvelle/existante, seuil métier/absence de seuil, rollback.
3. **Action(s) de l’acteur :** Retirer rôle; mesurer sur chaque cible; sonder session existante/nouvelle; injecter une cible muette; tester action sensible si état inconnu.
4. **Traitement / réponse système :** Produit observations par cible; marque muette INCONNU; refuse décision sensible en état requis inconnu; sépare réussite de mesure et conformité.
5. **Résultat vérifiable :** Timestamps, dernier succès/premier refus par cible, cible inconnue; aucune agrégation non justifiée.
6. **Feedback / éléments visuels :** Observer rapport opérateur et affichage des états; pas écran public.

**Erreurs et branches à jouer :** Jeton/caches actifs, horloge divergente, cible muette, refus non stable; seuil métier absent.

**Preuves à conserver :** Raw probe expurgée, logs horloge, état avant/après, rapport et distinction PASS/INCONNU/BLOCKED.

**Limite propre au scénario :** US-015 observations, US-014 agrège. Une observation peut montrer un contrôle insuffisant plutôt qu’une capacité conforme.

## J-11 — Qualifier un incident puis acheminer au bon relais

**Surface :** Support utilisateur + triage opérateur

**Acteurs et permissions :** Utilisateur bloqué; opérateur support; responsable incident; relais habilité

**Capacités / stories :** CF-14; CF-16 / US-018; US-021

**Implémentation / incréments proposés :** I06 — R13 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Refus ou incident fictif; personne cherche de l’assistance.
2. **Préconditions et données :** Canal/owner/horaire défini; contacts habilités; règles d’expurgation; scénario tabletop autorisé.
3. **Action(s) de l’acteur :** Utilisateur consulte aide; transmet minimum; support qualifie gravité/cible; ouvre fiche expurgée; escalade au responsable; confirme réception si canal permet.
4. **Traitement / réponse système :** Fournit relais identifié; escalade l’incident au responsable; si aucun relais signale indisponibilité, sans divulguer ni confier à un acteur non autorisé.
5. **Résultat vérifiable :** Ticket fictif, destinataire/ownership, horaire, expurgation et accusé ou résultat indisponible.
6. **Feedback / éléments visuels :** Observer libellés français, voie d’aide accessible, message d’indisponibilité et confirmation; aucune promesse d’astreinte.

**Erreurs et branches à jouer :** Owner absent, secret dans ticket, mauvais destinataire, canal injoignable.

**Preuves à conserver :** Artefact tabletop, liste de rôles (non credentials), horaire et log expurgé de transfert.

**Limite propre au scénario :** Support désigne qui peut aider; incident décrit comment qualifier/traiter. Deux résultats ont des AC différents.

## J-12 — Restaurer un snapshot sans réactiver les accès retirés

**Surface :** Console/runbook de reprise isolée

**Acteurs et permissions :** Opérateur reprise; mainteneur; propriétaire identité

**Capacités / stories :** CF-15 / US-020

**Implémentation / incréments proposés :** I06 — R13 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Snapshot antérieur au retrait d’un utilisateur/rôle; environnement fermé.
2. **Préconditions et données :** Test restore autorisé et isolé; copie de source indépendante; retrait après snapshot daté; rollback/arrêt.
3. **Action(s) de l’acteur :** Restaurer; contrôler intégrité; comparer retraits dans source indépendante; réconcilier; vérifier refus avant toute ouverture.
4. **Traitement / réponse système :** N’ouvre pas si journal incomplet; réapplique retraits; rapporte état et anomalies sans usage production.
5. **Résultat vérifiable :** Compte/rôle demeure retiré après restore; preuve checksum et liste de rapprochement.
6. **Feedback / éléments visuels :** Observer états/rapport; interface runbook plutôt que UI utilisateur.

**Erreurs et branches à jouer :** Source de retrait absente/corrompue, integrity failed, accès réactivé → blocage et maintien isolé.

**Preuves à conserver :** Snapshot ID, hash, journal indépendant, diff d’état, approbation de réouverture/stop.

**Limite propre au scénario :** Tester au moins les états restore OK et retrait post-snapshot; répéter seulement selon protocole décidé.

## J-13 — Convenir des objectifs de service et rapporter le mesuré

**Surface :** Revue gouvernance / tableau de bord opérateur

**Acteurs et permissions :** Décideur métier; propriétaire critique; opérateur

**Capacités / stories :** CF-17 / US-022

**Implémentation / incréments proposés :** I06 — R13 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Fonction critique identifiée; données de mesure existent/partielles; seuil pas encore acté.
2. **Préconditions et données :** BIA/owner; définitions SLI/SLO/SLA/RTO/RPO et période à convenir; pas de valeurs inventées.
3. **Action(s) de l’acteur :** Choisir méthode, fenêtre, source et owner; examiner tendance; approuver seuil ou déclarer inconnu; publier conclusion.
4. **Traitement / réponse système :** Sépare observation et cible; sans seuil la conclusion reste INCONNUE et SLA non annoncé.
5. **Résultat vérifiable :** Document approuvé par fonction avec valeur/source ou champ explicitement inconnu; dashboard n’assimile pas SLI à SLA.
6. **Feedback / éléments visuels :** Observer labels/valeurs inconnues; lisibilité du tableau; aucun public claim avant décision.

**Erreurs et branches à jouer :** Source absente, seuil non approuvé, période incohérente → n’émet pas de garantie.

**Preuves à conserver :** Décision owner, données de mesure, formule, fenêtre et révision.

**Limite propre au scénario :** Décision humaine/commerciale, pas seulement tests instrumentations.

## J-14 — Minimiser les champs et acheminer une demande de personne

**Surface :** Parcours demande et workflow restreint

**Acteurs et permissions :** Personne concernée; réceptionniste; responsable de traitement

**Capacités / stories :** CF-19 / US-024

**Implémentation / incréments proposés :** I05 — R07 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Demande fictive reçue et formulaire/parcours produit identifié.
2. **Préconditions et données :** Rôle/canal et identité/périmètre policy; finalités et champs catalogués; responsable nommé.
3. **Action(s) de l’acteur :** Examiner formulaire champ par champ; éliminer champ inutile; soumettre demande; vérifier identité/compétence; transférer version minimale.
4. **Traitement / réponse système :** Supprime collecte inutile; ne révèle pas de données si destinataire ou identité n’est pas vérifié; route au responsable.
5. **Résultat vérifiable :** Matrice champs, payload minimal, destinataire compétent et trace expurgée.
6. **Feedback / éléments visuels :** Observer formulaires, erreurs, instructions en français; si pas d’UI, vérifier document et scénario manuel plutôt que simuler un écran.

**Erreurs et branches à jouer :** Mauvais rôle, identité incertaine, données trop larges, responsable absent.

**Preuves à conserver :** Capture expurgée, comparaison payload avant/après, revue du rôle et autorité.

**Limite propre au scénario :** Délais/base légale/droits n’inventent pas un nouveau produit; validation légale séparée.

## J-15 — Compléter un parcours avec clavier/technologie d’assistance

**Surface :** Interface utilisateur en navigateur/appareil

**Acteurs et permissions :** Utilisateur; testeur accessibilité; équipe produit

**Capacités / stories :** CF-20 / US-025

**Implémentation / incréments proposés :** I05 — R09 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Parcours critique et UI versionnée disponible.
2. **Préconditions et données :** Navigateurs/zoom/AT sélectionnés, scénario/objectif et consentement de participants si tests utilisateurs.
3. **Action(s) de l’acteur :** Utiliser login, action ou récupération au clavier/AT; naviguer erreurs; demander aide; poursuivre alternative sécurisée.
4. **Traitement / réponse système :** Expose ordre/focus/labels/erreurs et alternative; ne désactive pas contrôle essentiel.
5. **Résultat vérifiable :** Tâche terminée/échec décrit par version et dispositif; défauts priorisés, captures sans donnée sensible.
6. **Feedback / éléments visuels :** Contrôle visuel central: focus, texte, contraste, zoom, annonces screen-reader, langue et compréhension.

**Erreurs et branches à jouer :** Clavier bloqué, erreur non annoncée, assistance inaccessible, alternative plus faible.

**Preuves à conserver :** Rapport par scénario/navigateur/AT, captures/vidéo expurgée, issues et tests automatiques complémentaires.

**Limite propre au scénario :** Ne conclure à la conformité générale d’un essai partiel.

## J-16 — Fermer une session sur terminal partagé puis ouvrir le contexte suivant

**Surface :** Navigateur et terminal partagé

**Acteurs et permissions :** Premier utilisateur; second utilisateur; opérateur test

**Capacités / stories :** CF-07; CF-21 / US-008; US-026

**Implémentation / incréments proposés :** I02; I05 — R05; R09 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Premier utilisateur authentifié et contenu fictif présent; même terminal ensuite remis.
2. **Préconditions et données :** Deux comptes fictifs, terminal/browser/version, caches/dossiers distincts selon cas, mandat.
3. **Action(s) de l’acteur :** Logout; nouveau contexte; essayer back, URL, API, ancien cookie; connecter second sujet et vérifier absence de contenu.
4. **Traitement / réponse système :** Session/cookie local invalidés; deuxième contexte ne retrouve pas données/capacités du premier; signale limites IdP/autres RP.
5. **Résultat vérifiable :** Pas de contenu précédent, ancien cookie 401/refus; messages de portée logout visibles.
6. **Feedback / éléments visuels :** Observer retour navigateur, session storage/cache, UI de login; clavier/AT si parcours critique.

**Erreurs et branches à jouer :** bfcache, offline cache, sous-domaine, IdP encore authentifié; noter chaque limitation plutôt que prétendre logout global.

**Preuves à conserver :** Screen recording sans données sensibles, network response, cookie flags (valeur masquée), deux sujets et navigateur.

**Limite propre au scénario :** J-05 vérifie logout courant; ici test second utilisateur/privacy est l’objectif distinct.

## J-17 — Exporter sous mandat et réconcilier les éléments non portables

**Surface :** Workflow propriétaire/opérateur de sortie

**Acteurs et permissions :** Propriétaire service; opérateur mandaté; fournisseur

**Capacités / stories :** CF-22 / US-027

**Implémentation / incréments proposés :** I07 — R14 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Sortie projetée; export format/cible encore à approuver.
2. **Préconditions et données :** Mandat/allow-list, format/schema, destination sécurisée, mapping sujet/roles, disposition facteurs.
3. **Action(s) de l’acteur :** Produire export fictif; comparer allow-list; vérifier checksum; mapper identités et droits; lister réenrôlement; constater non mappés.
4. **Traitement / réponse système :** Refuse export non autorisé; signale les trous; ne marque pas sortie terminée avant réconciliation/ré-enrôlement.
5. **Résultat vérifiable :** Artefact expurgé, hash, manifeste, mapping signé et plan de facteurs/actions résiduels.
6. **Feedback / éléments visuels :** Observer rapport des champs et avertissement « non terminé »; pas écran public.

**Erreurs et branches à jouer :** Données non autorisées, schéma incompatible, identités ambiguës, facteur non portable; arrêt sans déclaration succès.

**Preuves à conserver :** Mandat, export hash, résultats diff, approbation mapping et liste de migration restante.

**Limite propre au scénario :** Exercice fictif, pas export données client.

## J-18 — Comparer les coûts avec hypothèses homogènes

**Surface :** Revue décideur budget

**Acteurs et permissions :** Décideur métier/budget; propriétaire de service

**Capacités / stories :** CF-23 / US-028

**Implémentation / incréments proposés :** I07 — R14 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Plusieurs options à comparer; tarifs/volumes potentiellement incomplets.
2. **Préconditions et données :** Horizon, volumes, fonctions et niveaux de service comparables; offres sourcées et datées.
3. **Action(s) de l’acteur :** Renseigner coûts directs/indirects; comparer options; revoir postes manquants; conclure avec approbation ou inconnu.
4. **Traitement / réponse système :** Calcule comparables; signale inconnues; ne transforme pas zéro manquant en 0 € ni budget approuvé.
5. **Résultat vérifiable :** Table de coûts et hypothèses datées; total marqué incomplet; approbation métier distincte.
6. **Feedback / éléments visuels :** Observer les hypothèses/manquants dans la feuille/rapport et éviter graphique qui masque inconnu.

**Erreurs et branches à jouer :** Offre expirée, volumes disparates, coûts migration/support/sortie manquants; conclusion bloquée.

**Preuves à conserver :** Sources datées, formules/versions, revue budget owner et compte-rendu.

**Limite propre au scénario :** Pas de prix ou de devis inventé.

## J-19 — Contrôler une livraison après changement de dépendance

**Surface :** Mainteneur / pipeline de livraison

**Acteurs et permissions :** Mainteneur; release owner

**Capacités / stories :** CF-24 / US-029

**Implémentation / incréments proposés :** E00 — R02 (non lancés).

**Déroulé de la démonstration**

1. **État initial :** Mise à jour dépendance proposée ou candidat build.
2. **Préconditions et données :** Lockfile, sources, CI déclenchée autorisée, tests pertinents et politique de patch/seuil.
3. **Action(s) de l’acteur :** Analyser version/licence/advisories; appliquer update; exécuter tests/inventaire; documenter exception si autorisée.
4. **Traitement / réponse système :** Lie versions et rapports au build; bloque élément selon seuil; rejoue et versionne les contrôles.
5. **Résultat vérifiable :** Build id, inventaire nouveau, tests rejoués, avis corrigé/exemption approuvée.
6. **Feedback / éléments visuels :** Observer statut CI et logs non secrets.

**Erreurs et branches à jouer :** Advisory non arbitré, source scanner indisponible, tests échoués: ne pas produire artefact release accepté.

**Preuves à conserver :** CI run, commit/build hash, lockfile diff, reports, approbation exception.

**Limite propre au scénario :** L’inventaire et le patch cycle sont démontrés; un scan unique ne prouve pas veille continue.

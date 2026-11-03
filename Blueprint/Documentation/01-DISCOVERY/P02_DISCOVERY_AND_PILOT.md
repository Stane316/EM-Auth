# P02 — Protocole de découverte et de pilote

**Identifiant :** DISC-P02-PLAN | **Version :** 1.0 | **Statut :** PROPOSED | **Date :** 2026-10-28  
**Objectif :** rendre les hypothèses commerciales et l’intégration vérifiables. **Périmètre :** préparation ; aucune prise de contact ou intervention réalisée. **Dépendance :** [étude marché](MARKET_AND_USE_CASES.md). **Décision :** DEC-06. **Vérifications restantes :** exécution volontaire avec consentement et autorisations.

## 1. Recrutement et éthique

Rechercher volontairement des organisations correspondant au segment recommandé, et un ou deux profils alternatifs (petite organisation déjà équipée et responsable d’infrastructure) afin de limiter le biais de sélection. Proposer des entretiens séparés avec décideur, administrateur, support et utilisateur ; diversifier activités, type d’application, environnement technique et niveau de compétence. Aucun client ou nombre représentatif n’est établi. Utiliser les contacts légitimes d’EM Consulting et les relais professionnels autorisés ; pas de collecte automatisée d’identifiants ni de prospection non conforme.

Expliquer l’objectif, durée et traitement des notes ; collecter le minimum, ne demander ni mot de passe, ni OTP, ni jeton, ni données d’employés, ni capture de données métier. Déterminer au préalable le fondement et les modalités applicables avec les responsables concernés ; pseudonymisation ne signifie pas anonymisation. Les conclusions d’un petit échantillon qualitatif ne se généralisent pas statistiquement.

## 2. Guide d’entretien — questions ouvertes

**Direction :** quelles applications seraient les plus gênantes si l’accès était détourné ou indisponible ? Quels incidents ou difficultés d’accès récents pouvez-vous décrire sans informations sensibles ? Comment décidez-vous d’une dépense de sécurité ? Quels outils/services sont déjà payés ? Qu’est-ce qui justifierait une nouvelle dépense ?

**Informatique et intégration :** quelles applications, versions, modes de connexion et fournisseurs d’identité existent ? Qui contrôle leur configuration ? Y a-t-il OIDC, SAML ou une API documentée ? Existe-t-il des connexions directes ou comptes locaux ? Comment déconnecter, désactiver et restaurer ? Quelle infrastructure et quel prestataire gèrent les mises à jour ?

**Support/sécurité :** que se passe-t-il en cas de perte d’appareil ou de départ d’un salarié ? Qui vérifie l’identité ? Quels incidents, délais et volumes de tickets sont disponibles sans identifier les victimes ? Quelles sont les conséquences d’une panne d’authentification ?

**Utilisateurs :** raconter une dernière connexion difficile, un changement d’appareil ou une perte d’accès ; quels téléphones, navigateurs ou postes partagés sont utilisés ? Observer si l’utilisateur comprend les étapes sans demander d’identifiants ou capturer l’écran de données réelles.

**Concurrence et achat :** quelle fonctionnalité existante résout déjà le problème ? Quelles lacunes de service ou d’intégration justifient un produit supplémentaire ? Quels coûts actuels et fourchettes de dépense le répondant peut-il documenter volontairement ? Ne pas convertir une préférence déclarée en intention d’achat.

## 3. Inventaire d’intégration — modèle

| Champ | Donnée à relever ; état initial |
|---|---|
| Organisation / responsable / autorisation | Non identifiés ; périmètre et consentements à documenter. |
| Application / version / environnement | Non connus ; distinguer test et production. |
| Ressource et criticité | Description minimale, impact d’un accès frauduleux ou d’une panne. |
| IdP / annuaire / abonnement | Version, fournisseur, responsabilités, licences et coûts déjà payés. |
| Support OIDC/SAML | Source officielle et version ; direction de la fédération ; aucun protocole supposé. |
| Accès direct / comptes de secours | Interfaces, comptes locaux, réseau, mesures anti-contournement et retour arrière. |
| Sessions et désactivation | Durées existantes, déconnexion, sessions indépendantes et effet mesurable par application. |
| Parc utilisateurs et appareils | Effectifs et navigateurs vérifiés, capacités, connexion, usage partagé ; données agrégées lorsque possible. |
| Récupération/support | Qui vérifie l’identité et révoque, procédure d’escalade, preuves et temps observables. |
| Données et hébergement | Types et emplacement des données d’identité et journaux, transferts et acteurs ; revue P03 avant données réelles. |

## 4. Scénarios d’évaluation et mesures

**A — Étude documentaire :** recueillir uniquement documentation et informations non sensibles ; comparer à l’IdP existant. **B — Laboratoire synthétique :** application web de démonstration et IdP de test isolés, données fictives ; répéter connexion, désactivation, récupération et contournement dans un périmètre contrôlé. **C — Pilote volontaire :** uniquement avec autorisations et revue de confidentialité, sécurité et exploitation ; ce n’est pas encore planifié ni exécuté.

Préparer un journal d’essais : date, opérateur, version, préconditions, étapes, résultat attendu/observé, logs expurgés, anomalies et décision. Ne jamais consigner des secrets ou des jetons. Mesurer si possible :

| Mesure | Définition | Interprétation |
|---|---|---|
| Enrôlement | Réussites / tentatives commencées ; durée médiane et distribution | Spécifier base, période et population ; la réussite ne prouve pas la sécurité. |
| Accès normal | Réussites / essais sur appareils documentés | Inclure échecs réseau et authentificateurs ; pas de généralisation sans échantillon. |
| Désactivation | Temps entre demande autorisée et impossibilité de nouvelle connexion, puis durée d’accès d’une session applicative existante | Mesurer séparément IdP et application ; aucune révocation immédiate présumée. |
| Récupération | Nombre de demandes, durée, étapes d’identification et issues | Vérifier tentatives frauduleuses simulées ; ne pas affaiblir la politique pour améliorer le taux. |
| Coûts | Temps d’intégration et support, équipement, licences et infrastructure | Documenter coûts déjà payés versus additionnels ; aucune valeur fixée ici. |

**Arrêt immédiat d’un essai réel :** accès à données hors périmètre, secrets exposés, privilèges non autorisés, risque d’interruption non prévu, défaut de contournement critique ou retrait de l’autorisation. Suspendre, préserver les éléments sans secrets et suivre le plan d’incident convenu.

## 5. Passer de l’hypothèse à la décision

Collecter observations et contradictions, noter la source et la date, comparer les cas A–F et la baseline native ; réviser DEC-06 si MH-01–05 échouent. Le directeur appréciera la proposition globale en fin de programme. Un utilisateur intéressé, un test de laboratoire ou un protocole théoriquement supporté ne suffisent pas à établir une valeur commerciale ou une intégration de production.

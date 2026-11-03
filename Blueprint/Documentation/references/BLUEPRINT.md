# EM AUTH
## Blueprint définitif de cadrage, de recherche et d’ingénierie

**Version :** 1.0 — Blueprint directeur  
**Statut :** Cadre de référence à utiliser pour les recherches et les décisions d’ingénierie  
**Organisation porteuse :** EM Consulting Bénin  
**Nature du document :** Document directeur produit, sécurité, architecture et ingénierie  
**Périmètre :** De la définition du produit à la préparation de sa conception, de son implémentation, de sa validation et de son exploitation.

---

# 1. Objet et finalité du blueprint

## 1.1. Objet

Ce document définit le cadre de travail nécessaire à la conception d’EM AUTH, une plateforme de gestion de l’authentification et des accès destinée à sécuriser l’accès aux applications critiques et aux ressources sensibles des organisations.

Il fixe :

- la vision et le positionnement du produit ;
- les problèmes à résoudre et les catégories d’utilisateurs ;
- les frontières fonctionnelles et les responsabilités de sécurité ;
- les scénarios de solution à étudier ;
- les exigences de sécurité, d’expérience utilisateur et d’exploitation ;
- la méthode de recherche et de prise de décision ;
- les phases de production des documents d’ingénierie ;
- les livrables, critères de validation et règles de traçabilité ;
- les conditions permettant de passer de l’étude à l’implémentation.

Ce blueprint est le document directeur du projet. Les documents produits ultérieurement devront le préciser, le compléter ou enregistrer explicitement les décisions qui modifient ses orientations.

## 1.2. Objectif final

L’objectif n’est pas de produire immédiatement du code ou de sélectionner une technologie populaire.

L’objectif est d’obtenir un dossier d’ingénierie suffisamment cohérent pour qu’une équipe humaine ou une IA de développement puisse concevoir et implémenter EM AUTH sans devoir inventer des décisions métier, interpréter arbitrairement les règles de sécurité ou combler des lacunes fondamentales.

À terme, ce dossier devra permettre de répondre précisément aux questions suivantes :

1. Quel problème EM AUTH résout-il en priorité ?
2. Pour quel premier segment de clients et quel cas d’usage ?
3. Quelles applications et quels protocoles peut-il protéger ?
4. Quelles responsabilités assume-t-il, et lesquelles restent aux systèmes intégrés ?
5. Quelle architecture répond le mieux aux besoins établis ?
6. Comment les identités, les authentificateurs, les sessions et les accès sont-ils gérés ?
7. Comment démontrer que les mécanismes de sécurité fonctionnent ?
8. Comment déployer, exploiter, superviser et maintenir la solution ?
9. Comment mesurer sa viabilité économique et son adoption ?
10. Comment la faire évoluer vers une plateforme régionale sans surcharger la première version ?

---

# 2. Source de vérité et statut des informations

## 2.1. Déclarations confirmées par le directeur

Les éléments suivants constituent les orientations métier confirmées à ce stade.

### D-01 — Positionnement du produit

EM AUTH est une plateforme de gestion de l’authentification et des accès, accompagnée de services d’intégration et d’accompagnement.

Ce n’est pas simplement un générateur de codes temporaires.

### D-02 — Problème à résoudre

La plateforme doit sécuriser l’accès aux applications critiques et aux ressources sensibles ou stratégiques.

### D-03 — Données métier

EM AUTH n’a pas nécessairement besoin de stocker les données métier des applications protégées.

Il ne remplace pas :

- le chiffrement des données ;
- les sauvegardes ;
- un système de prévention des fuites de données (DLP).

### D-04 — Diversité des clients

Les catégories de clients envisagées comprennent :

- les PME et petites organisations ;
- les entreprises intermédiaires ;
- les banques et grands groupes ;
- les administrations ;
- les clients ayant besoin de services d’intégration et d’accompagnement.

### D-05 — Sécurité proportionnée aux risques

Le niveau de protection doit être adapté à la criticité de l’application, de la ressource et de l’opération. Un niveau unique ne doit pas être imposé indistinctement à tous les utilisateurs et à tous les contextes.

### D-06 — Expérience utilisateur

Le produit doit maximiser la sécurité tout en limitant les frictions, en tenant compte notamment :

- de la diversité des smartphones ;
- des connexions parfois instables ;
- des équipements partagés ;
- des niveaux variables de maîtrise numérique.

### D-07 — Vision à long terme

La trajectoire envisagée va d’un produit d’authentification forte vers une plateforme régionale de confiance numérique et de gestion des identités et des accès, conçue au Bénin, commercialisée d’abord auprès des entreprises, puis étendue progressivement à d’autres catégories d’organisations et à d’autres marchés africains.

### D-08 — Priorité stratégique

La réussite dépend de la sécurité, de l’interopérabilité, de la viabilité économique et de la capacité à devenir une solution durablement utile.

Le nombre de fonctionnalités n’est pas une mesure suffisante du succès.

## 2.2. Éléments non confirmés

Les éléments suivants ne doivent pas être considérés comme acquis :

- l’existence d’un client pilote ;
- l’existence d’une infrastructure informatique déjà disponible ;
- le choix d’un fournisseur d’identité ;
- le choix d’une technologie de développement ;
- le choix d’un fournisseur cloud ;
- le choix d’un modèle SaaS, auto-hébergé ou hybride ;
- la prise en charge native de tous les protocoles envisagés ;
- le périmètre exact de la gestion des identités et des autorisations ;
- le budget, les délais et la taille de l’équipe ;
- les exigences réglementaires précises applicables à chaque futur marché ;
- la disponibilité d’un annuaire d’entreprise ou d’un système d’identité existant ;
- la nécessité d’une authentification fonctionnant sans connexion Internet.

Ces points devront être recherchés, documentés ou soumis à validation.

## 2.3. Convention de qualification

Chaque information importante des documents futurs devra être identifiée, selon le cas, comme :

- **Fait confirmé** : information issue d’une source fiable ou décision validée.
- **Hypothèse** : proposition à vérifier.
- **Inconnue** : information nécessaire mais indisponible.
- **Recommandation** : orientation proposée, avec justification.
- **Décision à valider** : choix exigeant l’accord du responsable habilité.
- **Décision validée** : choix approuvé et enregistré.
- **Exigence** : comportement ou propriété que la solution devra respecter.
- **Risque** : événement susceptible de compromettre le projet ou le produit.

Aucune hypothèse ne devra être transformée silencieusement en exigence ou en décision.

---

# 3. Vision produit et positionnement

## 3.1. Vision

EM AUTH ambitionne de fournir aux organisations une solution de confiance pour contrôler et sécuriser l’accès à leurs applications et ressources numériques, avec des mécanismes d’authentification adaptés aux risques, une intégration progressive à leur environnement informatique et un coût d’exploitation soutenable.

La plateforme doit pouvoir répondre à des environnements très différents sans supposer qu’ils possèdent tous la même infrastructure, les mêmes compétences techniques ou les mêmes ressources financières.

## 3.2. Proposition de valeur

La proposition de valeur à étudier repose sur cinq axes.

**Sécurité adaptée au contexte.** Les règles d’authentification et de contrôle d’accès doivent tenir compte de la sensibilité de la ressource, du type d’utilisateur et des risques pertinents.

**Intégration aux systèmes existants.** EM AUTH doit pouvoir s’insérer dans des environnements informatiques hétérogènes sans imposer systématiquement leur remplacement.

**Accessibilité opérationnelle.** Les mécanismes doivent rester utilisables dans des conditions de connectivité, d’équipement et de maîtrise numérique variables.

**Maîtrise des coûts.** Les choix techniques et les offres commerciales doivent prendre en compte le coût total de possession, notamment l’hébergement, les licences, les opérations, l’assistance et les intégrations.

**Évolution progressive.** L’architecture doit permettre une extension future sans obliger le premier produit à implémenter toutes les fonctionnalités d’une plateforme IAM complète.

Ces axes constituent la vision stratégique. Leur traduction en avantages mesurables devra être validée par la recherche et par les essais avec des utilisateurs.

## 3.3. Ce qu’EM AUTH ne doit pas prétendre être

Le positionnement devra éviter les confusions suivantes :

- une application limitée à la génération de codes OTP ;
- un remplacement universel de tous les annuaires et fournisseurs d’identité ;
- une solution qui rend automatiquement toute application sécurisée ;
- un système de chiffrement général des données métier ;
- un mécanisme de sauvegarde ou de reprise d’activité de toutes les applications clientes ;
- un système DLP ;
- une plateforme qui garantit l’absence de compromission ;
- une solution dont les fonctions futures seraient toutes incluses dès le lancement.

EM AUTH peut contribuer à la sécurité globale d’un environnement, mais il ne peut pas garantir à lui seul la sécurité de systèmes qui restent sous la responsabilité du client.

---

# 4. Définition du problème et des utilisateurs

## 4.1. Problème central

Les organisations doivent protéger des accès numériques dont la criticité varie, alors que leurs systèmes, leurs utilisateurs, leurs moyens techniques et leurs capacités d’exploitation sont hétérogènes.

Le problème à résoudre n’est donc pas seulement l’absence d’un second facteur d’authentification.

Il comprend potentiellement :

- des mécanismes d’authentification insuffisants ;
- une gestion incohérente des méthodes d’authentification ;
- une difficulté à appliquer des règles adaptées à chaque application ;
- une gestion insuffisante du cycle de vie des authentificateurs ;
- des intégrations complexes ;
- des difficultés de révocation des accès ;
- une dépendance à des méthodes vulnérables à l’hameçonnage ;
- une expérience utilisateur trop contraignante ;
- des coûts d’intégration et d’exploitation trop élevés.

La présence et l’importance de chaque problème devront être vérifiées auprès des premiers clients cibles.

## 4.2. Ressources potentiellement protégées

Le directeur a identifié les catégories suivantes.

| Catégorie | Exemples de ressources | Enjeux à étudier |
|---|---|---|
| Finance | Applications bancaires, financières et de paiement | Usurpation, transactions, accès privilégiés |
| Infrastructure | Serveurs, VPN, consoles cloud, comptes administrateurs | Compromission à fort impact |
| Gestion d’entreprise | ERP, comptabilité, trésorerie, achats | Confidentialité et intégrité |
| Collaboration | Messagerie professionnelle et outils collaboratifs | Vol de comptes, fraude et propagation |
| Ressources humaines | RH, paie, gestion du personnel | Données personnelles et fraude |
| Écosystème externe | Portails clients, fournisseurs et partenaires | Accès externes, isolation et fédération |
| Éducation et administration | Plateformes pédagogiques et administratives | Diversité des utilisateurs et des systèmes |
| Applications métier | Applications moins sensibles | Proportionnalité des contrôles |

Cette liste représente un univers de marché potentiel. Elle ne constitue ni une liste d’intégrations déjà disponibles, ni le périmètre obligatoire du MVP.

## 4.3. Catégories d’utilisateurs

Les recherches devront au minimum examiner les rôles suivants :

- utilisateur final ;
- administrateur de l’organisation cliente ;
- administrateur de sécurité ;
- opérateur d’EM AUTH ;
- intégrateur ou prestataire technique ;
- responsable informatique ou RSSI ;
- responsable métier autorisant les politiques d’accès ;
- utilisateur externe, partenaire ou fournisseur ;
- équipe d’assistance et de récupération de compte.

Ces rôles sont des candidats à analyser. Leur séparation effective dépendra du modèle de produit, du modèle de déploiement et des besoins du pilote.

## 4.4. Personas et tâches

Les recherches devront produire des profils basés sur des besoins observés, et non sur des suppositions.

Pour chaque profil, il faudra documenter :

- ses objectifs ;
- ses systèmes actuels ;
- ses contraintes matérielles et réseau ;
- ses compétences techniques ;
- les risques liés à ses activités ;
- les opérations qu’il doit accomplir ;
- les erreurs probables ;
- les mécanismes de récupération nécessaires ;
- ses besoins d’assistance ;
- ses critères d’acceptation.

---

# 5. Périmètre fonctionnel et frontières de responsabilité

## 5.1. Les quatre domaines à distinguer

L’architecture devra distinguer clairement quatre domaines.

### A. Authentification

L’authentification permet d’établir qu’un utilisateur ou un acteur contrôle un ou plusieurs authentificateurs reconnus.

Ce domaine peut inclure, selon le périmètre validé :

- la vérification d’identifiants ;
- la validation d’un second facteur ;
- les passkeys et WebAuthn ;
- les clés de sécurité ;
- les méthodes OTP ;
- les défis d’authentification ;
- les politiques d’authentification ;
- la réauthentification pour les opérations sensibles.

### B. Gestion des identités

La gestion des identités couvre le cycle de vie des identités numériques et leurs relations avec les organisations.

Elle peut inclure :

- la création ou la synchronisation des identités ;
- l’association à une organisation ;
- l’activation et la désactivation ;
- la gestion des attributs ;
- les invitations ;
- la suppression logique ou la conservation selon les obligations applicables ;
- le provisionnement et le déprovisionnement.

Le niveau de prise en charge native par EM AUTH reste à déterminer.

### C. Fédération des identités et gestion des sessions

La fédération permet à des systèmes de s’appuyer sur un mécanisme d’identité commun au moyen de protocoles et de relations de confiance.

La gestion des sessions couvre notamment :

- l’établissement de session ;
- la validation des jetons ;
- le renouvellement ;
- l’expiration ;
- la révocation ;
- la déconnexion ;
- la réauthentification ;
- les événements de sécurité.

Les protocoles prioritaires et les limites d’intégration devront être déterminés par les recherches.

### D. Autorisation et contrôle d’accès

L’autorisation détermine ce qu’une identité authentifiée peut faire sur une ressource.

Elle peut s’appuyer sur des rôles, des attributs, des règles métier, des permissions ou des politiques propres à l’application.

Une authentification forte ne garantit pas que l’utilisateur a le droit d’effectuer une opération.

Le projet devra décider explicitement si EM AUTH :

1. authentifie seulement et transmet une identité fiable ;
2. centralise aussi certaines politiques d’accès ;
3. fournit un moteur d’autorisation ;
4. délègue l’autorisation métier aux applications clientes ;
5. combine ces approches selon les cas.

Il ne faut pas assimiler ces choix à une seule fonctionnalité.

## 5.2. Matrice provisoire des responsabilités

| Domaine | Responsabilité potentielle d’EM AUTH | Responsabilité restant potentiellement au client |
|---|---|---|
| Authentification | Politiques, vérification, méthodes prises en charge | Configuration et exigences métier |
| Identités | Référentiel ou synchronisation selon le modèle retenu | Qualité des données et décisions RH/métier |
| Fédération | Émission ou validation de jetons, intégrations supportées | Configuration correcte des applications |
| Autorisation | Politiques communes si cette fonction est retenue | Permissions propres aux applications |
| Sessions | Règles de session du périmètre contrôlé | Sessions indépendantes non intégrées |
| Données métier | Éviter leur collecte inutile | Protection, sauvegarde et conservation |
| Infrastructure cliente | Interfaces d’intégration et recommandations | Sécurité des systèmes non administrés par EM AUTH |
| Exploitation | Services prévus par l’offre retenue | Responsabilités définies dans le contrat |
| Incident de sécurité | Détection et réponse dans le périmètre contrôlé | Coordination et réponse sur les systèmes du client |

Cette matrice devra être transformée en matrice de responsabilités contractuelle et technique après le choix du modèle de déploiement.

## 5.3. Principe de minimisation des données

EM AUTH ne devra collecter et conserver que les données nécessaires à ses fonctions.

Les recherches devront déterminer :

- les attributs d’identité indispensables ;
- les métadonnées d’authentification ;
- les événements à journaliser ;
- les données de diagnostic ;
- les données personnelles associées aux utilisateurs ;
- les durées de conservation ;
- les mécanismes d’export, de rectification et de suppression ;
- les données pouvant être exclues des journaux.

Les mots de passe, secrets d’authentification, jetons sensibles et données de récupération devront faire l’objet de contrôles spécifiques. Ils ne devront jamais être exposés dans des journaux ordinaires.

---

# 6. Scénarios de solution à comparer

Aucun scénario ne doit être retenu avant l’analyse des besoins réels et des environnements d’intégration.

## 6.1. Scénario A — Renforcement des applications existantes

EM AUTH ajoute des mécanismes d’authentification forte à des applications existantes, au moyen d’intégrations spécifiques ou de composants compatibles.

**Avantages possibles :**

- périmètre initial limité ;
- possibilité de traiter un problème précis ;
- réduction du besoin de remplacer l’infrastructure existante.

**Limites et risques :**

- multiplication des intégrations ;
- maintien de mécanismes d’identité différents ;
- complexité des mises à jour ;
- dépendance aux capacités des applications ;
- difficulté à centraliser les politiques et les sessions.

**À vérifier :** les applications ciblées disposent-elles d’interfaces ou de points d’intégration adaptés ?

## 6.2. Scénario B — Service central d’authentification

EM AUTH fournit un service central auquel plusieurs applications délèguent l’authentification.

**Avantages possibles :**

- centralisation de certaines politiques ;
- expérience plus cohérente ;
- gouvernance et journalisation potentiellement unifiées ;
- évolution progressive vers la fédération.

**Limites et risques :**

- impact d’une indisponibilité centrale ;
- importance élevée de la sécurité du service ;
- complexité des protocoles et des relations de confiance ;
- migration des applications ;
- exigences de continuité et de récupération.

**À vérifier :** les applications peuvent-elles déléguer l’authentification et quels protocoles prennent-elles en charge ?

## 6.3. Scénario C — Intégration ou extension d’un fournisseur d’identité existant

EM AUTH s’appuie sur une infrastructure d’identité déjà disponible, qu’elle soit gérée par le client, par un tiers ou par un logiciel libre.

**Avantages possibles :**

- réutilisation de capacités existantes ;
- réduction du développement de fonctions standards ;
- possibilité de concentrer l’effort sur l’intégration, les politiques et l’expérience locale.

**Limites et risques :**

- dépendance à la solution sous-jacente ;
- limitations fonctionnelles ou de licence ;
- contraintes d’exploitation ;
- difficulté à différencier le produit ;
- nécessité d’évaluer la sécurité réelle de la configuration.

**À vérifier :** quels éléments devraient appartenir au produit EM AUTH, et lesquels pourraient être fournis par une solution existante ?

## 6.4. Scénario D — Plateforme d’identité et d’accès plus complète

EM AUTH prend en charge, au-delà de l’authentification, une partie importante de la gestion des identités, de la fédération, des politiques et éventuellement des autorisations.

**Avantages possibles :**

- cohérence fonctionnelle ;
- contrôle accru de l’expérience ;
- potentiel d’évolution à long terme.

**Limites et risques :**

- coût de développement et de maintenance élevé ;
- surface d’attaque plus large ;
- exigences d’exploitation plus importantes ;
- complexité du produit ;
- risque de retarder la mise sur le marché.

**À vérifier :** quelles capacités sont réellement nécessaires pour obtenir un avantage commercial défendable ?

## 6.5. Scénario E — Offre hybride

EM AUTH combine un service central, des composants ou connecteurs déployés chez le client et des intégrations à des solutions existantes.

**Avantages possibles :**

- adaptation à plusieurs environnements ;
- possibilité de réduire certaines dépendances réseau ;
- souplesse pour des clients aux contraintes différentes.

**Limites et risques :**

- architecture distribuée plus complexe ;
- gestion des versions et des secrets ;
- supervision plus difficile ;
- responsabilité opérationnelle plus délicate ;
- coût de support plus élevé.

**À vérifier :** le marché et les cas d’usage justifient-ils cette complexité dès le lancement ?

## 6.6. Critères de comparaison

Les scénarios seront évalués à partir d’une grille commune.

| Critère | Question de recherche |
|---|---|
| Adéquation métier | Le scénario résout-il le premier problème client ? |
| Sécurité | Permet-il d’atteindre le niveau de protection requis ? |
| Intégration | Quels protocoles et systèmes sont réellement compatibles ? |
| Disponibilité | Quel est l’impact d’une panne ? |
| Connectivité | Quelles fonctions dépendent du réseau ? |
| Coût total | Quel coût de développement et d’exploitation ? |
| Maintenabilité | Qui assure les mises à jour et le support ? |
| Interopérabilité | Le produit peut-il s’intégrer à différents environnements ? |
| Confidentialité | Quelles données sont collectées et où sont-elles traitées ? |
| Évolutivité | Le scénario permet-il une progression maîtrisée ? |
| Viabilité commerciale | Peut-il être vendu et supporté avec les ressources disponibles ? |
| Réversibilité | Peut-on changer de fournisseur ou de composant sans refonte complète ? |

La comparaison devra préciser les preuves disponibles, les inconnues et les compromis. Aucun score global ne devra masquer une faiblesse critique de sécurité.

---

# 7. Méthodes d’authentification à étudier

Les méthodes ne doivent pas être choisies uniquement selon leur popularité ou leur facilité de démonstration.

Elles devront être évaluées selon leur niveau de sécurité, leur résistance à l’hameçonnage, leurs coûts, leur compatibilité, leur utilisabilité et leurs possibilités de récupération.

## 7.1. Méthodes candidates

### Mots de passe

Étudier leur éventuel rôle dans les parcours d’authentification, les exigences de stockage sécurisé, la limitation des tentatives, la détection des compromissions et les mécanismes de récupération.

### OTP par application

Étudier les codes temporaires générés localement, notamment leur usage possible lorsque la connectivité est limitée.

Les limites liées au hameçonnage, au transfert de code et à la compromission du terminal devront être explicites.

### OTP par SMS ou autres canaux

Étudier les contraintes de distribution, de couverture, de coût, de dépendance à l’opérateur et les risques liés au détournement de numéro ou à l’interception.

Aucun canal ne doit être considéré comme universellement fiable.

### Notifications push

Évaluer les risques de fatigue MFA, les mécanismes de confirmation, la dépendance réseau, la sécurité de l’application et les modalités de récupération.

### Passkeys, WebAuthn et FIDO2

Étudier les possibilités d’authentification résistante à l’hameçonnage, la compatibilité des appareils, la gestion des clés et la récupération en cas de perte.

### Clés de sécurité matérielles

Évaluer leur intérêt pour les administrateurs, les comptes à privilèges et les environnements exigeant une résistance renforcée à l’hameçonnage.

### Certificats et authentification machine

Étudier leur pertinence pour les comptes de service, les intégrations techniques et certains accès d’infrastructure.

### Authentification sans mot de passe

Évaluer les parcours possibles, les dépendances techniques, les mécanismes de récupération et les contraintes opérationnelles.

### Authentification adaptative

Étudier l’ajustement des exigences selon le contexte, à condition que les signaux soient pertinents, proportionnés et suffisamment fiables.

L’authentification adaptative ne remplace pas les méthodes résistantes à l’hameçonnage. Elle peut les compléter.

## 7.2. Grille d’évaluation des méthodes

Chaque méthode devra être étudiée selon :

- la résistance à l’hameçonnage ;
- la résistance au rejeu ;
- la résistance à l’usurpation de numéro ou de terminal ;
- la dépendance à Internet ;
- les coûts directs et indirects ;
- la compatibilité mobile et navigateur ;
- la simplicité d’enrôlement ;
- la récupération en cas de perte ;
- la possibilité d’utiliser des appareils partagés ;
- les risques de compromission du terminal ;
- les exigences d’assistance ;
- l’accessibilité ;
- les exigences d’audit ;
- la compatibilité avec les applications ciblées.

Le résultat attendu est une matrice de décision, pas une liste de fonctionnalités à implémenter automatiquement.

---

# 8. Modèle de sécurité et gestion des risques

## 8.1. Principes directeurs

L’architecture devra s’appuyer sur les principes suivants :

1. Défense en profondeur.
2. Moindre privilège.
3. Vérification explicite des identités et des contextes pertinents.
4. Séparation des rôles et des responsabilités.
5. Minimisation des données.
6. Sécurisation des secrets.
7. Traçabilité des opérations sensibles.
8. Révocation effective des accès compromis.
9. Résistance aux défaillances et aux erreurs de configuration.
10. Sécurité intégrée au cycle de développement.
11. Réduction de l’impact d’une compromission.
12. Possibilité de démontrer les propriétés de sécurité par des tests et des preuves.

## 8.2. Modèle de menace

Le modèle de menace devra être construit à partir des flux, des actifs, des frontières de confiance et des scénarios de déploiement réels.

Il devra au minimum examiner les menaces suivantes :

- vol ou hameçonnage des identifiants ;
- hameçonnage avancé avec interception de session ;
- rejeu de jetons ou de preuves d’authentification ;
- vol de session ;
- compromission d’un terminal ;
- attaques par force brute et bourrage d’identifiants ;
- abus des mécanismes de récupération ;
- fatigue liée aux notifications MFA ;
- compromission d’un administrateur ;
- escalade de privilèges ;
- isolation insuffisante entre organisations ;
- mauvaise configuration des applications intégrées ;
- vol ou fuite de secrets ;
- compromission de la chaîne de dépendances ;
- déni de service ;
- abus des interfaces d’administration ;
- erreurs de journalisation exposant des secrets ;
- défaillance d’un fournisseur externe ;
- erreurs humaines lors de l’intégration ;
- perte de connectivité ;
- défaillance du service central ;
- utilisation abusive par un opérateur interne.

Les scénarios seront classés selon leur vraisemblance, leur impact, les actifs touchés, les contrôles existants, le risque résiduel et les preuves nécessaires.

## 8.3. Actifs critiques à identifier

La liste devra être complétée selon l’architecture retenue.

Elle inclura potentiellement :

- les clés cryptographiques ;
- les secrets d’authentification ;
- les bases de données d’identités ;
- les configurations des organisations ;
- les politiques d’authentification ;
- les jetons et sessions ;
- les clés de signature ;
- les comptes administrateurs ;
- les mécanismes de récupération ;
- les journaux de sécurité ;
- les sauvegardes ;
- les configurations d’intégration ;
- les canaux de communication entre composants.

## 8.4. Gestion des niveaux de protection

La criticité devra être définie selon des critères documentés, par exemple :

- impact d’un accès non autorisé ;
- sensibilité des données ;
- privilèges de l’utilisateur ;
- impact d’une opération ;
- exposition externe ;
- possibilité de fraude ;
- capacité de récupération ;
- obligations contractuelles ou réglementaires applicables.

Une classification provisoire à plusieurs niveaux pourra être étudiée, mais elle ne doit pas être considérée comme déjà approuvée.

La recherche devra déterminer :

- qui attribue la criticité ;
- comment elle est révisée ;
- quelles méthodes sont permises à chaque niveau ;
- si certaines opérations exigent une réauthentification ;
- comment empêcher une baisse de niveau non autorisée ;
- comment auditer les exceptions ;
- comment éviter que des règles adaptatives réduisent excessivement la protection.

## 8.5. Gestion du cycle de vie

Les scénarios suivants devront être spécifiés :

1. Création d’une identité ou association d’une identité existante.
2. Vérification de l’identité selon le contexte.
3. Enrôlement d’un authentificateur.
4. Activation et confirmation.
5. Utilisation normale.
6. Ajout ou remplacement d’un authentificateur.
7. Perte ou vol d’un terminal.
8. Réinitialisation et récupération.
9. Révocation d’un authentificateur.
10. Désactivation d’un utilisateur.
11. Révocation des sessions et des jetons.
12. Départ d’un collaborateur.
13. Incident affectant une organisation.
14. Récupération administrative exceptionnelle.

Les parcours de récupération devront recevoir le même niveau d’attention que les parcours d’authentification. Un mécanisme fort peut être contourné si la récupération est plus faible.

---

# 9. Expérience utilisateur et contraintes locales

## 9.1. Principes UX

L’expérience devra rendre les mécanismes de sécurité compréhensibles sans affaiblir les contrôles.

Les principes à étudier sont :

- parcours courts et explicites ;
- messages d’erreur compréhensibles ;
- instructions adaptées au niveau de l’utilisateur ;
- prévention des erreurs de manipulation ;
- récupération encadrée ;
- compatibilité avec différents appareils ;
- accessibilité ;
- transparence sur les opérations sensibles ;
- absence de collecte superflue ;
- possibilité de diagnostiquer les problèmes sans exposer de secrets.

## 9.2. Connectivité instable

Les recherches devront distinguer les fonctions qui peuvent fonctionner localement de celles qui nécessitent un service distant.

Il faudra déterminer :

- quelles étapes exigent une connexion ;
- quelles méthodes peuvent fonctionner sans réseau au moment de la vérification ;
- quelles opérations restent impossibles hors ligne ;
- comment traiter une perte de connexion pendant un parcours ;
- comment éviter qu’un mode dégradé contourne les contrôles de sécurité ;
- comment informer l’utilisateur d’une indisponibilité.

L’authentification hors ligne ne doit pas être promise avant que ses risques et son fonctionnement aient été démontrés.

## 9.3. Équipements partagés

Les scénarios de postes et de smartphones partagés devront inclure :

- la protection contre l’exposition des sessions ;
- la déconnexion ;
- la suppression des données locales sensibles ;
- les risques liés aux notifications visibles ;
- la séparation des utilisateurs ;
- la gestion des appareils perdus ou réutilisés ;
- les limites des mécanismes de mémorisation ;
- la prévention des erreurs d’association entre identité et terminal.

## 9.4. Accessibilité et diversité des appareils

Les tests devront examiner notamment :

- les tailles d’écran ;
- les navigateurs courants ;
- les appareils anciens encore utilisés ;
- les performances ;
- les lecteurs d’écran ;
- la navigation au clavier ;
- la lisibilité des messages ;
- la compréhension des consignes ;
- les différences de capacité des terminaux ;
- les parcours de récupération.

Les choix de compatibilité devront être documentés à partir des besoins du marché et des résultats des tests.

---

# 10. Architecture technique à concevoir

## 10.1. Architecture logique

L’architecture devra être construite à partir des exigences confirmées et des scénarios sélectionnés.

Les composants suivants constituent une liste de domaines à examiner, et non une architecture déjà validée :

- interface utilisateur ;
- API et interfaces d’intégration ;
- service d’authentification ;
- gestion des politiques ;
- gestion des identités, si retenue ;
- gestion des authentificateurs ;
- service de fédération ;
- gestion des sessions et des jetons ;
- service de récupération ;
- gestion des organisations et des tenants ;
- administration et audit ;
- notifications, si nécessaires ;
- stockage des données ;
- gestion des secrets et clés cryptographiques ;
- supervision et alertes ;
- connecteurs vers les systèmes clients.

Chaque composant devra être justifié. Les composants inutiles au MVP devront être écartés ou reportés.

## 10.2. Architecture de déploiement

Les modèles suivants devront être comparés :

- service entièrement hébergé par EM Consulting ;
- déploiement entièrement contrôlé par le client ;
- déploiement hybride ;
- intégration à une infrastructure d’identité existante.

Pour chaque modèle, il faudra documenter :

- la localisation et le contrôle des données ;
- la gestion des clés ;
- la disponibilité ;
- la supervision ;
- les mises à jour ;
- les sauvegardes ;
- la reprise après incident ;
- les responsabilités d’exploitation ;
- les coûts ;
- les besoins de support ;
- la réversibilité ;
- les obligations contractuelles.

## 10.3. Multi-tenant

Si plusieurs organisations partagent une même plateforme, l’isolation entre tenants constituera une exigence de sécurité majeure.

Les recherches devront déterminer :

- le modèle d’isolation ;
- les frontières de données ;
- les permissions des administrateurs ;
- la séparation des politiques ;
- les risques de fuite entre organisations ;
- les règles d’accès du support ;
- les journaux et exports ;
- les tests d’isolation ;
- les modalités de migration ou de suppression d’un tenant.

Le multi-tenant ne doit pas être supposé obligatoire dans tous les modèles de déploiement.

## 10.4. Interopérabilité

Les protocoles et interfaces à examiner comprennent notamment :

- OAuth 2.0 ;
- OpenID Connect ;
- SAML 2.0 ;
- WebAuthn et FIDO2 ;
- les mécanismes de provisionnement d’identité pertinents ;
- les interfaces spécifiques des applications ciblées.

Le choix dépendra des environnements réellement rencontrés.

Pour chaque protocole retenu, les documents devront préciser les profils supportés, les flux autorisés, les exigences de validation, les erreurs possibles et les tests d’interopérabilité.

## 10.5. API et contrats d’intégration

Les futures spécifications devront décrire :

- les opérations exposées ;
- les schémas de requête et de réponse ;
- les mécanismes d’authentification des clients techniques ;
- les autorisations ;
- les erreurs ;
- les limites de débit ;
- l’idempotence des opérations qui le nécessitent ;
- les règles de versionnement ;
- la validation des entrées ;
- la journalisation ;
- la compatibilité entre versions ;
- les exigences de sécurité.

Les contrats d’API devront être définis avant l’implémentation des composants qui en dépendent.

## 10.6. Données et stockage

Le modèle de données devra découler des fonctions validées.

Il devra examiner, selon les besoins :

- les organisations ;
- les utilisateurs et identités ;
- les authentificateurs ;
- les appareils associés ;
- les politiques ;
- les clients et applications intégrés ;
- les sessions ;
- les jetons et leur état ;
- les événements de sécurité ;
- les demandes de récupération ;
- les journaux d’audit ;
- les configurations d’intégration.

Les données sensibles devront être classifiées. Les règles de conservation, de chiffrement, de contrôle d’accès et de suppression devront être documentées.

---

# 11. Exigences fonctionnelles et non fonctionnelles

## 11.1. Exigences fonctionnelles

Les documents futurs devront définir des exigences testables pour les domaines retenus :

- gestion des utilisateurs et des organisations ;
- authentification ;
- enrôlement des méthodes ;
- gestion des authentificateurs ;
- politiques de sécurité ;
- intégration des applications ;
- sessions et révocation ;
- récupération ;
- administration ;
- audit ;
- notifications, si nécessaires ;
- gestion des erreurs ;
- export ou suppression des données, selon les obligations applicables.

Une fonctionnalité ne devra être considérée comme spécifiée que lorsque son comportement normal, ses erreurs, ses permissions et ses critères de validation seront définis.

## 11.2. Exigences non fonctionnelles

Les exigences devront couvrir au minimum :

- sécurité ;
- disponibilité ;
- performance ;
- capacité ;
- résilience ;
- maintenabilité ;
- observabilité ;
- compatibilité ;
- accessibilité ;
- confidentialité ;
- évolutivité ;
- interopérabilité ;
- portabilité ;
- coût d’exploitation ;
- récupérabilité après incident.

Aucune valeur chiffrée ne devra être inventée pour les objectifs de disponibilité, de latence, de capacité ou de récupération. Ces valeurs seront déterminées à partir du cas d’usage, du modèle de service et des contraintes budgétaires.

## 11.3. Critères d’acceptation

Chaque exigence devra être reliée à un ou plusieurs critères observables.

Exemple de formulation attendue :

**Exigence :** un administrateur autorisé peut révoquer un authentificateur déclaré compromis.

**Critères à préciser et tester :**

- l’opération est réservée aux rôles autorisés ;
- l’événement est journalisé ;
- l’authentificateur ne permet plus de nouvelles authentifications ;
- les sessions ou jetons concernés sont traités conformément à la politique ;
- l’utilisateur et les administrateurs concernés reçoivent les notifications prévues ;
- les comportements d’échec sont documentés.

Cet exemple illustre la méthode de spécification ; il ne fixe pas encore tous les comportements techniques.

---

# 12. DevSecOps, tests et validation de sécurité

## 12.1. Sécurité du cycle de développement

Le processus de développement devra intégrer :

- la gestion des versions ;
- les revues de code ;
- les contrôles de dépendances ;
- l’analyse statique ;
- les tests automatisés ;
- la détection des secrets exposés ;
- la vérification des configurations ;
- la gestion des vulnérabilités ;
- la séparation des environnements ;
- la gestion des secrets ;
- les procédures de livraison ;
- la traçabilité des changements.

Les outils et seuils de blocage seront définis ultérieurement.

## 12.2. Stratégie de tests

Le plan de tests devra couvrir :

1. Tests unitaires.
2. Tests d’intégration.
3. Tests de contrats d’API.
4. Tests de parcours utilisateurs.
5. Tests d’authentification et de récupération.
6. Tests de gestion des sessions et de révocation.
7. Tests de permissions.
8. Tests d’isolation entre organisations, si applicable.
9. Tests d’interopérabilité.
10. Tests de performance.
11. Tests de résilience.
12. Tests de compatibilité des appareils et navigateurs.
13. Tests d’accessibilité.
14. Tests de sécurité automatisés.
15. Tests d’intrusion indépendants selon les risques et les engagements retenus.

## 12.3. Critères de blocage de livraison

La mise en production devra être interdite si l’un des cas suivants est constaté, selon le périmètre concerné :

- vulnérabilité critique non traitée ;
- contournement d’une exigence d’authentification ;
- défaut d’isolation entre organisations ;
- fuite de secrets ;
- possibilité d’élever des privilèges sans autorisation ;
- révocation inefficace sur un scénario critique ;
- exposition de données sensibles dans les journaux ;
- absence de récupération maîtrisée après une défaillance critique ;
- absence de sauvegarde ou de restauration lorsque le modèle d’exploitation les exige ;
- échec d’un test de sécurité obligatoire ;
- absence d’approbation d’un risque majeur.

Les exceptions devront être documentées, justifiées, limitées dans le temps et approuvées par une personne habilitée.

---

# 13. Exploitation, continuité et incidents

## 13.1. Responsabilités opérationnelles

Pour chaque modèle de déploiement, il faudra déterminer qui prend en charge :

- l’hébergement ;
- les mises à jour ;
- la supervision ;
- la gestion des vulnérabilités ;
- la sauvegarde ;
- la restauration ;
- la rotation des clés ;
- la gestion des incidents ;
- le support client ;
- les changements de configuration ;
- les audits ;
- la communication en cas d’incident.

Ces responsabilités devront apparaître dans les documents techniques et, le cas échéant, dans les engagements contractuels.

## 13.2. Continuité de service

La recherche devra définir les objectifs de disponibilité et de récupération appropriés.

Les scénarios à étudier incluent :

- panne du service central ;
- perte d’un composant critique ;
- panne de la base de données ;
- perte d’accès à un fournisseur externe ;
- indisponibilité du réseau ;
- compromission d’une clé ;
- corruption des données ;
- restauration d’une configuration ;
- reprise après une attaque ;
- accès d’urgence aux systèmes clients.

Les mécanismes d’urgence ne devront pas créer une voie de contournement permanente de l’authentification forte.

## 13.3. Réponse aux incidents

Le dispositif devra préciser :

- les sources d’alerte ;
- la classification des incidents ;
- les responsabilités ;
- les délais de réaction attendus ;
- les procédures de révocation ;
- la rotation des secrets ;
- la conservation des preuves ;
- les communications aux clients ;
- les obligations de notification applicables ;
- le retour d’expérience.

Les obligations exactes devront être vérifiées juridiquement pour chaque marché concerné.

---

# 14. Viabilité économique et modèle de service

## 14.1. Coût total de possession

L’évaluation économique devra inclure :

- développement initial ;
- maintenance corrective et évolutive ;
- hébergement ;
- stockage ;
- supervision ;
- licences ;
- fournisseurs d’authentification ou de notification ;
- gestion des clés ;
- support ;
- intégration chez les clients ;
- formation ;
- audits de sécurité ;
- conformité ;
- reprise après incident ;
- coût de migration ;
- coûts liés aux appareils et à la connectivité.

Un scénario peu coûteux à développer peut devenir coûteux à exploiter. La comparaison devra couvrir le cycle de vie complet.

## 14.2. Modèles commerciaux à examiner

Les hypothèses à étudier comprennent :

- abonnement ;
- tarification par utilisateur ;
- tarification par organisation ;
- tarification par application ou volume d’utilisation ;
- frais d’installation ;
- prestations d’intégration ;
- accompagnement et formation ;
- maintenance et support ;
- offre combinant produit et services.

Aucun modèle commercial n’est validé à ce stade.

## 14.3. Segmentation de l’offre

Une différenciation des offres pourra être étudiée selon :

- la taille de l’organisation ;
- le nombre d’utilisateurs ;
- la criticité des ressources ;
- les exigences d’intégration ;
- le modèle d’hébergement ;
- le niveau de support ;
- les besoins de conformité ;
- les exigences de disponibilité.

Les offres ne devront pas être différenciées en affaiblissant les protections essentielles. La segmentation devra porter sur les capacités, le service et les contraintes réelles des clients.

---

# 15. Stratégie de recherche et méthode de travail

Le projet doit être traité comme une succession de phases dépendantes. Chaque phase produit des livrables validables qui servent de base à la suivante.

## Phase 1 — Cadrage métier et découverte du marché

**Objectif :** déterminer le premier problème à résoudre, le premier segment de clients et le cas d’usage prioritaire.

Travaux :

- analyser les réponses du directeur ;
- identifier les hypothèses métier ;
- préparer les questions complémentaires ;
- étudier les besoins des clients potentiels ;
- identifier les environnements informatiques réels ;
- examiner les solutions déjà utilisées ;
- évaluer les contraintes de budget, de connectivité et de support ;
- définir les critères de sélection d’un pilote.

**Livrables :**

- document de cadrage ;
- registre des faits, hypothèses et inconnues ;
- profils utilisateurs provisoires ;
- inventaire des cas d’usage ;
- analyse initiale du marché ;
- proposition de périmètre pilote ;
- registre des décisions à valider.

**Porte de validation :** un cas d’usage prioritaire et un segment cible doivent être approuvés avant de figer le périmètre fonctionnel.

## Phase 2 — Recherche sécurité, normes et menaces

**Objectif :** déterminer les exigences de sécurité pertinentes pour le cas d’usage retenu.

Travaux :

- étudier les méthodes d’authentification ;
- examiner les standards et recommandations applicables ;
- élaborer le modèle de menace ;
- identifier les actifs et frontières de confiance ;
- examiner la récupération, la révocation et les sessions ;
- définir les objectifs de sécurité ;
- examiner les exigences réglementaires à vérifier.

**Livrables :**

- rapport de recherche sécurité ;
- modèle de menace ;
- registre des risques ;
- matrice des méthodes d’authentification ;
- exigences de sécurité ;
- liste des normes et références applicables.

**Porte de validation :** les menaces majeures, les exigences de protection et les contraintes de conformité doivent être suffisamment documentées pour comparer les architectures.

## Phase 3 — Étude comparative des architectures et technologies

**Objectif :** sélectionner une approche technique justifiée par les besoins et les contraintes.

Travaux :

- comparer les scénarios de solution ;
- analyser les protocoles requis ;
- comparer les solutions d’identité existantes ;
- évaluer les options libres, commerciales et développées en interne ;
- examiner l’hébergement et les responsabilités opérationnelles ;
- estimer le coût total ;
- examiner la réversibilité et la dépendance aux fournisseurs ;
- réaliser des preuves de concept si nécessaire.

**Livrables :**

- matrice comparative ;
- analyse des compromis ;
- architecture candidate ;
- estimation des coûts ;
- rapport de preuves de concept ;
- décisions d’architecture proposées.

**Porte de validation :** le modèle de solution et les principales décisions techniques doivent être approuvés avant de produire les spécifications détaillées.

## Phase 4 — Spécifications produit et cahier des charges

**Objectif :** transformer les besoins validés en exigences fonctionnelles et non fonctionnelles testables.

Travaux :

- définir le périmètre du produit ;
- formaliser les rôles et permissions ;
- rédiger les parcours métier ;
- spécifier les règles de sécurité ;
- définir les critères d’acceptation ;
- prioriser les exigences ;
- établir la traçabilité entre besoins, exigences et tests.

**Livrables :**

- PRD ;
- cahier des charges fonctionnel ;
- cahier des charges technique préliminaire ;
- catalogue d’exigences ;
- matrice de traçabilité ;
- périmètre MVP ;
- backlog priorisé.

**Porte de validation :** le périmètre, les règles métier et les critères d’acceptation doivent être approuvés.

## Phase 5 — UX, UI et parcours utilisateurs

**Objectif :** concevoir des parcours sécurisés, compréhensibles et adaptés aux utilisateurs ciblés.

Travaux :

- définir les personas validés ;
- construire les user flows ;
- concevoir les parcours d’enrôlement et de récupération ;
- définir les interfaces d’administration ;
- étudier les états d’erreur et de connectivité ;
- créer les wireframes et prototypes ;
- tester l’utilisabilité et l’accessibilité.

**Livrables :**

- dossier UX ;
- user flows ;
- arborescence ;
- wireframes ;
- spécifications UI ;
- prototypes ;
- règles d’accessibilité ;
- résultats des tests utilisateurs.

**Porte de validation :** les parcours critiques et les prototypes devront être validés avant leur implémentation.

## Phase 6 — Architecture détaillée, données et API

**Objectif :** traduire le produit validé en contrats techniques suffisamment précis.

Travaux :

- concevoir l’architecture logique et physique ;
- définir les frontières de confiance ;
- établir les flux de données ;
- concevoir le modèle de données ;
- spécifier les API ;
- définir les permissions et les politiques ;
- documenter les erreurs et les événements ;
- produire les diagrammes UML pertinents ;
- définir les mécanismes de sécurité de chaque composant.

**Livrables :**

- dossier d’architecture logicielle ;
- diagrammes d’architecture ;
- diagrammes de séquence ;
- diagrammes de composants ;
- modèle de données ;
- dictionnaire de données ;
- spécifications API ;
- contrats d’intégration ;
- décisions d’architecture (ADR).

**Porte de validation :** les interfaces, les flux sensibles, les données et les responsabilités doivent être suffisamment définis pour permettre une implémentation cohérente.

## Phase 7 — Ingénierie, DevSecOps et validation

**Objectif :** préparer l’implémentation, les tests, la livraison et l’exploitation.

Travaux :

- définir les conventions de code ;
- établir l’organisation du dépôt ;
- définir les environnements ;
- concevoir la chaîne CI/CD ;
- définir la stratégie de tests ;
- établir les seuils de sécurité ;
- définir la gestion des secrets ;
- documenter les procédures de déploiement et de retour arrière ;
- préparer les procédures d’exploitation et d’incident.

**Livrables :**

- conventions de développement ;
- guide de contribution ;
- stratégie DevSecOps ;
- plan de tests ;
- plan de validation sécurité ;
- procédures de déploiement ;
- guide d’exploitation ;
- procédure de réponse aux incidents ;
- critères de sortie du MVP.

**Porte de validation :** l’équipe doit disposer de spécifications cohérentes, d’une stratégie de validation et de procédures d’exploitation adaptées avant de déclarer le produit prêt pour la production.

## Règle de progression

Une phase ne doit pas être considérée comme terminée simplement parce que son document a été rédigé.

Elle doit être terminée lorsque :

- ses livrables sont complets au regard de son périmètre ;
- les sources importantes sont identifiées ;
- les inconnues restantes sont enregistrées ;
- les contradictions ont été résolues ou escaladées ;
- les décisions nécessaires sont validées ;
- les critères de passage à la phase suivante sont satisfaits.

---

# 16. Dossier documentaire final attendu

Le dossier d’ingénierie devra être organisé pour être exploitable par une équipe de développement, un auditeur technique ou une IA.

## 16.1. Cadrage et recherche

1. Blueprint directeur.
2. Document de cadrage produit.
3. Registre des faits, hypothèses et inconnues.
4. Rapport de recherche marché et utilisateurs.
5. Analyse des cas d’usage.
6. Registre des décisions.
7. Registre des risques.

## 16.2. Produit et exigences

8. PRD — Product Requirements Document.
9. Cahier des charges fonctionnel.
10. Cahier des charges technique.
11. Catalogue d’exigences fonctionnelles.
12. Catalogue d’exigences non fonctionnelles.
13. Matrice de traçabilité.
14. Définition du MVP.
15. Backlog priorisé et critères d’acceptation.

## 16.3. UX et interface

16. Personas documentés.
17. User flows.
18. Parcours d’authentification.
19. Parcours de récupération.
20. Parcours d’administration.
21. Wireframes et prototypes.
22. Spécifications UX/UI.
23. Règles d’accessibilité.
24. Résultats des tests utilisateurs.

## 16.4. Architecture et intégration

25. Dossier d’architecture logicielle.
26. Architecture de déploiement.
27. Diagrammes UML pertinents.
28. Diagrammes de séquence des flux sensibles.
29. Modèle de données.
30. Dictionnaire de données.
31. Spécifications API.
32. Contrats d’intégration.
33. Architecture de gestion des secrets et clés.
34. ADR — Architecture Decision Records.

## 16.5. Cybersécurité et conformité

35. Modèle de menace.
36. Politique de sécurité.
37. Matrice des risques.
38. Exigences de sécurité.
39. Politique d’authentification et de récupération.
40. Politique de sessions et de révocation.
41. Politique de journalisation.
42. Plan de validation sécurité.
43. Registre des obligations réglementaires à confirmer.
44. Plan de gestion des vulnérabilités.

## 16.6. Développement et exploitation

45. Conventions de code.
46. Structure du dépôt et règles de contribution.
47. Stratégie DevSecOps.
48. Plan de tests.
49. Procédure de déploiement.
50. Procédure de retour arrière.
51. Guide d’exploitation.
52. Plan de sauvegarde et de restauration, si applicable au modèle retenu.
53. Plan de réponse aux incidents.
54. Guide d’intégration client.
55. Guide d’administration.
56. Plan pilote et critères de sortie.

Cette liste constitue le catalogue cible. Elle ne signifie pas que chaque document devra être indépendant : des documents peuvent être regroupés lorsque cela améliore la cohérence, à condition que toutes les informations requises restent identifiables et maintenables.

---

# 17. Registre initial des risques et des inconnues

## 17.1. Risques stratégiques

**R-01 — Périmètre trop large.** Vouloir couvrir simultanément tous les secteurs, protocoles et types d’applications peut augmenter les coûts et retarder la validation commerciale.

**Réponse proposée :** sélectionner un cas d’usage prioritaire, puis organiser l’extension selon des critères explicites.

**R-02 — Confusion entre authentification et sécurité globale.** Une authentification forte ne protège pas automatiquement les données, les permissions métier ou les systèmes non intégrés.

**Réponse proposée :** formaliser les frontières de responsabilité et les limites du produit.

**R-03 — Coûts d’exploitation disproportionnés.** Le coût des notifications, de l’hébergement, du support et des intégrations peut compromettre la viabilité du produit.

**Réponse proposée :** comparer le coût total de possession des scénarios avant de sélectionner l’architecture.

**R-04 — Intégrations difficiles.** Les applications ciblées peuvent ne pas exposer les interfaces nécessaires.

**Réponse proposée :** obtenir un inventaire réel des systèmes et réaliser des preuves de concept ciblées.

**R-05 — Architecture conçue pour l’ambition future plutôt que pour le besoin initial.** La vision régionale peut conduire à développer prématurément des fonctions complexes.

**Réponse proposée :** définir une architecture évolutive mais limiter le MVP au besoin démontré.

## 17.2. Inconnues prioritaires

### Priorité 0 — Bloquantes pour le choix de l’architecture

- Quel est le premier cas d’usage réel ?
- Quel client ou environnement pourrait servir de pilote ?
- Quelles applications doivent être protégées en premier ?
- Quels protocoles et mécanismes d’intégration ces applications prennent-elles en charge ?
- EM AUTH sera-t-il hébergé par EM Consulting, par le client ou selon un modèle hybride ?
- Quelle part de l’authentification, de la fédération, de la gestion des identités et de l’autorisation doit être native ?
- Quel est le budget et quelles ressources sont disponibles ?

### Priorité 1 — Importantes pour la conception

- Existe-t-il déjà un annuaire ou un fournisseur d’identité ?
- Qui assurera les mises à jour et la supervision ?
- Quelles exigences de disponibilité et de récupération sont nécessaires ?
- Quelles compétences techniques sont disponibles ?
- Quels appareils et navigateurs sont réellement utilisés ?
- Quelles méthodes d’authentification sont acceptables pour les clients ?
- Quelles exigences contractuelles et réglementaires s’appliquent au premier marché ?

### Priorité 2 — Importantes pour l’évolution commerciale

- Quels segments doivent être ciblés après le pilote ?
- Quel modèle de tarification est viable ?
- Quelles fonctions différencient réellement EM AUTH ?
- Quelles extensions régionales doivent être anticipées ?
- Quelles intégrations sont les plus demandées ?
- Quelles certifications ou évaluations de sécurité pourraient devenir nécessaires ?

## 17.3. Gestion des décisions

Chaque décision importante devra comporter :

- un identifiant ;
- le contexte ;
- les options considérées ;
- les critères de comparaison ;
- les sources et preuves ;
- les compromis ;
- les risques ;
- la décision retenue ;
- le responsable de validation ;
- la date ;
- les conséquences sur les documents et composants concernés.

Les décisions révisées devront être conservées dans l’historique afin de comprendre pourquoi l’architecture a évolué.

---

# 18. Références de recherche et qualité des preuves

Le projet devra s’appuyer sur des sources vérifiables et suffisamment récentes.

Les familles de références à examiner comprennent notamment :

- les publications du NIST sur les lignes directrices d’identité numérique ;
- les recommandations OWASP relatives à l’authentification, aux sessions et aux tests de sécurité applicative ;
- les bonnes pratiques de sécurité OAuth 2.0 ;
- les spécifications OpenID Connect ;
- les spécifications W3C WebAuthn ;
- les documents FIDO relatifs à l’authentification résistante à l’hameçonnage ;
- les standards pertinents de fédération d’identité ;
- les avis de vulnérabilité des composants envisagés ;
- les textes juridiques et réglementaires applicables au Bénin et aux marchés visés ;
- les documentations officielles des solutions candidates.

Ces références sont des pistes de recherche, pas la preuve qu’une solution donnée respecte automatiquement les exigences d’EM AUTH.

Pour chaque référence retenue, le dossier devra préciser :

- le titre ;
- l’organisme ;
- la version ou la date ;
- le lien officiel ;
- le domaine concerné ;
- les exigences ou conclusions utiles ;
- les limites d’applicabilité ;
- la date de consultation lorsque la fraîcheur importe.

Les conclusions techniques importantes devront privilégier les sources primaires. Les articles de synthèse pourront faciliter la compréhension, mais ne devront pas remplacer les spécifications officielles lorsqu’une décision d’architecture en dépend.

Toute obligation juridique devra être distinguée d’une recommandation technique ou d’une bonne pratique.

---

# 19. Critères de qualité du dossier final

Le dossier sera considéré comme suffisamment mûr pour l’implémentation lorsque les conditions suivantes seront satisfaites.

## 19.1. Cohérence produit

- Le problème prioritaire est clairement défini.
- Le segment de clients initial est identifié.
- Le périmètre MVP est approuvé.
- Les fonctions exclues sont explicites.
- Les rôles et responsabilités sont définis.

## 19.2. Cohérence technique

- Le modèle de déploiement est validé.
- Les protocoles prioritaires sont identifiés.
- L’architecture est documentée.
- Les flux sensibles sont spécifiés.
- Les modèles de données et d’API sont cohérents.
- Les dépendances externes sont recensées.
- Les décisions majeures sont traçables.

## 19.3. Sécurité

- Le modèle de menace couvre les risques majeurs.
- Les exigences de sécurité sont testables.
- Les parcours de récupération et de révocation sont spécifiés.
- Les rôles privilégiés sont encadrés.
- L’isolation des organisations est traitée si applicable.
- Les secrets et les clés ont un modèle de gestion défini.
- Les risques résiduels sont documentés.
- Les critères de blocage de livraison sont établis.

## 19.4. UX et exploitation

- Les parcours critiques sont documentés.
- Les contraintes de connectivité sont prises en compte.
- Les équipements partagés sont considérés.
- Les responsabilités d’exploitation sont attribuées.
- Les procédures de récupération et d’incident sont prévues.
- Les critères d’acceptation peuvent être testés.

## 19.5. Traçabilité

Chaque exigence importante devra pouvoir être reliée à :

1. son origine métier ou technique ;
2. la décision qui la justifie ;
3. son composant d’architecture ;
4. son implémentation prévue ;
5. son test de validation ;
6. son état de réalisation.

Le dossier ne devra pas seulement être volumineux. Il devra être cohérent, vérifiable, exploitable et suffisamment précis pour réduire les décisions improvisées pendant le développement.

---

# 20. Règles de collaboration pour les phases suivantes

Les futures recherches et productions documentaires devront respecter les règles suivantes.

1. **Analyser avant de conclure.** Ne pas sélectionner une technologie avant d’avoir défini le besoin auquel elle doit répondre.
2. **Rechercher avant de recommander.** Les comparaisons techniques et réglementaires devront être étayées.
3. **Distinguer les niveaux de certitude.** Les hypothèses et recommandations ne devront jamais être présentées comme des décisions du directeur.
4. **Préserver la traçabilité.** Les exigences devront être reliées aux besoins, aux risques et aux tests.
5. **Ne pas inventer l’existant.** Toute affirmation sur l’infrastructure, les clients, les budgets ou les compétences devra être justifiée.
6. **Privilégier les sources primaires.** Les standards, documentations officielles et textes applicables devront être utilisés lorsque disponibles.
7. **Évaluer les compromis.** Chaque recommandation majeure devra expliquer ses avantages, ses limites, ses coûts et les conditions dans lesquelles elle serait pertinente.
8. **Ne pas implémenter trop tôt.** Les phases de recherche ne doivent pas devenir prématurément des phases de développement.
9. **Ne pas accumuler les fonctionnalités sans justification.** Chaque fonction doit répondre à un besoin démontré, à un risque identifié ou à une décision stratégique approuvée.
10. **Ne pas ignorer les contraintes d’exploitation.** La maintenance, le support, la récupération et le coût doivent être étudiés dès la conception.
11. **Valider les phases avant de poursuivre.** Les livrables et décisions nécessaires devront être acceptés avant le passage à la phase suivante.
12. **Mettre à jour les documents dépendants.** Toute modification majeure d’une décision devra être répercutée dans les spécifications concernées.

Les prompts destinés à conduire chacune des phases de recherche seront construits séparément, une fois le blueprint directeur validé. Ils devront reprendre les exigences, les sources, les livrables, les critères de qualité et les dépendances définis ici.

---

# 21. Conclusion et statut des prochaines décisions

EM AUTH doit être conçu comme une plateforme de sécurité et d’intégration répondant à un problème concret : sécuriser les accès numériques des organisations avec un niveau de protection adapté aux risques, tout en maîtrisant les contraintes d’usage, d’intégration et de coût.

Sa trajectoire vers une plateforme régionale de confiance numérique constitue une ambition stratégique. Elle ne doit pas conduire à confondre la vision de long terme avec les fonctionnalités indispensables au lancement.

La réussite du projet dépendra principalement de cinq décisions structurantes :

1. le premier cas d’usage et le premier segment de clients ;
2. les applications et protocoles réellement accessibles ;
3. le modèle de déploiement et les responsabilités opérationnelles ;
4. la frontière entre authentification, fédération, gestion des identités et autorisation ;
5. le niveau de sécurité, de service et de coût compatible avec le marché initial.

Ces décisions devront être prises sur la base des recherches prévues, et non par défaut.

**Statut du blueprint :** cadre directeur établi à partir des orientations communiquées par le directeur. Il prépare les recherches et les documents d’ingénierie ultérieurs, mais ne vaut pas approbation des technologies, du modèle de déploiement, du périmètre MVP, du budget ou des objectifs de service.

**Étape suivante :** préparer le système de prompts de recherche phase par phase, avec les consignes, les sources, les questions à résoudre, les livrables attendus, les critères de validation et les règles de transmission entre phases. Cette étape devra être engagée séparément, conformément au processus prévu pour le projet.

---

**Fin du blueprint directeur EM AUTH — Version 1.0.**
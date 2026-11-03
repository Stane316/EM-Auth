# P11 — Stack technique et coûts complets
**Version :** 0.1 | **Statut :** RESEARCH | **Date des vérifications :** 28-10-2026  
[P08 IAM](IAM_COMPARISON.md) · [P09 protocoles](INTEGRATION_PROTOCOLS.md) · [P10 déploiement](DEPLOYMENT_MODELS.md) · [Modèle de calcul](TCO_MODEL.md) · [Plan d'évaluation](STACK_EVALUATION.md) · [Bilan](../00-GOVERNANCE/P11_PHASE_REPORT.md) · [Sources T11](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p11).

## 1. Décision proposée au directeur
EM AUTH vise une authentification et gestion d'accès intégrables ; la solution ne remplace pas les autorisations métier ni toutes les fonctions de sécurité. Une stack n'est pertinente que pour **une application, une équipe, un environnement et des obligations identifiés**. Ces éléments, le volume, les compétences, le fournisseur, le budget et les tarifs négociés sont inconnus ; le directeur prévoit de gérer l'hébergement et ses coûts, sans précision d'architecture ni de prix.

**DEC-15 — RECOMMANDÉ, non approuvé :** retenir pour la recherche un **socle de référence à faible complexité opérationnelle** : préserver d'abord l'existant s'il satisfait les portes P08–P10 ; si un composant d'identité supplémentaire s'avère nécessaire, comparer une instance d'IdP standard dédiée, **Keycloak candidat non choisi**, à l'IdP déjà disponible et à un SaaS adapté. Une application web légère avec session côté serveur/BFF, backend modulaire dans un langage maîtrisé par l'équipe, base relationnelle maintenue **PostgreSQL candidate**, gestion de secrets par service maîtrisé et CI protégée constituent un ensemble de travail, pas un engagement d'achat ou d'implémentation. Variante technique expérimentale si nouvelles briques nécessaires : **React + TypeScript côté interface, backend TypeScript/Node.js LTS, PostgreSQL et Keycloak** ; aucune maîtrise, intégration ni sécurité réelle démontrée. En alternative, choisir un backend **Java/Spring Security** ou **Python/Django** si équipe et contexte les maîtrisent mieux. Le SaaS peut remplacer l'IdP et sa base gérée ; ne pas lui ajouter une instance Keycloak par défaut.

Pourquoi : comparaison des critères avant sélection, nombre limité de technologies nouvelles, composants interchangeables et coûts explicitables ; l'unicité de langage peut réduire le nombre de compétences distinctes mais ne supprime ni expertise IAM, ni sécurité, ni opérations. Le BFF protège les jetons contre une exposition directe au navigateur mais ajoute un composant et une session à gérer ; il ne protège pas de toutes les conséquences d'une XSS. L'application cliente garde ses contrôles métier. OIDC Authorization Code + PKCE S256 n'est candidat que si le profil P09 le permet. Les portes P08 et DP-01–06 P10 restent inchangées et aucune n'est PASS actuellement.

**Choix final à arbitrer en fin de programme**, avec équipe, client, preuves et budget. Coût complet actuel = INCONNU, pas zéro. Pas de serveur, compte, achat, application, configuration ni essai créés dans cette recherche. La clôture documentaire n'est pas la validation budgétaire, contractuelle ou sécurité.

## 2. Méthode et critères avant options
Inventorier d'abord l'existant : propriétaires, code et dette, composants/versions, IdP, base, application et protocole, licences, factures évitables, compétences, hébergement, flux et responsabilités. Comparer des **services équivalents** : même application, MFA, récupération, révocation, soutien, sauvegarde et couverture. Une solution bon marché sans ces contrôles ne remplit pas le même besoin. Conditions éliminatoires :

| Porte | Preuve à obtenir | Décision si FAIL / INCONNU |
|---|---|---|
| SC-01 — conformité et licence | P03, droits d'usage commercial et de redistribution, lieux de données et support, sous-traitants, durée et sortie. | FAIL exclut le cas ; INCONNU interdit pilote réel. Vérifier chaque version et dépendance, pas seulement licence de la racine. |
| SC-02 — sécurité essentielle | P04–P07 : MFA forte proportionnée, secours, sessions, retrait mesuré, séparation des privilèges, logs sans secret et correctifs. | Impossible ou contournement non maîtrisé : écarter pour le parcours ; tests non faits = INCONNU. |
| SC-03 — interopérabilité | Fiche P09, protocole/versions réellement pris en charge, essais bout en bout RP/API et aucun bypass. | Échec de compatibilité exclut l'option pour l'application concernée. |
| SC-04 — capacité opérationnelle | Compétences disponibles et suppléant, patching, sauvegarde, restauration, secrets, support et accès. | Aucun opérateur, sauvegarde ou reprise = pas de pilote de production. |
| SC-05 — coûts et réversibilité | TCO par périmètre, devis et incertitudes, limites contractuelles, migration et portabilité. | Budget non soutenable ou sortie impossible = écarter ; données manquantes empêchent approbation budgétaire. |
| SC-06 — maintenance | Versions encore supportées, bibliothèques compatibles et calendrier d'upgrade, CVE vérifiées ; licences et composants inventoriés. | EOL sans support acceptable ou vulnérabilité inacceptable non corrigée = écarter ou bloquer la mise en service. |

Après ces portes seulement, utiliser les critères ci-dessous **sans score inventé** : sécurité résiduelle, compatibilité, maîtrise/compétence, coût total et marginal, disponibilité/reprise, accessibilité et connectivité, transparence et sortie. Fournir preuve, limites et coût par scénario ; ne pas compenser une faiblesse éliminatoire par une note moyenne.

## 3. Ensembles comparables
| Ensemble | Composition logique | Atout potentiel | Surcoût / conditions d'invalidation |
|---|---|---|---|
| **A — existant renforcé** | IdP et app du client existants + intégration documentée ; ajout d'un service BFF ou adaptateur uniquement si besoin démontré. Stockage/secrets/CI existants évalués. | Coût incrémental potentiellement inférieur ; pas de nouvelle autorité d'identité si déjà suffisante. | Les coûts historiques ne disparaissent pas : TCO complet et évitable séparés. Écarter si P08–P09 ou droits, MFA, support, révocation et sortie non satisfaits ou remédiation non viable. |
| **B — dédié auto-opéré/mandaté** | Interface React candidate + BFF/backend modulaire TypeScript ou alternative maîtrisée ; IdP dédié standard tel Keycloak candidat ; PostgreSQL compatible ; secrets protégés ; dépôt/CI. | Contrôle et portabilité potentiels ; composants open source disponibles sous leurs licences. | Coûts humains, HA, DBA, sauvegardes, patchs et IAM ; dépendances communes de panne ; écarter si pas de compétences, d'exploitation/restauration, de droits, de connexion/app adaptée. |
| **C — SaaS identité + app modulaire** | IdP SaaS tel Entra ou Auth0 candidat ; interface et backend/BFF ; base de l'application seulement si nécessaire ; fournisseur exploite IdP selon contrat. | Moins de maintenance d'IdP pour l'opérateur, licences ou abonnements parfois déjà présents. | Unités utilisateur vs MAU, fonctions/limites/connexion entreprise/support, disponibilité Internet, localisation et coûts de sortie ; pas d'hypothèse d'offre gratuite adéquate. Écarter si contrat, fonctions, P03, réseau ou P07 insuffisants. |
| **D — hybride conditionnel** | Source client/IdP existant ↔ connecteur ou courtier ↔ IdP/SaaS ; interface/BFF selon intégration. | Intégration/migration éventuelle sans remplacer toute source. | Au moins une frontière, synchronisation et compétences de plus ; coûts et révocation multi-cibles à mesurer ; écarter si retrait trop lent, mapping faux ou aucun opérateur d'interface. |

Ces schémas se combinent aux modèles P10 D0–D4 : SaaS ≠ hébergement d'une instance open source, et « client » ≠ toujours site physique local. Plusieurs composantes peuvent partager une infrastructure **sans partager les droits ou les sauvegardes**. N'ajouter Kubernetes, microservices, cache distribué, broker de messages, service distinct de secrets ou seconde région que si un besoin mesuré et leur coût opérationnel sont justifiés ; simplicité ne permet jamais d'omettre MFA, journalisation, sauvegarde, durcissement ou tests.

## 4. Comparaison par couche
### 4.1 Interface utilisateur
| Option | Intérêt / sécurité | Limites et coût |
|---|---|---|
| Pages rendues côté serveur dans framework du backend | Moins de chaîne de build et de JavaScript si interface simple ; cookie et session serveur, protections CSRF/XSS à configurer. | Équipe doit maîtriser templates et ergonomie ; ne prouve ni accessibilité ni performance ; peut être bon choix si intégration simple. |
| **React + TypeScript candidat**, servi statiquement ou par framework | Composants, interface riche et compétences potentiellement partagées ; peut fonctionner avec BFF et jetons côté serveur. | Dépendances, build, XSS, CSP, CSRF et cache ; JS plus lourd et connexions dégradées à mesurer. React documente hébergement statique ou rendu serveur, pas obligation d'hébergeur particulier [T11-01]. |
| Next.js/React avec rendu serveur | Rendu/expérience flexibles, mais modèle server/client plus complexe ; hébergement propre ou tiers. | Surface serveur et versions à maintenir ; pas de nécessité d'adopter Vercel avec Next.js ; licences, localisation et facture distinctes. Hobby Vercel est réservé à l'usage personnel non commercial [T11-14]. |

Quel que soit le framework : interface lisible sur appareils variés, claviers/lecteurs d'écran, budget de données, reprise réseau et erreurs testées, aucun token dans URL/log/localStorage par simple commodité ; des sessions serveur/cookies `Secure`, `HttpOnly`, `SameSite` adaptés ne dispensent pas du CSRF. Les limites du domaine et des sous-domaines influencent le modèle de confiance et WebAuthn P05. Pas d'accès hors ligne promis.

### 4.2 Backend et intégration
| Option | Pertinence | Risques / conditions |
|---|---|---|
| **TypeScript/Node.js LTS** candidat pour BFF et API d'accompagnement | Une famille de langage avec React, bibliothèques et support LTS ; fonctionnement modulaire et sessions serveur. | Équipe et bibliothèque OIDC de confiance inconnues ; dépendances npm, requêtes bloquantes et monitoring à traiter. Node recommande LTS en production [T11-02] ; choisir branche et correctif compatibles au moment de validation. |
| Java / Spring Boot + Spring Security | Candidate si compétence Java et intégration institutionnelle ; support d'authentification et protections framework documentées [T11-03]. | Courbe d'apprentissage, mémoire et exploitation à mesurer ; un framework de sécurité n'est ni IdP automatiquement adapté ni preuve P09/P07. |
| Python / Django | Candidate si équipe Python ou interface serveur adaptée ; protections CSRF, XSS, SQL documentées mais conditionnelles [T11-04]. | Bibliothèque d'intégration, support, version et réglages à vérifier ; ORM et templates n'empêchent pas toutes injections, ni mauvais contrôles métier. |
| Code ou IdP existant | Réemploi si preuve et coût de remise à niveau acceptables. | Pas de sécurité présumée ; pas de développement maison de protocole ou cryptographie par défaut. |

Pour tous : BFF n'est retenu que si applicable (RP web, cookies, infrastructure) ; pour mobile ou client public natif, P09 prévoit d'autres flux. Authentification confiée à l'IdP qualifié, app cliente valide issuer, audience, signature et état/expiration et contrôle les permissions métier ; scopes, tenants et sessions à cartographier. Revocation locale synchronisée P07, erreurs sûres ; journaux sans secrets.

### 4.3 Stockage et sauvegardes
| Option | Intérêt | Coûts / conditions |
|---|---|---|
| **PostgreSQL candidat**, auto-administré | Relationnel, licence PostgreSQL sans frais de licence du logiciel sous conditions [T11-05] ; convient potentiellement aux données structurées et IdP compatibles. | DBA, maintenance, stockage, sauvegardes chiffrées, surveillance, test de restauration et migration restent payants ; isoler comptes, droits et bases/logiques. Aucun dimensionnement ou performance présumé. |
| PostgreSQL managé | Certaines tâches base externalisées selon contrat ; options de reprise et HA à vérifier. | Prix instance, stockage, I/O, backup, transfert, support et versions ; fournisseur et région non choisis ; comparer au même RTO/RPO. |
| SGBD existant supporté / autre relationnel | Peut éviter migration et exploiter expérience réelle. | Validation de version, licence et interopérabilité indispensable ; écarter base non supportée ou non restaurable. |

Documentation Keycloak consultée à la date de recherche affiche PostgreSQL 14–18 selon version de documentation et `dev-file` comme **impropre à la production** [T11-06] ; ceci n'est pas une preuve de compatibilité de la future version. PostgreSQL indique fin de support prévue de la branche **14 le 12 novembre 2026** [T11-07] : ne pas retenir cette branche pour une nouvelle mise en service sans solution de support et migration acceptée. Une base de développement embarquée ou un disque unique n'est pas un plan de production. Voir sauvegarde et requalification des droits restaurés P10.

### 4.4 Secrets, clés et certificats
| Option | Usage et limite | Condition |
|---|---|---|
| Mécanisme sécurisé déjà exploité par client / fournisseur | Contrôle d'accès, audit, chiffrement, rotation, récupération et séparation des environnements sous responsabilité identifiée. | Évaluer confidentialité, localisation, contrat et disponibilité ; ne pas confondre variable d'environnement brute avec gestion complète. |
| Service managé, ex. AWS Secrets Manager | Prix par secret et appels, exploitation fournisseur limitée à périmètre contractuel [T11-08]. | Dépendance fournisseur/réseau, gestion identité et clé, quotas, coûts et accès : région, devis et formalités à vérifier. |
| OpenBao auto-hébergé | Candidat pour contrôle sur site ou fonctions avancées ; dépôt racine MPL 2.0 [T11-09], dépendances à auditer. | Nouveau service critique : chiffrement/scellement, clés, sauvegardes, HA, patching et compétence. Pas gratuit en exploitation ; pas nécessairement moins cher. |
| HashiCorp Vault | Autre candidat, périmètres Community/Enterprise et BSL variables selon version ; documentation Enterprise et FAQ licences [T11-10]. | Vérification juridique spécifique à l'offre EM, licence, version, contrat et frais ; ne pas supposer que tout service managé commercial est permis ou interdit. |

Séparer stockage des secrets de l'application et de CI, accès minimal et journalisé, distribution de courte durée si faisable, rotation/révocation et secours. Éviter clé dans code, image, historique Git, ticket ou log ; masquage n'est pas une garantie [T11-12]. Les clés de chiffrement, clés de signature, sauvegardes et facteurs d'urgence ont des cycles de vie différents.

### 4.5 Dépôt, CI et livraisons
| Option | Bénéfices et limites | Coûts / conditions |
|---|---|---|
| GitHub + Actions | Hébergé ; contrôles de dépôt et de runners à vérifier par plan. OIDC peut fournir des credentials cloud courts si politique de confiance contrainte [T11-13]. | Siège/plan, minutes et stockage, outils de sécurité et support [T11-11/15] ; vérifier fonctionnalités nécessaires sur dépôt privé, ne pas présumer niveau gratuit suffisant. |
| GitLab CI SaaS ou auto-hébergé | Dépôt et CI intégrés ; quotas/facteurs distincts ; GitLab.com Free annonce 400 compute minutes par namespace/mois pour runners d'instance [T11-16]. | Auto-hébergement implique serveur, administration, sauvegardes, patchs et runners ; les minutes et facturation dépendent du mode et du contrat. |
| CI existante / autres runners | Évite migration si protections et compétence prouvées. | Les runners exposés à du code non fiable sont une voie d'attaque ; isolation et cycle de vie indispensables, coût d'hébergement non nul. |

Socle de sécurité CI à chiffrer : MFA privilèges, revue et branches protégées adaptées au plan, runner isolé/éphémère si possible, permissions minimales, pas de secrets de production aux PR non fiables, versions d'actions épinglées au SHA complet et vérifiées, provenance et SBOM, inventaire dépendances/licences, SCA et balayage secrets, images identifiées par digest, contrôles avant déploiement et rollback P10. OIDC CI : restreindre `issuer`, audience, dépôt, branche/environnement et rôle selon capacités du fournisseur ; jeton court n'est pas autorisation suffisante seul. Aucun produit CI ni plan n'est retenu.

## 5. Prix publics observés, **non devis**
Lecture directe des pages officielles le **28-10-2026** ; montants USD publics d'exemples, marché US sauf précision, hors taxes quand non indiquées, non promesse de disponibilité ou de prix au Bénin, hors négociation et hors prix locaux. Lire conditions et confirmer à nouveau avant engagement. Les valeurs servent à renseigner des paramètres, pas à établir le TCO d'EM.

| Service | Observation datée / unité | Limites essentielles |
|---|---|---|
| Microsoft Entra ID P1 | Page US : **7 USD/utilisateur/mois, payé annuellement**, renouvellement automatique [T11-17]. | Prix de marché/contrat et éligibilité locale inconnus ; les licences existantes et fonctionnalités requises restent à vérifier. Ce n'est pas un coût EM ni une licence universelle par utilisateur de tout service. |
| Auth0 | Page par défaut affiche B2C Essentials **35 USD/mois pour jusqu'à 500 MAU**, Free avec fonctions et limites distinctes [T11-18]. | Valeur B2C **non applicable automatiquement à B2B** ; vérifier sélection B2B, abonnements, fonctions, connexions, plafonds et contrat. Prix, pays et équivalence non établis pour EM. |
| GitHub Team | **4 USD/utilisateur/mois** ; page affiche **3 000 minutes CI/CD/mois** [T11-11]. | Conditions d'usage et quotas de compte, runners et sécurité à vérifier ; ne pas multiplier automatiquement l'allocation par utilisateur. |
| GitHub Actions | Tableau : Linux x64 **2 cœurs 0,006 USD/min** [T11-15] ; minutes partielles arrondies par job. | Tarification et crédit inclus selon abonnement et classe de runner ; stockage et minutes d'autres systèmes en supplément ; prix non garanti futur. |
| AWS Secrets Manager | Exemple officiel : **0,40 USD/secret/mois et 0,05 USD/10 000 appels** [T11-08]. | C'est l'exemple de la page, pas un prix de région choisie ; clés KMS, fonctions de rotation, réseau, réplication et taxes potentiellement en sus. |
| Vercel Pro | Prix affiché **20 USD/mois**, **20 USD de crédit de consommation inclus** [T11-14]. | Conditions de sièges, capacité et usages supplémentaires à vérifier, hors taxes indiquées ; Hobby personnel non commercial. Ni besoin ni fournisseur validé. |
| Keycloak / PostgreSQL logiciel | Licence racine Apache 2.0 / PostgreSQL [T11-05/19] ; pas de redevance du logiciel selon textes lus. | Services, support, infrastructure, exploitation, add-ons et dépendances peuvent coûter ; licence du code ne garantit aucune assistance. |

**Micro-calculs vérifiables — purement pédagogiques, pas le cas EM :** aux seuls tarifs de l'exemple AWS, 10 secrets constants pendant un mois et 20 000 appels donnent `10 × 0,40 + (20 000 / 10 000) × 0,05 = 4,10 USD/mois` pour ces deux postes, sans autres frais ni crédits. À titre séparé, si 500 minutes Linux 2 cœurs sont *effectivement facturables après crédits*, `500 × 0,006 = 3 USD` hors autres postes et arrondis déjà inclus dans ces 500 minutes. Ne pas additionner ces montants comme budget ; régions et quantités sont fictives.

## 6. Modèle de TCO et analyse de sensibilité
Le [modèle paramétré](TCO_MODEL.md) fournit hypothèses, quantités, unités, formules, coûts initiaux, récurrents, variantes et inventaire d'inconnus. Comparer au moins un horizon H et conditions de disponibilité, support et fonctionnalités **identiques**.

`TCO(H) = coûts initiaux + Σ(coûts récurrents mois 1..H) + coûts de sortie + coûts de risque quantifiables documentés`.  
`différence complète vs A = TCO option complet − TCO A complet` pour un périmètre identique. Si les coûts communs non évitables sont exactement identiques, la différence peut aussi être calculée par `nouveaux coûts option − coûts A réellement évitables` ; ne pas soustraire un coût historique non évitable. Distinction détaillée et formule cohérente dans le modèle. Réconcilier la charge de personnel avec le coût de support contracté : ne pas la compter deux fois si déjà incluse, mais ne pas omettre la coordination cliente et les interventions réelles.

Variables sensibles : nombre d'organisations, utilisateurs provisionnés et actifs distincts, identités par fournisseur et connexions SSO, événements/taux d'auth, stockage et rétention, appels secrets, disponibilité et support, charge et taux horaires, environnements, réseau/sortie, PRA, sécurité, change et taxes. Evaluer **bas / central / haut** avec hypothèses futures documentées ; aucune estimation réelle ne peut être chiffrée aujourd'hui. HA n'est pas un simple doublement universel : dépendances et devis par option. Heures de travail et astreinte peuvent dominer une licence gratuite ; c'est une hypothèse à tester, pas un résultat.

## 7. Gouvernance sécurité, versions et CVE
Au 28-10-2026, sources Node et PostgreSQL confirment politiques et statuts datés [T11-02/07] ; une version candidate et ses dépendances restent **à identifier**. Aucune enquête exhaustive de CVE propres aux versions d'EM n'est possible sans inventaire et aucune absence de CVE n'est affirmée. Procédure :
1. Inventorier composants directs/transitifs, images, OS, runtime, IdP, SGBD, connecteurs et services ; enregistrer version, digest, fournisseur, licence, criticité, exposition et échéance de support.
2. Avant décision, avant pilote et à chaque mise à jour ainsi que périodiquement selon politique à convenir : consulter bulletins officiels des éditeurs, NVD/OSV et catalogue KEV CISA [T11-20]. L'absence du KEV ne prouve pas l'absence de risque ; les obligations fédérales US ne sont pas des obligations béninoises.
3. Identifier version réellement affectée, exploitabilité, exposition, correctif, mesures compensatoires et responsable ; bloquer risque non acceptable ; exception documentée, durée bornée et approbation appropriée. Rechercher régressions et compatibilité P08/P09, tester et renouveler l'inventaire après correctif.
4. Vérifier date et région des tarifs, taxes, fonctions et plafonds avant devis ou renouvellement ; enregistrer devis négocié, horizon et échéance. Aucune fourchette n'est imputée au Bénin sans preuve.

## 8. Besoin → risque → composant → test → critère
| Exigence | Risque / composant | Essai proposé / preuve d'acceptation |
|---|---|---|
| STK-01 comparaison à service égal | R64, faux gain / architectures A–D | STE11-01 : scénario et coûts comparables, aucun poste inconnu considéré zéro. |
| STK-02 versions et licences | R65, EOL ou droits incompatibles / toutes dépendances | STE11-02 : inventaire, support, licence/version et propriétaire ; aucune version future validée sans preuve. |
| STK-03 navigateur et BFF | R66, token exposé, XSS/CSRF | STE11-03/04 : sessions, CSRF et XSS en environnement de test, mesures sur parcours fictif. |
| STK-04 IAM/RP | R67, intégration ou retrait non fonctionnel | STE11-05 : ports P08/P09 et tests P07 ; refus RP/API après retrait observé par cible. |
| STK-05 données et reprise | R68, sauvegarde non récupérable / base | STE11-06 : P10 restauration isolée et réconciliation des droits avant réouverture. |
| STK-06 secrets et CI | R69, fuite ou pipeline compromis | STE11-07/08 : droits minimaux, tentative de PR non fiable et rotation ; preuves sans secrets. |
| STK-07 CVE et support | R70, retard correctifs / inventaire | STE11-09 : avis, risque, traitement et exception documentés ; ne pas assimiler scan vide à preuve de sécurité. |
| STK-08 TCO / budget | R71, coût sous-estimé, seuil et devis erronés | STE11-10/11 : calculs, unités, inconnus et sensibilité contrôlés, autorisation budgétaire ultérieure. |
| STK-09 réversibilité | R72, données et facteurs captifs | STE11-12 : sortie simulée, exports et ré-enrôlement conformément P06/P10. |

Tous les [12 essais](STACK_EVALUATION.md) sont proposés et **NON EXÉCUTÉS**. La phase P11 est clôturée pour la recherche documentaire, non pour la validation ; transmettre les choix conditionnels, coûts et dépendances à P12–P18. Budget, validation humaine, contrat, licences et actualisation des prix/CVE requis avant engagement et mise en service, mais non pour poursuivre la recherche.

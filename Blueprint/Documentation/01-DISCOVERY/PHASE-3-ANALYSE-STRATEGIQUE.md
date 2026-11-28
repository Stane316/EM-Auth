# Phase 3 — Analyse stratégique du contexte, du problème et de la cible d’EM AUTH

**Version :** 1.0 · **Date de recherche :** 2026-11-03 · **Statut :** analyse documentaire et recommandation de travail, à confirmer par découverte terrain  
**Mandat :** déterminer le problème auquel les capacités réelles d’EM AUTH peuvent répondre, comparer des profils de cibles et éclairer le cadrage produit G1.  
**Sources et complément :** [registre des sources](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-phase-3) · [P02 — étude initiale de marché](MARKET_AND_USE_CASES.md) · [P08 — comparaison IAM](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md) · [état produit](../../Audit-reprise/06-AUDIT-PHASE-A-RECONSTITUTION.md).

> **Décision de travail :** ne pas traiter « ajouter un nouvel IdP » comme le problème. Le problème testable est la maîtrise sûre et démontrable des accès humains à une ou quelques applications d’organisation lorsque l’authentification, l’enrôlement, la récupération, les changements de rôle, la désactivation et les sessions sont dispersés ou insuffisamment gouvernés. La meilleure première cible est donc un **profil d’organisation**, pas un secteur décrété : une organisation béninoise disposant d’une application web importante mais non vitale, d’un propriétaire applicatif et d’un responsable informatique identifiables, et d’un écart d’accès que ses solutions existantes ne couvrent pas à coût raisonnable. Cette cible reste une hypothèse à rechercher, pas une clientèle démontrée.

## 1. Résumé décisionnel

### Ce que le projet cherche à résoudre

Les organisations attribuent des comptes et des droits à des personnes qui utilisent des applications. Le risque se situe sur tout le cycle : compte créé sans autorité claire, facteur trop faible, récupération manipulable, droits accumulés, départ mal synchronisé, session applicative toujours valide après désactivation, ou absence de preuve exploitable de l’action. Le coût humain apparaît aussi dans les demandes répétées au support, les blocages et les connexions séparées. Une fonction de connexion seule ne traite pas ces problèmes de cycle de vie.

EM AUTH pourrait apporter un **service d’intégration et de gouvernance d’accès**, soutenu par une plateforme IAM si l’existant ne suffit pas : connecter une application à une source d’identité appropriée, appliquer des politiques d’authentification adaptées, documenter la récupération et le retrait, mesurer les effets sur chaque application et donner aux responsables des preuves lisibles. La valeur vient du parcours complet et de son exploitation, non du nom Keycloak, d’un écran de connexion ou d’un bouton MFA.

### Recommandation principale

- **Segment à explorer en premier :** organisation privée formelle de petite/moyenne ou moyenne taille — sans seuil d’effectif arbitraire — possédant une application web interne ou réservée à ses partenaires, un interlocuteur métier, un propriétaire de l’application et un administrateur informatique ou prestataire compétent. Il faut un problème d’accès décrit par des faits, une application intégrable ou adaptable, et une fenêtre de démonstration sans interruption critique.
- **Approche de solution à tester d’abord :** auditer et renforcer l’identité déjà utilisée. Réutiliser l’IdP existant lorsqu’il couvre le besoin; EM AUTH fournit l’intégration, la configuration, la gouvernance et les preuves qui manquent. Ajouter un IdP EM AUTH auto-hébergé seulement si l’avantage net par rapport à l’existant est établi.
- **Cible secondaire à examiner :** établissements d’enseignement privé ou organismes de services numériques avec application intégrable et responsable informatique disponible. La source béninoise montre des vulnérabilités dans des systèmes publics du secteur enseignement, mais ne prouve ni un besoin généralisé dans les établissements privés ni une intention d’achat.
- **Segments à fort besoin potentiel mais à différer comme premier pilote :** institutions publiques/OIIC, finance/paiement et santé. Les indices de risque sont élevés dans les sources publiques, mais criticité, conformité, contrats, exigences d’assurance et capacité d’exploitation les rendent impropres à un premier pilote sans partenaire/mandat approprié.
- **Aucune taille de marché, fréquence du problème en entreprise privée, volonté de payer, intégration réelle ou performance comparée n’est démontrée.** Il n’y a donc pas de classement statistique ni de score fabriqué.

**Confiance :** modérée pour la définition du problème et les risques IAM généraux; faible pour la demande des entreprises privées béninoises et le meilleur secteur; faible pour la proposition commerciale et le consentement à payer; nulle pour une cible client nommée, car aucune organisation n’a été examinée.

## 2. Méthode, niveau de preuve et limites

Cette étape est une recherche documentaire, pas une étude terrain. Ont été examinés le code et les documents du dépôt, la fiche officielle ASIN et son rapport annuel de vulnérabilités/incidents, les métadonnées de l’enquête Entreprises 2024 de la Banque mondiale, une publication de la Banque mondiale sur l’identité de base au Bénin, la stratégie numérique nationale ASIN, le Code du numérique déjà étudié dans P03, NIST SP 800-63B-4 et RFC 9700. Les pages produit et sources de comparaison d’IdP déjà examinées sont conservées dans [P08](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md) et son registre de sources.

| Niveau | Interprétation dans ce rapport |
|---|---|
| **Fait du dépôt** | Artefact ou code observé; n’établit pas une utilisation client ou une qualité de sécurité. |
| **Fait d’une source publique** | Ce qu’une source identifiée rapporte dans son périmètre; sa méthode et ses biais restent pertinents. |
| **Déclaration du porteur** | L’orientation/autorisation rapportée par l’utilisateur; ne devient pas preuve de marché ou de test. |
| **Hypothèse** | Proposition falsifiable à vérifier auprès d’organisations. |
| **Recommandation** | Orientation de travail fondée sur les preuves disponibles, révisable et non garantie de succès. |
| **Résultat d’essai** | Aucun nouvel essai technique, utilisateur, benchmark ou entretien n’a été fait pendant cette recherche. |

**Limites majeures :** aucune entrevue, questionnaire, observation d’un processus, dépense, devis, audit d’un concurrent, échantillon de clients ou test d’intégration n’a été réalisé. Le fichier microdonnées de l’enquête WBES n’a pas été téléchargé ni analysé. Les pratiques décrites plus loin comme courantes ou possibles sont des scénarios à confirmer, pas une enquête béninoise. Les documents internationaux (NIST, IETF) sont des références techniques, pas des obligations juridiques béninoises. Les sources publiques relatives aux administrations/OIIC ne sont pas représentatives du secteur privé.

## 3. État réel d’EM AUTH : capacité et frontière

| Capacité / élément | Ce qui est présent ou rapporté | Valeur potentielle | Ce qui n’est pas établi |
|---|---|---|---|
| Banc d’identité | Banc Keycloak/PostgreSQL synthétique, rapporté comme ayant fonctionné sur le poste utilisateur; G2 ne vise que cette portée. | Vérifier des flux et développer prudemment sans données client. | Pas un service client, une capacité de production, un SLA, ni une preuve de sécurité globale. |
| Connexion fédérée web | Code de BFF Express/OIDC et ressource synthétique dans le dépôt; suites de tests présentes. | Déléguer l’authentification d’une application web au lieu de construire un protocole propriétaire. | Pas une intégration avec l’application d’un client; pas de compatibilité universelle ni de performance mesurée. |
| MFA et récupération | Modules/livrables de développement S05 et tests existent. | Réduire les risques d’accès par mot de passe seul et structurer le support. | Les résultats de labo ne prouvent pas l’expérience de vrais utilisateurs, une indépendance humaine en pilote, ou une résistance complète au phishing. |
| Suspension, retrait et rejeu S06 | Contrat/tests-first; modules attendus absents selon l’audit Phase A; rejeu précédemment rapporté avec des échecs. | C’est le chaînon central entre « login central » et contrôle du départ/perte d’accès. | Pas de comportement lifecycle complet, délai de révocation mesuré sur RP/API réel, ou mandat d’essai hors périmètre. |
| Exploitation, support et mobilité | Roadmap et documents opérationnels futurs; le web est la première étape, une évolution mobile est possible. | Service accompagné et parcours cohérents web/mobile à terme. | Pas d’opérateur de production, de relève, de restauration répétée, d’application mobile ni de modèle de coûts établi. |

**Frontière produit :** EM AUTH peut authentifier et transmettre une identité/claims selon un protocole. L’application métier doit encore décider les permissions sur ses données et opérations. Un système IAM ne prouve pas à lui seul l’identité civile du titulaire, ne devient pas le référentiel RH, ne remplace pas la sécurité des postes, la sauvegarde, la détection d’incident, la conformité, ni l’autorisation métier.

## 4. Problème réel, personnes touchées, conséquences et risques

### Formulation testable du problème

> Pour une organisation ayant au moins une application web à protéger, les responsables ne peuvent pas toujours démontrer que seuls les collaborateurs et partenaires habilités accèdent à cette application, que les facteurs/récupérations sont adaptés, et que la fin d’habilitation ferme réellement les accès et sessions concernés. Cette maîtrise peut être manuelle, fragmentée entre l’application et les identités, ou difficile à exploiter et à auditer. Il faut établir si ce problème existe dans le segment choisi et si sa conséquence justifie une solution additionnelle.

Ce problème est plus précis que « les mots de passe sont faibles », mais ne présume pas qu’un client privé particulier le subit. Au Bénin, l’ASIN a publié un rapport sur les vulnérabilités/incidents 2025 dans les **institutions étatiques et opérateurs d’infrastructures d’information critiques (OIIC)**. Il décrit notamment des faiblesses de contrôle d’accès et d’authentification, ainsi que des identifiants exposés; le rapport précise que les entités privées ne sont pas incluses sauf OIIC. Cela confirme un signal de risque public dans le périmètre couvert, **pas** la prévalence dans les PME privées. Plusieurs tableaux du rapport donnent des décomptes différents pour certaines vulnérabilités; les nombres détaillés ne sont donc pas réutilisés ici comme métrique unique.

La WBES 2024 du Bénin est une enquête représentative des établissements privés **formels** de son univers (au moins cinq employés), 364 observations dans le fichier référencé. Son questionnaire porte notamment sur l’infrastructure, les interruptions Internet et les pratiques de gestion. Les métadonnées ne mesurent pas directement la maturité IAM, la qualité MFA, les récupérations ou les retraits de droits. Le fichier de microdonnées n’a pas été analysé ici; ces 364 établissements ne sont ni le nombre de clients potentiels ni une estimation du marché IAM.

### Acteurs concernés (profils humains, non rôles logiciels imposés)

- **Utilisateur/collaborateur :** veut accéder sans effort excessif; risque de compte volé, facteur perdu, poste partagé, réseau faible, verrouillage ou exclusion si méthodes inadaptées.
- **Responsable métier/propriétaire de l’application :** décide qui a besoin de quels droits; risque de droits excessifs, retrait tardif et indisponibilité du service.
- **Administrateur identité/informatique :** configure comptes, facteurs, règles et intégrations; peut être seul ou dépendre d’un prestataire — à découvrir, pas à présumer.
- **Support/opérateur :** traite incidents et récupérations; risque d’ingénierie sociale, d’erreur, d’auto-approbation ou de responsabilité floue.
- **Direction/acheteur/responsable des risques :** porte coût, continuité et acceptation; manque de visibilité entre licence IAM déjà payée, travail interne et coût d’une nouvelle couche.
- **Prestataire/éditeur/hébergeur :** peut fournir l’IdP, l’intégration, les notifications, l’hébergement ou le support; ajoute dépendances, contrats et accès à qualifier.

Pour toute action sensible où une séparation humaine est requise, deux comptes ne prouvent pas deux personnes indépendantes. La procédure et la preuve doivent identifier deux personnes habilitées distinctes; les noms et disponibilité sont à déterminer avec l’organisation.

### Conséquences possibles (risques, non incidents client observés)

| Défaillance | Conséquence potentielle | Contrôle/mesure à vérifier |
|---|---|---|
| Identifiants compromis ou réutilisés | Accès non autorisé, exposition de données, fraude ou interruption. | MFA appropriée, détection, droits minimaux et application/API protégées. |
| Récupération faible ou support trompé | Reprise du compte par un fraudeur, ou rejet indu d’un utilisateur légitime. | Preuve indépendante proportionnée, revue humaine, notification et voie de recours. |
| Départ/suspension non propagé | Session persistante, jetons ou accès locaux encore valides. | Mesurer chaque RP/API/chemin local; une désactivation IdP n’établit pas la fin de toutes les sessions. |
| IdP indisponible ou réseau coupé | Blocage des utilisateurs, dont administrateurs; procédures de secours contournant la sécurité. | Dépendances, modes de panne, accès d’urgence, disponibilité et exercice de reprise. |
| Ajout d’un proxy/IdP en parallèle | Chemin direct non protégé, identité/mapping erronés, élargissement du rayon d’impact. | Inventaire des routes/API/comptes locaux et tests de bypass. |
| Journalisation excessive ou service externalisé | Exposition de données personnelles, secrets, identifiants ou accès support. | Minimisation, contrôle des journaux, contrats, pays/flux, conservation et formalités P03. |
| Complexité/UX mal adaptée | Abandon, partage de facteurs, tickets, repli vers un facteur plus faible. | Test sur appareils, langues, handicap/accessibilité, connexion et assistance réels. |

## 5. Pratiques actuelles et alternatives à comparer

Aucune observation locale de processus d’entreprise n’a eu lieu. Cette matrice sépare les pratiques probables à **questionner** des alternatives documentées et des limites à vérifier.

| Pratique ou solution possible | Ce qu’elle résout / avantage | Limite ou risque | Découverte nécessaire |
|---|---|---|---|
| Comptes locaux par application, mots de passe et réinitialisation par support | Fonctionne sans nouveau IdP; application autonome. | Départs, MFA, comptes admin et journaux peuvent être incohérents entre outils. Ce n’est pas établi dans une organisation béninoise donnée. | Recenser comptes, admins, reset, comptes techniques et temps de retrait. |
| Identité existante Microsoft/Google ou autre IdP | MFA/SSO et administration peuvent être déjà disponibles et financés; moindre migration. | La fonction exacte dépend de l’offre, de la configuration, de l’app et du support; une licence seule n’est pas une preuve d’activation. | Inventorier tenant, plan, applications, politiques, comptes locaux et droits réellement opérants. |
| Répertoire et procédures manuels (courriel/ticket/tableur) | Peu d’outillage supplémentaire, parfois adéquat à faible volume. | Erreurs humaines, absence de validation/fraîcheur, piste d’audit et double contrôle faibles si le processus est informel. Hypothèse, pas constat local. | Demander un parcours récent anonymisé et preuves d’approbation/exécution. |
| Intégrateur ou prestataire informatique | Expertise et exploitation peuvent être externalisées. | Compétences IAM, limites de mandat, temps de réponse, accès aux données et relève à vérifier. | Identifier qui opère, contrat, références vérifiables, périmètre et coût. |
| IdP auto-hébergé (Keycloak/autre) | Contrôle, standards et personnalisation; le logiciel peut éviter une redevance par utilisateur. | L’organisation doit payer l’infrastructure, la disponibilité, les correctifs, sauvegardes, sécurité et support; « licence gratuite » ≠ TCO nul. | Capacité et coût de l’opérateur; test de reprise et compétences. |
| IdP géré (Entra, Auth0, Okta, autre) | Réduit l’exploitation de l’IdP par le client et offre des fonctions commerciales prêtes. | Contrat, coût variable, réseau, export, support, disponibilité et transferts de données à examiner. | Prix/plan local daté, tenant existant, régions, clauses et sortie. |
| Aucun changement / acceptation du risque | Évite migration et coût supplémentaire lorsque la protection actuelle suffit. | Conserve le risque seulement s’il reste réel; une solution supplémentaire peut empirer la résilience. | Comparer la baseline et l’écart; si aucun écart prioritaire, ne pas vendre EM AUTH. |

La norme NIST décrit les niveaux de garantie d’authentification et le cycle des authentificateurs; l’IETF RFC 9700 actualise les bonnes pratiques de sécurité OAuth. Ce sont des repères techniques, pas la preuve que chaque organisation a besoin d’un IdP, ni une certification d’EM AUTH.

## 6. Ce qu’EM AUTH apporte potentiellement : lien fonctionnalité → valeur

| Fonction ou capacité | Changement d’usage possible | Valeur métier éventuelle | Preuve nécessaire / limite |
|---|---|---|---|
| OIDC/SSO sur une application | Une identité fédérée au lieu de mécanismes indépendants | Moins de connexions dispersées et administration plus cohérente | Flux autorisé, application intégrable, chemins locaux clos, temps de parcours mesuré; SSO ajoute une dépendance centrale. |
| Authentification renforcée/step-up | Facteur supplémentaire pour compte privilégié ou opération sensible | Réduit le risque d’accès par seul mot de passe | Compatibilité, accessibilité et résistance au phishing mesurées; MFA ne bloque pas toutes les attaques ni les sessions volées. |
| Enrôlement/récupération cadrés | Parcours répétable et preuve de contrôle | Moins d’improvisation support, réduction de fraude et de blocage | Test utilisateurs et attaque support; indépendance humaine démontrée; aucune baisse d’assurance par secours. |
| Suspendre/désactiver et révoquer les accès | Coordination entre IdP, RP, API et comptes locaux | Limiter le temps pendant lequel un ancien accès reste utilisable | Délais constatés par cible et seuil accepté; pas de révocation universelle par le seul IdP. S06 incomplet selon l’audit. |
| Journal d’administration/événements | Traçabilité des changements importants | Aider revue et enquête, répartir les responsabilités | Journaux minimisés, protégés, horodatés et relus; un log n’est pas une preuve de non-répudiation absolue. |
| Intégration/support en français | Configuration et procédure adaptées à une équipe sans spécialiste IAM interne | Réduire la charge de mise en place et le fossé entre produit et exploitation | Entretiens, coûts de support, capacité et responsabilité contractuelle; avantage local non comparé par enquête. |

**Proposition de valeur à tester :** « Nous aidons une organisation béninoise à connecter une application web à l’identité qu’elle possède déjà, ou à un IdP standard si nécessaire, puis à rendre mesurables l’authentification, la récupération et la fin d’accès — avec un opérateur et un coût explicités. » Si la protection native suffit, proposer une prestation d’évaluation/intégration plutôt qu’une nouvelle plateforme.

## 7. Comparaison des catégories de cibles

La pertinence IAM n’est pas la même chose que la capacité d’acheter, la facilité de tester ou la priorité d’un premier pilote. Les appréciations ci-dessous sont qualitatives, basées sur les sources disponibles et les exigences du produit; elles ne sont ni scores, ni estimations de fréquence, ni validation de demande.

| Catégorie | Problème/indices pertinents | Solutions et compatibilité probables à vérifier | Coût, réglementation, support et risques | Appréciation de démarrage |
|---|---|---|---|---|
| **PME formelle / organisation intermédiaire de services avec web app** | Besoin possible de protéger un outil interne/partenaires; demande privée béninoise non mesurée. WBES donne une base possible pour le secteur formel ≥5 employés, sans IAM. | OIDC ou IdP bureautique possible; inconnus tant que l’application, l’IdP, les comptes locaux et l’accès direct ne sont pas inventoriés. | Ressources informatiques parfois limitées : solution gérée ou accompagnement peut être plus pertinent que l’auto-hébergement; capacité réelle à financer/assurer le support inconnue. | **Priorité de découverte/pilote contrôlé** si les critères d’éligibilité sont réunis; profil équilibrant risque et testabilité, mais non prouvé comme meilleur marché. |
| **Éducation (établissement/plateforme)** | Comptes d’employés, apprenants et appareils partagés; ASIN signale des vulnérabilités de systèmes du secteur public enseignement dans son périmètre. Pas de données spécifiques sur établissements privés. | Portails web souvent hétérogènes; annuaire/SSO et groupes à qualifier; rôles élève/parent/personnel peuvent varier. | Mineurs et données éducation possibles; pics saisonniers, support, accessibilité et appareils partagés; transfert et responsabilités à examiner. | **Secondaire**, intéressant si un propriétaire et une application non critique sont disponibles; pas un premier choix sans délimiter personnes/données. |
| **Finance / paiements / microfinance** | Signaux de vulnérabilités et fuites d’identifiants dans le secteur financier public/couvert par ASIN; criticité élevée. | Nombreux contrôles et IdP existants probables, mais aucun inventaire d’organisation; protocoles et permissions métier complexes. | Sensibilité, réglementation/contractualisation, fraude et continuité exigent preuves et capacités élevées; coût d’audit/support à déterminer. | **Forte pertinence de risque, faible adéquation comme premier pilote autonome**; cible secondaire/partenaire expert après assurance, revue juridique et mandat. |
| **Institutions publiques / OIIC** | C’est précisément le périmètre du rapport ASIN 2025, qui documente des problématiques d’accès/authentification et la nécessité de remédiations. | Systèmes intégrés et politiques publiques; intégration et achat à qualifier institution par institution. | Environnement hautement sensible, gouvernance/procurement et politiques nationales; règles de qualification des fournisseurs de services de sécurité numérique à examiner si l’offre entre dans le champ, sans présumer qu’elles s’appliquent à tout logiciel. | **Priorité stratégique/partenariat, pas pilote immédiat** sans organisation sponsor, qualification et capacité de livraison adaptées. |
| **Santé / établissements de soins** | Besoin d’accès aux dossiers et systèmes médicaux potentiellement sensible; aucune source consultée ne mesure le problème IAM de ces établissements béninois. | Applications métier souvent intégrées au système de soins; compatibilité réelle inconnue. | Sensibilité des données, disponibilité et accès de secours; exposition élevée si la migration échoue. | **Différer** jusqu’à une étude sectorielle et un partenaire clinique/IT. |
| **Grande entreprise privée / groupe multi-sites** | Cycle employés, prestataires et comptes privilégiés complexe; problème potentiel mais non observé. | Possibilité d’un IAM existant et d’une équipe sécurité qui rendrait une nouvelle plateforme redondante; intégrations nombreuses. | Capacité d’achat supérieure possible mais procurement, intégration, tests, SLA et exigences d’assurance lourds. | **À servir après preuve d’intégration et d’exploitation**, ou directement en service d’intégration si une demande spécifique apparaît. |
| **Entreprise numérique / éditeur SaaS / intégrateur** | Problèmes de SSO client (CIAM/B2B), onboarding/offboarding partenaire, MFA ou fédération possibles. | Bonne familiarité web/protocoles; peut préférer développer ou acheter Auth0/Entra/Keycloak. Besoin de tenant B2B et SAML/SCIM change la conception. | Exigences de disponibilité et compatibilité multi-clients élevées; marché concurrentiel; risque de dériver vers SaaS multi-tenant prématuré. | **Cible secondaire ou partenaire de co-conception**, pas confondre avec un service IAM pour employés. |
| **Microentreprise/informel sans application web ni interlocuteur IT** | Sécurité des comptes personnels et mobiles possible, mais EM AUTH B2B/OIDC peut ne pas correspondre. | Suites mobiles natives, mots de passe/2FA du fournisseur ou assistance de proximité peuvent mieux répondre. | Budget/support très limités; coût de vente et d’exploitation peut dépasser la valeur d’un IdP. | **Ne pas cibler comme premier client plateforme** sans preuve d’usage/application et modèle d’assistance soutenable. |
| **Organisation utilisant déjà un IdP correctement configuré** | Besoin IAM déjà partiellement résolu; peut subsister un écart lifecycle/intégration. | Renforcer l’existant est la meilleure alternative; Entra/Google/Keycloak/etc selon environnement et contrat. | Ajout d’un second IdP peut doubler les politiques, comptes, sessions, coûts et pannes. | **Cible uniquement s’il existe un écart résiduel documenté**; sinon EM AUTH ne doit pas être vendu comme nouvelle couche. |

### Conditions d’éligibilité du profil prioritaire

1. Le client réel, le responsable métier, le propriétaire de l’application et l’opérateur sont identifiés.
2. Un problème récent et concret est décrit avec exemples expurgés : accès indu, retrait lent, récupération risquée, erreurs d’administration ou coût de support. « On veut du SSO » seul n’est pas une preuve.
3. Une baseline est documentée : IdP, forfaits/licences déjà payés, comptes locaux, MFA, source de départ/changement, sessions RP/API, support, coûts et chemins de secours.
4. Il existe une application web à criticité modérée permettant des essais autorisés; accès directs et sessions peuvent être vérifiés. Pas de pilote sur application vitale tant que la sécurité et le retour arrière ne sont pas établis.
5. Le client dispose d’un administrateur ou d’un prestataire compétent et d’une personne distincte pour approuver les actions sensibles; EM AUTH n’assume pas silencieusement la fonction métier ou réglementaire du client.
6. Le scénario peut être testé par étapes, avec données fictives jusqu’aux autorisations requises, indicateurs concrets et possibilité de revenir en arrière.
7. Les coûts complets et obligations légales/contractuelles ont un chemin d’analyse avant tout engagement réel.

Si l’une de ces conditions manque, poursuivre la recherche et évaluer une autre cible; ne pas transformer l’obstacle en validation implicite.

## 8. Cible prioritaire et secondaire recommandées

### Cible principale — profil opérationnel, pas secteur fermé

Une **organisation privée formelle béninoise** (services professionnels, distribution/commerce organisé, logistique ou établissement de services numériques/éducatifs selon les candidatures disponibles) qui possède une application web de gestion à criticité modérée, des utilisateurs et administrateurs clairement désignés, un système d’identité déjà en place ou un propriétaire capable de le définir, et un défaut documenté que l’IdP natif ou l’application ne résout pas. L’organisation doit accepter une intégration contrôlée et disposer d’un point de contact informatique et d’un support de secours.

Le choix d’une organisation formelle rend les responsabilités, contrats et baselines de système plus traçables; la WBES décrit bien un univers formel et offre des questions utiles sur connectivité/gestion, mais ne démontre pas que ce profil demande EM AUTH. Aucun effectif minimum, secteur, technologie, budget ou client n’est posé comme fait.

### Cible secondaire

- Établissement d’enseignement ou organisme de formation avec un portail interne/partenaire, s’il y a un responsable des comptes, une politique de mineurs et un pilote isolable.
- Éditeur de logiciel/intégrateur cherchant une intégration OIDC ou un service d’accompagnement; seulement si l’usage est clairement workforce/partenaire, et non une plateforme grand public multi-tenant sans budget/contrôle.
- Finance, santé, administration/OIIC comme futurs partenaires à forte valeur sociale ou sécuritaire après qualification de l’offre, sécurité, réglementation, support, contrats et autorisations.

### Cibles écartées ou différées

- **Nouveau fournisseur d’identité dans toute organisation par défaut :** écarté; l’IdP existant est la baseline et peut être suffisant.
- **Banque, paiement, santé ou services publics comme tout premier déploiement réel :** différé, pas parce que le besoin serait faible, mais parce que la criticité, l’intégration, la conformité, la responsabilité et l’assurance exigées sont plus lourdes.
- **Micro-organisation sans application web ni opérateur :** différée, le produit actuel pourrait ajouter une dépendance sans valeur prouvée.
- **SaaS multi-tenant/CIAM régional ou identité nationale :** hors cible initiale; différentes responsabilités (B2B/consommateurs), modèle d’isolation, volumes, risque, budget et conformité. L’identité nationale béninoise (NPI/fID) aide à établir une identité de base pour l’accès à certains services; elle ne remplace pas l’IAM de personnel et ne justifie pas qu’EM AUTH collecte des identifiants nationaux ou biométriques.

### Portée régionale Afrique de l’Ouest

Le programme d’identité de base WURI de la Banque mondiale couvre plusieurs pays d’Afrique de l’Ouest, dont le Bénin, le Burkina Faso, le Niger et le Togo; il vise l’identification fondamentale et l’accès aux services, pas l’IAM des collaborateurs d’une organisation ni une demande d’achat EM AUTH. Ce programme confirme que l’identité numérique est un sujet régional, mais ne permet pas de transposer un modèle commercial ou réglementaire du Bénin vers un autre pays. Aucune comparaison pays-par-pays de clients, d’IdP, de prix, d’intégrateurs et de droit n’a été réalisée ici. La recommandation garde donc le Bénin comme premier contexte de découverte; toute extension CEDEAO/UEMOA exigera une recherche locale par pays et une preuve d’interopérabilité.

### Conditions pour changer la recommandation

- En entrevue, si les organisations admissibles disent que l’IdP natif répond déjà aux risques, choisir l’intégration, la configuration et le service d’exploitation plutôt qu’un nouvel IdP.
- Si des applications privées ne peuvent être intégrées, mais qu’un portail contrôlé d’un partenaire offre un cas concret, comparer une passerelle seulement avec preuve d’absence de bypass; ne pas étendre le périmètre à tout le réseau.
- Si une organisation publique/finance demande une solution, étudier partenaire/qualification et critères d’achat avant d’affirmer que l’entreprise peut fournir le service.
- Si aucun responsable/support ou coût soutenable n’existe, ne pas lancer un pilote; réviser le modèle commercial ou arrêter le développement du périmètre cible.
- Si l’évolution mobile devient prioritaire, requalifier l’UX, les appareils et les contrats du client; ne pas commencer une application mobile avant les preuves demandées et une décision dédiée.

## 9. Contexte d’utilisation recommandé

### Organisation et utilisateurs

- **Organisation cliente :** décide finalités, identités, habilitations, niveau de criticité et risques. Son responsable métier/propriétaire d’application est la source d’autorité pour les droits.
- **Utilisateur :** employé, agent ou partenaire nommément éligible; peut utiliser ordinateur ou téléphone, appareil partagé, navigateur moins récent ou connexion variable — la proportion de ces cas reste à découvrir.
- **Administrateur/IT :** configure IdP, application et accès; peut être employé ou prestataire, mais ses pouvoirs et accès d’urgence doivent être nommés.
- **Opérateur de service EM AUTH (si modèle retenu) :** applique uniquement les tâches, fenêtres et accès contractuels; n’est pas la source d’autorité sur l’emploi ou les droits métier.
- **Support et approbateurs :** fonctions humaines définies par procédure, avec deux personnes distinctes lorsqu’un double contrôle sensible est nécessaire. Ces fonctions ne sont pas automatiquement des rôles dans le logiciel.

### Parcours d’usage

1. **Onboarding :** autorité organisationnelle demande l’accès; responsable métier valide l’application et les droits; opérateur applique un compte et politique d’authentification; utilisateur établit son facteur; preuve d’approbation et résultat restent traçables.
2. **Connexion :** l’utilisateur ouvre l’application; l’application délègue vers IdP standard; l’utilisateur se réauthentifie ou fait du step-up selon la politique; RP vérifie l’assertion et garde les permissions métier. Aucun jeton ou secret n’est exposé/stocké inutilement au navigateur.
3. **Changement de rôle :** propriétaire confirme le changement; privilèges non maintenus sont retirés des cibles et comptes locaux; opérations et échecs sont réconciliés.
4. **Perte de facteur/récupération :** personne signale via un canal identifié; vérification/procédure graduée; approbation indépendante si sensible; facteur remplacé et anciennes sessions/jetons traités selon le périmètre prouvé; notification prévue.
5. **Suspension/départ :** autorité source déclenche la demande; blocage nouvelle connexion; révocation IdP, RP, API et comptes hors fédération; mesures horodatées jusqu’au dernier accès refusé; échec escaladé au lieu d’un « succès » global.
6. **Incident ou panne :** isoler, protéger accès d’urgence, conserver preuves, rendre le système ou le compte à l’état sûr; tester disponibilité/reprise et expliquer aux utilisateurs sans contourner MFA.

### Échecs à concevoir/tester

Réseau ou IdP indisponible; MFA inaccessible/perdue; opérateur absent; adresse de récupération changée par fraude; utilisateur homonyme ou compte recyclé; source d’emploi en retard; RP/API hors ligne; jeton d’accès valide après départ; session locale ou mobile directe; comptes de secours non surveillés; horloge/certificat expiré; journal indisponible; restauration ressuscitant un droit révoqué; appareil partagé laissant une session; impossibilité d’utiliser une méthode avec besoins d’accessibilité; fournisseur/sous-traitant ou région indisponible. La plupart restent des scénarios de conception, pas des incidents observés chez un client.

## 10. Environnements, architecture et stack

### Décision de principe : la stack dépend de la cible et de l’opération

| Option | Quand elle est la meilleure piste | Bénéfice potentiel | Coût/risque et conditions |
|---|---|---|---|
| **A. IdP déjà détenu par l’organisation** | Le client a Microsoft Entra, Google Workspace ou un IdP compatible, correctement licencié et administré. | Moins de composants/migration; bénéficiaire de l’investissement existant; connexion et récupération peuvent rester chez le fournisseur choisi. | Vérifier les fonctionnalités réellement incluses, la couverture de l’application, l’export, la session, la conformité et le support. C’est la baseline par défaut, pas un choix automatique. |
| **B. IdP auto-hébergé Keycloak** | Le besoin exige maîtrise de configuration/hébergement et le client/partenaire possède des compétences d’exploitation, accès et relève. | Standards OIDC/SAML, contrôle de l’instance, pas de licence par siège pour le logiciel. | Infrastructure, correctifs, base, secrets, sauvegardes, monitoring, réponse et support restent à financer. La machine de laboratoire n’est pas une infrastructure de production. |
| **C. IdP géré/Auth0/Entra/Okta/équivalent** | Le coût d’exploitation interne est supérieur au coût contractuel et les clauses/régions sont acceptables. | Opérations centrales et fonctions prêtes par le fournisseur. | Abonnement, connexion Internet, fournisseur, SLA réel, export, régions et traitement à qualifier; prix et plan locaux non obtenus. |
| **D. EM AUTH comme couche IAM propriétaire** | Seulement si le cas et une lacune d’offre sont documentés, le coût complet et l’exploitation sont couverts et la valeur dépasse A–C. | Contrôle et adaptation locale potentiels, parcours intégré. | Porte d’évidence la plus élevée: sécurité, développement, support, vulnérabilités, continuité, conformité et coût de toutes les opérations. Ne pas choisir pour justifier le code déjà écrit. |

### Stack de travail recommandée pour les sprints actuels

La pile déjà utilisée — Keycloak, PostgreSQL, BFF Node/Express, OIDC Authorization Code + PKCE, interface web React — est **cohérente pour poursuivre un laboratoire et construire une intégration web par étapes**. Les choix de versions doivent rester corrigés/épinglés comme déjà défini dans les fichiers de référence. Je ne recommande pas de réécriture à partir de cette recherche. Cette continuité n’établit pas que la pile est la meilleure pour le futur client, le meilleur coût, le meilleur débit ou une production.

- Pour une application web, le BFF/session serveur peut éviter d’exposer les jetons au navigateur; vérifier CSRF, cookie, état de session et logout de bout en bout.
- Pour une application mobile ultérieure, employer un client natif OAuth/OIDC public utilisant le navigateur système et PKCE; aucun secret client intégré à l’application mobile. Les sessions web et mobiles ne sont pas identiques; ce choix est une contrainte d’évolution, pas un début de développement mobile.
- Ne pas créer un IdP ou une cryptographie maison; les privilèges d’application restent évalués côté RP/API.
- Isoler l’administration, les données de laboratoire et les secrets. En production, séparer comptes/droits selon analyse, sauvegarder, mesurer la restauration et maintenir des correctifs.
- Pour la performance: aucune mesure de charge/latence n’existe. Distinguer délai de redirection OIDC, réponse IdP, base de données, réseau mobile, OTP/e-mail et application; établir une baseline avant de promettre un délai.
- Pour le confort: tester parcours français, navigateur mobile, clavier/lecteur d’écran, appareil partagé, pertes réseau, réenrôlement et aide. Ne pas supposer que téléphone/smartphone ou couverture permanente sont disponibles.

## 11. Modèle de service et d’exploitation

Un projet qui déploie un IdP ajoute un composant critique : quelqu’un doit surveiller, appliquer les mises à jour, protéger les secrets, faire des sauvegardes, restaurer, traiter les comptes d’urgence, répondre aux incidents et assister les utilisateurs. Un abonnement géré transfère certaines activités mais non la responsabilité de décision sur les accès ou la conformité du traitement.

Avant un pilote, fixer : propriété du tenant/domaine/base; opérateur, suppléant et approbateurs; heures de support et escalade; gestion des comptes d’urgence; coûts/licences/taxes/devis; pays de stockage et d’accès support; contrats; sauvegarde/restauration, export/suppression; objectifs et mesure. Aucun de ces paramètres ne peut être inventé à partir du prototype ou de la roadmap.

L’ASIN publie les règles et une liste de fournisseurs qualifiés de services de sécurité numérique pour certains contextes publics/OIIC. Le projet doit obtenir une analyse juridique/contractuelle avant de vendre des prestations qui pourraient entrer dans ce régime; la présente étude **ne conclut pas** que toute licence logicielle EM AUTH exige cette qualification, ni que le régime s’applique à tous les clients.

## 12. Hypothèses et critères de réfutation

| ID | Hypothèse | Preuve à rechercher | Réfutation / suite |
|---|---|---|---|
| H3-01 | Au moins un profil privé a un problème d’accès non résolu par son IdP/app existant. | Entretiens de 4 profils (direction/acheteur, IT, propriétaire application, utilisateur/support) dans plusieurs organismes; exemples expurgés et baseline. | Si solutions actuelles suffisent, positionner l’offre en accompagnement ou changer de problème. |
| H3-02 | Une application concrète peut déléguer l’authentification et permettre retrait mesurable. | Documentation/édition, owner et essai autorisé OIDC/SAML, accès directs, sessions RP/API. | Si bypass ou incompatibilité irréparable, exclure ce cas et tester un autre; ne pas promettre « SSO partout ». |
| H3-03 | Le coût marginal d’EM AUTH est inférieur à la valeur pour l’organisation. | Offre/licence existante, heures d’admin, intégration, support, frais et coûts d’incident documentés. | Si coût/complexité dépasse le bénéfice, réutiliser l’existant ou ne pas lancer. |
| H3-04 | Récupération, MFA et sortie d’accès restent compréhensibles et exploitables par les profils. | Exercices non productifs puis recherche utilisateurs avec consentement/autorisation, parcours d’échec; mesure de charge et accessibilité. | Revoir le facteur/service ou arrêter la proposition; aucun secours plus faible par défaut. |
| H3-05 | Une organisation peut exploiter l’identité sur toute sa durée de vie. | RACI, opérateurs et suppléants, support, plan de correctifs, incidents et exercice restauration. | Fournisseur managé ou partenariat; si aucun opérateur responsable, pas de service. |
| H3-06 | Une proposition indépendante de l’IdP peut apporter une différenciation locale. | Comparaison réelle d’offres disponibles, langue/support, intégration, contrat, prix et réversibilité. | Ne pas revendiquer différenciation locale sans preuves; partenariats/consulting ou statu quo. |
| H3-07 | Le ciblage régional peut être reproduit dans des pays voisins. | Analyse pays par pays des textes, produits, intégrateurs, devis, pratiques et langues; interlocuteurs locaux. | Limiter au Bénin tant que les écarts ne sont pas évalués. |

## 13. Plan de découverte terrain et données à demander

Aucun accès à une organisation n’est demandé ni réalisé par ce rapport. Lorsque le porteur autorisera le recrutement et que les obligations P03 seront qualifiées, comparer des rôles dans plusieurs organisations au lieu d’interroger une seule entreprise et généraliser.

Questions ouvertes prioritaires :

1. « Racontez la dernière fois où un collaborateur a commencé, changé de fonction ou quitté l’organisation. Qui a demandé/validé et comment l’accès à chaque application a-t-il été retiré ? »
2. « Que s’est-il passé la dernière fois qu’une personne a perdu son téléphone/facteur, qu’un compte a semblé compromis ou que l’IdP/le réseau était indisponible ? »
3. « Quelles identités, licences, systèmes d’authentification et contrats utilisez-vous déjà ? Lesquels sont réellement activés et administrés ? »
4. « Quels accès restent locaux/administrateurs, comptes prestataires, comptes partagés ou API ? Qui en est propriétaire ? »
5. « Quels incidents/tickets et temps de support sont documentés ? Quelle part est cause IAM plutôt que poste, réseau ou autorisation métier ? »
6. « Quelles intégrations, appareils, langues, canaux support, exigences d’accessibilité et connexions doivent fonctionner ? »
7. « Qui paie, opère, accepte le risque et doit répondre à une panne, une récupération ou une demande légale ? »
8. « Si rien n’était changé, quel effet mesurable aurait cette décision ? Que peut corriger l’offre déjà payée ? »

Collecter seulement des faits minimaux et autorisés. Ne pas demander noms d’utilisateurs, secrets, mots de passe, OTP, tokens, copies d’identité, données de santé/finance ou journaux bruts. Séparer notes anonymisées, base juridique, consentement de participation et mandat de l’organisation; un entretien n’autorise ni accès ni test du système.

## 14. Conditions de pilotage et décisions nécessitant le porteur

### Conditions encore à satisfaire (recherche continue, pas arrêt passif)

- choisir une organisation candidate à partir d’un problème documenté et d’une comparaison de solutions présentes;
- identifier l’application, son propriétaire, protocole, comptes locaux, API, sessions et chemins d’accès;
- qualifier les sources d’identité, rôles humains, opérateur et support; organiser une preuve humaine distincte du double contrôle logiciel;
- établir budget/TCO, opérateur, sauvegarde, reprise, supervision, support et conditions de réversibilité;
- vérifier la qualification légale des traitements, fournisseurs et éventuelle prestation de sécurité;
- définir les tests de sécurité/interop/accessibilité, niveau de test, seuils et autorisations adaptées;
- distinguer les jalons de construction Sprint 6/7, pilote, service et production. L’autorisation donnée pour avancer sprint par sprint ne vaut pas mise en production ni permission de toucher un système client réel.

### Décision de travail retenue sans arbitrage majeur

Conserver l’orientation « intégration et accompagnement d’accès à une application web » mais rendre **l’existant d’abord** et le cycle de vie/retrait mesuré explicites. Explorer en premier le profil privé formel éligible ci-dessus et un profil éducation comme comparaison. Aucun nouveau secteur, IdP, fournisseur, modèle de prix ou cible nominative n’est « approuvé » sur la seule base de cette étude.

### Arbitrages à demander plus tard, lorsque les preuves seront disponibles

- l’organisation et l’application à retenir, sa criticité et la source d’identité faisant autorité;
- choisir service d’intégration, instance auto-hébergée dédiée, IdP géré ou plateforme EM AUTH; ne pas choisir sans comparaison de TCO et contrôles;
- acceptation des responsabilités, budget, niveau de support, disponibilité/reprise, contrats et exigences de sécurité;
- toute cible de marché, promesse, prix, pilote, traitement de données réelles ou production.

## 15. Recherche supplémentaire à mener pour chaque point bloqué

La méthode demandée par le porteur est appliquée comme règle de travail : chaque obstacle identifié doit déclencher une **fiche de recherche**, et non la seule mention « bloqué/en attente ».

1. Reformuler le blocage sous forme de question vérifiable et préciser la conséquence sur l’utilisateur/organisation.
2. Chercher d’abord les textes officiels, guides d’autorité, standards, docs éditeur, données statistiques publiques; ensuite études et offres commerciales secondaires, en les identifiant comme telles.
3. Prioriser Bénin, puis sources régionales Afrique de l’Ouest/CEDEAO/UEMOA, puis sources internationales utiles avec explication de leur transférabilité.
4. Enregistrer URL, titre/auteur, date de publication/accès si disponible, passage, méthode, périmètre, biais et limite; vérifier la source primaire et ne pas inventer des fréquences/prix.
5. Comparer au moins une alternative « rien changer/renforcer l’existant » et les options pertinentes; définir conditions d’invalidation.
6. Proposer une mesure réversible, ses prérequis, le niveau de test/preuve, l’autorisation nécessaire et le responsable humain; garder les obligations ou décisions en attente explicites.
7. Réviser le registre de décision et les documents actifs sans réécrire les pièces historiques. Si une question exige un arbitrage stratégique, présenter les options au porteur; sinon retenir une orientation provisoire et continuer.

## 16. Sources consultées et limites

La liste complète est enregistrée dans [SOURCE_REGISTER.md, section Phase 3](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-phase-3). Sources principales :

- ASIN, [Rapport annuel de vulnérabilités et d’incidents](https://asin.bj/doc/168/download) et [page officielle des documents](https://asin.bj/documents/) : référence locale importante, mais périmètre institutions étatiques/OIIC; les entités privées ordinaires sont exclues; les décomptes de certaines vulnérabilités divergent au sein du document.
- Banque mondiale, [catalogue de l’Enquête Entreprises 2024 — Bénin](https://microdata.worldbank.org/catalog/6672) et [dictionnaire des variables](https://microdata.worldbank.org/catalog/6672/data-dictionary/F1) : métadonnées d’échantillon et thèmes, non statistiques IAM analysées dans ce rapport.
- Banque mondiale, [Identification system in Benin](https://blogs.worldbank.org/en/nasikiliza/identification-system-in-benin-increasing-access-to-services), 26 juin 2024 : contexte d’identité fondamentale/fID et inclusion; distinct de l’identité professionnelle et de la fédération d’accès.
- ASIN, [Stratégie nationale de sécurité numérique 2023–2026](https://asin.bj/doc/92/download) : orientation nationale, pas une preuve d’achat EM AUTH ou d’une demande sectorielle.
- Bénin, [Code du numérique, loi 2017-20](https://sgg.gouv.bj/doc/loi-2017-20/download), amendements et démarches APDP : détails et réserve juridique dans [P03](LEGAL_ASSESSMENT.md); pas un avis juridique.
- NIST, [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) : référence de conception authentification/garantie et lifecycle, cadre américain non obligatoire automatiquement au Bénin.
- IETF, [RFC 9700 — OAuth 2.0 Security BCP](https://www.rfc-editor.org/rfc/rfc9700.html) : bonnes pratiques techniques OAuth; ne prouve pas la conformité de l’implémentation du dépôt.
- Pour les capacités et licences des IdP comparés, voir les sources primaires listées sous **P08** dans le registre; les prix/éditions sont évolutifs et aucun devis local n’a été obtenu.

**Conclusion :** le projet dispose d’une base technique de laboratoire et d’un ensemble de capacités orientées identité, mais sa valeur métier repose sur un processus d’accès réel, observable et mal servi aujourd’hui. Le signal public béninois justifie d’examiner sérieusement authentification, droits et gouvernance; il ne démontre pas encore le segment privé acheteur. La recommandation la plus défendable est un profil organisationnel intégrable avec un écart mesurable et un opérateur responsable, en comparant d’abord l’identité déjà payée. La prochaine preuve stratégique doit venir de dossiers d’application et d’entretiens autorisés, pas d’un secteur ou d’une pile supposés.

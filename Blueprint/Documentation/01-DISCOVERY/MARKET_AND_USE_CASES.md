# P02 — Marché béninois et sélection du premier cas d’usage

**Identifiant :** DISC-P02-MARKET | **Version :** 1.0 | **Statut :** PROPOSED | **Mise à jour :** 2026-10-28  
**Objectif :** sélectionner une hypothèse commerciale vérifiable et un cas pilote avec les meilleures preuves disponibles.  
**Périmètre :** organisations béninoises, applications d’entreprise, concurrence et faisabilité d’intégration. Les comparaisons de produits IAM et l’avis juridique complet relèvent de P03, P08–P11.  
**Dépendances :** [P01](../00-GOVERNANCE/PROJECT_CONTEXT.md), [directive du porteur](../00-GOVERNANCE/DIRECTIVES_DE_RECHERCHE.md). **Décisions :** DEC-01, DEC-05, DEC-06. **Compléments :** [protocole terrain](P02_DISCOVERY_AND_PILOT.md), [bilan](../00-GOVERNANCE/P02_PHASE_REPORT.md), [registre des sources](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p02).

## 1. Synthèse et choix proposé

**Segment de travail recommandé :** PME structurée ou entreprise intermédiaire au Bénin utilisant déjà une application web interne sensible, mais non vitale pour des opérations financières en temps réel, dont l’accès est administrable, qui dispose d’un interlocuteur informatique ou intégrateur et dont la connexion peut être déléguée ou adaptée en sécurité. La taille en salariés et le secteur ne sont pas supposés connus. L’appellation « PME structurée » est un filtre opérationnel, non une catégorie juridique.

**Problème cible :** permettre à cette organisation de mieux maîtriser l’accès de ses collaborateurs et administrateurs à **une application web métier interne**, en déployant une authentification renforcée, un processus d’enrôlement et de récupération encadré, la désactivation et une journalisation utiles, avec un accompagnement francophone et des responsabilités explicites. La protection ne couvre pas les permissions, données métier, terminaux ou applications hors périmètre ; une désactivation centrale ne révoque pas nécessairement une session applicative déjà ouverte.

**Statut : RECOMMANDÉ comme hypothèse commerciale**, confiance modérée quant à la pertinence générale du problème, faible quant à la demande locale, au consentement à payer et à l’intégration réelle. Aucun client ou pilote identifié, aucune intention d’achat, aucun contrat, aucun accès client, aucun entretien ou test réalisé. Ce choix précise la piste DEC-05 et ne préjuge ni du fournisseur ni d’un déploiement multi-tenant.

**Pourquoi ce scénario ?** Il correspond aux orientations du directeur, limite le nombre de systèmes à intégrer et donne un parcours de démonstration complet. Les documents publics indiquent une économie où les MPME sont nombreuses et hétérogènes, un contexte de connectivité parfois coûteuse et instable, et l’existence de solutions IAM et d’intégrateurs concurrents [M01–M08]. Ils ne prouvent toutefois pas qu’une PME béninoise précise utilise l’application ciblée ou souhaite acheter EM AUTH. La sélection d’un pilote nominal et l’approbation du directeur sont prévues lors de la revue globale ; la recherche se poursuit sans attendre.

## Mise à jour Phase 3 — cadrage stratégique (2026-11-03)

Cette étude P02 reste le compte rendu de recherche du 28 octobre. La réévaluation stratégique, l'état actualisé du problème et des capacités, les catégories et la cible de travail sont dans [Phase 3 — Analyse stratégique](PHASE-3-ANALYSE-STRATEGIQUE.md). Elle complète et nuance la recommandation initiale de PME structurée : le segment est une priorité de découverte seulement, pas un marché ou une demande démontrés. Le rapport ASIN consulté pour la Phase 3 porte sur les institutions étatiques/OIIC, pas sur les entreprises privées ordinaires; la WBES 2024 fournit un cadre formel, mais ses microdonnées n'ont pas été analysées et ses variables ne mesurent pas l'IAM. Aucun entretien, client, intégration ou devis n'est ajouté par cette mise à jour.

## 2. Méthode, sources et limites

1. P01 et déclarations du directeur : énoncer les catégories et contraintes, sans les confondre avec une demande observée.
2. Sources publiques primaires : politique nationale des PME, observatoire ARCEP Bénin, Banque mondiale, documentation Microsoft, Keycloak et Grafana ; description d’offres locales directement sur leurs sites [M01–M09]. Comparer aussi l’alternative « rien de nouveau / IdP existant ».
3. Examiner problème, intégrabilité, gravité, coût d’exploitation et maturité requise par scénario. Les symboles de la grille sont des jugements qualitatifs sous hypothèses, pas une statistique ni une note de risque validée.
4. Définir hypothèses réfutables, protocole d’entretiens et inventaire d’intégration. **Aucun entretien n’a été mené** : les propositions de recrutement ne sont pas des résultats d’enquête.

Recherche effectuée le 28 octobre 2026. Le PDF gouvernemental est accessible : ses premières pages et la section II ont été lues, mais l’outil documentaire limite la lecture aux trente premières pages ; les passages plus loin n’ont pas été vérifiés intégralement. La page ASIN ouverte ne livrait pas le corps de l’article ; les détails apparaissaient dans l’extrait de recherche seulement et ne constituent pas une lecture du rapport primaire. Méthode et limites par source au registre. Des résultats de recherche sur des statistiques ou sites d’autres pays ont été écartés.

## 3. Environnement béninois : faits et conséquences

| Observation sourcée | Conséquence pour EM AUTH | Limite |
|---|---|---|
| La Politique nationale PME 2025–2034 du ministère présente les MPME comme un champ prioritaire ; son document mentionne des contraintes d’accès aux ressources et de compétitivité [M01]. | Comparer le coût complet, proposer accompagnement et limiter les opérations récurrentes. | La politique ne mesure pas la demande d’IAM ni la volonté de payer ; son estimation de plus de 90 % de MPME n’est pas un dimensionnement du marché accessible. |
| L’ARCEP comptabilise **10 624 169 abonnements Internet mobile actifs** et **79 373 abonnements Internet fixe** au 30 septembre 2025 [M02]. | Prévoir parcours compatibles mobile et les effets d’une connexion dégradée ; vérifier sur les appareils du pilote. | Ce sont des abonnements et non des personnes uniques ou des entreprises ; les chiffres ne mesurent ni couverture WebAuthn, ni qualité de connexion, ni marché adressable ; données de 2025, pas état actuel certifié. |
| La Banque mondiale décrit en mars 2026 des problèmes régionaux de connectivité coûteuse et peu fiable dans le programme WARDIP2, qui couvre notamment le Bénin [M03]. | Prévoir messages d’échec, reprise du parcours et fonctionnement dégradé sûr. | Diagnostic régional ; ne démontre ni panne dans une entreprise donnée ni besoin d’authentification hors ligne. |
| Une publication ASIN de 2025 sur les vulnérabilités est repérée [M04] ; son extrait de recherche signale notamment des problèmes d’authentification et d’accès. | Ajouter la gestion des permissions et le risque de compte compromis à l’entretien et au modèle de menace. | Corps de la page et rapport complet non accessibles par l’outil ; ne pas généraliser les chiffres d’audits à toutes les PME béninoises. |
| Un résultat de recherche indexant la page des lois promulguées du Secrétariat général du gouvernement mentionne la loi 2020-35 modifiant le Code du numérique [M09]. | Inclure minimisation, qualification des acteurs, hébergement et transferts dans la découverte. | L’outil n’a pas restitué l’entrée de la loi à l’ouverture de la page et l’extrait ne suffit pas à établir les obligations du pilote ; texte consolidé, pratiques APDP et avis compétent en P03. |

Aucun TAM/SAM/SOM chiffré ne peut être inféré de ces données : on ignore combien d’organisations ont une application intégrable, un besoin non couvert, un budget disponible et une capacité d’achat.

## 4. Segments et options comparés

Légende : **F** favorable pour un MVP sous hypothèses ; **M** mixte ; **D** difficile ; **?** inconnu. Ces appréciations décrivent l’option **en l’absence de cas réel** ; elles ne sont pas des probabilités et ne préjugent pas de la sécurité effective.

| Scénario | Problème et ressources | Valeur / urgence | Faisabilité / intégration | Sécurité, coûts et support | Appréciation et conditions de révision |
|---|---|---|---|---|---|
| A. PME structurée ou entreprise intermédiaire ; une application web interne | Accès salarié ou admin à outil RH, gestion ou intranet ; données sensibles selon contexte. | M : accès important, demande effective inconnue. | F/M si délégation ou adaptation maîtrisée ; ? sinon. | M : un système ciblé mais disponibilité, récupération et changements de sessions à gérer ; exploitation et support non chiffrés. | **Premier choix.** Si l’application est déjà correctement protégée sans lacune ou non intégrable, privilégier B ou autre pilote. |
| B. Organisation déjà équipée Microsoft 365/IdP ; renforcement de l’existant | MFA et gouvernance des accès à une application déjà intégrée. | M/F si lacune d’administration réelle ; produit ajouté pas toujours nécessaire. | F/M selon licences, politique et application ; aucune adoption locale n’est démontrée. | Peut éviter une nouvelle couche d’identité ; vérifier méthodes, forfaits et exploitation [M05]. | **Alternative commerciale importante :** proposer accompagnement/configuration de l’existant lorsque meilleur ; ne pas imposer EM AUTH comme IdP. |
| C. VPN, console cloud ou serveur privilégié | Vol d’un compte d’administration et impact infrastructure. | F en gravité potentielle ; fréquence client inconnue. | D/M : protocole, clients, relais et secours propres à chaque environnement. | Risque de verrouillage et besoin d’accès d’urgence ; outils et expertise supplémentaires possibles. | Deuxième étape ou premier choix si environnement sûr et accessible se présente. |
| D. ERP historique ou application sans SSO documenté | Authentification vers données financières ou RH. | F/M selon criticité et contrat. | D/? si application non modifiable ou impossible à isoler ; un proxy peut laisser un accès direct. | Maintenance spécifique, contournement, sessions et support ; coût d’intégration incertain. | Alternative seulement après inventaire, contrôle des accès directs et accord du propriétaire applicatif. |
| E. Banque/fintech, paiement ou administration critique | Protection de comptes et d’opérations à très fort impact. | F en impact potentiel ; demande spécifique non démontrée. | D : audits, contractualisation, continuité et intégrations potentiellement lourds. | Coûts et délais d’assurance élevés possibles ; exigences sectorielles à déterminer. | Perspective future ou opportunité justifiée avec équipe et obligations adaptées ; ne pas dire « conforme banque » sans vérification. |
| F. Petite organisation qui n’utilise qu’une suite bureautique avec sécurité incluse | Éviter prise de compte sans multiplier les systèmes. | M selon situation ; aucun besoin additionnel présumé. | F pour configuration existante ; ajout d’un autre IdP peut être disproportionné. | Moins de nouveaux composants, mais les protections dépendent du forfait et de l’administration. | Offrir diagnostic et assistance avant toute vente de plateforme ; ce scénario peut invalider le besoin du MVP autonome. |

**Tests de sensibilité :** si le client dispose déjà d’un IdP couvrant les exigences et bénéficie de support, B/F peut dominer A en coût et risque ; s’il ne dispose que d’un ERP sans fédération, D est envisageable uniquement avec contrôle réel des chemins d’accès ; si la seule opportunité concerne des administrateurs VPN et possède environnement de test et secours vérifiables, C devient prioritaire. A n’est donc pas « meilleure pour tous les clients ».

## 5. Paysage concurrentiel et substituts

| Alternative vérifiable | Capacités / positionnement documentés | Implication pour EM AUTH |
|---|---|---|
| Microsoft Entra / Microsoft 365 | Microsoft annonce des fonctions MFA de base dans les offres concernées ; Conditional Access dépend de licences éligibles et Business Premium inclut P1 [M05]. | L’organisation peut déjà disposer d’une réponse. Comparer son coût **additionnel réel**, ses méthodes et l’administration avant de remplacer ou compléter. Documentation éditeur, pas devis béninois. |
| Keycloak auto-hébergé | L’éditeur décrit OIDC, SAML, fédération et méthodes d’authentification ; la liste de spécifications précise une certification de version particulière [M06]. | Candidat d’étude, pas fournisseur retenu ni garantie de sécurité ; exploitation, mises à jour, support et intégration ont un coût. |
| Services locaux et intégrateurs | Global IT Service se présente comme entreprise basée à Cotonou offrant cybersécurité, conformité et développement [M07] ; Gaël Conseil décrit une offre cybersécurité, cloud et support pour entreprises béninoises [M08]. | Il existe des offres substituables/partenaires possibles. Pages commerciales auto-déclaratives : capacités IAM précises, prix et qualité non vérifiés. |
| Statu quo / configuration native | Maintenir les outils et améliorer leurs paramètres lorsque c’est suffisant. | Baseline obligatoire : EM AUTH ne crée de valeur que s’il améliore sécurité, accompagnement ou maîtrise du coût sans ajouter un risque disproportionné. |

**Positionnement envisagé :** accompagnement d’intégration, administration de politiques et parcours de récupération en français, documentation et exploitation adaptées au contexte. Ce sont des hypothèses de différenciation à vérifier, non des caractéristiques uniques prouvées ni une garantie de résidence des données.

## 6. Cas d’usage retenu : scénario et frontières

**UC-P02-01 — Accès d’un collaborateur à un outil métier interne.**

- **Acteurs :** employé, administrateur client, intégrateur/assistance, propriétaire de l’application ; tous sont des profils hypothétiques.
- **Préconditions :** application et IdP identifiés ; intégration autorisée ; modes d’accès et comptes locaux inventoriés ; politique MFA et récupération définie ; responsabilités et sauvegarde d’accès d’urgence prévues ; réseau disponible pour contacter les services requis.
- **Chemin nominal :** l’utilisateur demande l’accès à l’application ; celle-ci délègue à un service d’identité convenu ; l’utilisateur s’authentifie selon la politique ; l’application établit sa propre session et décide des droits métier ; les événements prévus sont journalisés sans secrets.
- **Exceptions :** connexion interrompue → échec clair et reprise sûre, sans contournement ; appareil perdu → récupération encadrée ; compte désactivé → empêcher une nouvelle connexion et traiter les sessions selon capacités documentées ; facteur non disponible → méthode ou assistance explicitement autorisée par la politique, jamais une baisse silencieuse de protection.
- **Exclusions initiales proposées :** paiement et autorisation de transactions, authentification VPN/SSH, fédération universelle des suites de messagerie, moteur ABAC/RBAC métier complet, multi-tenant partagé imposé, et fonctionnement d’authentification totalement hors ligne. Ce sont des recommandations de périmètre soumises à P12, non des exclusions approuvées.
- **WebAuthn / TOTP :** WebAuthn est une piste pour les comptes à privilèges ; disponibilité réelle et politique de récupération doivent être étudiées en P05/P06. TOTP généré localement n’est pas résistant au phishing ; sa génération sans réseau ne rend pas l’authentification à un service distant hors ligne.

## 7. Intégrabilité : de la documentation à la preuve

La documentation Grafana décrit une intégration Generic OAuth et des fournisseurs, notamment Keycloak et Entra [M10] ; Grafana peut constituer **un exemple d’application de laboratoire**. Ce n’est pas un ERP ni la preuve qu’un client béninois l’utilise, et aucun essai n’a été exécuté. Vérifier la version, la validation des ID tokens, la configuration OAuth, les comptes locaux, la portée de l’autorisation et les sessions avant tout test. Le choix définitif de l’application pilote doit provenir d’un environnement autorisé.

Comparer : application compatible OIDC, application à SAML existant, application modifiable, proxy sous contrôle et, en dernier recours, impossibilité d’intégration sûre. **Un proxy ne protège pas une application si ses voies directes restent accessibles.** Un IdP existant peut être suffisant ; aucune nouvelle brique ne doit être imposée sans bénéfice démontrable.

### Critères d’éligibilité du pilote réel

1. Responsable client et propriétaire applicatif identifiés ; autorisations de test et périmètre écrit.
2. Une application et ses utilisateurs, données et criticité inventoriés ; accès web et dépendances connus.
3. OIDC/SAML ou capacité d’adaptation contrôlée ; accès directs, sessions et comptes locaux vérifiables.
4. Enrôlement, récupération, désactivation et secours administrateur réalisables sans voie permanente moins sûre.
5. Personne assurant support et exploitation ; conditions de protection des données et habilitations définies avant données réelles.
6. Données, appareils, coûts et indicateurs pouvant être mesurés dans des conditions acceptables ; accord sur retrait et retour arrière.

**Exclusion pilote :** absence d’autorisation, impossibilité d’interdire un contournement critique, récupération non maîtrisée, absence de responsable d’exploitation ou application critique dont l’interruption n’est pas acceptable. Ces critères ne bloquent ni la recherche ni une démonstration fictive.

## 8. Modèle de valeur et économie à vérifier

**Acheteur présumé :** direction d’une entreprise ; **prescripteurs :** informatique et sécurité ; **utilisateurs :** employés et administrateurs ; aucun rôle nominatif ni budget n’est établi. Proposition : réduire la charge d’intégration et rendre administrables les parcours d’accès, avec un service local d’accompagnement. Résultats mesurables potentiels : nombre de comptes protégés, délai et résultat de désactivation par application, temps de récupération, taux d’échec d’enrôlement et volume de tickets. Les variations observées ne prouveraient pas à elles seules une baisse de fraude.

Comparer le statu quo et EM AUTH sur une même période :

`TCO scénario = infrastructure + licences + intégration initiale + exploitation + support/récupération + équipements MFA + sécurité/audit + sauvegarde/reprise + frais de sortie − coûts évités vérifiés`.

Aucune unité, prix local, taxe, devis, coût d’équipe ni consentement à payer n’est connu. Comparer la charge annuelle, le coût initial et les responsabilités ; distinguer coût marginal et abonnements déjà payés. Hébergement sur un sous-domaine souhaité par le porteur ne prouve pas la disponibilité ou le coût des infrastructures. P11 fournira des scénarios paramétrés et des tarifs officiels datés, avec taxes et conditions à vérifier.

## 9. Hypothèses réfutables et programme de validation

| ID | Hypothèse | Indicateur / preuve recherchée | Réfutation ou changement d’orientation |
|---|---|---|---|
| MH-01 | Des organisations ciblées ont un besoin prioritaire de maîtrise des accès à une application web interne. | Entretiens indépendants et récit récent, sans demander secrets. | Les personnes jugent systématiquement le problème secondaire ou absent : changer problème/segment. |
| MH-02 | Au moins une application prioritaire peut déléguer son authentification sans voie directe non contrôlée. | Documentation versionnée, propriétaire applicatif et essai autorisé de connexion, déconnexion et bypass. | Application non modifiable ou accès direct impossible à maîtriser : autre application ou autre scénario. |
| MH-03 | L’offre ajoute assez de valeur par rapport à l’IdP existant. | Comparatif avant/après coûts, parcours, protection et support. | La configuration native répond au besoin à moindre coût et sans lacunes : proposer service seul. |
| MH-04 | Le support et la récupération restent acceptables pour l’organisation. | Essais de perte d’appareil, charge support et évaluations utilisateurs. | Enrôlement/récupération échouent régulièrement ou procédure trop fragile : revoir modèle et méthode. |
| MH-05 | Une organisation est disposée à financer une solution et son exploitation complète. | Entretiens d’achat, budget et proposition non engageante. | Aucune volonté de financer même après clarification du coût : réviser segment ou modèle. |

Le [protocole terrain](P02_DISCOVERY_AND_PILOT.md) détaille questionnaires, inventaire, mesures, critères d’arrêt et scénarios d’expérimentation ; il reste à exécuter. Il ne constitue pas une autorisation d’accès ou de test.

## 10. Trajectoire et transmission

- **MVP proposé :** une organisation, une application interne intégrable, identité déléguée ou existante à comparer, parcours complets d’enrôlement/authentification/récupération/désactivation et audit, avec exploitation définie. Le degré exact de développement produit est décidé en P08/P12.
- **Après démonstration :** deuxième application et connexions à IdP existants si utiles ; améliorer gestion du cycle de vie, accompagnement et reporting, avec tests.
- **Long terme :** extensions vers environnements réglementés, fédération élargie et marché régional après étude dédiée. Pas de promesse de conformité, de disponibilité ou de compatibilité universelle.

Transmettre la cible et MH-01–05 à P03–P09 ; P03 qualifie droit/données, P04 modèle les menaces, P05–P07 précisent méthodes/cycle de vie/sessions, P08–P11 comparent options et coûts ; P12 formalise un périmètre proposé. **Phase suivante :** P03, sans demande de validation intermédiaire.

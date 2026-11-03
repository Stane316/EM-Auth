# P01 — Cadrage et audit d’EM AUTH

**Identifiant :** GOV-P01-CTX | **Version :** 1.0 | **Statut :** PROPOSED  
**Date :** 2026-10-28 | **Phase :** P01 — cadrage et audit  
**Objectif :** établir une base de référence traçable pour les phases de recherche.  
**Périmètre :** documents disponibles et déclarations rapportées dans cette conversation ; ni enquête commerciale, ni audit juridique, ni validation technique.  
**Dépendances :** [blueprint](../references/BLUEPRINT.md), mandat maître et messages du porteur décrits dans le [registre des sources](SOURCE_REGISTER.md#sources-de-cadrage-p01).  
**Décisions :** DEC-01 à DEC-05 | **Documents associés :** [questions](OPEN_QUESTIONS.md), [risques](RISK_REGISTER.md), [plan](RESEARCH_MASTER_PLAN.md), [bilan P01](P01_PHASE_REPORT.md).  
**Vérifications restantes :** marché, intégrations réelles, droit, options et coûts étudiés aux phases suivantes. Aucun résultat externe n’est supposé dans cet audit.

## 1. Résumé exécutif

EM AUTH est défini par les orientations rapportées du directeur comme une plateforme d’authentification et de gestion des accès, accompagnée de services d’intégration, pour sécuriser l’accès aux applications et ressources des organisations. Elle ne se réduit pas à un générateur OTP. Le projet vise un niveau de protection adapté à la criticité, tout en tenant compte des coûts, de la connectivité, des appareils et de la maîtrise numérique.

**Position de travail P01 :** étudier d’abord un pilote B2B centré sur une application web interne capable de déléguer son authentification, avec un fournisseur d’identité existant ou réutilisable comme option à comparer. Il s’agit d’un scénario de recherche révisable, non d’un marché validé, d’un client identifié, d’un engagement de protocole ou d’un choix de fournisseur. Le premier segment et la solution seront proposés après comparaison P02, P08 et P09. La responsabilité des autorisations métier reste par défaut à l’application dans ce scénario, sauf périmètre explicitement retenu plus tard.

La recherche peut progresser de manière autonome. Le directeur évaluera le cadre produit global à l’issue du programme. Aucune conclusion de P01 ne prouve une compatibilité d’application, une conformité réglementaire ou l’efficacité d’un contrôle.

## 2. Méthode et périmètre documentaire

1. Inventaire des fichiers accessibles sous `EM-AUTH/` et `/home/user/uploads/` ; lecture du blueprint joint, puis des registres et directives établis dans le workspace.
2. Rapprochement avec le mandat maître et les réponses du directeur retransmises par le porteur dans la conversation. Les messages ne sont pas copiés intégralement dans le dossier ; leur origine et leur limite sont consignées dans le registre des sources.
3. Classement des énoncés en orientations déclarées, informations du porteur, hypothèses, recommandations et inconnues ; contrôle des divergences de numérotation et de processus.
4. Comparaison **qualitative de cadrage**, sans prix chiffré ni note globale : les preuves techniques et commerciales sont réservées aux phases spécialisées. Aucun entretien, accès à un client, test, PoC ou conseil juridique n’a été réalisé dans P01.

Le blueprint constitue une source interne de cadrage, non une preuve indépendante de la demande du marché ou d’une décision approuvée sur l’architecture. Les réponses du directeur sont connues **par retransmission du porteur**, et non par un entretien direct réalisé pendant cette phase.

## 3. Orientations établies par les sources de cadrage

| ID P01 stable | Orientation et portée | Origine / statut |
|---|---|---|
| O-01 | Plateforme de gestion de l’authentification et des accès, assortie de services d’intégration et d’accompagnement ; pas simplement un générateur de codes. | Mandat §1.2 D-01 ; blueprint §§2.1 et 3 ; réponses transmises. **Orientation déclarée.** |
| O-02 | Sécuriser l’accès aux applications critiques et ressources sensibles ou stratégiques ; le contexte exact et les problèmes effectivement observés restent à étudier. | Mandat §1.2 ; blueprint §§2 et 4. **Orientation déclarée**, pas résultat d’étude terrain. |
| O-03 | Couverture potentielle : finance/paiement ; administration, serveurs, VPN et cloud ; ERP/finance/achats ; messagerie/collaboration ; RH/paie ; portails ; éducation et administration ; autres applications métier. | Réponses transmises et blueprint §4.2. **Marché envisagé**, aucune intégration garantie. |
| O-04 | Clients envisagés : PME/petites organisations, entreprises intermédiaires, banques/grands groupes, administrations et clients souhaitant un accompagnement. | Blueprint §2.1 ; réponses transmises. **Segments candidats**, pas premier segment choisi. |
| O-05 | EM AUTH n’a pas nécessairement à héberger les données métier ; il ne remplace pas chiffrement, sauvegardes ni DLP. | Blueprint §§2.1, 3.3, 5. **Frontière déclarée** ; données d’identité et journaux peuvent néanmoins être traités. |
| O-06 | Protection forte adaptée à la criticité, limitation de l’usurpation et de l’impact d’un compte compromis ; coût d’exploitation proportionné. | Blueprint §2.1 et réponses transmises. **Orientation**, pas niveau NIST ou seuil mesuré. |
| O-07 | Réduire la friction tout en tenant compte de la diversité des smartphones, des connexions instables, des appareils partagés et de la maîtrise numérique variable. | Blueprint §§2.1 et 9 ; réponses transmises. **Contraintes de conception**, sans statistiques établies. |
| O-08 | Produit conçu au Bénin, commercialisation d’abord auprès des entreprises, extension progressive vers banques, fintechs, administrations et autres marchés africains. | Blueprint §2.1 ; réponses transmises. **Vision stratégique**, non feuille de route validée. |
| O-09 | Priorité à la sécurité, l’utilité, l’interopérabilité, la viabilité, la maintenabilité et une valeur durable plutôt qu’au volume fonctionnel. | Mandat et blueprint §§2–3. **Orientation déclarée**, non garantie produit. |
| O-10 | Le directeur dispose d’un domaine ; le porteur indique une intention de déployer la solution sur un sous-domaine et que le directeur gérera hébergement et coûts. | Message ultérieur du porteur, [directives §4](DIRECTIVES_DE_RECHERCHE.md). **Information rapportée / intention** ; domaine exact, hébergement, budget et fournisseur non documentés. |
| O-11 | Conduire les phases de recherche par hypothèses et recommandations, sans solliciter le directeur à chaque étape ; soumettre la proposition d’ensemble à la fin. | [Directives §§2 et 7](DIRECTIVES_DE_RECHERCHE.md). **Instruction de travail du porteur**, pas approbation technique. |

## 4. Limites et responsabilités de principe

| Domaine | Scénario de travail EM AUTH | Responsabilité extérieure / limite |
|---|---|---|
| Authentification | Établir la preuve de contrôle d’authentificateurs selon des politiques documentées ; solution sous-jacente à sélectionner. | L’organisation définit criticité et personnes autorisées ; la responsabilité contractuelle doit être attribuée. |
| Identités et authentificateurs | Examiner enrôlement, cycle de vie, récupération et révocation, qu’ils soient natifs ou délégués. | La source de vérité RH/identité, les contrôles d’identité et le support sont à attribuer. |
| Fédération et sessions | Examiner une intégration standard et la propagation de déconnexion/désactivation. | Chaque application peut gérer sa propre session ; une révocation IdP ne garantit pas sa fermeture immédiate. |
| Autorisation | **Hypothèse de travail :** pas de moteur central d’autorisations métier pour le premier scénario. | Les droits propres à l’application restent gérés et appliqués par celle-ci, sauf responsabilité explicitement retenue. |
| Données et exploitation | Minimiser identifiants, métadonnées et journaux nécessaires ; protéger leur traitement. | Les données métier et l’infrastructure non confiée à EM AUTH restent sous la responsabilité prévue au contrat ; répartition finale non établie. |

Ces lignes sont un cadrage fonctionnel, non une matrice contractuelle approuvée. L’authentification ne suffit ni à sécuriser l’application, ni à accorder légitimement une permission métier. Une authentification forte ne protège pas automatiquement une session déjà volée ou un parcours de récupération faible.

## 5. Acteurs et besoins à investiguer

| Acteur candidat | Besoin ou responsabilité à explorer | Ce qui reste inconnu |
|---|---|---|
| Utilisateur final | Accéder à une application, enrôler un moyen et récupérer son compte sans perdre en sécurité. | Appareils, usages réels, accessibilité, langue et difficultés. |
| Administrateur client | Configurer les accès relevant de son organisation, désactiver et traiter les incidents. | Droits, organisation de l’équipe, expertise et contrôle des actes sensibles. |
| Opérateur EM AUTH / exploitant | Déployer, superviser, mettre à jour et restaurer le périmètre confié. | Titulaire effectif, couverture support, outils et engagements. |
| Assistance | Accompagner l’enrôlement et la récupération sans se faire manipuler. | Identification des agents, procédure, canal et séparation des tâches. |
| Intégrateur / responsable application | Configurer l’intégration et vérifier identité, sessions et permissions. | Application exacte, interfaces et droits d’intervention. |
| Responsable métier, sécurité ou données | Définir criticité, risques, conditions juridiques et acceptation. | Rôles habilités et obligations applicables au déploiement. |

Ces profils ne sont ni des personas observés, ni des rôles d’implémentation validés.

## 6. Comparaison initiale des directions de travail

Cette comparaison est une aide à l’orientation, **sans mesure de marché ni comparatif fournisseur**. Une exigence de sécurité critique ne doit pas être compensée par un coût bas.

| Option | Valeur et faisabilité possibles | Sécurité / coût et exploitation à vérifier | Conclusion P01 / condition de réexamen |
|---|---|---|---|
| A. Web interne avec délégation à un IdP réutilisé | Périmètre démontrable sur application de test ; intégration réelle conditionnée aux interfaces. | Moins de protocoles à développer potentiellement ; dépendance à la configuration, récupération, sessions et coût d’exploitation. | **Scénario de recherche prioritaire provisoire** ; réviser si besoin réel, support protocolaire ou TCO le rend défavorable. |
| B. Renforcement d’une application existante sans fédération | Peut résoudre un besoin local si application modifiable ou interface adéquate. | Intégrations spécifiques et maintenance récurrente ; le contournement de la protection doit être impossible. | Alternative en P02/P09 si application réelle ne délègue pas. |
| C. Accès VPN/serveurs ou comptes très privilégiés | Impact potentiellement élevé ; besoin de protection forte. | Protocoles, accès d’urgence, disponibilité et assistance spécifiques ; erreurs pouvant verrouiller l’accès. | À comparer sur cas réel ; ne pas annoncer de prise en charge initiale. |
| D. Construire un IdP ou IAM complet | Contrôle fonctionnel et vision long terme possibles. | Effort de sécurité, d’interopérabilité et de maintenance potentiellement élevé ; aucune estimation disponible. | Ne pas privilégier avant comparaison approfondie ; réexaminer si l’existant ne satisfait pas aux critères. |
| E. Service partagé ou hybride | Plusieurs organisations ou déploiements possibles à terme. | Isolation, responsabilités, support et modes de panne plus complexes ; aucune obligation multi-tenant établie. | Pas d’hypothèse structurelle obligatoire pour P01 ; comparer en P08/P10. |

**Recommandation de travail DEC-05 :** continuer avec A comme scénario de référence pour poser les questions et préparer une comparaison structurée, tout en conservant B/C comme alternatives et en évaluant les modèles d’exploitation avant décision. La comparaison de produits, de licences, de coûts vérifiés et de protocoles appartient aux phases suivantes ; aucune stack ni marque n’est retenue par P01.

## 7. Hypothèses et inconnues à transmettre

| ID | Hypothèse de recherche ou question | Incidence / traitement prévu |
|---|---|---|
| H-01 | Une organisation B2B et une application web interne peuvent constituer un bon scénario de départ. | Vérifier le besoin et les alternatives P02 ; ne pas en déduire une clientèle acquise. |
| H-02 | Une application test pourrait déléguer l’authentification, éventuellement avec OIDC. | Comparer protocoles et configurations en P09 ; test synthétique ≠ compatibilité d’une application réelle. |
| H-03 | Réutiliser une solution d’identité peut être plus soutenable que réimplémenter les protocoles. | Comparer produit, licences, personnel, sécurité et TCO en P08/P11 ; ne pas présumer un choix. |
| H-04 | Les autorisations métier peuvent rester à l’application dans le premier scénario. | Formaliser frontière, rôles et intégration en P09/P12–P15 ; réviser si besoin établi. |
| Q01–Q02 | Segment, client et application/protocoles réels non confirmés. | P02/P09 étudient et recommandent ; l’absence d’accès réel n’arrête pas la recherche. |
| Q03 | Nom du domaine, hébergeur, modèle de service, budget, effectifs et niveau d’exploitation inconnus. | P10/P11 proposent options et coûts ; le domaine communiqué ne démontre pas la disponibilité d’une infrastructure. |
| Q04 | Données, lieu de traitement, transferts, obligations et responsabilités juridiques précis inconnus. | P03 étudie les textes et scénarios ; qualification finale selon déploiement et avis compétent. |
| Q05 | Population, appareils, criticité réelle, disponibilité, RTO/RPO, révocation et support non quantifiés. | P05/P07/P10 et P12 proposent des valeurs fondées et clairement non contractuelles. |

Aucune valeur de budget, volume, disponibilité, objectif de reprise, latence ou coût n’est confirmée ici. L’éventuelle utilisation d’un sous-domaine n’implique pas que TLS, sauvegardes, noms DNS, certificats, surveillance ou haute disponibilité sont déjà en place.

## 8. Écarts, contradictions apparentes et résolution

| ID | Écart constaté | Résolution de travail / conséquence |
|---|---|---|
| E-01 | Les identifiants D-01 et D-02 n’ont pas le même libellé selon le mandat et le blueprint ; D-05 varie aussi dans sa formulation. | Ne pas fusionner par identifiant : utiliser O-01 à O-11 et citer la source et la section ; contenu global compatible. |
| E-02 | Blueprint §§15 et 20 prévoient des portes et la validation de phases ; instruction ultérieure demande de poursuivre les recherches sans validation à chaque phase. | Les recherches continuent sous hypothèses ; les portes s’appliquent à la revue finale, aux autorisations nécessaires et au passage à l’implémentation/production. Aucune validation n’est inventée. |
| E-03 | Dossier initial évoquait hébergement inconnu ; le porteur indique maintenant domaine existant et gestion des coûts par le directeur. | Intégrer O-10 : intention rapportée ; capacité, budget, fournisseur et modèle restent inconnus. |
| E-04 | Les ressources et segments sont très larges alors que l’objectif est un MVP. | Les traiter comme univers potentiel ; P02/P12 déterminent un périmètre initial motivé et révisable. |
| E-05 | Le rapport initial utilise « BLOCKED » pour le développement. | Statut historique d’implémentation seulement, pas blocage de recherche ; poursuivre le programme selon directives ultérieures. |
| E-06 | Le porteur évoque un lien vers l’entreprise, mais aucun lien ni domaine précis n’est visible dans les éléments fournis. | Ne pas inventer de lien ; aucune investigation sur un site supposé n’est attribuée à P01. |

## 9. Décisions, portes et progression

- **Recherche :** P01 peut être clôturée comme travail de cadrage sous hypothèses ; P02 peut commencer sans validation intermédiaire du directeur. Les phases poursuivront les comparaisons, maintiendront les registres et corrigeront cette base si les faits évoluent.
- **Revue finale du directeur :** apprécier le cahier des charges, le cas d’usage, les compromis et les recommandations. Ni une recommandation IA ni ce rapport ne vaut approbation.
- **Essais et engagements :** accès, données réelles, dépenses et systèmes externes exigent les autorisations appropriées ; une PoC fictive éventuelle n’est pas une preuve terrain.
- **Déploiement et production :** vérifier séparément intégration, protections, opérations, responsabilités et obligations applicables. Des propositions de SLO/RTO/RPO et de coûts ne sont pas des engagements.

**Limites et risques résiduels :** pas d’enquête terrain, de validation de coûts, d’analyse complète du droit, de test technique ni d’inventaire client ; voir [risques](RISK_REGISTER.md). Les critères et livrables de phase sont examinés dans le [bilan](P01_PHASE_REPORT.md).

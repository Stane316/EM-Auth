# Questions et portes de décision
**Version :** 0.1 | **Statut :** RESEARCH | **Mise à jour :** 2026-11-03

Objectif : localiser les inconnues à résoudre principalement par la recherche et des hypothèses explicites, sans sollicitation systématique du directeur ; appliquer les [directives complémentaires](DIRECTIVES_DE_RECHERCHE.md). Les échéances de décision ci-dessous concernent la revue finale ou les autorisations nécessaires, pas une suspension des recherches ; dépendances : audit, plan ; décision : DEC-01 à DEC-04 ; les éléments connus et inconnus sont différenciés ci-dessous.

| ID | Question et importance | Hypothèse / alternative et conséquence | Recommandation et échéance |
|---|---|---|---|
| Q01 | Quel segment et quel problème pour le pilote ? Sans cela valeur et portée ne sont pas validables. | Organisation B2B et application web interne ; alternative banque ou infrastructure : risques et intégrations très différents. | Rechercher et proposer, décision directeur avant gel du MVP. |
| Q02 | Quel environnement volontaire et quelle application, avec droits d’essai, OIDC et IdP existant ? | Application de démonstration OIDC fictive autorise une PoC, pas une preuve de compatibilité réelle. Application propriétaire ou annuaire existant peuvent imposer un autre scénario. | Obtenir inventaire et accès autorisés avant choix d’intégration et implémentation cible. |
| Q03 | Hébergement, budget, équipe, exploitation et responsabilités ? Domaine déjà disponible et intention de sous-domaine rapportés par le porteur ; nom, capacités et coûts inconnus. | Hébergement dédié pour la PoC ou service géré ; disponibilité et coût varient. | Chiffrage et arbitrage humain avant engagement de fournisseur, architecture définitive et calendrier. |
| Q04 | Quelles données, localisation, obligations, transferts et responsabilités juridiques du pilote ? | Traitement d’identifiants/logs possible même sans données métier. Exigences varient selon client et pays. | Conseil juridique/APDP et responsable traitement avant données réelles et déploiement. |
| Q05 | Criticité, population, appareils, reprise, temps de révocation et support ? | Scénarios exploratoires sans chiffres ; critères non contractuels. | Mesurer avant objectifs SLO/RTO/RPO, politiques et acceptation pilote. |

Résoudre ces questions par recherche, scénarios et recommandations ; les informations réelles pourront enrichir le dossier si elles deviennent disponibles. Aucun arbitrage intermédiaire du directeur n’est demandé pour poursuivre. Aucune réponse ne doit être inventée.

## Avancement P02

Q01 : hypothèse recommandée dans [P02](../01-DISCOVERY/MARKET_AND_USE_CASES.md), mais segment et problème non validés par clients ou directeur. Q02 : critères d’éligibilité et inventaire préparés dans le [protocole](../01-DISCOVERY/P02_DISCOVERY_AND_PILOT.md), aucun environnement client obtenu. Q03 : la comparaison inclut l’existant et un TCO paramétrable ; aucun devis ou budget vérifié. Q04 : index légal trouvé, qualification détaillée P03. Q05 : définitions de mesures proposées sans seuil inventé ; aucun résultat mesuré.

## Avancement P03
Q04 : analyse exploratoire et [registre hypothétique](../01-DISCOVERY/PROCESSING_REGISTER.md) disponibles ; acteurs, pays, bases, durées et formalités réels non établis. Avant données réelles obtenir avis local et vérifier les formalités/autorisation APDP applicables.

| ID | Question | Recherche / échéance |
|---|---|---|
| Q06 | Quelle est la version applicable consolidée du Code et quelle est l’applicabilité des textes de 2025 sur cryptologie et identification à une activité EM AUTH définie ? | Textes primaires SGG 2017-20, 2020-35, 2025-364, 366 et 368 consultés; consolidation et qualification de l’activité restent ouvertes. Avis béninois/APDP avant traitement réel, contrat, importation ou offre de service concernée. Voir [Phase 5, RCH-01–03](../01-DISCOVERY/PHASE-5-RECHERCHE-OBLIGATOIRE.md). |
| Q07 | Les connexions d'annuaires, MFA, secteur réel et transferts envisagés déclenchent-ils déclaration, autorisation, AIPD ou obligations sectorielles ? | Décrire chaque traitement à l'APDP et au conseil ; ne pas présumer une réponse universelle. |
| Q08 | Qui accède à quoi et depuis quels pays, y compris support et sous-traitants ? | Inventaire et contrats réels avant accès ou données ; décrire également sauvegardes et télémétrie. |


## Avancement P04
Modèle de menaces [P04](../02-SECURITY-RESEARCH/THREAT_MODEL.md) et essais candidats établis ; aucune protection démontrée et aucun risque accepté.

| ID | Question | Action / échéance |
|---|---|---|
| Q09 | Quels chemins d'accès réels, rôles, protocoles, comptes locaux et frontières de l'application ? | Inventaire autorisé et mise à jour DFD avant intégration réelle ; aucune présomption OIDC/SAML. |
| Q10 | Quels facteurs et mécanismes de secours sont utilisables sur les appareils et postes partagés ? | Comparer et tester de manière autorisée P05–P07 ; coût et accessibilité inconnus. |
| Q11 | Quel délai maximal de retrait des droits/sessions par application et quelle continuité est acceptable ? | Définir avec propriétaire puis mesurer les événements IdP, sessions, API et jetons avant acceptation. |
| Q12 | Qui exploite DNS, pipeline, journaux, secours et restauration et selon quels droits ? | Inventorier opérateurs, contrats, délégations et coûts en P08–P11/P17. |


## Avancement P05
[Étude des méthodes](../02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md) disponible ; aucun terminal réel inventorié et aucune méthode validée. [Protocole d'évaluation](../02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md) préparé ; tous les essais sont non exécutés.

| ID | Question | Action / échéance |
|---|---|---|
| Q13 | Quelles versions d'OS, navigateurs, interfaces USB/NFC/Bluetooth, profils partagés et besoins d'accessibilité existent réellement ? | Inventaire et AMT-04/05/10/14 avant choix opérationnel ; ne pas extrapoler le parc. |
| Q14 | Quel fournisseur de passkeys, compte de synchronisation, cadre BYOD, pays et conditions de récupération sont autorisés ? | Évaluer politique client, accès et conformité P03 ; aucune acceptation présumée. |
| Q15 | Qui fournit les moyens principaux et indépendants de secours, finance leur remplacement et exploite la reprise ? | Chiffrer TCO, support et achats en P06/P11, avec devis et responsabilités. |
| Q16 | L'existant offre-t-il MFA réellement résistante au phishing sur chaque voie, et une PKI est-elle déjà maîtrisée ? | Inventaire et tests négatifs AMT-01/09/13 ; pas de sélection d'IdP à ce stade. |


## Avancement P06
[Cycle de vie et récupération](../02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md) spécifiés sous hypothèses et [18 exercices](../02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md) préparés ; source, propriétaire, procédures et preuves réels restent à désigner et approuver avant pilote.

| ID | Question | Action / échéance |
|---|---|---|
| Q17 | Qui est propriétaire client, source d'éligibilité et approbateur, et quel tiers peut servir de contrôle indépendant ? | Désignation et délégations avant pilote ; ne pas présumer RH, annuaire ou équipe support. |
| Q18 | Quel niveau de preuve de la personne, canaux indépendants et procédure accessible sont acceptables pour chaque risque ? | Analyse par cas, droits P03, essais ; pas d'IAL ou collecte biométrique présumés. |
| Q19 | Comment les ordres de départ, mutations, conflits et événements anciens sont-ils propagés et réconciliés ? | Inventaire des systèmes, test IT06-09/13/14 et mesure par cible avant pilote. |
| Q20 | Quelle procédure d'urgence reste disponible lors de panne du fournisseur normal, avec approbateurs et authentification forte indépendants ? | Définir et exercer chaîne de secours IT06-10/11 ; pas de capacité existante présumée. |


## Avancement P07
[Sessions et jetons](../02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md) et [plan de mesure](../02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md) disponibles ; aucune intégration ou mesure de révocation réelle. Les durées d'essai ne sont ni objectifs ni engagements.

| ID | Question | Action / échéance |
|---|---|---|
| Q21 | L'application choisie crée-t-elle sa propre session, supporte-t-elle logout, retrait de rôles et quel protocole ? | Inventaire autorisé et tests STT-02–07 avant pilote ; ne pas présumer OIDC/SAML. |
| Q22 | Quels délais maximum de retrait sont acceptables pour chaque ressource, rôle et événement ? | Responsable métier/sécurité fixe seuils, mesurer ordre→dernier refus sur toutes cibles ; ne pas déduire SLA d'un TTL. |
| Q23 | API consomme-t-elle JWT autonome, token opaque, introspection ou autre et quels caches/pannes ? | Tester STT-04/10, inventorier dépendances et coûts ; politique de panne à approuver. |
| Q24 | Qui gère les clés, horloges, refresh et événements de logout et comment les échecs sont-ils réconciliés ? | Définir en P08–P11 et mesurer par réplique avant pilote. |


## Avancement P08
La [comparaison](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md) est documentaire ; [PoC](../03-TECHNOLOGY-RESEARCH/IAM_POC_PLAN.md) proposée et non exécutée.

| ID | Question | Action et moment |
|---|---|---|
| Q25 | Quel IAM, annuaire, système source et licences le client possède-t-il déjà ? | Inventaire autorisé et A0 avant toute migration ; P09–P11. |
| Q26 | Quelles applications, versions, sens de fédération et chemins directs sont intégrables ? | Audit autorisé et E01/04 avant pilote ; P09. |
| Q27 | Qui opère patchs, infrastructure, secours, incidents et tests de restauration ? | Matrice de responsabilités et capacités réelles P10 avant mise en service. |
| Q28 | Quelles contraintes de licence, localisation, transfert, sortie et budget sont applicables ? | Vérification juridique et contractuelle P03/P11, devis réels ; aucun montant déduit du marché US. |
| Q29 | Quels seuils de disponibilité, RTO/RPO et retrait par ressource ? | Responsable client fixe après analyse d'impact, tests P07/P10 ; pas de SLA inventé. |


## Avancement P09
[Étude d'intégration](../03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md), [fiche applicative](../03-TECHNOLOGY-RESEARCH/APPLICATION_PROFILE.md) et [essais](../03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md) rédigés ; profil réel et accès d'essai restent inconnus.

| ID | Question | Action / échéance |
|---|---|---|
| Q30 | Quel produit, build, édition et modules possède l'application, et quelle documentation officielle versionnée s'y applique ? | Renseigner fiche avec preuves et propriétaire, avant pilote. |
| Q31 | Dans quel sens les flux OIDC/SAML/LDAP/SCIM sont-ils effectivement supportés, avec quels chemins hors SSO ? | Inventaire autorisé par lien, tests INT09 selon profil avant pilote. |
| Q32 | Quels mappings d'identité, rôles et assurances sont fiables et qui les administre ? | Contrat app/IdP/API et essais de confusion et droits, P09/P12–P14. |
| Q33 | Quel environnement d'essai autorisé, quelles fenêtres, ressources et conditions de retour existent ? | Obtenir mandat avant tout test tiers ou app réelle ; ne bloque pas recherche P10. |
| Q34 | Quel protocole de sortie, quelles bornes de retrait et quel traitement des pannes peut assurer chaque composant ? | Mesurer STT P07/INT09 par cible et définir seuil avec responsable. |


## Avancement P10
[Modèles](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md), [fiche de service/TCO](../03-TECHNOLOGY-RESEARCH/SERVICE_MODEL_WORKSHEET.md) et [exercices](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md) créés. Aucun opérateur, contrat, cible ou résultat réel connu.

| ID | Question | Action / échéance |
|---|---|---|
| Q35 | Qui possède domaine/tenant, administre les ressources, paie et opère IdP, base et réseau par couche ? | Renseigner RACI et contrats avant service réel ; directeur prévoit gérer hébergement et coûts mais périmètre exact inconnu. |
| Q36 | Où sont situés production, répliques, logs, sauvegardes, support et accès distants ? | Inventaire par flux, contrats et analyse P03 avant données réelles. |
| Q37 | Quelles plages de support, exigences par fonction, seuils RTO/RPO et mesure de disponibilité ? | BIA avec client puis service négocié et tests, sans SLA inventé. |
| Q38 | Quelles ressources et compétences permettent sauvegarde, restauration, incident et secours ? | Capacité documentée, exercice DPT10 autorisé avant pilote. |
| Q39 | Quels coûts complets, devis, droits de sortie et payeurs sont applicables ? | Fiche de service/TCO et contrats P11 ; pas de budget ou fournisseur présumé. |


## Questions ouvertes P11
| ID | Question | Action et échéance |
|---|---|---|
| Q40 | Quelles compétences, effectifs, suppléance et capacité réelle d'astreinte pour interface, IAM, base et CI ? | Inventaire et charges par rôle avant choix définitif et budget. |
| Q41 | Quelles versions, licences et ressources existent déjà, et quels coûts sont effectivement évitables ? | Inventaire autorisé, échéances et factures ; P08/P10 et TCO. |
| Q42 | Quels utilisateurs provisionnés, MAU, connexions, charge, logs, rétention et environnements ? | Définir scénario métier et mesures autorisées avant devis. |
| Q43 | Quelles offres, fonctions, régions, taux, taxes, support et tarifs négociés s'appliquent réellement ? | Actualiser sources et obtenir devis pertinents ; pays et contrat inconnus. |
| Q44 | Quelle équipe validera la veille CVE, les licences, la migration, le coût et le risque résiduel ? | Affecter responsabilités avant engagement/pilote, sans bloquer la recherche. |


## Questions ouvertes P12
| ID | Question | Action / échéance |
|---|---|---|
| Q45 | Quel besoin réel, segment et proposition de valeur sont observés, et quelle alternative existe déjà ? | Découverte H12-01/07 auprès de rôles variés ; aucun entretien effectué. |
| Q46 | Quelle application, quels points d'accès et API peuvent être protégés et qui en est propriétaire ? | Inventaire P09 et essais autorisés avant pilote. |
| Q47 | Quelles méthodes MFA et secours sont utilisables par les profils et appareils concernés ? | Essais P05/P06 et PRO12 en environnement autorisé. |
| Q48 | Quels seuils de retrait, couverture de support, disponibilité, coûts et capacités manuelles sont acceptables ? | BIA et modèle de service P10, TCO P11, mesures et contrat ; aucun objectif fixé. |
| Q49 | Quel périmètre final et quel budget le directeur approuvera-t-il après examen du dossier complet ? | Revue globale de fin de programme ; la recherche P13–P18 peut continuer. |


## Questions ouvertes P13
| ID | Question | Action / échéance |
|---|---|---|
| Q50 | Qui approuve le périmètre, les rôles et les exigences au nom du client et d’EM ? | Revue globale directeur et accord client avant engagement. |
| Q51 | Quels seuils de retrait par cible, sessions, RTO/RPO, support et disponibilité ? | BIA, risque, mesures et contrat avant pilote ; aucune cible inventée. |
| Q52 | Quels systèmes tiers, APIs et applications assumeront les contrôles attribués ? | Inventaire P09, mandat et essais autorisés. |
| Q53 | Quels traitements, acteurs, transferts et conservation s’appliquent au cas réel ? | P03 et conseil/APDP avant données réelles. |
| Q54 | Qui mène la revue sécurité, arbitre les anomalies et accepte les risques résiduels ? | Rôles et validation avant mise en œuvre/pilote. |


## Questions ouvertes P14
| ID | Question | Action / échéance |
|---|---|---|
| Q55 | Quels appareils, versions, lecteurs, langues et besoins d’assistance concernent les utilisateurs réels ? | Recherche et tests autorisés, sans inférer possession smartphone. |
| Q56 | Quelles parties de l’interface IdP, navigateur et OS sont configurables ou hors contrôle EM ? | Inventaire fournisseur/propriétaire et tests de chaîne complète. |
| Q57 | Quelles méthodes fortes, accessibles et indépendantes sont utilisables sur appareils partagés ? | Essais P05/P06 et UXT14 autorisés ; aucun repli faible automatique. |
| Q58 | Quel canal de support, couverture, statut d’opération et délai de session seront effectivement disponibles ? | Modèle de service P10, critères P13 et contrat avant pilote. |
| Q59 | Quelle portée d’accessibilité sera contractée et auditée, y compris étapes tierces et exceptions applicables ? | Revue WCAG et essais utilisateurs réels avant validation ; pas de conformité présumée. |


## Questions ouvertes P15
| ID | Question | Action / échéance |
|---|---|---|
| Q60 | Quelles applications, API, routes directes, propriétaires et capacités réelles composent le périmètre ? | Inventaire autorisé et profil P09 avant pilote. |
| Q61 | Quelle source d’identité est mandatée, de quelle qualité et comment rapprocher les collisions/migrations ? | Vérification client et exercices P06 ; ne pas fusionner par e-mail. |
| Q62 | Quels mécanismes de preuve fraîche et de révocation sont disponibles pour chaque IdP/RP/API ? | Essais interop et retrait par cible, seuils contractuels. |
| Q63 | Quels mécanismes d’authentification de service, stockage des clés et déduplication existent côté client et fournisseur ? | Revue sécurité et tests de panne ; ne pas supposer exactly-once. |
| Q64 | Quels flux, schémas, formats, horaires, durées et responsabilités devront être contractés ? | Révision P03 et P10 ; écrire OpenAPI après définition, pas de valeurs inventées. |
| Q65 | Une isolation dédiée ou une mutualisation est-elle souhaitée et démontrable au budget disponible ? | Comparaison P10/P11, essais d’isolation et arbitrage global. |


## Questions ouvertes P16
| ID | Question | Action / échéance |
|---|---|---|
| Q66 | Quelles compétences, disponibilité, personnes et séparation effective des tâches sont possibles ? | Qualification de l’équipe et des relais avant implémentation et recette. |
| Q67 | Quel dépôt et quelle CI offrent revue protégée, isolation, authentification et attestations vérifiables au coût accepté ? | Évaluer options P11, quotas, contrat et preuves sans choix présumé. |
| Q68 | Quels environnements, versions IdP/RP/API, appareils et jeux synthétiques peuvent être autorisés ? | Mandat par propriétaire, matrice de compatibilité et limites avant campagne. |
| Q69 | Quel périmètre, gravité, fréquence et processus de revue de sécurité/pentest seront contractés ? | Établir à partir de criticité et des coûts avant livraison. |
| Q70 | Qui gère les preuves, anomalies, seuils d’acceptation, exceptions limitées et revalidation ? | Attribuer les responsabilités dans contrat et plan P17/P18. |


## Questions ouvertes P17
| ID | Question | Action / échéance |
|---|---|---|
| Q71 | Qui est opérateur, suppléant, responsable sécurité et autorité de réouverture pour chaque composant ? | Nomination et contrat avant service réel ; le directeur gère hébergement/coûts selon son intention, pas nécessairement l’exploitation. |
| Q72 | Quelles plages, gravités, canaux, seuils de retrait, SLO, RTO et RPO conviennent à la criticité et au budget ? | Analyse d’impact, mesure et arbitrage global ; aucun chiffre implicite. |
| Q73 | Où résident les sauvegardes, clés et événements de retrait après snapshot, et qui peut les restaurer ? | Cartographie P03/P10, tests OP17 et exercices autorisés avant production. |
| Q74 | Quelles obligations actuelles, exceptions et procédures de notification sont applicables, et quel rôle juridique a chaque acteur ? | Vérifier textes et modèle APDP avec conseil local ; ne pas généraliser les extraits. |
| Q75 | Quel coût complet pour support, astreinte, PRA, sécurité, stockage, migration et sortie ? | Renseigner C01–C17 par devis et hypothèses comparables, puis arbitrage. |


## Questions de décision globale P18
| ID | Question | Suite / responsabilité candidate |
|---|---|---|
| Q76 | Le directeur souhaite-t-il conserver le scénario B2B proposé ou réorienter le périmètre ? | Revue globale du paquet directeur ; aucune approbation présumée. |
| Q77 | Quelle application, organisation, source d’identité et propriétaires autoriseront la qualification ? | Recherche terrain et mandats B01/B02. |
| Q78 | Quelles ressources, budget et capacité d’exploitation peuvent être affectés au cas retenu ? | Comparaison TCO et choix des responsables B04/B11. |
| Q79 | Quelles preuves d’interopérabilité, sécurité, accessibilité, reprise et conformité seront disponibles avant pilote ? | Tests P04–P17 autorisés, B06–B13 ; aucune preuve présumée. |
| Q80 | Quelles modifications de textes ou de guides APDP/CEDEAO sont effectivement applicables au traitement et à la notification ? | Textes SGG et communiqué d’adoption CEDEAO vérifiés; texte CEDEAO révisé non retrouvé dans l’index officiel ECODOB consulté, ce qui ne prouve pas l’absence de publication ailleurs. Suivre la publication officielle/communication APDP puis faire une comparaison juridique avant données réelles. Voir [Phase 5, RCH-04](../01-DISCOVERY/PHASE-5-RECHERCHE-OBLIGATOIRE.md). |



## Questions ouvertes — Phase 3 : problème/cible/valeur
| ID | Question | Preuve/recherche prévue |
|---|---|---|
| Q81 | Quelle organisation privée décrit un problème IAM récent, concret et prioritaire, et quelle conséquence métier observe-t-elle ? | Entretiens variés autorisés; exemples expurgés; distinguer observation d'hypothèse. |
| Q82 | Quel IdP, licence, application, compte local, processus de départ et support existent vraiment dans cette organisation ? | Inventaire autorisé et documentation versionnée; baseline avant essai. |
| Q83 | L'IdP existant répond-il aux exigences si correctement configuré, ou reste-t-il un écart mesurable ? | Comparaison contrôle par contrôle, coût marginal et preuves d'exécution. |
| Q84 | Quelle application est intégrable (OIDC/SAML/autre), qui la possède et quels chemins directs/sessions restent actifs ? | Fiche P09 par version/édition et essai d'interop mandaté; aucune hypothèse de compatibilité. |
| Q85 | Qui prend en charge opérateur, support, incidents, reprise et double contrôle humain, et quel coût complet en résulte ? | RACI, entretiens, devis et exercice; deux approbateurs = deux personnes distinctes si requis. |
| Q86 | Le profil public/OIIC peut-il être servi légalement/contractuellement par le modèle EM AUTH, y compris qualification éventuelle du prestataire ? | Analyse de l'arrêté et des pratiques ASIN par juriste/autorité; le rapport Phase 3 ne tranche pas le champ d'application. |
| Q87 | Les profils éducation, finance et santé ont-ils un cas plus favorable que la cible privée de priorité ? | Comparaisons sectorielles avec propriétaires et sources spécifiques; pas de score sans dénominateurs et données. |
| Q88 | Quelles conditions de performance, coût, UX mobile/accessibilité et réseau le produit doit-il satisfaire pour le profil retenu ? | Mesures et essais comparables avec appareils/environnement autorisés; aucune baseline ni seuil encore établi. |


## Questions ouvertes — Phase 4 : exploitation
| ID | Question | Action / échéance |
|---|---|---|
| Q89 | Quelle application web, quel propriétaire et quels chemins d’accès/session peuvent être intégrés? | Compléter le profil d’application et tester en environnement expressément autorisé avant tout choix technique réel. |
| Q90 | Quels opérateurs, suppléants, compétences, droits et plages de service peuvent être réellement attribués? | RACI et capacité nominative par le propriétaire client; pas de rôle ou compte fictif créé par EM AUTH. |
| Q91 | Quelles récupérations/suspensions requièrent deux personnes réellement distinctes et quel mécanisme d’urgence est acceptable? | Approuver et exercer procédure par le propriétaire, en distinguant exigence légale, risque et choix opérationnel. |
| Q92 | Quels seuils de session et de retrait sont acceptables sur chaque ressource et API? | BIA, baseline, protocole de mesure et approbation du propriétaire; repères NIST ne sont pas obligations locales. |
| Q93 | Quel TCO complet est applicable aux options et quel budget est réellement disponible? | Devis comparables, tarifs contractuels, personnel, taxes/change, sécurité, support, reprise et sortie; aucune dépense sans mandat. |
| Q94 | Quels horaires, langues, canaux, niveaux et coûts de support seront assurés? | Modèle contractuel, capacité humaine, runbook et exercice; ne pas annoncer 24/7 sans preuve. |
| Q95 | Quels textes consolidés, décrets d’application, formalités APDP et transferts s’appliquent au traitement visé? | Lois 2017-20/2020-35 et décrets SGG 2025-364/366/368 consultés; consolidation et champ EM AUTH non tranchés. Définir le modèle et les flux, puis obtenir avis béninois/APDP avant données réelles. Voir [Phase 5, RCH-01–03](../01-DISCOVERY/PHASE-5-RECHERCHE-OBLIGATOIRE.md). |
| Q96 | Quelles localisations de données, sauvegardes, support, journaux et sous-traitants sont admissibles? | Carte des flux, contrats et validation juridique selon organisation et pays; la localisation du serveur seule ne suffit pas. |
| Q97 | Les conditions d’un pilote, de production et d’une future application mobile sont-elles réunies? | Portes de Phase 1, autorisations, sécurité, exploitation, budget et validation finale; mobile reste non développé. |

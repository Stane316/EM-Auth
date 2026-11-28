# Phase 5 — Mode de recherche obligatoire face aux doutes

**Version :** 0.1 · **Statut :** PROTOCOLE APPLIQUÉ / RECOMMANDATIONS DE GOUVERNANCE · **Date :** 2026-11-03

**Périmètre :** déclencheurs et cycle d’enquête 07.1–07.3, avec application aux incertitudes actives des Phases 3–4.

**Branche :** `arena/b6e9d1a0-em-auth` · **Sources nouvelles :** [registre des sources, Phase 5](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-phase-5)

> **Décision de travail :** pour EM AUTH, tout doute significatif devient un dossier de recherche traçable. On ne ferme pas une question en recopiant « à vérifier » : on recherche les sources accessibles, les confronte, formule la conclusion la plus précise permise et exécute les actions documentaires ou de laboratoire relevant du mandat. Lorsqu’une preuve dépend nécessairement d’un propriétaire, d’un contrat, d’un conseil juridique ou d’une autorisation, l’action et la limite sont consignées immédiatement; on ne fabrique ni accès, ni donnée, ni décision.

## 1. But et limites

Ce protocole répond à une question réelle, puis aboutit à l’un des états suivants : **résolue sur les éléments disponibles**, **recommandation provisoire suffisamment étayée**, **test/document à préparer**, **décision humaine requise**, ou **suspendue à une preuve externe précisément identifiée**. Un résultat « suspendu » doit expliquer ce qui a été recherché, pourquoi le fait manquant ne peut pas être obtenu par recherche publique, quelle action permettra de le vérifier et ce qui reste interdit jusque-là.

La Phase 5 est une règle transversale de recherche, **pas** la phase technique P05 existante sur les méthodes d’authentification. Elle n’est pas un mandat général d’audit de tous les documents à chaque changement. Aucun travail de cette phase n’autorise dépenses, accès à des tiers, données réelles, exposition publique ou production. La Phase 1 reste un préalable à la production. La construction par sprints déjà autorisée se poursuit dans son périmètre propre et avec ses contrôles de mandat.

## 2. 07.1 — Déclencheurs et niveau de priorité

Un nouveau dossier est créé quand une réponse plausible différente peut changer au moins l’un de ces éléments : conformité ou droits, protection contre une menace, périmètre/client, intégration, architecture/données, sécurité/exploitation, coût important, critères d’acceptation, réversibilité ou une affirmation documentaire présentée comme un fait.

Les quatorze déclencheurs fournis sont regroupés sans en omettre :

| Famille de déclencheurs | Exemples EM AUTH et conduite immédiate |
|---|---|
| Exigence, client ou intégration ambiguë/mal définis | Exigence contradictoire, application réelle inconnue, source d’identité ou propriétaire non désigné : formuler plusieurs interprétations, rechercher contraintes documentées, retenir une hypothèse de travail et demander une fiche/autorisation seulement quand un propriétaire est nécessaire. |
| Technologie ou architecture sans justification / évolution difficile à maintenir | Outil, protocole, stockage de jetons, choix de cryptographie ou future application native envisagés : vérifier standards, fonctions, versions/licences et dépendances; comparer l’existant et une alternative plus simple; ne rien ajouter sans besoin et test de sortie. |
| Risque insuffisamment compris / solution existante insuffisante | Menace, voie de contournement, facteur, recovery, stockage ou contrôle IdP contesté : examiner le modèle de menace et spécifications, préparer les cas négatifs et, si cela peut être fait sans autorisation tierce, tester en laboratoire synthétique. Ne pas conclure à l’insuffisance d’un produit sans comparaison de sa configuration réelle. |
| Information externe ou obligation juridique incertaine | Texte, réglementation, disponibilité, licence ou coût dépendent d’un tiers/pays : rechercher d’abord source officielle et document primaire; relever date/version/champ; obtenir un avis professionnel si la qualification demeure nécessaire. Une recherche web ne remplace pas un avis juridique. |
| Seuil ou pratique opérationnelle inconnus | Révocation, disponibilité, performance, support, astreinte, séparation des tâches, continuité : définir le mesurande, scénario et source de décision; faire une mesure synthétique si possible. Fixer une cible numérique sans BIA, charge et propriétaire serait inventer une exigence. |
| Recommandation à forte conséquence | Biométrie, surveillance, changement de clés, perte d’accès, fournisseur de données, exposition, dépense ou conformité revendiquée : marquer « risque élevé », prioriser une source primaire et un examen compétent. Aucun changement irréversible ne découle de la seule conclusion documentaire. |
| Contradiction documentaire / risque de régression | Deux sources ou documents internes divergent, ou une implémentation risque de casser un flux existant : isoler les affirmations, remonter à la source/date, effectuer une correction ciblée et construire test de non-régression. Les déclarations de fournisseur et les prototypes ne l’emportent pas sur une preuve mesurée ou un texte applicable. |

**Priorisation qualitative :**
- **Élevée :** peut changer le droit, la sécurité d’un compte/système réel, la confidentialité, le choix d’architecture difficile à inverser ou l’autorisation d’aller en production. La recherche primaire démarre avant toute implémentation dépendante.
- **Normale :** peut changer l’ergonomie, le coût ou la planification; résoudre avant que le lot ou la décision correspondante soit figé.
- **Faible / surveillée :** effet local et réversible; enregistrer hypothèse, indicateur déclencheur et date de réexamen. Ne pas lancer une étude lourde sans nouvelle preuve.

Aucun score numérique de risque ou de confiance n’est inventé. Plusieurs petits doutes convergents sont reclassés si leur cumul modifie l’impact.

## 3. 07.2 — Protocole obligatoire A–J

Pour chaque dossier, garder une note concise avec les rubriques ci-dessous. Les étapes ne sont pas des cases purement formelles : une conclusion doit être rattachée à un élément consulté ou à une preuve testable.

| Étape | Travail requis | Preuve minimale / règle |
|---|---|---|
| **A — Formulation** | Transformer le doute en question circonscrite; indiquer ce qui changerait si la réponse est A ou B. | Identifiant stable (Qxx/Rxx), objet, population/système/pays, date de la question et enjeu. Une formulation qui demande « étudier » sans décision ne passe pas. |
| **B — Recherche** | Chercher d’abord dans la documentation du projet et les sources primaires/officielles, puis normes, documentation technique et sources professionnelles. | URL exacte, titre, auteur, version/date, passage utile, date de consultation; citer les pages ou sections. Ne pas répéter une recherche déjà suffisante sans hypothèse nouvelle. |
| **C — Vérification** | Contrôler autorité, date, champ, version, intégrité/complétude, indépendance et contradictions. | Classer chaque élément : texte primaire, guidance/standard, étude secondaire, page commerciale, résultat d’essai ou assertion du projet. « Page trouvée » n’équivaut pas à « disposition vérifiée ». |
| **D — Contextualisation** | Examiner l’application à la cible, à l’architecture du dépôt, au Bénin et à l’Afrique de l’Ouest si pertinent; comparer avec les décisions existantes. | Séparer ce qui est établi de l’analogie, l’hypothèse et l’interprétation. Une loi étrangère/standard ne devient pas automatiquement une obligation locale. |
| **E — Recommandation** | Répondre concrètement à la question; expliquer pourquoi la recommandation est préférable au statu quo pour le cas étudié. | Mesure, critère, risque et preuve qui la soutiennent; préciser ce que la recommandation ne garantit pas. |
| **F — Alternatives** | Nommer les options réalistes, y compris conserver/améliorer l’existant, différer ou exclure le cas. | Comparer le coût de changement, le risque, les exigences, le support et la réversibilité; ne pas construire une technologie sans besoin. |
| **G — Décision** | Indiquer ce que l’agent peut décider/documenter seul et ce qui exige le porteur, le directeur, un propriétaire client, un juriste ou une autorité. | **Autonome** pour recherche, recommandations réversibles, documentation, tests synthétiques autorisés; **arbitrage humain** pour marché/client, traitement réel, accès tiers, contrat, dépense, production, acceptation de risque ou avis juridique. |
| **H — Exécution** | Appliquer la recommandation dans la limite du mandat, ou préparer concrètement son application (fiche, test, demande de preuve, patch documentaire, scénario de test). | Nommer le changement attendu, propriétaire de l’action et précondition. Aucune identité/opération fictive, aucun accès/dépense implicite. |
| **I — Vérification** | Vérifier que la correction ou le contrôle fonctionne et n’a pas créé une régression. | Commande/test, configuration, source, rapport ou résultat daté; distinguer **PASS**, **FAIL**, **NON EXÉCUTÉ**, **INCONNU**. Si test interdit/non autorisé, préparer protocole et condition d’autorisation, sans faire croire qu’il a eu lieu. |
| **J — Documentation** | Mettre à jour les décisions, sources, questions ouvertes, risques, index et documents consommateurs. | État final, liens, éléments modifiés, date, limites et déclencheur de réouverture; fermer la question seulement si la preuve répond au périmètre de A. |

## 4. 07.3 — Garde-fous contre la recherche interminable

La recherche est **suffisante pour la décision de travail présente** lorsqu’une source primaire pertinente est examinée, les divergences matérielles sont expliquées ou explicitement bornées, les alternatives utiles sont comparées et les étapes d’exécution/vérification sont décidées. Elle ne prétend pas être exhaustive au-delà de ce périmètre.

Mettre fin à une recherche documentaire et passer à une action précise lorsque :

1. les résultats de nouvelles requêtes ne changent plus la réponse ou ne font que reproduire une source connue;
2. le fait manquant dépend d’un contrat, d’un titulaire de système, d’un appareil, d’un volume ou d’un traitement réel qu’aucune source publique ne peut révéler;
3. une mesure nécessite une cible, un jeu de test ou un mandat non disponible;
4. la réponse juridique exige l’application des textes à une activité réellement définie; les textes sont alors documentés et un avis local devient l’action nécessaire;
5. l’incertitude est faible et réversible : conserver une hypothèse limitée avec une condition de réexamen, plutôt que multiplier les recherches;
6. le problème est déjà répondu dans un livrable fiable : lier cette preuve et ne pas ouvrir un dossier dupliqué.

Un résultat négatif de moteur de recherche, une page inaccessible ou un registre qui ne liste pas un texte **ne prouve pas** que le texte ou l’obligation n’existe pas. Documenter les URL et recherches négatives effectuées, borner l’affirmation à « non retrouvé dans les sources consultées », puis définir le canal de preuve capable de trancher. Réouvrir si le texte, la version, la cible, la charge ou la conséquence change.

## 5. Application immédiate aux incertitudes actives

Les recherches ci-dessous ont été exécutées le **2026-11-03**. Les sources officielles nouvelles sont inscrites sous F5-01 à F5-09 dans le registre. Les questions de fin de Phase 4 ne sont donc pas laissées avec un simple « à étudier » : certaines sont résolues au niveau documentaire; les autres ont une action bornée et une décision attendue.

### RCH-01 — Quelles lois primaires peuvent être affirmées pour le Code numérique béninois?

- **A — Question :** la source officielle du Code et de sa modification 2020-35 est-elle accessible; que modifie la loi 2020-35 et cela constitue-t-il une consolidation?
- **B–C — Recherche/vérification :** le SGG sert maintenant le PDF de la loi 2017-20 et le PDF complet de la loi 2020-35. Cette dernière est lue intégralement : elle modifie les articles 121, 125 et 464 et une dénomination ministérielle. Le PDF consolidé complet du Code après les textes ultérieurs n’a pas été trouvé dans cette recherche; la loi modificative, seule, ne recompose pas le Code.
- **D — Application :** remplacer, dans les références Phase 4, l’idée qu’on ne possède qu’une copie d’archive par les deux textes primaires SGG. Continuer à traiter l’application des articles de protection des données à un cas réel à partir du texte complet/modifications et d’un avis local.
- **E–F — Recommandation/alternatives :** citer le Code officiel initial et la modification côte à côte; utiliser le PDF APDP comme copie de comparaison; ne pas écrire « version consolidée actuelle » sans texte officiel démontrant la consolidation. Rechercher un texte consolidé seulement lorsqu’un avis d’applicabilité ou une décision précise le nécessite.
- **G–J — Décision/action/vérification :** correction documentaire autonome effectuée dans le registre et Phase 4. La base juridique, les formalités et les rôles de traitement réels nécessitent un conseil local/APDP avant tout cas réel. Les liens SGG directs sont vérifiés.
- **Conclusion :** accès aux deux textes primaires **résolu**; consolidation et application au service **non résolues**, avec limite circonscrite.

### RCH-02 — Le décret sur les niveaux d’identification électronique régit-il toute connexion IAM?

- **A — Question :** le décret 2025-364 définit-il des niveaux obligatoires pour tout IdP professionnel, ou pour les schémas d’identification électronique entrant dans son champ?
- **B–C — Recherche/vérification :** le SGG publie le décret n°2025-364 du 2 juillet 2025. Son titre et son article 2 portent sur les niveaux de garantie des schémas d’identification électronique et leur interopérabilité; l’annexe traite inscription/preuve d’identité, authentification, gestion et organisation. Les articles 9–15 abordent les nœuds, vie privée/confidentialité et données d’identification minimale; l’article 17 confie la délivrance des moyens aux structures publiques compétentes, qui peuvent déléguer. Le Code, articles 278–279, fournit le contexte des schémas et niveaux. Le PDF OCR/tableaux présentent quelques défauts typographiques; un juriste doit confirmer les articles applicables.
- **D — Application :** un service de fédération des identités de salariés à une application privée n’est pas automatiquement un schéma national, un moyen d’identification électronique reconnu ou un opérateur de nœud. Inversement, si EM AUTH émet, notifie, opère ou s’interconnecte avec un schéma public/transfrontalier, le décret peut devenir déterminant.
- **E–F — Recommandation/alternatives :** ne pas revendiquer de niveau « faible/substantiel/élevé » au sens du décret pour une authentification d’entreprise simplement parce que le produit utilise MFA. Garder l’intégration OIDC/SAML au niveau d’un candidat de fédération privée; réserver une intégration avec l’identité publique à une piste distincte, qualifiée juridiquement et techniquement.
- **G–J — Décision/action/vérification :** l’agent peut documenter la distinction et mettre à jour les sources. Le directeur/porteur choisit le cas de travail; le propriétaire de schéma ou l’autorité doit autoriser une interop réelle. Test technique uniquement en sandbox expressément autorisée.
- **Conclusion :** contenu et champ de départ du décret **vérifiés**; application à un futur modèle d’EM AUTH **à qualifier**, non présumée.

### RCH-03 — Les décrets béninois de cryptologie modifient-ils le choix de cryptographie ou de service?

- **A — Question :** quelles règles primaires encadrent l’importation/fourniture de moyens de cryptologie et la prestation de services de cryptologie, et peut-on déjà conclure sur EM AUTH?
- **B–C — Recherche/vérification :** le décret SGG n°2025-366 encadre la déclaration préalable de fourniture/importation, l’autorisation de certains moyens et l’accréditation des prestataires de service de cryptologie; son annexe 1 énumère des exceptions/catégories circonscrites, dont des moyens spécialement limités à l’administration, gestion ou configuration de systèmes d’information sous les conditions indiquées. L’article 13 exige l’accréditation d’une personne qui souhaite exercer une activité de prestataire de services de cryptologie. Le décret SGG n°2025-368 traite d’opérations étatiques d’interception et d’accès aux données; ses articles 17–20 prévoient, sur décision légale, des obligations ciblées de déchiffrement et la remise de conventions pour les fournisseurs de prestations cryptologiques de confidentialité. Il ne crée pas un droit d’accès général pour tout client ou opérateur. Les deux textes renvoient au Code modifié 2020-35.
- **D — Application :** EM AUTH pourrait utiliser du TLS, hachage de secrets et des bibliothèques cryptographiques; cette présence technique ne suffit pas à établir que l’entreprise importe/fournit un « moyen de cryptologie » réglementé ou exerce le service défini. Le modèle opéré, la localisation, le type de service, les fonctions offertes, le rôle de fournisseur et l’accès aux clés changent l’analyse. Les exceptions ne doivent pas être invoquées sans satisfaire leur texte.
- **E–F — Recommandation/alternatives :** ne choisir ni algorithme, ni fournisseur, ni modèle de détention des clés comme prétendue échappatoire juridique. Conserver des implémentations cryptographiques standard, auditées et minimisées comme options de conception; documenter l’inventaire crypto/flux de clés. Avant intégration ou offre de service au Bénin, demander un avis béninois sur les décrets 366/368 et, si nécessaire, une clarification de la Commission compétente. Alternative temporaire : limiter les essais au laboratoire synthétique et n’annoncer aucun service cryptologique qualifié ou conformité.
- **G–J — Décision/action/vérification :** autonomes : fiche d’inventaire cryptographique et mise à jour de risque. Humain requis : qualification de l’activité, choix de modèle de clés, achat/importation ou offre au public. Aucun essai d’accès administratif/déchiffrement ni données réelles n’est fait; les décrets primaires ont été consultés.
- **Conclusion :** textes et conséquence potentielle **identifiés**; application précise à l’activité EM AUTH **ouverte**, à faire trancher avant contrat/production. C’est une porte juridique/architecture, pas une raison d’ajouter ou supprimer une technologie dès maintenant.

### RCH-04 — L’acte CEDEAO révisé a-t-il un texte officiel et une entrée en vigueur consultables?

- **A — Question :** après l’annonce d’adoption du 19 juillet 2026, quel texte peut être invoqué et à quelle date?
- **B–C — Recherche/vérification :** le communiqué final officiel CEDEAO confirme l’adoption par l’Autorité. L’index officiel ECODOB des textes consulté affiche l’acte A/SA.1/01/10 de 2010, mais la version révisée adoptée n’a pas été retrouvée dans l’index consulté. La page ECOWAS de 2024 parlait encore d’un projet. L’absence d’une entrée sur la page consultée n’est pas une preuve concluante de non-publication dans tout journal officiel.
- **D — Application :** une adoption annoncée n’autorise pas à inventer le libellé final, ses clauses, dates d’effet ou sa relation avec le droit béninois. Les transferts et traitements restent appréciés sous les textes béninois établis, en attendant le document officiel complet.
- **E–F — Recommandation/alternatives :** citer l’annonce d’adoption comme fait; ne pas appliquer les dispositions secondaires parfois rapportées par la presse comme si le texte était promulgué. Maintenir la loi béninoise comme baseline connue; surveiller l’index CEDEAO/Journal officiel et les notices APDP. À réception du texte, effectuer une comparaison article par article avant mise à jour du conseil.
- **G–J — Décision/action/vérification :** aucune action logicielle ni dépense requise. Le registre et le dossier Phase 4 doivent dire « texte révisé non retrouvé dans l’index consulté », non « non publié ». Réouverture déclenchée par publication primaire, avis APDP ou conseil juridique.
- **Conclusion :** adoption annoncée **vérifiée**; contenu juridiquement opérant et date d’application **non vérifiés**. La veille est bornée à une source de publication officielle pertinente.

### RCH-05 — Peut-on conclure dès maintenant sur l’intégration, les seuils et le support?

- **A — Questions :** quelle application est intégrable? quel seuil de révocation/performance/disponibilité faut-il? qui fournira les récupérations à deux et le support?
- **B–C — Vérification :** les rapports de découverte et Phase 4 ne contiennent ni application/propriétaire, mesure de charge, BIA, contrat ni capacité d’astreinte observés. RFC 7009 et NIST établissent que révoquer un jeton ne termine pas automatiquement toute session du RP; NIST fournit des références de durée, pas un SLA pour le client. Aucun système externe n’a été contacté.
- **D–F — Recommandation/alternatives :** continuer en documentation et sandbox synthétique; comparer renforcement de l’existant avec une fédération standard. Mesurer le retrait par RP/API et définir disponibilité/RTO/RPO avec le propriétaire après BIA; ne pas assigner de chiffre universel. Pour la récupération, procédure documentée à deux personnes distinctes pour les actes à fort impact, avec une exception d’urgence contrôlée; petite équipe sans suppléance = limiter le service ou passer par un tiers contracté, pas simuler un deuxième opérateur.
- **G–J — Décision/action/vérification :** profils et protocole de mesure préparent l’action; application, seuils contractuels, opérateurs et plage support dépendent du propriétaire/porteur. Vérification future par inventaire signé, test de bout en bout et exercice; tout résultat à l’heure actuelle est **NON EXÉCUTÉ**.
- **Conclusion :** recherche publique suffisante pour établir le chemin de décision; les faits manquants sont désormais précisément ceux d’un mandat/propriétaire réel. Ne pas relancer de recherches générales avant ce signal.

### RCH-06 — Un prix public suffit-il à établir un budget EM AUTH?

- **A — Question :** peut-on conclure à un TCO ou seulement comparer quelques lignes de prix?
- **B–C — Vérification :** Phase 4 a consulté des tarifs d’hébergement local, SaaS IAM et cloud public. Les unités, régions, droits, support et services associés diffèrent; aucun devis ni nombre d’utilisateurs/charge n’est disponible. P11 contient un modèle paramétrable, non un total.
- **D–F — Recommandation/alternatives :** conserver les arithmétiques annuels unitaires indiquées en Phase 4, ne pas les additionner en architecture imaginaire. Comparer l’option d’identité existante et un scénario dédié seulement après spécification du même workload, de la sécurité, des lieux de données et de la couverture. Aucun nouveau parcours de recherche de prix en masse n’améliorera le TCO tant que les quantités et contrat ne sont pas fournis.
- **G–J — Décision/action/vérification :** préparer une demande de prix type (compute, sauvegarde, support, région, isolation, incident, sortie) et les cellules manquantes du TCO; faire compléter/valider avant achat. Les estimations actuelles demeurent partielles et non contractuelles.
- **Conclusion :** budget complet **non calculable**, mais méthode et prochaines données nécessaires sont établies; aucune dépense n’est autorisée.

## 6. Décisions et actions actives après ce cycle

| ID | État après recherche | Action réellement requise | Qui peut agir / déclencheur |
|---|---|---|---|
| Q06 / Q95 | Partiellement résolues : textes SGG 2017-20, 2020-35, 2025-364, 366 et 368 retrouvés; consolidation et champ EM AUTH restent ouverts. | Actualiser l’analyse juridique du périmètre dès que le modèle de service et la cible sont définis; conseil/APDP avant cas réel. | L’agent met à jour les documents; porteur/directeur choisissent le cas; juriste/autorité qualifie l’activité. |
| Q80 | Adoption régionale confirmée, texte révisé non retrouvé dans la page officielle de textes consultée. | Vérifier seulement lors d’une publication officielle ou d’une communication APDP/CEDEAO; ne pas transformer en règle de traitement en attendant. | Veille documentaire ciblée; réouverture sur le déclencheur publié. |
| Q89 / Q84 | Application et propriétaire toujours inconnus; recherche d’intégration publique ne peut pas répondre à un inventaire propriétaire. | Conserver un profil vierge et scénario synthétique; recevoir fiche versionnée et mandat avant test tiers. | Propriétaire client fournit données, porteur autorise accès. |
| Q90–Q91 / Q85 | Profils et procédure documentables; capacité réelle, nominations et droit d’opération inconnus. | Garder deux-personnes comme règle procédurale proposée pour actes définis, mais ne pas créer comptes; établir RACI avec l’organisation avant pilote. | Propriétaire client et opérateurs réels. |
| Q92 / Q11–Q24 / Q88 | Les méthodes de mesure sont documentées; cibles numériques réelles restent non établies. | BIA, baseline et test de retrait autorisé pour chaque RP/API; aucun SLO annoncé avant résultats et acceptation du propriétaire. | Propriétaire métier/ressource et autorisation de test. |
| Q93 / Q41–Q43 / Q75 | Prix unitaires publics déjà utiles comme repères; coût complet et budget réel manquent. | Compléter les volumes, options, staffing et recevoir des devis sur périmètre identique; arrêter la recherche de catalogue pour l’instant. | Porteur/directeur fournissent mandat/budget; fournisseur répond à une demande autorisée. |
| Q94 / Q71–Q74 | Modèle support et procédures documentés; personnels, heures et SLA inconnus. | Confirmer le RACI, la couverture et l’exercice avant service réel. | Responsable opérationnel à désigner par l’organisation. |

Les autres questions ouvertes de P01–P18 ne sont pas supprimées. Elles conservent leurs livrables et protocoles spécialisés; ce protocole leur impose désormais A–J au prochain moment où elles deviennent matériellement décisionnelles. Les doublons renvoient à leur question existante au lieu de créer une recherche concurrente.

## 7. Application dans le dépôt et preuve de fin de phase

**Documenté et appliqué :** règle des déclencheurs 07.1; protocole A–J; critères de clôture/recherche suffisante; six cas appliqués aux incertitudes Phase 4; nouvelle recherche des textes primaires SGG; correction des formulations documentaires devenues trop prudentes ou inexactes; décisions/hypothèses et prochaines actions dans le registre.

**Non exécuté / hors mandat :** aucun avis juridique payé, échange avec APDP/CEDEAO, appel à fournisseur, entrevue client, accès à une application tierce, traitement de données réelles, test de production, mesure de performance, changement d’architecture ou application mobile.

**Vérifications effectuées :** pages SGG des lois et décrets chargées; communiqué final CEDEAO consulté; index légal CEDEAO ouvert; liens entre les documents et dates de recherche inscrits dans `SOURCE_REGISTER.md`. Les tables OCR des annexes juridiques peuvent être imparfaites; toute décision juridique doit utiliser le PDF original et conseil local.

**Décision de clôture :** la Phase 5 est livrée comme protocole documentaire appliqué. L’incertitude n’a pas disparu artificiellement : les points où la recherche seule ne peut pas répondre sont convertis en dépendances d’autorisation, acteur et preuve, avec un déclencheur de reprise. Aucune validation de conformité ou autorisation de production n’en résulte.

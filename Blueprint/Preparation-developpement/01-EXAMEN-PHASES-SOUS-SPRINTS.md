# Registre d’examen documentaire et des sous-sprints

Lecture et extraction structurée des textes accessibles le 4 novembre 2026. Les colonnes ci-dessous sont des extraits des plans, non des preuves d’exécution. Les chemins sources préservent les critères complets ; cette extraction automatisée ne remplace pas une comparaison sémantique intégrale. Le PDF officiel a été extrait et lu séparément.

Périmètre automatisé : 193 Markdown ; 82 fichiers de sprint ; PDF V3, 14 pages. La source complémentaire Cloud Secure est un autre projet ; son analyse antérieure est `../Consolidation-Partie-I/04-RESSOURCES-COMPLEMENTAIRES.md`.

## Phases P01–P18 : bilan documentaire à la source

Pour chaque phase, le bilan fourni ci-dessous est un extrait abrégé du rapport historique ; consulter la source pour détails, dépendances, limites et décisions. Les statuts historiques ne remplacent pas les décisions plus récentes du PDF V3.

### [Bilan de phase P01 — cadrage et audit](../../EM-AUTH/00-GOVERNANCE/P01_PHASE_REPORT.md)

Déclarations reconnues et sources repérables: Satisfait pour le corpus fourni. Orientations et inconnues distinguées: Satisfait pour le cadrage ; O, H et Q documentés. Contradictions et portes consignées: Satisfait : E-01–E-06 et §9 de l’audit. Options et conséquences sécurité/coût examinées: Comparaison qualitative initiale. Tests et preuves qualifiés: Satisfait : aucun essai déclaré exécuté. Revue humaine des interprétations contestées: Non effectuée ; aucune contestation documentée.

### [Bilan P02 — Marché et cas d’usage](../../EM-AUTH/00-GOVERNANCE/P02_PHASE_REPORT.md)

Comparaison des scénarios: Réalisée, six scénarios et analyse de sensibilité Hypothèses et critères pilote: Réalisé : MH-01–05, conditions d’éligibilité et critères d’arrêt Sources et traçabilité: Registre daté, distinguant page lue et extrait de recherche Sélection du segment/pilote par le directeur: Non effectuée, prévue à la revue finale Entretiens, inventaire et tests: Préparés, non exécutés

### [Bilan P03 — Conformité et données](../../EM-AUTH/00-GOVERNANCE/P03_PHASE_REPORT.md)

Textes primaires et versions: Code promulgué 2018, articles ciblés sur PDF SGG ; loi modificative 2021 lue. Pas de consolidation officielle actuelle trouvée, recherche non exhaustive ; cryptologie/identification 2025 : annonce mais pas de décrets complets identifiés. Données, rôles, pays et transferts: Cartographie de 7 traitements et 7 flux hypothétiques ; acteurs, bases, pays et durées réels inconnus ; aucune formalité accomplie. Comparaison et décision: DEC-07 recommande baseline existante et scénario dédié client pour recherche ; mutualisé et synthétique comparés ; sécurité et coûts qualitatifs non testés. Obligations et portes: Formalités préalables, transfert, incident, contrat, droits, sécurité et AIPD examinés sous réserve de validité actuelle et conseil local. Aucun avis ou validation APDP. Traçabilité: Sources L01–L08, registres communs et chemins actualisés ; vérification des liens intégrée à la préparation de l'archive.

### [Bilan P04 — Menaces et frontières](../../EM-AUTH/00-GOVERNANCE/P04_PHASE_REPORT.md)

Actifs et frontières: 8 catégories d'actifs, 9 frontières dont une conditionnelle, DFD avec 12 flux conceptuels ; architecture réelle inconnue. STRIDE et scénarios: 20 menaces TH01–TH20 avec chemins, contrôles, essais et risques résiduels ; AiTM, support, session, disponibilité, intégration et postes partagés couverts. Contrôles et essais: 8 exigences candidates et 20 cas VT01–VT20 ; préconditions et critères définis ; aucun contrôle ni essai exécuté, aucune sécurité prouvée. Comparaison et décision: DEC-08 recommande approche par parcours complet, MFA résistante au phishing pour privilèges, récupération et révocation ; compare options et limites sans choisir technologie ou fournisseur. Sources: NIST, IETF, W3C, CISA et OWASP avec dates, passages et limites ; bonnes pratiques non assimilées à loi béninoise. Registres et suite: Risques/questions/sources/index/plan actualisés. Revue, propriétaires, configuration réelle et critères chiffrés non établis.

### [Bilan P05 — Méthodes d’authentification](../../EM-AUTH/00-GOVERNANCE/P05_PHASE_REPORT.md)

Comparaison: Mot de passe, TOTP logiciel/matériel, push simple/number matching, SMS/voix, passkeys sync, authentificateurs liés, clés et PKI : phishing, récupération, réseau, matériels et coûts qualitatifs. Recommandation: DEC-09 retient MFA anti-phishing à étudier pour privilèges, WebAuthn avec UV prioritaire si faisable ; TOTP transitoire conditionnel pour ordinaires et non équivalent. Baseline existante préservée. Aucun choix validé. Sécurité et cycle de vie: Risques de secours faible, synchronisation, postes partagés et session ; exigences AUTH-01–06 associées aux menaces P04 et essais AMT. Faisabilité et preuves: Protocole de 14 essais, aucun exécuté ; pas d'inventaire, d'interopérabilité mesurée, de devis, de conformité AAL ni d'avis juridique. Sources et registres: NIST, W3C, FIDO, RFC et OWASP tracés ; index, risques, décisions et questions mis à jour. Sources internationales non lois béninoises.

### [Bilan P06 — Identités et récupération](../../EM-AUTH/00-GOVERNANCE/P06_PHASE_REPORT.md)

Rôles et états: Fonctions hypothétiques, transitions identité/authentificateur/dossier, gardes et échecs ; personne ni source réelle désignée. Enrôlement et reprise: Procédures candidates et distinction entre ajout et perte totale ; preuve indépendante, contrôle à deux pour cas sensibles, notification et signalement. Urgence et départ: Secours d'administration séparé, protégé et audité ; retrait des droits et mesure de propagation vers chaque cible. Aucun délai garanti. Abus et essais: 8 exigences IDL reliées aux menaces et 18 exercices négatifs/nominaux ; tous NON EXÉCUTÉS. Comparaisons: Manuel/annuaire/SCIM conditionnel et options de preuve, invalidation et TCO qualitatif ; DEC-10, aucune solution ou preuve sélectionnée. Sources et gouvernance: Références NIST, CISA, OWASP et IETF documentées ; registres, plan et index actualisés ; normes non assimilées à loi béninoise.

### [Bilan P07 — Sessions, jetons et fédération](../../EM-AUTH/00-GOVERNANCE/P07_PHASE_REPORT.md)

Sémantique: Distinction sessions IdP/RP, assertion, ID/access/refresh tokens, logout local/global, suspension et expiration ; fonctionnement réel inconnu. Durées justifiées: Référence NIST et profils chiffrés d'expérimentation clairement non contractuels ; pas d'objectifs approuvés ni délais mesurés. Choix et invalidation: État serveur, introspection, JWT autonomes, liaison et BFF comparés ; DEC-11 conditionnelle, aucune technologie sélectionnée. Tests: 16 tests STT couvrent renouvellement, sortie, révocation, JWT, panne, logout et fédération ; tous NON EXÉCUTÉS, aucune garantie sur RP réel. Sources et registres: RFC, OIDC, NIST et OASIS tracés ; registres, plan et index complétés.

### [Bilan P08 — Solutions et architectures IAM](../../EM-AUTH/00-GOVERNANCE/P08_PHASE_REPORT.md)

Acceptation: Résultat et limite Architectures: Baseline, passerelle, IdP auto-hébergé ou SaaS, suite complète et hybride comparés, avec exclusions explicites. Produits, licences, sécurité: Cinq candidats documentés ; critères éliminatoires E01–E08 et conditions d'invalidation ; licence et fonctions à revérifier par version, usage et contrat. Exploitation et réversibilité: Responsabilités, TCO sans devis inventé, limites des sauvegardes et migration MFA détaillés ; RTO/RPO inconnus. Expérimentation: 12 essais comparatifs et chaîne de preuves proposés, aucun PoC ni test réel exécuté ; aucune porte déclarée PASS. Décision: DEC-12 RECOMMANDÉ : baseline et comparaison IdP/hybride, pas de fournisseur ni architecture figés.

### [Bilan P09 — Protocoles et intégration](../../EM-AUTH/00-GOVERNANCE/P09_PHASE_REPORT.md)

Flux / options: OIDC code+PKCE, SAML, proxy, LDAP, SCIM et adaptateur comparés ; aucun protocole réellement supporté démontré. Configurations et responsabilités: Contrat par lien/environnement, clés, identités et erreurs à renseigner ; modèle de profil réel laissé INCONNU. Essais négatifs: 16 INT09 proposés ; tous NON EXÉCUTÉS, aucun accès à environnement autorisé fourni et aucune mesure réelle. Décision: DEC-13 RECOMMANDÉ : OIDC conditionnel si compatible, SAML ou autre selon inventaire et portes P08 ; pas d'architecture figée.

### [Bilan P10 — Déploiement et exploitation](../../EM-AUTH/00-GOVERNANCE/P10_PHASE_REPORT.md)

Acceptation: État / limites Modèles: Baseline, client, hébergé/managé, SaaS et hybride comparés ; pas de fournisseur ou localisation choisi. Responsabilités: Matrice RACI candidate avec conditions par couche ; opérateur, suppléants, horaires et contrats réels inconnus. Pannes / reprise: Modes de défaillance et réponses proposés, sauvegarde, réconciliation des retraits, SLI/RTO/RPO définis ; aucun seuil, mesure ou SLA. Coûts: Postes, formules et scénarios de sensibilité ; aucune estimation de prix ni devis faute de données. Exercices: 12 DPT10 prévus, tous NON EXÉCUTÉS ; aucun test de restauration ou panne. Décision: DEC-14 RECOMMANDÉ ; D0/D1 scénarios de travail, D2/D3/D4 alternatives conditionnelles, sans approbation d'hébergement.

### [Bilan P11 — Stack et coûts](../../EM-AUTH/00-GOVERNANCE/P11_PHASE_REPORT.md)

Comparaison: Socle existant, ensemble dédié, SaaS et hybride ; interface, backend, stockage, secrets et CI comparés. Aucun fournisseur sélectionné. Décision: DEC-15 RECOMMANDÉ : baseline puis ensemble modulaire, React/TypeScript, Node LTS, PostgreSQL et Keycloak comme candidats conditionnels si besoin ; autres options maintenues. Pas de choix validé. Coûts: Canevas C01–C17, formules et sensibilité ; prix publics limités avec dates/conditions, exemple fictif contrôlable. TCO réel et budget INCONNUS. Maintenance: Versions et politiques officielles consultées ; aucune version installée/inventoriée ni vérification exhaustive de CVE d'une solution réelle. Tests: 12 STE11 proposés, **tous NON EXÉCUTÉS**. Aucun PoC, achat ou infrastructure. Acceptation: Choix candidat et alternatives, TCO paramétré et limites datées documentés ; validation budgétaire, renouvellement des prix et CVE et conformité/licences restent à faire.

### [Bilan P12 — Produit et MVP](../../EM-AUTH/00-GOVERNANCE/P12_PHASE_REPORT.md)

Valeur et scénarios: Service B2B pour une organisation et une application interne intégrable, hypothèse non observée ; alternatives existant, passerelle, multi-clients et statu quo. Priorités: M01–M13 MUST, S01–S06 SHOULD conditionnels, COULD et LATER ; sécurité, reprise et retrait restent obligatoires, même si manuels contrôlés. Conditions d'invalidation: Propriétaire/autorité, compatibilité et fermeture des accès directs, MFA/reprise, retrait et disponibilité, droits sur données, ressources et coût ; aucune option présumée sûre. Mesures et acceptation: H12-01–08 et MET12-01–08 proposés ; aucune base ou cible chiffrée, aucun entretien ; 8 PRO12 NON EXÉCUTÉS. Décision: DEC-16 RECOMMANDÉ, non approuvé ; révision globale par le directeur en fin de programme. Suivi: P13–P18 peuvent avancer sous hypothèses ; autorisations, accord client et preuves restent nécessaires avant données réelles ou pilote.

### [Bilan P13 — Exigences et cahier des charges](../../EM-AUTH/00-GOVERNANCE/P13_PHASE_REPORT.md)

Cahier, PRD et FRD: Créés séparément ; scénarios, frontières, options, rôles, parcours et erreurs proposés. Exigences critiques: 36 REQ-13 MUST candidats, chacun associé à une origine M01–M13, comportement négatif et essai T13. Traçabilité: Chaque exigence est reliée à un risque, acteur/composant et critère ; données et seuils réels inconnus. Essais: 36 T13 proposés ; **tous NON EXÉCUTÉS**, aucun système ou contrat évalué. Validation: DEC-17 RECOMMANDÉ ; cahier et périmètre non approuvés ; revue globale du directeur puis sécurité avant mise en œuvre/pilote.

### [Bilan P14 — UX et accessibilité](../../EM-AUTH/00-GOVERNANCE/P14_PHASE_REPORT.md)

Parcours: Connexion, enrôlement, récupération, approbation, retrait, poste partagé, expiration et réseau spécifiés. Écrans et messages: 13 maquettes textuelles E01–E13 avec états, erreurs, confirmations et limites ; aucune interface réelle. Accessibilité: Référence candidate WCAG 2.2 AA et contrôles ciblés, y compris étapes tierces ; aucune conformité établie. Essais: 18 UXT14 proposés, tous NON EXÉCUTÉS ; aucun utilisateur, navigateur ou appareil réel évalué. Décision: DEC-18 RECOMMANDÉ ; facteurs, appareils, support et capacité de configuration tiers non validés.

### [Bilan P15 — Architecture, données et API](../../EM-AUTH/00-GOVERNANCE/P15_PHASE_REPORT.md)

Résultat documentaire: Limite Architecture logique, frontières, 5 flux, alternatives et responsabilités candidates.: Aucun client, intégration, protocole, infrastructure ou opérateur validé. Dictionnaire, états, permissions par opération, erreurs et panne réseau.: Ni schéma physique, code, endpoint réel ni durée de conservation fixés. 8 ADR ; DEC-19 recommandé, pas décision approuvée.: Baseline existante à qualifier ; BFF/OIDC conditionnels. 20 essais AT15 liés aux exigences et risques.: Tous NON EXÉCUTÉS ; aucun PoC, interop ou revue de sécurité réelle. OpenAPI différé et justifié, contrats sémantiques rédigés.: À produire et valider après sélection des interfaces ; ne décrit pas une API en service.

### [Bilan P16 — Ingénierie et validation](../../EM-AUTH/00-GOVERNANCE/P16_PHASE_REPORT.md)

Élément: Résultat documentaire et limite Tests et preuves: 36 REQ-13 ont chacune un T13, risque, critère et preuve attendue ; tous NON EXÉCUTÉS. Ingénierie / CI: Principes, séparation du code non fiable, dépendances, provenance et alternatives ; aucun fournisseur, dépôt, outil ni pipeline créé. Validation: Six portes G16 proposées, revue sécurité et interop réelles nécessaires ; aucun audit ou pilote exécuté. Décision: DEC-20 RECOMMANDÉ ; la stack, équipe, budget et contraintes de test sont inconnus.

### [Bilan P17 — Opérations, incidents et économie](../../EM-AUTH/00-GOVERNANCE/P17_PHASE_REPORT.md)

Élément: Résultat documentaire / limite Responsabilités et dépendances: RACI candidat, titulaire/suppléant, support, DNS, IAM, données, sauvegarde, sécurité et juridiction à qualifier. Procédures: Incident, privilèges, clés, réseau, reprise avec réconciliation et support définis sans infrastructure ou contacts fictifs. Service et coûts: SLI, RTO/RPO, support et TCO paramétrés ; aucun seuil, engagement, budget ou mesure inventé. Exercices: 16 OP17 proposés, tous NON EXÉCUTÉS ; aucune restauration ou simulation réalisée. Décision: DEC-21 RECOMMANDÉ ; existant et dédié comparés aux alternatives, aucune offre ou infrastructure choisie.

### [Bilan P18 — Cohérence et préparation finale](../../EM-AUTH/00-GOVERNANCE/P18_PHASE_REPORT.md)

Audit: Liens/ancres et 36 exigences/tests comptés ; incohérences d’association de risques identifiées et corrigées dans les matrices ciblées. Vérification sémantique non exhaustive. Décision: **BLOCKED** pour construction du MVP cible et pilote réel, non pour recherche ou PoC isolée autorisée ; DEC-22 recommandé, directeur non présumé d’accord. Paquet de décision: Alternatives, valeur et exclusions, coûts, responsabilités, arbitrages et chemins proposés pour revue globale. Backlog: Séquence B00–B16, dépendances, responsabilités candidates et critères, sans durée ni devis. Validation: Aucun test, PoC, entretien, avis juridique, revue de sécurité ou restauration exécuté ; les fichiers ne franchissent aucune porte.

## Sous-sprints : objectifs, entrées, sorties et contrôle

**Attention : les extraits qui suivent reproduisent les fiches historiques** et peuvent encore dire que le cahier est non approuvé ou demander une nouvelle version. Pour l’action, utiliser le PDF V3 approuvé et les prompts révisés ; ces formulations obsolètes ne sont pas des instructions valides.


Statut commun : **fiche de plan disponible ; exécution et acceptation non attestées**. Aucun saut de sprint autorisé. Les liens conduisent aux activités, critères, risques et charges intégraux.

### Sprint-01

**[Sous-sprint 01.1 — État initial et décisions](../Sprints/Sprint-01/SS-01-1-ETAT-ET-DECISIONS.md)**
- Problème / objectif : Établir un état de référence compréhensible et daté : ce qui a été validé, ce qui a été livré, ce qui reste une proposition et ce qui bloque une étape particulière. Éviter qu'un ancien registre contredise silencieusement une décision ultérieure.
- Entrées / dépendances : - Roadmap, gouvernance, rapport P18. - Cahier DOCX adapté au modèle, PDF et modèle utilisateur `/home/user/uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY (1).md` en lecture seule. Le modèle est extérieur au futur dossier Git : conserver sa référence/provenance, ne pas le copier sans besoin. - Décision utilisateur : roadmap validée ; demande actuelle : rédaction du sprint et sous-sprints. **Ne pas en inférer** l'approbation du cahier ni l'au…
- Livrables : - Tableau d'état et chronologie datés ; décisions / réserves / sources ; questions transmises à 01.2. - Bilan décrivant constats, contrôles réellement effectués et éléments inconnus. Aucun registre de décision rempli à l'avance par supposition.
- Acceptation : Avant toute révision : repérer les décisions dont la preuve manque et les qualifier « à confirmer ». Après revue, le même registre ne contient aucune approbation sans source identifiable et chaque blocage indique l'étape qu'il bloque. Vérifier que l'état « BLOCKED » P18 n'est pas supprimé historiquement et que la validation de la roadmap n'est pas ignorée.
- Risques : Risque : attribution d'une décision à M. EDOH sans preuve. Réponse : indiquer l'origine réelle de l'accord utilisateur et réserver l'approbation du cahier à la décision documentée de la personne habilitée. Transmettre les sources et écarts à 01.2.

**[Sous-sprint 01.2 — Cahier et cohérence](../Sprints/Sprint-01/SS-01-2-CAHIER-ET-COHERENCE.md)**
- Problème / objectif : Vérifier le cahier déjà rédigé par rapport aux sources EM AUTH et au modèle éditorial fourni, puis préparer une version cohérente à soumettre, sans présumer qu'elle a été validée. Ne pas reprendre depuis zéro si la version existante suffit.
- Entrées / dépendances : Sorties de 01.1 ; cahier 2.0 DOCX et PDF ; modèle MLOps fourni ; blueprint EM AUTH ; périmètre P12, exigences P13, roadmap.
- Livrables : Fiche de revue (version, critères, écarts, preuves, réserves) ; éventuel cahier révisé versionné et PDF seulement si nécessaires ; questions de validation. Transmettre la version exacte et les points ouverts à 01.3.
- Acceptation : - Avant correction : liste d'écarts reproductible, sans transformer les limites en défauts non prouvés. - Après correction : même liste recontrôlée, couverture des sections et 36 identifiants confirmée ; aucune exigence candidate ni résultat simulé présenté comme validé. - Contrôle documentaire : DOCX ouvrable, tableaux lisibles, sommaire cohérent, accents, pagination et PDF correspondant à la version éditable ; préciser ce qui a réelle…
- Risques : Une vérification éditoriale ne prouve ni fonctionnement, ni conformité, ni approbation de direction. Si le document ne peut pas être contrôlé visuellement ou exporté, le mentionner et ne pas annoncer un résultat inexistant.

**[Sous-sprint 01.3 — Exigences et stratégie de validation](../Sprints/Sprint-01/SS-01-3-EXIGENCES-ET-VALIDATION.md)**
- Problème / objectif : Établir que chaque exigence candidate du cahier a un critère vérifiable, un scénario de test et un état de preuve clairement séparé de la décision d'approbation. Préparer la validation future ; ne pas exécuter de tests produit dans ce sous-sprint documentaire.
- Entrées / dépendances : Version du cahier transmise par 01.2 ; REQ-13-01 à 36 ; T13-01 à 36 ; stratégie de tests ; audit sémantique P18.
- Livrables : Matrice de traçabilité datée, registre des critères/seuils ouverts, scénarios prioritaires et rapport de contrôle ; transmettre les points d'arbitrage à 01.4. Les matrices de ce plan sont des livrables attendus **si le sous-sprint est exécuté**, pas des fichiers déjà créés.
- Acceptation : Avant correction : liste des correspondances et écarts. Après correction : **36 identifiants uniques, 36 scénarios correspondants**, sans disparition d'assertion ni substitution d'un test simulé à une preuve réelle. Toute inapplicabilité est motivée. Les critères critiques sans seuil ou responsable restent explicitement ouverts.
- Risques : Confondre test décrit et test réussi ; sélectionner un seuil sans contexte ; attribuer incorrectement un risque malgré un identifiant valide ; accepter un échec d'infrastructure comme échec fonctionnel prévu. Toute situation est consignée et empêche une conclusion positive non justifiée.

**[Sous-sprint 01.4 — Arbitrage et transition vers S02](../Sprints/Sprint-01/SS-01-4-ARBITRAGE-ET-TRANSITION.md)**
- Problème / objectif : Rassembler les résultats de 01.1 à 01.3 en un paquet de revue et préparer la suite sans décider au nom de la direction. Consigner toute décision réelle et transmettre les questions à S02.
- Entrées / dépendances : État des décisions de 01.1, cahier et rapport de 01.2, matrice et seuils de 01.3, roadmap et registre de gouvernance.
- Livrables : Note d'arbitrage, registre des réponses attestées ou en attente, bilan S01 et fiche de transmission à S02. Les intitulés ci-dessus définissent des livrables futurs ; ils ne prétendent pas qu'une décision a été obtenue.
- Acceptation : - Tous les résultats et réserves sont liés à une version et aux contrôles réellement réalisés ; aucune approbation fictive. - Chaque décision est qualifiée par portée et conséquence ; passage de S01 à S02 documentaire possible avec réserves explicites, mais aucune porte technique ou pilote n'est levée automatiquement. - Bilan et relais S02 contiennent liste de travaux restants, sources, questions, dépendances, risques, effort et coûts à…
- Risques : Voir fiche : non isolé automatiquement.

### Sprint-02

**[Sous-sprint 02.1 — Contraintes et ressources réelles](../Sprints/Sprint-02/SS-02-1-CONTRAINTES-RESSOURCES.md)**
- Problème / objectif : Construire un inventaire vérifiable des moyens, du temps, des responsabilités et des dépendances, sans confondre environnement de l'agent et poste utilisateur. Qualifier les manques sans les remplir par défaut.
- Entrées / dépendances : Roadmap S02, faisabilité et TCO, gouvernance, Sprint 01 et tout bilan S01 effectivement disponible. Le dossier S01 est un plan, pas une preuve d'exécution. Toute collecte auprès d'un tiers ou inspection de machine exige l'accord du propriétaire.
- Livrables : Voir fiche : non isolé automatiquement.
- Acceptation : Avant revue : fixer champs, sources et règles d'état. Après revue : aucune valeur sans origine ni statut ; l'observation de sandbox, si mentionnée, reste clairement distincte du poste réel. Livrables futurs : inventaire daté, questionnaire et bilan des inconnues ; transmettre les contraintes utiles à 02.2.
- Risques : Donnée personnelle ou accès machine collecté sans mandat ; capacité, budget ou opérateur imaginés ; calendrier présenté comme engagement. Arrêter toute collecte non autorisée et laisser INCONNU.

**[Sous-sprint 02.2 — Données, flux et frontières de responsabilité](../Sprints/Sprint-02/SS-02-2-DONNEES-FRONTIERES.md)**
- Problème / objectif : Représenter les données et les échanges envisagés pour le scénario à une organisation et une application, en séparant les responsabilités d'EM AUTH, de l'application, du client et des prestataires. La représentation reste logique et conditionnelle tant qu'aucun cas réel n'est qualifié.
- Entrées / dépendances : Contraintes de 02.1 si disponibles ; architecture recommandée ; modèle de données P15 ; registre de traitements P03 ; analyse juridique exploratoire ; cahier proposé.
- Livrables : Livrables futurs : cartographie logique, inventaire des données, matrice des responsabilités et registre de questions juridiques. Transmettre les frontières et inconnues à 02.3.
- Acceptation : Avant analyse : définir liste de flux et champs obligatoires. Après analyse : chaque flux possède source, destination, catégorie, finalité, frontière, responsable pressenti et état de connaissance, ou marque explicitement l'inconnue. Aucun transfert réel ou conformité n'est déclaré sans décision et preuve. Préserver les sources.
- Risques : Données excessives dans les journaux, attribution prématurée des rôles juridiques ou hypothèse de résidence d'un hébergeur. Mesure : minimisation, validation juridique locale et refus de traiter les données réelles avant qualification et autorisation.

**[Sous-sprint 02.3 — Risques, exigences et preuves](../Sprints/Sprint-02/SS-02-3-RISQUES-PREUVES.md)**
- Problème / objectif : Relier les menaces aux frontières de confiance, exigences candidates, scénarios négatifs et preuves nécessaires. Préparer des critères de décision sans déclarer les tests exécutés ni attribuer des scores arbitraires.
- Entrées / dépendances : Sorties réelles de 02.1 et 02.2, si elles existent ; modèle de menaces P04, récupération P06, sessions P07, exigences P13, traçabilité P13, audit de cohérence P18. En l'absence de résultats antérieurs, travailler sur hypothèses et signaler les éléments manquants.
- Livrables : Livrables futurs : registre de risques daté avec sens et sources, tableau exigences–scénarios–preuves, paramètres ouverts et priorités conditionnelles ; transmettre à 02.4.
- Acceptation : Avant correction : relever les écarts entre risques, exigences et scénarios. Après correction : chaque relation comporte justification et référence ; les situations sans preuve restent NON EXÉCUTÉES ou INCONNUES selon le cas. Aucun niveau de conformité, résistance, délai ou disponibilité n'est affirmé sans essai et décision appropriés.
- Risques : Fausse assurance par tests purement nominaux, double utilisé comme preuve d'intégration, confusion d'identifiants de risques, acceptation implicite d'une vulnérabilité. Toute lacune critique est explicite et rattachée à la porte concernée.

**[Sous-sprint 02.4 — Arbitrage des contraintes et transition vers S03](../Sprints/Sprint-02/SS-02-4-ARBITRAGE-TRANSITION.md)**
- Problème / objectif : Rassembler les contraintes, frontières, risques et preuves en un paquet d'arbitrage permettant de préparer G1 et G2. Transmettre les travaux documentaires à S03 sans lancer automatiquement son banc synthétique.
- Entrées / dépendances : Résultats effectivement produits de 02.1, 02.2 et 02.3 ; roadmap ; décisions et portes. Si une étape n'a pas été exécutée, la signaler et transmettre uniquement des faits vérifiés.
- Livrables : Note d'arbitrage, tableau de décisions attestées ou en attente, bilan S02 et fiche de transmission S03. Les documents de cette liste sont attendus **si le sous-sprint est exécuté** ; leur mention n'atteste ni leur existence ni une décision.
- Acceptation : - Les faits et inconnues sont liés à une source et à un responsable pressenti ; les conséquences sont liées à la bonne porte. - Un éventuel accord documenté indique auteur, date, version, portée, réserves et preuve ; sinon **EN ATTENTE**. L'agent ne signe pas à la place de la direction. - Le bilan S02 distingue revue documentaire, tests décrits, tests exécutés et autorisations ; les résultats non réalisés ne sont pas représentés comme a…
- Risques : Prendre la remise du plan pour la levée de G1 ou G2. Réponse : états distincts, preuves datées et autorisation limitée à l'action effectivement décidée.

### Sprint-03

**[Sous-sprint 03.1 — Mandat et faisabilité du banc](../Sprints/Sprint-03/SS-03-1-MANDAT-FAISABILITE.md)**
- Problème / objectif : Établir les limites d'un laboratoire synthétique et vérifier ce qui est connu des autorisations, de la machine, du temps et des risques avant toute action technique. Une préparation documentaire peut avancer sans permission d'exécuter le banc.
- Entrées / dépendances : Roadmap S03, contraintes et ressources S02, arbitrage S02, faisabilité, portes. Les fiches S02 sont des plans ; un éventuel résultat doit être identifié séparément et ne peut être inventé.
- Livrables : Fiche de mandat et de ressources, tableau des inconnues, procédure d'arrêt et décision de faisabilité **documentaire**. Transmettre à 03.2, sans lancer le banc.
- Acceptation : Avant action : critères et champ du mandat ; après revue : chaque permission est rattachée à une preuve ou marquée INCONNUE/EN ATTENTE. Les chiffres de la sandbox sont attribués à la sandbox seulement. Aucun environnement ne démarre si son accès, son périmètre ou son opérateur n'est pas autorisé.
- Risques : Diagnostic sur machine non autorisée, hypothèse de budget nul, confusion entre PoC et produit cible, suppression de volumes hors mandat. Chaque risque bloque l'action concernée jusqu'à clarification.

**[Sous-sprint 03.2 — Versions, dépendances et chaîne logicielle](../Sprints/Sprint-03/SS-03-2-VERSIONS-DEPENDANCES.md)**
- Problème / objectif : Préparer une sélection reproductible et réversible des composants du banc fictif, vérifier leur compatibilité et leurs avis de sécurité, puis consigner les références exactes avant utilisation. Aucune installation n'est effectuée pendant la rédaction du présent plan.
- Entrées / dépendances : Mandat et ressources réellement établis en 03.1 ; stack recommandée ; sources et limites ; stratégie CI sécurisée.
- Livrables : Matrice de versions et licences, inventaire des composants/empreintes, registre des avis et points bloquants, recommandation de versions pour décision. Transmettre à 03.3.
- Acceptation : Avant sélection : exigences de compatibilité et champs requis définis. Après revue : références exactes et sources vérifiables pour les composants prévus ; avis et limites datés ; absence de version ou digest inventés. Si vérification externe impossible, classer INCONNU et ne pas prétendre avoir vérifié.
- Risques : Documentation « latest » changeante, digest non vérifié, dépendance transitive affectée, licence ignorée. La reproductibilité n'est pas une certification de sécurité.

**[Sous-sprint 03.3 — Tests d'abord et vérification continue](../Sprints/Sprint-03/SS-03-3-TEST-FIRST-CI.md)**
- Problème / objectif : Après autorisation, définir et écrire les premiers tests exécutables avant les configurations ou fonctions du banc qu'ils vérifient, et choisir une chaîne de vérification réellement disponible. Établir des preuves distinctes pour préconditions, échecs attendus et succès observés.
- Entrées / dépendances : Mandat et limites de 03.1 ; références exactes de 03.2 ; stratégie de tests, CI sécurisée et exigences P13.
- Livrables : Catalogue et tests autorisés, journal de résultats rouge/vert, inventaire du dépôt/CI ou rapport de repli, réserves et dépendances. Transmettre les tests et préconditions à 03.4.
- Acceptation : Traçabilité entre scénario, test, commande, préconditions, échec attendu, changement, résultat et preuve expurgée. Tests avec doubles identifiés ; les essais de composants réels sont documentés après disponibilité. CI et protections ont chacune un état propre, sans PASS en l'absence de preuve.
- Risques : Tests créés après comportement, échec d'installation confondu avec test rouge, suppression d'assertions, exposition de secrets, protection GitHub supposée. Chacun invalide la conclusion correspondante jusqu'à correction et retest.

**[Sous-sprint 03.4 — Mise en place encadrée du banc synthétique](../Sprints/Sprint-03/SS-03-4-BANC-SYNTHETIQUE.md)**
- Problème / objectif : Après autorisation explicite, créer et contrôler un environnement local de test fictif intégrant de vrais composants Keycloak et PostgreSQL, limité au démarrage et à la vérification du banc. Aucun tel environnement n'est créé par ce document.
- Entrées / dépendances : - G2 et actions précises autorisées : machine, opérateur, téléchargements, commandes, données, réseau, stockage, consommation, conservation et arrêt. - Disponibilité/capacité du poste vérifiées avec l'accord du propriétaire ; pas d'utilisation automatique de la sandbox ou d'un serveur tiers. - Références, compatibilité et avis examinés en 03.2 ; tests et préconditions établis en 03.3. - Données et identifiants **fictifs**, exclusivement…
- Livrables : Configuration et tests autorisés versionnés selon le mandat ; preuves de versions, préconditions, résultats et arrêt ; inventaire des ressources conservées ; écarts et limites. Transmettre à 03.5. Ne pas publier d'identifiant ni de secret.
- Acceptation : Composants réels et versions identifiés, données fictives, périmètre réseau constaté, tests correspondants et journaux expurgés. Absence d'observation d'un contrôle = INCONNU ou NON EXÉCUTÉ, non PASS. Un problème critique ou une exposition non autorisée entraîne arrêt et escalade.
- Risques : Panne de mémoire, configuration mal isolée, fuite de credentials de test, installation ou accès non autorisé, confusion entre mode de développement et sécurité de production, suppression d'un volume hors périmètre. Suspendre l'action et enregistrer l'écart.

**[Sous-sprint 03.5 — Bilan, décision et relais vers S04](../Sprints/Sprint-03/SS-03-5-BILAN-TRANSITION.md)**
- Problème / objectif : Rassembler les preuves réellement obtenues, les limites du laboratoire et les décisions nécessaires avant l'intégration OIDC de S04. Ne pas transformer un banc fonctionnel en autorisation de construction cible ou de pilote.
- Entrées / dépendances : Mandats et faisabilité de 03.1, versions de 03.2, tests/CI de 03.3, résultats de 03.4, s'ils existent ; roadmap.
- Livrables : Rapport de tests et de limites, inventaire de versions, état des ressources et des décisions, bilan S03 et fiche de transmission S04. Leur énumération ne prouve pas leur existence ou leur validation.
- Acceptation : - Bilan daté et reproductible ; aucune preuve sans scénario, version et environnement. - CI locale ou distante et protections ont des états distincts. Un repli local seul ne démontre pas la fermeture d'une branche privée. - Si un contrôle manque : statut NON EXÉCUTÉ, INCONNU ou BLOCKED selon le cas ; pas de clôture technique complète non justifiée. - Si mandat, tests, composants et contrôles requis sont effectivement obtenus et revus, p…
- Risques : Confondre laboratoire synthétique et preuve d'intégration, de conformité ou d'aptitude à la production. Un essai prouve seulement son scénario et son environnement ; toute extension exige une nouvelle qualification.

### Sprint-04

**[Sous-sprint 04.1 — Mandat et prérequis de l'intégration](../Sprints/Sprint-04/SS-04-1-MANDAT-PREREQUIS.md)**
- Problème / objectif : Vérifier l'autorisation de S04 et l'existence des preuves nécessaires du banc synthétique, sans supposer que S03 a été exécuté ni que G1/G2 sont franchies.
- Entrées / dépendances : Roadmap ; plan S03 ; bilan S03 attendu ; portes. La fiche de bilan S03 est un plan, non un bilan réellement produit.
- Livrables : Fiche de mandat et de préconditions, état du banc et inconnues ; relais vers 04.2. Ces livrables sont futurs, pas déjà produits.
- Acceptation : Avant action technique : mandat, portée et préconditions vérifiables. Après revue : chaque condition est justifiée ou marquée INCONNUE/BLOCKED ; aucune preuve ni autorisation inventée. Un banc manquant ou inapte est préparé uniquement sous mandat approprié.
- Risques : Assimiler la validation de roadmap à l'autorisation de programmer ou utiliser des données client. En l'absence de portée démontrée, s'arrêter à la préparation documentaire.

**[Sous-sprint 04.2 — Contrat OIDC et frontières de confiance](../Sprints/Sprint-04/SS-04-2-CONTRAT-OIDC.md)**
- Problème / objectif : Spécifier le flux de laboratoire, ses paramètres et limites de confiance, et préparer les critères de refus avant tout code autorisé. Une étude documentaire ne constitue pas une intégration fonctionnelle.
- Entrées / dépendances : 04.1, protocoles P09, tests d'interopérabilité P09, architecture recommandée, sessions P07.
- Livrables : Contrat logique OIDC, schéma textuel du flux, frontières, règles de session et table menaces/scénarios ; transmission à 04.3. Aucun protocole n'est implémenté par cette fiche.
- Acceptation : Avant revue : critères de complétude du flux, contrôles et refus. Après revue : pour chaque étape, acteur, donnée, validation, conservation et preuve sont définis ou marqués à confirmer ; aucun secret ni nom de domaine réel supposé. Contrôler le contrat avec les sources et la personne technique habilitée.
- Risques : Déléguer les droits métier à la seule authentification ; oublier le nonce ou réutiliser une transaction ; traiter l'ID token comme un access token ; laisser une exception TLS de test devenir une configuration de production.

**[Sous-sprint 04.3 — Tests d'abord et scénarios négatifs](../Sprints/Sprint-04/SS-04-3-TEST-FIRST.md)**
- Problème / objectif : Après mandat, écrire les tests OIDC, de session et d'autorisation **avant le comportement à construire**, distinguer préconditions et preuve fonctionnelle, et préparer les essais sur composants réels et doubles contrôlés.
- Entrées / dépendances : 04.1, 04.2, stratégie de tests, intégration P09, traçabilité P13. Vérifier le mandat d'écriture et d'exécution, l'existence du banc et des composants autorisés avant toute action technique.
- Livrables : Une suite réellement exécutable avec traçabilité scénario/test/précondition/assertion et première observation est requise avant 04.4. Toutes les catégories d'essais sont identifiées ; un double ne tient pas lieu d'intégration réelle. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à 04.4.
- Acceptation : Une suite réellement exécutable avec traçabilité scénario/test/précondition/assertion et première observation est requise avant 04.4. Toutes les catégories d'essais sont identifiées ; un double ne tient pas lieu d'intégration réelle. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à 04.4.
- Risques : Test écrit après fonctionnalité, panne d'IdP assimilée à un rouge, preuve négative par mock présentée comme résultat de Keycloak, test négatif affaibli, secret dans un rapport. Tout écart exige correction et nouvelle preuve.

**[Sous-sprint 04.4 — Intégration synthétique du BFF et des sessions](../Sprints/Sprint-04/SS-04-4-INTEGRATION-BFF.md)**
- Problème / objectif : Après mandat et tests préalables, réaliser le minimum nécessaire à une démonstration fictive de connexion OIDC, session serveur et autorisation d'une ressource de test. Ce document ne constitue pas l'implémentation.
- Entrées / dépendances : - G2 et portée S04 attestées ; droits d'écriture, de configuration, d'exécution et de réseau, machine et opérateur couverts ; données et identité fictives. - Banc réel Keycloak/PostgreSQL documenté, avec contexte navigateur et communications sécurisés pour le profil de laboratoire ; versions et avis revérifiés. - Contrat 04.2 et tests 04.3 disponibles ; au moins le test nominal du comportement absent exécuté et son échec attendu expliqu…
- Livrables : Code et configuration de laboratoire uniquement dans l'emplacement autorisé ; tests et preuves expurgées ; inventaire de versions, ressources et secrets fictifs gérés ; écarts et état d'arrêt. Transmettre à 04.5. Aucune écriture de code ni lancement n'est effectué par la rédaction actuelle.
- Acceptation : Connexion nominale et refus des cas négatifs effectivement démontrés pour les scénarios visés, avec résultats et limites explicites ; contrôle d'accès côté ressource et sécurité de session vérifiés. Une preuve par double reste qualifiée comme telle. Toute panne de précondition ou scénario manquant reste BLOCKED/INCONNU/NON EXÉCUTÉ ; aucun PASS par défaut.
- Risques : Exposition publique d'un IdP de test, jeton dans le navigateur ou les logs, validation insuffisante, cookies mal configurés, test mocké présenté comme réel. Suspendre et corriger sous mandat ; ne pas promouvoir l'environnement comme production.

**[Sous-sprint 04.5 — Bilan et relais vers S05](../Sprints/Sprint-04/SS-04-5-BILAN-TRANSITION.md)**
- Problème / objectif : Rassembler les preuves et réserves de l'intégration synthétique et préparer la suite sur la MFA et la récupération sans lancer automatiquement S05.
- Entrées / dépendances : Résultats effectivement disponibles de 04.1, 04.2, 04.3 et 04.4 ; roadmap. Si une étape n'a pas été exécutée, le préciser et ne rien supposer.
- Livrables : Rapport de scénarios, tableau d'écarts, état des ressources et autorisations, bilan S04 et fiche de transmission S05. Ces livrables sont attendus lors de l'exécution, non créés par ce plan.
- Acceptation : Bilan reproductible, sans secrets ; états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur les preuves ; CI et doubles identifiés le cas échéant ; clôture technique non déclarée si un scénario critique manque. Accord sur la suite seulement si preuve explicite ; sinon EN ATTENTE.
- Risques : Voir fiche : non isolé automatiquement.

### Sprint-05

**[Sous-sprint 05.1 — Mandat et prérequis MFA](../Sprints/Sprint-05/SS-05-1-MANDAT-PREREQUIS.md)**
- Problème / objectif : Qualifier l'autorisation de S05, les preuves disponibles de S04 et les moyens de test, sans supposer qu'un produit, un IdP ou des authentificateurs existent.
- Entrées / dépendances : Roadmap ; plan S04 ; bilan S04 attendu ; portes. Une fiche de bilan attendue n'est pas une preuve d'exécution.
- Livrables : Chaque précondition est justifiée ou marquée INCONNUE/BLOCKED ; absence de preuve physique ou humaine classée séparément. Livrables futurs : fiche de mandat, inventaire autorisé, limitations et questions ; transmettre à 05.2.
- Acceptation : Chaque précondition est justifiée ou marquée INCONNUE/BLOCKED ; absence de preuve physique ou humaine classée séparément. Livrables futurs : fiche de mandat, inventaire autorisé, limitations et questions ; transmettre à 05.2.
- Risques : Confondre rôles simulés et opérateurs indépendants, ou faire porter un essai à un appareil non autorisé. Sans preuve des droits, limiter le travail à la documentation.

**[Sous-sprint 05.2 — Politique MFA et parcours de récupération](../Sprints/Sprint-05/SS-05-2-POLITIQUE-PARCOURS.md)**
- Problème / objectif : Définir une politique candidate et des parcours synthétiques d'enrôlement, d'authentification forte, de perte et de reprise, en préservant les responsabilités et le niveau de sécurité des actions sensibles.
- Entrées / dépendances : 05.1, méthodes P05, cycle de vie P06, exercices de récupération, exigences P13, parcours UX.
- Livrables : Avant revue : définir critères de cohérence avec le blueprint, REQ-13-04/05/08/09/10/20/30/31 et la sécurité utilisable. Après revue : chaque parcours comporte préconditions, acteurs, décision, échec et trace minimale, ou reste à confirmer. Livrables futurs : politique candidate, parcours et matrice d'exceptions ; transmettre à 05.3.
- Acceptation : Avant revue : définir critères de cohérence avec le blueprint, REQ-13-04/05/08/09/10/20/30/31 et la sécurité utilisable. Après revue : chaque parcours comporte préconditions, acteurs, décision, échec et trace minimale, ou reste à confirmer. Livrables futurs : politique candidate, parcours et matrice d'exceptions ; transmettre à 05.3.
- Risques : Attribuer un AAL non démontré, considérer un canal compromis comme preuve, permettre à un même opérateur d'approuver sa propre demande ou dégrader silencieusement le facteur. Maintenir ces situations en refus/attente et tracer la décision manquante.

**[Sous-sprint 05.3 — Tests d'abord et couverture des facteurs](../Sprints/Sprint-05/SS-05-3-TEST-FIRST.md)**
- Problème / objectif : Après mandat, écrire avant le comportement ou la configuration les tests d'enrôlement, WebAuthn, fraude à la récupération et assistance ; distinguer les preuves techniques, physiques et humaines.
- Entrées / dépendances : 05.1, 05.2, évaluation P05, exercices P06, stratégie de tests. Mandat couvrant écriture et exécution, banc et composants réellement disponibles, données et rôles fictifs.
- Livrables : Suite de tests réellement exécutables et premier résultat nominal attendu avant 05.4 ; modes de preuve et cas déjà passants clairement identifiés. Livrables futurs : catalogue, tests autorisés, rapport initial et écarts ; transmettre à 05.4.
- Acceptation : Suite de tests réellement exécutables et premier résultat nominal attendu avant 05.4 ; modes de preuve et cas déjà passants clairement identifiés. Livrables futurs : catalogue, tests autorisés, rapport initial et écarts ; transmettre à 05.4.
- Risques : Confondre périphérique virtuel et physique, simulation et double contrôle humain, panne et rouge, test décrit et test exécuté. Toute confusion invalide la conclusion correspondante.

**[Sous-sprint 05.4 — Essais synthétiques d'enrôlement, MFA et reprise](../Sprints/Sprint-05/SS-05-4-ESSAIS-SYNTHETIQUES.md)**
- Problème / objectif : Sous mandat, réaliser le minimum de configuration ou de comportement nécessaire pour éprouver les parcours WebAuthn et de récupération fictifs, puis rejouer les tests préparés. Ce document n'exécute aucun essai.
- Entrées / dépendances : - G2 couvre explicitement S05, l'écriture/exécution, la configuration des facteurs, appareils, opérateurs, données fictives, réseau, stockage et arrêt ; aucun achat ni accès client implicite. - Les prérequis S04 sont prouvés pour l'environnement utilisé ; compte et application de test fictifs, navigateur et IdP disponibles et autorisés. - Politique candidate et tests 05.3 établis ; premier échec attendu du comportement nominal manquant …
- Livrables : Configurations et tests synthétiques dans l'emplacement autorisé, rapport de scénarios et appareils/opérateurs, écarts, preuves expurgées et inventaire de ressources/arrêt ; transmettre à 05.5.
- Acceptation : Chaque scénario visé dispose d'une preuve datée, de la catégorie de test et de ses limites ; les contrôles ou dispositifs indisponibles sont NON EXÉCUTÉS/BLOCKED/INCONNUS selon les faits. Une preuve virtuelle, une simulation de deux rôles ou le refus d'un credential ne valent pas respectivement compatibilité matérielle générale, séparation humaine réelle ou révocation globale.
- Risques : Récupération moins sûre que l'enrôlement, perte de facteur sans solution de reprise, confusion entre UV et assurance, exposition d'un secret, attestation abusive de conformité. Tout point critique non prouvé bloque la conclusion correspondante.

**[Sous-sprint 05.5 — Bilan et relais vers S06](../Sprints/Sprint-05/SS-05-5-BILAN-TRANSITION.md)**
- Problème / objectif : Présenter les preuves et lacunes d'enrôlement, de MFA, de récupération et d'utilisabilité, puis préparer S06 sans lancer le retrait multi-cibles ou le pilote.
- Entrées / dépendances : Résultats effectivement disponibles de 05.1, 05.2, 05.3 et 05.4 ; roadmap. Une fiche de plan ne prouve pas qu'une étape a été réalisée.
- Livrables : Rapport reproductible, preuves expurgées et résultats qualifiés PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ selon observation. Compatibilité physique ou double contrôle humain indisponibles restent des limites explicites ; résultat critique manquant bloque la conclusion correspondante. Livrables futurs : bilan S05, tableau de tests, risques, ressources conservées et transmission S06.
- Acceptation : Rapport reproductible, preuves expurgées et résultats qualifiés PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ selon observation. Compatibilité physique ou double contrôle humain indisponibles restent des limites explicites ; résultat critique manquant bloque la conclusion correspondante. Livrables futurs : bilan S05, tableau de tests, risques, ressources conservées et transmission S06.
- Risques : Confondre le retrait d'un facteur avec le retrait de toutes les sessions et jetons ; maintenir les deux vérifications distinctes et ne promettre aucun délai non mesuré.

### Sprint-06

**[Sous-sprint 06.1 — Mandat et prérequis de révocation](../Sprints/Sprint-06/SS-06-1-MANDAT-PREREQUIS.md)**
- Problème / objectif : Vérifier la portée des autorisations et la disponibilité des prérequis avant toute création, suspension ou tentative de rejeu en laboratoire. Ne pas supposer que S05 ou les sprints précédents sont exécutés.
- Entrées / dépendances : Roadmap, plan S05, bilan S05 attendu, sessions et jetons P07, portes. Les fiches de bilan prévues ne sont pas des preuves de réalisation.
- Livrables : Avant action : mandat et préconditions vérifiables. Après revue : chaque cible et permission est sourcée ou marquée INCONNUE/BLOCKED ; aucune preuve ni validation inventée. Livrables futurs : fiche de mandat, inventaire de cibles, contraintes et règles d'arrêt ; transmettre à 06.2.
- Acceptation : Avant action : mandat et préconditions vérifiables. Après revue : chaque cible et permission est sourcée ou marquée INCONNUE/BLOCKED ; aucune preuve ni validation inventée. Livrables futurs : fiche de mandat, inventaire de cibles, contraintes et règles d'arrêt ; transmettre à 06.2.
- Risques : Désactiver par erreur un compte réel ou interpréter un plan S05 comme preuve de MFA opérationnelle. Sans mandat et limites explicites, rester en mode documentaire.

**[Sous-sprint 06.2 — Contrat de retrait et protocole de mesure](../Sprints/Sprint-06/SS-06-2-CONTRAT-MESURE.md)**
- Problème / objectif : Définir avant code et essais les transitions fictives, responsabilités, limites des jetons et mesures par cible. Aucun seuil réel n'est imposé ou considéré comme approuvé.
- Entrées / dépendances : 06.1, modèle de sessions P07, tests et mesure P07, cycle P06, architecture, exigences.
- Livrables : Avant revue : grille de complétude pour cibles, transitions, pannes et mesure. Après revue : chaque élément est sourcé ou explicitement inconnu ; aucune promesse de propagation instantanée. Livrables futurs : contrat logique, matrice cibles et protocole de mesure ; transmettre à 06.3.
- Acceptation : Avant revue : grille de complétude pour cibles, transitions, pannes et mesure. Après revue : chaque élément est sourcé ou explicitement inconnu ; aucune promesse de propagation instantanée. Livrables futurs : contrat logique, matrice cibles et protocole de mesure ; transmettre à 06.3.
- Risques : Assimiler une déconnexion IdP ou réponse 200 à la fin d'un jeton autonome sur une API. Vérifier séparément chaque cible et informer si une fenêtre résiduelle subsiste.

**[Sous-sprint 06.3 — Tests d'abord et scénarios de rejeu](../Sprints/Sprint-06/SS-06-3-TEST-FIRST.md)**
- Problème / objectif : Après mandat, écrire des tests exécutables avant les comportements de cycle de vie et de retrait, y compris les cas négatifs et les mesures par cible. Séparer les preuves sur API de test réelle, les doubles et les pannes d'infrastructure.
- Entrées / dépendances : 06.1, 06.2, STT P07, traçabilité P13, stratégie de tests. Écriture et exécution autorisées, comptes fictifs et environnement de laboratoire valides.
- Livrables : Suite exécutable préparée avant le comportement et résultat nominal initial documenté ; tests et préconditions distingués ; catégories réel/double, cadence, seuil et marges précisés ou marqués inconnus. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à 06.4.
- Acceptation : Suite exécutable préparée avant le comportement et résultat nominal initial documenté ; tests et préconditions distingués ; catégories réel/double, cadence, seuil et marges précisés ou marqués inconnus. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à 06.4.
- Risques : Confondre panne avec rouge, test négatif déjà passant avec échec, résultat de mock avec preuve réelle ou absence d'acceptation observée avec révocation instantanée. Chaque confusion interdit la conclusion correspondante.

**[Sous-sprint 06.4 — Essais synthétiques de retrait et révocation](../Sprints/Sprint-06/SS-06-4-ESSAIS-SYNTHETIQUES.md)**
- Problème / objectif : Sous mandat et après tests-first, réaliser le minimum nécessaire pour évaluer la suspension de comptes fictifs, le retrait des droits, les sessions et jetons sur des composants réels de laboratoire. Ce document n'exécute aucune opération.
- Entrées / dépendances : - G2 couvre explicitement S06, écriture/exécution, comptes et rôles fictifs, cibles, API de test, rejeu, panne, réseau, opérateur, limites, conservation et arrêt ; aucun accès client ou achat implicite. - Banc et prérequis des étapes précédentes effectivement documentés, IdP, BFF/application, API de test et base requis disponibles et autorisés ; au moins deux contextes fictifs si testés. - Contrat 06.2, tests 06.3, horloges, cadence, pé…
- Livrables : Configuration et tests autorisés, résultats et chronologie expurgés, mesures par cible, état des ressources et écarts ; transmettre à 06.5. Aucune opération de retrait n'est effectuée par cette rédaction.
- Acceptation : Observations par cible, fenêtre et dispositif effectivement testés ; seuil de laboratoire et statut métier distincts. Pas de PASS global si une cible est inconnue ; un jeton encore accepté est un résultat à mesurer, non à masquer. Le repli à doubles seul ne satisfait pas le test sur API réelle de laboratoire.
- Risques : Jeton autonome encore accepté, état de cache obsolète, horloges divergentes, action en cours, réactivation retardée ou accès réel accidentel. Suspendre l'essai hors mandat et ne pas conclure au-delà de la preuve.

**[Sous-sprint 06.5 — Bilan et relais vers S07](../Sprints/Sprint-06/SS-06-5-BILAN-TRANSITION.md)**
- Problème / objectif : Rassembler les observations de retrait par cible, les incertitudes et les preuves de non-régression, puis préparer le durcissement et la chaîne CI de S07 sans lancer automatiquement ce sprint.
- Entrées / dépendances : Résultats réellement disponibles de 06.1, 06.2, 06.3 et 06.4 ; roadmap. Une fiche de plan ne constitue pas une preuve d'exécution.
- Livrables : Bilan reproductible et expurgé ; statut PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ conforme aux preuves ; distinction laboratoire/métier et réel/double. Cas critique manquant ou cible non observée bloque la conclusion correspondante. Livrables futurs : bilan S06, tableau de mesures, écarts, risques, état des ressources et relais S07.
- Acceptation : Bilan reproductible et expurgé ; statut PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ conforme aux preuves ; distinction laboratoire/métier et réel/double. Cas critique manquant ou cible non observée bloque la conclusion correspondante. Livrables futurs : bilan S06, tableau de mesures, écarts, risques, état des ressources et relais S07.
- Risques : Présenter un refus observé dans une fenêtre limitée comme une garantie de révocation globale et permanente. Limiter explicitement la portée de chaque mesure et soumettre les seuils à validation.

### Sprint-07

**[Sous-sprint 07.1 — Mandat, moyens et état initial](../Sprints/Sprint-07/SS-07-1-MANDAT-ETAT.md)**
- Problème / objectif : Vérifier les autorisations, les résultats réellement disponibles de S06 et les moyens de revue/CI avant tout scan, changement ou utilisation de plateforme.
- Entrées / dépendances : Roadmap, plan S06, bilan S06 attendu, CI sécurisée P16, portes. Une fiche de bilan attendue n'est pas une preuve d'exécution.
- Livrables : Chaque autorisation et ressource a une source ou un statut INCONNU/BLOCKED. Le mode local ne démontre pas une branche protégée ; une personne compétente distincte n'est pas inventée. Livrables futurs : fiche de mandat, inventaire des moyens et réserves ; transmettre à 07.2.
- Acceptation : Chaque autorisation et ressource a une source ou un statut INCONNU/BLOCKED. Le mode local ne démontre pas une branche protégée ; une personne compétente distincte n'est pas inventée. Livrables futurs : fiche de mandat, inventaire des moyens et réserves ; transmettre à 07.2.
- Risques : Scanner ou modifier un dépôt tiers sans droit, ou supposer un plan payant et une revue indépendante. En l'absence de mandat, rester en mode documentaire.

**[Sous-sprint 07.2 — Dépendances, avis et durcissement](../Sprints/Sprint-07/SS-07-2-DEPENDANCES-DURCISSEMENT.md)**
- Problème / objectif : Préparer, puis sous mandat établir, l'inventaire des composants et contrôles de durcissement réellement applicables au laboratoire ; identifier les vulnérabilités connues et leurs décisions de traitement.
- Entrées / dépendances : 07.1, stack recommandée, sources, CI P16, exigences P13.
- Livrables : Avant changement : inventaire et vérifications définis. Après revue : chaque composant a source, version réelle, statut de support et avis vérifiable ou INCONNU ; body-parser est corrigé, bloqué ou N/A justifié selon la situation réelle. Livrables futurs : matrice composants/avis, plan de durcissement, exceptions et preuve de retest ; transmettre à 07.3.
- Acceptation : Avant changement : inventaire et vérifications définis. Après revue : chaque composant a source, version réelle, statut de support et avis vérifiable ou INCONNU ; body-parser est corrigé, bloqué ou N/A justifié selon la situation réelle. Livrables futurs : matrice composants/avis, plan de durcissement, exceptions et preuve de retest ; transmettre à 07.3.
- Risques : Traiter une ancienne page comme tarif ou version actuelle, ignorer une dépendance transitive, interpréter un digest comme assurance ou déclarer un patch appliqué sans composant observé. Conserver l'incertitude et bloquer l'action concernée.

**[Sous-sprint 07.3 — Tests d'abord et conception de CI sûre](../Sprints/Sprint-07/SS-07-3-TEST-FIRST-CI.md)**
- Problème / objectif : Après mandat, écrire avant les contrôles à créer les tests exécutables des politiques de sécurité et concevoir une chaîne de vérification isolée. Distinguer preuves locales, outils, forge et revue humaine.
- Entrées / dépendances : 07.1, 07.2, stratégie de tests, chaîne CI P16, portes de preuves.
- Livrables : Tests exécutables et résultat initial pertinent établis avant 07.4 ; préconditions, scénarios et catégories de preuve identifiés. Livrables futurs : catalogue de tests, architecture CI candidate, preuves initiales et lacunes ; transmettre à 07.4.
- Acceptation : Tests exécutables et résultat initial pertinent établis avant 07.4 ; préconditions, scénarios et catégories de preuve identifiés. Livrables futurs : catalogue de tests, architecture CI candidate, preuves initiales et lacunes ; transmettre à 07.4.
- Risques : Vrai secret dans une fixture, outil absent déclaré PASS, artefact de PR non fiable exécuté en contexte privilégié, contrôle manuel présenté comme protection technique. Chaque écart interdit la conclusion correspondante.

**[Sous-sprint 07.4 — Contrôles, revue et protection de branche](../Sprints/Sprint-07/SS-07-4-CONTROLES-FORGE.md)**
- Problème / objectif : Sous mandat et après tests-first, appliquer les contrôles nécessaires au laboratoire, exécuter les scans appropriés et vérifier sur les moyens réellement disponibles les protections de dépôt et la revue distincte. Cette fiche n'exécute aucune action.
- Entrées / dépendances : - G2 couvre S07 ainsi que chaque scan, configuration, dépôt, branche, runner, accès réseau et opérateur ; aucun compte ou achat sans autorisation spécifique. - Les résultats et versions pertinentes des sprints précédents sont réellement disponibles, ou les tests concernés sont marqués NON EXÉCUTÉS. - Outils, tests 07.3 et environnement valides ; échec attendu du contrôle manquant documenté avant changement ; fixtures non fonctionnelles …
- Livrables : Rapport de tests/scans, inventaire des versions et avis, preuve de branche/revue si obtenue, SBOM/provenance si faisables, registre d'écarts et état des ressources ; transmettre à 07.5.
- Acceptation : Résultats liés aux versions, outils, périmètres, règles, observations et preuves expurgées. Scanner absent ou dépôt non autorisé = INCONNU/NON EXÉCUTÉ ; aucune preuve de branche protégée sans contrôle effectif. Faille critique non traitée ou revue indispensable absente bloque la porte correspondante. Les contrôles locaux ne sont pas présentés comme une certification.
- Risques : Fuite de secrets, privilèges excessifs, détection incomplète, installation ou facturation non autorisée, fusion sans réviseur. Suspendre l'action hors mandat et documenter la portée des preuves.

**[Sous-sprint 07.5 — Bilan et relais vers S08](../Sprints/Sprint-07/SS-07-5-BILAN-TRANSITION.md)**
- Problème / objectif : Consolider les contrôles réellement exécutés, les écarts de chaîne logicielle, les conditions de revue et le coût des moyens envisagés ; préparer S08 sans lancer automatiquement sauvegarde ou exploitation.
- Entrées / dépendances : Résultats effectivement disponibles de 07.1, 07.2, 07.3 et 07.4 ; roadmap. Un dossier de plan ne prouve pas l'exécution d'une étape.
- Livrables : Bilan reproductible, preuves expurgées et statuts PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Cas critiques, revue ou branche non démontrés bloquent la conclusion correspondante. Livrables futurs : rapport S07, inventaire/avis, état CI et revue, écarts et relais S08.
- Acceptation : Bilan reproductible, preuves expurgées et statuts PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Cas critiques, revue ou branche non démontrés bloquent la conclusion correspondante. Livrables futurs : rapport S07, inventaire/avis, état CI et revue, écarts et relais S08.
- Risques : Présenter des scans locaux, un digest ou un SBOM comme preuve globale de sécurité, de branche protégée ou de conformité. Indiquer la portée précise et les contrôles non réalisés.

### Sprint-08

**[Sous-sprint 08.1 — Mandat et prérequis de reprise](../Sprints/Sprint-08/SS-08-1-MANDAT-PREREQUIS.md)**
- Problème / objectif : Qualifier l'autorisation des opérations de S08, les preuves réellement disponibles de S07 et les moyens d'isoler les sauvegardes, pannes et restaurations avant toute action technique.
- Entrées / dépendances : Roadmap, plan S07, bilan S07 attendu, guide d'exploitation P17, portes. Une fiche de bilan attendue n'est pas une preuve d'exécution.
- Livrables : Chaque droit, ressource et cible possède une preuve ou un statut INCONNU/BLOCKED ; aucune réutilisation de système réel sans mandat. Livrables futurs : fiche de mandat, inventaire et règles d'arrêt ; transmettre à 08.2.
- Acceptation : Chaque droit, ressource et cible possède une preuve ou un statut INCONNU/BLOCKED ; aucune réutilisation de système réel sans mandat. Livrables futurs : fiche de mandat, inventaire et règles d'arrêt ; transmettre à 08.2.
- Risques : Une panne ou restauration sur la mauvaise cible peut être destructive même avec données fictives. Avant toute action, vérifier séparément identité, isolation, périmètre et permissions ; sinon rester en documentation.

**[Sous-sprint 08.2 — Stratégie de sauvegarde, clés et reprise](../Sprints/Sprint-08/SS-08-2-STRATEGIE-REPRISE.md)**
- Problème / objectif : Concevoir la politique candidate et le protocole de restauration synthétique, y compris chiffrement, récupération des clés, réconciliation et mesure de délais, sans inventer d'objectifs ou de moyens réels.
- Entrées / dépendances : 08.1, runbooks P17, exercices P10, exercices P17, exigences P13.
- Livrables : Avant revue : critères de couverture des composants, clés, isolement, réconciliation, mesures et rôles. Après revue : chaque champ est sourcé ou explicitement INCONNU ; aucun objectif ou responsable réel inventé. Livrables futurs : politique candidate, inventaire, protocole et questions ; transmettre à 08.3.
- Acceptation : Avant revue : critères de couverture des composants, clés, isolement, réconciliation, mesures et rôles. Après revue : chaque champ est sourcé ou explicitement INCONNU ; aucun objectif ou responsable réel inventé. Livrables futurs : politique candidate, inventaire, protocole et questions ; transmettre à 08.3.
- Risques : Sauvegarde illisible, clé inaccessible, journal post-snapshot absent, point récupérable mal identifié, restauration connectée au réel. Bloquer toute réouverture si preuve ou autorisation manque.

**[Sous-sprint 08.3 — Tests d'abord et scénarios de panne](../Sprints/Sprint-08/SS-08-3-TEST-FIRST.md)**
- Problème / objectif : Après mandat, écrire avant les comportements de sauvegarde, alerte et restauration des tests exécutables, y compris la réconciliation et les mesures. Séparer tests sur composants de laboratoire réellement exécutés et simulations.
- Entrées / dépendances : 08.1, 08.2, exercices P17, stratégie de tests, traçabilité P13. Écriture et exécution autorisées, cibles isolées et données fictives.
- Livrables : Tests réellement exécutables et observation initiale pertinente avant 08.4 ; préconditions, scénarios, modes de preuve et mesures identifiés. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à 08.4.
- Acceptation : Tests réellement exécutables et observation initiale pertinente avant 08.4 ; préconditions, scénarios, modes de preuve et mesures identifiés. Livrables futurs : catalogue, tests autorisés, journal initial et écarts ; transmettre à 08.4.
- Risques : Panne confondue avec rouge, simulateur présenté comme preuve réelle, test négatif affaibli, source de retrait non indépendante, notification réelle accidentelle. Toute confusion invalide la conclusion correspondante.

**[Sous-sprint 08.4 — Exercices synthétiques de sauvegarde et restauration](../Sprints/Sprint-08/SS-08-4-EXERCICES-SYNTHETIQUES.md)**
- Problème / objectif : Sous mandat et après tests-first, exercer une copie chiffrée fictive, des pannes contrôlées et une restauration isolée avec réconciliation. Aucun exercice n'est exécuté par la présente fiche.
- Entrées / dépendances : - G2 couvre explicitement S08 et chaque action : composants et données fictifs, sauvegarde, clé de test, cible séparée, injection de panne, réseau, alertes, opérateur, conservation et arrêt. Achat, compte ou service externe demandent un accord distinct. - Banc et prérequis S07 réellement établis ; source, copie, cible de restauration et trace synthétique indépendante clairement identifiées ; communications et notifications externes neut…
- Livrables : Rapport de sauvegarde/restauration, journal d'exercice expurgé, mesures `t0/tp/tr/tv` et pertes, état des cibles et alertes, écarts et ressources conservées ; transmettre à 08.5.
- Acceptation : Sauvegarde de laboratoire réellement chiffrée et restaurée sur cible isolée, réconciliation et refus observés pour les cibles incluses, pannes et mesures qualifiées par mode réel/double. Un échec critique bloque la porte de pilote concernée ; aucun SLA, conformité ou délai de production n'est déduit.
- Risques : Copie illisible, clé perdue, notifications réelles, suppression hors mandat ou résurrection de droits. Arrêter, maintenir fermés les accès concernés et escalader selon le périmètre autorisé.

**[Sous-sprint 08.5 — Bilan et relais vers S09](../Sprints/Sprint-08/SS-08-5-BILAN-TRANSITION.md)**
- Problème / objectif : Rassembler les preuves réellement obtenues sur sauvegarde, pannes, alertes et restauration ; présenter les limites et préparer S09 sans prétendre que le MVP ou le pilote est prêt.
- Entrées / dépendances : Résultats effectifs de 08.1, 08.2, 08.3 et 08.4, s'ils existent ; roadmap. Une fiche de plan n'atteste pas une exécution.
- Livrables : Bilan reproductible et expurgé ; états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Aucune preuve de délivrabilité réelle déduite d'un simulateur, ni de service réel déduite d'un laboratoire. Livrables futurs : rapport S08, mesures, écarts, état des ressources et relais S09.
- Acceptation : Bilan reproductible et expurgé ; états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Aucune preuve de délivrabilité réelle déduite d'un simulateur, ni de service réel déduite d'un laboratoire. Livrables futurs : rapport S08, mesures, écarts, état des ressources et relais S09.
- Risques : Présenter une copie ou un démarrage de base comme une reprise métier sûre ; exiger une restauration contrôlée, réconciliation et vérification des accès réellement observées.

### Sprint-09

**[Sous-sprint 09.1 — Mandat et prérequis du MVP synthétique](../Sprints/Sprint-09/SS-09-1-MANDAT-PREREQUIS.md)**
- Problème / objectif : Qualifier l'autorisation de S09, les preuves S08 et la disponibilité de la pile synthétique, des appareils et du support sans présumer d'exécution antérieure.
- Entrées / dépendances : Roadmap, plan S08, bilan S08 attendu, portes. Une fiche attendue n'atteste pas de sauvegarde ou restauration effective.
- Livrables : Chaque permission et précondition possède une preuve ou un statut INCONNU/BLOCKED. La disponibilité d'un participant ou d'une équipe de support n'est pas présumée. Livrables futurs : fiche de mandat, inventaire et limitations ; transmettre à 09.2.
- Acceptation : Chaque permission et précondition possède une preuve ou un statut INCONNU/BLOCKED. La disponibilité d'un participant ou d'une équipe de support n'est pas présumée. Livrables futurs : fiche de mandat, inventaire et limitations ; transmettre à 09.2.
- Risques : Traiter un plan antérieur comme preuve de fonctionnement ou faire intervenir un utilisateur sans cadre approprié. Sans droit, rester en documentation.

**[Sous-sprint 09.2 — Périmètre et couverture M01–M13](../Sprints/Sprint-09/SS-09-2-PERIMETRE-COUVERTURE.md)**
- Problème / objectif : Établir la traçabilité du MVP synthétique : besoins M01–M13, exigences et tests candidats, parcours et preuves disponibles. Séparer capacité technique de laboratoire, décision métier et exigence juridique.
- Entrées / dépendances : 09.1, périmètre P12, exigences P13, matrice P13, tests UX P14, audit sémantique P18.
- Livrables : Avant revue : grille de couverture et liste de critères. Après revue : M01–M13 et 36 exigences recensés, correspondances sémantiques vérifiées ou à confirmer, aucune preuve ou validation client inventée. Livrables futurs : matrice versionnée, liste des parcours et décisions ; transmettre à 09.3.
- Acceptation : Avant revue : grille de couverture et liste de critères. Après revue : M01–M13 et 36 exigences recensés, correspondances sémantiques vérifiées ou à confirmer, aucune preuve ou validation client inventée. Livrables futurs : matrice versionnée, liste des parcours et décisions ; transmettre à 09.3.
- Risques : Assimiler « exigence recensée » à « besoin satisfait ». Conserver séparément couverture documentaire, résultat du test, acceptation et porte de décision.

**[Sous-sprint 09.3 — Tests d'abord et parcours intégrés](../Sprints/Sprint-09/SS-09-3-TEST-FIRST-E2E.md)**
- Problème / objectif : Après mandat, écrire avant tout changement les tests exécutables des parcours intégrés synthétiques et des contrôles critiques, avec scénarios négatifs, UX et panne. Distinguer composants réellement exécutés, doubles et participation humaine.
- Entrées / dépendances : 09.1, 09.2, tests P16, tests UX P14, tests P13. Mandat d'écriture/exécution, données fictives, environnement valide et composants autorisés.
- Livrables : Suite réellement exécutable et résultat nominal initial attendu avant 09.4 ; cas négatifs, niveaux de preuve et besoins de participation identifiés. Livrables futurs : catalogue, tests autorisés, rapport initial et écarts ; transmettre à 09.4.
- Acceptation : Suite réellement exécutable et résultat nominal initial attendu avant 09.4 ; cas négatifs, niveaux de preuve et besoins de participation identifiés. Livrables futurs : catalogue, tests autorisés, rapport initial et écarts ; transmettre à 09.4.
- Risques : Un mock déclaré E2E, un échec d'infrastructure présenté comme rouge fonctionnel, une panne après effet provoquant un doublon, ou un test d'accessibilité présenté comme certification. Corriger les preuves et garder les limites explicites.

**[Sous-sprint 09.4 — Essais intégrés de sécurité, support et UX](../Sprints/Sprint-09/SS-09-4-ESSAIS-INTEGRES.md)**
- Problème / objectif : Sous mandat et après tests-first, relier les composants synthétiques disponibles et exécuter les parcours E2E autorisés, y compris sécurité, poste partagé, coupure réseau, assistance et restauration. Ce document n'exécute aucun essai.
- Entrées / dépendances : - G2 couvre explicitement S09 et chacune des actions : code/tests, appareils, identités fictives, composants, panne, support, sauvegarde/restauration, réseau, conservation et arrêt ; services externes, participants, achats et données réelles exigent d'autres autorisations. - Pile de laboratoire avec IdP, BFF/application, API et base nécessaires réellement disponibles, versions documentées ; prérequis S08 et éventuelles preuves de restau…
- Livrables : Rapport E2E/UX/sécurité, couverture mise à jour, preuves expurgées, écarts, état des ressources et limitations ; transmettre à 09.5.
- Acceptation : Résultats datés par scénario, composants, version, appareil, mode de preuve et limite ; état métier inconnu si seuil ou validation client manque. Aucune clôture J2 si support/restauration de son périmètre restent non démontrés ; aucune conclusion de pilote sans G3.
- Risques : Fuite de données, prétention de conformité, faux retour utilisateur, panne après effet provoquant un doublon ou résurrection de droits. Suspendre l'essai hors mandat et conserver INCONNU quand la cible n'est pas observée.

**[Sous-sprint 09.5 — Bilan du MVP synthétique et relais vers S10](../Sprints/Sprint-09/SS-09-5-BILAN-TRANSITION.md)**
- Problème / objectif : Présenter ce qui a été réellement démontré ou non sur le MVP synthétique, arbitrer les écarts documentés et préparer les questions d'un éventuel pilote sans le lancer.
- Entrées / dépendances : Résultats effectifs de 09.1, 09.2, 09.3 et 09.4, s'ils existent ; roadmap. Une fiche de plan n'atteste pas une exécution.
- Livrables : Bilan reproductible et expurgé ; statuts PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Livrables futurs : rapport de couverture et d'écarts, statut motivé de J2, questions G3 et relais S10.
- Acceptation : Bilan reproductible et expurgé ; statuts PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. Livrables futurs : rapport de couverture et d'écarts, statut motivé de J2, questions G3 et relais S10.
- Risques : Présenter une démonstration fictive comme une validation d'utilité, une conformité, un service exploitable ou un pilote accepté. Limiter explicitement la portée de chaque preuve et laisser G3 distincte.

### Sprint-10

**[Sous-sprint 10.1 — Mandat et préparation du pilote](../Sprints/Sprint-10/SS-10-1-MANDAT-PREPARATION.md)**
- Problème / objectif : Établir l'état réel des prérequis et des droits, puis préparer les critères de sélection d'un cas pilote sans supposer l'existence d'un client ou contacter un tiers sans mandat.
- Entrées / dépendances : Roadmap, plan S09, bilan S09 attendu, P18, portes. Les plans et bilans attendus ne sont pas des preuves d'exécution.
- Livrables : Chaque preuve et permission est documentée ou marquée INCONNUE/BLOCKED. Livrables futurs : état des portes/J2, critères et questions, registre de mandats et règles d'arrêt ; transmettre à 10.2.
- Acceptation : Chaque preuve et permission est documentée ou marquée INCONNUE/BLOCKED. Livrables futurs : état des portes/J2, critères et questions, registre de mandats et règles d'arrêt ; transmettre à 10.2.
- Risques : Prendre l'identification d'un client pour un accès autorisé ou un pilote approuvé. En l'absence de permission, rester en documentation.

**[Sous-sprint 10.2 — Cas, application, données et responsabilités](../Sprints/Sprint-10/SS-10-2-CAS-DONNEES.md)**
- Problème / objectif : Qualifier le cas candidat, l'application, les flux et les responsabilités, puis préparer les questions juridiques et contractuelles nécessaires à G3. Le dossier ne constitue pas un avis juridique.
- Entrées / dépendances : 10.1, profil d'application P09, analyse juridique P03, registre de traitements, MVP P12.
- Livrables : Chaque fait a une source et une autorisation ; tout rôle, base, formalité, pays ou flux non confirmé reste INCONNU. Aucune donnée réelle ne doit être traitée ou transférée avant les conditions juridiques et techniques pertinentes. Livrables futurs : fiche de cas et d'application, carte des flux, questions au conseil et projet de responsabilités ; transmettre à 10.3.
- Acceptation : Chaque fait a une source et une autorisation ; tout rôle, base, formalité, pays ou flux non confirmé reste INCONNU. Aucune donnée réelle ne doit être traitée ou transférée avant les conditions juridiques et techniques pertinentes. Livrables futurs : fiche de cas et d'application, carte des flux, questions au conseil et projet de responsabilités ; transmettre à 10.3.
- Risques : Prendre un accord de principe ou une clause de contrat pour une autorisation réglementaire. Vérifier chaque exigence et conserver son état réel.

**[Sous-sprint 10.3 — Tests d'abord et dossier de décision G3](../Sprints/Sprint-10/SS-10-3-TEST-FIRST-G3.md)**
- Problème / objectif : Préparer les scénarios de qualification et le paquet G3 ; écrire les tests avant tout comportement ou changement autorisé, puis recueillir uniquement les preuves que les mandats permettent de produire.
- Entrées / dépendances : 10.1, 10.2, interopérabilité P09, tests P13, portes de preuves P16, exercices P17. Le simple plan ne donne aucun droit d'accès.
- Livrables : Tests exécutables préparés avant changements autorisés ; observation initiale pertinente seulement si environnement accessible ; chaque preuve G3 présente, manquante ou NON EXÉCUTÉE avec portée. Livrables futurs : catalogue de tests, journal, dossier d'arbitrage et demandes de revue ; transmettre à 10.4.
- Acceptation : Tests exécutables préparés avant changements autorisés ; observation initiale pertinente seulement si environnement accessible ; chaque preuve G3 présente, manquante ou NON EXÉCUTÉE avec portée. Livrables futurs : catalogue de tests, journal, dossier d'arbitrage et demandes de revue ; transmettre à 10.4.
- Risques : Tester un système avant mandat, assimiler examen fictif à interopérabilité réelle, produire un PASS par assouplissement du test ou attribuer une décision à la direction. Toute preuve ou autorisation absente laisse G3 BLOCKED.

**[Sous-sprint 10.4 — Intégration et pilote sous autorisation](../Sprints/Sprint-10/SS-10-4-PILOTE-AUTORISE.md)**
- Problème / objectif : Uniquement après décision G3 et autorisations spécifiques, accompagner une intégration et exécuter les essais du pilote sur le périmètre exact choisi. Cette fiche ne lance aucun pilote et ne présume qu'un client existe.
- Entrées / dépendances : - Organisation, application, propriétaire, fenêtres, contacts et mandat écrit ; G3 effectivement décidée par les personnes habilitées pour la version et la portée exactes. - Compatibilité et sécurité qualifiées ; tests, seuils, revue indépendante, contrôles d'accès et de retrait par cible, MFA sensible et récupération contrôlée ; écarts critiques levés ou décision explicitement documentée sans supprimer une protection indispensable. - T…
- Livrables : Rapport d'intégration et d'essais, preuves expurgées, registre d'incidents/écarts, coûts et bilan du pilote ; transmettre à 10.5. Aucune exécution n'est réalisée par cette fiche.
- Acceptation : Seuls les scénarios exécutés dans leur périmètre peuvent être qualifiés PASS/FAIL ; doubles, outils et cibles absentes identifiés. Aucune conformité, sécurité globale ou acceptation métier n'est déduite d'un résultat partiel. Si condition juridique, sécurité ou support critique manquante : BLOCKED et pas de pilote.
- Risques : Une action au-delà du mandat ou un traitement non autorisé expose les personnes et l'organisation. Arrêter, préserver les faits, prévenir les responsables et suivre la procédure applicable sans inventer de délai légal.

**[Sous-sprint 10.5 — Bilan de pilote et relais vers S11](../Sprints/Sprint-10/SS-10-5-BILAN-TRANSITION.md)**
- Problème / objectif : Présenter l'état réel de G3 et des éventuels essais/pilote, les risques et les besoins de mise en exploitation. Ne pas confondre une préparation documentaire avec un pilote réalisé ou un service autorisé.
- Entrées / dépendances : Résultats effectivement disponibles de 10.1, 10.2, 10.3 et 10.4 ; roadmap. Un dossier de plan ne prouve pas un client, une revue ou un essai.
- Livrables : Bilan traçable, expurgé et honnête sur les statuts ; risques et décisions distincts de la preuve technique. Livrables futurs : bilan S10, état G3/J3, registre d'écarts, coûts observés et relais S11.
- Acceptation : Bilan traçable, expurgé et honnête sur les statuts ; risques et décisions distincts de la preuve technique. Livrables futurs : bilan S10, état G3/J3, registre d'écarts, coûts observés et relais S11.
- Risques : Assimiler un essai préalable limité à un pilote approuvé, ou un pilote à une exploitation continue autorisée. Maintenir les décisions et preuves séparées.

### Sprint-11

**[Sous-sprint 11.1 — Mandat, état du pilote et moyens](../Sprints/Sprint-11/SS-11-1-MANDAT-ETAT.md)**
- Problème / objectif : Qualifier les décisions, preuves et moyens disponibles avant tout exercice d'exploitation, sans présumer que le pilote S10 a été effectué ou qu'une équipe est disponible.
- Entrées / dépendances : Roadmap, plan S10, bilan S10 attendu, guide P17, portes. Une fiche de bilan prévue n'est pas une preuve de pilote.
- Livrables : Chaque preuve et autorisation a une source ou un état INCONNU/BLOCKED. Livrables futurs : fiche des portes, inventaire des moyens, limites et règles d'arrêt ; transmettre à 11.2.
- Acceptation : Chaque preuve et autorisation a une source ou un état INCONNU/BLOCKED. Livrables futurs : fiche des portes, inventaire des moyens, limites et règles d'arrêt ; transmettre à 11.2.
- Risques : Confondre plan S10 et pilote réalisé, ou agir sur un environnement réel sans accord. En l'absence de preuve ou de mandat, rester en documentation.

**[Sous-sprint 11.2 — Organisation, objectifs de service et coûts](../Sprints/Sprint-11/SS-11-2-ORGANISATION-SERVICE.md)**
- Problème / objectif : Définir les responsabilités, relais et indicateurs candidats, ainsi que les données nécessaires pour arbitrer la couverture et le coût d'exploitation. Ne pas créer d'engagement non financé.
- Entrées / dépendances : 11.1, guide P17, niveaux et économie, TCO P11, juridique P03.
- Livrables : Chaque rôle, objectif, plage, source et coût est documenté ou marqué À DÉFINIR ; données manquantes jamais comptées comme succès. Livrables futurs : matrice responsabilités, fiches de SLI/objectifs, budget de couverture et questions ; transmettre à 11.3.
- Acceptation : Chaque rôle, objectif, plage, source et coût est documenté ou marqué À DÉFINIR ; données manquantes jamais comptées comme succès. Livrables futurs : matrice responsabilités, fiches de SLI/objectifs, budget de couverture et questions ; transmettre à 11.3.
- Risques : Promesse de SLA/astreinte sans moyens, mesure biaisée par sondes manquantes, coût humain ignoré. Sans rôle, financement ou preuve : pas d'engagement de service.

**[Sous-sprint 11.3 — Tests d'abord et runbooks d'exploitation](../Sprints/Sprint-11/SS-11-3-TEST-FIRST-RUNBOOKS.md)**
- Problème / objectif : Préparer les procédures, leurs critères d'exercice et les tests exécutables avant les comportements ou configurations à réaliser. Distinguer vérification documentaire, simulation humaine et essai technique réel.
- Entrées / dépendances : 11.1, 11.2, runbooks P17, exercices OP17, stratégie P16. L'écriture et l'exécution techniques exigent mandat et environnement de test valides.
- Livrables : Catalogue, runbooks candidats, tests exécutables autorisés et premier résultat pertinent disponibles avant 11.4 ; catégories de preuve et actions à risque précisées. Livrables futurs : procédures versionnées, grille d'exercice, tests et rapport initial ; transmettre à 11.4.
- Acceptation : Catalogue, runbooks candidats, tests exécutables autorisés et premier résultat pertinent disponibles avant 11.4 ; catégories de preuve et actions à risque précisées. Livrables futurs : procédures versionnées, grille d'exercice, tests et rapport initial ; transmettre à 11.4.
- Risques : Panne d'outil confondue avec rouge, simulateur présenté comme astreinte réelle, test affaibli, certificat réel modifié sans mandat. Chaque situation invalide la conclusion correspondante.

**[Sous-sprint 11.4 — Exercices contrôlés de reprise et d'incident](../Sprints/Sprint-11/SS-11-4-EXERCICES-CONTROLES.md)**
- Problème / objectif : Sous mandat et après tests-first, exercer la restauration, les scénarios de compromission, les alertes et le renouvellement TLS dans un environnement fictif isolé. Ce document n'exécute aucun exercice.
- Entrées / dépendances : - Mandat couvrant précisément S11, cibles, opérateurs, code/tests, sauvegarde, panne, rotation fictive, TLS de test, réseau, communication, conservation et arrêt. Toute opération sur un service réel ou un domaine public exige un mandat distinct et ses conditions applicables. - Moyens et versions réellement disponibles ; IdP/base/application de test, copie fictive chiffrée, clé de test, cible de restauration distincte et trace indépendan…
- Livrables : Rapport d'exercices, chronologie et mesures expurgées, états des alertes/certificats, écarts et ressources conservées ; transmettre à 11.5.
- Acceptation : Preuves datées par scénario, cible, rôle, version et catégorie réel/double ; mesures et limites connues ; aucun objectif, opérateur ou SLA réel déduit d'une simulation. Un échec critique, historique manquant ou absence d'autorisation bloque G4 pour le périmètre concerné.
- Risques : Restauration qui réactive des droits, secret révélé, notification réelle accidentelle, modification d'un certificat public non autorisée, fausse mesure ou perte de données. Arrêter, garder fermés les accès concernés et escalader selon mandat.

**[Sous-sprint 11.5 — Décision G4 et relais vers S12](../Sprints/Sprint-11/SS-11-5-DECISION-TRANSITION.md)**
- Problème / objectif : Présenter l'état réel des conditions d'exploitation, des exercices et des engagements ; préparer G4 sans décider pour les responsables ni considérer la commercialisation acquise.
- Entrées / dépendances : Résultats effectivement disponibles de 11.1, 11.2, 11.3 et 11.4 ; roadmap. Une fiche de plan ne prouve pas une exécution ni un SLA.
- Livrables : Bilan reproductible, preuves expurgées et états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. G4 est EN ATTENTE ou BLOCKED tant que sa décision et ses conditions ne sont pas attestées ; G5 reste distincte. Livrables futurs : rapport S11, dossier G4, risques et relais S12.
- Acceptation : Bilan reproductible, preuves expurgées et états PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ fondés sur observation. G4 est EN ATTENTE ou BLOCKED tant que sa décision et ses conditions ne sont pas attestées ; G5 reste distincte. Livrables futurs : rapport S11, dossier G4, risques et relais S12.
- Risques : Assimiler exercice synthétique à disponibilité réelle ou décision G4 à autorisation commerciale. Limiter la portée de chaque preuve et obtenir les décisions séparées.

### Sprint-12

**[Sous-sprint 12.1 — Mandat, preuves et périmètre de l'offre](../Sprints/Sprint-12/SS-12-1-MANDAT-PERIMETRE.md)**
- Problème / objectif : Distinguer le travail documentaire d'une proposition commerciale ou d'un service réel, identifier les preuves disponibles et fixer un scénario de comparaison sans inventer de client ni de marché validé.
- Entrées / dépendances : Roadmap, gouvernance et portes, bilan S11 planifié, découverte des cas, cahier soumis. Une fiche de plan n'est pas une preuve d'exécution.
- Livrables : Registre des preuves/portes et autorisations, scénario fictif et grille de questions ; chaque valeur inconnue est marquée À DÉFINIR. L'étude documentaire est possible sans G3/G4, mais ne peut conclure à une exploitation ni à une commercialisation prêtes. Transmettre à 12.2 et 12.3.
- Acceptation : Registre des preuves/portes et autorisations, scénario fictif et grille de questions ; chaque valeur inconnue est marquée À DÉFINIR. L'étude documentaire est possible sans G3/G4, mais ne peut conclure à une exploitation ni à une commercialisation prêtes. Transmettre à 12.2 et 12.3.
- Risques : Interpréter le plan S11 comme une preuve G4, ou une discussion de marché comme une autorisation de prospection. Suspendre l'action concernée si mandat absent.

**[Sous-sprint 12.2 — Offre, responsabilités et économie](../Sprints/Sprint-12/SS-12-2-OFFRE-ECONOMIE.md)**
- Problème / objectif : Construire une proposition d'offre bornée, avec répartition des responsabilités, comparaison de coûts et scénarios tarifaires transparents sans fixer de prix ni créer d'engagement.
- Entrées / dépendances : 12.1, TCO P11, niveaux de service, coûts roadmap, modèle de service.
- Livrables : Fiche d'offre proposée, matrice de responsabilités, tableau des coûts et hypothèses sourcées, variantes et décision demandée. Un poste manquant interdit la mention « TCO complet » ; les prix restent À DÉFINIR jusqu'à décision. Transmettre à 12.3 et 12.5.
- Acceptation : Fiche d'offre proposée, matrice de responsabilités, tableau des coûts et hypothèses sourcées, variantes et décision demandée. Un poste manquant interdit la mention « TCO complet » ; les prix restent À DÉFINIR jusqu'à décision. Transmettre à 12.3 et 12.5.
- Risques : Frais humains ou de sortie sous-estimés, service plus large que les moyens financés, prix fictif présenté comme approuvé. Arrêter toute promesse commerciale jusqu'aux preuves et décisions applicables.

**[Sous-sprint 12.3 — Contrats, données et revue de sécurité](../Sprints/Sprint-12/SS-12-3-CONTRATS-SECURITE.md)**
- Problème / objectif : Préparer les questions contractuelles et juridiques ainsi que les termes de référence d'une revue indépendante, sans se substituer au conseil, aux parties ni à l'auditeur.
- Entrées / dépendances : 12.1, 12.2, analyse juridique exploratoire, registre hypothétique, exigences candidates, risques roadmap.
- Livrables : Liste de clauses et questions juridiques, registre de décisions, projet de mandat d'audit et tableau de suivi des observations. Avis, signature, assurance et audit sont **NON ÉTABLIS** jusqu'à preuve. Transmettre à 12.4 et 12.5.
- Acceptation : Liste de clauses et questions juridiques, registre de décisions, projet de mandat d'audit et tableau de suivi des observations. Avis, signature, assurance et audit sont **NON ÉTABLIS** jusqu'à preuve. Transmettre à 12.4 et 12.5.
- Risques : Modèle pris pour contrat signé, consentement considéré automatiquement valable, revue interne présentée comme indépendante. Faire valider les règles et obligations applicables par les responsables et conseil avant traitement réel.

**[Sous-sprint 12.4 — Tests-first de sortie et réenrôlement](../Sprints/Sprint-12/SS-12-4-REVERSIBILITE-TESTS.md)**
- Problème / objectif : Définir puis, après autorisation expresse, exercer une sortie synthétique contrôlée. Démontrer les limites de l'export et du réenrôlement sans prétendre migrer des facteurs non exportables ou fermer un service réel.
- Entrées / dépendances : 12.1, 12.3, exercices OP17, tests de révocation, cycle identité. Définir mandat et propriétaires de l'environnement, cibles, opérateurs, versions, données fictives, destination isolée, réseau et procédure d'arrêt. Aucun système client ou transfert réel sans accord spécifique.
- Livrables : Plan de sortie, inventaire et responsabilités, catalogue de tests, preuve d'exécution autorisée et rapport d'écarts si réalisés. Aucun PASS sans observation et aucune portabilité universelle promise. Transmettre à 12.5.
- Acceptation : Plan de sortie, inventaire et responsabilités, catalogue de tests, preuve d'exécution autorisée et rapport d'écarts si réalisés. Aucun PASS sans observation et aucune portabilité universelle promise. Transmettre à 12.5.
- Risques : Export de secrets, perte de facteurs, droits persistants ou perte de données. Arrêter et escalader si mandat, intégrité ou cible manquent ; aucun contrôle ne doit être contourné.

**[Sous-sprint 12.5 — Bilan, décision G5 et clôture conditionnelle](../Sprints/Sprint-12/SS-12-5-BILAN-G5.md)**
- Problème / objectif : Assembler un dossier de décision traçable, exposer les limites et risques et, si les conditions sont réunies, solliciter G5 auprès des responsables habilités. Ne pas décider en leur nom.
- Entrées / dépendances : Résultats effectivement disponibles de 12.1, 12.2, 12.3, 12.4, roadmap et portes.
- Livrables : Dossier G5, registre de preuves et écarts, décision demandée, plan d'actions et bilan de roadmap. La remise documentaire peut être achevée avec G5 EN ATTENTE ou BLOCKED ; aucune signature ou lancement n'est implicite.
- Acceptation : Dossier G5, registre de preuves et écarts, décision demandée, plan d'actions et bilan de roadmap. La remise documentaire peut être achevée avec G5 EN ATTENTE ou BLOCKED ; aucune signature ou lancement n'est implicite.
- Risques : Présenter un arbitrage proposé comme une approbation ou une simulation comme une preuve d'exploitation. Toute décision doit pouvoir être retracée à son auteur et sa portée.

## Traçabilité d’examen

Les sources P01–P18, la roadmap, les sprints, la consolidation et les audits figurent aux chemins directs ci-dessous. L’extraction automatique confirme la lecture machine des textes, pas une validation exhaustive de toutes leurs affirmations ou des liens et images embarqués.

| Fichier | SHA-256 | Taille caractères |
|---|---|---:|
| [EM-AUTH/00-GOVERNANCE/DECISION_REGISTER.md](../../EM-AUTH/00-GOVERNANCE/DECISION_REGISTER.md) | `95d06b93deaac6233973836a2179d5c741408a59563e483033d8f941f8ac206e` | 20078 |
| [EM-AUTH/00-GOVERNANCE/DIRECTIVES_DE_RECHERCHE.md](../../EM-AUTH/00-GOVERNANCE/DIRECTIVES_DE_RECHERCHE.md) | `baf8b7c9833513ff4588b99eee94d3b03c5698e68c77859862d3a0ea1310f705` | 8457 |
| [EM-AUTH/00-GOVERNANCE/OPEN_QUESTIONS.md](../../EM-AUTH/00-GOVERNANCE/OPEN_QUESTIONS.md) | `883808d7a76d7e20770393278fec202236a2004901087c1ca1d36489098ac423` | 20296 |
| [EM-AUTH/00-GOVERNANCE/P01_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P01_PHASE_REPORT.md) | `0b128797bc7ac72d375ac10b12f3ccbac83d013c1b7bf4d9b4f176bf5b71b714` | 3588 |
| [EM-AUTH/00-GOVERNANCE/P02_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P02_PHASE_REPORT.md) | `33fb6e54cbc1d680c074743a7d5466974900722667bd9b0e721ec375dc259643` | 3528 |
| [EM-AUTH/00-GOVERNANCE/P03_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P03_PHASE_REPORT.md) | `d544d3c066744ef1bc044e443bf29b0e2c6c957f0f541c46c67ef72b5ac22016` | 2327 |
| [EM-AUTH/00-GOVERNANCE/P04_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P04_PHASE_REPORT.md) | `68ab369f37764f4b36f6e6d7b23ed283e4aa0cee271bd469f8bcdfc3ee6adf5f` | 1961 |
| [EM-AUTH/00-GOVERNANCE/P05_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P05_PHASE_REPORT.md) | `f34bb2dcddcc84c8515221c4b0e2f8c41828d78d6eaf78e54e4fc580edf70137` | 1845 |
| [EM-AUTH/00-GOVERNANCE/P06_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P06_PHASE_REPORT.md) | `d06a05e79973ef49ef729d184089cb316adbe034688e0d0ba8ee10173b3f4013` | 1870 |
| [EM-AUTH/00-GOVERNANCE/P07_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P07_PHASE_REPORT.md) | `2ac1101ea4f65e275f0ae2f2aefd19f5ec798ee663e839e205b78fc2ef0f27ac` | 1572 |
| [EM-AUTH/00-GOVERNANCE/P08_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P08_PHASE_REPORT.md) | `8a86d15b23b36531cac5c4a9ca470ebd296d5555c9706405b685036793de5891` | 1416 |
| [EM-AUTH/00-GOVERNANCE/P09_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P09_PHASE_REPORT.md) | `1f900906fff1a77fc86778eea0a2735f38781fdbf544c8e83abd11c594b564f6` | 1445 |
| [EM-AUTH/00-GOVERNANCE/P10_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P10_PHASE_REPORT.md) | `0efb7ef10105c71e6c8de6b1c6d83ae0303d8e74504db0244f11ab5489554f43` | 1575 |
| [EM-AUTH/00-GOVERNANCE/P11_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P11_PHASE_REPORT.md) | `24d443e7ca83fce9df99d7a79b1ef17e9165c23d511010552b83edd81bdb14df` | 1687 |
| [EM-AUTH/00-GOVERNANCE/P12_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P12_PHASE_REPORT.md) | `eeceea091b867ea6c2278353a9224859009111cbc229dafb92868af9b3d48764` | 1468 |
| [EM-AUTH/00-GOVERNANCE/P13_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P13_PHASE_REPORT.md) | `ebbe80c883a0aebce046e994cd773761b0405a3456e1abfbebae69d08c9335b6` | 1292 |
| [EM-AUTH/00-GOVERNANCE/P14_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P14_PHASE_REPORT.md) | `ff8d5a1d2f9f9d38141ede0d77cf6af7a2f8e8e9ddaae1f7689d538bd570b2a8` | 1239 |
| [EM-AUTH/00-GOVERNANCE/P15_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P15_PHASE_REPORT.md) | `f59838775c2e2bb44e9aa0fc5ff7aaa93e4af7bfd30049bb84c66af16aa85cc7` | 1376 |
| [EM-AUTH/00-GOVERNANCE/P16_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P16_PHASE_REPORT.md) | `66d331cacc91099b7c4d460b7a38e46c158e6eb17207f0b212ddff7059b16518` | 1143 |
| [EM-AUTH/00-GOVERNANCE/P17_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P17_PHASE_REPORT.md) | `729ac09dec7fbfb11a337200b1a478be5c348ab9022c82ec80c897154feddad9` | 1252 |
| [EM-AUTH/00-GOVERNANCE/P18_PHASE_REPORT.md](../../EM-AUTH/00-GOVERNANCE/P18_PHASE_REPORT.md) | `73c75930890f0a7890aac57ccfddec982704deff68f49d16031c55bfa851a164` | 1340 |
| [EM-AUTH/00-GOVERNANCE/PROJECT_CONTEXT.md](../../EM-AUTH/00-GOVERNANCE/PROJECT_CONTEXT.md) | `818ff57829d6d605d6ddb36522424ae8182a36ac569f9216f5ea363faafbe43c` | 16706 |
| [EM-AUTH/00-GOVERNANCE/RESEARCH_MASTER_PLAN.md](../../EM-AUTH/00-GOVERNANCE/RESEARCH_MASTER_PLAN.md) | `f0b18098bc7fb6c0449a4e164cd5abd27e024a89770385b7c26f4bf68bc5d965` | 38415 |
| [EM-AUTH/00-GOVERNANCE/RISK_REGISTER.md](../../EM-AUTH/00-GOVERNANCE/RISK_REGISTER.md) | `efdceab073a3e6d282ac4a4ec28dde4101b4eb050bdc9980cd6ea17dc378cf71` | 22584 |
| [EM-AUTH/00-GOVERNANCE/SOURCE_REGISTER.md](../../EM-AUTH/00-GOVERNANCE/SOURCE_REGISTER.md) | `603caad8922e44325d8efa6ee6404a879ce706f26a7a5cdd9fa080ce39cbf49c` | 57639 |
| [EM-AUTH/01-DISCOVERY/LEGAL_ASSESSMENT.md](../../EM-AUTH/01-DISCOVERY/LEGAL_ASSESSMENT.md) | `b64d5efcc5fbfa150b2b77dbec8d095edf83b4a7e41521a228b5ecfc5a09baa5` | 11444 |
| [EM-AUTH/01-DISCOVERY/MARKET_AND_USE_CASES.md](../../EM-AUTH/01-DISCOVERY/MARKET_AND_USE_CASES.md) | `8cf429c21576c50b5607c038d24879958683f03c5fbdf85914051004f75b7c7d` | 20688 |
| [EM-AUTH/01-DISCOVERY/P02_DISCOVERY_AND_PILOT.md](../../EM-AUTH/01-DISCOVERY/P02_DISCOVERY_AND_PILOT.md) | `d2ae4527ceaee559c9b7c0aa416c0dd02a3dcbc76a27a4cdba9edad208e2e352` | 6845 |
| [EM-AUTH/01-DISCOVERY/PROCESSING_REGISTER.md](../../EM-AUTH/01-DISCOVERY/PROCESSING_REGISTER.md) | `368e13c1b4a3abfb2281fa775180b68871bab4bee3a611596e34229b02bdefb6` | 6242 |
| [EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md](../../EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md) | `978a6f6895671ec89499f55c1634e28b75e21395a7e78964fcacc998874c756a` | 6279 |
| [EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md](../../EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md) | `51041cb27cbcb14a861d65fd5b72e402884d2f552ff397e052a455bb98bb5e6d` | 18459 |
| [EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md](../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md) | `3170c85cb471692a52617752ff8713b9e3ec55e59990985f4fe2b12ba3799398` | 23096 |
| [EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md](../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md) | `cb83233a0b7e4d671e51b45b442f6af0e9ea835a3a773c7b0b5249af5a42cfdf` | 6194 |
| [EM-AUTH/02-SECURITY-RESEARCH/INITIAL_SECURITY.md](../../EM-AUTH/02-SECURITY-RESEARCH/INITIAL_SECURITY.md) | `c36f64925a33f99860395ee9e218aacd17629e3a3a3b2074aa19e250ec8bfc5a` | 4745 |
| [EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md](../../EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md) | `010b6243f3e750a40efce4c3db013ef58524fcce0a3b671afcdb45153bf9fd17` | 20483 |
| [EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md](../../EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md) | `cc959ffe0d5ba9d90db39de8473d9418062423d9edb3b6f29a7ca1fe350607af` | 6310 |
| [EM-AUTH/02-SECURITY-RESEARCH/THREAT_MODEL.md](../../EM-AUTH/02-SECURITY-RESEARCH/THREAT_MODEL.md) | `d5ed2bd6cd12f79873804989b3cfed81ee59fe41e8f5c4f55420fecc3a9076f5` | 21905 |
| [EM-AUTH/02-SECURITY-RESEARCH/THREAT_TEST_PLAN.md](../../EM-AUTH/02-SECURITY-RESEARCH/THREAT_TEST_PLAN.md) | `03944e606e6073f4a409dcc6b6c92e961ef3a5065e9875a6d3e4d5cd7ff24b09` | 7780 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/APPLICATION_PROFILE.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/APPLICATION_PROFILE.md) | `b06983e31fbbfa88b5cbe161b609e6d4b458db5a4570d78d25634470d062f16b` | 3386 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/ARCHITECTURE_OPTIONS.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/ARCHITECTURE_OPTIONS.md) | `910c6933c4e0d2c4abc25afa9b02d800cfaa390c3c894db4632c5ae3bfe7d5b1` | 2490 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md) | `f26b33b58025308066cb5731066aa967949188a2282679155e24cf15967ea202` | 4730 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md) | `3c10ca6eb03eb4750cac0c134d9296e46c8e15116b9db296f671a3e12ae2f8e3` | 26260 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md) | `a39e920572106a19c3466f6d9746a934d609c05869ef92848561cdf3b6c9528d` | 21479 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/IAM_POC_PLAN.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/IAM_POC_PLAN.md) | `212fa68ded4254deec710c04477e78b913c48a3cccffb387145055b0f0e4e172` | 5443 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md) | `65fee5da4c2a0341b01258e5d36617f36134682de46a1fdfd23760187d80a27f` | 6190 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md) | `9d9e5ddf5158054b1d037a3ca507f10b72d78e4d27ebeddefdf7cf03b1253277` | 21736 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/SERVICE_MODEL_WORKSHEET.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/SERVICE_MODEL_WORKSHEET.md) | `ac38db742cda50f85595d90d9f777c389bae6fe2da87513907d9740216e3c08d` | 5242 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md) | `7431d32d32d7981b23a0ca7d8086bb1bc882d96430f86c5ea3d6037297a59d60` | 24248 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/STACK_EVALUATION.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/STACK_EVALUATION.md) | `b082772fd864a35df31d6b17d92429ea809dc4e9c9c2dc763583ba47c6a523b2` | 3612 |
| [EM-AUTH/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md](../../EM-AUTH/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md) | `4e4a30f918f6746fb0d1805069af70fe2ee1fbbdfe960dc3daa21bb658df14d4` | 8806 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md) | `2d9a9d39d08c2e336988a1f404dd8a80873d029c57aa9767be3eb0b6dc2a12ba` | 6539 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/FRD.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/FRD.md) | `f66c88075dc4e1dae37f3c494390c863e79650a303c8bed826beb3cd03205b38` | 5621 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/MVP_SCOPE.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/MVP_SCOPE.md) | `6dbd51d3c26f8a51dcf88f93f1fee21b026067e228adbe338a48f666c35da7d9` | 24281 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/PRD.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/PRD.md) | `3b7b96866bc7f94c003aeaf098be15e93234790b6b98908f5ea0f3d8d3dfee37` | 3649 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/PRODUCT_EVIDENCE_AND_METRICS.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/PRODUCT_EVIDENCE_AND_METRICS.md) | `c664dd4321f5f6dada4c9b636dec44d7fcb6b39c4e386b64f82244632c5730c1` | 9194 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) | `f0e6ae49802ffe8516f4121804135ca72a35985ee8f4345806a50727b0fa159c` | 14910 |
| [EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) | `e77eb18f730f564c093803d4892aaaa4e4a21dafd44db694ceb3ebc2a8845ad7` | 8901 |
| [EM-AUTH/05-UX-UI/SCREEN_CATALOG.md](../../EM-AUTH/05-UX-UI/SCREEN_CATALOG.md) | `549ec4591d893ebb0790e84d07125932c33aadbe799d8480a3da5f1045bfc015` | 9180 |
| [EM-AUTH/05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md](../../EM-AUTH/05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md) | `6f17d19023c36ac2b00245a0d8d9a22f890fdd71bb28bfa25c09f4df67af5dec` | 7072 |
| [EM-AUTH/05-UX-UI/UX_SPECIFICATION.md](../../EM-AUTH/05-UX-UI/UX_SPECIFICATION.md) | `d6c1558247742a35d486bc301f600097959ea2ab58c2a4b2eeb497adef54b730` | 18555 |
| [EM-AUTH/06-ARCHITECTURE/API_CONTRACTS.md](../../EM-AUTH/06-ARCHITECTURE/API_CONTRACTS.md) | `4ea3865a333628f214e6e05d840db1f83d7a88ad005b94d031b1f5688ccf01af` | 9183 |
| [EM-AUTH/06-ARCHITECTURE/ARCHITECTURE_DECISIONS.md](../../EM-AUTH/06-ARCHITECTURE/ARCHITECTURE_DECISIONS.md) | `a9d53e79e67522cd19e181804d60d6b774c5baf2cb14618d3a45c4c78642f307` | 2850 |
| [EM-AUTH/06-ARCHITECTURE/ARCHITECTURE_VALIDATION.md](../../EM-AUTH/06-ARCHITECTURE/ARCHITECTURE_VALIDATION.md) | `1d731de1779a10927cc9024f1d03bf6f742eae6ea7f91e34390acb641a7faa10` | 4679 |
| [EM-AUTH/06-ARCHITECTURE/DATA_MODEL.md](../../EM-AUTH/06-ARCHITECTURE/DATA_MODEL.md) | `73cf1de3105d0a69f8bed170200e1d58ea09bf654109c3f55f985fa2fed87be3` | 6944 |
| [EM-AUTH/06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md](../../EM-AUTH/06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md) | `e73aeeb987b05dd0913438eadc422c3366a3141ffed9d765495c591961bae801` | 15398 |
| [EM-AUTH/07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md](../../EM-AUTH/07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md) | `504aa2584bb373f3de389bb328987074546efda0c7aa8220664673a72a198c85` | 5110 |
| [EM-AUTH/07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md](../../EM-AUTH/07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md) | `e6ce8cdd4e3c0332f4943bc5e0912e1c9927c459d9861ac534543f188dbb1a4d` | 10945 |
| [EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md](../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md) | `d597941ae48344e38799c72f699173daed682c75a2f31bfa157aa1bd964613f8` | 7484 |
| [EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md](../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md) | `467b3f91223faaf5a880399c8ce868dad397a52ff3899b338e934ceead013dcf` | 11183 |
| [EM-AUTH/08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md](../../EM-AUTH/08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md) | `5e9bd9cacd2003db0267773509e5b4de844ac1159c9cd3e3447e8dfce27fc47e` | 11517 |
| [EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md](../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md) | `d4da740c029f82dfb465fbe7498eb5121e67f743efff946bcd3135b8e34b645f` | 4531 |
| [EM-AUTH/08-OPERATIONS/OPERATIONS_GUIDE.md](../../EM-AUTH/08-OPERATIONS/OPERATIONS_GUIDE.md) | `9f84f514f933f13b86fc0fd5d49db4c68d3089ff96a375f6f2f099609d166b70` | 10861 |
| [EM-AUTH/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md](../../EM-AUTH/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md) | `689e8bc8507d98863244d9e17b4e80b12b175548bafb9a9a1707ab01749b7012` | 7225 |
| [EM-AUTH/09-VALIDATION/COHERENCE_AUDIT.md](../../EM-AUTH/09-VALIDATION/COHERENCE_AUDIT.md) | `abbadba7405bd1c9f845c7816b637b0a5e7feba5b757bc788cf6adb0d9815d03` | 4173 |
| [EM-AUTH/09-VALIDATION/DIRECTOR_DECISION_BRIEF.md](../../EM-AUTH/09-VALIDATION/DIRECTOR_DECISION_BRIEF.md) | `9b87c70703df0cc1f8a421e078fad48c5a2828256e6159342ab5bae904db7fde` | 6662 |
| [EM-AUTH/09-VALIDATION/IMPLEMENTATION_BACKLOG.md](../../EM-AUTH/09-VALIDATION/IMPLEMENTATION_BACKLOG.md) | `d68025deaad6b78e6e6be612f98e5dc61c2319e79faf433c761857c5143902c6` | 5416 |
| [EM-AUTH/09-VALIDATION/LINK_AND_TRACE_AUDIT.md](../../EM-AUTH/09-VALIDATION/LINK_AND_TRACE_AUDIT.md) | `91e70a4a004f3c2a697242b12e0d0b0668aafd0735555d8200cae0ed6763e4a6` | 1170 |
| [EM-AUTH/09-VALIDATION/MVP_READINESS_HISTORIQUE.md](../../EM-AUTH/09-VALIDATION/MVP_READINESS_HISTORIQUE.md) | `55aff0b93cd2e3e9055144e38907184f0598c45ef3cf6e3042f1ea18341d4fdc` | 2083 |
| [EM-AUTH/09-VALIDATION/MVP_READINESS_REPORT.md](../../EM-AUTH/09-VALIDATION/MVP_READINESS_REPORT.md) | `598b32b4aa7eebf9c57c835278d99583bfcea9d0c312fe399f8e4432b1705598` | 7186 |
| [EM-AUTH/10-ROADMAP/AUDIT_INVENTAIRE.md](../../EM-AUTH/10-ROADMAP/AUDIT_INVENTAIRE.md) | `f21e95a4a40ffd03c580fe8f4aa34bdcec8da7b50392bdf26814ded7dbbe5644` | 38049 |
| [EM-AUTH/10-ROADMAP/COUTS_FAISABILITE.md](../../EM-AUTH/10-ROADMAP/COUTS_FAISABILITE.md) | `beb1bc332ceed26e02b323c18ff7190109f38887e0b34d6cab1d4876779bee50` | 6190 |
| [EM-AUTH/10-ROADMAP/GOUVERNANCE.md](../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md) | `0349cf345e77908612819b4bd90e13e6f791dfa146d1ac6dade315bfe73c8eed` | 4920 |
| [EM-AUTH/10-ROADMAP/README.md](../../EM-AUTH/10-ROADMAP/README.md) | `d1c4da8526f21af3891a7a6847b0c5cdb2979911d0d19e495bd0a32be40a7f95` | 1004 |
| [EM-AUTH/10-ROADMAP/ROADMAP.md](../../EM-AUTH/10-ROADMAP/ROADMAP.md) | `ca82845bf883eb8a8efd5daf335eba5c0525c6b87926e2153e1bc90218b66951` | 9627 |
| [EM-AUTH/10-ROADMAP/SOURCES.md](../../EM-AUTH/10-ROADMAP/SOURCES.md) | `9f90b278608eb06401e05f341b3ffcd4ade51d699be65a21f8e28b59d768de43` | 4225 |
| [EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md](../../EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md) | `e8716e76ae38391a2f3b3ae18cac336fb5183b314ec5664cea025594481813fc` | 9138 |
| [EM-AUTH/INDEX.md](../../EM-AUTH/INDEX.md) | `acee894469d0963e5355dbca151a2c093c5ec9f3eabb71cd4a29d27dfacf9505` | 14697 |
| [EM-AUTH/README.md](../../EM-AUTH/README.md) | `f45bb431ec29713298f7d4654837a598300bb1ebf6c54d5568a56fbb76abd161` | 1694 |
| [EM-AUTH/references/BLUEPRINT.md](../../EM-AUTH/references/BLUEPRINT.md) | `7308eec8872bfeaf5d0d0e8f4cc7da16a53105fde56cc109cb3e7a9c0bacf081` | 63336 |
| [Blueprint/Consolidation-Partie-I/00-REFERENCE-GLOBALE-EM-AUTH.md](../Consolidation-Partie-I/00-REFERENCE-GLOBALE-EM-AUTH.md) | `c48847cfa006eb551ecf902dea5611bc442c6cd497b5b21ee0c22252e08fb344` | 14134 |
| [Blueprint/Consolidation-Partie-I/01-SOURCES-ET-PHASES.md](../Consolidation-Partie-I/01-SOURCES-ET-PHASES.md) | `e1a5dfac079a25d37d8b41de8ce37e84c91bb601173cc83d415e181000031c3a` | 61851 |
| [Blueprint/Consolidation-Partie-I/02-EXIGENCES-ET-INDICATEURS.md](../Consolidation-Partie-I/02-EXIGENCES-ET-INDICATEURS.md) | `b28454b26aa2fb0d391eb88bad175ac071e3c4fe2aea23f748fe5bf6725fc31a` | 18977 |
| [Blueprint/Consolidation-Partie-I/03-ARCHITECTURE-ET-FLUX.md](../Consolidation-Partie-I/03-ARCHITECTURE-ET-FLUX.md) | `cd0d07f4b903bed15839c07f2872aeb9a0d5496c5a49aa44d9219694b0cdcfa3` | 12015 |
| [Blueprint/Consolidation-Partie-I/04-RESSOURCES-COMPLEMENTAIRES.md](../Consolidation-Partie-I/04-RESSOURCES-COMPLEMENTAIRES.md) | `d5cdaca29bd57e55fb4292496d8f8999f449b579efa9aa9abb583f89f52077ce` | 17805 |
| [Blueprint/Consolidation-Partie-I/05-DECISIONS-ET-RISQUES.md](../Consolidation-Partie-I/05-DECISIONS-ET-RISQUES.md) | `42edacd5abe1ca595fb0bdbb2e5c878779ef49dfaa4136bf671a6b1f651a3543` | 9656 |
| [Blueprint/Consolidation-Partie-I/06-GIT-ET-CONFIGURATIONS.md](../Consolidation-Partie-I/06-GIT-ET-CONFIGURATIONS.md) | `bb9a6fda184670f11f29e8dc4a314bbbed99e5acd5ce963091d54c6f295bce59` | 8245 |
| [Blueprint/Audit-agentique/00-AUDIT-FINAL-ECOSYSTEME.md](../Audit-agentique/00-AUDIT-FINAL-ECOSYSTEME.md) | `d350d3a6124e8c2b040db62314c8db30b98c0a943277fd871c21938939b30a55` | 14367 |
| [Blueprint/Audit-agentique/01-MATRICE-CAPACITES.md](../Audit-agentique/01-MATRICE-CAPACITES.md) | `8f4fe99ed23cde5ee2e6168baf5ca75e110bb6c6cdf9a717a43f42821d433e40` | 10109 |
| [Blueprint/Audit-agentique/02-COLLABORATION-ET-PREPARATION.md](../Audit-agentique/02-COLLABORATION-ET-PREPARATION.md) | `0dcc45c77fe4e4a6b93ddd22db5efe60fdc54551d5d4292359eb8e5f2b078b3a` | 6509 |
| [Blueprint/Audit-agentique/03-OPTIONS-ET-DECISIONS.md](../Audit-agentique/03-OPTIONS-ET-DECISIONS.md) | `366ae1b08286b4ade5b19469a200d16c2aaae6af4a94bf907bb3e34379205710` | 7442 |
| [Blueprint/Audit-transfert/00-RAPPORT-AUDIT.md](../Audit-transfert/00-RAPPORT-AUDIT.md) | `5bd17adaf8c9a9701b1bc0518492703bd8b1468feb84370eae648b2dff905254` | 12987 |
| [Blueprint/Audit-transfert/01-REGISTRE-INTEGRAL.md](../Audit-transfert/01-REGISTRE-INTEGRAL.md) | `5651a8d3648e63b3007796462f1fc3684c41ba1b92ae9f8da11f62b16d4774c1` | 85689 |
| [Blueprint/Audit-transfert/02-EVOLUTION-ET-DECISIONS.md](../Audit-transfert/02-EVOLUTION-ET-DECISIONS.md) | `411a507211ebdbb9f4874e8b21f9086b4b8d2870019100c11582027437ef16d8` | 10182 |
| [Blueprint/Audit-transfert/03-PLAN-NETTOYAGE.md](../Audit-transfert/03-PLAN-NETTOYAGE.md) | `bb1c5aeba8dacc051438ef9852734db51a8df31eaf08baf063babfec81abbd26` | 11784 |
| [Blueprint/Audit-transfert/04-INVENTAIRE-ARCHIVES.md](../Audit-transfert/04-INVENTAIRE-ARCHIVES.md) | `f8050df3e8d8604d76c51881ed2f5d4d333ec72576e0c1ade69f910005a49ddf` | 12627 |
| [Blueprint/Audit-transfert/05-JOURNAL-REVISION-PROMPTS.md](../Audit-transfert/05-JOURNAL-REVISION-PROMPTS.md) | `784c671cba0db01f076aae04da2a24d3385bfdb2573470daeb48b004f9286f1e` | 50666 |
| [Blueprint/Audit-transfert/06-ETAT-NETTOYAGE-ET-TRANSFERT.md](../Audit-transfert/06-ETAT-NETTOYAGE-ET-TRANSFERT.md) | `8fff5f228bfc0b0c5118ad812c22aa469e092ab8429b12065b4940419071a587` | 4128 |
| [Blueprint/Audit-transfert/07-PROMPT-TRANSFERT-EM-AUTH.md](../Audit-transfert/07-PROMPT-TRANSFERT-EM-AUTH.md) | `96ea74710e1a4e5bdeb68f0e4eeef962061298500a201fdb01645278277e66b5` | 36030 |
| [Blueprint/Audit-transfert/08-CHECKLIST-TRANSFERT.md](../Audit-transfert/08-CHECKLIST-TRANSFERT.md) | `47015f13fbda098c527e38a34f3136d1c2b52945793fcd3cd6ffdb8ee0f10732` | 4222 |
| [Blueprint/Audit-transfert/09-COMPTE-RENDU-FINAL.md](../Audit-transfert/09-COMPTE-RENDU-FINAL.md) | `856be70746ffe623ea168871739ff6d66bdbc9e54d5a61b4bb4296c6debad1a8` | 3396 |
| [Blueprint/Sprints/Sprint-01/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-01/PROMPTS-SOUS-SPRINTS.md) | `351a9ecc924e04532909f070d957189329e88fef0bf1c6cc3a49c84ce04fd940` | 5170 |
| [Blueprint/Sprints/Sprint-01/README.md](../Sprints/Sprint-01/README.md) | `d2a8ef11fa10c1da40d997366679c9813deb5d0f47bf3017d85b78cfd173609d` | 11153 |
| [Blueprint/Sprints/Sprint-01/SS-01-1-ETAT-ET-DECISIONS.md](../Sprints/Sprint-01/SS-01-1-ETAT-ET-DECISIONS.md) | `742216da8c35c0f73fdd5b16612df88c77ea81ad5922fe4f6a45738137f372b1` | 3156 |
| [Blueprint/Sprints/Sprint-01/SS-01-2-CAHIER-ET-COHERENCE.md](../Sprints/Sprint-01/SS-01-2-CAHIER-ET-COHERENCE.md) | `e9f669bb27b4efe9aefc8972b841960aec10101aa895d639047db33fa366e5bd` | 3282 |
| [Blueprint/Sprints/Sprint-01/SS-01-3-EXIGENCES-ET-VALIDATION.md](../Sprints/Sprint-01/SS-01-3-EXIGENCES-ET-VALIDATION.md) | `bcdd410163fa8d57cdad917751d4af7a2f234079d9ea9b04d16713068d3c9377` | 4038 |
| [Blueprint/Sprints/Sprint-01/SS-01-4-ARBITRAGE-ET-TRANSITION.md](../Sprints/Sprint-01/SS-01-4-ARBITRAGE-ET-TRANSITION.md) | `f839a09a9350eb85c0454710eceab70de5c735c0dda16cd93c7dde89863ed4a9` | 3917 |
| [Blueprint/Sprints/Sprint-02/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-02/PROMPTS-SOUS-SPRINTS.md) | `cf3dad1490548b791497a42f6fa8ec8d78ed32f9b2ae6c30e7779af12011e610` | 4909 |
| [Blueprint/Sprints/Sprint-02/README.md](../Sprints/Sprint-02/README.md) | `8d749e4c3a32ce2d60459d45f97e964fe6af0f2f5090dcf7f1f3d2fadf655459` | 10977 |
| [Blueprint/Sprints/Sprint-02/SS-02-1-CONTRAINTES-RESSOURCES.md](../Sprints/Sprint-02/SS-02-1-CONTRAINTES-RESSOURCES.md) | `1673c8e46c4ebd94d820a874993e756c9d9bb971dfa71a2cc88a7bbbc7ba87d1` | 3601 |
| [Blueprint/Sprints/Sprint-02/SS-02-2-DONNEES-FRONTIERES.md](../Sprints/Sprint-02/SS-02-2-DONNEES-FRONTIERES.md) | `49a0c92225801bc768c9bb70b1c201bb79723396652464505a43c0b74c6ff0dd` | 4170 |
| [Blueprint/Sprints/Sprint-02/SS-02-3-RISQUES-PREUVES.md](../Sprints/Sprint-02/SS-02-3-RISQUES-PREUVES.md) | `e3f5e0352705fe7ca960d770e7e75747bcb82631ba6906b1c53a700b78097836` | 4564 |
| [Blueprint/Sprints/Sprint-02/SS-02-4-ARBITRAGE-TRANSITION.md](../Sprints/Sprint-02/SS-02-4-ARBITRAGE-TRANSITION.md) | `ebe94018a48725548d0c06a2835718247da240fb44947efa4912891d9f5b853e` | 4225 |
| [Blueprint/Sprints/Sprint-03/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-03/PROMPTS-SOUS-SPRINTS.md) | `725eb93c427a7fc0b319c9b0be9bfc2f1467e80e784a50d77d74d5bdf6eeb15b` | 5802 |
| [Blueprint/Sprints/Sprint-03/README.md](../Sprints/Sprint-03/README.md) | `f0febda5725eb48384c4557125da39da23d5574c7ba5483c4bd8667f187ec18f` | 13534 |
| [Blueprint/Sprints/Sprint-03/SS-03-1-MANDAT-FAISABILITE.md](../Sprints/Sprint-03/SS-03-1-MANDAT-FAISABILITE.md) | `1565a5806b722b30f06bbb43e356347cfad6d9c06b93e0ca4df546a1e4b85e75` | 3199 |
| [Blueprint/Sprints/Sprint-03/SS-03-2-VERSIONS-DEPENDANCES.md](../Sprints/Sprint-03/SS-03-2-VERSIONS-DEPENDANCES.md) | `838cd08d22fa943a37cf4492864b0a91ea269fdbaddcc1085e22967510f8eb7f` | 3133 |
| [Blueprint/Sprints/Sprint-03/SS-03-3-TEST-FIRST-CI.md](../Sprints/Sprint-03/SS-03-3-TEST-FIRST-CI.md) | `afa1c0628503d1c56b5835a6410cd02f834e17f6061aebb60c1a48ca78bd9b4d` | 4645 |
| [Blueprint/Sprints/Sprint-03/SS-03-4-BANC-SYNTHETIQUE.md](../Sprints/Sprint-03/SS-03-4-BANC-SYNTHETIQUE.md) | `cfe40afbc24a30420e32630c9c1ab9e6c1661e9865006c53829af54cb3fc065c` | 3616 |
| [Blueprint/Sprints/Sprint-03/SS-03-5-BILAN-TRANSITION.md](../Sprints/Sprint-03/SS-03-5-BILAN-TRANSITION.md) | `261178fc537f8102c3e8cc3d1f34d03e65c82ef007dcdbb275592efec10ed7ff` | 3042 |
| [Blueprint/Sprints/Sprint-04/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-04/PROMPTS-SOUS-SPRINTS.md) | `5dd4580578aef867322c421abff50d7766ff5c763daed1698ea23d41ba3c55c3` | 5229 |
| [Blueprint/Sprints/Sprint-04/README.md](../Sprints/Sprint-04/README.md) | `79382992de8a2a10bb4439be83056d913fa057b53eae3d191c52ea6da9e2f309` | 13399 |
| [Blueprint/Sprints/Sprint-04/SS-04-1-MANDAT-PREREQUIS.md](../Sprints/Sprint-04/SS-04-1-MANDAT-PREREQUIS.md) | `324dab701041eff0ff0c4749df4e595858f4a1092d9f41dcd6e0ca274af3c338` | 2552 |
| [Blueprint/Sprints/Sprint-04/SS-04-2-CONTRAT-OIDC.md](../Sprints/Sprint-04/SS-04-2-CONTRAT-OIDC.md) | `98d8685dac46399766aee41851c2b024cf4f8b710415ea4a04d1e1a60fb57293` | 3224 |
| [Blueprint/Sprints/Sprint-04/SS-04-3-TEST-FIRST.md](../Sprints/Sprint-04/SS-04-3-TEST-FIRST.md) | `be5e60d71ffe238815c28b98e2bee3e45a46c2ea687a84896c69f24f6a5285ac` | 3839 |
| [Blueprint/Sprints/Sprint-04/SS-04-4-INTEGRATION-BFF.md](../Sprints/Sprint-04/SS-04-4-INTEGRATION-BFF.md) | `a72a617bb6ec057c12df811d6aaf08a0144c4c98ef1cd58c801e7f3658e1f0a7` | 3789 |
| [Blueprint/Sprints/Sprint-04/SS-04-5-BILAN-TRANSITION.md](../Sprints/Sprint-04/SS-04-5-BILAN-TRANSITION.md) | `7ae37fa97122ea0a52fb0fe0e889cc06ce1dec9495562ba1bd1f1761c37d16fc` | 2468 |
| [Blueprint/Sprints/Sprint-05/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-05/PROMPTS-SOUS-SPRINTS.md) | `82aa33c12722606757fccd6342b96963ce138ff4d0ea2877a349974238325971` | 5443 |
| [Blueprint/Sprints/Sprint-05/README.md](../Sprints/Sprint-05/README.md) | `26061cea27a698a508054ef575d83bd2093c563929a174edeebcc865f699fffa` | 14511 |
| [Blueprint/Sprints/Sprint-05/SS-05-1-MANDAT-PREREQUIS.md](../Sprints/Sprint-05/SS-05-1-MANDAT-PREREQUIS.md) | `9a5314c4cd04ceb9895d9afffc733bd515bc18c37160ab4fc71e5acfb29cfa6e` | 2325 |
| [Blueprint/Sprints/Sprint-05/SS-05-2-POLITIQUE-PARCOURS.md](../Sprints/Sprint-05/SS-05-2-POLITIQUE-PARCOURS.md) | `a1b1c162882c8d727759906dd91545aa55ba077416516d31fcbb80646992829e` | 3032 |
| [Blueprint/Sprints/Sprint-05/SS-05-3-TEST-FIRST.md](../Sprints/Sprint-05/SS-05-3-TEST-FIRST.md) | `999f5a787e5c8cdb53f973f4d22913a4ed8aeb3fa2df47ae884465731caecc02` | 3634 |
| [Blueprint/Sprints/Sprint-05/SS-05-4-ESSAIS-SYNTHETIQUES.md](../Sprints/Sprint-05/SS-05-4-ESSAIS-SYNTHETIQUES.md) | `443de8cb7a992cb82cbd518ad234edecf58574342eb58c1f6682e61c6a33a71b` | 3980 |
| [Blueprint/Sprints/Sprint-05/SS-05-5-BILAN-TRANSITION.md](../Sprints/Sprint-05/SS-05-5-BILAN-TRANSITION.md) | `64837afabbae836592be2ac7e31186a9546193486dab775b288c6f6af607e1de` | 2653 |
| [Blueprint/Sprints/Sprint-06/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-06/PROMPTS-SOUS-SPRINTS.md) | `f73051ac0e81aee1d0e51f27668f9bbe06f487385857b48f8d7b118a9dedeefa` | 5151 |
| [Blueprint/Sprints/Sprint-06/README.md](../Sprints/Sprint-06/README.md) | `41ccdf4fef9f5da967f3ce8403ef49f1012bdde29b6c0108ff6b040ca8a3710b` | 15123 |
| [Blueprint/Sprints/Sprint-06/SS-06-1-MANDAT-PREREQUIS.md](../Sprints/Sprint-06/SS-06-1-MANDAT-PREREQUIS.md) | `2330c0f5805d44ce07f8d75322060d9c1efd4517d75310cebcf78c40fdafda52` | 2673 |
| [Blueprint/Sprints/Sprint-06/SS-06-2-CONTRAT-MESURE.md](../Sprints/Sprint-06/SS-06-2-CONTRAT-MESURE.md) | `ee408798fdd2661805c7fdd611c22923bb48928966565a7f967ee064bbed22b2` | 3444 |
| [Blueprint/Sprints/Sprint-06/SS-06-3-TEST-FIRST.md](../Sprints/Sprint-06/SS-06-3-TEST-FIRST.md) | `7c47df851a201b16289f416fa0b4f299dedc6910c829f6b92cbd23f5c2268d42` | 3634 |
| [Blueprint/Sprints/Sprint-06/SS-06-4-ESSAIS-SYNTHETIQUES.md](../Sprints/Sprint-06/SS-06-4-ESSAIS-SYNTHETIQUES.md) | `3d3b9e2393f031f07e81b0255651a5bc1ddb87f56f61b0cfeae08ac10db1c57a` | 3903 |
| [Blueprint/Sprints/Sprint-06/SS-06-5-BILAN-TRANSITION.md](../Sprints/Sprint-06/SS-06-5-BILAN-TRANSITION.md) | `d147419d2c7ca86f5a829dc9047417ce1ac0bb596bafd9bd203638fa5692da0c` | 2673 |
| [Blueprint/Sprints/Sprint-07/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-07/PROMPTS-SOUS-SPRINTS.md) | `c7ba523fd9b5289d290504db49d5db6b4a5a3d6a70ce9ed5b2bd2fb60f337ea3` | 5330 |
| [Blueprint/Sprints/Sprint-07/README.md](../Sprints/Sprint-07/README.md) | `e18981028a2b4e6f96ed71b36a0f5a168310d1d905598e2624b5e62a4588c362` | 13503 |
| [Blueprint/Sprints/Sprint-07/SS-07-1-MANDAT-ETAT.md](../Sprints/Sprint-07/SS-07-1-MANDAT-ETAT.md) | `1cf95e3fe08aeaf4ca5712c3b6680e67cba12e30a7481e404244f7a6d2aa6961` | 2425 |
| [Blueprint/Sprints/Sprint-07/SS-07-2-DEPENDANCES-DURCISSEMENT.md](../Sprints/Sprint-07/SS-07-2-DEPENDANCES-DURCISSEMENT.md) | `1d61515e7667da8cf739189c30ffdd874735f78f202579deb8a148d7a799cf1f` | 2981 |
| [Blueprint/Sprints/Sprint-07/SS-07-3-TEST-FIRST-CI.md](../Sprints/Sprint-07/SS-07-3-TEST-FIRST-CI.md) | `4afd42549957c6060977dadb13e2430b9534d39954385f10c6bbbcf80bec21d5` | 3537 |
| [Blueprint/Sprints/Sprint-07/SS-07-4-CONTROLES-FORGE.md](../Sprints/Sprint-07/SS-07-4-CONTROLES-FORGE.md) | `d79dd90b590e7045a14a4b6171e24968ba194f5ea37ecfe4bcfb5c3df75c1456` | 3871 |
| [Blueprint/Sprints/Sprint-07/SS-07-5-BILAN-TRANSITION.md](../Sprints/Sprint-07/SS-07-5-BILAN-TRANSITION.md) | `7ddbd2df7acb2ea04cb2bab0fef61f55d6951891d4d142603af317cbad840cd4` | 2542 |
| [Blueprint/Sprints/Sprint-08/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-08/PROMPTS-SOUS-SPRINTS.md) | `68d8395551ee81e4285622702200b853d221f23b2545b07c4b7535c1bbd5c5e9` | 5324 |
| [Blueprint/Sprints/Sprint-08/README.md](../Sprints/Sprint-08/README.md) | `2474cfb1014f90e72b96d98d1430933bdf0ee8fc5a518efcb1ff7e59dfc9e0d3` | 16054 |
| [Blueprint/Sprints/Sprint-08/SS-08-1-MANDAT-PREREQUIS.md](../Sprints/Sprint-08/SS-08-1-MANDAT-PREREQUIS.md) | `df8f5d2e749d106c1648445a9f1aaa11b3426eb21df6f9437241ed104c9e9410` | 2606 |
| [Blueprint/Sprints/Sprint-08/SS-08-2-STRATEGIE-REPRISE.md](../Sprints/Sprint-08/SS-08-2-STRATEGIE-REPRISE.md) | `a770881a54e65f3658845ef4edb4611768d575d8166dd80dacf2c3585e84dd38` | 2889 |
| [Blueprint/Sprints/Sprint-08/SS-08-3-TEST-FIRST.md](../Sprints/Sprint-08/SS-08-3-TEST-FIRST.md) | `9758b0f7abc4823d04a6cda9ae827e379607ca4b36c3cc3b8913bab3b49f95d8` | 3701 |
| [Blueprint/Sprints/Sprint-08/SS-08-4-EXERCICES-SYNTHETIQUES.md](../Sprints/Sprint-08/SS-08-4-EXERCICES-SYNTHETIQUES.md) | `c0e6d1e05ca63faf9d958805b413c39a382c905640789330baf1ddf3dd42e078` | 3873 |
| [Blueprint/Sprints/Sprint-08/SS-08-5-BILAN-TRANSITION.md](../Sprints/Sprint-08/SS-08-5-BILAN-TRANSITION.md) | `4e1cdf666b968475e8360ef7dc28fc3985e04ad16b9ac7213a5a46a6365a0646` | 2509 |
| [Blueprint/Sprints/Sprint-09/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-09/PROMPTS-SOUS-SPRINTS.md) | `7fb07fef8f7940657014d9567179c49bfade3d98b37f598e93fcb377daa04ca4` | 5389 |
| [Blueprint/Sprints/Sprint-09/README.md](../Sprints/Sprint-09/README.md) | `1129f2a7b6517129a86292a39c285f62f3abb9dc02ea10a6626cce1b3e333aa6` | 15357 |
| [Blueprint/Sprints/Sprint-09/SS-09-1-MANDAT-PREREQUIS.md](../Sprints/Sprint-09/SS-09-1-MANDAT-PREREQUIS.md) | `45605cfda4e5304e01339e1937684b91c93066d1d11b0b24fe463979c80f2529` | 2450 |
| [Blueprint/Sprints/Sprint-09/SS-09-2-PERIMETRE-COUVERTURE.md](../Sprints/Sprint-09/SS-09-2-PERIMETRE-COUVERTURE.md) | `95cba12ec00324949ca7d178c73853e386c1e04422e885b69635c421baaddf28` | 2622 |
| [Blueprint/Sprints/Sprint-09/SS-09-3-TEST-FIRST-E2E.md](../Sprints/Sprint-09/SS-09-3-TEST-FIRST-E2E.md) | `fe38f27f1fdcd372152a1e2931328067aab502904bd4fc338ecba82c4ce384b8` | 3983 |
| [Blueprint/Sprints/Sprint-09/SS-09-4-ESSAIS-INTEGRES.md](../Sprints/Sprint-09/SS-09-4-ESSAIS-INTEGRES.md) | `c12d248b9603f586403a4f44b54e254f69738e76a4fccac381c6eee8bae37653` | 3766 |
| [Blueprint/Sprints/Sprint-09/SS-09-5-BILAN-TRANSITION.md](../Sprints/Sprint-09/SS-09-5-BILAN-TRANSITION.md) | `ca13eb2c0ca87ece0b5bc902f2857b221b76f29ebd5f8e168269dd0684744ad4` | 2594 |
| [Blueprint/Sprints/Sprint-10/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-10/PROMPTS-SOUS-SPRINTS.md) | `f7930301f2ede826dae98ab53ee8eb602554d2473fd042fdeb1addcae82450db` | 5321 |
| [Blueprint/Sprints/Sprint-10/README.md](../Sprints/Sprint-10/README.md) | `f546160a7ced0e42eaca8a86ed49ec52f3c810375deeef759d6f9f26f2316866` | 16221 |
| [Blueprint/Sprints/Sprint-10/SS-10-1-MANDAT-PREPARATION.md](../Sprints/Sprint-10/SS-10-1-MANDAT-PREPARATION.md) | `77e12a467b92443131fa309692893178a353e43532710e611cebddcbe5db9778` | 2505 |
| [Blueprint/Sprints/Sprint-10/SS-10-2-CAS-DONNEES.md](../Sprints/Sprint-10/SS-10-2-CAS-DONNEES.md) | `9a00d05fe559398ddd03d2973783d1d98294d934fcc4d51f07bca215d67060cc` | 2905 |
| [Blueprint/Sprints/Sprint-10/SS-10-3-TEST-FIRST-G3.md](../Sprints/Sprint-10/SS-10-3-TEST-FIRST-G3.md) | `b1b47671299afd0ff2a90a7675f3ab3fe446149e3e9aa68da6b006aaa1dd7efc` | 4150 |
| [Blueprint/Sprints/Sprint-10/SS-10-4-PILOTE-AUTORISE.md](../Sprints/Sprint-10/SS-10-4-PILOTE-AUTORISE.md) | `20e4ccb52aaea483f14c3fd3552d36e158e19c53cb50809d72362792e675914c` | 3793 |
| [Blueprint/Sprints/Sprint-10/SS-10-5-BILAN-TRANSITION.md](../Sprints/Sprint-10/SS-10-5-BILAN-TRANSITION.md) | `f62ae58c3a7f4effff9678163a449a3f2c6e7d244b2f54c09564d6412b703237` | 2508 |
| [Blueprint/Sprints/Sprint-11/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-11/PROMPTS-SOUS-SPRINTS.md) | `e94e485e44dfd27e2328b2d3dcec5e775f1fc55be5b3f18cdd7965e355fc9bfd` | 5147 |
| [Blueprint/Sprints/Sprint-11/README.md](../Sprints/Sprint-11/README.md) | `0b2500a5be613d7806f269630da0a55b3e31b48f98e0c0cf897cbd968eed7ae4` | 15262 |
| [Blueprint/Sprints/Sprint-11/SS-11-1-MANDAT-ETAT.md](../Sprints/Sprint-11/SS-11-1-MANDAT-ETAT.md) | `a843e73bf6ec9139e3377c28a82e404bd5f25752642d0db78ee3b6f52623fc73` | 2481 |
| [Blueprint/Sprints/Sprint-11/SS-11-2-ORGANISATION-SERVICE.md](../Sprints/Sprint-11/SS-11-2-ORGANISATION-SERVICE.md) | `44a73056c83f345413a6cff94eacc318e1f409392e99e9d97687485111e895a9` | 2564 |
| [Blueprint/Sprints/Sprint-11/SS-11-3-TEST-FIRST-RUNBOOKS.md](../Sprints/Sprint-11/SS-11-3-TEST-FIRST-RUNBOOKS.md) | `ff68f59c2c3a97eca02be936b1f612480bd578d613f87819bbb3c4eb4979e7c2` | 3845 |
| [Blueprint/Sprints/Sprint-11/SS-11-4-EXERCICES-CONTROLES.md](../Sprints/Sprint-11/SS-11-4-EXERCICES-CONTROLES.md) | `07476d161d4dbf80536f4aa64e789d8daba504cfac33f0c5bdfc92504c56b4b9` | 3833 |
| [Blueprint/Sprints/Sprint-11/SS-11-5-DECISION-TRANSITION.md](../Sprints/Sprint-11/SS-11-5-DECISION-TRANSITION.md) | `e711290ed5f5548bf4408c891c2be0d428d06ea60af71610851180db14da45a0` | 2592 |
| [Blueprint/Sprints/Sprint-12/PROMPTS-SOUS-SPRINTS.md](../Sprints/Sprint-12/PROMPTS-SOUS-SPRINTS.md) | `7dc13183422406a503a686ecb5f5800216e7bbef01ea9115019b99aa1e2e2d40` | 5513 |
| [Blueprint/Sprints/Sprint-12/README.md](../Sprints/Sprint-12/README.md) | `6701fa9af6d25cfd9d0b184789db52ffcdac4e7d8bbdeb1c61b6aad9a929a328` | 17583 |
| [Blueprint/Sprints/Sprint-12/SS-12-1-MANDAT-PERIMETRE.md](../Sprints/Sprint-12/SS-12-1-MANDAT-PERIMETRE.md) | `5243f9d7d2400a2881376ca9af0161816b74bfad7de426b7b0eaaae6b86a4044` | 2616 |
| [Blueprint/Sprints/Sprint-12/SS-12-2-OFFRE-ECONOMIE.md](../Sprints/Sprint-12/SS-12-2-OFFRE-ECONOMIE.md) | `29a99bb17f5843d3e26b1eeee64f0cd8b2fe532db7cbb6da95cdcbb9e2821009` | 2936 |
| [Blueprint/Sprints/Sprint-12/SS-12-3-CONTRATS-SECURITE.md](../Sprints/Sprint-12/SS-12-3-CONTRATS-SECURITE.md) | `4953d5359ede143e002b2beda5724ccd9b931c916a7c1199bbb76ebaa9ecc7f6` | 2989 |
| [Blueprint/Sprints/Sprint-12/SS-12-4-REVERSIBILITE-TESTS.md](../Sprints/Sprint-12/SS-12-4-REVERSIBILITE-TESTS.md) | `48e37df9cbdf86222fa77c5e88231ddfd8627fee53f4727e029dca2d14e67069` | 3828 |
| [Blueprint/Sprints/Sprint-12/SS-12-5-BILAN-G5.md](../Sprints/Sprint-12/SS-12-5-BILAN-G5.md) | `b9c412ea585e0f2e1c414ea4a4cc30afe62515af1aa0387a3a40d6f247cab551` | 2703 |
| [uploads/EM-Cloud-Secure_sources_recherche.md](../../uploads/EM-Cloud-Secure_sources_recherche.md) | `01d450f6b4e5bf113ef93b7476a3b801098480deaf378fd2a5acfa6d11843300` | 161767 |

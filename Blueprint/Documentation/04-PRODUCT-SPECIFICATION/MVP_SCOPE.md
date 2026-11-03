# P12 — Périmètre produit et MVP arbitrable
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Marché P02](../01-DISCOVERY/MARKET_AND_USE_CASES.md) · [Juridique P03](../01-DISCOVERY/LEGAL_ASSESSMENT.md) · [Menaces P04](../02-SECURITY-RESEARCH/THREAT_MODEL.md) · [Identités P06](../02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md) · [IAM P08](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md) · [Intégration P09](../03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md) · [Exploitation P10](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md) · [Coûts P11](../03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md) · [Hypothèses et métriques](PRODUCT_EVIDENCE_AND_METRICS.md) · [Bilan](../00-GOVERNANCE/P12_PHASE_REPORT.md).

## 1. Note de décision pour le directeur
**Proposition DEC-16 — RECOMMANDÉE, non approuvée :** examiner un premier service B2B d'authentification renforcée et de maîtrise du cycle d'accès, **pour une organisation et une application web interne intégrable**, avec accompagnement francophone et responsabilités explicites. Le service comprend connexion, authentification forte proportionnée, enrôlement et récupération encadrés, retrait effectif des accès sur les cibles concernées, journalisation, exploitation et support. Il peut s'appuyer sur l'IdP existant du client si c'est la meilleure option : EM AUTH n'a pas à devenir une nouvelle autorité d'identité dans tous les cas.

**Valeur attendue à vérifier :** une organisation pourrait réduire l'incertitude sur qui peut accéder à une application et rendre plus maîtrisables l'arrivée, la perte d'un facteur et le départ d'un collaborateur, sans charge d'exploitation disproportionnée. Ce n'est **pas** un gain mesuré, une preuve de demande ni une promesse de sécurité totale. Aucun client, segment, application, protocole, budget, équipe, délai ou solution n'est approuvé. P02 recommande comme hypothèse de recherche une PME structurée ou entreprise intermédiaire, non une exclusion des banques, administrations ou autres secteurs que le directeur envisage à terme.

**Arbitrage clé :** le MVP n'est pas une simple page de connexion ; si retrait, secours ou exploitation ne peuvent pas être sûrs, limiter le périmètre ou choisir l'existant plutôt que commercialiser une protection incomplète. Pour une application donnée, « une application » est un **maximum initial de périmètre pilote proposé**, pas une restriction définitive de la vision. La portée doit inclure ses points d'accès et API réellement concernés, pas seulement l'interface web. Si le cas le plus pertinent exige d'autres contraintes, réévaluer avant construction.

| Question du directeur | Réponse de travail, non validée |
|---|---|
| À qui et pour quoi ? | Organisation avec responsable identifiable et application intégrable ; employés et administrateurs ; mieux gérer accès et assistance. Besoins et consentement à payer non observés. |
| Que recevrait-elle ? | Solution/procédures sécurisées + intégration d'une application + documentation + accompagnement et support selon contrat. Une prestation de renforcement de l'existant peut être le meilleur produit. |
| Qu'est-ce qui ne serait pas promis ? | Remplacement des autorisations métier, protection complète des données/terminaux, authentification hors ligne, arrêt instantané de toutes les sessions, conformité automatique, 24/7 ou disponibilité chiffrée. |
| Pourquoi pas plus large ? | Intégrations, support, isolation et preuves sont coûteux et dépendent d'acteurs inconnus ; restreindre la surface métier sans repousser les contrôles critiques. |
| Quel arbitrage financier ? | TCO P11, exploitation P10, compétences et budget inconnus ; pas de devis ni date. Coût de licence nul n'est pas coût total nul. |
| Quand décider ? | Présenter ce scénario et ses alternatives au directeur avec le dossier complet ; accord de périmètre et budget avant engagement/implémentation, sans suspendre P13–P18 sous hypothèses. |

## 2. Origine des besoins et niveau de preuve
- **Confirmé comme orientation transmise**, non comme commande : plusieurs domaines applicatifs et segments dont PME, banques, grands groupes et administrations ; sécurité proportionnée et coût raisonnable ; ambition régionale et interopérabilité. Le directeur prévoit de gérer hébergement et coûts ; opérateur, fournisseur, budget et contrat restent inconnus.
- **Recherche documentaire :** P02–P11 établissent possibilités, menaces et contraintes à vérifier, non des besoins clients observés. Le guide GOV.UK conseille d'étudier besoins et contexte avant construction [P12-S01] ; ce n'est pas une obligation béninoise.
- **Contexte local :** l'ARCEP décrit pour la semaine du 15–21 août 2026 des indicateurs mobiles globalement conformes aux seuils réglementaires [P12-S04]. Cette agrégation et période ne prouvent ni bonne connexion de chaque site ni panne généralisée. Tester les équipements et réseaux du pilote. Le dictionnaire de l'enquête Banque mondiale 2024–2025 identifie notamment des variables sur interruptions Internet [P12-S05] ; aucun résultat statistique de cette enquête n'a été analysé ici. Pas de taille de marché ni demande IAM déduite.
- **Confiance faible** sur la demande, l'intensité de la douleur, l'intégrabilité réelle, l'acceptabilité et le consentement à payer ; aucun entretien, observation, accès client, expérimentation ou test n'a eu lieu. [Fiches d'hypothèses](PRODUCT_EVIDENCE_AND_METRICS.md) indiquent comment infirmer ces hypothèses.

## 3. Périmètre candidat et frontières
**Cas de référence fictif :** un propriétaire applicatif et un responsable de comptes souhaitent autoriser des collaborateurs identifiés à accéder à une seule application métier web. Une personne arrive, est enrôlée et se connecte ; elle perd son facteur ; plus tard, elle quitte l'organisation et son accès est retiré. Le directeur du client peut vérifier l'état de ces opérations et bénéficier d'un support convenu. Application, API, rôles, version et périmètre de protection doivent être inventoriés dans [la fiche P09](../03-TECHNOLOGY-RESEARCH/APPLICATION_PROFILE.md).

**Rôles à distinguer :** utilisateur final ; responsable métier qui approuve les droits ; administrateur d'identité distinct et identifié ; propriétaire de l'application/RP et des autorisations métier ; opérateur/support autorisé avec suppléant ; directeur/décideur et acteur juridiquement responsable à qualifier selon P03. Une même personne physique peut tenir plusieurs rôles uniquement si l'analyse de séparation et les contrôles le permettent ; aucune attribution réelle n'est supposée.

**Frontière de service :** intégration d'une application et de ses chemins/API inclus dans le périmètre convenu ; source d'identités et IdP existant ou candidat ; processus client de validation et retrait ; service de support et infrastructure nécessaires. Les autorisations fines de l'application restent à son propriétaire. Si un accès natif direct ou une API échappent au contrôle et ne peuvent être neutralisés ou sécurisés, le service ne peut pas être présenté comme protégeant cette application dans son ensemble.

## 4. Options produit et conditions d'invalidation
| Option | Valeur et avantage potentiel | Coût, sécurité, risque / conditions de rejet |
|---|---|---|
| **A — renforcement de l'existant et accompagnement** | Exploiter un IdP ou une protection déjà présente ; potentiellement moins de migration et dépendances. | Fonctions, licences, support et coûts évitables inconnus ; rejeter si MFA/gestion de retrait/connexion et contrôle applicatif ne peuvent satisfaire les critères. Si l'existant suffit, une couche EM supplémentaire n'est pas justifiée. |
| **B — service dédié pour une application** | Ajouter un IdP standard ou configuration dédiée avec accompagnement, contrôle et parcours complet ; socle recommandé sous conditions. | Exploitation, intégration, support, panne et concentration des risques ; besoin d'équipe, autorisations, contrats et test de bout en bout. Rejeter si cibles, ressources ou critères non satisfaits. |
| **C — passerelle pour application ancienne** | Peut rendre accessible un système non directement fédérable si périmètre techniquement maîtrisé. | Risque de contournement direct, protocole spécifique, session native et API ; refuser si accès direct ou identités injectées restent exploitables. Aucun contournement considéré acceptable sans preuve. |
| **D — plateforme multi-clients et multiples applications dès le lancement** | Potentiel de réutilisation et valeur élargie. | Multiplication des intégrations, isolation, vie privée et charge support ; coûts et équipe inconnus. Reporter le produit mutualisé tant qu'isolation et responsabilités ne sont pas démontrées ; une seule organisation ne rend pas l'isolation entre environnements inutile. |
| **E — maintien en l'état / pas de nouveau produit** | Évite dépenses et dépendance si le besoin n'existe pas ou que l'existant est satisfaisant. | Ne corrige pas les lacunes réellement constatées ; documenter risques du statu quo et leur propriétaire. C'est une décision rationnelle si amélioration non démontrée. |

Aucune option n'est automatiquement sûre, faisable ou moins chère. Évaluer P08 E01–E08, P09 et P10 DP-01–06, coûts P11 ; FAIL exclut la combinaison concernée, INCONNU empêche validation d'un pilote réel. Si application non intégrable, responsable absent, récupération non sûre, retrait non maîtrisable ou traitement non autorisé : **ne pas déployer ce scénario**, poursuivre autre scénario ou réduire les cibles promises.

## 5. Règles de priorisation
- **MUST / MVP indispensable** : nécessaire à la valeur minimale **ou** à la sécurité, au traitement autorisé et à l'exploitation sûre de cette valeur ; peut être réalisé via produit existant, configuration, procédure manuelle contrôlée ou prestation, avec preuve de responsabilité et d'efficacité. MUST ne signifie pas nécessairement développer une nouvelle fonction.
- **SHOULD / MVP élargi** : important après validation des besoins, mais peut être différé si une alternative **opérationnelle sûre** documentée satisfait tous les MUST, y compris charge et seuils fixés ; si pas d'alternative, devient MUST pour le cas.
- **COULD / ultérieur** : capacité optionnelle, seulement si valeur et coût justifiés ; ne remplace aucun contrôle essentiel.
- **LATER / vision ou hors scénario initial** : capacité non promise au lancement ; un contrôle rendu essentiel par le cas choisi **remonte** en MUST ou exclut le cas. Les classes ne sont ni des dates ni un engagement.

### 5.1 MUST : paquet minimal complet
| ID | Besoin et capacité minimale | Réalisation acceptable / condition d'acceptation | Risques / preuves proposées |
|---|---|---|---|
| M01 | **Cas, périmètre, autorité et droits** : propriétaire, application et chaque cible (interface, API, accès direct) identifiés ; mandat et source de référence. | Inventaire P09, acteur métier et opérateur nommés, règles d'attribution et réseau/chemins directs maîtrisés ; accès autorisé. | R73 ; INT09 et POC08 ; accès non contrôlé = échec. |
| M02 | **Identité individuelle et enrôlement** : créer ou lier après validation ; attribution minimale. | Source client vérifiée si adaptée, contrôle du rapprochement sans e-mail seul, protection du lien d'enrôlement, refus sans approbation ; identité et activation vérifiables. | R30–32 ; IT06 ; séparer identité et permissions métier. |
| M03 | **Authentification forte** adaptée à la criticité. | MFA résistante au phishing pour administrateurs et actions sensibles selon DEC-09 ; WebAuthn avec UV candidat si appareils compatibles ; méthode des autres usagers déterminée par risque. OTP n'est pas résistant au phishing ; une exception faible pour privilège n'est pas proposée par défaut. | R25–29 ; AMT ; non-validation ou impossibilité de facteur fort = pas de pilote sensible. |
| M04 | **Récupération et perte de facteur**, y compris cas d'urgence. | Procédure indépendante de preuve, approbation distincte/double contrôle pour reprise sensible, notification, retrait facteurs perdus et trace P06 ; accès de secours fort séparé. | R33–35 ; IT06 ; simple contrôle par e-mail ou support sans vérification insuffisant. |
| M05 | **Suspension / départ et fin d'accès** sur cibles promises. | Interdire nouvelle connexion, désactiver côté source/IdP et contrôler sessions RP/API selon P07 ; définir seuil par cible, mesurer de l'ordre jusqu'au dernier refus, identifier état inconnu. Un bouton logout ou HTTP 200 ne suffit pas. | R36–41 ; STT-03/04/09 ; tant qu'un accès reste indéterminé, pas de promesse de révocation globale. |
| M06 | **Autorisation et administration de moindre privilège** | Rôles EM explicités, comptes personnels distincts, vérification serveur des droits, approbation des opérations sensibles ; droits métier et propriétaires applicatifs séparés. | R19–24 ; TH/VT et INT09 ; identité valide n'autorise pas toute action. |
| M07 | **Intégration sûre et interopérable** | Un chemin qualifié selon P09, protection contre redirections et jetons invalides, contrôle des accès directs ; OIDC Code + PKCE S256 candidat seulement si compatible, SAML/autre si justifié. | R49–55 ; INT09, pas de protocole présumé. |
| M08 | **Sessions, appareils partagés et panne** | Cookies/sessions adaptés, fin de session locale et fédérée selon possibilités réelles, verrouillage et durée à convenir ; sur panne, message et refus sûr des actions sensibles si état non vérifiable ; pas de hors ligne présumé. | R36–41/R58 ; STT, DPT10 ; documenter ce que la déconnexion ne fait pas. |
| M09 | **Traçabilité et surveillance** | Événements d'accès, changements, échecs critiques, retrait, reprise, accès d'urgence ; accès restreint, horodatage et rétention à définir, collecte minimale ; ni mots de passe, codes ou jetons en clair. | R23/R60 ; VT, DPT10-07 ; tests sur données fictives. |
| M10 | **Données et obligations** | Finalités, catégories, acteur responsable/sous-traitant, lieux, accès, transfert, contrat, durée et démarches P03 déterminés avant données réelles ; aucune conformité automatique. | R15–18/R57 ; analyse P03 et preuve humaine applicable. |
| M11 | **Exploitation et continuité** | Responsable et suppléant, canaux et couverture convenus, accès autorisés, sauvegardes chiffrées isolées/hors ligne selon risque, restauration et réconciliation des retraits testées, sécurité correctifs ; objectifs RTO/RPO définis selon BIA. | R56–63 ; DPT10-01/05/06 ; pas de SLA implicite. |
| M12 | **Aide, inclusion et sécurité utilisable** | Français clair, canal humain identifié et approuvé, erreurs non révélatrices, support sûr, clavier/lecteur d'écran et mobile ; référence WCAG 2.2, tester 3.3.8 et parcours de récupération sans prétendre à une conformité globale. | R74 ; tests UX et [W3C P12-S03] ; ne pas bloquer gestionnaire de mots de passe/coller sans alternative appropriée. |
| M13 | **Réversibilité et coûts** | Inventaire des sorties, reprise des identifiants/droits, ré-enrôlement MFA si nécessaire, budget de support/migration, TCO P11, contrat ; actualiser prix et vulnérabilités. | R62/R71–72 ; DPT10-10 et STE11-12 ; aucun budget approuvé. |

**Critère général de non-report :** si l'un de ces résultats n'est pas obtenu de façon démontrable pour le cas retenu, le service n'est pas prêt au pilote réel ; une procédure manuelle contrôlée est acceptable seulement si responsable, délais acceptables, preuves, volume et disponibilité sont démontrés. L'absence de composant dédié ou d'automatisation ne supprime pas le résultat requis.

### 5.2 SHOULD : MVP élargi sous conditions
| ID | Capacité | Pourquoi différable / déclencheur MUST |
|---|---|---|
| S01 | Synchronisation automatisée d'identités (p. ex. SCIM), rapprochement et alertes de retard. | Un processus manuel contrôlé, fiable et mesuré peut satisfaire M02/M05 à petit volume ; si volume ou seuil de retrait rend le manuel insuffisant, automatisation ou changement de cas obligatoire. SCIM n'est pas présumé compatible. |
| S02 | Console dédiée pour approbations, rapports et export administrateur. | Un outil existant et procédures contrôlées peuvent satisfaire M01/M06/M09 ; si preuve, séparation ou réactivité insuffisantes, capacité équivalente devient MUST. |
| S03 | Tableaux de bord d'exploitation plus détaillés et alertes avancées. | Supervision et escalade minimales M09/M11 restent MUST ; si besoin de détection ne peut être couvert sans automatisation, cette dernière est MUST. |
| S04 | Deuxième application ou type de fédération supplémentaire. | Non nécessaire au premier cas ; si la sécurité d'une API ou d'une cible en périmètre en dépend, ce n'est pas une option et doit être traité avant pilote. |
| S05 | Personnalisation de marque, langues et parcours additionnels. | Français clair et accessibilité restent MUST ; ajouter selon besoins observés, coût et diversité des utilisateurs. |
| S06 | Auto-service supplémentaire de récupération. | La récupération sûre M04 est déjà obligatoire ; si un utilisateur ne peut récupérer sans ce mécanisme et qu'aucune assistance accessible sûre n'existe, revoir capacité ou écarter le cas. |

### 5.3 COULD — ultérieur
Connecteurs supplémentaires réutilisables, catalogue d'intégrations qualifiées, analyses de tendances agrégées et rapports avancés, automatisation additionnelle des workflows, localisation multilingue élargie, tableaux de bord de gestion étendus. Chaque ajout exige minimisation, isolation, revue de coût/risque et tests, notamment ceux pour privilèges et retrait. **Aucune IA de décision d'accès ou détection automatique n'est indispensable à ce MVP.**

### 5.4 LATER — vision et exclusions initiales
Mutualisation multi-organisations à grande échelle, marketplace de connecteurs, gouvernance IGA complète, PAM complet, IAM universel de toutes applications, auto-approvisionnement client et orchestration régionale ; mobile natif, fonctionnement hors ligne et haute disponibilité multi-région ne sont pas promis. Exclure de l'offre initiale toute garantie de protection de terminaux, sauvegarde de données métier, chiffrement métier ou DLP, prévention de toute fraude et conformité sectorielle automatique. Une banque ou administration **n'est pas interdite comme segment** ; si le cas exige ces capacités ou contrôles, ils deviennent MUST avant ce cas ou celui-ci est écarté.

## 6. Parcours et critères métier testables
| Parcours | Résultat attendu, y compris refus | Preuve / statut |
|---|---|---|
| P-A Qualification | Le propriétaire identifie chaque entrée de l'app/API et autorise l'intégration ; un accès contournable est neutralisé ou exclu explicitement de la promesse. | M01/M07, INT09 ; NON EXÉCUTÉ. |
| P-B Arrivée et authentification | Une identité approuvée est liée sans confusion, le facteur requis est enrôlé et l'utilisateur accède à la seule fonction autorisée. Tentative sans approbation ou avec identifiant erroné refusée. | M02/M03/M06, IT06 et AMT ; NON EXÉCUTÉ. |
| P-C Matériel partagé et départ de poste | La session du premier utilisateur ne permet pas au second d'accéder en son nom après fermeture/verrouillage selon politique ; informer des limites de la déconnexion. | M08 et STT ; NON EXÉCUTÉ. |
| P-D Perte ou remplacement facteur | L'assistance vérifie par canaux indépendants, obtient les accords prévus, révoque le facteur perdu, notifie et trace ; fraude ou preuve insuffisante refuse/escale. | M04, IT06 ; NON EXÉCUTÉ. |
| P-E Départ / retrait | Départ approuvé ; nouvelles connexions bloquées, sessions et cibles applicatives testées jusqu'au dernier refus dans un seuil **à fixer** ; cible non observée signalée INCONNU. | M05, STT-03/04/09 ; NON EXÉCUTÉ. |
| P-F Panne et reprise | Une interruption IdP/réseau ne provoque ni bypass ni abaissement général MFA ; restauration isolée réapplique retraits antérieurs à la réouverture. | M08/M11, DPT10 ; NON EXÉCUTÉ. |
| P-G Incident et contrôle | Opérateur désigné reçoit alerte, instruit selon contrat et P03, conserve preuve minimale sans secret et informe l'acteur compétent. | M09–M11 ; DPT10-07/08 ; NON EXÉCUTÉ. |
| P-H Sortie | Organisation peut récupérer données convenues, migrer accès et réenrôler facteurs non portables ; extinction et suppression selon contrat et droit. | M13, DPT10-10/STE11-12 ; NON EXÉCUTÉ. |

Les scénarios doivent être testés avec variantes réseau, appareil, refus et assistance, pas uniquement cas nominal. L'application garde son autorisation métier et EM ne révoque pas par magie des sessions hors contrôle. Le PRD/FRD P13 et tests P16 préciseront champs, états, erreurs, seuils et responsabilités sans considérer ces critères comme implémentés.

## 7. Mesure de la valeur et garde-fous
Un indicateur sans source, dénominateur et fréquence n'est pas une preuve. Aucun objectif chiffré ou bénéfice n'est encore fixé ; mesurer le point de départ et définir les seuils avec le client avant comparaison. **[Dictionnaire des métriques et protocole](PRODUCT_EVIDENCE_AND_METRICS.md)** :

| Mesure candidate | Définition courte / garde-fou |
|---|---|
| Taux de parcours de connexion aboutis | Sessions de test ou réelles autorisées atteignant la ressource / tentatives admissibles, par environnement et catégorie ; exclure erreurs d'identifiants attendues et compter mesures manquantes séparément. |
| Enrôlement effectif | Utilisateurs ciblés éligibles ayant enrôlé le facteur exigé / utilisateurs ciblés éligibles ; ventiler privilégiés ; absence de donnée ≠ non-enrôlé. |
| Temps de retrait par cible | Du moment de l'ordre autorisé à l'observation du dernier refus ; suivre chaque RP/API et cible inconnue, pas seulement le délai IdP. |
| Récupérations maîtrisées | Dossiers clôturés avec preuve de contrôle et résultat / dossiers de récupération clôturés ; suivre refus, délais et erreurs, sans stocker justificatifs superflus. |
| Adoption / utilité | Utilisateurs admissibles actifs sur période / utilisateurs admissibles ; données minimales, pas de suivi commercial non autorisé. Un fort usage ne prouve pas sécurité. |
| Charge et coût | Heures support et exploitation par période et TCO P11, y compris coût client et fournisseur ; comparer baseline et périmètre équivalent. |
| Incidents et couverture | Nombre d'incidents et défauts détectés, distinction exposition/temps ; zéro incident enregistré ne prouve ni zéro incident réel ni sécurité. |

## 8. Portes de décision et traçabilité
**Recherche documentaire :** P12 fournit scénario, alternatives et hiérarchie, mais approbation du directeur non obtenue. **Avant réalisation ou achat :** décision globale du directeur sur périmètre et budget, preuve de valeur et capacité technique, ressources, autorisations et choix techniques ; le dossier complet sera soumis en fin de programme. **Avant pilote avec données et accès réels :** accord du client et propriétaire applicatif, rôles contractuels, contrôle P03, sécurité et support, seuils, tests d'intégration/récupération/retrait, sauvegarde et procédures ; si non atteints, pas de pilote réel. Les recherches P13–P18 peuvent continuer sous hypothèses.

| Besoin → exigence | Risque | Parcours / composant | Test et critère |
|---|---|---|---|
| Accès réservé → M01/M06/M07 | R73/R49 ; accès direct ou privilège excessif | P-A/P-B, IdP/RP/API | INT09 et POC08 : accès non autorisé/refus et absence de contournement ; non exécutés. |
| MFA et perte → M03/M04 | R25–29/R33 ; phishing ou reprise abusive | P-B/P-D, facteur/support | AMT et IT06 : preuve de facteur fort et refus fraude ; non exécutés. |
| Départ → M05/M08 | R36–41 ; session survivante | P-C/P-E, IdP/RP/API | STT : dernier refus par cible dans seuil futur ; non exécutés. |
| Confidentialité et support → M09/M10 | R15–18/R23/R57 | P-G, logs et sous-traitants | VT/DPT10 et P03 : journal minimal, flux/mandats vérifiés ; non exécutés. |
| Reprise → M11/M13 | R59/R62 ; restauration d'anciens droits | P-F/P-H, sauvegarde/migration | DPT10 : restauration et retrait réconciliés avant ouverture ; non exécutés. |
| Utilisabilité et valeur → M12 + métriques | R74–76 ; exclusion ou investissement non utile | P-B/P-D, support humain | PRO12-01–08 : accès utilisable, mesure et charge ; non exécutés. |

L'analyse détaillée de sécurité reste dans P04–P07 et les normes citées sont des références ; aucun niveau NIST ni conformité WCAG/légale ne sont revendiqués. **Effort relatif M**, sans durée ni devis.

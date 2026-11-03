# Registre initial des risques
**Version :** 0.1 | **Statut :** RESEARCH | **Mise à jour :** 2026-10-28

Objectif : rendre visibles les risques et preuves ; dépendances : audit, recherche sécurité ; toutes les évaluations sont qualitatives et provisoires.

| ID | Risque / impact | Mesure proposée, non vérifiée | Preuve requise / résiduel |
|---|---|---|---|
| R01 | Intégration non disponible : MVP inutilisable | Inventaire et PoC autorisée | Rapport interop réel ; limites applicatives subsistent. |
| R02 | Récupération usurpée : prise de compte | Vérification indépendante, contrôle à deux pour opérations privilégiées, notification | Exercices support et tests de contournement ; fraude interne résiduelle. |
| R03 | Vol de session/jeton après connexion forte | Cookies protégés, limitation exposition et révocation adaptée | Tests contre rejeu, sessions applicatives ; jeton autonome peut rester valide jusqu’à expiration. |
| R04 | Indisponibilité du fournisseur : accès interrompus | Analyse de défaillance, restauration et accès d’urgence gouverné | Test de restauration et exercice ; coût et délais inconnus. |
| R05 | Fuite entre organisations si partage | Contexte organisation contrôlé côté serveur, tests négatifs | Tests de toutes les interfaces et journaux ; non applicable si dédié. |
| R06 | Données et transferts non conformes | Inventaire et revue juridique | Avis sur traitement réel ; aucune conformité établie. |
| R07 | Périmètre et coûts incontrôlés | Cas d’usage unique, chiffrage TCO | Devis et mesures ; marché non vérifié. |
| R08 | Configuration IdP permet contournement MFA | Enrôlement obligatoire et tests négatifs | Essai sans facteur, toute voie alternative et récupération ; pas de sécurité garantie par défaut. |

## Compléments P01

| ID | Risque / impact | Mesure proposée, non vérifiée | Preuve ou réexamen / résiduel |
|---|---|---|---|
| R09 | Confondre hypothèse de pilote et demande réelle ; produit mal orienté | Conserver alternatives et comparer en P02 | Sources marché et entretiens disponibles ; incertitude résiduelle sur adoption. |
| R10 | Traiter un domaine existant comme preuve que l’hébergement et l’exploitation sont financés ou opérationnels | Inventorier séparément domaine, DNS, hébergement, sécurité et dépenses en P10/P11 | Devis et périmètre de responsabilités ; risque de dépendances non recensées. |
| R11 | Confondre recommandation de travail et approbation, ou figer une option non vérifiée | Statuts explicites, réexamen lors des phases et revue globale | Décisions signées ou réponse explicite du directeur en fin de programme. |

## Compléments P02

| ID | Risque / impact | Mesure proposée, non vérifiée | Preuve requise / résiduel |
|---|---|---|---|
| R12 | IdP ou suite déjà payée couvre le besoin ; coût additionnel et complexité inutiles | Comparer protection native, support et coût marginal avant vente | Inventaire de licences et évaluation objective ; intérêt d’un produit supplémentaire non prouvé. |
| R13 | Assimiler abonnements Internet à des organisations acheteuses ou extrapoler vulnérabilités à toutes les PME | Employer unités et population d’origine et ne pas chiffrer le TAM sans données adéquates | Étude terrain et source statistique adaptée ; incertitude demeure. |
| R14 | Proxy, compte local ou session applicative contourne la protection centrale | Contrôler les accès directs et tester explicitement déconnexion et comptes locaux | Essai autorisé sur version réelle ; une PoC synthétique ne suffit pas. |

## Compléments P03
| ID | Risque et impact | Traitement proposé | Preuve / résiduel |
|---|---|---|---|
| R15 | Version consolidée ou décrets cryptologie/identification non trouvés ; obligations manquées | Veille juridique ciblée, obtention textes complets et avis local | Texte applicable et analyse signée ; incertitude jusqu'à obtention. |
| R16 | Accès distant, sous-traitants ou sauvegardes entraînent transfert non qualifié | Cartographie F01–F07, contrats, revue APDP avant flux | Pays, accès, formalités et autorisations établis ; localisation seule insuffisante. |
| R17 | Incident, données excessives ou erreurs de rôles entraînent atteinte aux droits | Minimisation, contrats, processus notification sans délai et tests | Registre réel, avis, procédures et tests ; aucun réalisé. |
| R18 | Jeux supposés synthétiques contiennent des données ou logs personnels réels | Générer données fictives et contrôler opérateurs, IP et télémétrie | Vérification effective de l'environnement ; ne pas présumer anonymat. |


## Compléments P04
| ID | Risque / impact | Contrôle candidat / références | Preuve et résiduel |
|---|---|---|---|
| R19 | AiTM et vol de session contournent MFA relayable ; prise de compte | Méthode résistante au phishing et protection des sessions, TH01/03 | VT01/03 non exécutés ; malware et secours faible subsistent. |
| R20 | Support ou récupération permet ajout d'un facteur et élévation | Vérification indépendante, limitation de droits et audit, TH02/07/18 | VT02/07/18 non exécutés ; collusion possible. |
| R21 | Désactivation IdP n'invalide pas sessions et jetons applicatifs | Contrôles par ressource et mesure du délai, TH03/09 | VT03/09 non exécutés ; seuil et propriétaires inconnus. |
| R22 | Panne, verrouillage abusif ou journalisation rend service indisponible | Anti-abus proportionné, stratégie de panne et reprise, TH10/11/20 | VT10/11/20 non exécutés ; connectivité et capacité inconnues. |
| R23 | Fédération, accès local, autorisation métier ou isolation laissent un contournement | Validation d'intégration, tests négatifs et serveur, TH04–06/08/19 | VT04–06/08/19 non exécutés ; protocoles et architecture inconnus. |
| R24 | Domaine, pipeline, secrets ou sauvegardes compromis ont un impact systémique | Protection des accès et clés, intégrité, restauration et traçabilité, TH12/15–17 | VT12/15–17 non exécutés ; opérateurs et actifs inconnus. |


## Compléments P05
| ID | Risque / impact | Contrôle candidat / références | Preuve et résiduel |
|---|---|---|---|
| R25 | Authentificateur sans UV pris à tort pour MFA ; protection insuffisante | Exiger et vérifier UV ou second facteur distinct, AUTH-01 | AMT-02 non exécuté ; méthode réelle et politique inconnues. |
| R26 | Compromission du compte de synchronisation ou duplication de passkey | Qualifier fournisseur, gérer comptes et prévoir moyen indépendant, AUTH-03 | Inventaire et essais AMT-07/08 non exécutés ; copies et reprise du fournisseur non maîtrisées. |
| R27 | Perte de facteur ou incompatibilité du parc exclut des utilisateurs ou incite au contournement | Inventaire, accessoires, reprise et accessibilité, AUTH-03/04 | AMT-04/05/12/14 non exécutés ; matériel et coût inconnus. |
| R28 | Voie TOTP, SMS, e-mail ou support dégrade silencieusement résistance au phishing | Énumérer toutes voies et exceptions, MFA forte pour privilèges, AUTH-01/02 | AMT-08/09 non exécutés ; aucune exception acceptée. |
| R29 | Mauvaise gestion du secret TOTP, des horloges ou d'une PKI | Protection des seeds et vérification des certificats, AUTH-05 | AMT-06/11/13 non exécutés ; solutions concrètes inconnues. |


## Compléments P06
| ID | Risque / impact | Traitement candidat | Preuve et résiduel |
|---|---|---|---|
| R30 | Usurpation du salarié ou agent support entraîne réenrôlement malveillant | Preuves indépendantes et double approbateur sensible, IDL-03 | IT06-04–07 non exécutés ; collusion et source compromise restent possibles. |
| R31 | Identité source ambiguë, réemploi d'e-mail ou doublon associe mauvais compte | ID stable, résolution de conflit et validation client, IDL-01 | IT06-02/18 non exécutés ; source et autorité inconnues. |
| R32 | Synchronisation obsolète réactive compte désactivé ou laisse droits actifs | Versionnement si disponible, réconciliation, traitement des échecs, IDL-04/07 | IT06-09/13/14 non exécutés ; délais IdP et application inconnus. |
| R33 | Défaillance ou abus de secours privilégié entraîne verrouillage ou contournement MFA | Chemin séparé fortement authentifié, contrôle et alerte, IDL-05 | IT06-10/11 non exécutés ; indépendance technique non prouvée. |
| R34 | Processus de vérification collecte pièces, biométrie ou informations inutiles | Minimisation et portes P03, stockage et suppression définis, IDL-06 | Aucune qualification du traitement réel ni avis local ; IT06-12 non exécuté. |
| R35 | Contrôle à deux indisponible en petite équipe entraîne blocage ou validation de complaisance | Remplaçants ou tiers indépendant préautorisés ; alternative accessible | Aucun acteur ou contrat identifié ; IT06-05/11/15 non exécutés. |


## Compléments P07
| ID | Risque / impact | Contrôle candidat | Preuve / résiduel |
|---|---|---|---|
| R36 | Session IdP terminée mais session RP active ou renouvelée silencieusement | Contrôle RP et preuve fraîche, ST-01/03 | STT-02/06/11 non exécutés ; intégration inconnue. |
| R37 | Jeton autonome ou cache conserve accès après départ/révocation | Borne explicite, contrôle d'état si nécessaire et mesure par ressource, ST-02 | STT-03/04/10 non exécutés ; fenêtre potentiellement inconnue pendant panne. |
| R38 | Refresh volé/rejoué ou course crée nouveau jeton après retrait | Rotation ou liaison selon client, limites et détection, ST-04 | STT-08/09 non exécutés ; comportement des fournisseurs inconnu. |
| R39 | Réponse de logout/revocation reçue assimilée à retrait global | Confirmation et réconciliation des cibles, ST-02/05 | STT-09/11/15 non exécutés ; pas de garantie globale. |
| R40 | Jeton d'un autre type ou émetteur, ou clé altérée, accepté | Validation par profil, audience, signature et rotation, ST-03/06 | STT-05/07/13/15 non exécutés ; bibliothèques et protocoles inconnus. |
| R41 | Limites trop courtes ou vérification en ligne systématique aggravent indisponibilité | Mesures, politique de panne et arbitrage client, ST-05 | STT-10/11 non exécutés ; pas de SLO ni évaluation UX. |


## Compléments P08
| ID | Risque et effet | Réponse recommandée | Preuve / état |
|---|---|---|---|
| R42 | IdP central compromis amplifie impact sur applications | Administrations séparées, MFA P05, comptes urgence, limiter confiance | E02, POC08-02 ; NON EXÉCUTÉ. |
| R43 | Chaîne d'identité hybride retarde révocation et confusion comptes | Mapper identité stable, tests P07 par chemin et réconciliation | E03, POC08-03 ; NON EXÉCUTÉ. |
| R44 | Passerelle contournée ou identité forgée | Fermer direct, nettoyer en-têtes, droits métier côté appli | E01/04, POC08-04/09 ; NON EXÉCUTÉ. |
| R45 | Exploitation ou sauvegarde incomplète conduit à panne prolongée ou réactivation de droits | Responsable, sauvegarde complète et test de restauration isolée | E05, POC08-05/06 ; NON EXÉCUTÉ. |
| R46 | SaaS ou hébergeur traite identité hors périmètre autorisé | Contrats, flux, transferts et conformité P03 | E06, POC08-07 ; NON EXÉCUTÉ. |
| R47 | Licence, édition, coût ou conditions de sortie incompatibles | Analyse versionnée, contrat et TCO complet | E07, POC08-08/10 ; NON EXÉCUTÉ. |
| R48 | Migration casse identifiants, MFA ou rétablit des droits obsolètes | Rapprochement, ré-enrôlement contrôlé, bascule et rollback | E07/08, POC08-08 ; NON EXÉCUTÉ. |


## Compléments P09
| ID | Risque / impact | Réponse candidate | Preuve et limite |
|---|---|---|---|
| R49 | Confusion d'émetteur, callback, identité ou code crée session mal attribuée | PKCE, état, issuer fiable, liaison `(iss, sub)` | IN-01, INT09-01–04 NON EXÉCUTÉS. |
| R50 | ID token, audience erronée ou authentification seule accordent accès métier | Validation de type/audience, contrôle applicatif de droits | IN-02, INT09-05/06 NON EXÉCUTÉS. |
| R51 | XML wrapping, rejeu ou assertion mal destinée usurpe un compte SP | Parser sécurisé, signature sur contenu utilisé, profil SAML et anti-rejeu | IN-03, INT09-07/08 NON EXÉCUTÉS. |
| R52 | Proxy contourné ou en-têtes forgés | Réseau fermé, nettoyage d'en-têtes, inventaire des routes | IN-04, INT09-09 NON EXÉCUTÉ. |
| R53 | Sync ou SCIM annonce retrait sans supprimer l'accès et les sessions | Réconciliation et mesure sur chaque RP/API | IN-05, INT09-10/11 NON EXÉCUTÉS. |
| R54 | Panne discovery/clé/introspection conduit à contournement ou blocage | Échec sûr, cache et rotation gouvernés, alertes | IN-06, INT09-12/13 NON EXÉCUTÉS. |
| R55 | Parc non compatible ou preuve MFA ancienne acceptée | Inventaire parc, authenticité et fraîcheur P05/P07, tests | IN-07, INT09-14–16 NON EXÉCUTÉS. |


## Compléments P10
| ID | Risque / impact | Contrôle candidat | État et preuve |
|---|---|---|---|
| R56 | Absence d'opérateur ou relais durant incident | RACI par couche, accord de service et suppléants | DEP-01 / DPT10-01 NON EXÉCUTÉ ; acteurs inconnus. |
| R57 | Sauvegardes ou support créent accès ou transferts non autorisés | Cartographie des flux, contrats et portes P03 | DEP-02 / DPT10-02 NON EXÉCUTÉ ; pays et tiers inconnus. |
| R58 | Panne réseau, IdP ou MFA bloque métier ou pousse à contourner sécurité | Politique de panne et secours fort indépendant, BIA | DEP-03 / DPT10-03/04 NON EXÉCUTÉS. |
| R59 | Restauration périmée ressuscite comptes, sessions et rôles révoqués | Copies protégées, réconciliation avant réouverture, tests et RPO | DEP-04 / DPT10-05/06 NON EXÉCUTÉS. |
| R60 | Absence de logs, surveillance ou canal d'escalade masque incident | Alertes sur chaîne et perte de visibilité, procédures P03 | DEP-05 / DPT10-07/08 NON EXÉCUTÉS. |
| R61 | Changement/rollback non coordonné rétablit droits ou perd des écritures | Plan de changement, validation, réconciliation et rollback testés | DEP-06 / DPT10-09 NON EXÉCUTÉ. |
| R62 | Dépendance fournisseur ou absence export des facteurs empêche sortie | Clauses, inventaire, migration et ré-enrôlement | DEP-06 / DPT10-10 NON EXÉCUTÉ. |
| R63 | Prix, RTO/RPO, disponibilité ou astreinte annoncés sans preuve | TCO complet et objectifs fondés sur BIA/mesure/contrat | DEP-07 / DPT10-11/12 NON EXÉCUTÉS. |


## Compléments P11
| ID | Risque / impact | Réduction proposée | État / preuve |
|---|---|---|---|
| R64 | Coûts incomparables ou omis donnent fausse économie | Périmètre identique, coûts complets et évitables | STK-01 / STE11-01 NON EXÉCUTÉ. |
| R65 | Licence ou branche EOL non compatible / service impossible | Inventaire licence transitive, droits, support et calendrier de migration | STK-02 / STE11-02 NON EXÉCUTÉ. |
| R66 | XSS/CSRF, vol de session ou token navigateur | BFF conditionnel, cookies sûrs, CSP, tests et droits | STK-03 / STE11-03/04 NON EXÉCUTÉS. |
| R67 | Protocole ou révocation entre composants non effectifs | Portes P08/P09, test des cibles P07 | STK-04 / STE11-05 NON EXÉCUTÉ. |
| R68 | Base, secrets ou reprise dépendants d'un acteur sans compétence | Opérateur, sauvegarde et restauration P10 | STK-05 / STE11-06 NON EXÉCUTÉ. |
| R69 | Secret ou pipeline compromis compromet toutes les instances | Moindre privilège, identité courte, isolation, revue et rotation | STK-06 / STE11-07/08 NON EXÉCUTÉS. |
| R70 | Vulnérabilité exploitée non corrigée ou correctif incompatible | Inventaire, veille éditeur/KEV, évaluation, correctifs et exceptions bornées | STK-07 / STE11-09 NON EXÉCUTÉ. |
| R71 | Prix, quotas, charges humaines, taxes et sortie oubliés | Modèle TCO, devis datés et budget validé | STK-08 / STE11-10/11 NON EXÉCUTÉS. |
| R72 | Verrouillage fournisseur, pertes de droits ou facteurs lors de migration | Export contractuel et ré-enrôlement testé P06/P10 | STK-09 / STE11-12 NON EXÉCUTÉ. |


## Compléments P12
| ID | Risque / impact | Réduction proposée | État / preuve |
|---|---|---|---|
| R73 | MVP présenté comme protection complète malgré accès directs, API ou droits métier hors maîtrise | Inventaire du périmètre, propriétaire, contrôle chemins et promesse limitée | M01/M07 / PRO12-01 NON EXÉCUTÉ. |
| R74 | Facteur ou assistance inaccessible ou inadapté aux appareils et utilisateurs | Parcours accessibles et assistance sûre, essais sur diversité d'appareils | M12 / PRO12-03/06 NON EXÉCUTÉS. |
| R75 | Segment, besoin ou disposition à payer supposés ; investissement sans valeur | Hypothèses réfutables, recherche terrain, comparaison de l'existant | H12-01/07 / PRO12-07 NON EXÉCUTÉ ; aucun entretien. |
| R76 | Processus manuel de retrait/reprise insuffisant en volume ou délai | Responsable, délai mesuré, contrôle et automatisation si alternative insuffisante | M04/M05 / PRO12-04/05 NON EXÉCUTÉS. |
| R77 | Périmètre MVP recommandé interprété à tort comme approbation directeur ou obligation de nouvelle stack | Statuts explicites, alternatives et revue globale | DEC-16 RECOMMANDÉ, validation absente. |


## Compléments P13
| ID | Risque / impact | Traitement candidat | État |
|---|---|---|---|
| R78 | Exigences proposées interprétées comme validées ou observations terrain | Statut PROPOSED, DEC-17 recommandé et revue finale | Aucun accord directeur ou test. |
| R79 | Seuils, acteur ou frontière manquants rendent une recette ambiguë | Critères et paramètres à définir, INCONNU si preuve absente | REQ-13-12/28/29, T13 NON EXÉCUTÉS. |
| R80 | Différence entre exigences EM et obligations d’un RP/fournisseur tiers | Responsabilités par couche, mandat et accord contractuel | REQ-13-01/14/24/28, T13 NON EXÉCUTÉS. |
| R81 | Validation nominale cache contournement ou défaillance | Cas négatifs par exigence et tests de bout en bout | T13-01–36 NON EXÉCUTÉS. |


## Compléments P14
| ID | Risque / impact | Contrôle candidat | État |
|---|---|---|---|
| R82 | Parcours ou fenêtre IdP/native inaccessible, non modifiable par EM | Tester toute la chaîne et contractualiser corrections / alternative sûre | UXT14-13–18 NON EXÉCUTÉS. |
| R83 | UI annonce succès ou échec injustifié après coupure et provoque doublon ou perte d’accès | État inconnu, vérification autorisée et anti-doublon côté service | UXT14-10/11 NON EXÉCUTÉS. |
| R84 | Enrôlement ou passkey sur poste partagé utilisable par une autre personne | Moyen personnel, éducation et test réel ; pas de stockage local par défaut | UXT14-08/18 NON EXÉCUTÉS. |
| R85 | Messages et récupération révèlent comptes ou facilitent ingénierie sociale | Messages génériques, tests réponses/temps, support et double contrôle | UXT14-05/06/12 NON EXÉCUTÉS. |
| R86 | Accessibilité invoquée pour affaiblir MFA privilégiée ou appliquer automatiquement exception WCAG | Alternative d’assurance appropriée, audit et exclusion du cas si non faisable | UXT14-03/16/18 NON EXÉCUTÉS. |


## Compléments P15
| ID | Risque / impact | Contrôle candidat | État |
|---|---|---|---|
| R87 | Double effet ou retrait caché après réponse perdue, crash ou purge du registre | Déduplication transactionnelle locale, vérification distante, statut INCONNU et escalade | AT15-13–15 NON EXÉCUTÉS ; unicité distante non garantie. |
| R88 | SSRF, configuration ou réponse de tiers malveillante | Endpoints approuvés, contrôles URI/DNS/egress et identité de service, tests | AT15-20 NON EXÉCUTÉ. |
| R89 | Fuite entre organisations si mutualisation future | Choix d’isolation et contrôles transversaux, tests croisés | Multi-tenant non retenu ; isolation non prouvée. |
| R90 | Mauvais mapping source ou `(issuer, subject)` à migration | Qualification source, identifiant stable, revue collisions, pas fusion e-mail | AT15-02 NON EXÉCUTÉ. |
| R91 | Contrats conceptuels pris pour API existante ou fournisseur conforme | Statut explicite, profils et OpenAPI après qualification, preuves versions réelles | Aucun endpoint ni implémentation vérifié. |


## Compléments P16
| ID | Risque / impact | Traitement candidat | État |
|---|---|---|---|
| R92 | Pipeline privilégié exécute code ou artefact non fiable et expose secrets ou modifie livraison | Isolation, runner sans secrets, reconstruction de source approuvée, moindre privilège et revue | Aucun pipeline ni test de séparation exécuté. |
| R93 | Contrôles désactivés, faux positifs mal clos ou preuve d’une autre version considérée comme PASS | Matrice versionnée, preuve par digest, statuts explicites et revue indépendante | Aucune campagne exécutée. |
| R94 | Faux sentiment de sécurité d’un scan, SBOM, provenance ou couverture | Tests négatifs et revue humaine, versions, périmètre et limites ; vérification d’intégrité | Aucun scan ni audit. |
| R95 | Environnement ou composants tiers non représentatifs entraînent échec d’interop ou risque réel | Tests autorisés avec versions/configurations/cibles réelles et preuves par cible | Compatibilité INCONNUE. |
| R96 | Ressources ou compétences insuffisantes pour corriger et exploiter CI / anomalies | Modéliser coûts, responsabilités, charge de tri et relais ; pas d’abandon de sécurité essentielle | Budget et équipe inconnus. |


## Compléments P17
| ID | Risque | Contrôle candidat | État |
|---|---|---|---|
| R97 | Pas d’opérateur ou suppléant disponible et mandaté, incident non traité | Contrat de couverture, relais, canal indépendant et exercice | OP17-01 NON EXÉCUTÉ ; effectifs inconnus. |
| R98 | Restauration ressuscite droits, facteurs ou sessions retirés | Réconciliation externe des événements post-snapshot et refus par cible avant réouverture | OP17-09/10 NON EXÉCUTÉS. |
| R99 | Compromission de clé ou secret maintient accès via caches et consommateurs | Révocation côté émetteur, réévaluation de clés, sessions et cibles ; récupération des données chiffrées | OP17-13/14 NON EXÉCUTÉS. |
| R100 | Engagement de service ou budget établi sans données et dépendances | SLI/SLO et TCO paramétrés, objectifs convenus et mesures observées | Aucun seuil, budget ni mesure. |
| R101 | Mauvaise interprétation des obligations de notification béninoises | Signalement immédiat au rôle compétent, vérification texte actuel, APDP et conseil ; ne pas déduire 72h | Source APDP P17 disponible seulement par extraits ; avis juridique absent. |


## Compléments P18
| ID | Risque / impact | Traitement candidat | État |
|---|---|---|---|
| R102 | Identifiants de risque existants associés au mauvais scénario, conclusions de traçabilité trompeuses | Relecture sémantique du registre et correction des matrices ciblées ; requalifier tout lien à la variante réelle | Correction documentaire P18, revue globale non exhaustive. |
| R103 | Dossier ou feu vert documentaire confondu avec sécurité prouvée ou autorisation de mise en service | Verdict par étape, décisions et preuves distinctes, validation avant pilote et production | BLOCKED pour MVP cible et pilote ; aucun test exécuté. |
| R104 | Stratégie construite sans preuve de valeur, cas ou ressources | Décision globale, recherche terrain, comparaison existant et TCO avant engagement | Valeur, budget et client inconnus. |


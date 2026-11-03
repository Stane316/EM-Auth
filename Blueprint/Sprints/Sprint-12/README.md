# Sprint 12 — Offre, réversibilité et décision de commercialisation G5

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
[Roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Gouvernance](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md) · [Sprint 11](../Sprint-11/README.md) · [Cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier prépare une décision, sans constituer une offre ferme ni lancer la commercialisation. Aucun client, coût réel, prix, contrat, audit, assurance, accord juridique ou résultat de test n'est établi par sa rédaction.

## 1. Objectif et résultat attendu

Construire, pour un périmètre explicitement choisi, un dossier de décision sur l'offre EM AUTH : service et intégration accompagnée, responsabilités, coût complet, scénarios tarifaires, contrats et traitement de données, sécurité, support, sortie et réenrôlement. Prévoir les tests de réversibilité et les revues juridiques et de sécurité nécessaires à **G5/J5**.

Ce travail peut commencer **documentairement** avec des hypothèses fictives. L'essai technique, l'accès à une application ou à des données, la consultation de tiers au nom du projet, l'engagement commercial et les dépenses exigent chacun le mandat et les conditions appropriés. Une décision G5, si elle intervient, ne remplace pas les accords, exigences légales et autorisations propres à chaque vente et traitement.

## 2. État initial et frontières

| Élément | État connu et conséquence |
|---|---|
| Roadmap | Validée par l'utilisateur ; elle ne vaut pas financement, signature ou autorisation d'exploitation/commercialisation. Les anciens en-têtes de source reflètent leur statut historique. |
| Cahier | Version adaptée soumise, non réputée approuvée ; exigences et scénarios restent candidats. |
| S01 à S11 | Plans rédigés ; exécution, revue indépendante, pilote et exploitation non attestés. Chercher leurs preuves sans présumer qu'elles existent. |
| G0 | Condition documentaire pour la rédaction satisfaite : roadmap validée et modèle reçu. Les autres portes ne sont pas présumées franchies. |
| G3/J3 | Pilote réel avec organisation et application identifiées, autorisations et responsabilités prouvées ; aucun pilote n'est supposé réalisé. |
| G4/J4 | Exploitation conditionnée notamment à la reprise et aux incidents exercés, objectifs convenus, opérateurs et budget. Non attestée à ce jour. |
| G5/J5 | Offre, prix, contrats, traitement, sécurité et assistance évalués et approuvés par les responsables compétents. **NON DÉMONTRÉE** ; pas de commercialisation automatique. |

P18 reste historiquement BLOCKED pour la construction cible et le pilote. Une préparation commerciale sur papier ne prouve ni G3, ni G4, ni aptitude à servir une organisation réelle ; aucune porte ne peut être déduite d'une autre.

## 3. Périmètre, hypothèses et exclusions

**Inclus :** segmentation et cas d'usage proposés, périmètre de service et intégration, limites et responsabilités, comparaison économique et tarifaire, exigences juridiques et contractuelles à soumettre à conseil, scénarios de sortie/réenrôlement, revue de sécurité indépendante à organiser, registre de risques et dossier de décision G5.

**Scénario de travail non décidé :** organisation et application web interne fictives, accompagnement à l'intégration ; autres segments (PME, banques, administration, ERP, messagerie, RH, éducation) sont des pistes, pas des marchés validés. Ni multitenancy universelle ni conformité sectorielle ne sont démontrées. Pas de nom de client, domaine public, hébergeur, budget, volume, prix ou pays d'hébergement inventés.

**Exclus sans mandat séparé :** prospection au nom du projet, promesse de prix ou de couverture, engagement, signature, achat, publication d'offre, création d'infrastructure ou compte, accès client, traitement de données personnelles ou transfert. Les revues et avis sont à solliciter par les responsables autorisés ; le plan ne les remplace pas.

## 4. Sous-sprints et estimation

| Ordre | Sous-sprint | Résultat prévu | Agent | Humain actif | Dépendance |
|---|---|---|---:|---:|---|
| 12.1 | [Mandat, preuves et périmètre](SS-12-1-MANDAT-PERIMETRE.md) | État des portes et hypothèses de l'offre. | 3 h | 1 h | Documentation disponible ; mandats spécifiques avant actions. |
| 12.2 | [Offre, responsabilités et économie](SS-12-2-OFFRE-ECONOMIE.md) | Périmètre, TCO, scénarios tarifaires et hypothèses. | 3 h | 2 h | 12.1 ; données et devis à vérifier. |
| 12.3 | [Contrats, données et sécurité](SS-12-3-CONTRATS-SECURITE.md) | Liste de contrôle contractuelle/juridique et revue de sécurité indépendante à diligenter. | 3 h | 2 h | 12.1–12.2 ; avis et mandats requis. |
| 12.4 | [Tests-first et réversibilité](SS-12-4-REVERSIBILITE-TESTS.md) | Tests de sortie, export, désactivation et réenrôlement, sous autorisation. | 3 h | 2 h | Exigences et périmètre ; environnement synthétique autorisé. |
| 12.5 | [Bilan et décision G5](SS-12-5-BILAN-G5.md) | Dossier, risques, arbitrages et clôture conditionnelle de la roadmap. | 2 h | 1 h | Résultats et avis effectivement disponibles. |
| **Total** | | **Plan S12** | **14 h** | **8 h** | **22 h**, soit **5,5 jours d'effort théorique à 4 h/jour**. |

**Durée indicative : 2–3 semaines calendaires plus attentes**, notamment devis, avis juridiques et sécurité, décisions et disponibilité des responsables. Heures agent et humaines sont des estimations distinctes, pas du temps effectivement consommé ni une promesse d'autonomie. Hypothèse de capacité étudiante : 8–12 h actives/semaine à confirmer, cours 7–13 h en semaine, certains jours seulement 2 h, samedi variable et dimanche non automatiquement travaillé ; repos, examens et imprévus à prévoir.

## 5. Offre candidate à examiner — sans engagement

| Rubrique | Proposition ou question à arbitrer |
|---|---|
| Service | Authentification et accès avec intégration accompagnée, pour une organisation et une application définies ; authentification ne remplace pas les autorisations métier par ressource. |
| Parcours | Enrôlement, MFA résistante au phishing pour privilèges/actions sensibles, récupération contrôlée, sessions et retrait selon capacités réellement testées. |
| Intégration | OIDC ou autre protocole selon compatibilité et mandat ; inventaire des responsabilités entre fournisseur, application et organisation. Aucune interopérabilité universelle promise. |
| Support | Plages, canaux, délais, escalade, langue, accessibilité, appareils partagés, réseau intermittent et hors-plage à définir et financer ; aucune disponibilité 24/7 supposée. |
| Sécurité | Pas de dégradation silencieuse, pas de promesse hors ligne ; revue indépendante et preuves adaptées au périmètre avant décision. |
| Exclusions | EM AUTH ne remplace pas automatiquement chiffrement applicatif, sauvegardes de l'organisation, DLP ou autorisations métier. Fonctionnalités réellement disponibles à vérifier. |
| Facturation | Mise en place, intégration, récurrence, support, variables et sortie : modèles à comparer, pas de tarif approuvé. |
| Limites | Dépendances fournisseur, connectivité, matériels, localisation et isolation entre organisations à qualifier ; pas de conformité bancaire ou administrative présumée. |

## 6. Coûts complets et prix

Utiliser le [modèle TCO](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/TCO_MODEL.md) et les [coûts roadmap](../../../EM-AUTH/10-ROADMAP/COUTS_FAISABILITE.md). Établir un périmètre, horizon, devise, taxes, nombre d'identités et d'applications, charge, couverture et hypothèses communs à toutes les variantes. Documenter source, date, validité et incertitude ; les devis et tarifs historiques doivent être revérifiés.

| Poste à rapprocher | Données à obtenir, sans inventer |
|---|---|
| Projet et intégration | Heures par rôle, taux, qualification applicative, matériel, accompagnement, revue et formation. |
| Service récurrent | Hébergement/région, stockage, sauvegardes, réseau, certificats, email, supervision, maintenance et licences. |
| Personnel et engagements | Support, relève, congés, astreinte si retenue, sécurité, juridique et assurance si requise/décidée. |
| Variables et distribution | Utilisateurs, applications, authentificateurs, remplacements, messages, taxes, frais financiers et distribution. |
| Fin de service | Export, requalification, migration, réenrôlement, suppression contrôlée, maintien temporaire et assistance de sortie. |
| Risques | Risques non chiffrés séparés ; ne pas attribuer probabilité ni réserve financière arbitraire. |

`TCO(H) = coûts initiaux + coûts récurrents sur H + coûts variables sur H + coûts de sortie + coûts de risque effectivement quantifiés`, sans double comptage. Si un poste est inconnu, afficher un sous-total partiel et les postes manquants, **pas un TCO complet**. Réconcilier heures, factures et devis par période et périmètre ; distinguer coût de l'agent, travail humain et dépenses externes. Pour le sprint : `14 h agent × tarif applicable + 8 h humain × taux applicable + frais et devis autorisés`, sans supposer que ces coûts sont nuls.

Proposer le cas échéant des scénarios de facturation, sans chiffres fabriqués : frais d'intégration + forfait récurrent, ou autre modèle dont unités, seuils, support et dépassements sont explicités. Pour comparer une **marge sur chiffre d'affaires**, `marge brute = (prix HT − coût retenu HT) / prix HT` pour prix positif ; une **majoration sur coût** est `(prix HT − coût retenu HT) / coût retenu HT` pour coût positif. Préciser la base de coût retenue, la période et les postes non inclus ; ce calcul ne prouve ni bénéfice net ni viabilité. Aucun prix de vente ni seuil de rentabilité ne peut être établi avec des données manquantes.

## 7. Contrats, données et sécurité

Préparer avec conseil compétent un inventaire contractuel : parties et rôles, périmètre, modalités de service et support, exclusions, facturation, accès, sécurité, incident, sous-traitance, hébergement, traitement et transferts, confidentialité, responsabilité, assurance le cas échéant, durée, changement, résiliation et sortie. Un modèle interne n'est ni un contrat signé ni un avis juridique.

Faire qualifier finalités, catégories de données, responsable(s) et sous-traitants, base légale, information, durée, droits, sécurité, localisation, transferts, formalités et notifications par les responsables et conseil au regard du droit applicable. Le **consentement n'est pas automatiquement la base légale**, en particulier dans un contexte d'emploi. Ne pas inventer de délai de notification ou de conformité béninoise/sectorielle ; vérification à jour nécessaire.

La revue de sécurité indépendante doit couvrir notamment intégration et autorisations par ressource, phishing/AiTM, MFA résistante au phishing et récupération à double contrôle, sessions/retrait par cible, isolation si plusieurs organisations, journaux sans secrets, dépendances, incidents, sauvegarde et sortie. Identifier l'indépendance, la portée, les écarts, leurs retests et leur acceptation par l'autorité compétente ; une revue planifiée n'est pas une revue accomplie.

## 8. Réversibilité et test-first

Préparer un plan de sortie : inventaire des données et configurations exportables, formats et accès autorisés, sauvegarde, transferts, réconciliation des rôles, désactivation/retrait, reprise applicative, réenrôlement et information des utilisateurs, conservation et suppression après validation et obligations applicables. Distinguer données exportables, secrets/jetons qui ne doivent pas être distribués, authentificateurs/passkeys et clés privées généralement **non exportables** selon leur technologie, et réenrôlement potentiellement nécessaire. Ne pas promettre portabilité des facteurs ni transfert d'identité universel.

Écrire les **tests exécutables avant toute nouvelle fonctionnalité ou configuration**, sous mandat. En environnement valide, consigner l'échec fonctionnel attendu du nominal manquant, puis rejouer les mêmes assertions après changement autorisé. Refus sûrs déjà PASS : les conserver, ne pas fabriquer un échec. Erreur de service, d'outil ou d'accès = BLOCKED/INCONNU, pas rouge fonctionnel. Les revues contractuelles et simulations papier ont des critères documentaires ; elles ne sont pas des tests logiciels fictifs. Distinction obligatoire entre doubles, laboratoire réel et systèmes réels autorisés.

| ID | Scénario candidat | Preuve ou critère attendu |
|---|---|---|
| S12-T01 | Offre et périmètre | Fonction, limites, responsabilités, support et exclusions explicités ; inconnues identifiées. |
| S12-T02 | Réconciliation économique | Sources, période, quantités, taux et devis rapprochés ; pas de TCO complet si poste manquant. |
| S12-T03 | Contrat et traitement | Liste des questions et preuves d'avis ; rôles et base légale à qualifier, aucune signature supposée. |
| S12-T04 | Revue sécurité indépendante | Portée, indépendance, résultats et retests documentés ; revue non réalisée = NON EXÉCUTÉ. |
| S12-T05 | Export synthétique autorisé | Champs, format, intégrité, destinataire autorisé et absence de secrets vérifiés ; transfert réel hors mandat interdit. |
| S12-T06 | Sortie et retrait | Sessions/jetons et autorisations testés par cible ; cible inobservable = INCONNU, jamais retrait global confirmé. |
| S12-T07 | Réenrôlement | Facteur fictif non transférable et contrôle d'identité indépendant ; double contrôle pour récupération sensible, MFA non affaiblie. |
| S12-T08 | Reprise après sortie | Application et droits métier réconciliés dans l'environnement autorisé ; ne pas confondre authentification et accès aux ressources. |
| S12-T09 | Défaillance et arrêt | Export incomplet, destination inaccessible ou autorisation retirée : arrêt sûr, conservation autorisée, escalade et pas de succès global. |
| S12-T10 | Dossier G5 | Toutes preuves, conditions, risques et décisions réconciliés ; manque critique = BLOCKED. |

Tous ces scénarios sont **NON EXÉCUTÉS** à la date de rédaction. Voir [tests de sortie et réenrôlement](SS-12-4-REVERSIBILITE-TESTS.md), [exercices P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md) et [cycle identité](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md).

## 9. Critères de clôture et de passage G5/J5

1. Mandats par action vérifiés ; états G3/J3 et G4/J4 documentés et portées comprises. L'absence de preuve ne devient pas PASS ; G4 insuffisante empêche de revendiquer un service opérationnel prêt.
2. Offre et limites, segment, responsabilités, support et dépendances définis ; preuves et avis cohérents avec le service réellement proposé.
3. Coûts réconciliés à partir de données constatées et devis valides, hypothèses et postes manquants identifiés ; prix, conditions et financement décidés par autorité habilitée.
4. Contrats, traitements, transferts, obligations et assurance le cas échéant évalués par les responsables et conseil compétent ; accords nécessaires établis pour le périmètre réel, sans présumer qu'un modèle vaut signature.
5. Revue de sécurité indépendante et retests effectivement documentés, écarts critiques résolus ou décision compétente documentée si applicable ; les exigences minimales et les obligations ne sont pas contournées.
6. Test autorisé de sortie/réenrôlement, réconciliation des droits et retrait par cible, preuves expurgées et limites observées ; démonstration synthétique ne prouve pas une migration réelle.
7. Décision **G5/J5 explicite**, datée, signée ou attestée par les responsables habilités, avec périmètre, versions, conditions, risques et actions. Les autorisations individuelles, contrats et obligations ultérieurs restent nécessaires. **Aucun lancement automatique.**

Une **remise documentaire** peut se terminer avec des questions ouvertes : le sprint documentaire est alors livré, mais G5 demeure EN ATTENTE/BLOCKED et la feuille de route n'est pas réputée exécutée ou clôturée opérationnellement.

## 10. Risques principaux et réponses

| Risque | Mesure | Conséquence si manquant |
|---|---|---|
| Prix ou marge inventés | Devis, heures et périmètre rapprochés ; hypothèses visibles. | Prix non déterminé, G5 bloquée pour offre ferme. |
| Contrat ou base légale présumé | Conseil et responsables qualifient rôles, traitements et accords. | Pas de traitement ni de promesse contractuelle. |
| Fausse portabilité des facteurs | Inventaire, réenrôlement sûr et test fictif. | Sortie non démontrée. |
| Droit persistant après sortie | Retrait et contrôle par cible ; état INCONNU si non observé. | Pas de preuve de retrait global. |
| Sécurité et service non démontrés | Revue indépendante, support financé et reprise prouvée ; G4 distincte. | Pas d'affirmation de sécurité, disponibilité ou exploitation prête. |
| Multi-organisation implicite | Architecture, isolation, responsabilités et tests à décider. | Aucune offre multitenant présumée. |
| Coûts/engagements non financés | Identifier support, opérations, assurance, incident et sortie. | Réduire le périmètre ou suspendre la décision. |

## 11. Restitution et suivi

Les fiches et [prompts encadrés](PROMPTS-SOUS-SPRINTS.md) servent à préparer des travaux ultérieurs. Toute restitution d'exécution indique mandat, périmètre, mesures, sources, écarts, décisionnaires et preuves ; aucun contact, contrat, paiement, publication ou lancement n'est induit. La roadmap complète prévoit **194 h agent + 92 h humaines = 286 h**, soit 71,5 jours théoriques à 4 h ; 24–36 semaines hors attentes, et non temps réellement consommé ni engagement.

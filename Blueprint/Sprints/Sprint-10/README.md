# Sprint 10 — Préparation et conduite conditionnelle d’un pilote autorisé

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 09](../Sprint-09/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier décrit des travaux futurs. Il ne crée ni client, contrat, mandat, compte, environnement, intégration, traitement, test ou pilote. La validation de la roadmap ne vaut ni approbation du cahier ni autorisation générale d'exécution.

## 1. Objectif

Préparer les éléments nécessaires à une décision **G3**, puis, uniquement si toutes les conditions et autorisations applicables sont satisfaites, mener une intégration accompagnée et un pilote d'une organisation et d'une application identifiées. Vérifier sur le périmètre effectivement autorisé les accès, les droits, la sécurité, le support, les incidents et la réversibilité.

Aucun client, application, fournisseur, budget, équipe ou accord n'est actuellement établi dans les sources disponibles. Le présent sprint peut donc commencer par une **préparation documentaire** et rester **BLOCKED pour le pilote réel**. Une preuve de concept synthétique ne démontre pas l'aptitude de l'application réelle ni la valeur métier chez le client.

## 2. Séquence des portes — éviter la circularité

La roadmap mentionne le choix du client et de l'application « après G3 », alors que G3 exige elle-même qu'ils soient identifiés et qualifiés. La séquence opérationnelle cohérente proposée est la suivante, **sans modifier la roadmap** :

1. **Avant G3 :** préparer les critères et, si le directeur l'autorise, identifier une organisation et une application potentielles ; recueillir accords de principe, responsabilités et pièces. Une identification ou discussion ne vaut pas accès à leurs systèmes.
2. **Qualification préalable limitée :** si indispensable aux preuves G3, effectuer des essais *préalables* sur un environnement de qualification de l'application réelle, avec données fictives si possible, uniquement après mandat écrit limité du propriétaire et autorisations techniques/juridiques applicables. Ces essais ne sont pas le pilote ni une autorisation de production ; sans mandat, ils restent NON EXÉCUTÉS.
3. **Décision G3 :** le ou les responsables habilités examinent le périmètre exact, les autorisations, les obligations, les preuves, les moyens et les risques résiduels. Un point critique manquant = **BLOCKED/EN ATTENTE**. L'agent ne peut pas approuver cette porte.
4. **Après G3 et autorisations d'action :** exécuter uniquement les opérations de pilote effectivement permises, dans la fenêtre et les limites convenues. Une éventuelle utilisation de données personnelles réelles nécessite, avant traitement, une qualification juridique et les formalités et autorisations applicables ; G3 n'en tient pas lieu.
5. **Après le pilote :** bilan, retrait ou réversibilité selon contrat et mandat ; l'exploitation continue et la commercialisation exigent des décisions ultérieures distinctes (G4/G5).

## 3. État de départ

| Élément | État connu | Conséquence |
|---|---|---|
| Roadmap | Validée par l'utilisateur ; S10 est prévu comme pilote autorisé. | Référence de planification, non mandat de contacter, tester ou traiter. |
| S01–S09 | Dossiers rédigés ; exécution et clôture non attestées. | Rechercher les preuves effectives, notamment du jalon J2, sans supposer un MVP ou une restauration réalisés. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences candidates à arbitrer ; pas d'approbation fictive. |
| G1/G2 | Autorisations de construction cible et de PoC synthétique distinctes. | Vérifier leur état et leur portée ; aucune n'est implicitement franchie par ce plan. |
| G3 | Conditions de pilote réel. | NON DÉMONTRÉE : client, application, mandats, revue sécurité, support et obligations restent à établir. |
| Droit et traitements | Analyse P03 exploratoire, non avis juridique. | Qualifier rôles, base applicable, formalités, transferts et contrats avant données réelles ; ne pas supposer que le consentement est toujours requis ou suffisant. |

P18 est un constat historique BLOCKED pour l'implémentation cible et le pilote ; l'approbation ultérieure de la roadmap ne démontre pas la levée des autres lacunes.

## 4. Périmètre et exclusions

**Préparation incluse :** critères de sélection, profil d'application et d'organisation, cartographie des droits/flux, cadrage juridique et contractuel à soumettre à un conseil compétent, protocole de tests, besoins d'audit indépendant, support, coûts, risques et dossier de décision G3.

**Uniquement après autorisations applicables et G3 :** intégration accompagnée et essais sur le périmètre pilote, participants et données explicitement autorisés ; contrôle des autorisations par ressource, retrait, incidents, sortie et preuves expurgées.

**Exclus sans accord distinct :** contact ou accès à un tiers, collecte de données réelles, tests de production ou destructifs, achats, création de comptes, transfert, modification DNS, phishing, déploiement non mandaté, promesse d'exploitation permanente ou commercialisation. Ne pas inventer un client, une base légale, une certification ou une décision d'autorité.

## 5. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 10.1 | [Mandat et préparation](SS-10-1-MANDAT-PREPARATION.md) | Vérifier état J2, droits, critères et moyens ; aucune prise de contact implicite. | 4 h | 2 h | Sources disponibles ; autorisations propres à chaque action. |
| 10.2 | [Cas, application et données](SS-10-2-CAS-DONNEES.md) | Profil candidat, accès, rôles, flux, contrat et questions juridiques. | 4 h | 2 h | 10.1 ; organisation/application à identifier sous mandat. |
| 10.3 | [Tests d'abord et dossier G3](SS-10-3-TEST-FIRST-G3.md) | Tests exécutables et scénarios de qualification ; preuves, seuils et décision de porte. | 4 h | 2 h | Périmètre et droits d'essai limités ; G3 avant pilote réel. |
| 10.4 | [Intégration et pilote autorisés](SS-10-4-PILOTE-AUTORISE.md) | Après G3 et mandats, intégration accompagnée et essais dans les limites décidées. | 4 h | 2 h | Décisions, contrats, sécurité, données et support effectivement établis. |
| 10.5 | [Bilan et relais S11](SS-10-5-BILAN-TRANSITION.md) | Bilan, incidents, risques résiduels, sortie et conditions d'exploitation. | 4 h | 2 h | Résultats effectifs de 10.1–10.4. |
| **Total** | | **Sprint complet planifié** | **20 h** | **10 h** | **30 h**, soit **7,5 jours d'effort théorique à 4 h/jour**. |

Ventilation de la prévision S10, non relevé réel ni devis. **Durée indicative : 2 à 3 semaines calendaires, plus les attentes** de client, contrats, autorisations, conseil juridique, revue indépendante et infrastructure. Ces attentes peuvent rendre le calendrier nettement plus long. Les études documentaires non bloquées peuvent avancer ; chaque accès, essai, traitement ou dépense exige sa propre autorisation.

## 6. Ressources, budget et protection des données

- Les moyens de l'organisation, l'application, les participants, le lieu d'hébergement, la sécurité indépendante, le support et les coûts sont inconnus. Ne pas déduire leur existence des dossiers de sprint.
- Hypothèse étudiante : 8–12 h actives/semaine à confirmer ; cours généralement 7–13 h, certains jours 2 h, samedi variable et dimanche libre par défaut. Les 20 h agent et 10 h humaines sont des charges distinctes estimées, non une promesse d'astreinte ou de disponibilité.
- **Devis requis** pour intégration, hébergement, audit/revue indépendante, conseil juridique, stockage, messagerie et support. Formule : `20 h agent × tarif applicable + 10 h humain × taux retenu + devis et dépenses autorisées + charges`, selon heures constatées, sans double comptage. Aucun achat ou montant global n'est établi.
- Les identifiants, adresses IP, journaux et coordonnées peuvent être des données personnelles ; une donnée pseudonymisée n'est pas automatiquement anonyme. Même un laboratoire fictif peut produire une télémétrie identifiant les opérateurs.
- Qualifier finalités, base applicable, rôles, catégories, accès, lieux, sous-traitants, transferts, durées, droits, formalités et contrats avec le responsable et un conseil local ; obtenir les autorisations réellement requises auprès des personnes/autorités compétentes. **Le consentement ne doit être recueilli que s'il est requis ou pertinent selon le cas ; ne pas le présumer comme base systématique, notamment en contexte d'emploi.**

## 7. Exigences de la décision G3

| Domaine | Preuves ou décision nécessaires avant pilote | Si absent |
|---|---|---|
| Organisation/application | Acteurs et propriétaires identifiés, périmètre et accès autorisés, mandats écrits et fenêtre. | BLOCKED ; aucun accès réel. |
| Valeur et profil | Cas réel, chemins interface/API/directs, protocoles compatibles, responsabilités métier et critères à valider. | Compatibilité/utilité INCONNUES. |
| Sécurité indépendante | Revue compétente et indépendante de l'auteur, périmètre et résultats, traitement des écarts ; MFA sensible et récupération contrôlée. | BLOCKED si contrôle critique non démontré. |
| Interop et révocation | Essais positifs/négatifs autorisés, autorisation côté ressource, seuil et refus mesuré par cible ; données fictives si possible. | Cible inconnue = INCONNU ; pas de promesse globale. |
| Données et droit | Rôles, finalités, lieux, contrats, formalités et autorisations selon avis compétent ; transferts et sous-traitants qualifiés. | Pas de traitement/transfert réel. |
| Exploitation | Opérateur et suppléant, double contrôle, assistance, incidents, sauvegarde et restauration/reconciliation exercées selon mandat. | Pas de pilote pour le périmètre non couvert. |
| Budget et décision | Devis, financement, limites, décision et acceptation du risque résiduel par responsable habilité. | EN ATTENTE ; aucune dépense. |

Les essais préalables sur un environnement de qualification appartenant à une organisation peuvent être nécessaires à la preuve d'interopérabilité, mais requièrent leur propre mandat écrit **avant G3**. Ils ne deviennent pas un pilote par simple exécution. Les actions utilisant des données personnelles ou une infrastructure réelle restent soumises à toutes les conditions techniques, juridiques et contractuelles applicables.

## 8. Tests-first et preuves

Pour tout comportement ou changement autorisé, écrire les tests exécutables avant la réalisation ; en environnement valide, constater l'échec attendu du comportement nominal manquant, puis rejouer les **mêmes assertions**. Une panne d'accès, d'environnement, de réseau ou une autorisation absente est BLOCKED/INCONNUE, non un rouge fonctionnel. Les refus sûrs déjà présents peuvent passer initialement ; ne pas les affaiblir pour fabriquer un rouge.

Les scénarios de qualification et de pilote doivent mentionner mandat, fenêtre, cibles, méthode, rôles, données, seuils et arrêt. Distinguer tests sur composants réels **autorisés**, doubles et simulations. Le rejeu ou la coupure est limité au périmètre écrit ; aucune attaque destructive ou charge n'est implicite. Conserver preuves minimisées sans mots de passe, OTP, cookies, jetons, secrets ou données personnelles superflues.

## 9. Scénarios candidats S10

| ID | Scénario | Résultat attendu / limite |
|---|---|---|
| S10-T01 | Mandats et périmètre | Propriétaires, application, cibles, fenêtre et autorisations identifiés ; absence = BLOCKED. |
| S10-T02 | Interopérabilité | Flux nominal et paramètres invalides refusés sur environnement de qualification autorisé ; doubles signalés. |
| S10-T03 | Accès et droits | Accès direct non maîtrisé identifié ; autorisation refusée côté ressource en cas de droit absent. |
| S10-T04 | MFA et récupération | Facteur fort pour privilèges/sensible, preuve indépendante et double contrôle réellement qualifiés ; aucune dégradation silencieuse. |
| S10-T05 | Retrait par cible | Sessions et jetons évalués sur chaque cible autorisée, délai mesuré et comparé au seuil convenu ; cible non observée = INCONNU. |
| S10-T06 | Incident et support | Exercice autorisé, escalade, disponibilité des rôles et preuve expurgée ; aucune notification réelle non mandatée. |
| S10-T07 | Données et formalités | Registre, avis, contrats, transferts, droits et formalités vérifiés selon le cas ; consentement seulement si applicable. |
| S10-T08 | Sauvegarde et reprise | Restauration isolée autorisée, réconciliation des retraits et refus des accès concernés ; objectifs mesurés et convenus. |
| S10-T09 | Sortie et export | Mapping, restitution, suppression et réenrôlement des facteurs non portables vérifiés selon contrat et mandat. |
| S10-T10 | Décision et bilan | G3 et risques résiduels attribués à une personne habilitée ; absence de preuve = EN ATTENTE/BLOCKED. |

Sources : [P18 préparation](../../../EM-AUTH/09-VALIDATION/MVP_READINESS_REPORT.md), [juridique P03](../../../EM-AUTH/01-DISCOVERY/LEGAL_ASSESSMENT.md), [interopérabilité P09](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md), [tests P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md), [opérations P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md). **Tous les scénarios S10 sont NON EXÉCUTÉS.**

## 10. Définition de terminé et jalon J3

1. Préparation documentaire datée et traçable ; état réel de J2 et des prérequis antérieurs établi ou marqué inconnu.
2. Organisation/application et propriétaires identifiés avec mandat ; essais préalables limités autorisés séparément si nécessaires à G3.
3. Revue juridique et sécurité indépendante, responsabilités, contrats, formalités applicables, hébergement, budget, support et double contrôle documentés avant pilote.
4. Critères et seuils convenus ; tests d'interop, autorisation par ressource, retrait par cible, incident, restauration et sortie effectivement exécutés dans le périmètre autorisé ; écarts critiques traités.
5. Décision G3 signée ou autrement attestée par les responsables habilités, sur version et portée exactes, avec risques résiduels et réserves. Si absence : pilote **BLOCKED** ; la préparation seule peut être remise avec blocages.
6. Après G3 seulement, pilote réalisé selon autorisations complémentaires ; résultats, incidents, données et arrêt/restitution documentés. **J3 n'est franchi que si les conditions du pilote réel et sa décision sont effectivement satisfaites**, jamais par ce plan.
7. Bilan et relais S11 : portée observée, limites, coûts, risques, restauration/support et décisions. L'exploitation continue requiert G4 ; aucune transition automatique.

## 11. Risques et réponses

| Risque | Réponse | Si non résolu |
|---|---|---|
| Aucun client ou mandat | Préparer les critères, ne pas contacter/tester sans accord. | Pilote BLOCKED. |
| Qualification juridique ou transfert incertain | Avis local, formalités et autorisations applicables avant données réelles. | Aucun traitement ou transfert réel. |
| MFA, récupération ou retrait non démontrés | Revue indépendante et tests autorisés par cible. | Contrôle critique bloque G3. |
| Support ou double contrôle humains absents | Désigner opérateurs, suppléants et couverture vérifiable. | Pilote sensible non autorisé. |
| Test préalable confondu avec pilote | Mandat limité, environnement et données qualifiés, puis décision G3 séparée. | Ne pas étendre le périmètre. |
| Échec de sauvegarde, incident ou sortie | Exercer procédures sous mandat et identifier responsabilités. | Reporter pilote ou maintenir accès fermés selon risque. |
| Budget inconnu ou délai d'attente | Devis et décision avant dépense ; calendrier actualisé. | Aucune commande ni engagement. |

## 12. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Chaque restitution indique mandat, version, périmètre, décisions, preuves expurgées, écarts, coûts et conditions d'arrêt. Ne pas lancer S11 automatiquement.

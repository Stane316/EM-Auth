# Sprint 11 — Préparation de l'exploitation et décision G4

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 10](../Sprint-10/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier décrit les travaux futurs. Il ne crée ni service, compte, astreinte, contrat, alerte, sauvegarde, incident ou déploiement. La validation de la roadmap ne vaut ni approbation du cahier ni autorisation générale d'exécution.

## 1. Objectif

Préparer une organisation d'exploitation soutenable : responsabilités et relais, support, supervision, procédures d'incident, gestion des secrets et certificats, sauvegarde et restauration. Après autorisation, exercer ces procédures et recueillir des mesures sur le périmètre réellement admis pour permettre une décision **G4**.

Le sprint peut être étudié de façon documentaire sans pilote existant. Les essais synthétiques autorisés ne démontrent pas automatiquement le comportement du service réel ; un service réel et la portée de son exploitation exigent des autorisations, preuves et engagements propres. Aucun niveau de service, couverture 24/7, coût ou SLA n'est supposé.

## 2. État initial et portes

| Élément | État connu | Conséquence pour S11 |
|---|---|---|
| Roadmap | Validée ; S11 prévoit runbooks, support, escalade, supervision et exercices. | Référence de planification, pas mandat d'exécution ou d'astreinte. |
| S01–S10 | Dossiers rédigés ; exécution et clôture non attestées. | Rechercher preuves effectives ; ne pas supposer un pilote, une restauration ou une revue réalisés. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences et objectifs restent candidats. |
| G1/G2 | Construction cible et PoC synthétique dépendent de portes distinctes. | Vérifier leur état et leur portée avant actions correspondantes. |
| G3/J3 | Pilote réel conditionnel. | Aucun pilote ni autorisation de traiter des données réelles n'est connu ; ne pas les inventer. |
| G4/J4 | Décision d'exploitation après preuves, responsabilités, budget et objectifs convenus. | NON DÉMONTRÉE ; aucune exploitation continue n'est autorisée par ce plan. |
| Équipe et moyens | Opérateur, suppléant, prestataire, domaines, hébergement, support et budget inconnus. | Les qualifier et obtenir les accords ; un étudiant seul ne constitue pas une astreinte permanente. |

Les registres antérieurs et P18 rapportent leur état historique ; la validation ultérieure de la roadmap ne démontre pas la levée des autres lacunes. Un mandat de sprint antérieur ne couvre S11 que si sa portée le prévoit.

## 3. Périmètre et exclusions

**Préparation incluse :** cartographie des rôles et responsabilités, horaires et relais à définir ; runbooks et escalade ; SLI/SLO/SLA et objectifs de reprise à construire sans chiffres inventés ; procédures d'incident, secret/clé, TLS, sauvegarde et restauration ; plan d'exercices, budget et dossier G4.

**Après mandat approprié :** exercices sur environnement synthétique isolé, données et canaux fictifs, restauration et réconciliation, compromission simulée, perte d'alerte et renouvellement TLS de test ; contrôles sur environnement réel uniquement sous autorisations séparées des propriétaires et conditions légales pertinentes.

**Exclus sans accord distinct :** accès à des systèmes clients, données ou secrets réels, notifications à des tiers, coupures de production, bascule DNS, création de comptes ou certificats réels, achat, souscription, modification de droits, exploitation continue ou commercialisation. Le présent dossier ne vaut ni SLA ni avis juridique.

## 4. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 11.1 | [Mandat et état initial](SS-11-1-MANDAT-ETAT.md) | État G3/J3, autorisations, moyens et responsabilités à vérifier. | 3 h | 1 h | Sources disponibles ; mandat avant action technique ou tiers. |
| 11.2 | [Organisation et objectifs de service](SS-11-2-ORGANISATION-SERVICE.md) | Rôles, relais, canaux, plages, SLI/SLO/SLA et coûts à qualifier. | 3 h | 2 h | 11.1 ; préparation documentaire possible sans exploitation. |
| 11.3 | [Tests d'abord et runbooks](SS-11-3-TEST-FIRST-RUNBOOKS.md) | Scénarios exécutables ou exercices de procédure, préconditions et preuves. | 4 h | 2 h | Contrat de service candidat et mandat d'essai. |
| 11.4 | [Exercices contrôlés](SS-11-4-EXERCICES-CONTROLES.md) | Après autorisation, restauration, incident, alertes et renouvellement TLS de test. | 4 h | 2 h | Tests 11.3, environnement et opérateurs autorisés. |
| 11.5 | [Décision G4 et relais S12](SS-11-5-DECISION-TRANSITION.md) | Bilan, objectifs, coûts, risques et paquet d'arbitrage G4. | 2 h | 1 h | Résultats effectifs de 11.1–11.4. |
| **Total** | | **Sprint complet planifié** | **16 h** | **8 h** | **24 h**, soit **6 jours d'effort théorique à 4 h/jour**. |

Ventilation de la prévision S11, non relevé d'heures ni devis. **Durée indicative : 2 à 3 semaines calendaires, plus les attentes** de prestataires, responsables, contrats, autorisations et exercices. L'étude documentaire non bloquée peut avancer ; chaque accès, configuration, coupure, exercice ou dépense requiert le mandat correspondant.

## 5. Ressources, couverture et coûts

- Qualifier opérateur, suppléant, responsable sécurité, propriétaire applicatif, responsable de traitement et éventuels fournisseurs ; leurs identités, compétences, mandats et disponibilités ne sont pas établis. Une simulation de relais ne prouve pas une astreinte réelle.
- Définir plages de support, hors-plage, canaux et escalade selon criticité et financement. Aucun support 24/7, temps de réponse ou niveau de service chiffré n'est présumé.
- Hypothèse étudiante : 8–12 h actives/semaine à confirmer ; cours généralement 7–13 h, certains jours 2 h, samedi variable et dimanche libre par défaut. Les 16 h agent et 8 h humaines sont des charges distinctes estimées ; l'agent ne constitue pas une équipe d'exploitation autonome.
- **Devis requis** pour support, infrastructure, sauvegardes, supervision, messagerie, conseil et éventuels exercices indépendants. Formule : `16 h agent × tarif applicable + 8 h humain × taux retenu + devis et dépenses autorisées + charges`, selon heures effectivement constatées et sans double comptage. Aucun prix global, achat ou abonnement n'est établi.
- Prévoir que les coûts d'astreinte, suppléance, formation, maintenance, tests, stockage, trafic et sortie font partie du TCO ; comparer des périmètres et couvertures équivalents.

## 6. Organisation et procédures candidates

- Décrire pour chaque tâche : responsable décisionnaire, exécutant, suppléant, accès et habilitations, horaires, canal, délai et escalade **à convenir**. Une responsabilité non attribuée reste INCONNUE.
- Runbooks : diagnostic et panne IdP/DB/réseau ; compte ou facteur compromis ; secret ou clé divulgués ; collecte d'audit interrompue ; sauvegarde/restauration ; certificat TLS arrivant à expiration ; récupération sensible et sortie. Chaque procédure indique déclencheur, préconditions, étapes, limites, preuve expurgée et autorité de réouverture.
- Une authentification sensible dont l'état nécessaire est indisponible doit échouer de manière sûre ; pas de désactivation générale de MFA ni d'accès d'urgence non encadré.
- En cas d'incident potentiellement lié à des données personnelles : alerter sans attendre le responsable identifié et le conseil compétent, qualifier les faits et vérifier les obligations applicables ; aucune notification réelle non autorisée et **aucun délai légal générique inventé**.
- Préserver les preuves sans cookies, mots de passe, OTP, jetons, clés ou données personnelles superflues. En cas de secret compromis, le révoquer côté émetteur et coordonner rotation et consommateurs sous mandat ; effacer son affichage ne le révoque pas.

## 7. Objectifs de service et mesures

**SLI** : mesure définie avec population, numérateur/dénominateur, fenêtre, exclusions, source et données manquantes. **SLO** : objectif interne à convenir. **SLA** : éventuel engagement contractuel et conséquences, non contracté ici. Définir également RTO, RPO et seuil de retrait par cible selon criticité, périmètre, dépendances, moyens et coût ; aucun chiffre n'est fixé.

Pour la reprise, consigner événement `t0`, dernier point de données réellement récupérable `tp`, début de restauration `tr` et vérification d'un parcours métier **sûr après réconciliation** `tv`. La durée observée `tv − t0` et la perte de données observée sont des mesures de l'exercice, non des objectifs contractuels. Identifier les écritures réellement récupérables, trous, horloges et incertitudes : l'heure de fin de copie ne prouve pas `tp`. Objectif ou cible non observable = **INCONNU**, pas PASS métier.

## 8. Test-first et catégories de preuve

Après mandat, écrire les tests exécutables **avant tout comportement ou configuration** à réaliser ; en environnement valide, consigner l'échec attendu du comportement nominal manquant, puis rejouer les **mêmes assertions**. Un outil, service, clé ou réseau indisponible est BLOCKED/INCONNU, pas un rouge fonctionnel.

Les procédures documentaires et jeux de rôle font l'objet de critères de contrôle et d'écarts observés ; ils ne sont pas de faux tests logiciels rouges. Certains cas négatifs peuvent déjà passer par refus sûr : ne pas affaiblir une protection ou une assertion pour fabriquer un échec. Toute correction légitime du test est motivée, versionnée et suivie d'un retest.

Distinguer exercices de bureau, doubles/simulateurs, composants de laboratoire réellement exécutés et systèmes réels expressément autorisés. Une simulation de relais ou d'alerte n'établit ni couverture humaine réelle ni capacité de production. Tests destructifs, notifications ou sorties réseau sont limités au mandat.

## 9. Scénarios candidats S11

| ID | Scénario | Résultat attendu / limite |
|---|---|---|
| S11-T01 | Opérateur absent | Suppléant habilité et canal vérifiés dans la plage autorisée ; simulation ≠ astreinte réelle. |
| S11-T02 | Sonde ou collecte d'audit absente | Données manquantes détectées/signalées ; absence d'alerte ne vaut pas santé. |
| S11-T03 | Compte ou facteur fictif compromis | Suspension sous mandat, preuve indépendante et double contrôle pour reprise sensible ; pas de MFA affaiblie. |
| S11-T04 | Secret ou clé de test compromis | Révocation côté émetteur, rotation et vérification des consommateurs autorisés, sans exposer de valeur. |
| S11-T05 | Cible indisponible lors d'un retrait | État INCONNU, escalade ; aucune confirmation globale. |
| S11-T06 | Sauvegarde et restauration | Copie fictive déchiffrée en cible isolée, intégrité et droits contrôlés ; réussite d'un job ne suffit pas. |
| S11-T07 | Retrait post-sauvegarde | Réconciliation depuis trace indépendante ; trace absente = accès concernés fermés et INCONNU. |
| S11-T08 | Panne et mesure de reprise | Mesures `t0/tp/tr/tv`, pertes et incertitudes ; objectifs métier absents = conformité INCONNUE. |
| S11-T09 | Renouvellement TLS de test | Exercer émission/renouvellement en environnement autorisé, vérifier expiration, confiance et alertes ; aucun domaine/certificat réel présumé. |
| S11-T10 | Incident potentiel et communication | Qualification, alerte au responsable et vérification juridique ; aucune notification réelle non mandatée. |
| S11-T11 | Budget, contrat et décision G4 | Moyens, couverture, devis, objectifs, preuves et risques examinés ; absent = EN ATTENTE/BLOCKED. |

Sources : [guide P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_GUIDE.md), [runbooks P17](../../../EM-AUTH/08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md), [exercices OP17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md), [niveaux et coûts](../../../EM-AUTH/08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [juridique P03](../../../EM-AUTH/01-DISCOVERY/LEGAL_ASSESSMENT.md). Vérifier chaque correspondance et sa portée ; **tous les scénarios S11 sont NON EXÉCUTÉS** à ce stade.

## 10. Définition de terminé et décision G4

1. Mandats S11 et autorisations par action établis ; état J3 et des preuves antérieures vérifié ou marqué INCONNU/BLOCKED.
2. Rôles, relais, plages, support, escalade, contrats et budget **effectivement** décidés pour le périmètre concerné ; aucune astreinte supposée.
3. SLI/SLO/SLA éventuel, RTO/RPO et seuils de retrait définis, mesurés et convenus selon le service ; valeurs et objectifs manquants restent INCONNUS.
4. Pour les comportements/configurations à réaliser, tests exécutables écrits avant changement, échec attendu du nominal manquant observé en environnement valide puis mêmes assertions rejouées ; exercices documentaires et pannes correctement distingués.
5. Exercices de restauration/réconciliation, compromission, alerte et renouvellement TLS réellement exécutés dans le périmètre autorisé, avec preuves expurgées, limites et retests ; pas de transfert automatique de preuve du laboratoire vers la production.
6. Registre d'exploitation, responsables, risques, coûts, conditions juridiques et procédures documentés ; écarts critiques corrigés ou porte concernée BLOCKED.
7. **G4/J4 uniquement sur décision attestée** des responsables habilités pour un périmètre précis et des objectifs réalisables. Une remise documentaire avec inconnues est possible, mais ne constitue ni service exploitable ni approbation G4. Commercialisation G5 reste distincte.

## 11. Risques et réponses

| Risque | Réponse | Si non résolu |
|---|---|---|
| Mandat, pilote ou moyens non établis | Préparation documentaire et demande des autorisations pertinentes. | Exploitation réelle BLOCKED. |
| Un seul opérateur ou couverture non financée | Désigner suppléant, horaires et budget ; tester le relais. | Pas d'engagement d'astreinte ou de support non démontré. |
| Objectifs non mesurés | Définir population, seuil, sources, pertes et incertitudes avant décision. | SLO/SLA/RTO/RPO INCONNUS. |
| Sauvegarde restaure d'anciens droits | Réconciliation depuis trace indépendante avant réouverture. | Accès concernés fermés ; G4 bloquée sur ce point. |
| Clé compromise ou certificat expiré | Runbook, révocation/rotation, surveillance et exercice TLS autorisé. | Incident/escalade ; aucune sécurité ou disponibilité promise. |
| Mauvaise notification juridique | Alerter le responsable, vérifier le texte applicable avec conseil ; ne pas inventer de délai. | Obligations et portée à qualifier avant traitement réel. |
| Laboratoire assimilé à production | Distinguer versions, cibles, modes et autorisations ; répéter les contrôles requis sur périmètre réel autorisé. | Aucun passage automatique G4. |

## 12. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Chaque restitution précise mandat, environnement, rôles, scénarios, résultats réellement observés, mesures, preuves expurgées, coûts et décisions. Ne pas lancer S12 automatiquement.

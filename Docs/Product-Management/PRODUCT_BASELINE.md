# EM AUTH — Product Baseline

**Version :** 1.0 — consolidation documentaire Phase 7

**Date de référence :** 2026-11-03 UTC

**Statut :** baseline documentaire de cadrage; les choix marqués « candidat », « proposé » ou « à confirmer » ne sont pas des décisions d’architecture, un contrat client ou une preuve de marché.

## 1. Vision

EM AUTH vise à fournir une plateforme d’authentification et de gestion des accès, accompagnée de services d’intégration et d’exploitation adaptés, afin d’aider une organisation à contrôler qui accède à ses applications et ressources, selon des règles explicites et des preuves vérifiables. La vision est issue du cadrage et du cahier des charges; l’existence d’une demande commerciale, d’un premier client, d’une application compatible et d’un modèle de service viable reste à valider.

Le scénario de travail prioritaire reste une organisation et une application Web interne pouvant déléguer l’authentification. C’est une hypothèse de cadrage à confirmer, non une cible client approuvée ni un engagement de fournisseur. EM AUTH ne remplace pas les autorisations métier conservées par l’application et ne promet pas, par sa seule présence, la protection des voies non inventoriées ou contournables.

## 2. Problème traité

L’hypothèse produit est que des organisations peuvent manquer d’un contrôle cohérent sur l’authentification, l’attribution, la récupération et le retrait d’accès à des applications internes. À ce stade, les difficultés vécues, leur fréquence, le coût de l’existant, les capacités des systèmes cibles et la volonté de payer ne sont pas validés par une étude de terrain dans ce référentiel. Le produit doit donc démontrer sa valeur et son intégrabilité avant toute promesse de protection ou exploitation réelle.

Le risque fonctionnel central est une discordance entre l’identité/état d’accès attendu et les autorisations réellement conservées par l’application, l’IdP, les sessions et les ressources. L’accès d’urgence, le changement de rôle, la récupération, les chemins directs, les postes partagés, la panne et la restauration sont des cas de sécurité de premier ordre, non des détails optionnels.

## 3. Objectifs produit

1. Permettre de qualifier et de limiter explicitement le périmètre couvert avant toute annonce de protection.
2. Lier une identité individuelle, une opération et un mandat à des acteurs habilités, en refusant les actions hors rôle ou hors cible.
3. Fournir une authentification adaptée au risque, des facteurs résistants au phishing pour les actions sensibles selon politique approuvée, et une session locale dont les limites sont explicites.
4. Contrôler les requêtes côté ressource, détecter les contournements connus et échouer de manière sûre lorsque l’état ne peut pas être vérifié.
5. Soutenir l’enrôlement, la récupération et le retrait d’accès avec preuves indépendantes, séparation humaine lorsqu’exigée et notification appropriée.
6. Rendre l’audit, la gestion des incidents, la continuité, le support, l’accessibilité, la minimisation et la sortie vérifiables.
7. Mesurer les résultats par exigence, user story et cible; séparer modèles, tests locaux, intégrations réelles et exercices opérationnels.
8. Comparer les coûts et la réversibilité avec des données datées et comparables avant tout engagement.

Ces objectifs sont formulés dans le backlog produit; les seuils chiffrés, politiques métier et objectifs de service qui ne figurent pas dans les sources approuvées demeurent à décider.

## 4. Utilisateurs et acteurs

| Acteur | Responsabilité produit attendue | Situation au baseline |
|---|---|---|
| Utilisateur final | Se connecter, utiliser son facteur, récupérer l’accès et obtenir un parcours compréhensible et accessible. | Persona fonctionnelle; population et besoins réels à confirmer. |
| Propriétaire d’application / responsable métier | Définir la cible, les chemins, les rôles et le besoin d’accès; approuver le périmètre et les résultats. | Rôle requis; aucune application/personne nommée. |
| Demandeur, approbateur et opérateur | Demander, autoriser et exécuter uniquement les opérations mandatées; séparation des fonctions quand nécessaire. | Acteurs conceptuels; habilitations et personnes distinctes non établies. |
| Responsable identité / administrateur habilité | Confirmer la source d’identité, les rapprochements, les rôles et les facteurs autorisés. | Source de vérité et autorité à déterminer par cible. |
| Support / suppléant | Recevoir et escalader les demandes ou incidents sans contourner les contrôles. | Organisation, couverture et canal non établis. |
| Responsable sécurité / risque | Définir politiques, niveaux de preuve, limites et réponse aux risques. | Autorité et politiques métier à confirmer. |
| Décideur produit / budget | Arbitrer priorités, périmètre, coûts, engagements et acceptation des stories. | Propriétaire habilité à désigner; aucune décision déduite des documents seuls. |
| Fournisseur IdP / application / service | Fournir les contrats, interfaces, responsabilités et preuves convenus. | Fournisseurs et intégrations réels non sélectionnés. |

La mention d’un rôle dans un scénario n’atteste pas qu’une personne ou une organisation a accepté cette responsabilité.

## 5. Périmètre fonctionnel

Le [backlog produit central](PRODUCT_BACKLOG.md) est organisé en 8 epics et 29 user stories / 66 critères d’acceptation :

| Epic | Domaine | Contenu fonctionnel principal |
|---|---|---|
| EPIC-01 | Qualification, mandat et identité | Inventaire du périmètre; approbation d’opérations; liaison et enrôlement d’identités. |
| EPIC-02 | Authentification et accès aux ressources | Politique d’authentification; MFA; OIDC; autorisation côté ressource et contrôle de contournements. |
| EPIC-03 | Sessions et preuve fraîche | Gestion de session locale, déconnexion limitée et preuve fraîche pour actions sensibles. |
| EPIC-04 | Récupération et accès d’urgence | Récupération, facteur perdu et accès d’urgence contrôlé, si le risque justifie ce dernier. |
| EPIC-05 | Suspension, retrait, droits et administration | Suspension, mesure de retrait par cible, réévaluation des rôles et administration limitée. |
| EPIC-06 | Journaux, incidents, panne et exploitation | Audit protégé, incidents, refus sûr, sauvegarde/restauration, relais support, niveaux de service et chaîne logicielle. |
| EPIC-07 | Données, minimisation et inclusion | Finalités/transferts, demandes de données, français/accessibilité et poste partagé. |
| EPIC-08 | Sortie et économie | Export sous mandat, réconciliation, réversibilité et coût total de possession. |

Les détails, exclusions, dépendances, sprints proposés, statuts et AC sont maintenus dans le backlog et ses registres liés. L’affectation d’une story à la roadmap n’est ni un démarrage, ni une preuve, ni une acceptation.

## 6. Références fonctionnelles

- **Source fonctionnelle approuvée :** cahier des charges officiel EM Auth v3.0 (14 pages), exigences REQ-13-01 à REQ-13-36 et tests T13-01 à T13-36; copie déposée sous `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf`.
- **Backlog détaillé :** [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md), 29 US et 66 AC, identifiants immuables.
- **Références de spécification :** `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md`, `REQUIREMENTS_TRACEABILITY.md`, `FRD.md`, `MVP_SCOPE.md` et `PRD.md` (ce dernier porte un statut PROPOSED, donc reste une source de cadrage, pas une approbation indépendante).
- **Décisions et limites :** `Blueprint/Documentation/00-GOVERNANCE/DECISION_REGISTER.md`, `GOUVERNANCE.md`, les portes et registres associés. Les propositions ou recommandations sont explicitement séparées des décisions approuvées.
- **Traçabilité et preuve :** [`IMPLEMENTATION_TRACEABILITY.md`](IMPLEMENTATION_TRACEABILITY.md), [`ACCEPTANCE_REGISTER.md`](ACCEPTANCE_REGISTER.md), [playbook](PHASE_3_VERIFICATION_PLAYBOOK.md) et [guides individuels](Verification-Guides/README.md).
- **Plan indicatif :** [`SPRINT_ROADMAP.md`](SPRINT_ROADMAP.md), validée comme orientation de planification; aucun sprint R01–R14 n’est déclaré actif par cette validation.

## 7. Exigences importantes

Les exigences à risque élevé incluent : preuve de périmètre exhaustif et chemins hors couverture; refus des ordres ou rôles non autorisés; identité non ambiguë; protection des privilèges et actions sensibles; liaison transactionnelle du protocole; autorisation au point d’accès de la ressource; invalidation de session et retrait par cible mesuré; récupération sûre avec indépendance et double contrôle lorsque requis; journal protégé; échec fermé; réconciliation après restauration; minimisation et sortie sous mandat.

Aucune durée, seuil, profil, plage d’essais, niveau réglementaire ou objectif de service n’est ajouté par cette baseline. Les inconnues dans les critères ou registres doivent rester `INCONNU`, `BLOCKED` ou à arbitrer jusqu’à décision de l’autorité compétente.

## 8. Décisions validées et contraintes de gouvernance

| Point | Décision/statut établi | Limite à respecter |
|---|---|---|
| Cahier des charges v3.0 | Confirmé approuvé par l’utilisateur comme référence fonctionnelle. | La référence ne prouve pas que les capacités sont implémentées ou acceptées. |
| Backlog | Référentiel central maintenu à 29 US / 66 AC; IDs stables; état d’implémentation, vérification et acceptation distincts. | Aucune story acceptée par défaut; changement de critères/dépendances documenté et traçable. |
| Roadmap Phase 5 | Validée comme orientation indicative sans calendrier rigide. | Aucun sprint de la roadmap n’est automatiquement autorisé, actif ou exécuté. |
| Suivi Phase 6 | Workflow et registre par AC établis; preuves historiques séparées des verdicts courants. | Les PASS exigent version, méthode, preuve et niveau; seul un décideur habilité accepte une story entière. |
| Baseline d’acceptation actuelle | 0/29 stories acceptées; les 66 verdicts courants du registre ont été initialisés `NON EXÉCUTÉ`. | Historique S01–S06 ne devient pas acceptation par agrégation ou renommage. |
| Décision | Choix techniques ordinaires, réversibles et de faible impact peuvent être documentés par l’agent selon le workflow. | Priorité, périmètre, politique de risque, accès réel, dépenses, contrat, données, pilote, déploiement et exceptions de sécurité exigent arbitrage/mandat compétent. |

### Contraintes structurantes

- Ne pas inventer client, première application, équipe, capacité, budget, calendrier, prix, SLA, contrat, preuve ou politique métier.
- Aucune cible, opération de compte, panne provoquée, dépense, accès externe, donnée réelle ou déploiement n’est autorisé par un document de planification.
- Séparer la référence documentaire, l’état du code, l’exécution de test, la preuve, le niveau de vérification et la décision d’acceptation.
- Tests à doubles, HTTP local, intégration autorisée, navigateur et exercice opérationnel sont des niveaux non interchangeables; un `PASS` n’est pas une acceptation.
- Garder les secrets et renseignements personnels hors des preuves; utiliser fixtures/identités fictives pour l’expérimentation.
- La sécurité de l’application et la responsabilité d’autorisation métier demeurent côté ressource, sous réserve du périmètre réellement contrôlé.

## 9. Sources de vérité et contrôle de changement

Les définitions d’US/AC du backlog font autorité sur le besoin; la roadmap organise une séquence indicative; le registre Phase 6 porte l’état courant; l’Acceptance Register consolide les scénarios, observations et preuves historiques, sans remplacer le registre d’exécution courant. Les guides portent les procédures, et les fiches de preuve font foi pour chaque essai effectué.

Toute modification importante de besoin, d’acteur, de comportement, de sécurité, de périmètre ou de priorité requiert un changement explicite avec motif/date, examen des preuves à rejouer, conservation de l’historique et identifiants stables. Les fichiers Word sont des éditions de lecture dérivées; Markdown demeure la source maîtresse.

## 10. Documents complémentaires

- [Backlog produit](PRODUCT_BACKLOG.md)
- [Traçabilité d’implémentation](IMPLEMENTATION_TRACEABILITY.md)
- [Roadmap des sprints](SPRINT_ROADMAP.md)
- [Registre d’acceptation](ACCEPTANCE_REGISTER.md)
- [Workflow de suivi Phase 6](PHASE_6_STORY_TRACKING_WORKFLOW.md)
- [Index des guides par user story](Verification-Guides/README.md)

---

**Règle de lecture :** cette baseline consolide le cadrage et les contraintes connus; elle n’est ni un engagement de livraison, ni une déclaration de disponibilité, ni une acceptation de stories.

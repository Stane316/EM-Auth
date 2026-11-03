# Sprint 02 — Contraintes, risques et critères de préparation d’EM AUTH

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 01](../Sprint-01/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> **Objet de cette livraison :** rédaction du sprint et de ses sous-sprints, non exécution de leur contenu. La validation de la roadmap ne vaut pas approbation du cahier, choix définitif de stack, accès tiers, autorisation d'achat, construction cible ou pilote.

## 1. Objectif et résultat attendu

Identifier et qualifier les **contraintes réelles à établir** — disponibilité, équipement, domaine, application, équipe et exploitation — puis cartographier les données, risques, exigences et preuves existantes. Préparer les critères et questions de décision qui permettront, le moment venu, d'examiner G1 et d'autoriser séparément une PoC synthétique.

Le résultat attendu est un dossier de décision **documentaire**, avec faits sourcés, hypothèses, inconnues, risques, scénarios de vérification et portes. Son établissement ne crée aucune ressource, ne démontre aucun contrôle de sécurité et n'oblige pas à attendre une approbation intermédiaire pour poursuivre les études non bloquées.

## 2. État de départ et dépendance S01

| Sujet | Constat connu | Traitement en S02 |
|---|---|---|
| Roadmap | Validation explicite par l'utilisateur ; S02 porte sur contraintes et risques. | Base du plan ; ne pas assimiler son accord à G1 ou G2. |
| Sprint 01 | Son dossier détaillé existe, mais son exécution et sa clôture ne sont pas attestées. | Utiliser ses plans et les sources existantes ; demander ou constater un éventuel bilan réel, sans le créer fictivement. Une analyse documentaire peut avancer avec cette réserve. |
| Cahier | [Version adaptée au modèle](../../Cahier-des-charges-modele.docx) produite et soumise, non approuvée. | Exploiter les exigences candidates sans prétendre qu'elles sont validées. |
| P18 | Rapport historique : construction cible et pilote réel BLOCKED. | La roadmap a été validée depuis ; les autres lacunes demeurent à qualifier. Ne pas déclarer leur levée sans preuve. |
| Poste, ressources, budget et cas | Caractéristiques et disponibilités réelles non confirmées ; pas de client ni d'application pilote établis. | Recueillir si disponibles, sinon classer INCONNU ; ne pas prendre la sandbox pour le poste utilisateur. |
| Stack | Keycloak/PostgreSQL/Node/React recommandés. | Versions, compétences, choix technique et coût à confirmer avant implémentation. |

Le registre de gouvernance antérieur indique encore que la roadmap et le modèle étaient attendus : il est **historique** sur ces deux points. Les décisions plus récentes sont la validation de la roadmap et la réception du modèle ; elles ne règlent pas les autres inconnues.

## 3. Périmètre, limites et protection

**Inclus :** recenser contraintes et ressources disponibles ; préparer les questions au directeur et à l'étudiant ; analyser composants et données logiques à partir des sources ; actualiser sous forme de nouveau livrable la lecture des risques ; rattacher exigences, scénarios et preuves ; dresser les décisions G1 et les prérequis de G2.

**Exclus :** modifier ou supprimer des sources, exécuter une application, installer/configurer la stack, créer une base ou un compte, accéder à des systèmes de tiers, traiter des données réelles, lancer un PoC ou des tests produit, acheter, déployer, déclarer le cahier approuvé ou préparer un pilote réel sans autorisation. Un contrôle documentaire ou un exercice hypothétique ne vaut pas preuve d'un comportement de produit.

## 4. Découpage et séquencement

| Sous-sprint | Objet et sortie future | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---:|---:|---|
| [02.1 — Contraintes et ressources](SS-02-1-CONTRAINTES-RESSOURCES.md) | Inventaire du poste, du temps, du budget, de l'application et de l'exploitation ; inconnues documentées. | 2 h | 1 h | Sources disponibles ; données réelles non nécessaires à la rédaction du questionnaire. |
| [02.2 — Données et frontières](SS-02-2-DONNEES-FRONTIERES.md) | Cartographie logique des acteurs, données, flux, accès et responsabilités ; contrôle juridique à qualifier. | 3 h | 1 h | 02.1 pour contraintes connues ; hypothèses explicites si informations absentes. |
| [02.3 — Risques et preuves](SS-02-3-RISQUES-PREUVES.md) | Analyse des menaces, correspondances vers exigences et scénarios ; registre des preuves et paramètres manquants. | 3 h | 1 h | 02.2 et sources de sécurité ; revenir à 02.1/02.2 en cas d'écart. |
| [02.4 — Arbitrage et relais](SS-02-4-ARBITRAGE-TRANSITION.md) | Paquet pour G1, prérequis G2 et transmission vers S03 ; décisions constatées ou en attente. | 2 h | 1 h | 02.1–02.3 ; décisions humaines requises uniquement pour les portes concernées. |
| **Total** | Sprint complet planifié | **10 h** | **4 h** | **14 h**, soit **3,5 jours d'effort théorique à 4 h/jour**. |

Les sous-sprints sont séquentiels pour la consolidation ; une découverte peut entraîner une révision antérieure. La ventilation ci-dessus est une **estimation de préparation**, pas un relevé de temps ni une promesse d'autonomie de l'agent. La durée S02 de la roadmap est **2 à 3 semaines calendaires**, hors attente longue, examens ou indisponibilité ; aucune date ferme ni capacité de 7 h par jour n'est supposée.

## 5. Conditions de travail et coûts

- Hypothèse de référence : étudiant disponible 8–12 h actives par semaine, à confirmer, avec cours généralement 7–13 h en semaine ; certains jours seulement 2 h, samedi variable et dimanche libre par défaut. Adapter aux examens et au repos.
- Les 10 h agent et 4 h humaines sont des tâches estimées distinctes ; le temps humain couvre collecte autorisée, revue et décision, sans recompter la supervision. L'agent ne travaille que dans les sessions et droits disponibles.
- **Aucune nouvelle dépense directe envisagée** pour l'analyse documentaire utilisant les ressources existantes autorisées. Matériel, réseau, électricité, travail humain et éventuel tarif de l'agent restent inconnus ; zéro achat prévu ne signifie pas coût total nul.
- Formule de valorisation : `10 h agent × tarif applicable + 4 h humain × taux retenu + dépenses autorisées + quote-part des charges`, sur la base des heures effectivement constatées et sans double comptage. Aucune souscription ou dépense n'est autorisée par cette fiche.

## 6. Tests avant réalisation et preuves

**Pour S02 :** définir avant chaque revue les contrôles documentaires attendus, par exemple : source de chaque donnée, acteurs et frontières, correspondance de risque, ID d'exigence, précondition et preuve. Enregistrer d'abord les lacunes observées, puis contrôler les mêmes points après correction. Un écart documentaire n'est pas un test logiciel rouge.

**Pour les futurs incréments autorisés :** écrire des tests exécutables avant le code ; enregistrer l'échec attendu dû au comportement manquant, distinct d'une panne d'environnement ; implémenter ensuite et rejouer les mêmes assertions. Ne pas supprimer ou affaiblir une assertion pour obtenir PASS. Les doubles sont identifiés ; les contrôles d'identité, de session, de révocation, d'intégration et de restauration exigent aussi des composants réels dans un environnement de test autorisé. Aucun test produit n'est prévu ou déclaré exécuté par la présente rédaction.

États de preuve : **PASS** uniquement sur preuve pertinente, **FAIL**, **INCONNU** si résultat non observable ou seuil manquant, **NON APPLICABLE** justifié avec protection équivalente, **NON EXÉCUTÉ** si non réalisé. Ces états ne remplacent pas une décision d'acceptation.

## 7. Définition de terminé du sprint

1. Inventaire daté des contraintes et ressources, explicitant la source et l'état « confirmé / à vérifier / inconnu » ; pas de caractéristiques inventées.
2. Cartographie logique des acteurs, catégories de données, flux, lieux et accès connus ou hypothétiques ; aucune conclusion automatique sur les rôles ou obligations juridiques.
3. Risques principaux reliés à leurs scénarios, exigences et preuves ; conservation du sens réel des identifiants et des corrections P18 ; aucune preuve de sécurité présumée.
4. Liste des décisions et paramètres ouverts : périmètre, moyens, stack, opérateurs, double contrôle, authentification, retrait par cible, RTO/RPO, SLO, conservation, budget et cadre de traitement.
5. Synthèse d'arbitrage et transmission S03 contenant ce qui est effectivement connu, les réserves et les autorisations nécessaires ; décision humaine enregistrée uniquement si réellement reçue.
6. Restitution des contrôles effectivement réalisés et de leurs limites. Une inconnue peut subsister si elle est documentée et affectée à la bonne porte : elle ne doit pas être transformée en réponse fictive.

**Clôture documentaire et portes :** S02 peut être remis comme « revue documentaire terminée avec points bloquants » si ses livrables ont été réellement produits et vérifiés, même si G1/G2 ne sont pas satisfaites. L'implémentation cible ne démarre pas sans G1 ; le banc/PoC synthétique S03 exige G2 et les autorisations pertinentes. En l'absence de décision, l'état de la porte est **EN ATTENTE**, non PASS.

## 8. Risques propres au sprint

| Risque | Réponse | Conséquence si non résolu |
|---|---|---|
| Assimiler sandbox et matériel de l'étudiant | Relever les caractéristiques du poste réel auprès de son propriétaire. | Faisabilité locale inconnue ; pas de promesse de capacité. |
| Confondre estimation et disponibilité | Recueillir créneaux réels et contraintes ; planifier sous hypothèse. | Calendrier glissant, replanification. |
| Invention d'un pilote, budget, domaine ou opérateur | Marquer INCONNU et conserver une question ciblée. | Impossible de qualifier le déploiement ou le pilote. |
| Assimiler scénario ou outil à contrôle effectif | Exiger preuve, version, environnement et résultat par test. | Sécurité non démontrée, pas de PASS. |
| Recopier les risques avec mauvais sens | Relire le registre source et l'audit P18 ; expliciter le lien causal. | Relation à corriger ou laisser non établie. |
| Prendre une autorisation documentaire pour une permission technique | Décrire chaque porte et son périmètre. | Pas de PoC, traitement réel ou achat sans mandat approprié. |

## 9. Livrables et restitution

Les quatre fiches décrivent les **livrables attendus si les sous-sprints sont exécutés** ; elles ne prétendent pas que ces livrables existent déjà. Les [prompts encadrés](PROMPTS-SOUS-SPRINTS.md) permettent leur réalisation ultérieure sans franchir les portes à la place du directeur. La restitution de chaque étape doit préciser versions, sources, tâches effectuées, constats, contrôles réels, limites, questions, risques et relais.

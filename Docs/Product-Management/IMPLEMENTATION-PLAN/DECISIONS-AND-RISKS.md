# Décisions de planification, inconnues et risques

**Statut :** recommandations pour validation; aucune décision stratégique, légale, budgétaire, de production ou de risque résiduel n’est prise par le présent document.
**Date de référence :** 2026-11-03 UTC.

## A. Choix de conception du plan

| ID | Choix recommandé | Base et alternatives considérées | Effet / état |
|---|---|---|---|
| PL-01 | Retenir l’option C : implémentations par domaine fonctionnel clôturées sur capacités utilisateur opérationnelles et démontrables. | Correspond à la demande; alternative de simple regroupement des anciens sprints conserverait l’ordre historique mais ne représenterait pas une livraison fonctionnelle complète. | Recommandation structurante à valider avec le plan. Aucun code n’est lancé. |
| PL-02 | Garder R01–R14 comme unités de planification de référence et les regrouper en E00 + I01–I07. | `SPRINT_ROADMAP.md` est déjà validée comme orientation indicative; réécrire en 14 nouveaux sprints multiplierait les doublons. | Allocation existante conservée, détail par AC dans CSV; pas de calendrier. |
| PL-03 | Distinguer E00 (portée/données/chaîne de livraison) des capacités I01–I07. | R01/R02 sont habilitants et ne livrent pas un parcours de login; les appeler « implémentation fonctionnelle » surestimerait le résultat. | E00 est nécessaire et traçable, mais ne vaut pas achèvement d’une capacité produit. |
| PL-04 | Garder backlog/AC et leurs décisions canoniques dans les registres actuels; le plan ajoute uniquement des mappings. | Évite la réécriture silencieuse, protège les identifiants et le workflow d’acceptation. | Aucun fichier source du backlog modifié par cette mission. |
| PL-05 | Préserver S01–S12 et les preuves; réconciliation en registre parallèle. | Des suppressions/restructurations effaceraient l’origine et les divergences. | Aucun historique déplacé ou supprimé. |
| PL-06 | Préparer le registre et l’inventaire cible; différer la finalisation de prompts définitifs. | Les prompts historiques comportent états et portes éventuellement obsolètes; une version exécutable avant validation des sources et prérequis créerait du travail à jeter ou un risque d’action involontaire. | Les 56 PP génériques restent conservées comme trace historique; Phase 5 fournit 43 fiches spécifiques. Les masters et prompts détaillés présents sous `Docs/Implementations/` sont des brouillons antérieurs désormais étiquetés NON DÉFINITIF / NON APPROUVÉ / NON AUTORISÉ; le registre recense les 91 éléments cibles, sans exécution ni acceptation implicite. |
| PL-07 | Garder J3/pilote, G4 et G5 conditionnels, hors de la séquence automatique. | Absence d’application/client/mandats/équipe et décisions de portes attestés; les anciens S10–S12 sont des plans. | Pas de dates, sollicitation, dépense, lancement ni prétention de readiness. |
| PL-08 | Réutiliser BFF/OIDC, laboratoire MFA, modèles S06 et banc seulement après contrôle de versions/écarts. | Réduit duplication; le code actuel est de portée prototype/modèle et Phase 7 a apporté des corrections. | Reuse ciblé, jamais acceptation par présence de code. |

## B. Décisions produit, techniques ou externes à obtenir au bon moment

Les décisions suivantes ne sont pas nécessaires pour valider la structure documentaire du plan. Elles constituent des **dépendances** avant les incréments correspondants; personne ni valeur n’est inventée ici.

| Sujet | Quand nécessaire | Ce qu’il faut décider/obtenir | Si non disponible |
|---|---|---|---|
| Application et propriétaire; routes/APIs et chemins directs | E00/R01, I02 | Nom, mandat, autorité, inventaire et critères d’exclusion; pas de promesse de protection globale sans preuve. | Démo synthétique seulement; AC de cible réelle BLOCKED/INCONNU. |
| Source d’identité, subject, collision et invitation | I01/R03 | Autorité d’identité, identifiants stables, acteurs/approbateurs et cas ambigus. | Aucun rapprochement automatique réel ni compte actif revendiqué. |
| Profil et risque d’authentification, facteurs, fraîcheur | I02/I03 | Méthode et niveaux par profil/action, appareils supportés, solution de secours autorisée. | Geler les cas concernés; pas de MFA/phishing-resistance affirmée par défaut. |
| Ressources/permissions et IdP | I02/R04–R05 | Contrats d’intégration, routes, rôles métier, clients et environnement de test. | Tests à doubles/local seulement; intégration réelle BLOCKED. |
| Preuve indépendante, séparation humaine, notification et urgence | I03/R08/R12 | Personnes habilitées, mécanismes, canal, applicabilité d’US-012 et preuve d’indépendance. | Pas de contournement/auto-approbation; US-012 reste ouverte si aucune décision. |
| Cibles et mesure de retrait | I04/R10–R11 | Liste RP/API/IdP, compte dédié, mandats, fenêtre, seuils et procédure de restauration. | Cible non observable INCONNU/BLOCKED; pas de résultat de retrait global. |
| Traitement/données et droits | E00/I05 | Responsables, finalités, catégories, conservation, canal et conseil compétent si nécessaire. | Données réelles interdites dans le périmètre non qualifié; simulations fictives seulement. |
| Stockage, sauvegarde, incident, support et SLO/RTO/RPO | I06/R13 | Architecture cible, source indépendante, responsables, moyens, objectifs et financement. | Aucun service readiness/G4/continuité revendiqué. |
| Sortie, contrats, tarifs et TCO | I07/R14 | Formats, exporteurs, fournisseurs, devis datés, mêmes hypothèses/horizon, conseil et mandat. | Sous-total incomplet/inconnu, pas de prix, offre, budget ou G5. |
| Dépendances/CI | E00/R02 | Workflow courant, contrôles souhaités, accès/plan de forge si pertinent, règles de facturation. | Réutiliser tests locaux et documenter la limite; aucun achat/réactivation automatique. |

## C. Registre des risques

| ID / priorité indicative | Risque et cause observée | Conséquence possible | Réponse recommandée / déclencheur |
|---|---|---|---|
| K01 — Élevée | Promesse « produit sécurisé » sur prototype `/api/notes`, IdP de labo ou modèle S06. | Faux sentiment de couverture; cible ou session non protégée. | Maintenir étiquettes synthétique/labo; gate US-001 et liste routes avant intégration; aucune claim globale sans observation. |
| K02 — Élevée | Confusion entre code présent, test vert, sprint clos, acceptation et fonctionnement réel. | AC peut être réputé fait à tort, risques de sécurité/réglementaires. | Champs distincts et niveaux T0–T7; conserver verdicts et décisions séparés. |
| K03 — Élevée | Récupération/approbation simulée présentée comme contrôle humain indépendant. | Contournement d’identité ou facteur par un acteur unique. | Tester rôles humains requis avec personnes indépendantes; doubles restent niveau simulé. |
| K04 — Élevée | Suspension/retrait mesuré sur une cible extrapolé à toutes les RP/sessions/API. | Droit persistant ou accès réactivé non détecté. | Mesure et résultat par cible; absence de réponse = INCONNU; thresholds métier avant critère de succès. |
| K05 — Élevée avant réel | Sessions/transitions mémoire et architecture de labo considérées production. | Non-durabilité/multi-instance et perte d’état. | I06 dépend du choix d’architecture; aucun pilote/service tant que persistance et opérations ne sont pas validées. |
| K06 — Moyenne | Matrice de plan et registres se désynchronisent des sources canoniques. | Couverture AC incohérente ou plan devenu obsolète. | CSV généré/contrôlé contre le registre 66 AC; revoir lors de tout changement backlog; conserver les IDs stables. |
| K07 — Moyenne | Reprise S08/S11 duplique exercice et coûts; S09 couvre tout en fin de projet. | Charges gonflées et lacunes masquées dans un sprint fourre-tout. | Regroupement R13, test par implémentation et checkpoint J2, pas sprint MVP unique. |
| K08 — Moyenne | Dates/commits historiques contradictoires et dépôt shallow. | Fausse chronologie, attribution ou preuve d’exécution. | Conserver date source; ne pas réauthentifier SHA absents; vérifier `git show` lors d’une reprise. Dépôt courant shallow même si 91 commits atteignables. |
| K09 — Moyenne | Dépendance/service/browser indisponible pris comme échec ou réussite. | Mauvais diagnostic fonctionnel. | États BLOCKED / INCONNU / NON EXÉCUTÉ; alternative locale/simulation avec niveau explicitement inférieur. |
| K10 — Faible à moyenne | Génération d’une bibliothèque de prompts obsolète ou interprétée comme mandat. | Travail jeté ou exécution trop large/non autorisée. | Références exactes inventoriées par unité; brouillons marqués non définitifs/non approuvés/non autorisés; finaliser seulement après revue des sources et prérequis, puis refaire le preflight et obtenir le mandat distinct avant toute exécution. |
| K11 — Élevée avant G3–G5 | Contrat, base légale, coûts, support ou audit supposés résolus par les documents. | Engagement externe, coût imprévu ou non-conformité. | Conseil/autorité compétente et mandat; aucun contact, dépense, offre ou décision au nom du projet ici. |
| K12 — Moyenne | Scénario accessible uniquement via UI textuelle ou capture. | Exclusion utilisateur et divulgation sur appareil partagé. | Périmètre appareils/personas; essais réels clavier/assistive, partage et récupération, sans prétention universelle. |

Les niveaux de priorité sont des **indications de séquencement** de ce plan, non une estimation de probabilité, gravité métier ou acceptation de risque. Une analyse de risques validée est requise pour ces décisions.

## D. Architecture documentaire cible proposée

L’architecture détaillée après inspection du dépôt est décrite dans [`TARGET-DOCUMENTATION-ARCHITECTURE.md`](TARGET-DOCUMENTATION-ARCHITECTURE.md), et les rubriques exigées des masters/prompts par unité sont définies dans [`IMPLEMENTATION-DOCUMENTATION-STANDARD.md`](IMPLEMENTATION-DOCUMENTATION-STANDARD.md). Elle conserve l’emplacement réel `Docs/Product-Management/IMPLEMENTATION-PLAN/`, réutilise le backlog, les registres, matrices et index existants, et garde les archives `Blueprint/` en place. Aucun `Implementation-Planning/` ou `Historical/` concurrent n’est créé; les dossiers de préparation non vides sont sous `Docs/Implementations/` conformément à la demande et à l’architecture.

Les dossiers documentaires de préparation non vides sont créés sous `Docs/Implementations/`; ils utilisent les IDs IMP du catalogue Phase 3 et les unités Rxx/Rxx-A de Phase 5. Les liens E00/I01–I07 ↔ IMP sont publiés par AC, sans alias présumé. Les preuves historiques ne sont pas copiées. Cette organisation ne vaut pas autorisation d’exécution; readiness et mandat restent à établir avant chaque unité.

Les décisions stratégiques restantes sont listées à la section F. Aucun fichier historique n’est déplacé ou renommé et aucune story n’est lancée.

## E. Décision documentaire de la livraison Phase 7

Sur instruction explicite de créer les dossiers et prompts par implémentation en respectant les correspondances AC multi-groupes, les dossiers de préparation utilisent les IDs `IMP-01` à `IMP-10` du catalogue Phase 3 comme clés de leurs unités documentaires. Ils ne renommment pas E00/I01–I07 et ne définissent pas d’alias un-à-un. La relation par AC, avec les groupes E00, I01–I07, est publiée dans `Docs/Implementations/README.md`. Les sprints composites R12 et R13 ont chacun une seule source documentaire sous le premier IMP de la paire du catalogue Phase 5; les masters des autres implémentations les référencent, et les prompts séparent les AC par sous-phase.

Cette décision détermine les chemins des **documents de préparation seulement**. Elle n’approuve aucune correspondance comme identité produit/runtime, n’autorise aucun sprint ou sous-phase, ne résout pas les prérequis métier, cibles, owners ou approbations, et ne met aucun AC à l’état accepté. Les brouillons de prompts sont structurés selon le standard Phase 7, mais restent non définitifs/non approuvés/non autorisés et sont inventoriés au livrable F; les chemins absents bloqueraient toute action dépendante, et les références `Blueprint/` n’ont qu’une valeur historique.

## F. Arbitrages stratégiques toujours requis

Les arbitrages de validation souhaités avant toute action d’implémentation ou décision produit :

1. confirmer l’usage de l’option C et le regroupement E00 + I01–I07;
2. confirmer que R01–R14 restent les incréments de référence et que la matrice 66 AC est le mapping de plan, sans changement d’AC;
3. confirmer le traitement historique de S01–S12 (archives gardées, unités réaffectées/scindées);
4. confirmer que l’architecture documentaire cible reste dans `Docs/Product-Management/IMPLEMENTATION-PLAN/`.

Ces arbitrages ne sont pas nécessaires pour constater que les livrables documentaires demandés ont été créés. Ils ne lancent aucun sprint ou test produit et ne franchissent aucune porte G1–G5.

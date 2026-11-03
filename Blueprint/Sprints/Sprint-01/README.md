# Sprint 01 — Validation et cadrage du projet EM AUTH

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Responsable de rédaction :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Référence :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [cahier de travail, version adaptée au modèle](../../Cahier-des-charges-modele.docx)

> **Objet de la présente livraison :** rédiger le sprint et ses sous-sprints, et non les exécuter. Une roadmap validée ne vaut pas approbation du cahier, choix contractuel de fournisseur, autorisation de code, de données réelles, de dépense ou de pilote.

## 1. Résumé et objectif

S01 transforme la roadmap validée et la documentation disponible en un **cadrage décisionnel traçable** : état des autorisations, cahier soumis à la direction, scénarios de vérification rattachés aux exigences, questions et réserves préparant S02. Il ne construit pas EM AUTH.

Le sprint est **documentaire**. Ses résultats sont examinables par la direction et l'équipe ; les accords nécessaires doivent provenir des personnes habilitées. La décision finale peut être « approuvé », « approuvé avec réserves », « à réviser » ou « non approuvé ». Une réserve bloquante ne devient pas une autorisation par défaut.

## 2. État de départ constaté et limites

| Élément | État réellement connu | Conséquence pour S01 |
|---|---|---|
| Roadmap | Validée explicitement par l'utilisateur ; [plan](../../../EM-AUTH/10-ROADMAP/ROADMAP.md). | Sa structure et ses estimations forment le point de départ, sans autoriser toutes les étapes. |
| Modèle éditorial | `uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY (1).md` fourni et analysé. | G0 : condition « roadmap validée + modèle fourni » satisfaite pour la rédaction ; pas d'extension aux autres portes. |
| Cahier EM AUTH | [DOCX adapté](../../Cahier-des-charges-modele.docx) et [PDF](../../Cahier-des-charges-modele.pdf) produits ; 36 exigences candidates tracées. | Soumis à validation, **pas approuvé**. Les vérifier sans recréer inutilement le document. |
| Revue de préparation P18 | [P18](../../../EM-AUTH/09-VALIDATION/MVP_READINESS_REPORT.md) constatait BLOCKED pour la construction cible et le pilote réel. | La validation de roadmap résout une condition documentaire, pas les inconnues sur cas, ressources, droits ou preuves. Pas de décision de levée globale enregistrée. |
| Exigences et tests | [36 exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) et [tests associés](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) candidats. | Les scénarios décrits ne sont pas des tests exécutés ni des preuves de sécurité. |
| Ressources réelles | Client, application, budget, hébergeur, équipe, poste et responsables d'exploitation non confirmés. | Questions à préparer ; aucun chiffre, mandat ou responsable à inventer. |

Les registres antérieurs ont été écrits avant l'approbation de la roadmap et la réception du modèle ; en cas de divergence chronologique, lire leurs statuts comme historiques, sans les modifier ni en déduire que les autres décisions sont acquises.

## 3. Périmètre et exclusions

**Inclus :** réconciliation des décisions et sources ; contrôle du cahier existant au regard du modèle fourni ; analyse de cohérence et traçabilité exigences/scénarios ; préparation des arbitrages et d'une transmission à S02 ; évaluation documentaire de la capacité à démarrer la suite.

**Exclus :** code, migrations, déploiement, configuration d'infrastructure, comptes, tests sur services ou données réels, accès à des tiers, commandes de service, engagement financier, pilote, approbation du cahier à la place du directeur, création d'un PRD/FRD définitif. Aucun scénario de laboratoire ne doit être présenté comme exécuté. Les travaux S02–S12 ne sont pas réalisés dans S01.

## 4. Découpage et dépendances

| Ordre | Sous-sprint | Objectif et sortie attendue | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 01.1 | [État initial et décisions](SS-01-1-ETAT-ET-DECISIONS.md) | Réconcilier roadmap validée, modèle, cahier, P18 et autorisations ; état des décisions. | 2 h | 1 h | Sources accessibles. |
| 01.2 | [Cahier et cohérence](SS-01-2-CAHIER-ET-COHERENCE.md) | Revue du cahier existant, du modèle et des écarts ; document prêt à soumettre ou liste de corrections. | 3 h | 1 h | 01.1. |
| 01.3 | [Exigences et vérification](SS-01-3-EXIGENCES-ET-VALIDATION.md) | Traçabilité des 36 exigences à leurs scénarios et critères ; clarifier seuils et preuves manquants. | 3 h | 1 h | 01.2 ; aucun test produit exécuté. |
| 01.4 | [Arbitrage et transmission](SS-01-4-ARBITRAGE-ET-TRANSITION.md) | Paquet d'arbitrage, décision consignée si obtenue et relais vers S02. | 2 h | 1 h | 01.1–01.3 ; décisions humaines si demandées. |
| **Total** | | **S01 complet planifié** | **10 h** | **4 h** | **14 h**, soit **3,5 jours d'effort théorique à 4 h/jour**. |

Les sous-sprints sont séquentiels pour leur validation ; une revue peut faire revenir au précédent. Ces chiffres ventilent la **prévision initiale S01** de la roadmap, non des heures mesurées. La roadmap et le cahier ayant déjà fait l'objet de travail, leur temps passé n'est pas connu : **ne pas ajouter automatiquement 14 h au temps déjà consommé ni annoncer un reste précis**. Replanifier les seules tâches restantes après revue des preuves existantes.

## 5. Calendrier, ressources et coûts

- **Durée calendaire de référence :** 2 à 3 semaines relatives, hors attente de décision, examens et indisponibilités ; aucune date ferme. S01 est plus léger que certains sprints suivants.
- **Capacité étudiante indicative :** 8–12 h actives/semaine, à vérifier ; cours généralement 7–13 h en semaine, soirées limitées, certains jours 2 h, samedi variable, dimanche non présumé travaillé. Prévoir pauses et imprévus. Les 4 h humaines de S01 sont une estimation de travail actif, pas une obligation de disponibilité continue.
- **Agent :** préparation documentaire et contrôles, uniquement pendant des sessions et dans les limites des outils et droits. Son travail autonome n'est ni garanti entre sessions ni assimilable à une personne responsable des décisions.
- **Humain :** revue, arbitrage, validation et transmissions ; l'identité et la disponibilité des personnes habilitées restent à confirmer. Les catégories d'heures sont distinctes pour éviter le double comptage.
- **Dépenses directes prévues :** aucune nouvelle dépense envisagée si les ressources locales existent et sont autorisées ; cela ne signifie pas que l'électricité, le matériel, la connexion ou l'usage de l'agent coûtent zéro. Aucune commande ni souscription.
- **Coût complet à valoriser :** `10 h agent × tarif applicable + 4 h humain × taux retenu + dépenses autorisées + quote-part de charges`, sans double comptage. Tarifs et temps réellement consommés inconnus ; les résultats d'étapes déjà accomplies sont à déduire du **reste à faire**, non facturés arbitrairement.

## 6. Vérification avant réalisation et preuves

Pour S01, établir **avant chaque révision documentaire** des critères vérifiables : bonne version et bon modèle ; décisions qualifiées ; correspondance des 36 identifiants et scénarios ; absence de PASS non justifié ; réserves et portes visibles. Une lacune constatée avant correction est un **écart documentaire**, pas un test logiciel rouge. Après correction, vérifier les mêmes critères et conserver version, date, méthode, résultat et lien vers la preuve.

Pour les incréments de développement futurs uniquement : tests exécutables écrits avant le code, échec attendu du comportement manquant — distinct d'une erreur d'infrastructure — puis passage des mêmes assertions après réalisation autorisée. Doubles et tests sur composants réels sont distingués ; aucune assertion n'est supprimée ou affaiblie pour obtenir PASS.

## 7. Critères de fin du sprint — définition de terminé

1. Roadmap et modèle identifiés, statuts chronologiques réconciliés ; faits, recommandations, hypothèses et décisions clairement séparés.
2. Cahier versionné, lisible, cohérent avec son modèle, sources et périmètre ; écarts documentaires corrigés ou explicitement consignés. Son approbation ne peut être attribuée qu'après preuve.
3. Les 36 exigences candidates ont une référence de vérification et un état ; seuils, preuves et responsabilités manquants sont visibles. Aucun test produit n'est déclaré réussi sans preuve.
4. Les décisions attendues, leur responsable pressenti, leur échéance relative, leur blocage et leur preuve sont réunis pour arbitrage ; aucune réponse inventée.
5. Un bilan S01 indique ce qui est fait, non fait, les risques, les décisions et les prérequis de S02 ; validation humaine consignée si obtenue. À défaut, livrable **soumis / en attente**, non clôturé comme approuvé.

**Critère de passage vers S02 :** la documentation S01 peut être transmise après revue avec réserves explicites ; l'accès à des ressources non autorisées reste interdit. La préparation des contraintes et risques de S02 peut se faire sur sources disponibles, mais la décision G1 sur cadre produit, ressources et stack avant implémentation reste distincte. Une approbation du cahier est nécessaire pour le qualifier d'approuvé ; elle n'est pas nécessaire pour signaler une question ou analyser une contrainte documentaire.

## 8. Principaux risques de S01

| Risque | Traitement | Déclencheur d'arrêt ou réserve |
|---|---|---|
| Confondre roadmap validée et cahier approuvé | Tracer chaque décision séparément. | Absence de décision explicite : cahier soumis uniquement. |
| Reprendre une recherche comme preuve | Lier exigences aux scénarios et mentionner NON EXÉCUTÉ. | Test réel absent : ne pas passer à PASS. |
| Modèle de référence traité comme source métier | Utiliser son style et sa structure, pas les faits MLOps. | Technologie ou données du modèle sans origine EM AUTH : retirer ou signaler. |
| Risques de récupération et de révocation sous-estimés | Maintenir MFA forte, double contrôle et tests par cible. | Opérateurs, seuils ou observations absents : réserve bloquante pour pilote. |
| Budget / capacité fictifs | Séparer hypothèses et relevés ; demander devis si la décision l'exige. | Aucune dépense, date ou ressource inventée. |
| Modification de sources | Travailler en copie, nouveaux fichiers séparés. | Stopper si la préservation ne peut être assurée. |

## 9. Documents et prompts

Les quatre fichiers de sous-sprint contiennent chacun entrées, tâches, critères, tests documentaires, risques et transfert. Les [prompts prêts à l'emploi](PROMPTS-SOUS-SPRINTS.md) encadrent leur exécution éventuelle : ils ne constituent ni une exécution ni un mandat d'accès, de dépense ou de code.

## 10. Règle de restitution

À chaque sous-sprint : livrable(s), version, constats, écarts, tests ou contrôles réellement réalisés, décisions obtenues, points en attente, risques et lien vers le suivant. Fin de S01 : présenter le paquet de décision et attendre le choix des responsables lorsque requis, sans déclencher automatiquement les travaux nécessitant une nouvelle autorisation.

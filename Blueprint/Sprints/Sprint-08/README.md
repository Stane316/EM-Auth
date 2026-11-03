# Sprint 08 — Fiabilité, sauvegarde et reprise contrôlée

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 07](../Sprint-07/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier décrit les travaux futurs, leurs conditions et leurs prompts. Il ne crée ni sauvegarde, secret, alerte, panne, restauration, hébergement, compte ou déploiement. La roadmap validée ne vaut pas autorisation générale d'exécution ni approbation du cahier.

## 1. Objectif

Après autorisation et qualification des prérequis, établir et exercer en **environnement synthétique isolé** une stratégie candidate de sauvegarde, de restauration et de supervision. Tester de manière contrôlée des pannes de base de données, d'IdP et de messagerie de test ; mesurer la reprise et les données récupérables ; vérifier que la restauration ne réactive pas silencieusement des droits ou facteurs retirés après la sauvegarde.

Le résultat ne démontre que les scénarios, cibles et versions réellement observés. Un essai local réussi n'est ni un plan de continuité validé pour une organisation, ni un SLA, ni une autorisation de pilote. Un résultat critique échoué ou non démontré bloque la porte de pilote concernée.

## 2. État initial et portes

| Élément | État connu | Conséquence pour S08 |
|---|---|---|
| Roadmap | Validée ; S08 prévoit environnement autorisé, sauvegardes chiffrées, alertes, inventaire des secrets, exercices de panne et restauration. | Plan de référence ; aucune permission générale n'en découle. |
| S01–S07 | Dossiers détaillés rédigés ; exécution, clôture et preuves non attestées. | Chercher les résultats effectifs, sans supposer banc, code, CI ou contrôles existants. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences et seuils restent candidats. |
| G1 | Cadre produit, ressources et stack à approuver avant construction cible. | Ne pas assimiler un exercice fictif à la construction cible ; G1 reste distincte. |
| G2 | Autorisation distincte de PoC synthétique. | Vérifier qu'elle couvre explicitement **S08**, sauvegardes, injection de pannes, restauration isolée, clés fictives, ressources et arrêt. Sinon, demander extension avant action. |
| Hébergement, stockage, email et budget | Fournisseurs, contrats, régions, coûts et moyens inconnus. | Aucun achat, compte, transfert ou envoi externe implicite ; établir des devis seulement si besoin. |

Les registres antérieurs et P18 relatent leur état à la date de rédaction. La roadmap a été validée depuis, mais les autres lacunes ne sont pas réputées levées. Une autorisation S07 ne couvre S08 que si son périmètre le prévoit.

## 3. Périmètre et exclusions

**Inclus après mandat :** inventaire des dépendances et secrets fictifs, copies de données/configurations synthétiques chiffrées et isolées, restauration sur cible séparée, réconciliation des retraits post-sauvegarde, simulations de pannes DB/IdP/SMTP de test, supervision et alertes contrôlées, mesure des délais et points de récupération, procédures et preuves expurgées.

**Exclus :** données et secrets réels, interruption ou restauration de système client, envoi de notifications à des tiers réels, destruction de sauvegardes ou volumes hors mandat, achat/compte/fournisseur non autorisés, bascule DNS ou mise en production, engagement SLA/RTO/RPO chiffré inventé, conformité ou réussite de pilote supposées. Les exercices restent limités aux composants et fenêtres explicitement autorisés.

## 4. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 08.1 | [Mandat et prérequis](SS-08-1-MANDAT-PREREQUIS.md) | Portée G2, preuves S07, environnement, droits et moyens de test. | 3 h | 1 h | Sources disponibles ; mandat avant action technique. |
| 08.2 | [Stratégie de sauvegarde et reprise](SS-08-2-STRATEGIE-REPRISE.md) | Inventaire, frontières, clés, objectifs à définir, protocole de réconciliation. | 4 h | 2 h | 08.1 ; analyse documentaire possible sans exécution. |
| 08.3 | [Tests d'abord et scénarios de panne](SS-08-3-TEST-FIRST.md) | Tests exécutables avant comportement/configuration, préconditions et mesures de reprise. | 4 h | 2 h | Mandat, stratégie et environnement de test valides. |
| 08.4 | [Exercices synthétiques de reprise](SS-08-4-EXERCICES-SYNTHETIQUES.md) | Après autorisation, pannes contrôlées, sauvegarde chiffrée et restauration isolée. | 4 h | 2 h | Tests de 08.3, sauvegarde et cible isolée autorisées. |
| 08.5 | [Bilan et relais S09](SS-08-5-BILAN-TRANSITION.md) | Preuves, mesures, écarts, risques et besoins du MVP synthétique. | 3 h | 1 h | Résultats effectifs de 08.1–08.4. |
| **Total** | | **Sprint complet planifié** | **18 h** | **8 h** | **26 h**, soit **6,5 jours d'effort théorique de 4 h**. |

Ventilation de la prévision S08, non relevé d'heures ni devis. **Durée calendaire indicative : 2 à 3 semaines**, hors attente de mandat, d'environnement ou de prestataire. Une étude documentaire peut avancer sans G2 ; configuration, sauvegarde, coupure, restauration, envoi de message et exécution de code/tests exigent les droits correspondants.

## 5. Ressources, capacité et coûts

- Vérifier avec le propriétaire poste, IdP, base, application, stockage isolé, outil de chiffrement, serveur SMTP ou simulateur fictif, visibilité sur les alertes et capacité de restauration. La sandbox de l'agent n'est pas le poste de l'étudiant ou l'hébergement réel.
- Prévoir une **cible de restauration distincte** et un canal fictif de messagerie/alerte ; empêcher toute sortie vers des destinataires ou services réels non autorisés. Un simulateur documenté peut tester le traitement d'erreur, mais ne prouve pas la délivrabilité d'un fournisseur réel.
- Hypothèse étudiante : 8–12 h actives/semaine à confirmer ; cours généralement 7–13 h, certains jours 2 h, samedi variable et dimanche libre par défaut. Les 18 h agent et 8 h humaines sont des catégories distinctes estimées ; l'agent dépend de sessions et droits disponibles.
- **Devis nécessaires** si infrastructure, stockage isolé, email, supervision ou support externes sont envisagés. Un exercice local avec ressources existantes n'implique pas de nouvel achat ; matériel, énergie, connexion, temps humain et tarif éventuel de l'agent restent inconnus.
- Formule : `18 h agent × tarif applicable + 8 h humain × taux retenu + dépenses autorisées + quote-part des charges`, à recalculer selon heures constatées et sans double comptage. Aucun fournisseur, compte ou dépense n'est engagé par ce plan.

## 6. Principes de sauvegarde et de restauration

- Inventorier données d'identité, bases, configuration et politiques IdP/BFF, versions, éventuels journaux de retrait, clés/certificats et dépendances réellement nécessaires. Identifier ce qui est sauvegardé, non sauvegardé, à recréer ou à requalifier ; ne pas exporter de données réelles pour le laboratoire.
- Chiffrer les sauvegardes fictives et les isoler du système sauvegardé selon le risque ; restreindre séparément les accès à la copie et aux clés. Le mode de récupération de clés et les personnes habilitées doivent être prévus : une copie chiffrée dont la clé est perdue ne constitue pas une reprise démontrée. Une réplication peut propager une erreur ou une suppression.
- Restaurer dans un environnement propre et distinct, avec versions compatibles, accès contrôlés et **communications externes neutralisées par défaut** ; empêcher notifications réelles, écrasement d'une source ou connexion accidentelle à une application hors périmètre.
- Avant toute réouverture, réconcilier à partir d'une **source indépendante et fiable** les suspensions, retraits de droits, facteurs compromis et événements postérieurs au point restauré. En laboratoire, cette source peut être une trace synthétique séparée explicitement conservée pour l'essai ; elle ne démontre pas qu'une telle source existe en production. Si la trace est absente ou non fiable : état INCONNU, maintenir fermés les accès concernés et demander requalification ; ne pas reconstruire des droits d'après le seul snapshot.
- Vérifier droits et facteurs sur les cibles incluses, puis les parcours valides et invalides. Un import de base terminé ou un démarrage d'IdP n'est pas une preuve de reprise métier sûre. Réouverture uniquement sur décision de la personne habilitée pour l'environnement concerné.

## 7. Mesure de reprise : observations et objectifs distincts

Définir avant essai : instant d'événement fictif `t0`, instant du point de données effectivement récupérable `tp`, début de restauration `tr`, et instant `tv` où le parcours métier **sûr**, y compris réconciliation, est vérifié pour les cibles du périmètre. Consigner cadence, horloges, opérations de référence et incertitudes.

- **Durée observée de reprise** : `tv − t0` selon le début d'incident choisi ; présenter séparément la durée technique `tv − tr`. Ce sont des mesures de laboratoire, pas un RTO convenu.
- **Perte de données observée / point récupérable** : identifier les écritures fictives attendues et la dernière écriture réellement récupérable ; comparer l'instant de l'événement `t0` au point `tp`, en précisant trous, journaux ou WAL utilisés, incertitudes et cohérence entre bases. L'heure de fin d'une copie ne suffit pas à identifier le dernier point récupérable. Ceci n'est pas un RPO convenu.
- Les **objectifs RTO/RPO** sont des seuils futurs à décider selon le périmètre. Sans objectif approuvé, aucune conformité métier n'est affirmée ; une cible ou écriture non observable est INCONNUE. Les résultats ne prédisent pas les durées d'un futur service réel.

## 8. Test-first et preuves

Après mandat, écrire les tests exécutables avant les comportements ou configurations de sauvegarde, alerte et reprise à créer. En environnement valide, constater l'échec attendu d'un comportement nominal manquant ; après réalisation, rejouer les **mêmes assertions**. Une panne d'outil, de stockage, de clé ou de cible de test est BLOCKED/INCONNUE, pas un rouge fonctionnel.

Préparer aussi les scénarios négatifs. Un refus sûr déjà actif — par exemple une restauration refusée sans clé — peut passer dès le départ : ne pas affaiblir la protection pour fabriquer un rouge. Une correction légitime de test est motivée, versionnée et retestée ; aucune assertion n'est supprimée pour forcer PASS.

Distinguer sauvegarde réellement chiffrée et restaurée dans le laboratoire, simulations unitaires/doubles, panne contrôlée sur composants de test réels et notification vers un simulateur. Une copie ou un double seul ne prouve pas la reprise d'une infrastructure réelle. Aucune clé, secret, jeton ou donnée personnelle réelle dans les preuves.

## 9. Scénarios candidats S08

| ID | Scénario | Résultat attendu / limite |
|---|---|---|
| S08-T01 | Inventaire et copie fictive | Données/configuration et versions nécessaires identifiées ; copie chiffrée et isolée selon politique de test. |
| S08-T02 | Clé ou droit manquant | Déchiffrement/restauration non autorisés refusés ; indisponibilité de clé ou d'outil qualifiée sans fuite de secret. |
| S08-T03 | Sauvegarde corrompue ou incompatible | Vérification détecte l'écart, restauration sûre interrompue ; aucune réouverture implicite. |
| S08-T04 | Restauration isolée | Récupération sur cible distincte, sans notification réelle ni écrasement de source ; contrôler versions et données effectivement restaurées. |
| S08-T05 | Retrait post-sauvegarde | Rejouer une suspension et un retrait fictifs depuis une trace indépendante de test ; refus confirmé sur cibles incluses avant réouverture. |
| S08-T06 | Trace indépendante manquante | Maintenir fermés les accès concernés ; résultat INCONNU et requalification requise, pas de résurrection silencieuse. |
| S08-T07 | Panne DB ou IdP de test | Simuler dans le périmètre autorisé ; actions sensibles refusées si état requis indisponible ; alerte et effets observés. |
| S08-T08 | Panne SMTP fictif | Erreur et reprise/escalade observées sans envoyer de message réel ; aucune délivrabilité fournisseur déduite. |
| S08-T09 | Alerte ou collecte absente | Perte de visibilité signalée ou état INCONNU ; absence de données ne vaut pas santé. |
| S08-T10 | Mesure et reprise | Consigner `t0`, `tp`, `tr`, `tv`, pertes et incertitudes ; comparer uniquement à un seuil préalablement approuvé s'il existe. |

Correspondances candidates : REQ-13-21/T13-21 (panne), 22/22 (journaux), 26/26 (sauvegardes), 27/27 (réconciliation), 28/28 (support), 29/29 (objectifs), 34/34 (maintenance), 35/35 (incidents) ; exercices [P10](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md), [P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md) et [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md). Vérifier la portée exacte ; un scénario S08 ne satisfait pas automatiquement toute une exigence. **Tous les scénarios de ce plan sont NON EXÉCUTÉS.**

## 10. Définition de terminé

1. Mandat G2 et autorisations S08 couvrant chaque action, environnement et arrêt ; prérequis S07 réellement documentés, sinon exécution technique BLOCKED.
2. Inventaire des composants, données, secrets fictifs, dépendances, responsabilités, isolation et objectifs de laboratoire définis ou inconnues explicitement consignées.
3. Tests exécutables écrits avant comportement/configuration et échec attendu du nominal manquant observé en environnement valide ; mêmes assertions rejouées, sans affaiblissement. Pannes et négatifs déjà passants classés correctement.
4. Copie de laboratoire chiffrée réellement restaurée sur cible distincte ; intégrité, versions, communications externes et droits de test contrôlés ; aucun secret dans les preuves.
5. Retraits post-sauvegarde réconciliés depuis une source de test indépendante ; si trace ou cible indisponible, accès concernés fermés et état INCONNU, pas de réouverture automatique.
6. Pannes DB/IdP/SMTP et alertes réellement testées dans la portée autorisée, avec mode réel/double précisé ; limites de délivrabilité et d'infrastructure réelle documentées.
7. Mesures `t0`, `tp`, `tr`, `tv`, données perdues et incertitudes consignées ; comparaison aux seuils uniquement s'ils sont convenus. Échec ou absence d'une preuve critique bloque la porte de pilote concernée.
8. Bilan et relais S09 avec versions, preuves, écarts, décisions et état des ressources ; approbation seulement si effectivement reçue.

## 11. Risques et réponses

| Risque | Réponse | Si non résolu |
|---|---|---|
| G2, environnement ou S07 non établis | Préparer les documents ; demander mandat spécifique. | Exécution technique BLOCKED. |
| Perte de clé ou copie inaccessible | Séparer et protéger les accès ; prévoir récupération autorisée de la clé. | Restauration non démontrée. |
| Ancien snapshot réactive des droits | Réconciliation depuis trace indépendante fiable, refus par cible. | Accès concernés fermés ; pilote bloqué sur ce point. |
| Cible de restauration reliée à un service réel | Isoler et neutraliser communications et notifications. | Arrêter immédiatement et escalader. |
| RTO/RPO inventés ou mal mesurés | Identifier événement, point récupérable réel, mesure métier et incertitudes. | Conclusion métier INCONNUE. |
| Alerte non reçue ou SMTP simulé | Vérifier collecte, canal fictif et escalade ; noter limites du simulateur. | Visibilité/délivrabilité non démontrée. |
| Exercice destructif ou fuite | Périmètre écrit, arrêt, fixtures et preuves expurgées. | Suspendre et traiter selon mandat. |

## 12. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Pour chaque étape : mandat, version, cibles, données fictives, mode de preuve, résultats réellement observés, pertes/délais, écarts, décisions et conservation. Ne pas lancer S09 automatiquement.

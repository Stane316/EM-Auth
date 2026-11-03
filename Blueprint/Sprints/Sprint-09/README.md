# Sprint 09 — MVP synthétique intégré, sécurité et utilisabilité

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 08](../Sprint-08/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier rédige le sprint, ses sous-sprints et leurs prompts. Il ne réalise aucun MVP, test, recrutement, collecte, déploiement ou pilote. La roadmap validée ne vaut ni approbation du cahier ni autorisation générale d'exécution.

## 1. Objectif

Après autorisation et qualification des prérequis, réunir les parcours prioritaires du **MVP synthétique** et les éprouver de bout en bout sur une pile de laboratoire réellement exécutée, avec utilisateurs, comptes et données fictifs. Vérifier la couverture des besoins candidats **M01 à M13**, les scénarios de sécurité, l'accessibilité, le support, les effets d'une coupure réseau et la restauration selon leur portée effective.

Un résultat de laboratoire ne démontre ni la valeur métier chez un client, ni la conformité, ni l'aptitude au pilote réel. La présence d'une interface ou d'un test automatisé ne prouve pas l'accessibilité globale ou la sécurité. Les besoins sans seuil, opérateur, client ou preuve restent explicitement inconnus ou non exécutés.

## 2. État initial et portes

| Élément | État connu | Conséquence pour S09 |
|---|---|---|
| Roadmap | Validée ; S09 prévoit intégration, tests E2E, accessibilité, support et vérification M01–M13. | Référence de planification, non mandat d'exécution. |
| S01–S08 | Dossiers rédigés ; exécution, clôture et preuves non attestées. | Vérifier chaque prérequis réellement disponible ; ne pas supposer un MVP ou une restauration existants. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences et seuils restent candidats. |
| G1 | Cadre produit, ressources et stack avant construction cible. | Distinct du laboratoire fictif ; ne pas le déclarer franchi. |
| G2 | Autorisation distincte de PoC synthétique. | Vérifier si sa portée couvre explicitement **S09**, écriture/exécution, composants, appareils, réseau, panne, sauvegarde et acteurs fictifs ; sinon demander extension. |
| G3 | Autorisations, cas réel, responsables, sécurité, support et conditions de pilote. | Reste distincte : aucune donnée client ni pilote réel n'est autorisé par S09. |
| Utilisateurs, moyens et budget | Client, participants, appareils, opérateurs et fournisseurs inconnus. | N'inventer aucun recrutement, aucun achat ni disponibilité ; un test par l'équipe ne vaut pas validation métier. |

P18 reste un constat historique de blocage pour construction cible et pilote. La validation postérieure de la roadmap ne démontre pas la levée des autres lacunes. Un mandat antérieur ne couvre S09 que si son périmètre le prévoit.

## 3. Périmètre et exclusions

**Inclus après mandat :** raccordement des éléments synthétiques existants ; scénarios intégrés sur IdP, BFF/application, API et base de laboratoire effectivement exécutés ; tests de sécurité et de panne, poste partagé, clavier et assistance ; relecture M01–M13 et des exigences P13 ; restauration et support dans leur portée autorisée ; rapport des écarts, seuils et preuves.

**Exclus :** pilote ou application cliente réels, données personnelles réelles, collecte d'enregistrements ou recrutement non autorisé, simulation de phishing sur personnes réelles, production, achat, compte tiers, envoi de messages réels, certification de sécurité/WCAG ou conformité juridique, engagement SLA, validation commerciale sans utilisateurs. Aucun contournement MFA ni promesse de fonctionnement hors ligne.

## 4. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 09.1 | [Mandat et prérequis](SS-09-1-MANDAT-PREREQUIS.md) | Vérifier G2, composants et preuves antérieures ; délimiter le laboratoire. | 3 h | 1 h | Sources disponibles ; mandat avant action technique. |
| 09.2 | [Périmètre et couverture M01–M13](SS-09-2-PERIMETRE-COUVERTURE.md) | Construire la matrice besoins–exigences–parcours–preuves et décisions ouvertes. | 3 h | 2 h | 09.1 ; analyse documentaire possible sans exécution. |
| 09.3 | [Tests d'abord et parcours E2E](SS-09-3-TEST-FIRST-E2E.md) | Tests exécutables avant changements, jeux fictifs et catégories de preuve. | 4 h | 2 h | Contrat 09.2, banc et mandat valides. |
| 09.4 | [Essais intégrés sécurité et UX](SS-09-4-ESSAIS-INTEGRES.md) | Après autorisation, essais E2E, sécurité, panne, poste partagé et assistance. | 4 h | 2 h | Tests 09.3, pile réelle de laboratoire et moyens autorisés. |
| 09.5 | [Bilan et relais S10](SS-09-5-BILAN-TRANSITION.md) | Écarts, couverture, risques et conditions d'un éventuel pilote. | 2 h | 1 h | Résultats effectifs de 09.1–09.4. |
| **Total** | | **Sprint complet planifié** | **16 h** | **8 h** | **24 h**, soit **6 jours d'effort théorique à 4 h/jour**. |

Ventilation de la prévision S09 de la roadmap, non relevé d'heures ni devis. **Durée indicative : 2 à 3 semaines calendaires**, hors attente de mandat, de moyens ou de décision. L'étude documentaire peut avancer sans G2 ; écriture/exécution de code, intégration, essais, panne et collecte exigent les droits couvrant chaque action.

## 5. Ressources, personnes et coûts

- Vérifier avec les propriétaires : poste, IdP, BFF/application, API et base de test, support, sauvegarde/restauration, navigateurs, lecteur d'écran, clavier, appareils et réseau. Aucun composant n'est supposé disponible parce qu'un sprint a été planifié.
- Un E2E « réel » signifie des **composants de laboratoire réellement exécutés**, pas des données ou applications clientes. Les doubles, authentificateurs virtuels, canaux simulés et procédures de support jouées doivent être clairement identifiés.
- Des participants humains ne sont pas présumés disponibles : recrutement, information, volontariat, traitement de données et éventuels enregistrements exigent mandat et cadre juridique adaptés. N'exiger ni secret, biométrie, pièce d'identité ni diagnostic médical. Une revue par l'équipe n'est pas une validation représentative.
- Hypothèse étudiant à confirmer : 8–12 h actives/semaine, cours généralement 7–13 h, certains jours 2 h, samedi variable, dimanche libre par défaut. Les 16 h agent et 8 h humaines sont distinctes et estimées ; disponibilité de l'agent non garantie.
- **Devis requis si environnement externe, outil, équipement ou assistance payants.** Un laboratoire local avec ressources autorisées n'implique pas de nouvel achat ; matériel, énergie, connexion, travail humain et tarif agent restent inconnus. Formule : `16 h agent × tarif applicable + 8 h humain × taux retenu + dépenses autorisées + charges`, sans double comptage.

## 6. Couverture M01–M13 et portée des preuves

La matrice ci-dessous est une **checklist candidate**, non un résultat. Les exigences P13 sont aussi à relire séparément ; aucun besoin n'est clos simplement parce qu'il figure dans ce tableau.

| Besoin | Vérification synthétique ou documentaire | Limite / preuve future |
|---|---|---|
| M01 — périmètre et mandats | Inventorier application, API, chemins et rôles fictifs ; tester les chemins autorisés du laboratoire. | Aucun propriétaire ou mandat client réel supposé. |
| M02 — identité et enrôlement | Invitation et rapprochement fictifs, refus de lien expiré ou ambigu. | Vérification de l'identité réelle non démontrée. |
| M03 — authentification forte | Tester politique candidate et facteur résistant au phishing pour privilèges/sensible selon équipement autorisé. | Distinguer authentificateur virtuel/physique ; pas de niveau d'assurance automatiquement acquis. |
| M04 — récupération | Simuler perte, fraude, preuve indépendante et double contrôle. | Rôles joués ne prouvent pas deux opérateurs réels ni un support disponible. |
| M05 — suspension et retrait | Vérifier chaque cible de test et fenêtre résiduelle des sessions/jetons. | Cible non observée = INCONNU ; seuil métier à convenir. |
| M06 — autorisation | Refus côté ressource/API fictive pour utilisateur sans droit. | Aucun contrôle métier d'une application réelle n'est démontré. |
| M07 — intégration | Tester OIDC retenu, redirection et assertions invalides sur pile de laboratoire. | Doubles et composants réels distingués ; compatibilité client non démontrée. |
| M08 — sessions et panne | Rejeu, expiration, poste partagé et coupure contrôlée. | Pas de promesse hors ligne ou de déconnexion globale. |
| M09 — traçabilité | Contrôler journaux, alertes et absence de secrets dans le périmètre testé. | Couverture et rétention réelles à qualifier. |
| M10 — données et obligations | Revoir catégories, finalités, rôles et transferts hypothétiques. | Qualification juridique et autorisations réelles encore nécessaires. |
| M11 — exploitation et continuité | Vérifier preuves autorisées de support, sauvegarde, restauration et réconciliation. | Support fictif et reprise locale ne prouvent pas une exploitation réelle. |
| M12 — aide et accessibilité | Clavier, focus, lecteur si disponible, aide et parcours de récupération. | Périmètre testé seulement ; aucune conformité WCAG générale revendiquée. |
| M13 — sortie et coûts | Examiner export/mapping fictifs, facteurs non portables et TCO incomplet. | Coûts, contrat et migration réelle à décider ; pas de budget inventé. |

## 7. Test-first et catégories de preuve

Après mandat, écrire des tests exécutables **avant tout comportement ou modification** à réaliser ; en environnement valide, constater un échec du parcours nominal manquant et documenter sa cause, puis rejouer les **mêmes assertions** après correction. Une panne d'IdP, de base, de navigateur ou un dispositif absent est BLOCKED/INCONNU, pas un rouge fonctionnel.

Écrire aussi les tests négatifs en amont : un refus sûr déjà actif peut passer dès le départ. Ne pas affaiblir sécurité ou assertions pour créer un rouge ou forcer PASS ; motiver et retracer toute correction légitime du test et retester. Distinguer : test unitaire/double ; E2E sur composants de laboratoire réellement exécutés ; authentificateur virtuel ou physique ; simulation de support et participation humaine réelle autorisée ; exercice isolé de restauration. Une preuve dans une catégorie ne remplace pas les autres.

## 8. Scénarios intégrés candidats S09

| ID | Scénario | Résultat attendu / limite |
|---|---|---|
| S09-T01 | Inventaire et enrôlement fictifs | Mandat de test, compte non ambigu et invitation valide ; lien expiré ou rejoué refusé. |
| S09-T02 | Connexion et action sensible | OIDC et facteur fort selon politique ; contrôle d'accès côté ressource ; faux contexte ou droit absent refusé. |
| S09-T03 | Perte et récupération | Preuve indépendante, double contrôle et notification fictive ; usurpation refusée ; rôles simulés signalés. |
| S09-T04 | Suspension et révocation | Mesurer les refus par cible avec sessions/jetons fictifs ; cible non observée = INCONNU. |
| S09-T05 | Poste partagé et déconnexion | Session locale et cache contrôlés, rejeu refusé ; autres sessions évaluées séparément. |
| S09-T06 | Coupure réseau avant puis après effet | Avant envoi, aucun succès supposé ; après effet avant réponse, état INCONNU jusqu'à vérification autorisée, pas de réémission aveugle. |
| S09-T07 | Clavier, focus et assistance | Parcours et erreurs observés sur équipements autorisés ; lecteur et facteurs physiques non disponibles = NON EXÉCUTÉ. |
| S09-T08 | Sauvegarde et restauration | Preuve réelle de laboratoire : cible isolée, réconciliation post-sauvegarde et accès vérifiés ; sinon NON EXÉCUTÉ. |
| S09-T09 | Journaux et alertes | Événements attendus et perte de collecte ; aucune donnée personnelle réelle ou secret dans les preuves. |
| S09-T10 | Sortie et coûts | Contrôler mapping/export fictifs si autorisés, facteurs non portables et TCO à compléter ; aucune migration réelle prétendue. |

Sources : [MVP P12](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/MVP_SCOPE.md), [36 exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [traçabilité P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md), [UX P14](../../../EM-AUTH/05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md), [reprise P17](../../../EM-AUTH/08-OPERATIONS/OPERATIONS_EXERCISES.md). Vérifier chaque lien sémantique ; **tous les scénarios S09 sont NON EXÉCUTÉS** à ce stade.

## 9. Définition de terminé et jalon J2

1. Mandat G2 et portée S09 attestés pour chaque action ; prérequis S08 et composants réellement documentés, sinon action technique BLOCKED.
2. Couverture M01–M13 et exigences pertinentes P13 revue : scénario, preuve, état, décision et lacunes explicites ; aucun N/A sans justification ni remplacement d'un contrôle critique.
3. Tests exécutables écrits avant changement ; échec attendu du comportement nominal manquant observé en environnement valide ; mêmes assertions rejouées, sans affaiblissement.
4. Parcours E2E et scénarios critiques réellement exécutés sur la pile de laboratoire dans les limites autorisées ; doubles, appareils et cibles non observés sont identifiés, sans PASS global implicite.
5. Support et restauration effectivement démontrés dans leur périmètre contrôlé si l'on propose de franchir **J2** ; simulations et personnes réelles sont distinguées. Si l'un manque ou si un contrôle critique échoue : J2 BLOCKED ou INCONNU selon le cas.
6. Rapport des écarts, risques, seuils à définir, responsabilités et preuves expurgées ; aucune conformité, valeur métier ou acceptation client déduite du laboratoire.
7. Bilan et relais S10 remis pour décision ; G3 reste distincte et requiert notamment client/application identifiés, autorisations, évaluation juridique, revue de sécurité et support appropriés. Pas de pilote automatique.

## 10. Risques et réponses

| Risque | Réponse | Si non résolu |
|---|---|---|
| G2 ou prérequis S08 absents | Étude documentaire ; identifier éléments manquants. | Exécution technique BLOCKED. |
| Tests à doubles pris pour E2E réel | Qualifier composants et mode de chaque preuve. | Parcours intégré réel NON EXÉCUTÉ. |
| Déduction de valeur métier sans utilisateurs | Séparer constat technique, retour fictif et validation client. | Utilité/adoption réelles INCONNUES. |
| Récupération ou support simulés assimilés au réel | Documenter acteurs, mandats et limites ; vérifier avant pilote. | J2 ou G3 bloqués selon la preuve manquante. |
| Coupure après effet provoquant un doublon | État INCONNU, contrôle autorisé et aucune réémission aveugle. | Risque de mutation non contrôlée. |
| Accessibilité revendiquée à partir d'un échantillon | Noter appareils, tâches et limites ; revue complète ultérieure. | Aucune conformité globale. |
| Données ou participants réels non autorisés | Données fictives ; mandat et cadre éthique/juridique si personnes. | Arrêt et escalade. |

## 11. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Chaque restitution précise versions, périmètre, mandat, scénarios, modes de preuve, résultats réellement observés, écarts et seuils ouverts. Ne pas lancer S10 automatiquement.

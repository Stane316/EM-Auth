# P12 — Hypothèses produit, recherche terrain et métriques
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Périmètre](MVP_SCOPE.md) · [Guide terrain P02](../01-DISCOVERY/P02_DISCOVERY_AND_PILOT.md) · [Juridique P03](../01-DISCOVERY/LEGAL_ASSESSMENT.md) · [Bilan P12](../00-GOVERNANCE/P12_PHASE_REPORT.md). Toutes les hypothèses sont **NON VÉRIFIÉES** et les huit exercices proposés **NON EXÉCUTÉS**.

## 1. Hypothèses réfutables et observations requises
| ID | Hypothèse, pas fait | Méthode autorisée / signal contradictoire | Changement si infirmée |
|---|---|---|---|
| H12-01 | Une organisation avec une application interne ressent un problème d'accès non couvert. | Entretien neutre et observation du processus actuel, comparaison à l'existant ; aucun problème concret ou existant satisfaisant = hypothèse affaiblie. | Préférer accompagnement existant, autre cas ou arrêt de l'investissement. |
| H12-02 | Application et API sont intégrables et leurs accès directs maîtrisables. | Inventaire du propriétaire et essai P09 dûment autorisé ; chemin non fermable ou protocole incompatible = échec pour application. | Changer application ou offre ; ne pas masquer limites. |
| H12-03 | Comptes et retraits sont administrés par une autorité identifiée avec données fiables. | Examiner procédure fictive puis preuve client autorisée ; responsabilité ou réconciliation absente = hypothèse non satisfaite. | Définir gouvernance client ou renoncer au cas. |
| H12-04 | Les utilisateurs peuvent utiliser un facteur fort et un secours accessible, y compris dispositifs partagés. | Tests d'usage sur appareils disponibles avec participants appropriés ; incompatibilités ou exclusion non résolues. | Autre facteur fort, accompagnement ou autre cas ; ne pas supprimer MFA privilèges. |
| H12-05 | Processus de retrait et récupération manuels suffisent initialement. | Mesurer volume, charge, couverture et délais par cible ; erreur ou délai hors seuil convenu. | Automatiser/ajouter capacité en MUST ou réduire portée. |
| H12-06 | Le client peut assumer les responsabilités, accès et coût complet. | Comparer TCO P11, devis et modèle de service P10, sans pression d'achat ; absence de ressources ou couverture. | Proposer existant/prestation alternative ou renoncer. |
| H12-07 | Parcours apporte une amélioration utile et acceptable à son coût total. | Baseline et tests sur périmètre identique, retours d'utilisateurs et acheteur ; absence d'amélioration ou coût disproportionné. | Revoir proposition, cible, ou ne pas construire. |
| H12-08 | Conditions de traitement et de transfert permettent le service prévu. | Cartographie/acteurs, conseil et démarches applicables P03 ; traitement ou destination non autorisé. | Modifier flux/fournisseur ou ne pas traiter les données. |

## 2. Protocole de recherche proposé
1. Préparer questions ouvertes : comment accès est-il demandé, approuvé, créé et retiré ? Qu'arrive-t-il lors de perte de téléphone, panne réseau ou départ urgent ? Quels outils, responsables, aides et coûts existent ? Ne pas suggérer qu'une solution IAM est nécessaire.
2. Recruter avec autorisation et diversité de rôles : décideur, propriétaire application, utilisateur, support/opérateur, personnes avec besoins d'accessibilité et utilisateurs d'appareils variés. Sélection pragmatique non représentative ; ne pas inventer effectifs ou dates. Ne pas exiger de handicap déclaré pour participer.
3. Information transparente, base appropriée et collecte minimale après examen P03 ; pseudonymiser notes, conserver séparément contacts, protéger accès, définir durée, droits et destruction ; ne pas collecter mots de passe, codes, jetons, copies de pièces ou données réelles sans nécessité et autorisations. Distinguer permission de participer d'une base juridique automatiquement valide.
4. Comparer parcours existant et options de service, mesurer temps et erreurs avec même tâche et profil ; le laboratoire fictif n'est pas une preuve de déploiement réel. Coûts et intégrations ne sont testés qu'avec autorisations et limite financière.
5. Journaliser hypothèse, date, rôle/profil sans identité inutile, question, observation brute expurgée, interprétation, limites de recrutement et effet sur décision. Conserver cas négatifs ; ne pas extrapoler une observation à l'ensemble du Bénin.

## 3. Dictionnaire de mesures proposé
**Aucune valeur de référence, cible, fréquence, dénominateur final ni résultat n'est disponible.** Fixer source et période, unité d'observation, contrôle de qualité et autorisation avant collecte ; mesurer absence et anomalies séparément. Lorsque dénominateur nul, indicateur = NON CALCULABLE, pas 0 % ou 100 %. Ventilation par environnement et rôle ; aucun groupe identifiable de trop petite taille dans rapports partagés.

| ID | Mesure et formule | Source / traitement et limites |
|---|---|---|
| MET12-01 | `connexions complètes à la ressource / tentatives valides commencées` sur période, par cohorte. | Client/RP et sondes ; préciser tentatives distinctes, retries et filtres. Identifiants sciemment erronés exclus de cette mesure mais suivis séparément ; échec de réseau ou MFA inclus ; traces manquantes INCONNU. |
| MET12-02 | `utilisateurs éligibles ayant facteur requis actif / utilisateurs éligibles` au point de mesure. | Source autoritaire et IdP ; mesurer privilégiés séparément et qualité rapprochement ; l'enrôlement n'est pas preuve d'usage ni de protection totale. |
| MET12-03 | Temps `t_dernier_refus − t_ordre_autorisé` par utilisateur et cible, rapporter maximum par scénario, distribution si échantillon suffisant et cibles non observées. | Horloges synchronisées, méthode STT P07 ; sans observation de tous les chemins résultat global INCONNU. Un seuil reste à convenir. |
| MET12-04 | `récupérations clôturées avec preuves de contrôle et notifications / récupérations clôturées`, plus délai et refus. | Dossiers expurgés contrôlés par responsable ; un refus de demande frauduleuse est un résultat sûr, pas un échec UX. |
| MET12-05 | `utilisateurs éligibles distincts ayant accompli une tâche autorisée au moins une fois / utilisateurs éligibles` pendant période. | Sources minimales RP ; signal d'usage non causal, pas mesure de satisfaction ou sécurité ; autorisation et minimisation P03. |
| MET12-06 | Durée médiane/dispersion de tâche, taux de complétion et demandes d'aide par scénario et profil. | Test d'usage consenti/autorisé, protocole identique à baseline ; petit échantillon qualitatif non représentatif. |
| MET12-07 | `heures support + exploitation par période`, coûts externes et internes par rôle ; TCO total séparé. | Feuilles de temps/devis et P11 ; pas de division par utilisateur si la base ou couverture est incohérente. |
| MET12-08 | Incidents/écarts observés, temps de détection et état de couverture. | Journal d'incident et signalement ; absence de détection ne prouve pas absence d'incident ; pas de risque quantifié sans données. |

## 4. Tests produit et preuves à réunir
Avant test : autorisation de lieu, outils et personnes, tâches fictives, limites de coût et protocole ; pas d'intrusion ni production sans mandat écrit. Noter préconditions, environnement/versions, rôle, attendu et observé, critère, données manquantes, limites, statut PASS/FAIL/INCONNU/NON APPLICABLE justifié ou NON EXÉCUTÉ, responsable et retest. **Aucun des tests suivants n'a eu lieu.**

| Test | Scénario et critère proposé |
|---|---|
| PRO12-01 | Cartographier cas actuel avec propriétaire, app et API ; toutes les cibles et responsabilités identifiées ; accès direct non traité = échec du périmètre. |
| PRO12-02 | Simuler arrivée et accès : identifiant non approuvé ou mauvais rôle refusé ; identité approuvée et seul droit autorisé fonctionnent. |
| PRO12-03 | Essai d'authentification forte pour privilège et utilisateurs concernés ; méthodes adaptées, pas de contournement par récupération faible ; appareil et compatibilité consignés. |
| PRO12-04 | Simuler perte de facteur et fraude au support ; preuve indépendante et double contrôle sensible, notification et refus si doute ; pas de secret conservé. |
| PRO12-05 | Simuler retrait sur IdP, RP et API ; chronométrer chaque cible, dernier refus sous seuil futur ; cibles non observées = INCONNU. |
| PRO12-06 | Tâches clavier/lecteur d'écran, appareil mobile/partagé et connexion dégradée ; aide compréhensible, aucune fuite de session ou bypass ; noter besoins et limites WCAG 2.2. |
| PRO12-07 | Comparer baseline et option avec même scénario et coûts/support ; modèle P11 complet ou signalé incomplet et données sans extrapolation. |
| PRO12-08 | Exercice fictif de panne/restauration et ré-enrôlement pour sortie ; droits retirés non ressuscités, assistance et acteur identifiés. |

## 5. Règle de décision
Des retours favorables ne remplacent pas les portes sécurité ; une observation négative peut changer le segment ou l'offre, pas simplement justifier plus de fonctionnalités. Réviser fiches, décisions et risques selon preuves, puis soumettre le périmètre complet au directeur en fin de programme. Accord client et autorisations restent nécessaires avant l'essai réel ; pas d'approbation intermédiaire requise pour poursuivre P13–P18.

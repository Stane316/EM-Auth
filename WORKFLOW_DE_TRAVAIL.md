# Workflow de travail — recherche, implémentation et bilans

**Directive permanente du propriétaire du dépôt.** Ce fichier s’applique à chaque recherche, modification, vérification ou implémentation effectuée pour ce dépôt, dès maintenant.

## Règle obligatoire avant tout bilan dans le chat

1. Terminer le travail demandé et produire/mettre à jour les livrables pertinents dans le dépôt.
2. Contrôler les fichiers concernés : statut Git, différences, liens, tests/contrôles adaptés et absence de secrets accidentels.
3. Ajouter uniquement les fichiers relevant de ce travail. Préserver les modifications préexistantes et ne pas embarquer des changements sans rapport.
4. Créer un commit sur **la branche courante de la session**.
5. Pousser ce commit sur `origin/<branche courante>`.
6. Vérifier que `HEAD` correspond au commit distant (par exemple `git rev-parse HEAD` et `git rev-parse origin/<branche courante>`) et que les livrables concernés ne restent pas modifiés/non suivis.
7. **Seulement après ces étapes**, envoyer le bilan dans le chat en indiquant le commit et le résultat du push.

Aucun bilan d’avancement ou bilan final présentant le travail comme terminé ne doit précéder le commit et le push. Les appels d’outils nécessaires à l’exécution ne remplacent pas cette règle. Si la commande de commit, l’authentification ou le push échoue, ne pas prétendre que les livrables sont synchronisés : résoudre le blocage lorsque c’est sûr; sinon, signaler explicitement l’échec et l’état exact.

## Protection du dépôt et de la branche

- Travailler uniquement sur la branche courante fournie par Arena. Ne pas la renommer, ne pas basculer vers une autre branche et ne pas créer/pousser une branche de remplacement.
- Ne jamais forcer un push pour contourner un rejet. Si la branche distante a avancé, récupérer et intégrer son travail sans écraser les commits distants ni les changements locaux; vérifier les conflits et préserver le workspace.
- Ne pas inclure dans le commit des changements préexistants ou sans rapport simplement pour obtenir un arbre propre. Les nommer comme non commités dans le bilan si cela aide à clarifier le périmètre.
- Préserver les répertoires de reconstruction, documents historiques, preuves et autres travaux non visés. Ne supprimer ni déplacer ces éléments sans demande explicite.
- Ne jamais commiter de secrets, identifiants, jetons ou données personnelles sensibles.

## Recherches et vérifications

- Toute recherche menée pour le projet doit laisser ses conclusions et sources utiles dans un livrable du dépôt (ou actualiser le livrable de recherche approprié), puis suivre intégralement la séquence commit → push → vérification avant le bilan.
- Distinguer faits observés, résultats exécutés, preuves historiques déclarées, hypothèses et inconnues. Ne pas transformer une référence, un test non exécuté ou une proximité thématique en preuve ou acceptation.
- Lancer les contrôles adaptés au périmètre et consigner leurs limites; ne pas faire de revendication plus large que les résultats.

## Autorisation de phase

Les commits et pushes de documentation ou d’implémentation ne constituent pas un feu vert pour la phase suivante. Respecter les portes de validation et attendre toute autorisation explicite déjà demandée. Une roadmap validée autorise sa planification, pas l’exécution automatique de ses sprints, dépenses, accès externes, traitement de données ou phase suivante.

## Autonomie technique et résolution des problèmes

Cette section est une règle permanente pour toute la mission. L’agent assume la responsabilité technique complète dans le périmètre autorisé du projet et ne sollicite pas une validation pour chaque décision technique ordinaire. Les approbations stratégiques, financières, juridiques, de production et d’opérations sensibles restent distinctes.

### 5.1 Autorisation d’installation et d’utilisation des outils

Le propriétaire autorise l’installation, la configuration et l’utilisation des outils nécessaires aux tâches relevant du périmètre du projet, sans demande d’approbation supplémentaire par outil. Cela comprend notamment les dépendances, bibliothèques, frameworks de test, outils de développement et de vérification, services locaux, bases de données, simulations, environnements de test et outils de génération documentaire.

Pour chaque installation ou mise en place, l’agent doit :

- vérifier la compatibilité des versions et respecter les conventions du dépôt;
- éviter les dépendances et services inutiles; choisir une solution locale ou de développement quand elle répond au besoin;
- documenter les outils, versions, commandes et décisions pertinentes pour reproduire le travail;
- préserver les environnements et modifications existants; préférer les changements locaux et réversibles aux modifications globales;
- protéger les secrets et identifiants, et ne pas exposer de données sensibles.

Cette autorisation ne vaut pas autorisation de déployer en production, d’engager des frais externes incontrôlés, de modifier des ressources externes sensibles ou de traiter des données réelles. Si un service payant externe paraît nécessaire, comparer les options et privilégier une alternative sans engagement financier lorsque possible; toute dépense/contractualisation reste soumise à l’autorité appropriée.

### 5.2 Protocole obligatoire de résolution des problèmes

À l’apparition d’un obstacle ou d’un défaut, suivre et consigner les étapes pertinentes dans cet ordre :

1. Décrire précisément le problème et ses symptômes observables.
2. Identifier son origine probable, en distinguant fait et hypothèse.
3. Examiner le code, les configurations, dépendances et architecture concernés.
4. Rechercher les solutions disponibles, y compris les outils déjà présents et options locales.
5. Comparer les alternatives adaptées au périmètre.
6. Évaluer leurs avantages, limites, risques, coûts, compatibilités et réversibilité.
7. Déterminer la solution la plus appropriée aux exigences et contraintes.
8. Formuler une recommandation et expliquer ses conséquences.
9. Mettre en œuvre la solution si elle relève du périmètre et de l’autorité déjà accordés; sinon, présenter l’arbitrage et attendre seulement la décision qui dépasse cette autorité.
10. Vérifier le résultat avec des contrôles adaptés et consigner les limites.
11. Documenter la décision, les alternatives considérées, la solution retenue et les effets observés.

Ne pas conclure qu’une capacité est impossible avec les outils actuels sans examiner et comparer les alternatives. Si aucune option ne satisfait complètement le besoin, expliquer l’écart, ses conséquences, les compromis sûrs et la recommandation.

### 5.3 Comparaison des solutions gratuites et payantes

Lorsque plusieurs solutions existent, comparer selon le besoin et le risque : options gratuites, open source, locales, hébergées et payantes. Une option gratuite n’est pas automatiquement préférable; un service payant n’est pas automatiquement nécessaire. Si une option gratuite répond au besoin avec des garanties acceptables, la privilégier. Si une option payante semble apporter une capacité indispensable, justifier cette nécessité et sa valeur avant tout engagement.

Toute recommandation d’option payante doit présenter au minimum :

- le besoin précis à satisfaire;
- les alternatives disponibles;
- les limites constatées des alternatives gratuites;
- la valeur supplémentaire démontrée du service payant;
- les conséquences de son absence;
- une solution temporaire sans engagement, si elle est réaliste;
- la recommandation, le coût connu ou l’inconnue, et le décideur habilité.

Ne pas inventer de prix, devis, économies, niveau de service ou budget. Ne pas souscrire ni déclencher un coût externe sans approbation financière requise.

### 5.4 Catégories de décision et autonomie

**Décisions techniques ordinaires — autonomes.** L’agent les prend, les applique et les documente dans le périmètre du projet : choix d’une bibliothèque compatible; correction d’un défaut; organisation d’un module; configuration d’un test; choix d’un outil de vérification; installation d’une dépendance nécessaire; refactor interne réversible qui ne change ni besoin, ni contrat, ni risque approuvé. Aucun feu vert individuel n’est requis pour ces choix.

**Décisions techniques structurantes — recherche et recommandation.** L’agent examine les options et leurs conséquences, puis présente un arbitrage argumenté. Si une décision a un effet architectural important et dépasse l’autorité technique déjà accordée, présenter les alternatives, impacts, risques et recommandation avant de l’appliquer. Si elle reste dans le périmètre technique autorisé, est réversible et ne modifie ni exigences ni politique, l’agent peut la réaliser et en conserver la justification.

**Décisions stratégiques ou sensibles — validation par l’autorité compétente.** Elles incluent notamment la modification majeure du périmètre produit; un changement fondamental d’architecture ou de contrat au-delà du périmètre autorisé; un engagement financier externe important; une décision juridique/réglementaire; un déploiement en production; une opération destructive ou irréversible; la modification de données ou de ressources sensibles; et toute exception qui transfère un risque métier. Présenter les options et la recommandation, puis obtenir l’approbation requise avant l’action. Ne jamais présenter un obstacle sans proposer au moins une voie de résolution ou expliquer pourquoi aucune voie sûre n’a été trouvée.

### 5.5 Continuité des travaux malgré un obstacle

Une dépendance ou un environnement indisponible ne suspend pas automatiquement toute la mission. L’agent doit chercher une alternative appropriée, simuler le service lorsque cela est pertinent, utiliser un environnement local, adapter les cas de test et poursuivre les travaux indépendants. Il documente la limite de toute simulation, la précondition manquante, les essais qui restent à faire et l’impact sur la vérification.

Distinguer explicitement ce qui est exécuté et vérifié de ce qui dépend d’un environnement, acteur ou service externe. Un test avec double ou simulation ne devient jamais une preuve d’intégration réelle ou une acceptation au niveau supérieur. Une indisponibilité de prérequis est `BLOCKED`; un état observé indéterminé est `INCONNU`; ne pas transformer une limite de vérification en échec fonctionnel ni en réussite présumée. Continuer les tâches autonomes et prêtes sans réduire les exigences ni contourner une porte de sécurité ou d’autorisation.

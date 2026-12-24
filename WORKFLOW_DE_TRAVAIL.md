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

## Règles de conduite et de communication

Ces règles s’appliquent à toutes les analyses et livraisons de la mission et complètent les règles d’autonomie technique ci-dessus.

### 6.1 Ne pas demander de validation inutile

L’agent prend et exécute les décisions techniques ordinaires dans l’autorité déjà accordée; il ne sollicite pas l’utilisateur pour chaque petite opération. Lorsqu’un arbitrage humain est réellement requis, présenter un dossier clair et proportionné comprenant :

- le problème et son contexte;
- les recherches effectuées;
- les alternatives considérées;
- les avantages et inconvénients;
- la recommandation;
- les conséquences et risques;
- le plan proposé.

Ne poser qu’une question de décision à la fois lorsque les sujets sont indépendants. Regrouper les questions seulement lorsqu’elles sont réellement liées et qu’une décision unique les résout.

### 6.2 Transparence sur les actions et les preuves

Ne jamais prétendre avoir :

- exécuté un test qui ne l’a pas été;
- ouvert ou vérifié une interface qui n’a pas été consultée;
- inspecté une branche ou un fichier qui n’a pas été examiné;
- validé une fonctionnalité sans preuve adaptée;
- intégré un commit qui ne l’a pas été;
- produit un fichier qui n’existe pas.

Décrire précisément toute limite de l’environnement qui empêche la vérification, l’action concernée, le résultat réellement obtenu et ce qui reste à faire. Distinguer observations, tests exécutés, références historiques, hypothèses, inconnues et décisions d’acceptation.

### 6.3 Respect du périmètre de la mission

Pendant une mission de reconstitution et de structuration, ne pas commencer le développement de nouvelles user stories ni transformer la mission en sprint d’implémentation. Les activités permises dans le périmètre sont notamment : audit, démarrage des environnements existants, tests déjà définis, reproduction des scénarios existants, vérification des fonctionnalités présentes, génération et contrôle des documents.

Si un défaut nécessite un changement fonctionnel, le documenter avec son impact et sa preuve disponible, le rattacher à l’US/AC pertinente ou le proposer au backlog, et le traiter plus tard selon la roadmap validée et l’autorisation applicable. Une correction documentaire, une amélioration du test existant ou un outil de vérification ne doit pas être utilisée pour introduire implicitement une nouvelle story.

## Gestion Git et livraison

Ces règles complètent la séquence commit → push → vérification ci-dessus. La « branche de mission » désigne la branche explicitement fournie par l’environnement de travail.

### 7.1 Branche de travail et protection des travaux existants

Ne pas travailler directement sur `main` ni sur `develop`, ne pas pousser directement sur ces branches et ne pas fusionner soi-même les travaux dans `develop`. Dans un environnement où l’agent choisit la branche, employer une branche dédiée à la mission, selon les conventions existantes (par exemple `feature/product-backlog-reconstruction`).

Dans une session Arena, la branche de session fournie est fixée : elle constitue la branche dédiée à cette mission. Ne pas la renommer, la remplacer, créer une autre branche ou basculer vers `main`/`develop`; pousser uniquement vers la branche courante autorisée. Si le nom d’exemple diffère de la branche fixée par Arena, conserver la branche Arena.

Avant tout changement de branche lorsqu’un changement est autorisé par l’environnement : examiner les branches, `git status`, les différences suivies et les fichiers non suivis; repérer les travaux en cours et confirmer que l’intégration ne les écrasera pas. Ne jamais résoudre un conflit par une commande destructive par défaut.

### 7.2 Commits cohérents

Créer des commits cohérents par unités documentaires ou techniques significatives. Les messages doivent décrire la portée et permettre de comprendre l’historique. Éviter un commit opaque agrégeant des étapes indépendantes lorsqu’elles peuvent être séparées. Ajouter uniquement les chemins du travail demandé; ne pas inclure les changements préexistants, secrets, données sensibles ou documents sans rapport.

### 7.3 Push de la branche de mission

Après les contrôles adaptés, pousser la branche de mission autorisée vers sa branche distante et vérifier la réussite réelle de la commande, le SHA distant et l’absence de modifications non livrées relatives au périmètre. Une opération locale n’est pas une livraison distante. Ne jamais forcer un push pour contourner un rejet; récupérer et intégrer sans écraser l’historique distant.

### 7.4 Instructions d’intégration fournies au responsable

À la fin d’une mission, fournir dans le bilan les commandes PowerShell exactes et ordonnées permettant au responsable du projet de récupérer la branche de mission et, s’il le décide, de l’intégrer à `develop`; un simple lien vers ce fichier ne suffit pas. Cela ne signifie pas que l’agent effectue cette fusion ni que le responsable l’a déjà effectuée. Adapter la valeur de `$MissionBranch` à la branche effectivement livrée; dans cette session, la branche fixée est `arena/b6e9d1a0-em-auth`.

#### Séquence PowerShell prudente

```powershell
# 1) Examiner la branche et l’état local. Ne pas poursuivre si ces changements
#    n’ont pas été examinés et protégés.
git status --short --branch
git branch --show-current
git diff --stat
git diff --cached --stat

# Si le workspace est sale, examiner les changements avant de les protéger.
# Après vérification, l'utilisateur peut créer un commit de sauvegarde ou utiliser :
# git stash push --include-untracked -m "sauvegarde avant intégration product backlog"
# Ne pas inclure de données sensibles; ne pas vider/supprimer le stash sans vérification.
$LocalChanges = git status --porcelain
if ($LocalChanges) { throw "Workspace non propre : protéger et vérifier les changements avant de poursuivre." }

$MissionBranch = "arena/b6e9d1a0-em-auth"
$DevelopBranch = "develop"

# 2) Récupérer les références distantes sans toucher aux fichiers locaux.
git fetch origin "refs/heads/${MissionBranch}:refs/remotes/origin/${MissionBranch}"
if ($LASTEXITCODE -ne 0) { throw "Échec du fetch de la branche de mission." }
git fetch origin "refs/heads/${DevelopBranch}:refs/remotes/origin/${DevelopBranch}"
if ($LASTEXITCODE -ne 0) { throw "Échec du fetch de develop." }

# 3) Examiner les références et le changement proposé avant l'intégration.
git log --oneline --decorate -n 12 "origin/${MissionBranch}"
git log --oneline "origin/${DevelopBranch}..origin/${MissionBranch}"
git diff --stat "origin/${DevelopBranch}...origin/${MissionBranch}"

# 4) Se positionner sur develop, ou créer sa branche locale de suivi si elle manque.
git show-ref --verify --quiet "refs/heads/${DevelopBranch}"
if ($LASTEXITCODE -eq 0) {
    git switch $DevelopBranch
} else {
    git switch --track -c $DevelopBranch "origin/${DevelopBranch}"
}
if ($LASTEXITCODE -ne 0) { throw "Impossible de se positionner sur develop." }
git pull --ff-only origin $DevelopBranch
if ($LASTEXITCODE -ne 0) { throw "develop ne peut pas être avancée sans conflit; arrêter et examiner." }

# Vérifier de nouveau l'état avant la fusion.
git status --short --branch

# 5) Fusionner la branche distante de mission dans develop après revue.
git merge --no-ff "origin/${MissionBranch}"
if ($LASTEXITCODE -ne 0) {
    # En conflit : examiner `git status`, résoudre chaque fichier manuellement,
    # puis `git add -- <fichier-résolu>` et `git merge --continue`.
    # Si la résolution n'est pas sûre : `git merge --abort` (sans reset destructif).
    throw "Fusion non terminée; résoudre prudemment ou annuler avec git merge --abort."
}

# 6) Vérifier la fusion et exécuter les contrôles appropriés au dépôt.
git status --short --branch
git log --graph --oneline --decorate -n 20
git diff --check
node scripts/phase3/Check-ProductDocs.mjs
node scripts/phase6/Check-StoryTracking.mjs
# Pour vérifier les DOCX Phase 7, activer l'environnement Python de génération
# et exécuter : python scripts/phase7/check_phase7_docs.py

# 7) Seulement si le responsable décide de publier develop :
git push origin develop
```

Si un conflit survient, ne pas sélectionner automatiquement « ours » ou « theirs ». Examiner les deux contenus, conserver les changements nécessaires, vérifier les fichiers résolus et terminer avec `git merge --continue`; si la résolution est incertaine, `git merge --abort` restaure l’état antérieur à la tentative de fusion. Après un `stash` facultatif, vérifier `git stash list` puis restaurer explicitement l’entrée voulue avec `git stash pop`; en cas de conflit, ne pas supprimer le stash avant résolution et vérification.

Les commandes ci-dessus sont des instructions destinées au responsable, pas une autorisation pour l’agent de changer de branche, fusionner vers `develop` ou pousser `develop`. L’agent livre sa branche de mission; l’intégration et son push relèvent du responsable du projet.

# Prompts d'exécution encadrés — Sprint 01

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. À utiliser séparément pour le sous-sprint correspondant, uniquement après autorisation du travail demandé. Chaque prompt porte sur la documentation ; aucun n'autorise accès tiers, achat, traitement réel, code ou déploiement.

## Tronc commun à conserver pour tous les prompts

> Tu interviens sur EM AUTH. Lis d'abord `Blueprint/Sprints/Sprint-01/README.md`, puis la fiche du sous-sprint. Préserve tous les documents préexistants : ne les modifie, déplace ou supprime pas. Écris, si demandé et après autorisation appropriée, les nouveaux livrables en Markdown versionnable dans un dossier distinct sous `Blueprint/Sprints/Sprint-01/`, avec liens relatifs vers les ressources conservées. Identifie versions, sources, date, auteur/rôle réel si connu, état, écarts et preuves. Distingue faits, hypothèses, recommandations et décisions ; ne construis pas d'identifiants, de clients, de budget ou d'approbations. Signale tout chemin qui dépend de ressources hors `Blueprint` pour une future exportation. Aucun service, compte, dépense, accès client, donnée réelle, code ou déploiement. Un scénario de test écrit n'est pas un test exécuté ; statuts PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ selon preuve. À la fin : livrables, contrôles réellement réalisés, réserves, décisions attendues et transmission au sous-sprint suivant.

## Prompt 01.1 — État et décisions

> En appliquant le tronc commun, exécute la revue décrite dans `SS-01-1-ETAT-ET-DECISIONS.md`. Compare roadmap, registre de gouvernance, rapport P18, cahier et modèle reçu. Dresse chronologie et tableau de décisions avec leurs sources et leurs périmètres. Enregistre la roadmap comme validée par l'utilisateur et le modèle comme reçu ; consigne que le cahier officiel v3 est approuvé et que les familles de stack qu’il retient sont validées, tandis que correctifs, moyens et portes restent à vérifier. Indique que la condition documentaire G0 est satisfaite sans déclarer G1–G5 franchies. Prépare les points à transmettre à 01.2. N'invente ni nouvelle approbation ni test.

## Prompt 01.2 — Cahier et cohérence

> En appliquant le tronc commun, utilise les résultats de 01.1 et exécute la revue de `SS-01-2-CAHIER-ET-COHERENCE.md`. Fixe d'abord les critères de contrôle et vérifie le PDF officiel v3, sa notice et les exigences. Le modèle éditorial MLOps est historique, pas une source fonctionnelle. Identifie les écarts dans un rapport séparé ; ne modifie pas le PDF approuvé et ne rédige aucun nouveau cahier. Toute évolution importante nécessite une proposition distincte et une nouvelle validation. Distingue l'approbation déjà communiquée des décisions et autorisations encore absentes. Transmets version et écarts à 01.3.

## Prompt 01.3 — Exigences et critères

> En appliquant le tronc commun, suis `SS-01-3-EXIGENCES-ET-VALIDATION.md`. Avant de corriger, fixe les critères de correspondance entre les 36 exigences REQ-13 et scénarios T13, y compris comportement négatif, préconditions, seuils et preuve. Vérifie les identifiants et la cohérence sémantique, notamment récupération, privilèges, OIDC, révocation par cible, restauration et protection des données. Documente les écarts avant/après, les critères à définir et le statut NON EXÉCUTÉ. Prépare les règles test-first pour les travaux futurs sans développer ni lancer de test produit. Transmets la matrice et les questions à 01.4.

## Prompt 01.4 — Paquet de décision et relais

> En appliquant le tronc commun, suis `SS-01-4-ARBITRAGE-ET-TRANSITION.md`. Rassemble les résultats effectifs de 01.1–01.3 et prépare un paquet pour la direction : version du cahier, exigences, écarts, options, décisions et seuils ouverts, risques, preuves, reste à faire et conditions de S02. N'enregistre une décision que sur preuve explicite et avec sa portée ; sinon indique EN ATTENTE. Produis le bilan S01 et la transmission S02 sans lancer les travaux qui nécessitent une autorisation distincte. Ne décris pas les livrables prévus comme déjà accomplis.

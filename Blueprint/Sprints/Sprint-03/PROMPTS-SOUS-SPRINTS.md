# Prompts d'exécution encadrés — Sprint 03

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Les utiliser séparément, après autorisation adaptée à chaque action. Le fait d'avoir un prompt n'accorde pas G2 ni les droits sur une machine, un téléchargement, une écriture, une exécution, une CI, un compte ou une dépense.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-03/README.md` puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Pour les nouveaux livrables documentaires, utilise si demandé un dossier distinct sous `Blueprint/Sprints/Sprint-03/`, avec liens relatifs, versions, sources, dates et preuves ; signale les liens hors `Blueprint` pour son futur export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01/S02 non réputés exécutés. G1 concerne la construction cible ; G2 et les permissions précises sont nécessaires avant la PoC synthétique. Vérifie mandat, machine, opérateur, données fictives, réseau, ressources, téléchargements, conservation et arrêt avant chaque action technique. Sans autorisation, limite-toi à la préparation documentaire et marque BLOCKED. Aucun client ou donnée réelle, service exposé, compte externe, dépense, pilote ou production n'est implicite. Ne détruis aucun volume ou fichier hors mandat. Distingue faits, hypothèses, recommandations, décisions et résultats ; n'invente ni version, digest, coût, test ou approbation. Identifie tests avec doubles et composants réels, expurge les preuves, et termine par contrôles réellement exécutés, limites, risques, décisions et transmission.

## Prompt 03.1 — Mandat et faisabilité

> En appliquant le tronc commun, suis `SS-03-1-MANDAT-FAISABILITE.md`. Vérifie les décisions et droits réellement reçus, sans déduire G2 de la roadmap. Prépare une fiche de mandat couvrant machine, ressources, données synthétiques, téléchargements, réseau, stockage, opérateur, plafond et arrêt. Relève les ressources uniquement si le propriétaire l'autorise ; distingue la sandbox du poste réel. Sans droits ou capacité confirmés, rédige les inconnues et marque l'exécution technique BLOCKED. Transmets les informations vérifiées à 03.2.

## Prompt 03.2 — Versions et dépendances

> En appliquant le tronc commun, suis `SS-03-2-VERSIONS-DEPENDANCES.md`. Dresse la matrice des composants strictement requis, versions exactes, compatibilité Keycloak/PostgreSQL, licences, sources officielles, avis de sécurité et digest vérifié au moment de l'exécution. Revalide le cas échéant les dépendances Express/body-parser ; n'invente aucune vulnérabilité d'un système inexistant. N'installe ni ne télécharge sans mandat. Documente ce qui est INCONNU et transmets les références contrôlées à 03.3.

## Prompt 03.3 — Tests d'abord et CI

> En appliquant le tronc commun, suis `SS-03-3-TEST-FIRST-CI.md`. Une fois l'écriture et l'exécution autorisées, définis et écris des tests exécutables avant le comportement ou la configuration visés. Vérifie préconditions ; conserve l'échec dû au comportement manquant, sans confondre panne d'infrastructure et rouge fonctionnel. Maintiens les mêmes assertions pour le retest. Étudie la CI privée et ses protections selon le plan et les permissions réellement disponibles ; pas de compte ni dépense implicites. Si CI indisponible, documente le repli local et marque CI NON EXÉCUTÉE/BLOQUÉE, sans affirmer une protection équivalente. Transmets tests et preuves à 03.4.

## Prompt 03.4 — Banc synthétique

> En appliquant le tronc commun, suis `SS-03-4-BANC-SYNTHETIQUE.md`. Ne commence qu'après G2 et autorisations précises, validation des versions, des préconditions et des tests. Prépare un environnement isolé de test avec Keycloak et PostgreSQL réels, données et identifiants fictifs, réseau et volumes limités au mandat. Exécute les mêmes tests, y compris cas négatifs, et consigne résultats et preuves expurgées ; distingue pannes et comportements. Vérifie exposition et arrêt, sans supprimer de données ou volumes non autorisés. Ne prétends pas avoir livré l'intégration OIDC ou une production. Transmets les résultats à 03.5.

## Prompt 03.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-03-5-BILAN-TRANSITION.md`. Réunis uniquement les résultats effectifs de 03.1–03.4 : mandats, versions, préconditions, rouge/vert, composants réels, CI et protections, incidents, ressources et arrêt. Qualifie les écarts et limites, puis prépare le bilan et les prérequis de S04 sans le lancer ni créer son dossier détaillé. Ne déclare ni sécurité globale, ni conformité, ni clôture technique si une preuve ou une autorisation manque ; présente la décision à la personne habilitée.

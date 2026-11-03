# Prompts d'exécution encadrés — Sprint 07

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Chaque action exige un mandat adapté. Un prompt ne vaut ni G2, ni permission de créer un compte, modifier une branche, scanner un système tiers ou engager une dépense.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-07/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-07/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S06 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S07 et chaque action technique avant code, scan, CI, changement de branche ou accès externe. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données fictives et marqueurs de secrets non fonctionnels uniquement ; pas de véritable secret en fixture ou dans les preuves. Aucun accès tiers, dépôt externe, achat, plan payant, production, scan d'abus ou compte sans autorisation spécifique. Ne supprime ni ne modifie une ressource hors mandat. Distingue faits, hypothèses, décisions, scans locaux, doubles, CI réelle, règle de branche et revue indépendante ; n'invente aucun composant, patch, résultat ou approbation. Aucun outil, digest ou SBOM ne prouve l'absence de vulnérabilités. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.

## Prompt 07.1 — Mandat et état initial

> En appliquant le tronc commun, suis `SS-07-1-MANDAT-ETAT.md`. Recherche les décisions et preuves S06 effectivement disponibles ; vérifie si G2 couvre S07, scans, code, dépôt, forge, runner, réseau et budget. Ne présume pas qu'un plan S06 est un résultat ou qu'un dépôt, plan privé ou réviseur existe. Sans droits et préconditions, documente les inconnues et marque l'action BLOCKED ; transmets à 07.2.

## Prompt 07.2 — Dépendances et durcissement

> En appliquant le tronc commun, suis `SS-07-2-DEPENDANCES-DURCISSEMENT.md`. Inventorie les composants effectivement présents, versions résolues, licences, support et avis actuels. Pour body-parser, vérifie sa présence et sa version transitive avant de qualifier l'avis ou d'annoncer un patch ; absent = N/A justifié. Prépare durcissement, provenance, SBOM et traitement des écarts avec leurs limites, sans installer ou modifier sans mandat. Transmets à 07.3.

## Prompt 07.3 — Tests d'abord et CI

> En appliquant le tronc commun, suis `SS-07-3-TEST-FIRST-CI.md`. Après autorisation, écris des tests exécutables avant les contrôles à réaliser ; consigne l'échec attendu d'un comportement manquant en environnement valide. Un refus sûr déjà PASS est conservé et une panne d'outil est BLOCKED. Utilise seulement un marqueur synthétique non fonctionnel pour les secrets ; sépare runner non fiable et privilèges. Identifie les fonctionnalités privées de forge réellement disponibles ; le repli local ne remplace pas une règle de branche. Transmets à 07.4.

## Prompt 07.4 — Contrôles et forge

> En appliquant le tronc commun, suis `SS-07-4-CONTROLES-FORGE.md`. N'applique correctifs, scans ou règles qu'après mandat, préconditions et tests-first. Vérifie la version réellement résolue de body-parser si applicable ; exécute les scans autorisés avec fixtures synthétiques, rejoue les mêmes assertions et documente les limites. Prouve la protection de branche privée et la revue distincte sur les moyens réellement autorisés ; sinon indique BLOCKED/NON EXÉCUTÉ sans prétendre que le local est équivalent. Pas d'achat ou compte implicite ; transmets à 07.5.

## Prompt 07.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-07-5-BILAN-TRANSITION.md`. Réunis uniquement mandats, inventaires, correctifs, scans, revue et résultats effectifs ; distingue CI réelle, règle de branche, repli local, digest et SBOM. Présente les écarts et besoins futurs S08 de sauvegarde, restauration et supervision sans les déclarer réalisés. Ne lance pas S08 et ne crée pas son dossier détaillé ; toute approbation non documentée reste EN ATTENTE.

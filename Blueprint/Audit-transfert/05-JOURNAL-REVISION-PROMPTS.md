# Journal de révision des prompts S01–S12

**Date :** 3 novembre 2026 · Révision autorisée par l’utilisateur : remplacement du statut périmé du cahier dans les prompts et rappel uniforme des contraintes de référence, de Git et de checkpoints. Les douze fichiers originaux sont préservés dans [l’archive avant révision](Archives/PROMPTS-AVANT-REVISION-2026-11-03.zip). Les README et fiches des sous-sprints n’ont pas été modifiés et contiennent encore des formulations historiques : appliquer la notice et le PDF en priorité et signaler les divergences.

La révision ne prouve aucune exécution de sprint et ne change pas le planning, les exigences, les portes ni l’architecture. Les diff ci-dessous documentent les modifications exactes.

## Sprint-01

- Fichier : `Blueprint/Sprints/Sprint-01/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `c49c42e54df779777e5981385567cab20935deb235e9564bc9f824092e6ee92e`
- SHA-256 après : `351a9ecc924e04532909f070d957189329e88fef0bf1c6cc3a49c84ce04fd940`

```diff
--- avant/Blueprint/Sprints/Sprint-01/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-01/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 01
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -10,3 +13,3 @@
 
-> En appliquant le tronc commun, exécute la revue décrite dans `SS-01-1-ETAT-ET-DECISIONS.md`. Compare roadmap, registre de gouvernance, rapport P18, cahier et modèle reçu. Dresse chronologie et tableau de décisions avec leurs sources et leurs périmètres. Enregistre la roadmap comme validée par l'utilisateur et le modèle comme reçu ; conserve le cahier soumis/non approuvé et la stack recommandée/à confirmer. Indique que la condition documentaire G0 est satisfaite sans déclarer G1–G5 franchies. Prépare les points à transmettre à 01.2. N'invente ni nouvelle approbation ni test.
+> En appliquant le tronc commun, exécute la revue décrite dans `SS-01-1-ETAT-ET-DECISIONS.md`. Compare roadmap, registre de gouvernance, rapport P18, cahier et modèle reçu. Dresse chronologie et tableau de décisions avec leurs sources et leurs périmètres. Enregistre la roadmap comme validée par l'utilisateur et le modèle comme reçu ; consigne que le cahier officiel v3 est approuvé et que les familles de stack qu’il retient sont validées, tandis que correctifs, moyens et portes restent à vérifier. Indique que la condition documentaire G0 est satisfaite sans déclarer G1–G5 franchies. Prépare les points à transmettre à 01.2. N'invente ni nouvelle approbation ni test.
 
@@ -14,3 +17,3 @@
 
-> En appliquant le tronc commun, utilise les résultats de 01.1 et exécute la revue de `SS-01-2-CAHIER-ET-COHERENCE.md`. Fixe d'abord les critères de contrôle et la version exacte du cahier. Compare la structure au modèle éditorial et le fond aux sources EM AUTH ; n'importe aucun fait MLOps. Documente les écarts et corrige-les uniquement dans une nouvelle version si nécessaire et autorisée ; conserve les versions antérieures et vérifie la correspondance DOCX/PDF. Distingue « prêt à soumettre » d'« approuvé ». Transmets version et écarts à 01.3.
+> En appliquant le tronc commun, utilise les résultats de 01.1 et exécute la revue de `SS-01-2-CAHIER-ET-COHERENCE.md`. Fixe d'abord les critères de contrôle et vérifie le PDF officiel v3, sa notice et les exigences. Le modèle éditorial MLOps est historique, pas une source fonctionnelle. Identifie les écarts dans un rapport séparé ; ne modifie pas le PDF approuvé et ne rédige aucun nouveau cahier. Toute évolution importante nécessite une proposition distincte et une nouvelle validation. Distingue l'approbation déjà communiquée des décisions et autorisations encore absentes. Transmets version et écarts à 01.3.
```

## Sprint-02

- Fichier : `Blueprint/Sprints/Sprint-02/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `c3bc43701f42e9271dae50790ba174e8da38d1376d2c089539263ecf005c2860`
- SHA-256 après : `cf3dad1490548b791497a42f6fa8ec8d78ed32f9b2ae6c30e7779af12011e610`

```diff
--- avant/Blueprint/Sprints/Sprint-02/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-02/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 02
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-02/README.md` puis la fiche du sous-sprint demandé. Préserve tous les documents préexistants : ne les modifie, déplace ou supprime pas. Écris, si demandé et autorisé, les nouveaux livrables Markdown versionnables dans un dossier distinct sous `Blueprint/Sprints/Sprint-02/`. Fournis liens relatifs, sources, versions, date, états et preuves ; indique les liens externes au dossier `Blueprint` avant son export futur. Distingue faits, hypothèses, inconnues, recommandations et décisions documentées. La roadmap est validée ; le cahier n'est pas réputé approuvé. Le Sprint 01 détaillé n'est pas réputé exécuté. N'invente aucun client, budget, poste, opérateur, résultat, statut ou autorisation. Poursuis les recherches documentaires non bloquées ; ne franchis pas une porte de manière implicite. Ne réalise aucun accès tiers, achat, installation, code, déploiement, PoC ou test produit sans mandat distinct. Un scénario n'est pas une preuve : indique PASS, FAIL, INCONNU, NON APPLICABLE justifié ou NON EXÉCUTÉ selon les observations. Termine par fichiers créés, contrôles réels, limites, risques, décisions et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-02/README.md` puis la fiche du sous-sprint demandé. Préserve tous les documents préexistants : ne les modifie, déplace ou supprime pas. Écris, si demandé et autorisé, les nouveaux livrables Markdown versionnables dans un dossier distinct sous `Blueprint/Sprints/Sprint-02/`. Fournis liens relatifs, sources, versions, date, états et preuves ; indique les liens externes au dossier `Blueprint` avant son export futur. Distingue faits, hypothèses, inconnues, recommandations et décisions documentées. La roadmap est validée ; le cahier officiel v3 est approuvé selon confirmation de l'utilisateur. Le Sprint 01 détaillé n'est pas réputé exécuté. N'invente aucun client, budget, poste, opérateur, résultat, statut ou autorisation. Poursuis les recherches documentaires non bloquées ; ne franchis pas une porte de manière implicite. Ne réalise aucun accès tiers, achat, installation, code, déploiement, PoC ou test produit sans mandat distinct. Un scénario n'est pas une preuve : indique PASS, FAIL, INCONNU, NON APPLICABLE justifié ou NON EXÉCUTÉ selon les observations. Termine par fichiers créés, contrôles réels, limites, risques, décisions et transmission.
```

## Sprint-03

- Fichier : `Blueprint/Sprints/Sprint-03/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `d8cea902d940eac9a9efcd4920e0f20a26d112a4ac17b79e53be35864a3f970e`
- SHA-256 après : `725eb93c427a7fc0b319c9b0be9bfc2f1467e80e784a50d77d74d5bdf6eeb15b`

```diff
--- avant/Blueprint/Sprints/Sprint-03/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-03/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 03
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-03/README.md` puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Pour les nouveaux livrables documentaires, utilise si demandé un dossier distinct sous `Blueprint/Sprints/Sprint-03/`, avec liens relatifs, versions, sources, dates et preuves ; signale les liens hors `Blueprint` pour son futur export. Roadmap validée ; cahier non réputé approuvé ; S01/S02 non réputés exécutés. G1 concerne la construction cible ; G2 et les permissions précises sont nécessaires avant la PoC synthétique. Vérifie mandat, machine, opérateur, données fictives, réseau, ressources, téléchargements, conservation et arrêt avant chaque action technique. Sans autorisation, limite-toi à la préparation documentaire et marque BLOCKED. Aucun client ou donnée réelle, service exposé, compte externe, dépense, pilote ou production n'est implicite. Ne détruis aucun volume ou fichier hors mandat. Distingue faits, hypothèses, recommandations, décisions et résultats ; n'invente ni version, digest, coût, test ou approbation. Identifie tests avec doubles et composants réels, expurge les preuves, et termine par contrôles réellement exécutés, limites, risques, décisions et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-03/README.md` puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Pour les nouveaux livrables documentaires, utilise si demandé un dossier distinct sous `Blueprint/Sprints/Sprint-03/`, avec liens relatifs, versions, sources, dates et preuves ; signale les liens hors `Blueprint` pour son futur export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01/S02 non réputés exécutés. G1 concerne la construction cible ; G2 et les permissions précises sont nécessaires avant la PoC synthétique. Vérifie mandat, machine, opérateur, données fictives, réseau, ressources, téléchargements, conservation et arrêt avant chaque action technique. Sans autorisation, limite-toi à la préparation documentaire et marque BLOCKED. Aucun client ou donnée réelle, service exposé, compte externe, dépense, pilote ou production n'est implicite. Ne détruis aucun volume ou fichier hors mandat. Distingue faits, hypothèses, recommandations, décisions et résultats ; n'invente ni version, digest, coût, test ou approbation. Identifie tests avec doubles et composants réels, expurge les preuves, et termine par contrôles réellement exécutés, limites, risques, décisions et transmission.
```

## Sprint-04

- Fichier : `Blueprint/Sprints/Sprint-04/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `db9de1f3143f072b5df67b99d5336b64164f710bb536067b0aad721bad985159`
- SHA-256 après : `5dd4580578aef867322c421abff50d7766ff5c763daed1698ea23d41ba3c55c3`

```diff
--- avant/Blueprint/Sprints/Sprint-04/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-04/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 04
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-04/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-04/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S03 non réputés exécutés. G1 concerne la construction cible ; vérifie une autorisation G2 dont la portée couvre explicitement le travail synthétique S04 avant écriture/exécution de code ou configuration. Sans mandat, prépare uniquement les documents et marque l'exécution BLOCKED. Utilise des données et comptes fictifs ; aucun service, identité ou application réels sans autorisation séparée. Aucun achat, compte externe ou exposition publique implicite. Ne supprime aucun volume ou fichier hors mandat. Distingue faits, hypothèses, décisions, tests réels, doubles et preuves ; n'invente aucune version, résultat ou approbation. Termine par fichiers, commandes et contrôles réellement exécutés, limites, risques et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-04/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-04/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S03 non réputés exécutés. G1 concerne la construction cible ; vérifie une autorisation G2 dont la portée couvre explicitement le travail synthétique S04 avant écriture/exécution de code ou configuration. Sans mandat, prépare uniquement les documents et marque l'exécution BLOCKED. Utilise des données et comptes fictifs ; aucun service, identité ou application réels sans autorisation séparée. Aucun achat, compte externe ou exposition publique implicite. Ne supprime aucun volume ou fichier hors mandat. Distingue faits, hypothèses, décisions, tests réels, doubles et preuves ; n'invente aucune version, résultat ou approbation. Termine par fichiers, commandes et contrôles réellement exécutés, limites, risques et transmission.
```

## Sprint-05

- Fichier : `Blueprint/Sprints/Sprint-05/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `0e5d7ee41ea5b05ae375869894eda5336d8b5eba2771b1bbaa0dcf7dc3f27312`
- SHA-256 après : `82aa33c12722606757fccd6342b96963ce138ff4d0ea2877a349974238325971`

```diff
--- avant/Blueprint/Sprints/Sprint-05/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-05/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 05
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-05/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-05/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S04 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S05 et chaque action technique avant configuration, écriture ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Identités, facteurs, rôles et canaux fictifs uniquement ; pas de phishing sur personnes réelles, achat, compte externe, client réel ou exposition publique implicites. N'utilise ni appareil ni réseau sans accord ; ne supprime aucune ressource hors mandat. Distingue faits, hypothèses, recommandations, décisions, tests avec doubles et composants réels, authentificateurs virtuels/physiques et simulation/deux opérateurs effectifs. N'invente aucun appareil, résultat, AAL, conformité ou approbation. Expurge les preuves : aucun mot de passe, OTP, PIN, QR, jeton, biométrie ou justificatif réel. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-05/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-05/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S04 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S05 et chaque action technique avant configuration, écriture ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Identités, facteurs, rôles et canaux fictifs uniquement ; pas de phishing sur personnes réelles, achat, compte externe, client réel ou exposition publique implicites. N'utilise ni appareil ni réseau sans accord ; ne supprime aucune ressource hors mandat. Distingue faits, hypothèses, recommandations, décisions, tests avec doubles et composants réels, authentificateurs virtuels/physiques et simulation/deux opérateurs effectifs. N'invente aucun appareil, résultat, AAL, conformité ou approbation. Expurge les preuves : aucun mot de passe, OTP, PIN, QR, jeton, biométrie ou justificatif réel. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
```

## Sprint-06

- Fichier : `Blueprint/Sprints/Sprint-06/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `84467a0a33f2e2653ba6dbea7f0aaeea170d737f6d67d85232ba6f5985bd8129`
- SHA-256 après : `f73051ac0e81aee1d0e51f27668f9bbe06f487385857b48f8d7b118a9dedeefa`

```diff
--- avant/Blueprint/Sprints/Sprint-06/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-06/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 06
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-06/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-06/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S05 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S06 et chaque opération technique avant écriture, désactivation, rejeu ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Comptes, droits, sessions et jetons fictifs uniquement ; aucun accès client ou tiers, production, compte externe, achat, panne ou charge non autorisés. N'utilise aucune machine ni réseau sans accord ; ne supprime ou désactive aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests avec doubles et composants réels de laboratoire, seuils fictifs et critères métier. N'invente aucun résultat, délai, client ou approbation. Expurge cookies, codes, jetons et secrets des preuves. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-06/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-06/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S05 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S06 et chaque opération technique avant écriture, désactivation, rejeu ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Comptes, droits, sessions et jetons fictifs uniquement ; aucun accès client ou tiers, production, compte externe, achat, panne ou charge non autorisés. N'utilise aucune machine ni réseau sans accord ; ne supprime ou désactive aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests avec doubles et composants réels de laboratoire, seuils fictifs et critères métier. N'invente aucun résultat, délai, client ou approbation. Expurge cookies, codes, jetons et secrets des preuves. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
```

## Sprint-07

- Fichier : `Blueprint/Sprints/Sprint-07/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `81bc7fc625ec4cb0c153a581be2fec8e8ab6149723fa65b284b43dec4429daab`
- SHA-256 après : `c7ba523fd9b5289d290504db49d5db6b4a5a3d6a70ce9ed5b2bd2fb60f337ea3`

```diff
--- avant/Blueprint/Sprints/Sprint-07/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-07/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 07
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-07/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-07/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S06 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S07 et chaque action technique avant code, scan, CI, changement de branche ou accès externe. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données fictives et marqueurs de secrets non fonctionnels uniquement ; pas de véritable secret en fixture ou dans les preuves. Aucun accès tiers, dépôt externe, achat, plan payant, production, scan d'abus ou compte sans autorisation spécifique. Ne supprime ni ne modifie une ressource hors mandat. Distingue faits, hypothèses, décisions, scans locaux, doubles, CI réelle, règle de branche et revue indépendante ; n'invente aucun composant, patch, résultat ou approbation. Aucun outil, digest ou SBOM ne prouve l'absence de vulnérabilités. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-07/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-07/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S06 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S07 et chaque action technique avant code, scan, CI, changement de branche ou accès externe. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données fictives et marqueurs de secrets non fonctionnels uniquement ; pas de véritable secret en fixture ou dans les preuves. Aucun accès tiers, dépôt externe, achat, plan payant, production, scan d'abus ou compte sans autorisation spécifique. Ne supprime ni ne modifie une ressource hors mandat. Distingue faits, hypothèses, décisions, scans locaux, doubles, CI réelle, règle de branche et revue indépendante ; n'invente aucun composant, patch, résultat ou approbation. Aucun outil, digest ou SBOM ne prouve l'absence de vulnérabilités. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
```

## Sprint-08

- Fichier : `Blueprint/Sprints/Sprint-08/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `1ee062b90a174afaa8c82371f8d35244ec6c3de38d526d87992cf46cf77e51b9`
- SHA-256 après : `68d8395551ee81e4285622702200b853d221f23b2545b07c4b7535c1bbd5c5e9`

```diff
--- avant/Blueprint/Sprints/Sprint-08/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-08/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 08
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-08/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-08/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S07 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S08 et chaque action technique avant configuration, copie, panne, restauration ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données, clés, comptes et canaux fictifs uniquement ; aucune interruption de système réel, notification à un tiers, service externe, achat ou compte sans autorisation spécifique. Isole la cible de restauration, neutralise les communications externes non autorisées et ne supprime aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests sur composants réels de laboratoire, doubles et simulateurs ; n'invente ni résultat, seuil, fournisseur ou approbation. Expurge clés, mots de passe et jetons des preuves. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-08/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-08/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S07 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S08 et chaque action technique avant configuration, copie, panne, restauration ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données, clés, comptes et canaux fictifs uniquement ; aucune interruption de système réel, notification à un tiers, service externe, achat ou compte sans autorisation spécifique. Isole la cible de restauration, neutralise les communications externes non autorisées et ne supprime aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests sur composants réels de laboratoire, doubles et simulateurs ; n'invente ni résultat, seuil, fournisseur ou approbation. Expurge clés, mots de passe et jetons des preuves. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.
```

## Sprint-09

- Fichier : `Blueprint/Sprints/Sprint-09/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `de9a9b19c616e14034df0b167cdc7288977096591e1bc96c0c57d67b5ee87f83`
- SHA-256 après : `7fb07fef8f7940657014d9567179c49bfade3d98b37f598e93fcb377daa04ca4`

```diff
--- avant/Blueprint/Sprints/Sprint-09/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-09/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 09
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-09/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-09/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S08 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S09 et chaque action technique avant code, intégration, test, coupure ou restauration. G3 est une décision séparée avant pilote. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Comptes, données et canaux fictifs uniquement ; aucun client réel, achat, service externe, envoi réel, recrutement ou enregistrement sans autorisation spécifique et cadre applicable. N'utilise aucune machine ni ne supprime de ressource hors mandat. Distingue faits, hypothèses, décisions, tests avec doubles, E2E sur composants réels de laboratoire, authentificateurs virtuels/physiques et simulation/participants réels. N'invente aucun client, test, seuil, conformité ou approbation. Expurge mots de passe, OTP, codes, cookies, jetons, biométrie et justificatifs des preuves. Termine par actions et contrôles réellement effectués, limites, risques et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-09/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-09/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S08 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S09 et chaque action technique avant code, intégration, test, coupure ou restauration. G3 est une décision séparée avant pilote. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Comptes, données et canaux fictifs uniquement ; aucun client réel, achat, service externe, envoi réel, recrutement ou enregistrement sans autorisation spécifique et cadre applicable. N'utilise aucune machine ni ne supprime de ressource hors mandat. Distingue faits, hypothèses, décisions, tests avec doubles, E2E sur composants réels de laboratoire, authentificateurs virtuels/physiques et simulation/participants réels. N'invente aucun client, test, seuil, conformité ou approbation. Expurge mots de passe, OTP, codes, cookies, jetons, biométrie et justificatifs des preuves. Termine par actions et contrôles réellement effectués, limites, risques et transmission.
```

## Sprint-10

- Fichier : `Blueprint/Sprints/Sprint-10/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `39e1bd4a43b8528a310e27f8d7b67cd2425d090f552bad9e8ef8ed0f73eeb10e`
- SHA-256 après : `f7930301f2ede826dae98ab53ee8eb602554d2473fd042fdeb1addcae82450db`

```diff
--- avant/Blueprint/Sprints/Sprint-10/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-10/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 10
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-10/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-10/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S09 non réputés exécutés. G1/G2 et G3 sont des portes distinctes. Prépare les critères de sélection sans inventer client, application, budget, revue ou accord. Aucun contact, accès tiers, test, donnée réelle, achat, compte, transfert, notification ou déploiement sans mandat spécifique, droits et conditions applicables. Avant G3, seuls des essais de qualification limités, expressément autorisés par les propriétaires et juridiquement admissibles, peuvent être réalisés ; ils ne sont pas un pilote. Avant tout pilote réel, exige G3 et autorisations d'action et de traitement. Ne suppose pas que le consentement est toujours la base requise ; fais qualifier le cas par les acteurs compétents. Distingue faits, hypothèses, décisions, essais sur systèmes autorisés et doubles. Expurge mots de passe, OTP, cookies, jetons, secrets et données personnelles superflues. Termine par actions et contrôles réellement réalisés, limites, risques, décisions et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-10/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-10/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S09 non réputés exécutés. G1/G2 et G3 sont des portes distinctes. Prépare les critères de sélection sans inventer client, application, budget, revue ou accord. Aucun contact, accès tiers, test, donnée réelle, achat, compte, transfert, notification ou déploiement sans mandat spécifique, droits et conditions applicables. Avant G3, seuls des essais de qualification limités, expressément autorisés par les propriétaires et juridiquement admissibles, peuvent être réalisés ; ils ne sont pas un pilote. Avant tout pilote réel, exige G3 et autorisations d'action et de traitement. Ne suppose pas que le consentement est toujours la base requise ; fais qualifier le cas par les acteurs compétents. Distingue faits, hypothèses, décisions, essais sur systèmes autorisés et doubles. Expurge mots de passe, OTP, cookies, jetons, secrets et données personnelles superflues. Termine par actions et contrôles réellement réalisés, limites, risques, décisions et transmission.
```

## Sprint-11

- Fichier : `Blueprint/Sprints/Sprint-11/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `6b740904643446252470d9de8f100eedb1d2d5428545451841b456749a6c0528`
- SHA-256 après : `e94e485e44dfd27e2328b2d3dcec5e775f1fc55be5b3f18cdd7965e355fc9bfd`

```diff
--- avant/Blueprint/Sprints/Sprint-11/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-11/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 11
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-11/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-11/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier non réputé approuvé ; S01–S10 non réputés exécutés. G1/G2, G3, G4 et G5 sont distinctes. Vérifie les mandats couvrant explicitement S11 et chaque action avant code, panne, sauvegarde, restauration, rotation, TLS ou accès. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données, clés et canaux fictifs uniquement ; aucun client, production, notification réelle, DNS/certificat public, achat, compte ou service tiers sans autorisation spécifique et conditions applicables. Isole la restauration et ne détruis aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests réels de laboratoire, doubles, simulations et capacités humaines réelles. N'invente ni SLA, RTO/RPO, astreinte, tarif, résultat, délai légal ou approbation. Expurge mots de passe, OTP, cookies, jetons, secrets et données personnelles superflues. Termine par actions et contrôles réellement réalisés, limites, risques, décisions et transmission.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-11/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-11/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S10 non réputés exécutés. G1/G2, G3, G4 et G5 sont distinctes. Vérifie les mandats couvrant explicitement S11 et chaque action avant code, panne, sauvegarde, restauration, rotation, TLS ou accès. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données, clés et canaux fictifs uniquement ; aucun client, production, notification réelle, DNS/certificat public, achat, compte ou service tiers sans autorisation spécifique et conditions applicables. Isole la restauration et ne détruis aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests réels de laboratoire, doubles, simulations et capacités humaines réelles. N'invente ni SLA, RTO/RPO, astreinte, tarif, résultat, délai légal ou approbation. Expurge mots de passe, OTP, cookies, jetons, secrets et données personnelles superflues. Termine par actions et contrôles réellement réalisés, limites, risques, décisions et transmission.
```

## Sprint-12

- Fichier : `Blueprint/Sprints/Sprint-12/PROMPTS-SOUS-SPRINTS.md`
- SHA-256 avant : `73cf97dc62b2968a2a81f62354d39e1bc4aaeb7fdb1358b34b43850f8a46c77d`
- SHA-256 après : `7dc13183422406a503a686ecb5f5800216e7bbef01ea9115019b99aa1e2e2d40`

```diff
--- avant/Blueprint/Sprints/Sprint-12/PROMPTS-SOUS-SPRINTS.md
+++ apres/Blueprint/Sprints/Sprint-12/PROMPTS-SOUS-SPRINTS.md
@@ -1,2 +1,5 @@
 # Prompts d'exécution encadrés — Sprint 12
+
+> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.
+
 
@@ -6,3 +9,3 @@
 
-> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-12/README.md` puis la fiche concernée et ses sources. Préserve les documents existants : ne les modifie, déplace ni supprime. Les nouveaux livrables documentaires demandés vont dans un dossier distinct sous `Blueprint/Sprints/Sprint-12/` ; signale les liens sortant de `Blueprint` avant export. La roadmap a été validée ; le cahier est soumis mais non réputé approuvé ; S01–S11 sont des plans non réputés exécutés. Vérifie l'état documenté des portes et distingue G3 pilote, G4 exploitation et G5 commercialisation ; aucune n'est implicite. Sans mandat couvrant explicitement l'action, reste en documentation et marque BLOCKED : pas d'essai, code, accès client, transfert, contact fournisseur ou conseil au nom du projet, achat, signature ou publication. Scénarios et données fictifs par défaut ; pas de suppression, export de secrets, portabilité des facteurs promise, conformité présumée ou données personnelles réelles. Pour les comportements à créer, écris et exécute d'abord les tests sous mandat : rouge fonctionnel attendu du nominal manquant en environnement valide, puis mêmes assertions ; panne = BLOCKED, refus sûr déjà PASS conservé. Distingue examen documentaire, double, laboratoire réel et système réel. Ne fabrique ni client, disponibilité, prix, budget, contrat, avis, audit, consentement, base légale, résultat ou décision. Préserve la confidentialité des preuves. Termine par faits, hypothèses, actions effectivement réalisées, sources, écarts, risques, décisions et prochaine étape.
+> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-12/README.md` puis la fiche concernée et ses sources. Préserve les documents existants : ne les modifie, déplace ni supprime. Les nouveaux livrables documentaires demandés vont dans un dossier distinct sous `Blueprint/Sprints/Sprint-12/` ; signale les liens sortant de `Blueprint` avant export. La roadmap a été validée ; le cahier officiel v3 est approuvé selon confirmation de l’utilisateur ; S01–S11 sont des plans non réputés exécutés. Vérifie l'état documenté des portes et distingue G3 pilote, G4 exploitation et G5 commercialisation ; aucune n'est implicite. Sans mandat couvrant explicitement l'action, reste en documentation et marque BLOCKED : pas d'essai, code, accès client, transfert, contact fournisseur ou conseil au nom du projet, achat, signature ou publication. Scénarios et données fictifs par défaut ; pas de suppression, export de secrets, portabilité des facteurs promise, conformité présumée ou données personnelles réelles. Pour les comportements à créer, écris et exécute d'abord les tests sous mandat : rouge fonctionnel attendu du nominal manquant en environnement valide, puis mêmes assertions ; panne = BLOCKED, refus sûr déjà PASS conservé. Distingue examen documentaire, double, laboratoire réel et système réel. Ne fabrique ni client, disponibilité, prix, budget, contrat, avis, audit, consentement, base légale, résultat ou décision. Préserve la confidentialité des preuves. Termine par faits, hypothèses, actions effectivement réalisées, sources, écarts, risques, décisions et prochaine étape.
```


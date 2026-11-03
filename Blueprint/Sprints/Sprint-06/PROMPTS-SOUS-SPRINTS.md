# Prompts d'exécution encadrés — Sprint 06

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Chaque action exige un mandat adapté. Aucun prompt ne vaut G2 ni permission de désactiver un compte, tester une API, rejouer un jeton, simuler une panne ou engager une dépense.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-06/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-06/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S05 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S06 et chaque opération technique avant écriture, désactivation, rejeu ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Comptes, droits, sessions et jetons fictifs uniquement ; aucun accès client ou tiers, production, compte externe, achat, panne ou charge non autorisés. N'utilise aucune machine ni réseau sans accord ; ne supprime ou désactive aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests avec doubles et composants réels de laboratoire, seuils fictifs et critères métier. N'invente aucun résultat, délai, client ou approbation. Expurge cookies, codes, jetons et secrets des preuves. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.

## Prompt 06.1 — Mandat et prérequis

> En appliquant le tronc commun, suis `SS-06-1-MANDAT-PREREQUIS.md`. Recherche les décisions et preuves S05 effectivement disponibles ; vérifie si G2 couvre S06, comptes fictifs, cibles, API de test, réseau, rejeu et pannes. Ne présume pas qu'un plan S05 est un résultat ou qu'une API existe. Sans droits et préconditions, documente les inconnues et marque l'exécution BLOCKED ; transmets à 06.2.

## Prompt 06.2 — Contrat et mesure

> En appliquant le tronc commun, suis `SS-06-2-CONTRAT-MESURE.md`. Cartographie source, identités, droits, IdP, BFF/RP, API, sessions, JWT, renouvellement et caches. Définis les transitions, refus, pannes et mesure t0–t4 avec cadence, horloges, cibles et incertitude. Distingue seuil de laboratoire autorisé et seuil métier ; n'invente aucune durée ni révocation instantanée. Prépare les critères pour 06.3 sans exécuter d'action technique.

## Prompt 06.3 — Tests d'abord

> En appliquant le tronc commun, suis `SS-06-3-TEST-FIRST.md`. Après mandat et préconditions valides, écris des tests exécutables avant les comportements de suspension, retrait, sessions, JWT et droits. Consigne l'échec attendu du nominal manquant ; une panne est BLOCKED, un refus sûr déjà PASS reste valable. Ne supprime ou n'affaiblis aucune assertion pour forcer PASS. Distingue les doubles de l'API réelle de laboratoire et prépare la mesure par cible. Transmets tests et résultats initiaux à 06.4.

## Prompt 06.4 — Essais synthétiques

> En appliquant le tronc commun, suis `SS-06-4-ESSAIS-SYNTHETIQUES.md`. Ne modifie ou ne teste qu'après G2 couvrant S06, prérequis et tests-first. Sur comptes et cibles fictifs, teste suspension, retrait de rôle, sessions, access/refresh tokens et non-régression sur l'API réelle de laboratoire. Mesure t0–t4 et les refus par cible avec cadence et incertitude ; cible non observée = INCONNU, seuil métier absent = conclusion métier INCONNUE. Rejoue les mêmes assertions, expurge les preuves et respecte la conservation autorisée ; transmets à 06.5.

## Prompt 06.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-06-5-BILAN-TRANSITION.md`. Réunis uniquement mandats, tests et mesures effectifs ; distingue chaque cible, réplique, fenêtre, API réelle ou double et limite d'horloge. Présente les écarts et prépare les besoins futurs de S07 sur durcissement et CI sans les déclarer réalisés. Ne lance pas S07 ni ne crée son dossier détaillé ; toute approbation non documentée reste EN ATTENTE.

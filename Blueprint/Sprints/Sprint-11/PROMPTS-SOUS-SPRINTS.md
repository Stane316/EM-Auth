# Prompts d'exécution encadrés — Sprint 11

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Un prompt ne vaut ni autorisation d'exploitation, ni G4, ni permission de contacter un tiers, couper un service, modifier un certificat ou engager une dépense.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-11/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-11/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S10 non réputés exécutés. G1/G2, G3, G4 et G5 sont distinctes. Vérifie les mandats couvrant explicitement S11 et chaque action avant code, panne, sauvegarde, restauration, rotation, TLS ou accès. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données, clés et canaux fictifs uniquement ; aucun client, production, notification réelle, DNS/certificat public, achat, compte ou service tiers sans autorisation spécifique et conditions applicables. Isole la restauration et ne détruis aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests réels de laboratoire, doubles, simulations et capacités humaines réelles. N'invente ni SLA, RTO/RPO, astreinte, tarif, résultat, délai légal ou approbation. Expurge mots de passe, OTP, cookies, jetons, secrets et données personnelles superflues. Termine par actions et contrôles réellement réalisés, limites, risques, décisions et transmission.

## Prompt 11.1 — Mandat et état

> En appliquant le tronc commun, suis `SS-11-1-MANDAT-ETAT.md`. Recherche les décisions et preuves S10/J3 réellement disponibles ; vérifie la portée des mandats de S11, des moyens et des accès. Ne présume ni pilote, opérateur, contrat ou stockage. Sans droits et préconditions, reste en documentation et marque l'action BLOCKED ; transmets à 11.2.

## Prompt 11.2 — Organisation et service

> En appliquant le tronc commun, suis `SS-11-2-ORGANISATION-SERVICE.md`. Prépare responsabilités, relais, plages, escalade, SLI/SLO/SLA, RTO/RPO, retrait et postes de coûts ; marque chaque valeur et personne inconnue. Ne promets pas 24/7 ni ne transforme une mesure locale en SLA. Prépare les questions juridiques et budgétaires à transmettre à 11.3.

## Prompt 11.3 — Tests et runbooks

> En appliquant le tronc commun, suis `SS-11-3-TEST-FIRST-RUNBOOKS.md`. Prépare runbooks et critères de procédure ; après mandat, écris les tests exécutables avant comportement/configuration, puis consigne l'échec attendu du nominal manquant en environnement valide. Une panne est BLOCKED et un refus sûr déjà PASS reste valable. Sépare simulation humaine, double et exercice sur composants réels de laboratoire ; prévois TLS staging, mesure de reprise et réconciliation. Transmets à 11.4.

## Prompt 11.4 — Exercices contrôlés

> En appliquant le tronc commun, suis `SS-11-4-EXERCICES-CONTROLES.md`. N'exécute qu'après mandat S11, prérequis et tests-first. Exerce sauvegarde/restauration et réconciliation depuis trace indépendante, compromission fictive, alertes et renouvellement TLS de test, uniquement sur cibles autorisées. Mesure `t0/tp/tr/tv`, pertes et incertitudes ; sans objectif métier, conformité INCONNUE. Trace absente ou cible non observée = accès concernés fermés et INCONNU. Aucune notification ou modification de certificat réel hors mandat ; transmets à 11.5.

## Prompt 11.5 — Décision et relais

> En appliquant le tronc commun, suis `SS-11-5-DECISION-TRANSITION.md`. Réunis uniquement mandats, objectifs, exercices, coûts et décisions effectivement disponibles ; distingue laboratoire et service réel. Prépare le dossier G4 sans inventer astreinte, SLA ou approbation ; contrôle critique ou budget manquant = BLOCKED. Prépare les besoins futurs S12 sans les déclarer réalisés ; ne lance pas S12 ni ne crée son dossier détaillé. G5 reste distincte et toute décision non documentée EN ATTENTE.

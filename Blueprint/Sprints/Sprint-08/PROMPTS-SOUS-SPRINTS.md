# Prompts d'exécution encadrés — Sprint 08

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Chaque action exige un mandat adapté. Un prompt ne vaut ni G2 ni permission de sauvegarder, interrompre, restaurer, envoyer des messages ou engager une dépense.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-08/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-08/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S07 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S08 et chaque action technique avant configuration, copie, panne, restauration ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Données, clés, comptes et canaux fictifs uniquement ; aucune interruption de système réel, notification à un tiers, service externe, achat ou compte sans autorisation spécifique. Isole la cible de restauration, neutralise les communications externes non autorisées et ne supprime aucune ressource hors mandat. Distingue faits, hypothèses, décisions, tests sur composants réels de laboratoire, doubles et simulateurs ; n'invente ni résultat, seuil, fournisseur ou approbation. Expurge clés, mots de passe et jetons des preuves. Termine par les actions et contrôles réellement effectués, limites, risques et transmission.

## Prompt 08.1 — Mandat et prérequis

> En appliquant le tronc commun, suis `SS-08-1-MANDAT-PREREQUIS.md`. Recherche les décisions et preuves S07 effectivement disponibles ; vérifie si G2 couvre S08, composants fictifs, sauvegarde, clés, cible isolée, pannes DB/IdP/SMTP, alertes et arrêt. Ne présume pas qu'un plan S07 est un résultat ou qu'un stockage, opérateur ou service existe. Sans droits et préconditions, documente les inconnues et marque l'exécution BLOCKED ; transmets à 08.2.

## Prompt 08.2 — Stratégie et mesure

> En appliquant le tronc commun, suis `SS-08-2-STRATEGIE-REPRISE.md`. Prépare inventaire, chiffrement, séparation des accès, récupération des clés, cible isolée et réconciliation post-sauvegarde depuis une trace indépendante. Définis `t0`, dernier point effectivement récupérable `tp`, `tr`, `tv`, écritures de référence et incertitudes. Distingue mesures locales et objectifs RTO/RPO métier ; n'invente aucun seuil ni fournisseur. Transmets à 08.3 sans exécution technique.

## Prompt 08.3 — Tests d'abord

> En appliquant le tronc commun, suis `SS-08-3-TEST-FIRST.md`. Après mandat et préconditions valides, écris des tests exécutables avant les comportements de sauvegarde, alerte et restauration. Consigne l'échec attendu du nominal manquant ; une panne d'outil ou de cible est BLOCKED et un refus sûr déjà PASS reste valable. Prépare la preuve de réconciliation depuis une trace indépendante et les cas de trace absente. Distingue double, simulateur SMTP et restauration réelle de laboratoire ; conserve les mêmes assertions pour 08.4.

## Prompt 08.4 — Exercices synthétiques

> En appliquant le tronc commun, suis `SS-08-4-EXERCICES-SYNTHETIQUES.md`. N'exécute qu'après G2 couvrant S08, prérequis et tests-first. Exerce copie fictive chiffrée, restauration sur cible isolée, retrait post-sauvegarde et réconciliation, pannes DB/IdP/SMTP et alerte dans le périmètre autorisé. Mesure `t0/tp/tr/tv`, écritures récupérables et incertitudes ; trace ou cible absente = INCONNU et accès concernés fermés. Ne fais aucune notification réelle ni suppression hors mandat ; transmets à 08.5.

## Prompt 08.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-08-5-BILAN-TRANSITION.md`. Réunis uniquement mandats, tests et mesures effectifs ; distingue copie, restauration, réconciliation, reprise métier sûre, simulateurs et composants réels. Présente les limites, notamment objectifs RTO/RPO inconnus et porte pilote bloquée en cas d'échec critique. Prépare les besoins futurs S09 sans les déclarer réalisés ; ne lance pas S09 ni ne crée son dossier détaillé. Toute approbation non documentée reste EN ATTENTE.

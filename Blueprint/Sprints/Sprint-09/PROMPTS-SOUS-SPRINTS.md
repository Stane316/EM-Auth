# Prompts d'exécution encadrés — Sprint 09

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Chaque action exige un mandat adapté. Un prompt ne vaut ni G2 ni permission de coder, tester, interrompre un service, recruter, traiter des données réelles ou lancer un pilote.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-09/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-09/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S08 non réputés exécutés. G1 concerne la construction cible ; vérifie un mandat G2 couvrant explicitement S09 et chaque action technique avant code, intégration, test, coupure ou restauration. G3 est une décision séparée avant pilote. Sinon limite-toi à l'étude documentaire et marque BLOCKED. Comptes, données et canaux fictifs uniquement ; aucun client réel, achat, service externe, envoi réel, recrutement ou enregistrement sans autorisation spécifique et cadre applicable. N'utilise aucune machine ni ne supprime de ressource hors mandat. Distingue faits, hypothèses, décisions, tests avec doubles, E2E sur composants réels de laboratoire, authentificateurs virtuels/physiques et simulation/participants réels. N'invente aucun client, test, seuil, conformité ou approbation. Expurge mots de passe, OTP, codes, cookies, jetons, biométrie et justificatifs des preuves. Termine par actions et contrôles réellement effectués, limites, risques et transmission.

## Prompt 09.1 — Mandat et prérequis

> En appliquant le tronc commun, suis `SS-09-1-MANDAT-PREREQUIS.md`. Recherche les décisions et preuves S08 réellement disponibles ; vérifie si G2 couvre S09, pile, appareils, tests, panne, support et restauration. Ne présume pas qu'un plan S08 prouve une restauration. Identifie tout cadre nécessaire à une participation humaine, sans recrutement ou collecte implicites. Sans droits et préconditions, documente les inconnues et marque l'exécution BLOCKED ; transmets à 09.2.

## Prompt 09.2 — Périmètre et couverture

> En appliquant le tronc commun, suis `SS-09-2-PERIMETRE-COUVERTURE.md`. Recense M01–M13 et les 36 exigences candidates, associe parcours, scénarios, preuves et états en vérifiant la sémantique des liens. Distingue couverture documentaire, résultat de laboratoire, décision métier et qualification juridique. N'invente aucun seuil, support ou client ; prépare les lacunes pour 09.3.

## Prompt 09.3 — Tests d'abord et E2E

> En appliquant le tronc commun, suis `SS-09-3-TEST-FIRST-E2E.md`. Après mandat et préconditions valides, écris les tests exécutables avant les comportements à modifier ; consigne l'échec attendu du nominal manquant, sans confondre panne d'infrastructure et rouge. Un refus sûr déjà PASS reste valable. Prépare les scénarios E2E, coupure avant/après effet, clavier, poste partagé, support et restauration, en distinguant doubles et composants réellement exécutés. Conserve les mêmes assertions et transmets à 09.4.

## Prompt 09.4 — Essais intégrés

> En appliquant le tronc commun, suis `SS-09-4-ESSAIS-INTEGRES.md`. N'exécute qu'après G2 couvrant S09, prérequis et tests-first. Sur la pile de laboratoire et des identités fictives, vérifie les parcours autorisés, sécurité, retrait, poste partagé, coupures, aide et restauration selon leur disponibilité. Après coupure post-effet, état INCONNU jusqu'à vérification autorisée ; aucune réémission aveugle. Qualifie appareils, simulateurs et participants, expurge les preuves et ne revendique ni conformité WCAG ni valeur client. Transmets à 09.5.

## Prompt 09.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-09-5-BILAN-TRANSITION.md`. Réunis uniquement mandats, tests et résultats effectifs ; présente couverture M01–M13/P13, écarts et preuves par catégorie. Évalue J2 selon ses critères sans affirmer un succès si support, restauration ou contrôle critique manquent. Prépare les questions G3/S10 sans inventer de client, approbation ou autorisation de pilote. Ne lance pas S10 ni ne crée son dossier détaillé ; toute décision non documentée reste EN ATTENTE.

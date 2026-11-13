# 03 — Sprint 03 : banc synthétique Keycloak/PostgreSQL

## Synthèse en une phrase

S03 construit un **banc local isolé** pour tester l’environnement et les futures intégrations sur des données fictives. Il a un chemin test-first documenté, deux défauts détectés/corrigés (volume PostgreSQL 18 et faux `BLOCKED` T-10), et une preuve de disponibilité sur le poste utilisateur; dans la sandbox de cette session, Docker manque, donc la disponibilité réelle n’y a pas été reproduite.

## Ordre des sous-sprints et livrables

| Ordre / commit | Objectif, porte et séquence | Livrable ou preuve | État et transfert |
|---|---|---|---|
| **S03.1 — mandat/faisabilité** `12300ac`; journal `3762262` | Vérifier les permissions G2, poste, opérateur, données, ressources et règles d’arrêt avant toute action. | [Fiche mandat/faisabilité](../../Sprints/Sprint-03/Livrables/S03-1-FICHE-MANDAT-FAISABILITE.md) et journal. | Faisabilité documentaire qualifiée; le commit précise qu’aucun acte technique n’est réalisé dans cette unité. Transmet à 03.2. |
| **S03.2 — versions/dépendances** `a67edb8` | Comparer compatibilité, versions, support, licences et avis; les digests doivent être vérifiés, pas inventés. | [Matrice de versions](../../Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md), preuves de digest ultérieures. | Matrice documentaire sans téléchargement; digests d’abord `INCONNUS`, puis figés/comparés en S03.4. Transmet à 03.3. |
| **S03.3 — tests-first/CI** `8168e9c` | Écrire tests de configuration avant le banc; distinguer défaut de configuration, précondition Docker, CI et protection de branche. | [Catalogue](../../Sprints/Sprint-03/Livrables/S03-3-CATALOGUE-TESTS-CI.md), [preuve rouge](../../Sprints/Sprint-03/Livrables/S03-3-PREUVE-TESTS-ROUGE.txt). | État initial de 12 tests observé dans la sandbox; assertions gardées pour S03.4. CI non exécutée/bloquée, protections inconnues. Transmet à 03.4. |
| **S03.4 — banc/test et corrections** `cb58e77`, `de13830`, `0c70f2f`, bilan `0933969` | Créer Compose/fixtures sous mandat → tester → analyser PG18 et T-10 → corriger avec tests-first → conserver volume/arrêter sans destruction. | [Bilan banc](../../Sprints/Sprint-03/Livrables/S03-4-BILAN-BANC-SYNTHETIQUE.md), [démarrage poste](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-DEMARRAGE-POSTE.txt), [incident PG18](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt), [correction T-10](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-CORRECTIF-T10.txt). | Banc réellement démarré selon sorties fournies depuis le poste; logique de test et corrections retestées dans sandbox; T-10 réel sur poste est confirmé ensuite par la preuve S04. Transmet à 03.5. |
| **S03.5 — bilan/relais** `4f2783a` | Résumer les résultats et réserves par type, proposer la clôture de S03 sans démarrer S04 automatiquement. | [Bilan S03](../../Sprints/Sprint-03/Livrables/S03-5-BILAN-SPRINT-03.md) et [transmission S04](../../Sprints/Sprint-03/Livrables/S03-5-TRANSMISSION-S04.md). | Clôture S03 avec réserves; CI non exécutée/bloquée, protections inconnues, occupation RAM/CPU non mesurée, capture T-10 signalée à archiver dans certains bilans. S04 est préparé, pas exécuté par S03.5. |

## Préconditions et préparation du poste

Le mandat S03 distingue le banc synthétique de l’application cible : il autorise, dans les termes consignés, un environnement de test borné, des données fictives, un opérateur et une procédure d’arrêt. Il ne donne pas d’autorisation implicite pour une dépense, un accès client, un service public ou la production. L’ordre des pièces indique qu’une G2 et des choix d’environnement ont été consignés dans les rapports de reprise; les dates portées (4 novembre) sont postérieures à la date de référence (3 novembre) et restent à réconcilier.

Les diagnostics du poste ont précédé la construction du banc :

1. **Mesure initiale :** 6,31 Go libres sur le disque système, environ 2,2 Go de RAM disponible, Docker installé mais moteur arrêté; Node 24, Java et WSL2 présents selon le rapport `EM-AUTH-ENV-CHECK-20261104-100259.txt` (`59a029b`). Le banc n’est alors pas prêt.
2. **Après actions rapportées de l’utilisateur :** disque à 18,24 Go libres et Docker démarré/opérationnel, mais RAM disponible à 1,56 Go lorsque WSL2/Docker tourne (`10cc4ed`). Le guide propose une fermeture ciblée du navigateur inutilisé; le script ne ferme pas d’applications.
3. **Mesure suivante :** 18,24 Go libres, Docker opérationnel et 5,94 Go de RAM disponible après libération mémoire rapportée par l’utilisateur (`1ca8dcc`). Un diagnostic processus ultérieur indique 6,76 Go libres (`6c63383`). Ces mesures sont des instantanés du poste, non de la sandbox ou d’un poste générique.
4. **Décision port hôte :** le diagnostic détecte dix processus PostgreSQL et `pg_ctl` natifs Windows, susceptibles d’utiliser 5432. Pour ne pas toucher à cette instance, Compose publie le port interne du conteneur `5432` sur `5433` de l’hôte (`5433:5432`). Le code cible `127.0.0.1:5433`; la publication locale ne signifie pas exposition Internet.

Les rapports et scripts de diagnostic sont sous [`Blueprint/Audit-reprise/`](../../Audit-reprise/05-ANALYSE-ENVIRONNEMENT-POSTE.md). L’agent n’a pas exécuté ces commandes sur le poste : les fichiers sont des sorties transmises et analysées. L’essai Docker de la sandbox est distinct et demeure bloqué quand le moteur n’est pas disponible.

## Progression test-first : état initial, correction et rejeu

### 1. S03.3 : rouge initial avant configuration

La preuve `S03-3-PREUVE-TESTS-ROUGE.txt` est explicitement exécutée dans la **sandbox agent**, Node `v22.22.3`, Docker absent. Les 12 tests initiaux donnent :

- **9 FAIL** : Compose, images épinglées, port, liaison locale, fixtures/configuration attendues encore absentes — rouges de comportement/configuration manquante dans ce contexte;
- **2 PASS** : contrôles négatifs refusant une entrée de domaine incorrecte et un faux secret;
- **1 SKIP/BLOCKED** : T-10 disponibilité réelle, parce que Docker manque. Ce n’est pas un échec fonctionnel.

Ces résultats et assertions servent de point de comparaison; la suite n’est pas modifiée pour obtenir un résultat favorable.

### 2. Première configuration du banc

Le commit `cb58e77` ajoute Compose avec Keycloak `26.8.1`, PostgreSQL `18.6`, digests, liaison locale, port hôte 5433, volume dédié et fixtures fictives. Le retest rapporté donne 11 tests verts et T-10 bloqué dans la sandbox; les conteneurs ne sont pas encore démarrés à ce checkpoint.

### 3. Incident PostgreSQL 18 et T-11

Sur le poste, `docker compose up -d` échoue avec la configuration de volume historique `/var/lib/postgresql/data`. Le message de l’image PostgreSQL 18 signale que ce chemin contient un montage inutilisé; PG18 range ses données sous `/var/lib/postgresql/18/docker` et attend le volume au niveau `/var/lib/postgresql`.

Le commit `de13830` suit le cycle :

1. écrire T-11 qui exige le montage `emauth_bench_pgdata:/var/lib/postgresql`;
2. observer le rouge (le fichier de configuration n’est pas encore conforme);
3. modifier Compose vers le point de montage PG18;
4. corriger le test pour qu’un commentaire YAML qui cite l’ancien chemin ne soit pas interprété comme une ligne de configuration active;
5. rejouer : **13 tests, 12 PASS, 0 FAIL, 1 BLOCKED** (T-10, Docker absent dans la sandbox).

Le rapport de démarrage poste décrit ensuite PostgreSQL healthy et l’initialisation au nouveau chemin. Le volume existant n’a pas été supprimé : l’arrêt mentionné est `docker compose down` sans `-v`, volume conservé.

### 4. T-10 : faux BLOCKED, tests de logique puis sondes réelles

La preuve poste indique que le banc tournait depuis environ deux heures (services Up, PostgreSQL healthy), mais T-10 renvoyait tout de même « banc non démarré ». Le défaut était dans un stub : après détection de Docker il déclarait le banc arrêté **sans interroger les services**. T-10 ne pouvait donc pas différencier un banc absent d’un composant inaccessible.

Le commit `0c70f2f` documente le test-first de la correction :

- extraire d’abord le comportement du stub dans `bench/lib/bench-status.mjs`;
- écrire T-12 et T-12neg avec des **faits synthétiques (doubles)** : banc joignable attendu `PASS`, banc démarré mais Keycloak inaccessible attendu `FAIL`; deux cas supplémentaires vérifient `BLOCKED` de précondition et le parsing CRLF;
- constater **2 FAIL contre le stub** (les deux états sont confondus en `BLOCKED`);
- implémenter l’évaluation et le test de disponibilité réelle : services Docker Compose, santé PostgreSQL, HTTP `127.0.0.1:8080/realms/master` et TCP `127.0.0.1:5433`;
- rejouer les mêmes assertions à doubles : T-12/T-12neg/T-12b/T-12c passent.

Le retest sandbox de la suite complète donne **17 tests, 16 PASS, 0 FAIL, 1 SKIP/BLOCKED** (T-10 réel, car Docker est absent dans la sandbox). Ce `PASS` des tests à doubles vérifie la logique de décision; ce n’est pas la mesure du banc réel.

### 5. Preuve réelle sur le poste et statut CI

La pièce [S03.4 démarrage poste](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-DEMARRAGE-POSTE.txt) contient des sorties transmises par l’utilisateur, non observées en direct par l’agent : Keycloak et PostgreSQL démarrés, PostgreSQL healthy, ports hôtes en loopback, initialisation PG18 et arrêt non destructif. Elle conserve aussi le premier faux `BLOCKED` de T-10. La logique a été corrigée et une capture T-10 distincte **PASS 1/0/0 sur le poste** est archivée ensuite dans [S04-PREUVE-T10-POSTE](../../Sprints/Sprint-04/Livrables/S04-PREUVE-T10-POSTE.txt). Le bilan S03.4/03.5 note encore une capture à archiver à sa propre étape; cette nuance de relais est conservée, pas réécrite.

La CI et les protections de branche restent un sujet séparé : l’étude de S03 ne prouve pas qu’un job distant a tourné. Les tests locaux et le test T-10 sur poste ne signifient pas « CI active » ou « branche protégée ».

## Bilan S03

**Établi par les pièces :** Compose et jeux synthétiques présents; deux incidents identifiés par échec puis corrections test-first; logique T-10 couverte par doubles et sondes; disponibilité du banc réellement rapportée puis capturée sur le poste; arrêt non destructif et conservation du volume consignés.

**Non établi :** déploiement de l’application cible, connexion OIDC de S04 par ce sprint, tests de charge, consommation RAM/CPU pendant toute exécution, haute disponibilité, sauvegarde/restauration, CI distante protégée ou production. Le résultat `BLOCKED` de la sandbox ne contredit pas le poste; ce sont deux environnements distincts.

S03.5 transmet à S04 des objectifs futurs (OIDC Code+PKCE, state/nonce, session/CSRF, contrôles de droits) **sans lancer S04**. Voir [bilan](../../Sprints/Sprint-03/Livrables/S03-5-BILAN-SPRINT-03.md) et [relais](../../Sprints/Sprint-03/Livrables/S03-5-TRANSMISSION-S04.md).

## Ce que je peux dire au directeur

S03 a préparé un environnement local isolé avec des comptes et données de test, et les documents décrivent son démarrage sur le poste de travail. L’équipe a corrigé deux problèmes concrets : l’emplacement du volume nécessaire à PostgreSQL 18, puis un test de disponibilité qui classait mal le banc. Les tests de la sandbox confirment la configuration et la logique, mais le contrôle du service réel y reste bloqué lorsque Docker manque; une capture séparée atteste le test T-10 sur le poste. Ce travail prépare une intégration de laboratoire; il ne prouve ni la sécurité en production, ni la haute disponibilité, ni une CI automatique active.

## Ce que je dois absolument comprendre

- **5433 est le port hôte, 5432 celui du conteneur.** Un PostgreSQL natif était déjà détecté sur le poste; le mapping évite de le modifier et garde le banc local.
- **PG18 a changé la convention du volume.** Voir [`bench/compose.yaml`](../../../bench/compose.yaml) et le test [T-11](../../../bench/tests/01-compose.test.mjs) : monter le volume sur `/var/lib/postgresql` permet à l’image d’utiliser son sous-répertoire versionné; garder l’ancien `/data` faisait échouer le démarrage.
- **T-11 a deux étapes à ne pas confondre.** L’assertion de configuration a d’abord rougi, puis Compose a été corrigé et le test a été ajusté contre un faux positif de commentaire; l’exigence de montage réel demeure. Preuve : [incident et retest](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt).
- **T-10 est un test de disponibilité, pas un test de fonctionnalité d’authentification.** Les doubles éprouvent la table de décision (`bench/lib/bench-status.mjs`, [tests logiques](../../../bench/tests/05-availability-logic.test.mjs)); les sondes de [disponibilité réelle](../../../bench/tests/04-availability.test.mjs) examinent les services démarrés. La sandbox sans Docker ne peut pas passer cette précondition.
- **`SKIP/BLOCKED` n’est ni PASS ni FAIL produit.** Sans Docker, T-10 ne peut pas sonder les services; la preuve poste est rapportée séparément et ne transforme pas le résultat sandbox.
- **Le bilan S03 ne prouve pas S04.** Le BFF, OIDC, MFA, restauration et exigences de production sont hors du banc de S03.

## Sources, commits et réserve chronologique

Fiches originales `SS-03-1` à `SS-03-5`, `PROMPTS-SOUS-SPRINTS.md`, `README.md`; livrables et journal S03; `bench/compose.yaml`, `bench/tests/`, `bench/lib/bench-status.mjs`; dossiers `Blueprint/Audit-reprise/` et preuves de poste. Commits clés : `12300ac`, `3762262`, `a67edb8`, `8168e9c`, `cb58e77`, `de13830`, `0c70f2f`, `0933969`, `4f2783a`. Le relevé Phase 1 détaille chacune des unités et leurs relais : [matrice 32 unités](../Audit-retrospectif/11-MATRICE-UNITES-S01-S06.md); les statuts d’environnement/preuve sont dans [12](../Audit-retrospectif/12-REFERENCES-ET-PREUVES-PHASE-1.md).

Les dates dans les preuves, journaux et commits sont des dates portées par les artefacts; l’ordre des commits est observable mais leur chronologie réelle par rapport au 3 novembre 2026 est à réconcilier (voir [guide 00 §3](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--réserve-majeure-de-provenance)). Aucun service ou test n’a été relancé pendant cette réécriture documentaire.

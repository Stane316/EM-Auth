# 03 — Sprint 03 : banc synthétique Keycloak et PostgreSQL

## Synthèse

S03 a préparé puis démarré, selon les preuves du poste archivées, un banc local à données fictives comprenant Keycloak et PostgreSQL. Les sources décrivent test-first, corrections de configuration et séparation des contrôles statiques, doubles et composants réels. Dans la sandbox de cette session, Docker n’était pas disponible : le démarrage n’a pas été reproduit. Le test de disponibilité réelle a donc été ignoré ici, pas passé ni échoué.

## Ce que le banc contient

Le Compose du projet déclare Keycloak `26.8.1` et PostgreSQL `18.6`, avec versions/images épinglées par digest dans les livrables. Les services utilisent des comptes et fixtures de test. Les ports sont liés aux interfaces loopback du poste : Keycloak `127.0.0.1:8080`, PostgreSQL `127.0.0.1:5433`. L’usage est un environnement de laboratoire isolé, et non une instance ouverte aux clients.

Sources de réalisation : [`bench/compose.yaml`](../../../bench/compose.yaml), fixtures et [`bench/`](../../../bench/), plus la [matrice de versions](../../Sprints/Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md).

## Test-first et incidents

Le bilan S03 décrit un rouge initial de 12 tests : 9 échecs fonctionnels attendus faute de configuration, 2 contrôles négatifs passants et 1 cas bloqué. Après préparation, le retest rapporte 11 verts, 0 rouge et 1 bloqué. Le total du catalogue évolue ensuite à 17 scénarios avec corrections documentées.

Deux incidents sont consignés :

1. **Volume PostgreSQL 18** : le montage historique sous `/var/lib/postgresql/data` échouait avec la version utilisée. Le Compose est ajusté au point de montage attendu sous `/var/lib/postgresql` ; le rouge puis le retest sont archivés.
2. **Faux état BLOQUÉ de T-10** : le premier stub déclarait le banc indisponible sans sonder les services. Le test est corrigé pour vérifier réellement l’état Docker, HTTP Keycloak et TCP PostgreSQL, et sa nature est explicitée.

Les fichiers concernés comprennent [`S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt`](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-INCIDENT-PG18-VOLUME.txt) et [`S03-4-PREUVE-CORRECTIF-T10.txt`](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-CORRECTIF-T10.txt). Les correctifs ne doivent pas être présentés comme preuve d’une sauvegarde, restauration ou haute disponibilité.

## Résultats et niveaux de preuve

| Nature | Ce que disent les sources | Réserve |
|---|---|---|
| Tests de configuration/fixtures | S03.4 documente 17 tests et résultats test-first. | Ne prouvent pas à eux seuls que les conteneurs tournent. |
| Doubles | T-12 et variantes valident la logique de décision avec entrées synthétiques. | Pas de connexion aux composants. |
| Disponibilité réelle | Une preuve poste rapporte 3/3 conteneurs, PostgreSQL `healthy`, Keycloak `started`, stabilité environ deux heures ; T-10 est déclaré vert. | La capture T-10 est indiquée comme restant à archiver dans certains bilans ; les preuves ont été produites sur le poste, non dans la sandbox courante. |
| CI / protections | Les sources décrivent un repli local et CI bloquée/non exécutée à cette étape. | Tests locaux ≠ contrôles de branche protégée. |
| Ressources | Des durées de démarrage sont données. | RAM/CPU précis pendant l’exécution non mesurés. |

Rejeu effectué dans la sandbox de l’audit : `node --test` sous `bench/` a donné **17 tests, 16 réussis, 0 échec, 1 ignoré**. Le test T-10 indique explicitement que Docker est absent : son statut est `SKIP/BLOCKED` car la précondition manque. Ce résultat n’invalide pas la preuve poste mais ne la reproduit pas.

## Bilan et transmission

S03 fournit une configuration de banc de labo versionnée, des fixtures, des tests et des traces d’incidents/corrections. Il a permis d’aborder S04 en s’appuyant sur un fournisseur d’identité local. Il ne démontre pas une plateforme déployable, une sécurité de production, une CI automatique, ni un service persistant ou exposé.

Sources principales : [bilan banc S03.4](../../Sprints/Sprint-03/Livrables/S03-4-BILAN-BANC-SYNTHETIQUE.md), [bilan S03.5](../../Sprints/Sprint-03/Livrables/S03-5-BILAN-SPRINT-03.md), [preuve de démarrage poste](../../Sprints/Sprint-03/Livrables/S03-4-PREUVE-DEMARRAGE-POSTE.txt), et [workflow CI](../../../.github/workflows/ci.yml). Les dates inscrites aux preuves de novembre sont à lire avec la réserve de chronologie du guide 00.

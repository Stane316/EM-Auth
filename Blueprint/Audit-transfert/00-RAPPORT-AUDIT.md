# Audit du workspace de recherche et préparation du nettoyage — EM Auth

**Date :** 3 novembre 2026 · **Statut :** analyse et plan proposés, nettoyage non autorisé et non exécuté · **Périmètre :** partie I uniquement.  
[Registre intégral des fichiers](01-REGISTRE-INTEGRAL.md) · [Évolution par phase et décisions](02-EVOLUTION-ET-DECISIONS.md) · [Plan de nettoyage à approuver](03-PLAN-NETTOYAGE.md) · [Contenu des ZIP](04-INVENTAIRE-ARCHIVES.md).

## 1. État initial et méthode

L'espace accessible est `/home/user`. Dossiers principaux : `/home/user/EM-AUTH/` (recherche et roadmap), `/home/user/Blueprint/` (cahiers, notice, sprints, consolidation et audit agentique) et `/home/user/uploads/` (pièces fournies). Trois ZIP historiques sont à la racine. `git rev-parse --show-toplevel` renvoie que `/home/user` n'est pas un dépôt Git ; l'état et le contenu d'un dépôt GitHub ou du poste personnel ne sont donc pas connus. Aucune opération GitHub n'a eu lieu.

Avant l'analyse, **197 fichiers** ont été recensés dans le workspace, dont 187 Markdown, quatre PDF, deux DOCX, trois ZIP et un fichier système sans extension. L'installation temporaire d'un lecteur PDF d'audit a ajouté **neuf fichiers de cache pip non-projet**, éphémères et non destinés au transfert ; le registre en répertorie donc 206 avant création des livrables d'audit. Aucun cache n'a été nettoyé.

Lecture automatisée intégrale de **193 fichiers textuels** (187 Markdown, 4 PDF, 2 DOCX), extraction des titres, liens et empreintes ; analyse ciblée des textes et décisions, de l'évolution des cahiers, des 18 rapports de phase, des sprints et des liens ; inspection des 185 fichiers contenus dans les trois ZIP sans extraction et contrôle CRC. La lecture automatisée intégrale n'est **pas** une comparaison sémantique ligne à ligne de tous les textes, tableaux, images et versions : aucun document intermédiaire n'est déclaré sans valeur unique sur cette seule base. Les schémas graphiques des PDF ne sont pas analysés visuellement dans cet audit. Les dates du système de fichiers du sandbox ne prouvent pas la chronologie ; seules les dates de contenu et validations réellement documentées sont utilisées.

Recherche des liens Markdown locaux : **aucune cible locale manquante détectée** par le contrôle automatique ; il ne valide ni toutes les ancres, ni les liens PDF/DOCX, ni les URL externes. Le registre fournit, pour chaque fichier, rôle, statut, fiabilité, nombre de liens entrants détectés et destination proposée. Les différences et limites par phase sont précisées séparément.

## 2. Sources de vérité et éléments actifs

1. **Unique cahier actif :** [CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf), v3.0 du 1er novembre 2026, approbation par le directeur **communiquée par l'utilisateur** ; la date exacte et le procès-verbal d'approbation ne sont pas disponibles. Son SHA-256 `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` est identique à [l'original transmis](../../uploads/CAHIER_DES_CHARGES_EM_AUTHENTIFICATION_V3.pdf). C'est une seule version en deux exemplaires identiques, pas deux versions concurrentes ; l'original est protégé dans `uploads`.
2. [Notice de référence](../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) : priorité documentaire, chemin et règles d'évolution ; elle ne remplace pas le PDF.
3. [Roadmap](../../EM-AUTH/10-ROADMAP/ROADMAP.md), validée selon l'utilisateur : douze sprints, estimation 286 h, sous réserve des dispositions du PDF et des portes ; elle ne prouve pas l'exécution.
4. [Référence globale](../Consolidation-Partie-I/00-REFERENCE-GLOBALE-EM-AUTH.md) et ses compléments : aide de lecture, pas modification du PDF ; plusieurs liens pointent hors `Blueprint`.
5. [Sprints S01–S12](../Sprints/Sprint-01/README.md) : dossiers opérationnels historiques utiles, avec prompts et sous-sprints ; leurs mentions plus anciennes sur le cahier et la stack doivent être contextualisées. La rédaction ne prouve aucune exécution.
6. [Recherche P01–P18](../../EM-AUTH/00-GOVERNANCE/RESEARCH_MASTER_PLAN.md), registres, architecture, scénarios de tests et runbooks : compléments historiques et candidats, pas de source supérieure au PDF ; ni tests, ni PoC, ni pilote attestés par ces plans.
7. [Audit agentique](../Audit-agentique/00-AUDIT-FINAL-ECOSYSTEME.md) : constat daté de l'environnement de recherche, à refaire dans le futur environnement ; pas preuve d'accès au futur dépôt.

## 3. Versions successives du cahier

| Version ou pièce | Constat et évolution | Statut / valeur |
|---|---|---|
| [Cahier P13 exploratoire](../../EM-AUTH/04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md) | Version 0.1 du 28 octobre, options et validation globale encore ouvertes. | Historique de recherche ; pas un cahier actif. Ses options et questions ne sont pas toutes reprises dans la v3 ; préserver jusqu'à analyse fine. |
| [V1 DOCX](../Cahier-des-charges.docx) et [PDF](../Cahier-des-charges.pdf) | 28 octobre, version 1.0 proposée ; 36 exigences et scénarios. DOCX éditable + PDF de présentation, fichiers distincts. | Historique ; exclure du paquet actif, conserver en attendant décision de stockage. |
| [V2 DOCX](../Cahier-des-charges-modele.docx) et [PDF](../Cahier-des-charges-modele.pdf) | Version 2.0 du 28 octobre ; adaptation au modèle éditorial fourni, proposition pour décision. Architecture et exigences encore décrites comme candidates. | Historique ; non concurrent du v3 ; plusieurs documents y renvoient. |
| [V3 PDF officiel](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) | 14 pages, date interne 1er novembre ; retient première tranche, familles techniques et 36 exigences, avec indicateurs prévisionnels. Approbation rapportée par l'utilisateur. | Référence opérationnelle unique. Pas d'approbation implicite des coûts, contrats, tests, pilotes ou autorisations. |
| [Modèle éditorial MLOps](../../uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY%20%281%29.md) | Document d'un autre projet utilisé pour la présentation de V2. | Source originale protégée, non cahier EM Auth et non spécification technique de ce projet. |

La V3 reprend une grande partie du périmètre et les identifiants REQ-13-01–36, mais présente les familles techniques et certains critères comme retenus/prévisionnels au lieu de simples candidats. La comparaison par extraction confirme ces différences de statut et de structure ; elle ne démontre pas que **chaque détail, scénario ou raison** des versions antérieures est intégralement repris. Aucune exigence abandonnée précisément documentée n'a été identifiée de manière certaine : ne pas inventer une liste d'abandons.

## 4. Résultats internes et valeur propre

L'analyse [phase par phase](02-EVOLUTION-ET-DECISIONS.md) distingue les synthèses, les protocoles et les preuves candidates. Exemples : P04 modèle de menaces et plan d'essais, P06 cycle de vie et exercices, P09 protocoles/profil/interopérabilité, P11 étude/TCO/évaluation, P13 exigences/traçabilité, P17 guide/runbooks/exercices. Ils sont **complémentaires**, pas simplement des copies plus anciennes : supprimer l'un sur la base de son titre effacerait des scénarios, justifications ou matrices.

Le rapport de maturité historique et le rapport P18 plus récent ne sont pas identiques ; le second cite explicitement le premier. P18 formule un constat BLOCKED à sa date ; l'approbation ultérieure du cahier et de la roadmap modifie certains motifs documentaires, mais ne prouve pas la levée des lacunes techniques, juridiques ou opérationnelles.

## 5. Doublons et archives

- Deux paires **strictement identiques** par SHA-256 : PDF officiel / original PDF transmis ; blueprint fourni / copie `EM-AUTH/references/BLUEPRINT.md`. Les originaux fournis sont protégés. La copie en dossier projet peut servir les liens ; ne rien supprimer automatiquement.
- `EM-AUTH-premiere-tranche.zip` : 14 fichiers, CRC sans erreur ; 4 identiques au workspace courant, **10 différents**, potentiellement témoins historiques uniques. À conserver.
- `EM-AUTH-dossier.zip` : 82 fichiers, CRC sans erreur ; 81 identiques et **1 différent** (`EM-AUTH/INDEX.md`). À conserver jusqu'à examen de cette version.
- `EM-AUTH-roadmap.zip` : 89 fichiers, CRC sans erreur ; les 89 fichiers sont identiques à ceux présents aux mêmes chemins. Candidat limité à une suppression **uniquement après accord explicite**, sauvegarde et vérification immédiate, car il reste un instantané empaqueté. Aucune suppression n'a été faite ; ce constat ne prouve pas l'absence de références externes.

Voir les [185 entrées détaillées](04-INVENTAIRE-ARCHIVES.md). Les ZIP ne constituent pas le paquet complet actuel : ils précèdent notamment les sprints, le PDF officiel et l'audit agentique.

## 6. Contradictions, décisions et risques

- Les anciens rapports, plans et prompts parlent d'un cahier « non approuvé » et d'une stack « candidate ». Ces mentions concernent leur date et sont supplantées, pour les choix explicitement établis, par la v3. Il reste un risque qu'un agent les suive sans notice : appliquer une consigne de priorité dans le futur paquet et proposer une réconciliation contrôlée des prompts.
- L'ancienne roadmap indique J0 non obtenu alors que G0 documentaire est satisfait ; J0 comprend des conditions supplémentaires. Distinguer G0 documentaire, J0 global et G1/G2 ; pas d'approbation générale déduite.
- Les recherches EM-Cloud Secure favorisent notamment Fastify/Better Auth pour un autre projet ; cela ne remplace pas Keycloak/Express retenus pour EM Auth. Pas de DLP, agent Windows ou Android importé.
- Critères prévisionnels du PDF p. 12–13 : notamment 36 exigences testées, 100 % de refus des cas OIDC négatifs et MFA résistante pour les privilégiés avant pilote ; ils ne sont pas des résultats. La cible d'une nouvelle connexion refusée immédiatement reste à opérationnaliser, et les délais des autres cibles à convenir. Cible non observée = INCONNU.
- Les versions, prix, licences et informations juridiques des recherches datées restent à actualiser **au moment de l'utilisation** ; ce n'est pas une nouvelle campagne de recherche à démarrer ici.

Le [registre d'évolution](02-EVOLUTION-ET-DECISIONS.md) indique sujet, sources, décision/statut et questions encore ouvertes.

## 7. Structure cible — proposition sans réorganisation

Conserver l'organisation actuelle par phases. Pour le transfert actif futur, prévoir **une sélection par manifeste**, sans déplacer les originaux : PDF v3 et notice, synthèse actualisée, roadmap, sprints concernés réconciliés, exigences, architecture, sécurité/tests, runbooks, décisions et sources nécessaires. Garder les cahiers antérieurs, variantes de recherche et ZIP dans une zone **historique logique** non présentée comme source active ; décider plus tard avec vous si un archivage physique est approprié. Ne pas inclure les ressources d'un autre projet comme exigences EM Auth.

Les chemins relatifs depuis `Blueprint` vers `../EM-AUTH` ou `../uploads` risquent de casser si seul `Blueprint` est transféré. Le futur transfert doit soit préserver une arborescence contenant les cibles nécessaires, soit préparer une sélection portable avec liens mis à jour et empreintes. Aucune copie massive ni changement de dépôt n'est effectué ici.

## 8. Nettoyage, arbitrages et état actuel

Le [plan détaillé](03-PLAN-NETTOYAGE.md) distingue conservation, compléments, archives logiques, suppression conditionnelle et arbitrages. **Aucun déplacement, fusion, suppression ou modification des documents existants n'a été effectué dans cette mission.** Les nouveaux documents d'audit sont des propositions ; le workspace n'est pas encore considéré assaini physiquement.

Points bloquants avant transfert :
1. Votre accord sur le plan, en particulier le traitement des quatre anciens fichiers V1/V2 et de l'archive ZIP candidate ; il est possible de choisir uniquement un archivage logique sans toucher aux originaux.
2. Une méthode approuvée pour réconcilier les anciens prompts de sprint sans altérer silencieusement les documents sources, ainsi que la résolution des liens hors `Blueprint` dans le paquet futur.
3. Le **modèle de prompt de transfert à reprendre intégralement** n'a pas été identifié comme fichier distinct dans le workspace. Le prompt maître antérieur disponible dans la conversation décrit une mission de consolidation/roadmap/audit ; l'actuelle directive décrit la mission de transfert, mais leur équivalence avec un modèle de transfert intégral séparé n'est pas établie. Merci de fournir ou désigner ce modèle avant la partie II si c'est un document distinct. Ne pas utiliser le modèle éditorial MLOps comme substitut.
4. Le dépôt GitHub, sa structure et sa connexion demeurent non vérifiés ; ne pas prétendre que les documents y sont déjà présents.

**Partie II non commencée.** L'état documentaire final ne pourra être établi qu'après décision et éventuelle exécution du nettoyage, avec vérifications et compte rendu.

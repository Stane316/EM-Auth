# Plan de nettoyage contrôlé — soumis à validation

[Rapport d'audit](00-RAPPORT-AUDIT.md) · [Registre des 206 fichiers](01-REGISTRE-INTEGRAL.md) · [Évolutions](02-EVOLUTION-ET-DECISIONS.md) · [Archives ZIP](04-INVENTAIRE-ARCHIVES.md).  
**Statut :** PROPOSÉ, non exécuté. Les destinations physiques et opérations ci-dessous ne valent pas permission ; chaque suppression, déplacement ou modification de source exige accord explicite et procédure préservant les preuves. L'utilisateur peut valider seulement certaines lignes. Ne pas déplacer ou supprimer les originaux fournis ou documents protégés.

## 1. Conservations — aucune opération à approuver

| Document / chemin | Statut | Action proposée et justification | Destination |
|---|---|---|---|
| `/home/user/Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf` | V3 approuvée, référence unique | Conserver inchangé, contrôler empreinte ; aucun remplacement silencieux. | Emplacement actuel, actif. |
| `/home/user/uploads/CAHIER_DES_CHARGES_EM_AUTHENTIFICATION_V3.pdf` | Original transmis identique au PDF officiel | Conserver comme original protégé ; deux exemplaires de même version, pas deux cahiers actifs. | `uploads/`, hors paquet actif. |
| `/home/user/uploads/EM Auth - Blueprint de cadrage.md` et `/home/user/EM-AUTH/references/BLUEPRINT.md` | Original et copie strictement identiques | Conserver : source fournie protégée et copie cible de liens ; ne pas confondre doublon binaire avec permission de suppression. | Emplacements actuels ; original historique. |
| `/home/user/Blueprint/Sprints/Sprint-01/` à `/home/user/Blueprint/Sprints/Sprint-12/` | Plans et prompts historiques | Conserver tous ; signaler statuts anciens et contexte v3. | Emplacements actuels. |
| `/home/user/EM-AUTH/00-GOVERNANCE/` à `/home/user/EM-AUTH/10-ROADMAP/` | Recherche P01–P18, roadmap et preuves candidates | Conserver : analyses et tests complémentaires, pas équivalence globale prouvée. | Emplacements actuels ; sélection active par rôle. |
| `/home/user/Blueprint/Consolidation-Partie-I/` et `/home/user/Blueprint/Audit-agentique/` | Synthèse et audit daté | Conserver ; mettre en garde sur liens hors Blueprint et contexte d'exécution. | Emplacements actuels. |
| `/home/user/uploads/CAHIER_DES_CHARGES_EM_MLOPS_DEPLOY (1).md` et `/home/user/uploads/EM-Cloud-Secure_sources_recherche.md` | Sources d'autres projets / modèle éditorial ou recherche | Conserver sources protégées ; exclure comme spécifications EM Auth. | `uploads/`, références historiques seulement. |
| `/home/user/EM-AUTH-premiere-tranche.zip` | Archive avec dix entrées différentes | Conserver ; valeurs historiques non comparées intégralement. | Racine actuelle, archive historique. |
| `/home/user/EM-AUTH-dossier.zip` | Archive avec `INDEX.md` différent | Conserver jusqu'à comparaison et validation expresse. | Racine actuelle, archive historique. |
| `/home/user/.sudo_as_admin_successful` et `/home/user/.cache/pip/` | Système et cache temporaire, hors projet | Ne pas toucher ; pas de transfert documentaire. | Emplacements actuels. |

## 2. Anciens cahiers — sortir du périmètre actif sans détruire l'historique

Les actions ci-dessous ne sont pas effectuées. Leur **exclusion du futur manifeste actif** est proposée ; le PDF v3 reste seul cahier actif. Les versions précédentes ne doivent pas être supprimées avant comparaison plus fine et autorisation. Les liens entrants détectés sont indicatifs et peuvent inclure des documents historiques ; les liens incorporés aux PDF/DOCX et les liens externes ne sont pas tous connus.

| Chemin exact | Statut et liens entrants Markdown détectés | Proposition / justification | Destination finale proposée |
|---|---|---|---|
| `/home/user/Blueprint/Cahier-des-charges.docx` | V1 proposée, 1 lien entrant | Exclure du paquet actif ; conserver édition historique en l'état pour traçabilité. | Historique logique, emplacement inchangé pour l'instant. |
| `/home/user/Blueprint/Cahier-des-charges.pdf` | PDF V1, 1 lien entrant | Exclure du paquet actif ; conserver tant que valeur historique et équivalence avec DOCX ne sont pas entièrement évaluées. | Historique logique, emplacement inchangé. |
| `/home/user/Blueprint/Cahier-des-charges-modele.docx` | V2 proposée, 28 liens entrants | Exclure du paquet actif en tant que cahier ; ne pas déplacer avant traitement des références. | Historique logique, emplacement inchangé. |
| `/home/user/Blueprint/Cahier-des-charges-modele.pdf` | PDF V2, 4 liens entrants | Exclure du paquet actif ; conserver pour comparaison. | Historique logique, emplacement inchangé. |
| `/home/user/EM-AUTH/04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md` | P13, 10 liens entrants | Conserver comme document de recherche historique, pas cahier actif ; les alternatives et motifs peuvent ne pas être repris dans V3. | Emplacement actuel, historique P13. |

**Option d'archivage physique ultérieure :** si vous l'autorisez explicitement malgré l'instruction de préserver les documents sources, définir d'abord un espace d'archives, une sauvegarde, un manifeste d'empreintes, le traitement de chaque lien et une procédure de retour. À défaut, garder les originaux à leur emplacement et rendre la **sélection de transfert** non ambiguë. Aucun déplacement n'est nécessaire pour décider de la priorité documentaire.

## 3. Mises à jour et consolidations proposées

| Document ou ensemble | Problème / preuve | Proposition, sans la réaliser | Dépendance |
|---|---|---|---|
| 12 fichiers `/home/user/Blueprint/Sprints/Sprint-01/PROMPTS-SOUS-SPRINTS.md` … `Sprint-12/PROMPTS-SOUS-SPRINTS.md` et README associés | Certains disent encore cahier « non approuvé » ou stack candidate. | Préparer une **surcouche séparée de correction** ou proposer une révision traçable, citant les passages et la notice ; ne pas modifier silencieusement les originaux. | Choix utilisateur sur méthode et approbation ; vérifier chacun des 24 fichiers, puis liens. |
| `/home/user/Blueprint/Consolidation-Partie-I/00-REFERENCE-GLOBALE-EM-AUTH.md` et compléments | Synthèse utile ; liens relatifs vers `EM-AUTH` et `uploads`, qui ne voyagent pas si seul `Blueprint` est exporté. | Préparer un manifeste portable et des liens adaptés dans un paquet séparé, sans copies massives ; documenter les cibles non exportées. | Autorisation de création du paquet, sélection et destination. |
| `/home/user/EM-AUTH/00-GOVERNANCE/DECISION_REGISTER.md`, `/home/user/EM-AUTH/10-ROADMAP/GOUVERNANCE.md`, `/home/user/EM-AUTH/09-VALIDATION/MVP_READINESS_REPORT.md` | Statuts historiques antérieurs à la v3. | Conserver en l'état ; faire primer le registre d'évolution et le PDF. Révision éventuelle seulement avec décision explicite, historique conservé. | Vérification des conséquences sur les liens et approbations. |
| `/home/user/EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md` et `REQUIREMENTS_TRACEABILITY.md` | Détail utile des 36 exigences ; peut dépasser ou différer du texte officiel synthétique. | Conserver et identifier précisément toute divergence par REQ avant d'utiliser un détail comme décision. | Comparaison ciblée si un détail est nécessaire ; ne pas affaiblir les critères. |
| `/home/user/EM-AUTH/09-VALIDATION/MVP_READINESS_HISTORIQUE.md` et `MVP_READINESS_REPORT.md` | Le rapport récent cite l'état précédent, mais leurs textes et contextes diffèrent. | Conserver les deux ; contextualiser, pas de fusion destructive prouvée sûre. | Décision après analyse des preuves uniques. |
| Ensemble de recherche P01–P18 | Études, protocoles, matrices, conclusions et bilans ont des rôles distincts. | Aucune fusion destructrice recommandée ; indexer par sujet et priorité plutôt que regrouper mécaniquement. | Vérification individuelle des contenus en cas de proposition future. |

## 4. Candidats à suppression — aucune suppression autorisée à ce stade

| Chemin exact | Résultat | Action éventuelle / justification | Conditions de sécurité et destination |
|---|---|---|---|
| `/home/user/EM-AUTH-roadmap.zip` | 89 fichiers dans l'archive identiques aux 89 fichiers présents aux mêmes chemins ; CRC sans erreur ; aucun lien Markdown entrant détecté. | **Seul candidat identifié à une suppression éventuelle**, car instantané empaqueté redondant à cet instant. Son rôle de sauvegarde reste une valeur distincte. | Accord explicite distinct ; confirmer absence de besoin de cet instantané et de références externes, conserver une sauvegarde indépendante autorisée, recompter et recalculer SHA-256 immédiatement avant action, enregistrer résultat et possibilité de restauration. Sans ces conditions : conserver en archive. |

Aucune ancienne version de cahier, source originale protégée, résultat de recherche, autre archive ou preuve unique n'est proposée à la suppression physique faute de comparaison suffisante. Un fichier retiré du manifeste actif n'est **pas** un fichier supprimé du workspace.

## 5. Proposition de structure cible logique

```text
Référence active
  Blueprint/Documentation/             PDF officiel v3 + notice
  Blueprint/Consolidation-Partie-I/     Synthèse et registres secondaires
  EM-AUTH/10-ROADMAP/                   Roadmap initiale et portes, statuts historiques contextualisés
  Blueprint/Sprints/                    12 dossiers de sprint, à réconcilier
  EM-AUTH/01-... à 09-...              Recherches, exigences, architecture, tests et opérations utiles
  Blueprint/Audit-agentique/            Audit d'environnement daté
Historique — non source active
  Anciens cahiers V1/V2 et ancien cahier P13, originaux transmis, ZIP d'instantané
  Recherches d'autres projets, conservées séparément
Contrôles et décisions en attente
  Blueprint/Audit-transfert/             Présent audit, plan et registres
```

Ce schéma décrit des **catégories logiques**, pas une arborescence créée ni des déplacements déjà faits. Un futur paquet portable et sa structure exacte doivent être soumis à validation ; ne pas supposer que le dépôt GitHub contient l'un de ces documents.

## 6. Procédure d'exécution, uniquement après accord

1. Consigner votre décision par ligne et sa portée : conservation, sélection, mise à jour, archivage ou suppression ; une approbation générale ambiguë ne suffit pas pour supprimer des originaux ou preuves uniques.
2. Avant chaque action autorisée, vérifier que le fichier est bien celui listé, qu'il n'a pas changé depuis l'audit, et inventorier les liens entrants ; si différence ou doute, suspendre et vous consulter.
3. Établir sauvegarde indépendante et preuve de restauration **avant** toute opération destructive ; ne pas modifier le PDF officiel. N'effectuer les opérations que sur les chemins expressément approuvés.
4. Recontrôler empreintes, accès et références ; tenir un journal horodaté des actions réelles et des échecs. Préserver les éléments nécessaires à une reprise et arrêter si perte potentielle.
5. Produire l'état final : conservé, consolidé, archivé, supprimé, restant, source officielle et liens. Puis seulement vérifier si toutes les conditions d'entrée en partie II sont remplies.

## 7. Décisions demandées

- Acceptez-vous la séparation **logique** des quatre fichiers V1/V2 et du cahier P13 sans les déplacer, ou souhaitez-vous un archivage physique détaillé ?
- Souhaitez-vous conserver `EM-AUTH-roadmap.zip` comme sauvegarde historique, ou autoriser sa suppression conditionnelle après vérifications et sauvegarde ?
- Pour les anciens prompts de sprint, privilégiez-vous une surcouche séparée de réconciliation ou une révision explicitement traçable de chaque fichier ?
- Le modèle intégral de prompt de transfert est-il un document distinct ? Si oui, merci de le fournir ou d'indiquer son chemin exact. Cette question concerne la partie II ; elle ne justifie pas de la commencer avant l'assainissement validé.

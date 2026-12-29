# Gestion produit — index des sources et décisions
[← Remonter au dossier parent — Docs](../README.md)

Ce dossier est la porte d’entrée vers le besoin produit canonique, l’état déclaré des stories/AC, les analyses historiques, le plan d’implémentation et les méthodes de vérification. Il aide à choisir **quel document consulter pour quelle question**, puis renvoie aux sources détaillées sans créer une source parallèle.

## Questions fréquentes

- **Que doit faire le produit ?** Lire [`PRODUCT_BASELINE.md`](PRODUCT_BASELINE.md) pour le contexte et [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md) pour les epics, stories et AC verbatim.
- **Quel est l’état d’un AC ?** Consulter [`STORY_STATUS_REGISTER.csv`](STORY_STATUS_REGISTER.csv) et [`ACCEPTANCE_REGISTER.md`](ACCEPTANCE_REGISTER.md), puis suivre le lien de preuve; une pièce listée ne vaut pas automatiquement preuve/acceptation.
- **Comment rattacher besoin, capacité, sprint et preuve ?** Ouvrir [`IMPLEMENTATION_TRACEABILITY.md`](IMPLEMENTATION_TRACEABILITY.md), puis les matrices/crosswalks du [plan d’implémentation](IMPLEMENTATION-PLAN/README.md).
- **Comment vérifier un AC ?** Lire le [playbook](PHASE_3_VERIFICATION_PLAYBOOK.md) et le guide US associé dans [`Verification-Guides/`](Verification-Guides/README.md); regarder les preuves Phase 6 comme traces historiques, pas comme nouvel essai.
- **Comment ouvrir le travail ?** Le [plan directeur](IMPLEMENTATION-PLAN/README.md) mène vers les dossiers IMP et leurs prompts; chaque unité exige son propre préflight/autorisation.

## Règle de source et format

Les Markdown portent le contenu éditable et les explications; les DOCX sont des versions de lecture lorsqu’elles ont un homonyme Markdown. Les CSV servent de registre/matrice et les clés exactes priment sur les libellés raccourcis. Aucun document de planification ne modifie les AC canoniques ni ne déclare une capacité livrée sans preuve et décision compétente.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Sources canoniques de gestion produit et documents de planification, vérification, acceptation et suivi. Le backlog décrit les besoins; les registres portent les états et les dossiers de phase expliquent le passage de l’analyse à la préparation.

### Fichiers présents
#### [`AC_VERIFICATION_RECORD_TEMPLATE.md`](AC_VERIFICATION_RECORD_TEMPLATE.md)

Modèle de fiche pour enregistrer une vérification d’AC de façon reproductible : contexte, méthode, observable, résultat, preuve, limites et décision distincte.

#### [`ACCEPTANCE_REGISTER.docx`](ACCEPTANCE_REGISTER.docx)

Version Word de consultation/partage du registre d’acceptation. Utiliser le Markdown comme source éditable et vérifier la date/version avant de reprendre une décision; le DOCX n’ajoute aucune preuve.

#### [`ACCEPTANCE_REGISTER.md`](ACCEPTANCE_REGISTER.md)

Registre lisible des décisions et états d’acceptation par critère, avec liens vers les preuves. C’est l’endroit où retrouver ce qui est vérifié, accepté, refusé ou encore inconnu; une référence de fichier n’est pas à elle seule une preuve.

#### [`IMPLEMENTATION_TRACEABILITY.docx`](IMPLEMENTATION_TRACEABILITY.docx)

Version Word de consultation du récit de traçabilité; le fichier Markdown est la source éditable correspondante.

#### [`IMPLEMENTATION_TRACEABILITY.md`](IMPLEMENTATION_TRACEABILITY.md)

Récit de provenance et de traçabilité entre besoins, décisions, incréments et références historiques. À utiliser pour comprendre le cheminement des correspondances, sans remplacer les registres structurés.

#### [`MISSION_COMPLETION_REVIEW.md`](MISSION_COMPLETION_REVIEW.md)

Revue de clôture de mission : synthétise ce qui est achevé, les limites et les actions restantes. Elle répond à « peut-on déclarer la mission terminée, et sous quelles réserves ? » sans valider un comportement produit.

#### [`PHASE_3_CONFORMITY_REVIEW.md`](PHASE_3_CONFORMITY_REVIEW.md)

Revue de conformité documentaire de Phase 3, ses constats et écarts vis-à-vis du cadre applicable. C’est un audit documentaire, pas un verdict légal ou une acceptation produit.

#### [`PHASE_3_TEST_RUN_REVIEW.md`](PHASE_3_TEST_RUN_REVIEW.md)

Revue des exécutions de tests Phase 3 rapportées, du contexte et des limites de leurs résultats. Distingue traces historiques et tests rejoués dans le contexte courant.

#### [`PHASE_3_VERIFICATION_PLAYBOOK.docx`](PHASE_3_VERIFICATION_PLAYBOOK.docx)

Version Word partageable du playbook Phase 3; se reporter au Markdown pour la source éditable et comparer les versions avant usage.

#### [`PHASE_3_VERIFICATION_PLAYBOOK.md`](PHASE_3_VERIFICATION_PLAYBOOK.md)

Guide méthodologique de préparation et de conduite de la vérification des stories/AC : niveaux, cas positifs/négatifs, preuves et critères de conclusion. Il explique comment vérifier, mais ne constitue pas un résultat.

#### [`PHASE_4_ACCEPTANCE_REGISTER.csv`](PHASE_4_ACCEPTANCE_REGISTER.csv)

Registre tabulaire de réconciliation/acceptation Phase 4, avec une ligne par élément suivi et ses IDs, constats et références. Sert au filtrage et à la traçabilité; son contenu historique ne doit pas être confondu avec un nouvel essai.

#### [`PHASE_4_QUALITY_REVIEW.md`](PHASE_4_QUALITY_REVIEW.md)

Revue de qualité de la réconciliation Phase 4 : explique les contrôles de cohérence, réserves et corrections proposées.

#### [`PHASE_4_SPRINT_STORY_MAP.md`](PHASE_4_SPRINT_STORY_MAP.md)

Carte de correspondance entre sprints historiques et stories/AC, afin de voir quels sujets sont couverts ou restent sans lien démontré.

#### [`PHASE_4_TRACEABILITY_MATRIX.md`](PHASE_4_TRACEABILITY_MATRIX.md)

Matrice explicative des liens entre preuves, travaux historiques, stories et AC; son rôle est de rendre visibles les correspondances et les trous, pas d’inférer l’acceptation.

#### [`PHASE_6_STORY_TRACKING_WORKFLOW.md`](PHASE_6_STORY_TRACKING_WORKFLOW.md)

Procédure de maintien des statuts de story/AC lors des vérifications Phase 6 : qui mettre à jour, à partir de quelle preuve, et comment préserver la séparation exécution/acceptation.

#### [`PRODUCT_BACKLOG.docx`](PRODUCT_BACKLOG.docx)

Version Word de consultation/partage du backlog canonique; le Markdown est la source éditable et les libellés AC doivent rester alignés avec lui.

#### [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md)

Source canonique des epics, stories utilisateur et critères d’acceptation. À consulter pour savoir ce que le produit doit faire et les formulations exactes qui gouvernent les vérifications.

#### [`PRODUCT_BASELINE.docx`](PRODUCT_BASELINE.docx)

Version Word partageable de la baseline; utiliser le Markdown comme source éditable et vérifier qu’il s’agit de la même génération.

#### [`PRODUCT_BASELINE.md`](PRODUCT_BASELINE.md)

Baseline qui décrit le contexte, la vision, le périmètre et les hypothèses produit retenues. Elle répond à « pour qui, pourquoi et dans quel cadre ? » sans remplacer les exigences détaillées du backlog.

#### [`SPRINT_REVIEW_TEMPLATE.md`](SPRINT_REVIEW_TEMPLATE.md)

Modèle de compte rendu de sprint : résultats, écarts, preuves, blocages, décisions et suites à documenter.

#### [`SPRINT_ROADMAP.docx`](SPRINT_ROADMAP.docx)

Version Word consultable de la roadmap; vérifier les dates/versions et utiliser le Markdown comme source éditable.

#### [`SPRINT_ROADMAP.md`](SPRINT_ROADMAP.md)

Roadmap indicative des incréments/sprints et de leurs dépendances. Elle sert à discuter de l’ordre et des arbitrages; ce n’est ni un calendrier engagé ni une autorisation de démarrer.

#### [`SPRINT_START_TEMPLATE.md`](SPRINT_START_TEMPLATE.md)

Modèle de préflight/démarrage d’un sprint pour fixer portée, autorité, cible, prérequis, critères de sortie et état initial avant toute action.

#### [`STORY_STATUS_REGISTER.csv`](STORY_STATUS_REGISTER.csv)

Registre tabulaire canonique des statuts par story/AC, des vérifications et des références d’évidence. Utilisé pour lire l’état déclaré; ne pas changer un statut sans décision/proof autorisée.

### Sous-dossiers
- [`IMPLEMENTATION-PLAN/`](IMPLEMENTATION-PLAN/README.md) — **Plan directeur de réorganisation des implémentations — EM AUTH.** Version : 0.3 — plan documentaire enrichi par les Phases 1–6
- [`Phase6-Verification-Evidence/`](Phase6-Verification-Evidence/README.md) — **Exécutions locales — Phase 6, préparation de baseline.** Recalculer depuis ce répertoire avec sha256sum .txt (ou Get-FileHash .txt -Algorithm SHA256 sous PowerShell). Les commandes/compteurs sont aussi consignés dans la stratégie; aucun rapport des phases historiques n’est présenté comme résultat de cette exécution.
- [`Verification-Guides/`](Verification-Guides/README.md) — **Guides de vérification opératoires — US-001 à US-029.** Ces 29 guides sont des procédures de préparation à exécuter avec l’équipe au moment où chaque story est autorisée et réalisée. Ils ne signalent pas que ces tests ont déjà été effectués et ne prennent aucune décision d’acceptation.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

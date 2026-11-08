# EM AUTH — Rapport technique d'avancement du projet

**Version :** 1.0 · **Date :** 8 novembre 2026 · **Période couverte :** fin du premier semestre
**Destinataire :** M. EDOH Agnitè Maxim W. S., Directeur — EM Consulting Bénin
**Nature :** document de suivi technique. Compte rendu factuel, sans demande de validation ni d'arbitrage.
**Référence :** EM-AUTH / RTA / 2026-11 / v1.0

---

## 1. Livrables

| Format | Fichier | Usage | Empreinte SHA-256 |
|---|---|---|---|
| Word modifiable | [Rapport_Avancement_EM_Auth_Premier_Semestre.docx](Rapport_Avancement_EM_Auth_Premier_Semestre.docx) | Reprise et édition : styles Word, 13 tableaux éditables, sommaire en champ `TOC` actualisable, pagination automatique. | `717ae9d097822fcd9e0fcb52fd8b71b8139f03e799203e6d02c9380a409dc07e` |
| PDF de diffusion | [Rapport_Avancement_EM_Auth_Premier_Semestre.pdf](Rapport_Avancement_EM_Auth_Premier_Semestre.pdf) | Lecture, impression et transmission : 12 pages A4, 33 signets de navigation. | `281bb353fb0cb24eb686d1cd2994837429d7da40b277c1aaf6f6e764add98d51` |

Les deux fichiers portent le **même contenu** et la même mise en page. Ils ne sont pas issus d'une conversion : voir §4.

## 2. Structure du rapport

Page de garde · sommaire · 1 Introduction · 2 Rappel du projet et objectifs de référence ·
3 Travaux effectués (cadrage, structuration, implémentation, vérification) · 4 État du dépôt et des
implémentations · 5 Tableau comparatif au cahier des charges · 6 Travaux en cours · 7 Bilan technique ·
8 Perspectives · 9 Conclusion · Annexe (sources, méthode, environnements).

## 3. Sources examinées

Hiérarchie appliquée : cahier des charges pour les **objectifs**, dépôt pour les **réalisations**,
historique pour la **chronologie**, documentation technique pour le **contexte**.

| Source | Référence relative | Rôle |
|---|---|---|
| Cahier des charges V3.0 du 01-11-2026, 14 pages | [PDF officiel](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) | Référence des objectifs. Empreinte `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` — identique octet pour octet au PDF V3 transmis par l'utilisateur. |
| Matrice de traçabilité des 36 exigences | [P13](../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) | Constat d'écart : tous les scénarios y sont encore marqués « NON EXÉCUTÉ ». |
| Bilan partiel S05 et relais S06 | [S05-5](../Sprints/Sprint-05/Livrables/S05-5-BILAN-RELAIS-S06.md) | Réserves permanentes et besoins non acquis. |
| Preuve d'essais HTTP S05 (sandbox) | [S05-4 HTTP](../Sprints/Sprint-05/Livrables/S05-4-PREUVE-HTTP-SANDBOX.txt) | Résultat 10/10 conformes. |
| Preuve de tests S05 (poste) | [S05-3 poste](../Sprints/Sprint-05/Livrables/S05-3-PREUVE-POSTE.txt) | Environnement et versions du poste. |
| Dépôt, branches et historique | `git log`, `git ls-remote`, inspection des fichiers | Réalisations effectives, 47 commits du 03 au 07-11-2026 sur la branche de travail. |
| Suites de tests exécutées lors de l'analyse | `app/tests`, `app/tests-s05`, `bench/tests` | Compteurs de première main : 81 succès, 0 échec, 9 non exécutés sur 90 tests. |

### Références consultées sur `develop` mais absentes de la présente branche

Ces éléments ont été lus sur `origin/develop` (`d7864e2`) et sont cités dans le rapport. Ils ne sont
**pas liés ici** afin de ne pas créer de lien cassé sur cette branche ; ils seront joignables après
intégration.

- `Blueprint/Sprints/Sprint-05/Livrables/S05-3-PREUVE-TESTS-POSTE.txt`
- `Blueprint/Sprints/Sprint-05/Livrables/S05-4-PREUVE-REJEU-POSTE.txt` — S04 22/22, S05 45 succès / 6 non exécutés.
- `Blueprint/Sprints/Sprint-05/Livrables/S05-4-PREUVE-HTTP-POSTE.txt` — 10/10 conformes.
- `Blueprint/Preparation-developpement/` — 11 documents, dont `08-READINESS.md` (conclusion « NOT READY » du 04-11-2026).
- `Blueprint/dri/` — 12 documents et catalogue de 177 ressources ; l'index y annonce 4 fichiers absents du dépôt.

## 4. Méthode de production

Un **modèle de contenu unique** a été rédigé, puis décliné par deux moteurs de rendu : `python-docx`
pour le Word et `reportlab` pour le PDF. Aucun outil de conversion n'était disponible dans
l'environnement de production du document (LibreOffice, pandoc et wkhtmltopdf absents) ; il ne s'agit
donc **pas d'une conversion aveugle** d'un format vers l'autre.

Les polices sont Helvetica (PDF) et Arial (Word), métriquement compatibles, afin d'obtenir des sauts de
ligne et une pagination identiques. Les deux rendus partagent dimensions A4, marges, hiérarchie de
titres, couleurs, structure de tableaux, en-têtes et pieds de page.

## 5. Contrôles exécutés après génération

| Contrôle | Résultat |
|---|---|
| Parité de contenu entre les deux formats | 344 blocs vérifiés, **0 absence** dans le PDF comme dans le DOCX |
| Débordement hors zone imprimable | **0 bloc** hors zone sur les 12 pages |
| Pages vides ou quasi vides | **Aucune** (sauts de page fautifs supprimés, redondances condensées) |
| Inspection visuelle | Pages 1, 2, 9, 11 et 12 rastérisées et examinées |
| Structure Word | 11 titres de niveau 1, 23 de niveau 2, 3 de niveau 3 ; 13 tableaux éditables ; champ `TOC` et champ `PAGE` présents |
| Typographie française | Espaces insécables devant la ponctuation double ; aucune ponctuation en début de ligne |
| Intégrité des copies | Empreintes des fichiers du dépôt identiques à celles des fichiers livrés |

## 6. Limites et précautions de lecture

- Le cahier des charges **ne fixe aucun jalon daté de fin de semestre** (§10.1 : durées relatives, sans
  date officielle). Aucun objectif semestriel ne lui est attribué ; la comparaison porte sur ses unités
  réelles, et S01–S06 n'est qu'un repère de lecture explicitement signalé.
- **Aucun pourcentage global d'avancement** n'est avancé : ni pondération des sprints ni homogénéité des
  niveaux de preuve ne permettent une agrégation défendable.
- Un document décrivant une fonctionnalité n'a pas été retenu comme preuve de son développement ; un
  dossier présent ou un commit seul n'a pas été traité comme preuve de fonctionnement.
- Les cas non exécutés faute de précondition matérielle ou humaine sont signalés comme tels et ne sont
  jamais comptés comme des succès.
- L'historique Git couvre du 03 au 08-11-2026 ; les travaux antérieurs de recherche apparaissent dans la
  documentation mais ne sont pas traçables par l'historique.
- Le sommaire Word s'actualise par `Ctrl+A` puis `F9` ; son résultat affiché correspond à la pagination
  du PDF joint.
- Les contradictions entre documents (traçabilité non réconciliée, évaluation « NOT READY », index
  annonçant des pièces absentes) sont signalées aux sections 4.4 et 5.4 du rapport, sans être masquées.

## 7. Périmètre de la mission

Cette mission est **documentaire**. Elle n'a modifié ni code, ni configuration, ni test, ni livrable de
sprint. Le dossier `Blueprint/Rapports/` est nouveau et distinct des dossiers de sprint. Aucune
autorisation nouvelle n'est créée : le périmètre laboratoire reste celui validé antérieurement, sans
extension au pilote ni à la production.

# Documentation du projet — carte d’orientation

`Docs/` rassemble les documents qui répondent à trois questions : **qu’est-ce que le produit doit faire ?** (baseline, backlog et registres), **comment les travaux sont-ils organisés et prouvés ?** (plan, vérification et historique), et **comment ouvrir une unité de travail sans confondre préparation et autorisation ?** (masters et prompts d’implémentation).

## Par où commencer ?

- [Gestion produit](Product-Management/README.md) — sources canoniques du besoin, statuts, décisions, roadmap, vérification, preuves et plan directeur. Commencer par le backlog pour les exigences; utiliser les registres pour les états.
- [Implémentations](Implementations/README.md) — carte détaillée des 10 implémentations, 14 sprints et 43 sous-phases, avec liens vers chaque master, prompt de lancement et prompt autonome.

## Types de fichiers et autorité

- **Markdown (`.md`)** : documents explicatifs, sources de référence, guides et prompts. Lire le statut/date, les sources citées et les limites; un plan ou un prompt n’est pas une preuve d’exécution.
- **CSV (`.csv`)** : registres, catalogues, crosswalks et matrices filtrables. Une ligne a un grain identifié par ses colonnes/IDs; préserver les clés, les statuts et les liens exacts lors d’une mise à jour.
- **Word (`.docx`)** : exemplaires mis en page pour consultation/partage. Lorsqu’un Markdown homonyme existe, le Markdown est la source éditable; le DOCX n’est pas une preuve distincte.
- **Texte (`.txt`)** : sorties ou éléments rapportés, généralement conservés comme trace. Leur présence ne signifie pas qu’un contrôle vient d’être rejoué dans l’environnement courant.

## Parcours de lecture

Pour une décision produit : baseline → backlog/AC → registre de statut ou d’acceptation → preuves liées. Pour planifier : plan directeur et matrice/crosswalk appropriés. Pour ouvrir une unité : master → prompt de lancement → master du sprint → prompt de sprint → prompt de sous-phase; effectuer le préflight avant toute action. Les résultats produits, les statuts documentaires et l’acceptation métier restent séparés.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Espace documentaire de pilotage produit : backlog/baseline et registres, planification et vérification, puis bibliothèque de prompts opératoires. Les README forment une carte hiérarchique : commencer ici, puis suivre le lien du dossier pertinent.

### Fichiers présents

Aucun fichier documentaire directement à ce niveau; consulter les sous-dossiers listés ci-dessous.

### Sous-dossiers
- [`Implementations/`](Implementations/README.md) — **Guide opératoire des implémentations.** Bibliothèque des masters de référence et prompts d’ouverture des implémentations, sprints et sous-phases. Elle permet de passer du choix d’un lot à ses instructions, tout en gardant le préflight et l’autorisation séparés.
- [`Product-Management/`](Product-Management/README.md) — **Gestion produit — index des sources et décisions.** Sources canoniques de gestion produit et documents de planification, vérification, acceptation et suivi. Le backlog décrit les besoins; les registres portent les états et les dossiers de phase expliquent le passage de l’analyse à la préparation.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

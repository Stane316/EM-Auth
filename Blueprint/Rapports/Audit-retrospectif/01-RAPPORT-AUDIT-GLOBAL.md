# 01 — Rapport global d’audit rétrospectif

**Périmètre :** rétro-documentation EM Auth existante, sources S01–S06, code et historique Git consultés dans le workspace et la référence distante. **Nature :** audit documentaire/technique en lecture seule; pas une revue de sécurité complète, ni une certification. **Référence temporelle :** 3 novembre 2026 (date système de la session), d’où une réserve majeure sur des artefacts datés après cette date.

## 1. Résumé exécutif

### Verdict

**Partiellement conforme — la rétro-documentation ne doit pas encore être considérée comme source de référence exhaustive.** Elle a les bons garde-fous conceptuels (prévu ≠ implémenté; preuve limitée; simulations étiquetées; S06 `BLOCKED`; maquette distincte du BFF), et plusieurs constats sur le code et les tests sont justes. Mais les livrables 01–09 sont des résumés courts, pas des rétro-documentations détaillées de chaque sous-sprint. Ils ne démontrent pas l’exploitation exhaustive des prompts, fiches de sous-sprint, journaux, diff Git et changements successifs. Les documents par sprint ne contiennent pas les deux rubriques pédagogiques explicitement demandées (« Ce que je peux dire au directeur » et « Ce que je dois absolument comprendre »).

### Conclusions étayées

1. **Nom du produit :** le périmètre visé est EM Auth. La référence officielle et les dépôts `app`, `bench` l’identifient ainsi. La mention MLOps dans la rétro-documentation est contextualisée comme provenance d’un modèle éditorial, mais les sources d’historique contiennent aussi des archives de provenance MLOps; l’audit les garde hors du périmètre produit.
2. **Sources de sous-sprints : couverture antérieure non démontrée comme exhaustive.** Les anciens documents citent certains bilans/preuves et le guide 00 donne plusieurs références. Les fichiers de planification originaux (`README`, `PROMPTS-SOUS-SPRINTS.md`, `SS-*.md`) et plusieurs journaux/rectifications ne sont pas reliés, étape par étape, aux explications produites. Les synthèses n’expliquent généralement pas les résultats attendus, activités ordonnées, critères de fin, blocages et transmissions de chaque sous-sprint.
3. **Git : lacune majeure de traçabilité.** Aucun document 01–09 ne rattache systématiquement un comportement ou changement à un commit précis et à son diff. Pour vérifier ce point, l’audit a parcouru l’historique et examiné des diffs déterminants, dont `e055b02` (correction d’un faux rouge S04), `6ba12dd` (BFF réel), `6a9f913` (MFA/WebAuthn et récupération), `1345656` (capture S05.8) et `375e32e` (tests-first S06).
4. **Provenance/calendrier : anomalie critique non résolue.** La pointe distante contient des commits jusqu’au 12 novembre 2026 et des pièces S05/S06 datées du 9–12 novembre, postérieures au 3 novembre 2026. L’audit constate les horodatages déclarés mais ne valide pas leur occurrence calendaire. La note de branche Arena identifie `219b91a` comme base de `main` pour la branche de session; toutefois, le `origin/main` visible au moment de l’audit est maintenant une racine distincte `a80a478`, `git merge-base` ne retourne aucun ancêtre commun et Git recense zéro merge. Il faut clarifier l’évolution de la ref `main` plutôt que nier la base historique fournie par Arena.
5. **Exactitude technique : globalement prudente, profondeur insuffisante.** Les principales limites du BFF et de S06 sont correctement mentionnées dans les synthèses. Les choix et usages des technologies sont toutefois décrits surtout au niveau des noms et de leur fonction générale : installation/configuration, appels entre composants, routes, modules concernés et changements chronologiques manquent souvent.
6. **Maquette et démonstration :** la distinction HTML simulé / application Express réelle est claire. La matrice du document 07 ne couvre que des thèmes (sept lignes), pas les 22 vues observées du HTML, et la démonstration est une trame orale/conceptuelle : aucun jeu de commandes exact, URL de parcours vérifiée, résultat/capture par étape, ni procédure de repli opérationnelle.

### Points forts

- Le guide général définit une échelle de preuve et explique plusieurs concepts essentiels à un lecteur non développeur.
- Le statut S06 ne transforme pas le rouge test-first en succès d’intégration; le manque des modules et l’absence de mesures réelles sont explicités.
- Le rapport court joint et le rapport technique de 12 pages sont identifiés comme différents.
- Les réserves S05 (séparation humaine, matériel, action positive/OTP navigateur) sont maintenues.
- Les liens Markdown internes des onze fichiers de rétro-documentation ont été contrôlés; aucun lien local cassé dans cette série.
- Les différences Git et les dépendances sont consultables; aucune correction des documents existants n’a été effectuée.

## 2. Périmètre et méthode réellement appliquée

Sources examinées : cahier officiel v3 (PDF et notice), index/README/prompts/fiches et livrables S01–S06, rapports et captures, registre initial, consolidation et audits de transfert/reprise, configuration et code `app/`, `bench/`, `scripts/`, workflow, lockfiles, tests, commit graph et diffs. La maquette `code.html`, le rapport PDF court, le cahier et pièces associées se trouvent dans `/tmp/arena-coding-uploads/` (hors dépôt). Les rapports et extraits ont été utilisés comme comparateurs, pas comme source d’implémentation.

La branche locale se nomme `arena/b6e9d1a0-em-auth`, HEAD `219b91a`; la pointe distante du même nom est `af10712`. 54 commits apparaissent dans `origin/main..origin/arena/...` parce que les racines n’ont pas d’ancêtre commun; 53 commits se situent entre le HEAD local et la pointe distante. Les 154 fichiers non suivis du workspace ont précédemment été comparés, chemin par chemin, aux blobs distants et concordent, sans être suivis par le HEAD local. Ces états ne doivent pas être confondus.

Limites de méthode : il n’existe pas de trace de lecture automatique par document antérieur permettant de prouver ce qui a été consulté lors de la première production. L’historique de conversation résume quelques lectures mais ne certifie pas la lecture exhaustive de chaque source. L’audit porte donc un verdict **non démontré** pour l’exploitation passée exhaustive; il compare maintenant le contenu des sources et des documents de synthèse. Pour Git, les métadonnées, parents, statistiques et chemins des 54 commits ont été parcourus; les diffs de code et corrections majeurs ont été examinés, mais pas une revue sémantique ligne à ligne des 54 patches (limite détaillée en 03). Les environnements poste/navigateur/Keycloak n’ont pas été rejoués durant cette mission.

## 3. Évaluation individuelle des documents

Échelle /5 indicative; verdict et justification priment sur la note.

| Document | Fidélité | Traçabilité | Exhaustivité | Exactitude | Pédagogie | Cohérence | Verdict /5 |
|---|---|---|---|---|---|---|---|
| README rétro-documentation | Partielle | Partielle | Partielle | Conforme sur les avertissements | Conforme comme navigation | Conforme | **Partiellement conforme — 3/5** : bon cadrage, mais état/portée des références et limites du dossier pas suffisamment prouvés à lui seul. |
| 00 Guide général | Partielle | Partielle | Partielle | Globalement conforme, sous réserve de chronologie et de l’état distant | Assez accessible | Partielle | **Partiellement conforme — 3/5** : bon glossaire et architecture, mais pas une documentation détaillée du dépôt ou des décisions par commit. |
| 01 S01 | Partielle | Faible | Faible | Globalement prudente | Partielle | Conforme | **Partiellement conforme — 2/5** : condense 4 livrables en une synthèse; 6 décisions, 10 contrôles, 11 écarts et seuils non détaillés. |
| 02 S02 | Partielle | Faible | Faible | Globalement prudente | Partielle | Conforme | **Partiellement conforme — 2/5** : omet le détail des arbitrages, frontières, risques, annexes et réconciliation de l’addendum. |
| 03 S03 | Partielle | Faible | Partielle | Plutôt exacte | Partielle | Conforme | **Partiellement conforme — 2,5/5** : restitue les deux incidents et résultats centraux, mais pas le séquencement complet, les contrôles CI/permissions et chaque preuve/version. |
| 04 S04 | Partielle | Faible | Partielle | Plutôt exacte | Partielle | Conforme | **Partiellement conforme — 2,5/5** : description fonctionnelle correcte, mais les étapes 04.1–04.5, correction du faux rouge, critères d’intégration et détails de code sont trop peu tracés. |
| 05 S05 | Partielle | Partielle | Partielle | Prudente sur les limites, mais chronologie à réconcilier | Partielle | Partielle | **Partiellement conforme — 2,5/5** : reprend les grandes réserves/capture, mais pas la politique D1–D4, scénarios T01–T10, correction R5 et séquence de preuve assez finement. |
| 06 S06 | Partielle | Partielle | Partielle | Exacte sur `BLOCKED` et l’absence de mesure | Partielle | Conforme | **Partiellement conforme — 3/5** : la portée C1/C3/C4 et les tests rouges sont fidèlement résumés, sans détail de tous les scénarios/mesures et dates. |
| 07 Maquette | Partielle | Faible | Partielle | Conforme sur distinction maquette/labo | Partielle | Conforme | **Partiellement conforme — 2,5/5** : 7 correspondances thématiques, pas de mapping par écran ou interaction parmi les 22 vues. |
| 08 État/roadmap | Partielle | Faible | Partielle | Globalement prudente | Partielle | Partielle | **Partiellement conforme — 2,5/5** : feuille de route logique mais sans liens de traçabilité assez fins vers exigences, décisions et sprints officiels. |
| 09 Démo/présentation | Partielle | Faible | Non conforme à la démo exécutable | Exacte dans ses précautions | Bonne FAQ, progression courte | Conforme | **Partiellement conforme — 2/5** : utile pour les messages, insuffisant comme guide de démonstration reproductible et préparation technique. |

Aucun document n’est déclaré totalement conforme à l’exigence d’une rétro-documentation exhaustive, traçable et pédagogique; il ne s’ensuit pas que chaque fait qu’il contient soit erroné.

## 4. Anomalies les plus importantes

- **A-01 P0 — Chronologie future** : pièces et commits datés 4–12 novembre alors que date de référence de session = 3 novembre. S05.6–S05.8 et S06.1–S06.5 incluent cette incohérence. Les anciens documents la signalent mais ne peuvent pas la résoudre.
- **A-02 P1/P0 gouvernance Git — branches sans ancêtre commun** : `origin/main` (`a80a478`) n’a aucun ancêtre commun avec la lignée de travail dont la racine est `219b91a`; l’hypothèse « branche issue de main » n’est pas confirmée par les refs consultées. Aucun merge dans les 54 commits. Vérifier le contexte humain avant de tirer une conclusion sur intégration.
- **A-03 P1 — Couverture par sous-sprint** : la rétro-documentation ne reflète pas les séquences et critères de chaque 01.1–06.5; notamment S05.6–5.8 et les étapes de reprise S02.5/S06.4–5 sont comprimées.
- **A-04 P1 — Git non cité** : descriptions de changements sans correspondance commit/fichiers/diff dans la majorité des docs produits.
- **A-05 P1 — Sections de préparation orale obligatoires absentes** des six fiches de sprint.
- **A-06 P1 — Démonstration non reproductible** : les prérequis sont mentionnés mais les commandes exactes et contrôles de sortie ne sont pas livrés dans le document 09.
- **A-07 P1 — Maquette insuffisamment cartographiée** : pas d’audit des 22 vues, statuts simulé/implémenté/partiel/futur par interaction.
- **A-08 P2 — Profondeur technique insuffisante** : technologies surtout définies, pas expliquées selon installation, configuration, code d’appel et interactions.
- **A-09 P2 — Pédagogie par sprint limitée** : glossaire général utile, mais pas de parcours gradué de contexte→concept→flux→implémentation→résultat→limite dans chaque fiche.
- **A-13 P1 — Sources primaires difficiles à suivre** : contrôle automatique des liens des Markdown Sprint-01–06 trouve 113 occurrences locales de cibles relatives absentes (beaucoup vers le sous-arbre historique `EM-AUTH/`, absent du checkout); certains documents candidats existent dans `Blueprint/Documentation/` sans équivalence versionnée démontrée. Les liens dans la rétro-documentation elle-même sont fonctionnels; c’est l’arborescence source qui présente cette lacune.

Voir registres détaillés dans [08](08-MATRICES-DE-TRACABILITE.md) et [09](09-PLAN-DE-REMEDIATION.md).

## 5. Réponse aux questions de réussite

| Question | Réponse d’audit |
|---|---|
| Sources originales de chaque sprint/sous-sprint exploitées lors de la production? | **Non démontré**; les livrables indiqués ont été utilisés, mais la lecture de tous les prompts/fiches d’origine n’est pas traçable et le contenu produit ne restitue pas toutes les étapes. |
| Historique Git et changements réellement analysés? | **Partiellement** : le précédent travail a inspecté trois diffs ciblés (S04, S05, tests-first S06), mais la documentation produite ne fournit pas de matrice commits→fonctionnalités; le présent audit a élargi l’examen. |
| Chronologie conforme? | **Non vérifiable en calendrier** en raison des dates postérieures à la date de référence et de l’écart de branche; ordre des commits observable mais pas validé comme calendrier réel. |
| Choix techniques/dépendances assez expliqués? | **Partiellement** : rôle général identifié, détails de mise en œuvre/installation/interactions manquants. |
| Fonctionnalités conformes au code? | **Souvent oui au niveau des grandes limites**; détails/états spécifiques restent partiellement vérifiables, voir matrice des fonctionnalités. |
| Comprendre chaque phase sans lire le code? | **Non** pour le détail des étapes. Le résumé global est compréhensible mais ne remplace pas la spécification des flux. |
| Compréhensible par non-développeur? | **Partiellement** : le guide général et la FAQ aident; les fiches de sprint manquent d’exemples et de rubriques pédagogiques dédiées. |
| Cohérence entre documents? | **Globalement cohérente sur les grands statuts**, réserves de date, matrices maquette et terminologie à corriger/approfondir. |
| Démonstration honnête? | **Oui comme discours**, **non comme procédure complète**. Le document prévient justement de ne pas revendiquer les fonctions non prouvées. |
| Corrections indispensables? | Ajouter les matrices source/commit, reconstruire la chronologie avec humain, documenter chaque sous-sprint, enrichir les sections pédagogiques et rendre le guide de démonstration contrôlable. |

## 6. Ampleur de correction

Chantier **important (P1 dominant)** : compléter les 6 fiches (reconstituer environ 32 sous-étapes planifiées/effectives), ajouter des références sourcées par commit/fichier, enrichir la maquette et les documents 08–09, puis revalider les liens et statuts. Ce n’est pas une réécriture de code. Une clarification humaine de la chronologie et des branches est une dépendance P0 : les faits de calendrier ne peuvent pas être corrigés par rédaction seule.

## 7. Conclusion

La production antérieure a réussi à éviter plusieurs exagérations fonctionnelles et constitue une bonne base de synthèse. Elle **n’a pas atteint l’exhaustivité demandée** et ne fournit pas une chaîne de preuves permettant d’affirmer que toutes les documentations originales de sous-sprint ont été exploitées. La fidélité des grands constats est meilleure que la fidélité de la narration détaillée. Le livrable est donc **une base pédagogique provisoire**, non encore une référence historique/technique finale.

Aucune correction des documents audités n’a été exécutée. La suite dépend du feu vert de l’utilisateur après examen de ce rapport.

# 17 — Inventaire et bilan des phases documentaires

## Objet et périmètre

Cet inventaire regroupe les livrables documentaires des phases 0 à 6, leur état actuel et leur emplacement dans le dépôt. Il distingue les **11 documents initiaux** de rétro-documentation (README et 00–09), l’annexe de mapping des 22 vues, les rapports d’audit et les matrices. Il recense ainsi **30 fichiers Markdown** dans les deux dossiers concernés au moment de cet inventaire : 12 dans `Retro-documentation/` et 18 dans `Audit-retrospectif/` (README + documents 01–17).

Les documents primaires sous `Blueprint/Sprints/`, `Blueprint/Documentation/`, `app/`, `bench/` et les pièces de preuve sont **sources consultées/citées**, pas des livrables de ces phases. Aucun de ces fichiers primaires, code, configuration, dépendance, lockfile ou preuve source n’a été modifié. Les statuts de phase ci-dessous décrivent le travail documentaire observable; ils ne valent ni validation fonctionnelle, ni approbation humaine.

## Bilan par phase

| Phase | But et travaux documentaires constatés | Livrables principaux | Bilan / réserves |
|---|---|---|---|
| **0 — Cadrage et provenance** | Établissement du périmètre, comparaison de snapshots Git, registre des dates/branches et classification des inconnues. Les dates postérieures au 3 novembre et la relation de `origin/main` au `219b91a` ont été explicitement consignées. | Rapport global 01; audits 02–03; plan 09–10; sections de provenance dans 00, 12–14 et décision 16. | **PARTIELLE** : les inconnues P0 sont répertoriées, non résolues par une source humaine. Aucun manifeste exhaustif d’empreintes n’est revendiqué. |
| **1 — Référentiel et traçabilité** | Construction d’une matrice des unités S01–S06, des liens historiques et de la qualification des preuves, environnements, statuts et limites. | `11-MATRICE-UNITES-S01-S06.md`; `12-REFERENCES-ET-PREUVES-PHASE-1.md`. | **DOCUMENTAIREMENT EFFECTUÉE** : 32 unités tracées et références classées. L’usage exhaustif de toutes les sources par l’auteur initial reste NON VÉRIFIABLE. |
| **2 — Réécriture S01–S03** | Réécriture du guide général et des fiches S01–S03; narration de la préparation, des décisions, des incidents/ret tests S03 et des niveaux de preuve; rubriques pédagogiques ajoutées. | `Retro-documentation/00-GUIDE-GENERAL-ET-FONDATIONS.md`; `01-DOCUMENTATION-SPRINT-01.md`; `02-DOCUMENTATION-SPRINT-02.md`; `03-DOCUMENTATION-SPRINT-03.md`. | **DOCUMENTAIREMENT EFFECTUÉE**; le second audit confirme la couverture, mais conserve une réserve de fidélité exhaustive et la chronologie P0. |
| **3 — Réécriture S04–S06** | Présentation des flux OIDC/BFF, tests-first et corrections, parcours MFA/WebAuthn et limites humaines, état S06 `BLOCKED`/mesures absentes; rubriques pédagogiques ajoutées. | `04-DOCUMENTATION-SPRINT-04.md`; `05-DOCUMENTATION-SPRINT-05.md`; `06-DOCUMENTATION-SPRINT-06.md`. | **DOCUMENTAIREMENT EFFECTUÉE** : limites labo/production visibles; l’artefact S06.3 reste non vérifiable temporellement. Aucun parcours n’a été rejoué. |
| **4 — Maquette, état, roadmap, démonstration** | Séparation maquette/application; mapping écran par écran; état et roadmap liés aux exigences/portes/décideurs; runbook de présentation fondé sur des pièces statiques et procédure live marquée non testée. | `07-DOCUMENTATION-MAQUETTE-ET-VISION-CIBLE.md`; `07-MAPPING-22-VUES-MAQUETTE.md`; `08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md`; `09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md`. | **DOCUMENTAIREMENT EFFECTUÉE** : mapping 22/22 et roadmap S01–S12 présents. Aucun test navigateur, endpoint, service ou démonstration live. |
| **5 — Consolidation et références** | Relecture croisée des termes, chiffres, versions, dates, statuts et renvois; ajout des conclusions/proofs et inconnues; contrôle de l’absence de changement aux sources primaires. | Mises à jour de 00, README rétro et matrice 12; `13-CONTROLE-CROISE-PHASE-5.md`. | **EFFECTUÉE AVEC ERRATUM** : les ancres avaient été vérifiées avec une translittération qui ne correspondait pas aux slugs GitHub. Phase 6 a trouvé/corrigé neuf ancres et consigné l’erreur dans 13. |
| **6 — Second audit et décision de clôture** | Nouvelle application de la grille initiale, matrice finale critère par critère, décisions P0, bilan des écarts et décision de clôture attribuée au contrôle interne. | `14-SECOND-AUDIT-PHASE-6.md`; `15-MATRICE-CONFORMITE-FINALE.md`; `16-DECISION-CLOTURE-DOCUMENTAIRE.md`; index/plan 10 mis à jour. | **SECOND CONTRÔLE EFFECTUÉ; CLÔTURE FINALE DIFFÉRÉE** : le verdict est partiellement conforme. Les P0 de chronologie et de lignée Git ne sont pas vérifiables. |

## Inventaire complet des fichiers de rétro-documentation

Tous les chemins ci-dessous sont relatifs à la racine du dépôt, sous `Blueprint/Rapports/Retro-documentation/`.

| Fichier | Phase(s) | Description courte |
|---|---|---|
| `README.md` | 2–6 | Index de lecture, périmètre, définitions partagées des statuts, avertissements et accès aux audits/à la décision. |
| `00-GUIDE-GENERAL-ET-FONDATIONS.md` | 2, 5 | Guide général : sources, chronologie, snapshots Git, architecture cible vs labo, vocabulaire, résultats et limites. |
| `01-DOCUMENTATION-SPRINT-01.md` | 2, 6 | Cadrage S01 : revue du cahier, exigences/T13, décisions et portes; comporte les deux rubriques pédagogiques. |
| `02-DOCUMENTATION-SPRINT-02.md` | 2, 6 | Contraintes, données/frontières, risques, arbitrages, addendum 02.5 et préparation de poste; rubriques pédagogiques. |
| `03-DOCUMENTATION-SPRINT-03.md` | 2, 6 | Banc synthétique, phases test-first, incidents PostgreSQL 18/T-10, résultats sandbox et poste séparés; rubriques pédagogiques. |
| `04-DOCUMENTATION-SPRINT-04.md` | 3, 6 | OIDC/BFF, session/CSRF/autorisation, test-first, correction du faux rouge, sandbox vs preuve poste et CI; rubriques pédagogiques. |
| `05-DOCUMENTATION-SPRINT-05.md` | 3, 6 | MFA/WebAuthn, essais, correction R5, évolution des preuves navigateur et simulation des rôles; rubriques pédagogiques. |
| `06-DOCUMENTATION-SPRINT-06.md` | 3, 6 | Contrat de révocation, tests-first archivés, précheck BLOCKED, absence de mesures t0–t4 et réserves de date; rubriques pédagogiques. |
| `07-DOCUMENTATION-MAQUETTE-ET-VISION-CIBLE.md` | 4 | Analyse de la maquette, distinction vision/laboratoire et synthèse des correspondances aux composants présents/absents. |
| `07-MAPPING-22-VUES-MAQUETTE.md` | 4, 6 | Annexe ligne par ligne des 22 vues, événements simulés, associations candidates, routes/modules, preuves, limites et formulation sûre. |
| `08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md` | 4, 5 | État par niveau et matrice S01–S12 reliée aux REQ candidates, portes, dépendances, sorties, statuts et décideurs. |
| `09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md` | 4, 5, 6 | Présentation statique, lecture de preuves, inventaire de routes/source, état `NON TESTÉ`, conditions d’un éventuel mandat live. |

## Inventaire complet du dossier d’audit et de remédiation

Tous les chemins ci-dessous sont relatifs à `Blueprint/Rapports/Audit-retrospectif/`.

| Fichier | Phase / rôle | Description courte |
|---|---|---|
| `README.md` | Index, mis à jour après Phase 6 | Ordre de lecture et distinction entre constats historiques initiaux et verdict courant; liens vers Phases 5–6 et clôture différée. |
| `01-RAPPORT-AUDIT-GLOBAL.md` | Audit initial | Résumé des constats initiaux, évaluations document par document, questions de réussite et réserves P0/P1. À lire comme baseline historique. |
| `02-AUDIT-SOURCES-ET-SOUS-SPRINTS.md` | Audit initial / Phase 1 | Inventaire des fiches et livrables S01–S06, couverture initiale, limites de consultation et liens cassés des sources. |
| `03-AUDIT-HISTORIQUE-GIT-ET-COMMITS.md` | Audit initial / Phase 0 | Refs Git, snapshots, commits et exemples de diffs; précise que les 54 patches n’ont pas tous été revus ligne à ligne. |
| `04-AUDIT-EXHAUSTIVITE-TECHNIQUE.md` | Audit initial | Comparaison des fonctionnalités, modules et preuves disponibles, avec limites d’exhaustivité et niveaux de validation. |
| `05-AUDIT-QUALITE-PEDAGOGIQUE.md` | Audit initial | Grille pédagogique initiale; son constat « rubriques absentes » est historique et supersédé par les fiches révisées. |
| `06-AUDIT-COHERENCE-DOCUMENTAIRE.md` | Audit initial | Comparaison des statuts, dates et résultats entre documents/sources; conserve les tensions historiques comme baseline. |
| `07-AUDIT-MAQUETTE-ROADMAP-ET-DEMONSTRATION.md` | Audit initial | Constats initiaux sur les vues, la roadmap et la démo; les insuffisances de mapping/runbook y sont des constats pré-correction. |
| `08-MATRICES-DE-TRACABILITE.md` | Audit initial, liens corrigés en Phase 6 | Tableaux de couverture, commits, anomalies, fonctionnalités et priorités; garde les constats initiaux sans les présenter comme verdict actuel. |
| `09-PLAN-DE-REMEDIATION.md` | Plan | Liste d’actions proposées et priorités P0–P3; distingue résolutions dépendantes d’un humain et travaux documentaires. |
| `10-PLAN-IMPLEMENTATION-REMEDIATION.md` | Phases 0–6 | Séquence des phases, livrables/critères; l’état initial du plan est maintenant explicitement historique et renvoie au présent bilan. |
| `11-MATRICE-UNITES-S01-S06.md` | Phase 1, liens corrigés en Phase 6 | Matrice détaillée des 32 unités, source, séquence, sortie, preuve, commit, statut et destination rétrospective. |
| `12-REFERENCES-ET-PREUVES-PHASE-1.md` | Phase 1, enrichie en Phase 5 | Cibles historiques, statuts d’équivalence, matrice de preuves et faits qui ne peuvent pas être affirmés. |
| `13-CONTROLE-CROISE-PHASE-5.md` | Phase 5, erratum ajouté en Phase 6 | Checklist du contrôle interne, corrections, liens, preuves, questions ouvertes; signale la limite du premier vérificateur d’ancres. |
| `14-SECOND-AUDIT-PHASE-6.md` | Phase 6 | Rapport de réapplication de la grille, écarts résiduels classés, contrôles reproductibles et recommandations. |
| `15-MATRICE-CONFORMITE-FINALE.md` | Phase 6 | Statuts par critère, couverture détaillée 32/32 unités, preuves et réserves résiduelles. |
| `16-DECISION-CLOTURE-DOCUMENTAIRE.md` | Phase 6 | Décision recommandée : second audit remis, clôture finale différée, P0 et conditions de réexamen. |
| `17-INVENTAIRE-ET-BILAN-PHASES-DOCUMENTAIRES.md` | Présent inventaire | Sommaire des phases et description de chaque fichier listé dans les deux dossiers. |

## État final et limites

- **Couverture documentaire :** 32 unités S01–S06 reliées aux fiches et matrices; 6/6 fiches de sprint ont les deux rubriques pédagogiques; mapping 22/22; roadmap 12/12.
- **Navigation des rapports :** le dernier contrôle GitHub-compatible vérifie les destinations et ancres des fichiers dans les deux dossiers Rapport; la matrice Phase 6 fournit le compte précis. Le contrôle a corrigé neuf ancres auparavant mal formées.
- **Sources primaires :** les 113 occurrences de liens absents dans les Markdown S01–S06 restent répertoriées; les candidats historiques n’ont pas été assimilés aux originaux sans preuve d’identité/version.
- **Décision :** second audit documentaire effectué, mais clôture finale recommandée `DIFFÉRÉE / PARTIELLEMENT CONFORME` jusqu’aux réponses P0 ou une décision humaine explicite de conserver les réserves comme telles.
- **Aucune validation fonctionnelle ou live** n’a été faite; aucun résultat de laboratoire n’est extrapolé en production.
- Les modifications sont documentaires, non commitées et non poussées sur la branche active. Aucune signature humaine n’est incluse.

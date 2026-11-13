# 08 — Matrices de traçabilité et anomalies

La matrice narrative de couverture initiale est dans [02 §3](02-AUDIT-SOURCES-ET-SOUS-SPRINTS.md#3-matrice-de-tracabilite-sous-sprint--synthese-precedente); la Phase 1 la complète avec le [registre détaillé des 32 unités](11-MATRICE-UNITES-S01-S06.md), la [table des liens historiques et décisions](12-REFERENCES-ET-PREUVES-PHASE-1.md#1-résultat-du-contrôle-local-des-liens-historiques), et le [registre des preuves/inconnues](12-REFERENCES-ET-PREUVES-PHASE-1.md#2-matrice-des-preuves-et-statuts-fonctionnels). Le tableau Git détaillé et ses limites sont dans [03 §2–4](03-AUDIT-HISTORIQUE-GIT-ET-COMMITS.md). Les présentes tables donnent les états transversaux.

## Matrice 1 — Couverture des sources originales (synthèse)

| Sprint / sous-sprint | Source originale identifiée | Source exploitée pendant le présent audit | Éléments restitués dans l’ancien document | Omission principale | Statut |
|---|---|---|---|---|---|
| S01.1–1.4 | README, 4 prompts/fiches, 4 livrables | Oui, sources et bilans ciblés | Référence v3, 36 REQ/T13, 10 critères/11 écarts, décisions ouvertes | Chronologie, 6 décisions, critères et contenu du paquet de direction | Partiel; exploitation antérieure exhaustive NV |
| S02.1–2.5 | README, 4 prompts/fiches + addendum | Oui, livrables et addendum ciblés | Contraintes, données, risques, G1/G2 et inconnues | Diagnostics, ARB/DEC, catégories de données, cas de risque et stratégie D1–D4 | Partiel; exploitation antérieure exhaustive NV |
| S03.1–3.5 | README, 5 prompts/fiches, journaux, preuves | Oui, bilans/preuves et fiches ciblés | Compose, versions, test-first, deux incidents, T-10 bloqué dans sandbox | Séquence versions/digests/CI, résultats initiaux/intermédiaires, règles d’arrêt et relais | Partiel; exploitation antérieure exhaustive NV |
| S04.1–4.5 | README, 5 prompts/fiches, contrats, test catalog, preuves | Oui, diff/code/rapports ciblés | OIDC/BFF, tests, 22/22 poste, CI et mémoire session | Faux rouge/correctif, fichiers/route, test cases, choix de CI et limites par cas | Partiel; exploitation antérieure exhaustive NV |
| S05.1–5.5 | README, 5 prompts/fiches, politique, test-first, essais/bilan | Oui, sources, diff et preuves ciblées | MFA/WebAuthn, 45/0/6, HTTP 10/10, rôles simulés | Décisions D/R, 51 cas initiaux, correction R5, mapping scénario/preuve | Partiel; exploitation antérieure exhaustive NV |
| S05.6–5.8 (compléments) | Déclaration, rectification et trois captures/rapports | Oui, rapports/captures identifiés | Déclaration→BLOCKED→enrôlement capturé | Cinq/plusieurs verdicts par niveau et enchaînement de diagnostic peu détaillés | Partiel; horodatage à réconcilier |
| S06.1–6.5 | README, 5 prompts/fiches, contrat/tests, precheck/bilan | Oui, mandat/contrat/tests/precheck ciblés | C1/C3/C4, absent lifecycle, 67 tests, BLOCKED, aucune mesure | Q1–Q5, T01–10 par scénario, détails t0–t4, liste complète d’actions non faites | Partiel; chronologie à réconcilier |

**Statut de consultation préalable** : `NV` signifie qu’il n’existe pas de registre de lecture de la phase précédente. Les liens/citations du document antérieur ne suffisent pas à établir que chaque prompt, fiche et étape a été lu.

## Matrice 2 — Traçabilité Git

| Sprint / période déclarée | Commit(s) représentatifs | Fichiers / changement réel | Document produit lié | Qualité de restitution antérieure |
|---|---|---|---|---|
| S01 (04-11) | `fe68e31`, `b0ed4bc`, `3f49f9f`, `0b5847c` | 4 livrables documentaires et index; pas d’application | 01 | Résultat résumé; commits et étapes non cités |
| S02 (04-11) | `9204253`, `42951ae`, `0366ff1`, `173ffe0`, `adb52cb` | Livrables/annexes et addendum; pas de code app | 02 | Quelques états cités, décisions et rounds omis |
| S03 (04-11) | `8168e9c`, `cb58e77`, `de13830`, `0c70f2f`, `4f2783a` | Tests bench, Compose, fix volume PG18, T-10 et bilan | 03 | Incidents résumés; enchaînement rouge/intermédiaire/vert omis |
| S04 test/integration (04-11) | `9968f3f`, `e055b02`, `6ba12dd` | Tests, reclassification 17e faux rouge, BFF et code OIDC | 04 | Intégration résumée; correction du test omise |
| S04 CI / relais | `6b1c808`, `a246a05`, `8a0198b` | Workflow d’abord push/PR puis manuel, diagnostic et T-10 | 04 / 08 | État final mentionné, transition/décision non sourcée par commit |
| S05 (05–07-11) | `4674da1`, `2e64343`, `6a9f913` | Politique, tests-first 51, modules MFA/WebAuthn, routeur lab et correction R5 | 05 | Grandes fonctions/statuts; paramètres et diff insuffisants |
| S05 preuve navigateur (09-11) | `91fcbde`, `9dddcf9`, `1345656` | Déclaration, captures contradictoires, puis capture enrôlement OK | 05 / 06 | Séquence reprise mais pas reliée aux commits ou tous verdicts |
| S06 tests-first (09-11) | `375e32e` | fixtures et 67 tests, aucun module S06 d’exécution | 06 | Absence de code correcte; contenu du commit pas référencé |
| S06 precheck (12-11) | `6500f6f`, `af10712` | guide, precheck, bilan et clarification environnement | 06 | Résultat résumé; corrections au précheck et date peu détaillées |

Dates au format du message/auteur Git; toutes sont à lire avec l’écart du 03-11. La branche de travail n’a pas de merge commit et n’a pas d’ancêtre commun avec `origin/main` dans les refs observées.

## Matrice 3 — Évaluation des documents produits

Codes : C = Conforme pour le critère circonscrit; P = Partiellement conforme; NC = Non conforme à une exigence explicite; NV = Non vérifiable. `Fid` fidélité, `Tr` traçabilité, `Ex` exhaustivité, `Tech` exactitude, `Péd` pédagogie, `Coh` cohérence.

| Document | Fid | Tr | Ex | Tech | Péd | Coh | Verdict |
|---|---:|---:|---:|---:|---:|---:|---|
| README | P | P | P | C | P | C | Partiellement conforme — index utile mais état/versions/source chain partiels |
| 00 | P | P | P | P/C | C/P | P | Partiellement conforme — bon cadre, pas une référence entièrement traçable |
| 01 S01 | P | P | NC/P | P | P | C | Partiellement conforme — quatre sous-sprints condensés |
| 02 S02 | P | P | NC/P | P | P | C | Partiellement conforme — arbitrages/données/risques condensés |
| 03 S03 | P | P | P | P/C | P | C | Partiellement conforme — résultat mieux que chronologie |
| 04 S04 | P | P | P | P/C | P | C | Partiellement conforme — mécanisme réel, mais test correction/diffs omis |
| 05 S05 | P | P | P | P/C | P | P | Partiellement conforme — preuve séquencée mais pas tous cas/paramètres |
| 06 S06 | P | P | P | C | P | C | Partiellement conforme — statut prudent, détail mesure/test limité |
| 07 Maquette | P | P | NC/P | C/P | P | C | Partiellement conforme — table thématique, pas 22-vues |
| 08 État/roadmap | P | P | P | P/C | P | P | Partiellement conforme — proposition raisonnable, liens source insuffisants |
| 09 Démo | P | P | NC | C | P/C | C | Non conforme comme runbook; partiellement conforme comme trame orale |

Les statuts par document et les notes /5 sont explicités au [rapport global §3](01-RAPPORT-AUDIT-GLOBAL.md#3-evaluation-individuelle-des-documents).

## Matrice 4 — Registre d’anomalies

| ID | Document(s) / section | Anomalie | Preuve indépendante | Impact | Priorité | Correction à proposer |
|---|---|---|---|---|---|---|
| A-01 | 00 §3, 05, 06, README | Chronologie d’artefacts 04–12 Nov postérieure au 03 Nov session | Commit author/committer timestamps; S06-4 precheck text | Empêche de valider l’ordre calendaire des événements S05/S06 | **P0** | Réconciliation écrite par responsable, documenter fuseau/date/sources; sans réponse marquer dates non validées |
| A-02 | 00 §4, 08 §état Git | Lignée de travail non reliée à `origin/main` dans refs observées | `merge-base` vide; roots `219b91a` et `a80a478`; zero merge commits | Intégration/ascendance ne peut être affirmée | **P0** | Clarifier refs souhaitées auprès du propriétaire; ne pas fusionner/réécrire automatiquement |
| A-03 | Docs 01–06 | Restitution des sous-sprints trop comprimée | Plans `SS-*`, prompts et matrices de 02 | Perte des décisions, critères, étapes et corrections | **P1** | Documenter chaque sous-étape et sa trace dans matrice |
| A-04 | Docs 01–09 | Pas de chaîne commit→diff→fichier→affirmation systématique | `git show` commits S03–S06 | Difficile de vérifier l’évolution sans refaire l’audit | **P1** | Ajouter liens/short hashes, fichiers et diff summary par jalon |
| A-05 | Docs 01–06 | Rubriques « Ce que je peux dire au directeur » / « Ce que je dois absolument comprendre » absentes | Recherche des headings sur 11 documents | Ne satisfait pas directive pédagogique directe | **P1/P2** | Ajouter aux six fiches, distinctes et concrètes |
| A-06 | Doc 07 | Matrice de 7 thèmes seulement au lieu des 22 vues maquette | `code.html` IDs et `renderA*/renderE*` | Risque de confusion des interactions simulées | **P1** | 22 lignes par vue avec preuve et état |
| A-07 | Doc 09 | Pas de commandes/routes/résultats concrets | Document 09 et catalogue route `s05-lab.mjs` | Pas de démo reproductible | **P1** | Après feu vert, écrire runbook vérifié, non destructif, avec repli captures |
| A-08 | 00, 03–08 | Choix technologiques peu reliés à modules/intégration/versions | package/lockfile, Compose, diffs S04/S05 | Lecteur sait le nom, pas comment/combine | **P2** | Ajouter schémas de séquence et fiches technologie sourcées |
| A-09 | 01–09 | Peu de références commit/ligne et capture SHA par affirmation | Contenu et git state actuels | Auditabilité faible | **P1** | Bibliographie de preuve, une référence par assertion critique |
| A-10 | 00/07 | Détail par écran et biométrie locale ambiguë | HTML; `webauthn-ceremony.mjs`; preuve S05.8 | Un lecteur pourrait associer WebAuthn à donnée biométrique stockée | **P2** | Clarifier que serveur vérifie une assertion, pas une biométrie brute selon code |
| A-11 | 00/README | Provenance des fichiers rétro dans working tree non suivis | `git status`; HEAD vs remote | Version de référence des documents pas rattachée à commit local | **P2** | Après feu vert, enregistrer hash/version et branch metadata, sans écraser |
| A-12 | 07 | Compte de lignes HTML 1 785 vs `wc -l` 1 784 | fichier attaché | Petite incohérence cosmétique | **P3** | Calculer avec convention explicite; mentionner 22 vues plus dispatcher |
| A-13 | Sources originales S01–S06 | 113 occurrences de liens relatifs locaux cassés; nombreux chemins `EM-AUTH/...` et modèles cahier absents | Contrôle des liens Markdown sous `Blueprint/Sprints/Sprint-01..06`; `EM-AUTH/` absent, équivalents candidats sous `Blueprint/Documentation/` | Les sources sont difficiles à suivre; l’équivalence/version des cibles de remplacement n’est pas toujours établie | **P1** | Réconcilier les cibles vers références canoniques après validation de version; distinguer absent, remplacé et hors dépôt |
| A-14 | Préparation machine / entrée S03 | Séquence de rapports montre plusieurs mesures de préparation, état initial bloquant, diagnostics/correctifs de poste et passage à « prêt »; incluant PostgreSQL natif et port 5433 | `Blueprint/Audit-reprise/05-ANALYSE-ENVIRONNEMENT-POSTE.md`, preuves/diagnostics et commits `59a029b`…`17de236`, `6c63383` | La synthèse ne retrace pas l’effort de préparation, la transition des préconditions ni l’origine du choix de ports; sous-représente l’effort et la reproductibilité | **P1** | Ajouter un récit round-by-round des préconditions, mesures, actions consenties, décision d’isoler le banc et limites des mesures; réconcilier les dates |

## Matrice 5 — État des fonctionnalités importantes

| Fonctionnalité | Source d’origine | Sprint | Preuve dans code / commit | Test / résultat disponible | Statut réel | Doc précédente correcte? |
|---|---|---|---|---|---|---|
| Banc Keycloak + PostgreSQL | cahier / S03.2–3.5 | 03 | `bench/compose.yaml`; `cb58e77`, `de13830`, `0c70f2f` | 16/17 dans sandbox (1 skip Docker); preuve poste archivée | Implémenté et poste testé selon preuve; pas dans sandbox courant | Oui, mais étape/versions/CI partiels |
| OIDC Code+PKCE | v3, S04.2–4.4 | 04 | `keycloak.mjs`, server; `6ba12dd` | 22/22 poste dans preuve; logique 20/20 rejouée | Implémenté labo; connexion Keycloak réelle limitée au poste | Oui, de façon générale |
| Session BFF / CSRF | v3, S04 | 04 | `session.mjs`, `csrf.mjs`, Map server; `6ba12dd` | suites logiques et preuve intégration | Implémenté labo; session volatile | Oui, bonne réserve |
| Autorisation resource API | v3/S04 | 04 | `authz.mjs`, `/api/notes`; `6ba12dd` | tests à doubles | Implémenté sur ressource synthétique avec snapshot roles | Oui, rôle snapshot signalé |
| Enrôlement WebAuthn | S05.2–5.4 | 05 | SimpleWebAuthn + lab; `6a9f913` | capture S05.8 (`1345656`), `ENROL_OK`, UV=true | Implémenté/capturé pour authentificateur virtuel, date à réconcilier | Oui, réservé sur date et portée |
| Action sensible, fraîcheur, OTP seul refus | S05 | 05 | `sensitive-action.mjs`, endpoints action | tests/HTTP reportés; navigateur positive/OTP à capturer | Logique implementée; preuve navigateur complète absente | Oui, réserves pertinentes |
| Récupération à approbateur distinct | S05 | 05 | `recovery.mjs`, route support | 10 essais HTTP/10 rapportés, tests; rôles simulés | Logique lab; vraie séparation humaine non prouvée | Oui, mais détail R5 manque |
| Retrait facteur | S05 | 05 | `app/lib/mfa/lifecycle.mjs`, route | tests de logique | Retrait credential local, pas révocation globale | Partiel, distinguer explicitement de S06 |
| Suspension/révocation comptes/sessions/tokens | S06 | 06 | tests importent `app/lib/lifecycle/*`; pas d’implémentation observée | 67 tests audit (26 pass/31 rouge/10 skip); precheck réel BLOCKED | Test-first seulement; opérations S06 non implémentées/mesurées | Oui, correctement indiqué |
| Interface React/Vite cible | cahier/UX | 09 cible | Aucune, SSR lab seulement | aucun test UI cible | Futur | Oui, clairement distinguée |
| Sauvegarde/supervision | S08 | 08 | aucun composant démontré | aucun exercice | Futur | Oui, mais sans critères mesurables |
| CI automatisée/sécurité livraison | S04–S07 | 07 | workflow actuel dispatch manuel | pipeline automatique non actif; contrôle sécurité absent | Manuel seulement selon fichier; état distant non vérifié | Oui sur le statut final, évolution omise |

# EM AUTH — rétrospective technique et pédagogique

Cette documentation reconstitue **ce qui a été demandé, conçu, réalisé, testé et effectivement prouvé** dans EM AUTH. Elle s’adresse au porteur du projet et à un directeur non technique.

> **Règle de lecture :** un objectif du cahier des charges, une fiche de sprint, une maquette ou un test écrit ne prouvent pas à eux seuls qu’une fonctionnalité existe ou fonctionne. Les états sont qualifiés et rattachés à des sources ; les limites et contradictions sont conservées.

## Parcours de lecture

1. [00 — Guide général et fondations](00-GUIDE-GENERAL-ET-FONDATIONS.md) — périmètre, sources, vocabulaire, architecture, niveaux de preuve et état général.
2. [01 — Sprint 01](01-DOCUMENTATION-SPRINT-01.md) — cadrage, décisions et exigences.
3. [02 — Sprint 02](02-DOCUMENTATION-SPRINT-02.md) — contraintes, données, risques et blocages.
4. [03 — Sprint 03](03-DOCUMENTATION-SPRINT-03.md) — banc Keycloak/PostgreSQL et disponibilité.
5. [04 — Sprint 04](04-DOCUMENTATION-SPRINT-04.md) — BFF, OIDC, session, CSRF et autorisation.
6. [05 — Sprint 05](05-DOCUMENTATION-SPRINT-05.md) — WebAuthn, MFA et récupération.
7. [06 — Sprint 06](06-DOCUMENTATION-SPRINT-06.md) — retrait, sessions, jetons et mesures ; état réellement atteint.
8. [07 — Maquette et vision cible](07-DOCUMENTATION-MAQUETTE-ET-VISION-CIBLE.md) — comparaison explicite entre la maquette HTML, le code réel et les travaux restants.
9. [Mapping des 22 vues](07-MAPPING-22-VUES-MAQUETTE.md) — événements simulés, exigences candidates, routes/modules, preuves et formulation sûre pour chaque écran.
10. [08 — État actuel et roadmap future](08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md) — statuts fonctionnels et matrice des exigences, portes, dépendances, livrables et décideurs.
11. [09 — Runbook de démonstration](09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md) — parcours statique de repli, preuves et limites; procédure live NON TESTÉE sans mandat distinct.

## Avancement de cette rétrospective

| Étape | État documentaire |
|---|---|
| Audit des références, rapports, code, preuves, tests et historique consultés | **Effectué, clôture finale différée** ; les P0 de chronologie et de lignée Git restent non vérifiables. Voir 00, la matrice 12, le [contrôle croisé Phase 5](../Audit-retrospectif/13-CONTROLE-CROISE-PHASE-5.md), le [second audit Phase 6](../Audit-retrospectif/14-SECOND-AUDIT-PHASE-6.md), la [matrice finale](../Audit-retrospectif/15-MATRICE-CONFORMITE-FINALE.md) et la [décision](../Audit-retrospectif/16-DECISION-CLOTURE-DOCUMENTAIRE.md) et [inventaire/bilan](../Audit-retrospectif/17-INVENTAIRE-ET-BILAN-PHASES-DOCUMENTAIRES.md). |
| README et fondations (00) | **Rédigés.** |
| Documentation détaillée S01 à S06 | **Rédigée** à partir des livrables et des vérifications consignées ; les dates postérieures à la date de référence restent expressément réservées. |
| Maquette, mapping des 22 vues, état/roadmap et runbook (07–09) | **Rédigés et reliés aux sources.** La roadmap reste proposée; les vues `/demo/...` ne sont pas des routes applicatives; le runbook privilégie le repli statique et n’autorise pas de démonstration live. |
| Vérification des liens Markdown | **Effectuée** automatiquement sur les liens relatifs des 12 fichiers de cette série (0 cible locale absente; ancres internes contrôlées). |

## Références de base

- Cahier des charges officiel v3.0 du 1er novembre 2026 : [copie du dépôt](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf), SHA-256 `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf`.
- Code du laboratoire : [`app/`](../../../app/) et [`bench/`](../../../bench/).
- Sources, journaux et preuves de sprint : [`Blueprint/Sprints/`](../../Sprints/).
- Rapport technique du 8 novembre présent dans le dépôt : [PDF](../Rapport_Avancement_EM_Auth_Premier_Semestre.pdf) et [DOCX](../Rapport_Avancement_EM_Auth_Premier_Semestre.docx).
- Le PDF « Premier rapport EM Authentification » transmis séparément est un autre document, de 5 pages, situé dans l’espace de pièces jointes hors dépôt. Il n’est pas interchangeable avec le rapport de 12 pages ci-dessus ; leurs empreintes et leurs dates diffèrent. Cette distinction est détaillée en 00.

## Convention sur les statuts

- **CONÇU / DOCUMENTÉ** : intention, contrat ou procédure décrit; aucune implémentation déduite.
- **Prévu / proposé / futur** : figure dans un plan ou une recommandation qui peut rester non approuvée.
- **APPROUVÉ / VALIDÉ** : décision humaine explicitement attestée, limitée à sa portée; ne signifie pas fonctionnement prouvé ni autorisation des étapes suivantes.
- **Implémenté** : le code existe; cela ne prouve ni démarrage ni exécution réussie.
- **PARTIEL** : seule une partie du parcours/niveau est démontrée.
- **Testé / PASS / FAIL** : le scénario est exécuté avec niveau, environnement et sortie précisés; PASS/FAIL ne s’étend pas au-delà des assertions nommées.
- **Démontré / capturé** : une trace consultable établit un résultat circonscrit; provenance/rejeu explicités.
- **Déclaré** : un opérateur rapporte le résultat sans trace indépendante de même portée.
- **Simulé / double** : le comportement logique est exercé sans le composant ou l’acteur réel concerné.
- **NON EXÉCUTÉ** : aucun essai du scénario considéré n’a eu lieu.
- **BLOCKED** : une précondition ou une autorisation manque; ce n’est ni FAIL ni PASS.
- **INCONNU / NON OBSERVÉ** : les éléments disponibles ne permettent pas de conclure.
- **ABSENT / NON IMPLÉMENTÉ** : l’élément recherché n’est pas présent dans le périmètre inspecté; cela ne prouve pas son absence hors de ce périmètre.

## Avertissements essentiels

1. **Aucune donnée réelle, cible cliente, production ou pilote n’est revendiqué par cette rétrospective.** Le laboratoire observé est synthétique et limité à `localhost`.
2. **Les résultats de S06 ne doivent pas être extrapolés.** L’artefact de test-first existe et rapporte des compteurs, mais sa date portée est incohérente avec la date faisant autorité du précheck; celui-ci ne le valide pas comme preuve temporelle. Aucun test applicatif n’a été rejoué au précheck, les modules lifecycle sont absents, S06.4 est BLOCKED et aucune mesure t0–t4 n’est disponible.
3. **La démonstration HTML n’est pas l’application du dépôt.** Elle simule des états et actions ; la correspondance détaillée est réservée au document 07.
4. Les dates portées par certains commits et preuves vont du 4 au 12 novembre 2026, alors que la date de référence de cette session est le 3 novembre 2026. Leur chronologie ne peut donc pas être tenue pour établie sans réconciliation. Les contenus sont décrits comme des artefacts du dépôt et non comme événements datés indépendamment confirmés.


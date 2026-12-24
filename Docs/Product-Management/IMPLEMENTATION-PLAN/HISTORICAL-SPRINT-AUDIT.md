# Audit historique des sprints S01–S12

**État du dépôt contrôlé :** branche `arena/b6e9d1a0-em-auth`, HEAD `72679e2adc241f238eeaa9a50c62fd5c19cecd74` (`docs: audit mission completion criteria`); checkout shallow; `git rev-list --count HEAD` = 91 au contrôle. Répertoire non suivi `Blueprint/Project-Reconstruction/` préservé.
**Date de référence de mission :** 2026-11-03 UTC. Certaines pièces contiennent des dates déclarées postérieures à cette date; elles ne sont pas re-datées ni tenues pour authentifiées.

## Conclusion historique

- **S01–S02 :** cadrage, exigences, frontières et risques sont présents sous forme documentaire/livrables. Ils n’implémentent pas à eux seuls une capacité de produit et n’établissent aucune acceptation d’AC.
- **S03 :** banc synthétique/fixtures/contrôles existent; la Phase 7 rapporte une exécution locale de 16 pass, 0 fail, 1 skip (Docker indisponible), non rejouée dans la présente planification. Le banc n’est pas le produit.
- **S04 :** BFF OIDC, sessions locales, CSRF et route de ressource synthétique sont présents; Phase 7 rapporte 24 pass, 0 fail, 2 skip sur `npm test`. Aucun login Keycloak réel, cible client, exploitation ou acceptation de story n’en découle.
- **S05 :** logique/laboratoire MFA, récupération et pièces de preuve partielles sont présentes; Phase 7 rapporte 45 pass, 0 fail, 6 skip. Les preuves historiques de navigateur distinguent une déclaration initiale, des corrections de portée et un enrôlement virtuel; elles ne démontrent ni tout le parcours, ni matériel réel, ni séparation humaine.
- **S06 :** modèles purs de cycle de vie existent; les rapports de précheck décrivent S06.4 réel comme BLOCKED/NON EXÉCUTÉ. Les pièces divergent sur le nombre/état des tests à différents moments : S06.3 rouge tests-first, résultats ultérieurs rapportés de modèles, S06.8 (reprise partielle au 3 novembre) et S06-POINT-AVANCEMENT daté du 9 novembre (future, non engagé), ainsi que le bilan Phase 7. Ne pas réduire ces snapshots à un verdict unique; vérifier la suite actuelle avant tout sprint de réalisation. Aucun effet sur IdP/API réelle n’est observé par le modèle.
- **S07–S12 :** README, sous-phases et prompts sont des plans historiques. Aucun bilan/test/code correspondant à leur exécution comme sprints futurs n’a été identifié dans les sources parcourues. Les affectations et dates sont conservées comme planification, pas comme livraison.

**Conclusion d’acceptation produit : 0/29 US acceptée dans le backlog de référence.** Le plan ne modifie pas ce statut.

## Inventaire de l’historique et traitement

Le CSV comporte **64 entrées d’audit** : 58 sous-phases nommées S01–S12 (28 sous-phases S01–S06 + 30 proposées S07–S12), un addendum documentaire S02.5, trois événements de preuve/correction S05.6–S05.8 et deux snapshots complémentaires S06.8 / S06-POINT-AVANCEMENT. Les cinq entrées complémentaires ne sont pas des sous-phases planifiées. Le point S06 daté du 9 novembre est postérieur à la date de référence du 3 novembre et contredit la reprise S06.8; les deux sont conservés séparément et non résolus. Sources, disposition et motif sont détaillés dans [`HISTORICAL-RECONCILIATION.csv`](HISTORICAL-RECONCILIATION.csv).

| Historique | Artefacts / niveau de preuve observé dans les sources | Décision de réconciliation vers le plan |
|---|---|---|
| S01 — cadrage documentaire | README indique historiquement « plan proposé, non exécuté »; quatre livrables 01.1–01.4, matrice exigences/T13 et paquet de décision présents. T13 ne sont pas exécutés par la matrice. | Conserver décisions et provenance pour E00/R01; ne pas redemander les analyses déjà faites, ni réutiliser les statuts historiques d’approbation qui contredisent la confirmation utilisateur actuelle du cahier v3 approuvé. |
| S02 — contraintes et risques | Quatre livrables et un addendum 02.5; informations/rôles/frontières et risques documentaires. Aucun service/capacité produit livré par ces unités. | Conserver les inconnues et contraintes; réexaminer seulement les éléments périmés sous E00/R01. G1/G2 ne sont pas franchies par la documentation. |
| S03 — banc et vérification | Journal, manifestes/digests, catalogue de tests et preuves déclarées, compose, fixtures et code sous `bench/`. Rapport Phase 7 : tests banc 17 au total (16/0/1 skip), T-10 bloqué sans Docker. | Réutiliser banc et contrats en E00/R02; ne pas reconstruire le banc/CI. La présence et le résultat rapporté sont distincts de l’accès actuel (tests non rejoués ici) et d’une preuve du produit. |
| S04 — BFF/OIDC | BFF Express, `openid-client`, routes d’authentification, session opaque en mémoire, CSRF, autorisation de `/api/notes`; preuve d’intégration et journal historiques. Corrections sécurité de Phase 7 effectivement versionnées. | Réutiliser et requalifier pour I02/R04–R05; rejouer les suites disponibles, qualifier IdP/cible et profils avant toute conclusion d’intégration. Ne pas appeler `/api/notes` l’application métier. |
| S05 — MFA/récupération | Modules `app/lib/mfa/`, labo, tests et rapports; corrections/captures S05.6–S05.8. Résultats de test mentionnés comme historiques/Phase 7; les captures n’ont qu’une portée de scénario donnée. | Réutiliser les modules, assertions et corrections dans I01/I03/I05 après contrôle. Conserver le blocage B0ter et les limites facteur virtuel, UV, action sensible, support simulé et accessibilité. |
| S06 — suspension/retrait | Contrats/tests-first, modèles `app/lib/lifecycle/`, tests S06, guide et précheck S06.4. `modeledOnly`, absence d’appel/observation réelle; rapport ultérieur de reconstitution S06.8. | Garder les modèles/tests pour I01/I04; séparer explicitement transition logique, intégration IdP/RP, observation et réconciliation. S06.4 réel reste non démontré/BLOCKED sans mandat, cibles et seuils. |
| S07 — dépendances/CI | Plan détaillé (5 SS + prompts), aucune preuve d’exécution trouvée. S03 et la CI manuelle existaient déjà. | Réaffecter les seuls deltas à E00/R02; contrôles de dépendances définis comme fini transversal; supprimer la duplication du banc, pas les archives. |
| S08 — reprise/incident | Plan de 5 SS; pas de preuve d’exercice de sauvegarde/restauration produit. Des thèmes réapparaissent en S11. | Réaffecter à I06/R13 après choix de stockage; fusionner les doublons de scénario et exiger trace indépendante, mandat et isolation. |
| S09 — MVP intégré | Plan de 5 SS couvrant largement M01–M13; pas de réalisation correspondante repérée. | Remplacer le sprint fourre-tout par tests intégrés par implémentation I01–I07 et checkpoint J2 après les capacités; aucun AC ajouté à J2. |
| S10 — pilote G3 | Plan conditionnel de 5 SS; aucun client, mandat, pilote ou G3 prouvé. | Maintenir J3/G3 hors de la séquence fonctionnelle de base. Aucune sollicitation, intégration client ou date sans décision/mandat distincts. |
| S11 — préparation G4 | Plan de runbooks, organisation, exercices, décision G4; aucun service/astreinte/exercice établis. Reprise recouvre S08. | R13 dans I06 pour la préparation et preuves préalables; G4 reste après un pilote G3 autorisé et sa décision d’autorité. |
| S12 — offre/sortie/G5 | Plan de 5 SS; TCO documentaire disponible sans tarifs approuvés; aucun export produit, contrat ou G5. | R01 seulement pour repérer inconnues; I07/R14 pour sortie et comparatifs avec données valides. G5 demeure indépendante et conditionnelle. |

## Provenance Git, preuves et contradictions

### État vérifié maintenant, à distinguer des audits antérieurs

- L’état courant est HEAD `72679e2…`, branche Arena, avec 91 commits atteignables dans un dépôt **shallow**; l’objet `f4921ad` est présent localement (contrôle `git cat-file`), et le dossier Phase 7 actuel est versionné.
- Une ancienne revue Phase 4 mentionne un snapshot à HEAD `219b91a`, un seul commit atteignable, 53/56 SHA historiques absents et des fichiers S01–S06 non suivis. Ces constats décrivent un état de checkout antérieur, pas l’état actuel. La différence ne prouve pas que tous les rapports/commits historiques sont authentifiés : les arbres de commit, provenances des preuves et résultats restent à contrôler à la source, et le dépôt demeure shallow.
- Dans le workspace actuel, `Blueprint/Project-Reconstruction/PHASE-1-RECONSTITUTION.md` est non suivi. Il est préservé et n’est pas présenté comme contenu intégré à la branche.
- Le contrôle de cette mission n’a pas réexécuté les suites: `app/node_modules` et `bench/node_modules` étaient absents. Les quatre tentatives conditionnelles de lancement ont renvoyé **BLOCKED** sans installation ni exécution. Les nombres Phase 7 restent des résultats rapportés dans le document source, non un rejeu courant.

### Incohérences à conserver visibles

1. **Statut plan vs résultat :** certains README S01–S06 déclarent le sprint « plan proposé, non exécuté », alors que des livrables, journaux, tests/captures sont présents. Qualifier artefact et activité séparément; ne pas conclure que chaque sous-phase a été terminée/acceptée.
2. **S05 navigateur :** déclaration de validation, rectification de captures (B0ter BLOCKED / B2-B6 limités) et levée d’un blocage d’enrôlement virtuel sont trois événements différents.
3. **S06 :** test-first initial rouge, code modèle apparu ensuite, rapports de tests au fil du temps et S06.4 live bloqué sont des états différents. Le présent audit n’authentifie pas leur ordre d’exécution par une nouvelle lecture de chaque objet de commit; le point daté du 9 novembre n’est pas un état admissible au 3 novembre.
4. **Dates futures au regard du 2026-11-03 :** des fichiers/captures/journaux déclarent des dates 4–12 novembre 2026 (et certaines plus tardives dans les rapports). Elles sont postérieures à la date de référence actuelle; ne pas présenter ces horodatages comme événements vérifiés du passé. Garder leurs dates telles qu’inscrites et signaler l’anomalie jusqu’à réconciliation.
5. **Affectation sprint→AC :** R01–R14 et les liens de stories sont un plan Phase 5 reconstruit; ils ne décrivent pas l’intention originale des sprints S01–S12 et n’impliquent pas qu’un AC est résolu.

### Règles de preuve pour la réutilisation

- **Code/fichier présent :** existence dans l’arbre courant seulement.
- **Commit référencé :** preuve de provenance seulement si l’objet local et le diff sont contrôlés; SHA rapporté ≠ SHA vérifié.
- **Test déclaré :** conserver commande, version, date, sortie et niveau depuis la pièce; pas de preuve de nouvelle exécution.
- **Double/simulation :** valide les contrats modélisés et assertions correspondantes; pas d’intégration IdP/API, rôle humain, navigateur ou service.
- **BLOCKED/INCONNU :** un outil/service absent ou un résultat non observable n’est ni un FAIL produit ni un PASS.

## Sources principales à consulter pour une reprise

`PRODUCT_BACKLOG.md`; `STORY_STATUS_REGISTER.csv`; `SPRINT_ROADMAP.md`; `IMPLEMENTATION_TRACEABILITY.md`; `PHASE_4_SPRINT_STORY_MAP.md`; `PHASE_4_TRACEABILITY_MATRIX.md`; `PHASE_4_ACCEPTANCE_REGISTER.csv`; `PHASE_4_QUALITY_REVIEW.md`; `Blueprint/Documentation/INDEX.md`; `Blueprint/Documentation/09-VALIDATION/PHASE-7-TECHNICAL-CONSOLIDATION.md`; chaque `Blueprint/Sprints/Sprint-XX/README.md`, fiche `SS-*`, `PROMPTS-SOUS-SPRINTS.md`, `Livrables/` et code/tests référencés.

Cette synthèse ajoute une proposition de réconciliation, ne corrige pas rétroactivement ces sources et ne supprime/déplace aucun historique.

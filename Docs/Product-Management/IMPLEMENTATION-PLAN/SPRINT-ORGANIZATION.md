# Organisation cible des implémentations, sprints et sous-phases

**Statut :** structure de préparation; aucun nouveau sprint ni dossier vide créé.
**Référence de planification :** R01–R14 dans `../SPRINT_ROADMAP.md`. Les S01–S12 sont les archives historiques distinctes.

## Structure du travail

| Niveau | Rôle | Règle |
|---|---|---|
| Vision / cahier v3 | Source de finalité, périmètre directeur et décisions confirmées. | Ne change pas par réécriture de sprint; toute évolution exige une proposition et décision distincte. |
| Epic / US / AC | Référentiel des besoins, acteurs et critères de comportement. | Les 8 epics, 29 US, 66 AC et leurs identifiants restent canoniques dans `PRODUCT_BACKLOG.md`. |
| E00 / I01–I07 | Enabler ou implémentation fonctionnelle de capacités utilisateur. | Un ou plusieurs Rxx contribuent; clôture par capacité opérationnelle démontrée (ou partielle avec blocages explicites). |
| R01–R14 | Incrément/sprint de planification orienté dépendances. | Aucun calendrier/charge/équipe implicite. Rxx reste une proposition de plan existante; lancement séparé. |
| Phases PP01–PP04 | Gabarit de sous-phases pour planifier un Rxx une fois validé. | PP désigne ici les fiches de préparation, non des prompts prêts à exécuter. Aucun changement de produit autorisé par le nom de la phase. |
| Prompt final | Instructions séquentielles/limitées pour unité de travail autorisée. | À générer après validation du plan et de la fiche correspondante, puis à contrôler pour mandat, sources, test, sortie, arrêt et confidentialité. |
| Preuve / acceptation | Résultat enregistré par AC et décision séparée. | Mise à jour du registre canonique; aucune acceptation déduite du sprint terminé ou de la démo. |

## Squelette de sous-phases proposé pour chaque Rxx

1. **PP01 — Readiness et mandat :** relire backlog, sources, décisions et état réel; fixer cible/version, rôles, prérequis et limites; consigner INCONNU/BLOCKED sans démarrer l’action.
2. **PP02 — Contrat, test et démonstration :** couvrir tous les AC liés au Rxx; préciser niveau de preuve, cas négatifs, assertions/test-first pour comportement nouveau, données synthétiques, méthode et critères d’arrêt. Les tests sont écrits/exécutés seulement sous mandat et environnement valide.
3. **PP03 — Réalisation ciblée :** fiche de tâches limitée au changement autorisé; réutiliser le code actuel, tests et composants existants; aucun changement de backlog, service tiers ou décision métier implicite.
4. **PP04 — Vérification, démo et clôture :** rejouer les mêmes assertions et non-régressions; joindre logs/captures expurgés, versions et limites; mettre à jour AC, risques et relais; attendre une décision avant incrément suivant.

Ce squelette s’inspire des bonnes pratiques déjà présentes dans les fiches S01–S12, mais n’en réutilise pas les permissions larges ou suppositions de chronologie. Certains Rxx pourront fusionner PP01–PP02 pour une étude purement documentaire ou scinder PP03 quand une intégration réelle nécessite une autre autorisation. Une panne en PP02/03 est BLOCKED, pas rouge fonctionnel.

## Correspondance R01–R14

| Rxx | Fonction / stories et nombre d’AC | Implémentation cible | Dépendances / prérequis dominants | Sortie et preuve attendues |
|---|---|---|---|---|
| R01 | Portée et données — US-001, US-023 (4 AC) | E00 | Candidat d’application, propriétaire, flux/finalités; données réelles non nécessaires pour cadrage initial. | Inventaire sourcé, chemins inconnus exclus, flux/questionnaire, décisions et pré-screen sans conclusion juridique/TCO complète. |
| R02 | Base d’ingénierie — US-029 (2) | E00; fini transversal | S03 et workflow actuel à inventorier; accès forge seulement si requis/autorisé. | Baseline reproductible, dépendances, couverture CI et écarts sans refaire banc ni acheter de service. |
| R03 | Ordres et identité — US-002, US-003 (4) | I01 | R01/R02; source de vérité et rôles; comptes synthétiques; approbations humaines uniquement si testées. | Ordre accepté/refusé traçable; lien d’identité/invitation sans collision/rejeu. |
| R04 | Fédération et profil — US-006, US-004 (5) | I02 | R03; politique d’authentification/profile décidée; IdP de test si intégration demandée. | Contrat OIDC, callback/transaction et refus, intégration distinguée des doubles. |
| R05 | Autorisation ressource/session — US-007, US-008 (6) | I02 | R04 et inventaire US-001; routes/permissions de ressource définies. | Matrice route→droits, essais d’accès direct, session locale/logout et cas de rejeu. |
| R06 | MFA et fraîcheur — US-005, US-009 (5) | I03 | R03–R05; action sensible, profil, facteurs/niveau décidés. | Preuve attachée au sujet/action/fraîcheur; navigation matérielle requise évaluée séparément. |
| R07 | Demandes/minimisation — US-024 (2) | I05 | R01/US-023; responsable et canal identifiés; interface/permissions. | Matrice champs/finalités, transfert minimal, refus au mauvais rôle. |
| R08 | Récupération/facteur perdu — US-010, US-011 (5) | I03 | R03–R06; preuve indépendante, deux rôles, source/canal de notification. | Essai positif et refus; facteur retiré, notification/canal vérifié ou BLOCKED clairement. |
| R09 | Français, accessibilité, poste partagé — US-025, US-026 (4) | I05 | R04–R06, US-010 pour l’aide; UI, appareils et technologies d’assistance. | Résultat par parcours/appareil; pas de claim WCAG/global depuis un échantillon partiel. |
| R10 | Suspension — US-013 (3) | I04 | R03–R05; compte fictif, IdP test, fenêtre, mesure et restauration autorisées. | Nouvelles connexions, sessions existantes et rétablissement distingués. |
| R11 | Retrait par cible/fail-closed — US-015, US-014, US-019 (8) | I04 | R05/R10; protocole, liste RP/API, propriétaire, seuil métier et observations. | Temps/borne par cible, inconnues en état INCONNU, action sensible refusée en incertitude. |
| R12 | Admin, audit, urgence — US-016, US-017, US-012 (6, dont 2 conditionnels) | I01 et I03 | R03, R10–R11; stockage/rétention, rôles, autorité de risque. | Administration et audit protégés; décision motivée d’applicabilité urgence; pas d’accès d’urgence implicite. |
| R13 | Opérations/continuité — US-018, US-020, US-021, US-022 (8) | I06 | R10–R12; stockage cible, trace indépendante, personnes/canal, décideur BIA. | Runbooks, backup/restore et réconciliation isolés; support/objectif confirmé ou INCONNU; ne vaut pas G4. |
| R14 | Sortie/économie — US-027, US-028 (4) | I07 | R01/R03/R07/R13; mandat, formats, fournisseurs et tarifs sources. | Sortie fictive réconciliée, facteurs non portables signalés, comparatif équilibré, coûts incomplets identifiés. |

**Contrôle des nombres :** 66 AC au total. R12 contient US-012 comme décision conditionnelle, pas d’AC oublié. L’allocation exhaustive et identifiant par identifiant est dans `AC-IMPLEMENTATION-CROSSWALK.csv`.

## Portes entre incréments

- **E00 → I01 :** cible/source d’identité/propriétaire ou variante synthétique explicitement retenue; approbateur et modèle de preuve connus. Pas de construction cible par défaut.
- **I01 → I02 :** sujet et ordre maîtrisés; politique de profil et contrat OIDC validés; identité ne donne aucun droit métier implicite.
- **I02 → I03 :** routes et sessions du périmètre comprises; actions sensibles identifiées; facteur et fraîcheur acceptés par l’autorité métier/sécurité.
- **I03 → I04 :** récupération ne contourne pas la MFA; compte et ressources de test, mesures et restauration sécurisées disponibles.
- **I04 → I05/I06 :** conséquences d’accès et états par cible tracés; persistance/flux et responsabilités documentés.
- **I05/I06 → I07 :** inventaire données/roles, sauvegarde/reprise et obligations de support connus avant étude de sortie/coût.
- **Après I01–I07 :** revue d’intégration J2 peut constater couvertures et lacunes; elle ne substitue aucun AC. J3/G3, pilote, G4 et G5 requièrent décisions et autorisations spécifiques.

## Fiches et prompts à créer seulement après validation

Pour un incrément autorisé, un dossier documentaire de réalisation peut contenir une fiche de sprint Rxx, quatre fiches PP01–PP04 (adaptées si nécessaire), registre des AC, plan de tests/démo, matrice dépendances/risques, journal de décisions et bilan. Ne créer que les dossiers effectivement utilisés; ne pas recopier toutes les archives S01–S12. Chaque prompt final devra pointer vers ces fichiers, les stories et les tests, spécifier les résultats attendus et l’action interdite, puis s’arrêter au terme de son unité.

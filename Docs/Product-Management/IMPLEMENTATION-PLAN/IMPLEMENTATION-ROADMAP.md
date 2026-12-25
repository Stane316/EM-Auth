# Plan directeur des implémentations

**Statut :** séquence recommandée pour validation, non démarrée et sans calendrier.
**Référentiel d’incréments :** `Docs/Product-Management/SPRINT_ROADMAP.md` (R01–R14, orientation indicative déjà validée). Le présent document regroupe ces incréments sous l’enabler E00 et sept implémentations fonctionnelles I01–I07; il ne change pas leur contenu AC.

## Modèle d’organisation

- **E00** est la fondation de périmètre, de données et d’ingénierie; les R01–R02 constituent ses incréments. E00 rend les travaux suivants préparables, mais ne se déclare pas comme capacité de login ou produit.
- **I01–I07** sont les livraisons fonctionnelles. Chaque Ixx réunit un domaine cohérent, un parcours de démonstration, les AC exacts, des portes propres, et une preuve à faire contrôler.
- Les incréments Rxx restent les plus petits lots de planification/revue. Un Rxx peut contribuer à plusieurs implémentations (notamment R12); les implémentations se terminent au niveau de capacité utilisateur, pas au simple terme d’un sprint.
- Ordre proposé sans calendrier : E00 → I01 → I02 → I03 → I04 → I05 → I06 → I07, avec chevauchements documentaires contrôlés possibles. Les dépendances techniques et humaines priment sur ce schéma.

## Vue de séquence

| Ordre | Implémentation / incrément(s) | Backlog complet | Dépend de | Résultat de sortie / démonstration | Porte de sortie proposée |
|---:|---|---|---|---|---|
| 0 | **E00 — portée, données et ingénierie** (R01, R02) | US-001, US-023, US-029 — 6 AC. | Aucune AC produit; décisions de cible, propriétaires, profils et flux restent à obtenir. R01/R02 peuvent avancer en parallèle partiel. | Périmètre documenté avec routes/owners/exclusions, flux et champs, états des inconnues, baseline du dépôt/CI/dépendances, décisions nécessaires. | Revue de complétude réussie ou blocages nommés par owner/date/preuve; aucune cible réelle présentée couverte si non qualifiée. |
| 1 | **I01 — identité, approbation, rôles et audit** (R03 + partie de R12) | US-002, US-003, US-016, US-017 — 8 AC. | E00, source de vérité d’identité, autorité des rôles, séparation/approbation, stockage et événements d’audit définis. | Parcours d’accès synthétique valide et refusé, création/activation liée à un sujet sans collision, gestion rôle limitée et journal protégé consultable. | Les cas positifs/négatifs de chaque AC ont une preuve au niveau requis; l’acteur/IdP réel absent reste BLOCKED; un event minimal R03 ne satisfait pas l’audit complet US-017. |
| 2 | **I02 — OIDC, autorisation ressource et sessions** (R04–R05) | US-004, US-006, US-007, US-008 — 11 AC. | E00 + I01 (identity), IdP/contrat de profil, routes et droits de la cible. | Login, callback, session locale, appel route/API autorisé/refusé, accès direct refusé, CSRF, logout local et limites des autres sessions démontrés. | Toutes routes de la cible qualifiée couvertes; profil approuvé; pas de direct path inconnu; environnement réel/IdP indisponible = BLOCKED, pas un échec produit. |
| 3 | **I03 — privilèges, fraîcheur et récupération** (R06, R08 + décision US-012 en R12) | US-005, US-009, US-010, US-011, US-012 — 12 AC maximum. | I01–I02, profils et catégories d’action décidés, facteurs supportés, preuve indépendante, deux rôles distincts, canal de notification. | Action sensible permise uniquement sur preuve conforme et fraîche; récupération refuse la preuve insuffisante; retrait de facteur et notification vérifiés; US-012 décidé applicable/non applicable et motivé. | Cérémonie complète et résultats par facteur/niveau démontrés; séparation humaine réelle attestée si demandée; US-012 non clos sans décision d’applicabilité. |
| 4 | **I04 — suspension, retrait et fail-closed** (R10–R11) | US-013, US-014, US-015, US-019 — 11 AC. | I01–I02, protocole de mesure R01, comptes/toutes cibles de test identifiés, mandat et restauration sûre, seuil fourni par décision. | Suspension login, retrait de rôle et mesures sur sessions/jetons/RP/API par cible; refus fail-closed si l’observation nécessaire manque. | Cibles observées individuellement, temps/limites reportés, état initial restauré; seuil inconnu/non observabilité restent INCONNU, jamais globale PASS. |
| 5 | **I05 — demande, minimisation, inclusion et poste partagé** (R07, R09) | US-024, US-025, US-026 — 6 AC. | E00, I02, parcours de récupération I03 selon assistance, responsables de données et UI/appareils qualifiés. | Demande minimale dirigée au bon rôle, parcours français/accessibles dans le périmètre défini, puis fermeture et séparation démontrée entre deux contextes utilisateurs. | Essais par parcours/appareil assistif réellement disponible; audit inclusif et confidentialité ne sont pas déduits de textes français ou tests simulés. |
| 6 | **I06 — opérations, continuité et support** (R13) | US-018, US-020, US-021, US-022 — 8 AC. | I01–I04, architecture/persistance choisies, trace indépendante, personnes/canal, décideur BIA et seuils. | Exercice synthétique isolé d’incident, support/escalade, restauration et réconciliation de retraits post-snapshot; indicateurs et objectifs documentés et mesurés dans leur portée. | Essai positif/négatif et réconciliation montrés; responsables/couverture et niveaux convenus, sinon INCONNU. R13 ne vaut pas G4, service exploité ou 24/7. |
| 7 | **I07 — sortie et étude économique** (R14) | US-027, US-028 — 4 AC. | E00, I01, I05, I06; format et mandat de sortie, fournisseurs/offres et coûts sourcés. | Export fictif contrôlé/mappé, plan de réenrôlement des facteurs non portables, comparaison coûts mêmes périmètres et horizon, inconnues visibles. | Aucun champ non autorisé; mappage et intégrité vérifiés; coût incomplet ≠ TCO complet; aucune offre commerciale/G5 implicite. |

**Couverture backlog :** 8 epics, 29 US / 66 AC; aucune story ni exigence retirée. Les allocations AC vers Rxx se trouvent dans `AC-IMPLEMENTATION-CROSSWALK.csv`; le mapping des US au niveau d’implémentation est dans la carte fonctionnelle.

## Dépendances transversales à retenir

1. **R01/R02 :** R01 qualifie périmètre, finalités et décisions; R02 vérifie les fondations existantes sans reconstruire S03. Possibilité d’avancer les tâches locales/dupliquées sans bloquer l’étude documentaire.
2. **US-004 / US-006 :** la décision de profil d’authentification précède l’intégration OIDC; ne pas faire dépendre la fédération complète de l’achèvement circulaire d’US-004. Garder le contrat de politique comme prérequis et attribuer les AC sur la capacité finale I02.
3. **US-014 / US-015 :** le protocole et les observables sont définis d’abord; les sondes de retrait US-015 produisent les observations, puis US-014 agrège les cibles. Aucun lien de dépendance circulaire.
4. **US-002 / US-017 :** l’ordre R03 conserve un événement minimal accepté/refusé; cela ne remplace pas le système complet d’audit protégé de R12.
5. **US-012 :** reste explicitement conditionnelle à l’analyse de risque et à une décision compétente; ni suppression, ni implémentation automatique.
6. **US-020 :** sauvegarde/restauration seulement après architecture/persistance et source indépendante connues; le volume PostgreSQL du banc n’est pas une sauvegarde produit.
7. **US-027/028 :** sortie et coûts complets après inventaire de données, support et dépendances; pré-screen économique R01 ne ferme pas US-028.
8. **G3/G4/G5 :** pilote G3 est optionnel et hors séquence de base, après revue intégrée J2 et décision de l’autorité; G4 attend des preuves de pilote; G5 est une décision distincte. Aucun jalon n’est franchi automatiquement par la livraison de I01–I07.

## Règles de clôture d’une implémentation

Une implémentation candidate à la clôture doit réunir :

- AC inventoriés et inchangés, statut courant et décisions conditionnelles à jour;
- changements/tests versionnés sur les versions spécifiées, tests positifs, négatifs et de non-régression adaptés;
- matrice de route/acteur/permission ou de processus selon la capacité; risques et limites connues;
- preuves séparant test unitaire/double, HTTP local, service réel, navigateur/humain, opération et CI;
- démonstration répétable d’un scénario nominal et de refus, sans secret ni donnée réelle superflue;
- verdict AC daté et renseigné dans le registre canonique; décision d’acceptation séparée et autorisée.

Dépendance indisponible = BLOCKED; résultat non observable = INCONNU; scénario non lancé = NON EXÉCUTÉ. Ne pas annuler un blocage en élargissant le claim de démonstration.

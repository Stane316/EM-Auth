# Phase 1 — Analyse du nouvel écosystème produit
[← Remonter au dossier parent — IMPLEMENTATION PLAN](../README.md)

## Objet et sources

Cette analyse décompose le backlog canonique sans en réécrire les besoins. Elle porte sur les **8 epics, 29 user stories et 66 critères d’acceptation** de [`PRODUCT_BACKLOG.md`](../../PRODUCT_BACKLOG.md). Les libellés exacts et textes originaux de chaque story et de chaque AC sont conservés dans les CSV de traçabilité ci-dessous. Les interprétations, risques et recommandations sont distincts du texte source : aucune proposition de ce document ne modifie un AC ni ne vaut décision d’autorité, lancement de sprint, réalisation ou acceptation produit.

Sources de comparaison :
- [`SPRINT_ROADMAP.md`](../../SPRINT_ROADMAP.md) : séquencement proposé R01–R14, uniquement indicatif.
- [`AC-IMPLEMENTATION-CROSSWALK.csv`](../AC-IMPLEMENTATION-CROSSWALK.csv) et [`STORY_STATUS_REGISTER.csv`](../../STORY_STATUS_REGISTER.csv) : exigences, plans de vérification, statuts et références historiques rapportés.
- Archives `Blueprint/Sprints/Sprint-01` à `Sprint-12` et pièces historiques citées dans les matrices : indications de contribution potentielle, jamais preuve d’acceptation par leur simple existence.

## Livrables détaillés

1. [`EPIC-ANALYSIS.md`](EPIC-ANALYSIS.md) — objectif canonique, domaine, acteurs, capacités, dépendances, chevauchements et risques de découpage pour chaque epic.
2. [`USER-STORY-ANALYSIS.csv`](USER-STORY-ANALYSIS.csv) — 29 lignes, une par story, avec **identifiant et intitulé exacts**, acteur et formulation originale, besoin/valeur, AC associés, dépendances fonctionnelles/techniques, indices historiques, ambiguïtés/recommandations et statuts disponibles.
3. [`AC-ANALYSIS.csv`](AC-ANALYSIS.csv) — 66 lignes, une par AC, avec **ID et critère exacts**, story/epic, exigences et références prévues, contribution historique rapportée, catégories analytiques, risques et vérifications automatisées, manuelles, d’intégration et visuelles pertinentes.

Les CSV sont UTF-8 et peuvent être filtrés par `US_ID`, `AC_ID` ou `Epic_ID`. Les colonnes `Historical_*` distinguent explicitement des pistes de couverture non assimilables à une acceptation.

## Lecture de l’écosystème — constats transversaux

- **Les epics décrivent un écosystème de service, pas uniquement un logiciel.** Les autorisations, désignations de responsables, seuils de service, flux de données, support, conformité et décision de budget/export exigent des décisions et preuves opérationnelles. Le code ne peut les rendre vraies par défaut.
- **Le périmètre et l’autorité sont des portes amont.** US-001/002/003 conditionnent de façon transversale l’identité, les mutations, les droits et tout traitement réel. Une application simplement nommée n’est pas une cible inventoriée et mandatée.
- **Séparer les résultats de sécurité voisins.** Authentification (US-004/006), autorisation ressource (US-007), facteur/MFA (US-005), fraîcheur (US-009), session locale/logout (US-008), récupération (US-010/011) et retrait/mesure (US-013/014/015) ne sont pas interchangeables. Les tests et les états de preuve doivent préserver ces frontières.
- **Les inconnues sont des résultats explicites.** Le backlog refuse à juste titre de fabriquer seuils, profils, SLA, couverture légale, coûts, responsables ou canaux. La valeur « INCONNU/BLOCKED » peut être la conclusion correcte; elle ne satisfait toutefois pas automatiquement une porte avant service réel.
- **Une démonstration locale ne prouve pas un contrôle de service.** Les références S04/S05/S06 concernent selon les cas des modèles, doubles, laboratoire ou tests locaux; l’état doit être requalifié au commit, à l’environnement et à la cible concernés. Il faut distinguer test de logique, intégration réelle, exercice opérationnel, inspection ergonomique et acceptation formelle.
- **Le registre est plus précis à l’échelle AC que les récits de story.** Les implémentations partielles sont des références de baseline au niveau AC; les colonnes de statut dans l’analyse story consolident les valeurs observées dans le registre, et non une nouvelle certification de story.

## Découpage fonctionnel — frontières à préserver

1. **EPIC-01 — Qualifier avant d’agir.** Distinguer inventaire de surface, mandat de mutation et identité/enrôlement; ces capacités forment une fondation commune, mais nécessitent des preuves et propriétaires distincts.
2. **EPIC-02 — Authentifier n’est pas autoriser.** Clarifier le profil d’authentification avant l’intégration complète, puis valider séparément le protocole OIDC et la décision à chaque ressource. Ne pas rendre le JWT/API obligatoire si l’architecture retenue est BFF/session.
3. **EPIC-03 — Session locale n’est pas session fédérée.** Décomposer la preuve de rotation/cookie, CSRF, invalidation locale et communication sur les autres RP. Établir une politique de fraîcheur distincte du simple MFA.
4. **EPIC-04 — Reprise ordinaire et secours ne sont pas équivalents.** La récupération double contrôle et le retrait du facteur perdu forment un workflow possible, mais ont résultats indépendants. Le compte d’urgence reste conditionnel à une analyse de risque formelle.
5. **EPIC-05 — Mutation, propagation et mesure ont des verdicts différents.** Suspension, révocation par cible, constat d’accès résiduel et administration de rôles ne doivent pas être regroupés en un unique « logout réussi ».
6. **EPIC-06 — Epic le plus hétérogène.** Le journal et le fail-closed sont des contrôles transversaux; sauvegarde/restauration et dépendances sont techniques; incidents, relais, BIA et objectifs sont principalement humains/organisationnels. Conserver l’epic tout en planifiant des incréments et responsables différents. US-029 est un contrôle permanent de la chaîne logicielle, non une tâche ponctuelle de fin de projet.
7. **EPIC-07 — Conformité, minimisation, accessibilité et poste partagé sont liés mais non substituables.** Une revue documentaire ne démontre ni parcours accessible, ni minimisation effective, ni isolation de session sur navigateur.
8. **EPIC-08 — Réversibilité et économie comme portes de décision.** Export limité, migration/ré-enrôlement et comparaison TCO nécessitent des preuves de fournisseurs et de responsables; un export de fichier ou une feuille de calcul ne vaut pas sortie validée ni budget approuvé.

## Ambiguïtés prioritaires à arbitrer avant spécification détaillée

Les recommandations restent proposées; elles ne changent pas les AC.

- **Autorités et définitions :** propriétaire et approbateur de cible; source d’identité; approbation valable; séparation humaine; preuve indépendante; définition d’une fonction critique et d’un objet hors périmètre.
- **Profils/protocoles :** matrice de risque→authentificateur→action→fraîcheur; profil OIDC par cible; portée de l’échec sûr; gestion des sessions, claims et niveaux d’assurance.
- **Portée d’observation :** cibles et chemins exhaustifs; définition de la réussite de retrait; horloges, t0–t4, cadence et seuils; seuils de service/BIA. Les noms de cibles du laboratoire S06 sont circonstanciels et ne sont pas une couverture produit universelle.
- **Workflow humain :** réception et échec de notification; escalade si aucun owner n’est défini; opérateur/suppléant, canal, horaires et disponibilité; procédure d’incident et d’accès d’urgence.
- **Données et inclusion :** finalités, catégories, destinations, rétention, rôle compétent et flux minimum de demandes; interface effectivement livrée, appareils et technologies d’assistance retenues.
- **Sortie et chaîne logicielle :** autorité/format d’export, mapping/ré-enrôlement; hypothèses et sources de coût datées; définition de vulnérabilité bloquante, cadence de veille, exception et approbateur.

## Incohérences et tensions à ne pas « corriger » silencieusement

1. **US-004 et US-006 — dépendance apparente circulaire.** Le profil/politique est prérequis à l’intégration de l’IdP; la story d’authentification complète dépend aussi du flux fédéré. Recommandation : définir un contrat minimal de profil comme entrée, intégrer OIDC, puis vérifier le parcours complet; ne pas faire dépendre une story complète de l’autre dans les deux sens.
2. **US-006 — protocole cible conditionnel.** Les preuves de prototype mentionnent un profil OIDC, tandis que le contexte permet un autre profil si OIDC n’est pas confirmé. Décider par cible avant d’écrire le test intégré; ne pas généraliser le résultat labo.
3. **US-010/US-016 — double contrôle.** Deux comptes peuvent correspondre à une seule personne. Vérifier l’attribution réelle et la séparation exigée par la politique; ne pas inférer deux personnes d’identifiants distincts.
4. **US-011 — notification nominale.** L’AC couvre l’échec du canal, mais ne formule pas explicitement l’acceptation d’une notification effectivement envoyée/reçue. Soumettre un AC complémentaire à décision, sans modifier celui existant.
5. **US-014/US-015 — observer n’est pas corriger.** Les AC peuvent réussir à caractériser une fenêtre pendant laquelle un ancien droit fonctionne toujours. Décider si le produit doit mesurer seulement, imposer une borne métier ou également invalider; ne pas traiter la mesure comme un résultat de conformité.
6. **US-019 — contrôle vs verdict de preuve.** Le refus sûr est un résultat comportemental; « jamais compté comme PASS » est une règle de lecture du rapport. Les conserver mais évaluer séparément comportement et statut BLOCKED/INCONNU.
7. **US-024 — transfert sans exposition.** Le texte doit préciser quelles données, si aucune, accompagnent le transfert au responsable lorsqu’identité/périmètre ne sont pas vérifiés. À arbitrer avec le responsable compétent.
8. **US-029 — critères de blocage ouverts.** « Élément bloquant », veille, fraîcheur, couverture transitive et exception autorisée nécessitent politique, cadence, source et approbateur avant de rendre un gate CI opérable.
9. **Règle historique vs règle générale.** Les contraintes explicitement propres à S06 et les chemins de laboratoire sont des détails de scénario, pas des exigences universelles du produit. Les notes de tests proposées les isolent de l’acceptation cible.

## Méthode de vérification des AC

La classification de chaque AC est multi-étiquette : interaction/parcours, métier/contrôle, validation/échec sûr, autorisation/gouvernance, technique/sécurité et qualité non fonctionnelle/preuve documentaire. Ce sont des angles complémentaires, non une taxonomie exclusive. Les colonnes de vérification indiquent des combinaisons :

- automatiser les invariants d’état, cas négatifs, non-mutation, validation de protocole et régression là où le résultat est déterministe;
- compléter par intégration réelle quand un AC affirme une frontière IdP, API, navigateur ou fournisseur;
- garder une revue manuelle d’autorité, de preuve, d’hypothèses et de documents pour les décisions qui ne sont pas des fonctions du code;
- vérifier visuellement/ergonomiquement les écrans, états, erreurs et messages, et mener des essais clavier/technologie d’assistance sur l’interface réelle;
- pour les scénarios de production ou de personnes, exécuter des exercices contrôlés, avec plan de restauration, autorisation et données fictives lorsque l’AC le permet.

Un même AC peut nécessiter ces formes ensemble. Un test planifié, un test sur doubles, un compte-rendu historique ou la présence d’un fichier n’est pas en soi un PASS, une preuve d’exécution dans le présent checkout, ni une acceptation.

## Contrôle de couverture

- Epics : **8** (EPIC-01 à EPIC-08), tous décrits dans `EPIC-ANALYSIS.md`.
- Stories : **29** (US-001 à US-029, sans trous), une ligne par ID dans `USER-STORY-ANALYSIS.csv`.
- AC : **66**, une ligne et un identifiant unique par critère dans `AC-ANALYSIS.csv`.
- Le texte de chaque story/AC et son ID ont été comparés au backlog canonique; aucune story/AC n’a été omise ou réécrite.
- Aucun test produit n’a été lancé : la tâche est l’analyse Phase 1; les recommandations de vérification ne sont pas des résultats de test.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Dossier de livrables d’une phase du plan directeur; le README de phase décrit les questions, les résultats attendus et les limites de cette étape.

### Fichiers présents
#### [`AC-ANALYSIS.csv`](AC-ANALYSIS.csv)

Analyse tabulaire, une ligne par élément étudié, destinée à comparer besoins, liens, risques et pistes de vérification sans réécrire la source canonique. Le fichier contient 66 lignes de données et ses clés de lecture incluent `AC_ID`, `Epic_ID`, `US_ID`. Colonnes principales : `AC_ID`, `Epic_ID`, `Epic_intitule`, `US_ID`, `Intitule_US_exact`, `Critere_acceptation_exact`, `Interpretation_du_comportement_verifie`, `Categories_analytiques`….

#### [`EPIC-ANALYSIS.md`](EPIC-ANALYSIS.md)

Document de référence intitulé **Analyse des huit epics**. Il expose notamment : « Objectif canonique : ne protéger et ne gérer que des identités, applications, chemins et opérations dont les responsabilités et l'autorisation sont établies. » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`USER-STORY-ANALYSIS.csv`](USER-STORY-ANALYSIS.csv)

Analyse tabulaire, une ligne par élément étudié, destinée à comparer besoins, liens, risques et pistes de vérification sans réécrire la source canonique. Le fichier contient 29 lignes de données et ses clés de lecture incluent `US_ID`, `Epic_ID`. Colonnes principales : `US_ID`, `Intitule_exact`, `Epic_ID`, `Epic_intitule_exact`, `Acteur_exact`, `User_Story_exacte`, `Besoin_analyse`, `Valeur_utilisateur`….

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

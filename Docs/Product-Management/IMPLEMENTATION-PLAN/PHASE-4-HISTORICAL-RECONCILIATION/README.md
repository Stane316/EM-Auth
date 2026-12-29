# Phase 4 — Réconciliation des anciens sprints
[← Remonter au dossier parent — IMPLEMENTATION PLAN](../README.md)

## Objet et règle de conservation

Cette phase relie l’historique S01–S12 à la nouvelle organisation `IMP-01`…`IMP-10` sans faire des anciens sprints le plan principal et sans déplacer/supprimer leurs dossiers. Les anciens identifiants restent des références d’audit. La nouvelle planification future se lit d’abord par IMP; un Rxx proposé n’est associé que pour l’action résiduelle identifiée.

Les décisions sont prises élément par élément, pas par nom de sprint. `Conserver` signifie garder la source/preuve et respecter sa portée, **pas** rejouer aveuglément ou déclarer un AC satisfait. `Réaffecter` et `Scinder` transportent uniquement les travaux utiles vers la capacité responsable. `Fusionner` regroupe les bilans/activités redondants dans une clôture IMP. `Remplacer` change un conteneur de travail devenu trop large, sans effacer son archive. `Réviser` remet à jour une proposition, un gate ou ses hypothèses.

## Livrables

- [`HISTORICAL-TO-IMP-CROSSWALK.csv`](HISTORICAL-TO-IMP-CROSSWALK.csv) — **64 lignes**, une par ancien élément recensé : ancien sprint, phase/sous-phase, objectif historique, travail/état observé, preuve, CF/US/AC de référence, IMP, sprint éventuel, décision argumentée, partie récupérable, partie manquante, corrections, décision de reprise/validation, tests et sources.
- [`HISTORICAL-SOURCES-INDEX.md`](HISTORICAL-SOURCES-INDEX.md) — index avec liens aux sous-phases, prompts, livrables et audits archivés. Les anciens fichiers restent dans `Blueprint/Sprints/`.
- [`PARTIAL-WORK-RECOVERY.md`](PARTIAL-WORK-RECOVERY.md) — détail du traitement des réalisations S03–S06, limites de leur preuve, ce qui reste et quels retests ou intégrations sont nécessaires.
- [`DECISIONS-AND-COVERAGE.md`](DECISIONS-AND-COVERAGE.md) — synthèse des décisions, compte de couverture et justification des éléments non marqués « déjà satisfait » ou « abandonné ».

Nouvelles fiches et affectations des capacités : [`Phase 3 — IMP-01 à IMP-10`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-FICHES.md), [`crosswalk capacité→IMP`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/CAPABILITY-IMPLEMENTATION-CROSSWALK.csv), [`crosswalk AC→IMP`](../PHASE-3-IMPLEMENTATION-REORGANIZATION/AC-IMPLEMENTATION-CROSSWALK.csv).

## Périmètre historique couvert

La matrice reprend les 64 unités de l’audit précédent : **58 sous-phases planifiées** S01–S12, plus l’addendum S02.5, les événements S05.6–S05.8 et les snapshots S06.8 et S06-POINT-AVANCEMENT. Aucun ancien élément n’est ignoré. Les snapshots/corrections ne sont pas requalifiés en sous-sprints.

Les colonnes `User_Stories_exactes_concernees` et `AC_IDs_concernes` donnent le périmètre de rattachement, pas un résultat d’acceptation. La matrice indique séparément `Statut_AC_pour_cette_ligne`. Les statuts d’acceptation de référence demeurent ceux du registre canonique.

## Décisions de réconciliation

| Décision principale | Nombre | Usage dans la proposition |
|---|---:|---|
| Conserver | 12 | Documents, modules/tests/modèles, corrections ou snapshots utiles gardés à leur portée historique. |
| Réaffecter | 17 | Besoin ou test réutilisable déplacé vers l’IMP/Rxx propriétaire. |
| Fusionner | 8 | Bilans/transferts historiques intégrés à la clôture d’une IMP ou au point d’intégration, plutôt que nouveaux sprints. |
| Scinder | 16 | Ancien travail multithème redistribué entre IMP distinctes sans détruire l’ancien dossier. |
| Réviser | 10 | Préparation, règles Forge, ou gates G3/G4/G5 à reconfirmer et conditionner. |
| Remplacer | 1 | S09 MVP « fourre-tout » remplacé comme structure principale par clôtures IMP puis revue J2 intégrée. |
| Déjà satisfait | 0 | Aucun AC produit accepté; présence de code/doc ou test rapporté ne justifie pas cette décision. |
| Abandonner | 0 | Aucun besoin/backlog n’a été supprimé. Les plans non retenus comme exécution sont préservés ou réaffectés; pas de preuve qu’ils sont sans justification historique. |

## Principes anti-duplication

- **S03 :** conserver le banc et les lockfiles; mesurer le delta et compléter le cycle US-029 sous IMP-02. Ne pas reconstruire le banc ni compter son test T-10 skip comme PASS.
- **S04 :** réutiliser le BFF/OIDC, session locale, CSRF, authz et tests existants sous IMP-04; qualifier les routes/IdP cible et combler seulement les écarts. `/api/notes` reste synthétique.
- **S05 :** réutiliser les modules MFA/WebAuthn et tests de logique; scinder identité/admin, action/récupération et expérience/accessibilité dans IMP-03/05/07. Revalider les preuves au niveau demandé; ne pas répéter des tests logiques déjà verts sans changement.
- **S06 :** réutiliser les modèles de cycle de vie; séparer unité/double, intégration IdP/RP, mesures par cible et contrôle humain. Le precheck live bloqué n’est pas reprogrammé sans mandat, target, seuil/protocole et rollback.
- **S08/S11 :** fusionner la stratégie/exercices de restauration et séparer réponse/support (IMP-08) de continuité/objectifs (IMP-09); aucune répétition d’un exercice identique.
- **S09 :** garder les cas E2E utiles, les répartir par IMP et réserver J2 à l’intégration transversale après les sorties partielles; aucun nouveau sprint fourre-tout.
- **S10/S11/S12 :** préserver J3/G3, G4, G5 comme portes optionnelles et autorisées; ce ne sont pas des capacités, des sprints de base ni des résultats à annoncer.

## Portée de cette réconciliation

L’audit historique de référence liste le statut documentaire des fichiers et tests, notamment les résultats Phase 7 rapportés et les écarts de dates S06. La matrice ne réauthentifie pas chaque capture ou résultat de test. Les suites applicatives n’ont pas été rejouées dans Phase 4; une référence historique est citée comme telle et une reprise locale ou cible réelle est prescrite uniquement lorsqu’elle est justifiée par l’AC/la cible.

Aucun test produit ni opération de sprint n’a été exécuté pour cette Phase 4. Cette phase ne met à jour aucun AC ni statut du `STORY_STATUS_REGISTER.csv` et ne donne aucune autorisation d’activation, d’achat, d’intégration client, de test réel, de pilote ou de gate G3/G4/G5.

<!-- AUTO-CARTOGRAPHIE:DEBUT -->
## Cartographie locale du dossier

Dossier de livrables d’une phase du plan directeur; le README de phase décrit les questions, les résultats attendus et les limites de cette étape.

### Fichiers présents
#### [`DECISIONS-AND-COVERAGE.md`](DECISIONS-AND-COVERAGE.md)

Document de référence intitulé **Décisions et contrôle de couverture Phase 4**. Il expose notamment : « La matrice HISTORICAL-TO-IMP-CROSSWALK.csv contient exactement les 64 IDs de HISTORICAL-RECONCILIATION.csv : 58 sous-phases planifiées (S01–S12) et 6 compléments (S02.5, S05.6–S05.8, S06.8, S06-POINT-AVANCEMENT). Les décisions primaires totalisent 64 : » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`HISTORICAL-SOURCES-INDEX.md`](HISTORICAL-SOURCES-INDEX.md)

Document de référence intitulé **Index de continuité documentaire — anciens sprints**. Il expose notamment : « Tous les dossiers historiques demeurent à leur emplacement d’origine. Cet index ajoute des liens; aucun fichier ancien n’est déplacé, renommé ou supprimé. La matrice [HISTORICAL-TO-IMP-CROSSWALK.csv](HISTORICAL-TO-IMP-CROSSWALK.csv) donne le rattachement détaillé à IMP/capacité/US/AC et la décision. » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

#### [`HISTORICAL-TO-IMP-CROSSWALK.csv`](HISTORICAL-TO-IMP-CROSSWALK.csv)

Relie des identifiants d’une source à leurs destinations (AC, capacités, implémentations, sprints, sous-phases ou parcours) afin de vérifier la couverture et conserver la provenance. Le fichier contient 64 lignes de données et ses clés de lecture incluent `Element_historique_ID`. Colonnes principales : `Element_historique_ID`, `Ancien_sprint`, `Ancienne_phase_sous_phase`, `Fonctionnalite_ou_objectif_vise`, `Travail_reellement_effectue_ou_etat_observe`, `Niveau_de_preuve_historique`, `Capacites_fonctionnelles_correspondantes`, `User_Stories_exactes_concernees`….

#### [`PARTIAL-WORK-RECOVERY.md`](PARTIAL-WORK-RECOVERY.md)

Document de référence intitulé **Reprise des travaux partiellement réalisés**. Il expose notamment : « Ne pas repartir de zéro et ne pas classer une story « terminée » à partir d’un module, test de modèle, rapport ancien ou sous-sprint décrit comme exécuté. Pour une future IMP : » Utilisez-le pour comprendre ce sujet et ses décisions; si une source canonique ou un registre est désigné dans le document, celui-ci reste subordonné à cette source.

**Comment utiliser cette carte :** le texte décrit le rôle documentaire des fichiers, pas leur preuve de fraîcheur ou d’acceptation. Suivre les liens vers la source canonique indiquée dans le document; respecter les statuts, prérequis et autorisations propres au dossier.

<!-- AUTO-CARTOGRAPHIE:FIN -->

# Phase 6 — Workflow durable de suivi par user story

**Version :** 1.0 — proposition de fonctionnement, 2026-11-03 UTC

**Statut :** système de suivi initialisé; aucun nouveau sprint n’est déclaré actif par ce document.

**Périmètre :** préparation, exécution et bilan de chaque sprint sur les 29 US et 66 AC du backlog.

## 1. Référentiels et source de vérité

| Élément | Rôle | À modifier quand… |
|---|---|---|
| [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md) | Source normative des US, personas, AC, priorités recommandées, dépendances et historique des changements. Les IDs sont stables. | Besoin, AC, priorité ou dépendance sont changés après décision; consigner le motif/date et ne pas effacer l’ancien sens. |
| [`STORY_STATUS_REGISTER.csv`](STORY_STATUS_REGISTER.csv) | État opérationnel **courant par AC** : sprint proposé, état d’implémentation US, verdict le plus récent, résultat, preuve et acceptation de la story. Une ligne par AC. | À chaque démarrage, essai, changement qui invalide une preuve, blocage, décision ou clôture de sprint. |
| Fiche de vérification AC | Dossier d’essai détaillé qui explique une ligne CSV : préconditions, commandes, attendu, observé, niveau, pièce et limites. | Chaque contrôle individuel ou retest. |
| Fiche de démarrage de sprint | Périmètre, plan, dépendances, tâches, tests, préconditions et critères de fin convenus avant le travail. | Avant tout sprint réellement lancé. |
| Bilan de sprint | Ce qui était prévu, exécuté, accepté/refusé, reporté, prouvé et l’effet sur le plan. | À la fermeture ou suspension du sprint. |
| [`SPRINT_ROADMAP.md`](SPRINT_ROADMAP.md) | Séquence proposée R01–R14 et décision de pilotage. Ce n’est ni une liste d’exécution ni un statut courant. | Une priorité ou un ordre est arbitré; ne pas réécrire l’historique d’un sprint clos. |

La Phase 4 `ACCEPTANCE_REGISTER.csv` reste une photographie de preuves/observations historiques et documentaires; elle n’est pas le registre de sprint actif. Les références d’un fichier de test ou d’un commit ne sont pas des résultats. Le registre Phase 6 distingue les observations historiques de la vérification actuelle par AC.

## 2. Vocabulaire et statuts séparés

Ne pas utiliser un unique « statut story » pour confondre code, tests, dépendances et acceptation. L’implémentation est suivie au niveau US; le résultat de test, au niveau AC; l’acceptation, au niveau story.

### 2.1 Cycle d’un sprint

| Statut | Sens / passage autorisé |
|---|---|
| `PROPOSÉ` | Figure dans la roadmap; pas encore sélectionné. |
| `PRÊT` | Fiche de démarrage complétée, scope/AC relus, tâches et préconditions confirmées; le statut ne vaut pas autorisation d’accès réel ou de dépense. |
| `ACTIF` | Début explicite, fenêtre/décision et branche de travail consignées. |
| `CLOS` | Bilan créé, registre mis à jour pour chaque AC, report/risque décidé et pièces référencées. `CLOS` ne signifie pas que toutes les stories sont acceptées. |
| `SUSPENDU` | Travail arrêté par blocage, risque, autorisation ou décision; motif, propriétaire et condition de reprise enregistrés. |
| `ANNULÉ` | Sprint abandonné par décision; garder sa fiche et les éléments réalisés, ne pas réutiliser son ID. |

Un sprint non sélectionné reste `PROPOSÉ`; ne pas le convertir en `ACTIF` parce qu’il existe un répertoire ou un plan historique.

### 2.2 État d’implémentation (US)

- `NON COMMENCÉE` — aucune tâche de réalisation n’a commencé dans le scope actuel.
- `EN COURS` — une ou plusieurs tâches sont en travail, résultat non complet.
- `PARTIELLEMENT IMPLÉMENTÉE` — comportement ou composants présents mais portée/AC incomplets.
- `IMPLÉMENTÉE — À VÉRIFIER` — implémentation du scope visé annoncée complète, tests/revue d’acceptation non achevés.
- `BLOQUÉE` — prérequis empêche le travail; renseigner raison, personne/système attendu et condition de reprise.
- `REMPLACÉE` / `ABANDONNÉE` — état de cycle de vie uniquement, justifié dans l’historique; l’ID et l’ancienne définition sont conservés.

La liste des composants présents en Phase 4 est un baseline, pas un statut automatique d’un sprint ultérieur.

### 2.3 Verdict de vérification (AC individuel)

| Verdict | Règle d’emploi |
|---|---|
| `NON EXÉCUTÉ` | Aucun essai actuel associé précisément à cet AC n’est enregistré. Peut coexister avec une preuve historique décrite dans sa colonne distincte. |
| `BLOCKED` | Essai empêché avant verdict par autorisation, prérequis, cible ou service indisponible. Nommer le blocage; aucun PASS/ÉCHEC produit n’en découle. |
| `INCONNU` | L’essai a eu lieu ou une observation existe, mais ne permet pas de trancher (cible silencieuse, borne inconnue, horloge, preuve insuffisante). |
| `ÉCHEC` | Essai valide, autorisé et pertinent : comportement observé contredit l’AC. Joindre le résultat; ne pas étiqueter une panne de l’environnement comme défaut fonctionnel. |
| `PASS — niveau D/U/H/I/B/O` | Le scénario défini a satisfait l’AC au niveau indiqué. Le PASS est lié à la version/configuration et peut devenir `À REJOUER` après changement. Il n’accepte pas à lui seul la story. |
| `À REJOUER` | Une preuve antérieure est potentiellement invalidée par un changement de code, config, dépendance, cible ou AC. Garder l’ancien résultat comme historique et préciser la raison du retest. |
| `NON APPLICABLE — motivé` | L’autorité compétente confirme que l’AC ne s’applique pas au périmètre; justification, risque, contrôle équivalent le cas échéant et approbateur obligatoires. Ne pas utiliser pour masquer un blocage. |

Niveaux : `D` documentaire/table-top; `U` unitaire/double/modèle; `H` service HTTP local réellement exécuté; `I` intégration réelle à un composant de laboratoire autorisé; `B` navigateur/appareil; `O` exercice opérationnel avec rôles/ressources effectivement désignés. Nommer les simulations et doubles. Un niveau supérieur n’est exigé que si l’AC/le risque le requiert; pas de preuve d’intégration inférée depuis U.

À l’ouverture du registre Phase 6, les 66 lignes portent `NON EXÉCUTÉ` **au niveau d’un essai actuel relié AC→résultat→version**. Les preuves antérieures, y compris les suites S04/S05 et modèles S06, sont conservées dans `Historical_Evidence_*`; cela ne dit pas qu’aucun test n’a jamais été exécuté.

### 2.4 Acceptation de story

Valeurs de `Acceptance_Status` : `NON ACCEPTÉE`, `CANDIDATE À REVUE`, `ACCEPTÉE`. La clôture partielle d’un sprint ne donne jamais `ACCEPTÉE`.

Une story ne passe à `CANDIDATE À REVUE` que si chaque AC applicable a une décision, les preuves attendues sont liées à la même version de l’implémentation, les vérifications manuelles requises sont faites et les documents sont à jour. Un seul AC `NON EXÉCUTÉ`, `BLOCKED`, `INCONNU`, `ÉCHEC` ou `À REJOUER` maintient l’US non acceptée. Un `NON APPLICABLE — motivé` exige la décision et le contrôle compensatoire requis.

Seul le décideur/propriétaire habilité confirme `ACCEPTÉE` avec nom/rôle, date, version, périmètre et preuve. Ne jamais déduire l’acceptation d’un commit, d’un test vert, d’une démonstration, du pourcentage de tâches ou d’une décision de l’agent. Les exceptions sont explicites, datées, justifiées, limitées, approuvées par l’autorité qui porte le risque et accompagnées d’une revue/échéance; aucune exception ne transforme un AC échoué en PASS.

### 2.5 Definition of Done — story

Une story n’est **prête à être proposée à l’acceptation** que lorsque toutes les conditions suivantes sont satisfaites ou qu’une exception de non-applicabilité explicite a été approuvée selon 2.4 :

- tous ses AC canoniques sont recensés; chaque AC applicable a un verdict et un scénario lié à la version livrée;
- les contrôles automatisés et manuels prévus sont exécutés au niveau dicté par l’AC et le risque; résultats, échecs, skips et blocages sont fidèlement rapportés;
- aucune assertion n’a été supprimée, affaiblie ou ignorée pour obtenir un PASS; tout échec fonctionnel reste visible et empêche l’acceptation;
- les changements passent revue technique adaptée, sont cohérents avec les conventions du dépôt, et ne laissent pas de régression connue non arbitrée;
- les contrats, configuration, documentation utilisateur/exploitation et contrôles de sécurité concernés sont mis à jour; les secrets et données personnelles ne sont pas inclus dans les preuves;
- dépendances, limites de couverture, actions restantes et risques sont déclarés; les preuves sont reproductibles ou leurs limites sont explicites;
- le registre courant et les fiches AC sont à jour, les versions/commits correspondent et la décision finale reste distincte.

Un sprint peut être terminé sans qu’une story satisfasse ce DoD; alors l’US reste ouverte ou bloquée, les AC restants demeurent dans le backlog, et le bilan explique le report. « Implémentée — à vérifier » n’est pas terminé.

## 3. Préparer un sprint — avant de démarrer

1. Sélectionner un objectif utilisateur/priorité selon valeur, risque et dépendances; ne pas remplir artificiellement la capacité.
2. Réviser la story et chaque AC : ambiguïtés, acteur, déclencheur, attendu, exclusions, niveau de preuve et politique nécessaire. Si un changement est important, proposer une modification versionnée du backlog avant de développer.
3. Vérifier dépendances sortantes et entrantes, en utilisant l’ordre acyclique validé en Phase 5; marquer celles qui sont à revalider, résolues, en attente ou bloquantes. Un travail d’investigation technique peut être pris en sprint avec question et limite claires.
4. Décomposer en tâches techniques estimées par l’équipe, prérequis, responsable, résultat attendu et liens vers AC. Les tâches ne remplacent pas les AC.
5. Préparer les cas positifs et négatifs, commandes, données fictives, attendu, niveau de test et preuve à conserver. Écrire les tests exécutables avant toute nouvelle fonctionnalité/configuration lorsqu’applicable; conserver un refus sûr déjà passant.
6. Vérifier environnement, versions, accès et mandat pour chaque opération. Une fiche prête n’autorise pas une cible réelle, une panne, une dépense, un compte ou une donnée personnelle.
7. Compléter `SPRINT_START_TEMPLATE.md`; faire apparaître les stories et AC explicitement engagés, la capacité réelle confirmée, la définition de fin et les décisions en suspens. Passer à `PRÊT`, puis `ACTIF` seulement après le feu vert de démarrage requis.

Les propositions Phase 5 soulèvent trois dépendances historiquement circulaires (US-004/006, US-014/015, US-002/017); leurs liens ont été clarifiés dans le backlog v0.2. Si une nouvelle analyse contredit ce graphe, consigner le cycle et recommander une correction avant de déclarer le sprint prêt.

## 4. Pendant le sprint — tenir un état réel

- Mettre à jour le registre le jour de l’événement : changement d’état, test, résultat, dépendance, preuve, blocage ou décision. Renseigner la date/heure UTC ou le fuseau explicite pour toute mise à jour, la source/date du statut d’implémentation, l’identité de la version testée, et un lien relatif stable dans le dépôt. Une date inconnue reste vide et est indiquée comme non attestée, jamais devinée.
- Une modification de code après un PASS marque les AC dépendants `À REJOUER` si l’impact n’est pas écarté par une analyse documentée. Ne pas écraser l’ancien résultat : déplacer le lien de preuve précédente dans l’historique/notes.
- Enregistrer chaque résultat séparément : `pass`, `fail`, `skip`, `blocked`, durée si utile, commande exacte, niveau et limite. `skip` n’est pas PASS; suite verte avec skips n’accepte pas les cas skippés.
- Respecter les conventions réellement configurées (Node ESM et `node:test` pour les tests existants); ne pas inventer de lint/format gate absent. Garder code/tests/docs cohérents et exécuter les contrôles adaptés.
- En cas de dépendance empêchée, passer le cas concerné `BLOCKED`, annoncer qui/quoi manque, choisir un autre travail prêt si cela ne déforme pas l’objectif, et faire arbitrer le report si la valeur ou le risque change.
- Mise à jour avant fin de sprint : état de chaque US, état des AC, dépendances et preuves; pas de pourcentage approximatif sans dénominateur explicite.

## 5. Bilan de sprint et progression mesurable

À la fin, compléter `SPRINT_REVIEW_TEMPLATE.md`, joindre les fiches AC, puis mettre à jour le registre. Le bilan contient objectif initial, stories prévues/réalisées/acceptées/partielles/non terminées, AC satisfaits et non satisfaits, tests/résultats, preuves, difficultés et solution, travaux reportés, dépendances restantes, risques/décisions, impacts de roadmap et date/version.

### Mesures à publier

- `US prévues`, `US commencées`, `US acceptées`, `US partielles`, `US ouvertes/bloquées` — toujours des comptes, avec IDs et motif.
- `AC du scope`: compte par verdict et niveau, par exemple PASS-U, PASS-I, ÉCHEC, BLOCKED, INCONNU, NON EXÉCUTÉ, À REJOUER; ne pas additionner des niveaux différents en « conformité ».
- `Travaux ajoutés/reportés` : changements de scope vs plan initial, avec décision/date; distinguer changement de priorité et travail seulement découvert.
- `Résultats de test`: nombre pass/fail/skip/blocked et commande/version; un nombre de tests ne remplace pas le décompte d’AC acceptés.
- `Dépendances`: résolues, ouvertes, bloquantes et décideur/propriétaire attendu.
- `Preuves`: liens du dépôt et niveau; preuve historique séparée d’une exécution du sprint.

Ne pas mesurer le progrès par lignes de code, commits, tâches cochées ou jours consommés seuls. Le progrès produit démontré est le nombre d’US formellement acceptées selon la règle ci-dessus, complété par le niveau de vérification et les AC encore ouverts. Une story non terminée reste dans le backlog avec ses IDs.

## 6. Mise à jour et historique du backlog

- IDs `US-xxx` et `AC-USxxx-yy` sont immuables et jamais réutilisés, même après abandon ou remplacement.
- Ne jamais supprimer une story terminée. Pour un besoin remplacé, marquer l’ancienne comme `REMPLACÉE`, garder ses AC/preuves, pointer vers la nouvelle et enregistrer une note de changement. `ABANDONNÉE` exige la raison et l’autorité.
- Une reformulation éditoriale sans changement de comportement peut garder l’ID avec date/motif. Tout changement d’acteur, de comportement, de sécurité, de portée, de priorité ou d’attendu est une modification importante : réviser l’AC, relire les preuves déjà acquises, noter l’ancien et le nouveau sens, et annoncer les tests à rejouer. Créer un nouvel AC si l’ancien doit rester traçable; ne pas le réutiliser pour un autre résultat.
- Tout nouveau besoin reçoit une nouvelle US/AC, l’Epic, source/REQ, priorité proposée, dépendances, test attendu et statut; pas d’ID temporaire qui diverge entre fichiers.
- Les modifications importantes sont consignées dans l’historique du backlog et le bilan de sprint qui les propose. Les priorités MUST restent des recommandations jusqu’à arbitrage; l’agent décide seul des moyens techniques ordinaires qui ne changent ni besoin ni risque.
- Après modification, lancer `node scripts/phase3/Check-ProductDocs.mjs` et `node scripts/phase6/Check-StoryTracking.mjs`; réparer les erreurs de liens/IDs avant le bilan.

## 7. Système de décision

L’agent tranche les choix techniques ordinaires, réversibles et à faible impact, dans les conventions et décisions déjà approuvées : structure interne des tâches, tests unitaires, refactor non visible, ordre de résolution des petites tâches, outils déjà présents, corrections sans changement d’AC ni de politique. Il consigne ces choix quand ils affectent l’architecture, la preuve ou un sprint suivant.

Présenter une recommandation argumentée au propriétaire avant de figer : changement de priorité ou périmètre/AC; architecture/contrat d’identité; facteur de sécurité ou affaiblissement/refus; exception au risque; dépendance externe ou achat; traitement réel, accès client/tiers, secret, opération destructive ou déploiement; contrat, données, calendrier ou engagement financier; franchissement G1–G5; abandon/remplacement d’US. Présenter options, valeur, risque, coût/dépendances, réversibilité et choix recommandé. L’agent ne signe pas au nom d’un responsable métier/juridique.

Une incertitude technique investigable ne bloque pas tout le plan : créer une tâche de découverte bornée avec question, méthode non destructive, critères de résultat, temps/risque à confirmer et décision de sortie. Les autorisations d’exécution demeurent requises pour les ressources réelles.

## 8. État d’ouverture du système

Le registre initial contient une ligne pour chacune des 66 AC du backlog, avec les 29 stories, priorités, sprint proposé Phase 5, critères, dépendances, statut d’implémentation de baseline et références historiques Phase 4. Toutes les décisions d’acceptation sont `NON ACCEPTÉE`. Tous les verdicts courants commencent `NON EXÉCUTÉ` au sens d’une exécution/observation indépendante, datée et reliée à cet AC; les historiques restent séparés. Les propriétaires et dates de vérification sont laissés vides plutôt que fabriqués. Aucun sprint n’est créé ou déclaré actif par la Phase 6.

**Contrôle de mise à jour :** exécuter `node scripts/phase6/Check-StoryTracking.mjs` après une modification du registre. Le contrôle vérifie les 29 US, les 66 AC, l’unicité des lignes, les statuts et la complétude des décisions ACCEPTÉE; il ne teste ni le produit ni la qualité de la preuve.

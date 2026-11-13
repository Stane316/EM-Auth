# 10 — Plan séquentiel d’implémentation de la remédiation documentaire

## 1. Objet et statut

Ce document transforme le plan d’audit `09-PLAN-DE-REMEDIATION.md` en phases de travail ordonnées, avec livrables et critères de sortie. L’utilisateur a donné son feu vert à la remédiation et demandé ce plan avant son démarrage. **Le présent document est le plan; aucune réécriture des documents audités n’a encore commencé.** Après sa présentation, l’exécution se fera par phase, avec un contrôle, un commit et un push sur la branche active à chaque jalon validé.

La remédiation vise d’abord les onze documents de `Retro-documentation/` (README et 00–09) et les annexes nécessaires à leur traçabilité. Les sources primaires sont des références en lecture seule : aucune modification à leurs contenus, au code, à la configuration ou aux dépendances n’est prévue dans ce plan. Les liens historiques cassés seront traités par une table de correspondance dans l’audit/la documentation, pas par une réécriture des sources primaires. Une modification de ces sources exigerait un accord distinct.

## 2. Principes d’exécution

- Garder chaque affirmation liée à une source identifiable : fichier, section/page/cas de test et, si pertinent, SHA de commit et chemin touché.
- Qualifier systématiquement les statuts : **PRÉVU, CONÇU, IMPLÉMENTÉ, TESTÉ, VALIDÉ, SIMULÉ, BLOCKED, INCONNU, NON EXÉCUTÉ, FUTUR**. Une simulation ne prouve pas une opération humaine ou de production.
- Ne jamais compléter par inférence les dates litigieuses, l’ascendance des branches, les décisions manquantes ou les résultats non observés. En l’absence de clarification, conserver **INCONNU/BLOCKED** et avancer uniquement sur les sections non dépendantes.
- Expliquer les technologies à un lectorat non-développeur sans sacrifier la précision : besoin, rôle, flux, fichiers/fonctions, preuve, limites et vocabulaire au point d’usage.
- Aucun démarrage de S07; aucune affirmation de disponibilité ou conformité en production; aucune démonstration réelle, installation, test ou lancement de service sans mandat et environnement explicitement autorisés.
- Préserver les documents source et leurs pièces; ne pas déplacer, supprimer ou écraser de fichier existant.
- À chaque jalon : vérifier les changements limités au périmètre, valider liens et références, faire un commit explicite sur `arena/b6e9d1a0-em-auth`, pousser immédiatement vers `origin/arena/b6e9d1a0-em-auth`, puis vérifier que SHA local et distant concordent. Pas de commit non poussé; si le push échoue, s’arrêter et signaler l’écart sans commencer le jalon suivant.

## 3. Phases séquentielles

### Phase 0 — Cadrage et verrou de provenance

**But :** établir une base documentaire stable avant toute réécriture.

**Actions :**
1. Figer le snapshot de référence (HEAD et ref distante, fichiers de rétro-documentation, sources primaires) avec un manifeste d’empreintes et un inventaire des versions consultées.
2. Demander ou consigner les réponses du propriétaire sur deux inconnues P0 : (a) dates déclarées du 4–12 novembre 2026 face à la date de référence du 3 novembre; (b) relation attendue entre la branche de travail et `main`/les refs observées.
3. Si aucune réponse n’est disponible, annoter les dates comme déclarées/non vérifiées et la relation d’ascendance comme non réconciliée; ne pas fabriquer de chronologie ou de parent Git.
4. Confirmer le périmètre de rédaction : les onze documents `Retro-documentation/` sont la cible; les sources de sprint restent intactes.

**Livrables :** fiche de décisions P0 (réponses ou `INCONNU`), manifeste de versions/empreintes et registre des réserves.

**Critère de sortie :** chaque décision dépendante d’une réponse est soit résolue et sourcée, soit explicitement marquée `INCONNU/BLOCKED`; le périmètre et le snapshot sont traçables. Les tâches non dépendantes peuvent continuer sans effacer ces réserves.

### Phase 1 — Référentiel de sources et matrice de traçabilité

**But :** construire la base vérifiable qui guidera la prose.

**Actions :**
1. Reprendre l’inventaire S01–S06 et les 32 unités sous-sprint/addendum repérées; pour chaque unité relever objectif, critères/portes, séquence, livrable, preuve, correction, statut et transmission.
2. Relier les faits déterminants aux commits et chemins observés, sans prétendre à une revue exhaustive ligne par ligne des commits non examinés.
3. Établir une table de liens historiques : cible citée, présence dans le checkout, candidat éventuel sous `Blueprint/Documentation/`, différence de version connue et décision de substitution (`CONFIRMÉE`, `INCONNUE`, `ABSENTE`, `HORS DÉPÔT`). Ne pas assimiler deux documents uniquement par leur titre.
4. Établir une matrice des preuves et statuts : résultat déclaré, preuve disponible, environnement, niveau réel/simulé et limite.

**Livrables :** matrice source→sous-sprint→document→commit/preuve; table des liens/cibles à réconcilier; registre des faits qui ne peuvent pas être affirmés.

**Critère de sortie :** toute unité recensée a une destination documentaire ou une lacune explicitement justifiée; aucun lien de source ambigu n’est remplacé en silence.

### Phase 2 — Réécriture pédagogique et historique des sprints S01–S03

**But :** produire le récit didactique du cadrage, des contraintes et du banc synthétique.

**Actions :**
1. Réviser le guide général et les fiches S01–S03 à partir de la matrice de Phase 1, en montrant l’ordre des sous-sprints, décisions et changements de statut.
2. Pour les phases de préparation machine et S03, expliquer les préconditions, diagnostics, décision du port PostgreSQL 5433 et incidents/corrections PG18 et T-10, en distinguant les faits de poste des résultats de sandbox.
3. Ajouter à chaque fiche une rubrique « Ce que je peux dire au directeur » (langage clair, sans promesse) et « Ce que je dois absolument comprendre » (concepts, code/test/preuve et limites).
4. Décrire les tests-first en présentant l’état initial, correction, rejeu et statut de chaque catégorie, seulement lorsque les pièces l’établissent.

**Livrables :** guide 00 et fiches S01–S03 révisés; renvois explicites vers les pièces justificatives.

**Critère de sortie :** les trois fiches suivent le format pédagogique commun; aucune simulation ou précondition bloquée n’est présentée comme fonctionnalité validée.

### Phase 3 — Réécriture pédagogique et technique des sprints S04–S06

**But :** documenter clairement l’intégration OIDC/BFF, MFA/WebAuthn, les essais, les corrections et l’état S06.

**Actions :**
1. Décrire les changements significatifs S04 par étapes : contrat, test-first, correction du faux rouge/précondition, intégration et évolution des déclencheurs CI; faire la différence entre tests avec doubles, intégration locale et CI réellement exécutée.
2. Décrire S05 comme une progression de contrat→tests rouges→implémentation→rejeu→rectifications de preuve; distinguer cérémonie WebAuthn, simulation de rôles et absence de preuve d’indépendance humaine.
3. Décrire S06 sans le déclarer réalisé : contrat/tests-first, préconditions, `BLOCKED`, modules d’implémentation absents et mesures non exécutées.
4. Ajouter les deux rubriques pédagogiques obligatoires à chaque fiche et des explications locales des concepts (OIDC, PKCE, cookies/CSRF, WebAuthn, UV, révocation, sessions/jetons).

**Livrables :** fiches S04–S06 révisées et matrice de preuves mise à jour.

**Critère de sortie :** statut de chaque preuve et frontière simulation/réalité sont compréhensibles pour un décideur et vérifiables par un lecteur technique; les non-résultats restent visibles.

### Phase 4 — Maquette, état fonctionnel, roadmap et démonstration

**But :** rendre les documents de vision et de présentation exacts et réellement exploitables.

**Actions :**
1. Faire le mapping des 22 vues de `code.html` : vue/événement, comportement simulé, exigence ou objectif associé, route/module réellement présent ou absent, preuve et formulation sûre en démonstration.
2. Distinguer dans le document d’état ce qui est conçu, implémenté, testé, bloqué, non exécuté et futur; ne pas extrapoler du laboratoire vers la production.
3. Relier les étapes de roadmap aux exigences, portes, dépendances, livrables observables, statut (proposé/approuvé/inconnu) et décideur; ne pas inventer de dates.
4. Réécrire le guide de démonstration comme runbook : prérequis, commandes/routes et résultats attendus uniquement s’ils sont vérifiés par une preuve disponible; sinon marquer `NON TESTÉ` et proposer un parcours statique de repli. Une validation live reste hors périmètre sans mandat séparé.

**Livrables :** 07–09 révisés, mapping des vues, matrice roadmap/exigences et runbook avec niveaux de vérification.

**Critère de sortie :** aucune vue simulée n’est décrite comme route applicative; le runbook permet de distinguer explicitement procédure vérifiée et procédure à valider.

### Phase 5 — Consolidation, contrôle croisé et correction des références

**But :** assurer l’uniformité et la navigabilité de l’ensemble.

**Actions :**
1. Contrôler les 11 documents ensemble : vocabulaire, dates, noms de versions, états, chiffres, séquence des phases et renvois.
2. Vérifier automatiquement les liens relatifs au sein de la rétro-documentation et manuellement les renvois vers sources/candidats historiques; garder les absences/non-équivalences explicites.
3. Vérifier que chaque conclusion importante apparaît dans la matrice et renvoie à une preuve primaire; relever les conclusions sans preuve comme questions ouvertes.
4. Vérifier qu’aucun fichier primaire, code, configuration, dépendance ou preuve source n’a été modifié.

**Livrables :** version consolidée, liste de vérification signée par le contrôle interne et registre des questions non résolues.

**Critère de sortie :** aucun lien interne cassé; aucune contradiction introduite; toutes les réserves restent traçables et aucune affirmation ne dépasse son niveau de preuve.

### Phase 6 — Second audit indépendant et clôture

**But :** vérifier les corrections contre les exigences initiales, sans présumer qu’une réécriture est conforme.

**Actions :**
1. Repasser la grille d’audit initiale sur l’ensemble des onze documents et annexes.
2. Contrôler la couverture sous-sprint, la fidélité aux sources, les deux rubriques pédagogiques, le mapping maquette, la roadmap, le runbook et la cohérence des statuts.
3. Produire un rapport de second contrôle avec écarts résiduels classés, décisions P0 restantes et recommandations explicites.
4. Présenter le résultat; tout défaut résiduel demeure ouvert au lieu d’être masqué par une note globale.

**Livrables :** rapport de second audit, matrice de conformité finale et décision de clôture documentaire.

**Critère de sortie :** chaque critère est marqué conforme/partiel/non conforme/non vérifiable avec sa preuve; les inconnues ne sont pas transformées en conformité.

## 4. Rythme des commits et synchronisation

- Un commit documentaire par phase terminée et contrôlée, sur la branche active `arena/b6e9d1a0-em-auth` uniquement.
- Chaque commit est poussé immédiatement vers `origin/arena/b6e9d1a0-em-auth`; après push, comparer les SHA local/distant et vérifier l’état Git avant le jalon suivant.
- Si la validation échoue, corriger dans la même phase avant commit; si le push échoue ou si un changement externe apparaît, suspendre les phases et signaler l’écart.
- Les fichiers de sources primaires sont exclus des commits de remédiation sauf s’ils sont déjà versionnés comme références; leur contenu ne sera pas édité. Les éléments documentaires audités seront ajoutés/versionnés sans altérer leur contenu afin que l’audit et les corrections aient des sources présentes dans la branche.

## 5. Portée exclue et autorisations distinctes

Ce plan couvre la correction documentaire et son second audit. Sont exclus : S07, toute fonctionnalité, code, configuration, dépendance, infrastructure, données utilisateur, validation en production, achat/compte externe, et rejeu de tests ou de démonstrations sur un poste ou un service. Si une conclusion dépend d’une action de cette liste, la documentation la marque `NON EXÉCUTÉ` ou `BLOCKED` jusqu’à autorisation explicite distincte.

**État à la publication initiale de ce plan :** le plan venait d’être préparé; les phases de correction n’étaient alors pas commencées. Cette phrase est un instantané historique, pas l’état actuel.

**Suivi documentaire ultérieur :** les phases 1–6 ont depuis produit les matrices 11–12, la rétro-documentation 00–09 et le mapping 22 vues, puis les contrôles 13–16. La Phase 0 a consigné les inconnues de provenance sans les résoudre : dates et lignée Git restent P0 ouvertes. La Phase 6 a terminé le second contrôle, mais recommande de différer la clôture finale. Aucun travail fonctionnel/live n’a été lancé. Voir [17 — inventaire et bilan des phases](17-INVENTAIRE-ET-BILAN-PHASES-DOCUMENTAIRES.md) pour l’état et les emplacements détaillés.

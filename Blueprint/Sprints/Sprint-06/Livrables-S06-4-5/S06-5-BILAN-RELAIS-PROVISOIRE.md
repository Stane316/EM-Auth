# S06.5 — Bilan et relais provisoire vers S07

**Statut : INCOMPLET — S06.4 BLOCKED, aucun bilan de mesure final.**
**Date de session faisant autorité : 2026-11-03 (UTC).**
**Périmètre :** uniquement les mandats, artefacts, tests et résultats effectivement disponibles ; aucune exécution technique nouvelle.

> Ce document clôt la passe documentaire demandée, pas le sprint S06. Les dossiers de planification existants sont préservés. Aucune mesure absente n'est comblée par une hypothèse.

## 1. Mandat et portée

- Le dossier S06-1 documente un mandat de laboratoire synthétique, réseau local, données fictives, aucune dépense, arrêt non destructif ; il indiquait initialement suspension IdP, révocation et rejeu comme non couverts.
- L'utilisateur a depuis explicitement confirmé une **extension G2 limitée** : compte fictif dédié, suspension réversible, retrait de rôle, sessions BFF, access/refresh tokens et API locale de laboratoire.
- Périmètre confirmé : localhost seulement, comptes fictifs, sans cible réelle/tiers/production. Les comptes S05 et l'admin restent intouchables.
- **Panne provoquée non autorisée** dans cette extension. Aucune n'a été simulée.
- Tests-first S06-3 présents comme fichiers dans le workspace. L'artefact de rouge initial se déclare capturé le **2026-11-09**, date postérieure à la date de session faisant autorité (**2026-11-03**) : sa cohérence temporelle n'est pas établie dans cette passe. Les compteurs inscrits dans cet artefact ne sont donc pas validés ici comme résultats effectifs.

## 2. État effectif de S06.4

Le précontrôle est consigné dans [`S06-4-PRECHECK-BLOCKED.txt`](S06-4-PRECHECK-BLOCKED.txt). L'exécution réelle est **BLOCKED** :

| Précondition / composant | Observation | Verdict |
|---|---|---|
| G2 pour le périmètre limité demandé | Extension confirmée par l'utilisateur ; panne non autorisée | **COUVERT, périmètre limité** |
| Tests-first | Suite S06-3 présente ; artefact de rouge horodaté dans le futur par rapport à la date faisant autorité | **INCOHÉRENCE À RÉCONCILIER** |
| Node | v22.22.3 | **PRÉSENT** |
| Dépendances applicatives (`app/node_modules`) | absentes | **BLOCKED** pour les essais nécessitant l'application |
| Docker / Podman | absents | **BLOCKED** pour le banc décrit |
| PostgreSQL `127.0.0.1:5433` | aucun service en écoute | **NON DISPONIBLE** |
| Keycloak `127.0.0.1:8080` | aucun service en écoute | **NON DISPONIBLE** |
| API/BFF candidate `127.0.0.1:3000` / `:3001` | aucun service en écoute | **NON DISPONIBLE** |
| Modules `app/lib/lifecycle/*` attendus | absents | comportement non implémenté, aucun test rejoué |
| Compte `revoke-target.lab` et état du volume | non vérifiables dans cet environnement | **INCONNU** |

La vérification des ports et outils est une **inspection en lecture seule** ; elle n'a pas lancé de requête applicative. Aucun paquet n'a été installé : le prérequis réseau autorise localhost seulement et ne permet pas de présumer l'accès à un registre npm externe.

### Actions réellement effectuées

- Lecture de `README.md`, `SS-06-4-ESSAIS-SYNTHETIQUES.md` et `SS-06-5-BILAN-TRANSITION.md`.
- Vérification du texte de mandat S06-1, des décisions Q1–Q5, des fichiers test-first et du précontrôle runtime (outils, ports, dépendances, modules).
- Confirmation de portée G2 limitée par l'utilisateur.

### Actions non effectuées

Aucun test applicatif ; aucun `npm ci` ; aucun changement de code/configuration ; aucun compte créé ou suspendu ; aucun rôle retiré ; aucun appel à l'IdP ou à l'API ; aucune session, cookie ou valeur de jeton manipulée ; aucune panne provoquée ; aucun service démarré ou arrêté ; aucun volume modifié ; aucune mesure t0–t4.

## 3. Mesures et verdicts — uniquement ce qui est établi

| Cible / dispositif | Dernière acceptation | Premier refus stable | Cadence / horloge / incertitude | Résultat |
|---|---|---|---|---|
| C1 — session BFF | aucune observation S06.4 | aucune observation | aucune mesure ; aucune horloge comparée | **INCONNU** |
| C3 — IdP | aucune observation S06.4 | aucune observation | Keycloak absent ; aucun polling | **INCONNU** |
| C4 — API de test `/api/notes` (conséquence de C1, non indépendante) | aucune observation | aucune observation | API non démarrée ; aucun appel | **INCONNU** |
| C2 — access / refresh tokens | aucun jeton de laboratoire observé | aucun refus observé | aucun jeton manipulé | **INCONNU** |
| Répliques / cache (C6 selon le contrat candidat) | aucune | aucune | aucun composant disponible ou observé | **INCONNU / NON COUVERT** |
| Panne / état indisponible | aucune | aucune | essai non autorisé et non effectué | **NON EXÉCUTÉ** |

**t0–t4 : aucune mesure effectuée.** Les repères, cadence de 5 s et plafond présents dans le contrat candidat sont des paramètres documentaires, pas des observations. Aucun délai, fenêtre résiduelle, seuil de laboratoire ou réussite n'est rapporté. Aucun seuil métier n'étant fixé (Q4), toute conclusion d'acceptation métier reste **INCONNUE**.

Les doubles et assertions préparés en S06-3 ne constituent pas une preuve d'API réellement exécutée. Leur résultat archivé est soumis à l'anomalie chronologique décrite ci-dessus et n'est pas repris comme mesure effective.

## 4. Écarts et risques ouverts

| Écart / risque | État vérifié | Suite sans présumer de résolution |
|---|---|---|
| G2 initialement incomplet | Extension limitée maintenant confirmée ; panne exclue | Ne pas étendre à d'autres cibles ou aux pannes sans mandat distinct |
| Banc non disponible dans la session | Docker/Podman absents ; ports de labo fermés | Exécuter seulement dans l'environnement local autorisé et rendre des preuves expurgées |
| Preuve test-first à date future | Incohérence entre horodatage de l'artefact et date de session faisant autorité | Réconcilier la date ; si nécessaire, rejouer la suite initiale dans un environnement valide avant tout comportement |
| Modules lifecycle absents | Aucun code S06 correspondant | Pas de correction dans cette passe : tests et préconditions non valides pour une intégration réelle |
| Retrait de rôle avec session/jeton existant | aucun essai effectif | résultat non établi ; conserver l'écart attendu et ne pas le masquer |
| Refresh token / session IdP-BFF | aucun essai effectif | comportement et fenêtre résiduelle **INCONNUS** |
| API réelle de laboratoire | non démarrée | aucun PASS de non-régression réelle |
| Caches, répliques, horloges distribuées | non observés | INCONNU, sans couverture revendiquée |
| Seuils d'acceptation métier | aucun accord documenté | **EN ATTENTE / INCONNU**, pas de SLO inventé |

Aucun risque n'est déclaré accepté. Aucun compte ou secret réel n'a été observé dans les actions de cette passe ; aucune preuve réseau ou applicative n'a été produite.

## 5. Besoins futurs à transmettre à S07 — non réalisés

Ces éléments sont des **pistes de durcissement/CI**, pas des travaux accomplis ni un dossier S07 :

1. **Durcissement de révocation** : déterminer, par cible, le mécanisme futur de réévaluation des rôles, d'invalidation des sessions et de traitement des jetons autonomes ; étudier introspection, révocation refresh et back-channel sans les déclarer disponibles.
2. **Gestion des caches / répliques** : inventaire et stratégie de réconciliation uniquement si ces composants sont ajoutés et autorisés ; actuellement aucun n'est démontré.
3. **CI** : prévoir l'exécution des suites S04/S05/S06, la distinction des tests unitaires et de l'API de laboratoire réellement démarrée, et une classification explicite PASS/FAIL/INCONNU/BLOCKED/SKIP.
4. **Sécurité CI** : examiner ultérieurement le scan de secrets, l'audit des dépendances, la protection des fichiers de preuve et des journaux, les règles de rétention et les contrôles de branches réellement disponibles.
5. **Critères d'acceptation** : soumettre toute proposition de seuil par cible à une décision métier documentée avant de la traiter comme critère ; ne pas convertir la fenêtre de mesure en seuil.
6. **Mesurabilité** : définir la qualité des horodatages, cadence, marge d'échantillonnage et synchronisation d'horloge avant une future mesure réelle.

**Aucun répertoire détaillé S07 n'a été créé. S07 n'est ni lancé ni déclaré réalisé.** Toute approbation future demeure **EN ATTENTE** tant qu'elle n'est pas documentée.

## 6. Décision de relais

- **06.4 : BLOCKED**, sans mesure réelle et sans comportement implémenté dans cette passe.
- **06.5 : bilan provisoire seulement**, limité aux éléments observables ci-dessus ; critères de sortie S06 non atteints.
- **S06 n'est pas déclaré clos.** Aucun PASS global, aucune révocation générale, aucune acceptation métier et aucune approbation ne sont revendiqués.
- Reprise nécessaire : réconcilier l'horodatage du test-first, rendre disponible un banc/API réel sur le poste ou dans un environnement autorisé depuis la session, clarifier la voie d'installation des dépendances sous la limite réseau, puis refaire le précontrôle avant toute action. Les mêmes assertions devront être rejouées sans affaiblissement.

## 7. État Git et intégrité de livraison

Le checkout présent est sur `arena/b6e9d1a0-em-auth`, mais son HEAD local est `219b91a` tandis que `origin/arena/b6e9d1a0-em-auth` est à `375e32e` (**51 commits derrière**). De nombreux répertoires du workspace sont non suivis dans ce checkout. Aucun fichier source n'a été modifié et aucun commit/push n'a été tenté ; il faudrait d'abord synchroniser le checkout sans perdre ni écraser les éléments non suivis. Ce document est un livrable local non commité.

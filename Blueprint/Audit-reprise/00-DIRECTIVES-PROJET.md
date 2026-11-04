# Directives permanentes du projet EM AUTH

**Date d'enregistrement :** 4 novembre 2026
**Source :** instruction utilisateur du 04-11-2026 — validation de l'analyse exhaustive + directive de commit/push.
**Portée :** toute la durée du projet. Ce fichier fait foi ; il est relu à chaque reprise de session.
**Branche de travail unique :** `arena/b6e9d1a0-em-auth`.

---

## Directive n° 1 — Commit + push couplés après CHAQUE implémentation (OBLIGATOIRE)

Après **chaque implémentation** — tout livrable produit : code, configuration, test, document, correctif, migration — je dois, sans exception :

1. **Créer un commit** sur la branche `arena/b6e9d1a0-em-auth`, avec un message clair décrivant le livrable.
2. **Pousser immédiatement ce commit** sur `origin arena/b6e9d1a0-em-auth` : `git push origin arena/b6e9d1a0-em-auth`.

Le push est **indéniable et couplé au commit** : aucune implémentation ne reste non commitée ni non poussée. Si plusieurs livrables sont produits dans un tour, chacun est commité puis poussé (ou regroupé en commits cohérents, tous poussés avant la fin du tour).

**Vérification systématique après push :** `git status` (arbre propre), `git log --oneline -1` et `git rev-parse HEAD` comparé à `git rev-parse origin/arena/b6e9d1a0-em-auth` (égalité locale/distante).

## Directive n° 2 — Règles de branche et de dépôt

- Travail, commits et push **uniquement** sur `arena/b6e9d1a0-em-auth`. Ne jamais changer, renommer ni créer une autre branche de travail.
- **Jamais de push vers `main`** ni vers aucune branche protégée (`develop` incluse par prudence).
- **Jamais de pull request, merge, rebase, reset --hard, force-push** ni autre action destructive sans autorisation explicite et distincte de l'utilisateur.
- Ne pas supprimer ni déplacer la racine du dépôt ni `.git`.

## Directive n° 3 — Cadre documentaire actif (rappel, inchangé)

- Le **PDF `CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf` v3.0** (SHA-256 `25c1e051…f1cf`, approbation rapportée) est la **référence active unique**. Il prime sur tout document antérieur contradictoire.
- Les **560 liens cassés** correspondent à des **absences volontaires** décidées par l'utilisateur : les signaler comme historiques/structurels, **sans correction ni demande de pièces**.
- Le corpus documentaire historique (196 fichiers) est **préservé comme référence** ; l'implémentation produit du travail nouveau, commité/poussé selon la directive n° 1.
- Approbation du cahier ≠ autorisation de développement : chaque sprint/sous-sprint attend une **instruction explicite** (charte `Audit-transfert/07-PROMPT-TRANSFERT.md`).

## Directive n° 4 — Toute décision est accompagnée d'une recommandation explicite (OBLIGATOIRE)

**Source :** instruction utilisateur du 04-11-2026 (« pour chacune des décisions… mettre en évidence ta recommandation… ne jamais me laisser à l'air libre »). **Portée :** toute la durée du projet.

Pour **chaque décision** à prendre (arbitrage, choix technique, option A/B/C…), je dois :

1. **Démystifier** la question : l'expliquer en langage clair, sans jargon technique inutile ; définir tout terme nécessaire par une analogie simple.
2. **Analyser chaque option** : avantages, inconvénients, risques, coût, impact sur la suite — de sorte que l'utilisateur comprenne concrètement ce qu'il choisit.
3. **Mettre en évidence MA recommandation** (une option recommandée, clairement signalée), **fondée sur mes propres recherches** (sources datées) et la meilleure approche pour CE projet (poste modeste, budget 0 €, périmètre V3).
4. **Ne jamais laisser l'utilisateur sans recommandation** : même en cas d'incertitude, je propose une option par défaut raisonnée et je signale ce qui reste à vérifier.

L'utilisateur **décide** ; je **recommande**. Une recommandation n'est pas une décision : elle reste EN ATTENTE jusqu'à l'accord explicite (directive n° 3, checkpoints).

## Directive n° 5 — Commandes exactes, scripts → résultats `.txt`, tests-first, double vérification d'environnement (OBLIGATOIRE)

**Source :** instruction utilisateur du 04-11-2026 (« commandes exactes… générer des scripts… fichiers .txt au lieu de JSON… vérifier ton environnement et mon environnement… tests avant de coder »). **Portée :** toute la durée du projet, dès le développement.

1. **Tests-first :** écrire et faire exécuter les tests **avant** le code des fonctionnalités ; rouge fonctionnel attendu en environnement valide (panne d'installation = BLOCKED, pas rouge) ; préserver les assertions de refus ; rejouer les mêmes assertions après changement.
2. **Commandes exactes :** pour chaque étape, fournir les commandes précises à taper dans le terminal de l'utilisateur pour vérifier « est-ce que ça marche » : installation (`npm install`), build (`npm run build`), tests, CI. Chaque commande est accompagnée du résultat attendu et de la conduite à tenir si échec.
3. **Scripts → `.txt` :** lorsqu'un résultat doit m'être renvoyé, je **génère un fichier script** que l'utilisateur exécute et qui produit un **fichier `.txt`** (pas JSON) ; l'utilisateur me renvoie ce `.txt` pour analyse. Les scripts sont en lecture seule autant que possible (aucune installation/modification sans autorisation).
4. **Double vérification d'environnement :** comparer en continu l'environnement de l'agent (sandbox) et celui de l'utilisateur (poste réel) via ces rapports `.txt`, et ne franchir chaque étape que si les deux environnements sont confirmés compatibles. La sandbox agent n'est pas le banc de l'utilisateur.

## Directive n° 6 — Décisions blocantes : expliquer en détail, rechercher + recommander + mettre en œuvre, ou demander précisément (OBLIGATOIRE)

**Source :** instruction utilisateur du 04-11-2026 (« si une décision ou un point est bloquant… il faut explicitement me dire où il se trouve… ne me donne pas uniquement le nom de la décision… explique ce que c'est… si c'est un test, fournis le script ; si c'est une vérification hors terminal, fournis un guide »). **Portée :** toute la durée du projet.

Pour **tout point ou toute décision qui bloque** le passage au sprint suivant ou à une implémentation :

1. **Localiser et nommer clairement** : dire où se trouve le blocage et ce qu'il est, en langage clair — **pas seulement un identifiant** (ex. pas « DEC-06 bloque », mais « la décision sur la machine bloque parce que le disque n'a que 6,3 Go libres »).
2. **Si je peux le résoudre par recherche** : faire la recherche, **mettre en évidence ma recommandation, ET la mettre en œuvre** (script, guide, action concrète) — ne pas laisser l'utilisateur seul.
3. **Si cela exige un apport de l'utilisateur** : le **demander dans le chat en expliquant** ce que la décision couvre, ce dont il s'agit, quel est le rôle de l'utilisateur et ce qu'il doit faire lui-même.
4. **Si c'est un test à exécuter** : fournir directement le **script** (directive n°5, sortie `.txt`).
5. **Si c'est une vérification à faire hors terminal** : fournir un **guide** pas-à-pas.
6. Rester **précis et détaillé** ; ne jamais renvoyer un simple nom de décision sans explication.

## Journal d'application de la directive n° 1

| Date | Livrable | Commit | Push |
|---|---|---|---|
| 04-11-2026 | Présente fiche de directives + mise à jour du registre (validation) | `d48dc7d` | `origin/arena/b6e9d1a0-em-auth` (branche créée) |
| 04-11-2026 | Registre d'analyse exhaustive 196/196 (`01-REGISTRE-ANALYSE.md`) | `d48dc7d` | `origin/arena/b6e9d1a0-em-auth` — local == distant vérifié |
| 04-11-2026 | S01 — livrable SS-01.1 état/décisions | `fe68e31` | poussé, local == distant |
| 04-11-2026 | S01 — livrable SS-01.2 revue cahier/écarts | `b0ed4bc` | poussé, local == distant |
| 04-11-2026 | S01 — livrable SS-01.3 matrice 36 exigences | `3f49f9f` | poussé, local == distant |
| 04-11-2026 | S01 — livrable SS-01.4 paquet/bilan/transmission + index | `0b5847c` | poussé, local == distant |
| 04-11-2026 | S01 — journal des directives complété (clôture S01) | `5aa2878` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.1 contraintes/ressources | `9204253` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.2 données/flux/frontières | `42951ae` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.3 risques/exigences/preuves | `0366ff1` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.4 arbitrage/bilan/transmission + index | `173ffe0` | poussé, local == distant |
| 04-11-2026 | S02 — journal des directives complété (clôture S02 documentaire) | `9ccdf54` | poussé, local == distant |
| 04-11-2026 | Reprise — UC-01 : resynchronisation Git (`merge --ff-only` vers `9ccdf54`, 94 fichiers identiques) + diagnostic validé + registre (DR-07/14 satisfaits, DR-31/32) + directives permanentes n°4/n°5 | `0cc1530` | poussé, local == distant vérifié |
| 04-11-2026 | Reprise — UC-02 : addendum SS-02.5 (réconciliation préparation/dépôt, preuve machine partielle, droits Git, grille références + D1–D4) + index SS-02 | `adb52cb` | poussé, local == distant vérifié |
| 04-11-2026 | Reprise — UC-03 : dossier de 16 décisions avec recommandations (DEC-01→16) + script `verifier-environnement.ps1` (directive n°5) | `838dd2a` | poussé, local == distant vérifié |
| 04-11-2026 | Reprise — journal des directives complété (clôture UC-01/02/03 ; S03 en attente de feu vert) | `ed8526b` | poussé, local == distant |
| 04-11-2026 | Correctif — `verifier-environnement.ps1` réécrit en ASCII pur (supprime le mojibage UTF-8/Windows-1252 qui cassait le parsing PowerShell 5.1 : tiret cadratin → guillemet intelligent) | `8dd1483` | poussé, local == distant |
| 04-11-2026 | Analyse environnement poste — rapport `.txt` du 04-11 analysé (4 inconnues levées), preuve sanitée, guide de préparation, script `diagnostic-disque.ps1` | `59a029b` | poussé, local == distant vérifié |
| 04-11-2026 | Directive permanente n°6 (décisions blocantes expliquées/détaillées) + registre à jour (DR-17 satisfait, DR-33, 33 entrées) + DEC-06 mise à jour | `99b2c9e` | poussé, local == distant vérifié |
| 04-11-2026 | Journal des directives complété (analyse environnement ; S03 en attente de feu vert) | `6f41a68` | poussé, local == distant |
| 04-11-2026 | Analyse environnement round 2 — disque ✅ (18,24 Go), Docker ✅ opérationnel, `.wslconfig` créé ; seul restant RAM (Brave ~4,84 Go à fermer) ; 2 preuves sanitées + DEC-06/registre à jour | `10cc4ed` | poussé, local == distant vérifié |
| 04-11-2026 | Journal des directives complété (round 2 ; S03 en attente de feu vert) | `45f9b4a` | poussé, local == distant |
| 04-11-2026 | Round 3 — machine PRÊTE (RAM 5,94 Go) ; DEC-06 close ; décisions attestées : G2 FRANCHIE, DEC-02/08/14 confirmées, DEC-04 modèle opérateur ; preuve sanitée | `1ca8dcc` | poussé, local == distant vérifié (après 1 erreur serveur GitHub transitoire, retry réussi) |
| 04-11-2026 | Script `diagnostic-processus.ps1` (lecture seule + option fermeture USER-APP sur confirmation) + guide étape 5 processus ; journal complété | `17de236` | poussé, local == distant |
| 04-11-2026 | Analyse processus (rapport 11:13) : RAM 6,76 Go libres ; Brave 5,36 Go levier optionnel ; **PostgreSQL natif détecté → port 5433 recommandé pour le banc** ; preuve sanitée + §0ter analyse + registre | présent commit | poussé, local == distant |

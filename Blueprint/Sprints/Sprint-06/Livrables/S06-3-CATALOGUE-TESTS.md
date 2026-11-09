# S06.3 — Catalogue de tests et résultats initiaux

**Version :** 1.0 · **Date :** 9 novembre 2026 · **Sous-sprint :** [SS-06-3](../SS-06-3-TEST-FIRST.md)
**Nature :** tests exécutables écrits **avant** les comportements. Aucun comportement S06 n'est implémenté.
**Preuve d'exécution :** [S06-3-PREUVE-ROUGE-INITIAL.txt](S06-3-PREUVE-ROUGE-INITIAL.txt)
**Autorisation :** feu vert explicite de l'utilisateur pour 06.3, décisions Q1–Q5 = A.

---

## 1. Vérification du mandat avant écriture

| Opération engagée en 06.3 | Couverte par le mandat ? | Fondement |
|---|---|---|
| Écriture de fixtures et de tests | **OUI** | feu vert explicite « Prompt 06.3 — Tests d'abord » |
| Exécution des tests au niveau **DOUBLES** | **OUI** | le prompt demande de « consigner l'échec attendu du nominal manquant » |
| Rejeu des suites antérieures (non-régression) | **OUI** | lecture/exécution locale, aucune modification d'accès |
| **Désactivation d'un compte, même fictif** | **NON — non effectuée** | relève de 06.4 ; aucun compte créé ni suspendu |
| **Révocation réelle de jeton** | **NON — non effectuée** | relève de 06.4 |
| **Rejeu contre un composant réel** | **NON — non effectué** | relève de 06.4 ; déclaré SKIP/BLOCKED |
| **Provocation d'une panne réelle** | **NON — non effectuée** | aucun mandat de panne ; modélisée par drapeau fictif |

**S01–S05 ne sont pas réputés exécutés.** Les prérequis ont été **re-vérifiés par exécution réelle**
avant d'écrire (§4), et non présumés à partir des dossiers. Les preuves antérieures ne sont citées que
comme artefacts datés du dépôt.

## 2. Alignement sur le plan officiel — deux rectifications assumées

| Point | Constat | Traitement |
|---|---|---|
| Identifiants de scénarios | Le README §9 impose **S06-T01 → T10**. La fiche S06-2 avait introduit **M01 → M06**. | Le catalogue officiel **fait foi**. M01–M06 sont **mappés** dessus (`s06-scenarios.json`, `mappingInverse`), vérifié par `S06-CTR-11`. Aucun scénario du plan n'est remplacé. |
| Repères de mesure | Le README §7 impose **t0, t1, t2, t3, t4**. S06-2 utilisait trois repères nommés autrement. | Le contrat reprend **t0–t4**, vérifié par `S06-CTR-06`. `t3` porte la dernière acceptation **et** le premier refus stable. |

## 3. Scénarios du plan, détaillés et rattachés aux tests

| Scénario | Cibles | Niveau | Tests | Résultat initial |
|---|---|---|---|---|
| **T01** création/suspension mandatées | C3 | DOUBLES | T01a, T01b, T01c, T01d | **ROUGE ×4** — `order.mjs`, `suspension.mjs` absents |
| **T02** nouvelle connexion après suspension | C3 | DOUBLES + RÉEL | T02, T02lim ; NIV-01 | **ROUGE ×2** ; réel **SKIP/BLOCKED** |
| **T03** deux sessions et cibles après retrait | C1, C3, C4 | DOUBLES | T03a–T03d ; T03reel, NIV-04 | **ROUGE ×4** ; réel **SKIP/BLOCKED** |
| **T04** rôle retiré, jeton encore valide **(central)** | C3, C4 | DOUBLES + RÉEL | T04a–T04d, T04reg ; NIV-02 | **ROUGE ×4**, **PASS ×1** (régression S04) ; réel **SKIP** |
| **T05** jeton de renouvellement | C3 | DOUBLES + RÉEL | T05a–T05d ; NIV-03 | **ROUGE ×4** ; réel **SKIP/BLOCKED** |
| **T06** cible ou contrôle d'état indisponible | C1, C3, C4 | DOUBLES | T06a, T06b ; NIV-06 | **ROUGE ×2** ; panne réelle **non autorisée** |
| **T07** déconnexion et poste partagé | C1, C4 | DOUBLES + RÉEL | T07a–T07c, T07reg | **ROUGE ×3**, **PASS ×1** (régression S04) |
| **T08** répliques, cache, événement retardé | C6 | **INCONNU** | T08 ; NIV-05 | **ROUGE ×1** (verdict INCONNU à produire) ; composant **absent** |
| **T09** retrait pendant action en cours | C1, C4 | DOUBLES | T09 | **ROUGE ×1** |
| **T10** non-régression API, journaux, arrêt | C1, C4 | DOUBLES + RÉEL | NEG-01→07, MES-05 ; NIV-02 | **PASS ×7** (refus sûrs déjà effectifs), MES-05 **ROUGE** |

**Protocole de mesure transverse :** MES-01→MES-06 — **ROUGE ×6**, `measure.mjs` absent.
**Préconditions et contrat :** PRE-01→06 et CTR-01→11 — **PASS ×17**, PRE-07 **SKIP**.
**Niveaux de preuve non acquis :** NIV-01→08 — **SKIP ×8**, jamais comptés comme réussite.

## 4. Résultat initial réellement constaté

Commande : `node --test "tests-s06/*.test.mjs"` depuis `app/` — Node **v22.22.3**, linux x64,
moteur de conteneurs **absent**, HEAD `1345656`.

| Suite | Tests | Pass | Fail | Skip | Interprétation |
|---|---:|---:|---:|---:|---|
| **S06 (nouvelle)** | **67** | **26** | **31** | **10** | **rouge fonctionnel attendu** |
| S04 `app/tests` | 22 | 20 | 0 | 2 | non-régression **identique** à la base |
| S05 `app/tests-s05` | 51 | 45 | 0 | 6 | non-régression **identique** à la base |
| Banc `bench/tests` | 17 | 16 | 0 | 1 | non-régression **identique** à la base |

**Attribution des 31 rouges — tous le même motif, aucun crash :**

| Module attendu en 06.4 | Rouges |
|---|---:|
| `app/lib/lifecycle/measure.mjs` | 12 |
| `app/lib/lifecycle/revocation.mjs` | 8 |
| `app/lib/lifecycle/withdrawal.mjs` | 5 |
| `app/lib/lifecycle/order.mjs` | 3 |
| `app/lib/lifecycle/suspension.mjs` | 3 |
| **Total** | **31** |

**Contrôle de validité du rouge :** occurrences de `MODULE_NOT_FOUND`, `Cannot find module`,
`SyntaxError`, `ReferenceError`, `TypeError` = **0**. Le chargeur `load-s06.mjs` retourne `null` quand un
module est absent, si bien que l'échec vient d'une **assertion de comportement manquant** et non d'une
panne de harness. **L'environnement est donc valide et le rouge est interprétable.**

## 5. Distinction des niveaux de preuve

| Niveau | Ce qui est fait ici | Ce qui n'est pas fait |
|---|---|---|
| **DOUBLES** | 67 tests en mémoire, sessions et jetons **fictifs** ; jetons réduits à des **descripteurs** (`kind`, `exp`, `fictif`), aucune valeur de jeton | — |
| **RÉEL de laboratoire** | tests **préparés** et déclarés SKIP avec motif | IdP, API exécutée, BFF réel : **BLOCKED**, aucun composant démarré, aucune opération autorisée en 06.3 |
| **INCONNU** | T08, horloges multiples, acceptation métier | répliques et cache **absents du dépôt** ; aucun seuil client convenu |

**Un double ne remplace pas une API réellement exécutée.** Aucun résultat de double n'est présenté
comme preuve de comportement d'un composant réel.

## 6. Cas négatifs déjà passants — conservés, non affaiblis

Sept refus sûrs issus du code S04 **passent déjà** et sont conservés tels quels : session absente,
session non authentifiée, rôle requis absent, ressource inconnue, action inconnue, jeton CSRF absent ou
erroné, attributs de cookie et rotation d'identifiant. **Aucune sécurité n'a été désactivée pour
fabriquer un rouge artificiel.** Deux tests de régression supplémentaires (`T04reg`, `T07reg`) vérifient
que le refus par défaut et le profil de cookie restent effectifs.

## 7. Correction de test légitime — motivée et retestée

`S06-PRE-02` échouait à sa première exécution. **Cause : défaut de mon assertion**, pas du comportement.
Elle cherchait les mots interdits dans tout le JSON sérialisé, ce qui déclenchait un faux positif sur
`champsInterditsDansPreuves` — la liste utile des noms de champs à expurger.

**Correctif :** remplacement par un **parcours des clés d'objets** et une recherche de **valeurs** de
forme JWT ou de clé privée. L'assertion est **plus stricte** : elle ne peut plus être contournée par un
simple renommage, et elle ne dépend plus de la présence de mots dans une liste documentaire.
**Aucune assertion supprimée ni affaiblie.** Retest effectué : `00` + `01` → **17 pass, 0 fail, 1 skip**.
La correction est tracée en commentaire dans le fichier de test.

## 8. Transmission à 06.4

**Prêt :** contrat candidat, catalogue T01–T10 mappé, 67 tests exécutables, chargeur tolerant à
l'absence de module, protocole t0–t4 verrouillé, expurgation exigée, niveaux de preuve séparés.

**À faire en 06.4, sous mandat :** implémenter les cinq modules `app/lib/lifecycle/`, créer le compte
`revoke-target.lab`, exécuter les essais sur composants réels, puis **rejouer les mêmes assertions
sans affaiblissement**. Le rouge de T04 doit se transformer en **écart mesuré et publié**, pas en
correctif appliqué pendant la mesure.

**Non transmis comme acquis :** aucune mesure, aucun délai, aucun seuil, aucune acceptation métier,
aucune révocation observée, aucune approbation.

## 9. Contrôles effectués, limites, risques

**Contrôles :** lecture du README et de SS-06-3 ; vérification du mandat opération par opération ;
`npm ci` puis **base de non-régression mesurée avant écriture** ; contrôle syntaxique des 10 fichiers ;
exécution réelle de la suite et attribution des 31 rouges ; recherche de crash (**0**) ; rejeu des
trois suites antérieures ; scan de secrets sur la preuve (**aucun**) ; vérification des liens.

**Limites :** sandbox sans moteur de conteneurs ni navigateur — aucun composant réel démarré ; les
codes de décision du contrat sont **candidats**, non approuvés comme libellés ; aucun compte créé ;
aucune suspension, révocation, rejeu réel ni panne provoquée ; T08 et l'acceptation métier restent
INCONNUS.

**Risques :** interpréter un rouge de double comme preuve sur composant réel ; convertir le plafond
d'observation en seuil implicite ; « corriger » T04 pendant la mesure et détruire la preuve ; compter un
SKIP comme réussite ; confondre BLOCKED et INCONNU. Chacun est verrouillé par un test dédié.

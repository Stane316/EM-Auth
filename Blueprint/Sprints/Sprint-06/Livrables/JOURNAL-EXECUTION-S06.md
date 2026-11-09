# Journal d'exécution — Sprint 06

**Objet :** cycle de vie des accès, retrait des droits, révocation et mesure par cible.
**Périmètre autorisé :** laboratoire synthétique, réseau local, données fictives, aucune dépense, arrêt
non destructif. **Ni pilote, ni G3+, ni production.** Travaux sur la **logique** ; interface non engagée.

---

### 08-11-2026 — S06.1 ouverture documentaire

- Autorisation de poursuite reçue après la validation navigateur déclarée de S05.
- [S06-1](S06-1-FICHE-MANDAT-PREREQUIS.md) rendue : portée du mandat, acquis réels S04/S05 sans
  extrapolation, **inventaire des cibles sourcé dans le code avec numéros de ligne**, prérequis, règles
  d'arrêt, **cinq décisions bloquantes Q1–Q5** avec recommandation explicite.
- **Constat structurant** : `canAccess()` décide sur `session.roles`, instantané pris à la connexion ;
  une révocation côté IdP ne se propage pas tant que la session BFF vit. `/api/notes` n'est donc **pas**
  une cible indépendante. `/auth/logout` ne révoque rien côté IdP. Aucun code de révocation
  (RFC 7009, back-channel, introspection) n'existe dans le dépôt.
- **Aucune implémentation, aucun essai.** Planification `Sprint-06/` préexistante laissée intacte.
  **Arrêt** en attente des décisions.

### 09-11-2026 — Décisions Q1–Q5 actées ; S06.2 contrat de mesure rendu

- **Réponse explicite de l'utilisateur** : « pour chacune de tes questions, je choisis la proposition A ».
  **Q1 A, Q2 A, Q3 A, Q4 A, Q5 A** actées et transcrites dans [S06-2](S06-2-DECISIONS-CONTRAT-MESURE.md).
- **Cibles** : C1 session BFF et C3 IdP mesurées ; C4 `/api/notes` traitée comme **conséquence observée**.
- **Compte dédié** `revoke-target.lab` spécifié : fictif, rôles `reader`/`writer`, aucune habilitation de
  récupération, aucun facteur, `enabled=false` **réversible**. **Non créé à ce jour.** Les 5 comptes S05
  et l'admin ne sont jamais touchés.
- **Révocation** : refresh token révoqué + session BFF supprimée ; **fenêtre résiduelle des jetons
  d'accès à mesurer**. Pas de back-channel logout à ce stade.
- **Aucun seuil a priori** (Q4). **Cible non observée = INCONNU**, jamais réussie (Q5). La fenêtre
  d'observation est explicitement un **paramètre de protocole**, non un critère d'acceptation.
- **Six scénarios M01–M06** rattachés aux REQ-13-11/12/13/18/19, dont **M02 comme scénario central** :
  son résultat attendu est un **écart architectural à publier**, pas une réussite à obtenir.
- **Réserve amont** : la cérémonie WebAuthn de S05 est **BLOCKED**
  ([S05-7](../../Sprint-05/Livrables/S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md)). Elle **ne conditionne pas**
  les mesures S06, qui portent sur sessions, rôles et jetons issus de S04 (prouvé 22/22). Elle ne peut
  pas être refermée par un travail de S06.
- **Aucun code, aucun test, aucun essai, aucune mesure, aucun compte créé.**
- **Checkpoint : arrêt.** En attente de l'**autorisation d'engager 06.3** (tests d'abord). Silence ≠ accord.

### 09-11-2026 (suite) — Bilan d'étape rendu sur demande ; arrêt explicite de S06

- **Consigne de l'opérateur** : « fais-moi un bilan du sprint 06 déjà entamé, **ne poursuis pas encore le
  sprint 06** avant que je ne t'aie donné mon feu vert ».
- **Bilan d'étape rendu** : [S06-POINT-AVANCEMENT](S06-POINT-AVANCEMENT.md). Il ne s'agit **pas** du
  livrable 06.5 : les sous-sprints **06.3, 06.4 et 06.5 restent NON ENGAGÉS**.
- **État vérifié dans le dépôt** : **0 fichier de code S06**, **0 test S06**, compte `revoke-target.lab`
  **absent des fixtures**, **0 mesure**, **0 essai**. Planification `Sprint-06/` intacte.
- **Comptage énoncé avec sa méthode** : **2 des 5 sous-sprints** disposent d'un livrable, **tous deux
  documentaires**. **Aucun pourcentage** n'est avancé : les sous-sprints restants portent
  l'implémentation, les essais et les mesures.
- **Réserve amont levée** : la cérémonie WebAuthn de S05 est **réussie et capturée**
  ([S05-8](../../Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md)) — `ENROL_OK`, `UV obtenue : true`,
  compteur 0 → 1, aucune boîte système. Deux captures S05 restent attendues ; elles ne bloquent pas S06.
- **Aucune action technique.** Aucun test, aucun code, aucun essai, aucune mesure, aucun compte créé.
- **Checkpoint : arrêt strict.** Reprise de **06.3** subordonnée à un **feu vert explicite**. Silence ≠ accord.

### 09-11-2026 (06.3) — Tests d'abord : 67 tests écrits, rouge initial constaté et archivé

- **Feu vert explicite reçu** pour « Prompt 06.3 — Tests d'abord ». **Mandat vérifié opération par opération** avant écriture : écriture de tests et exécution au niveau DOUBLES couvertes ; désactivation, révocation réelle, rejeu réel et panne réelle **non couverts et non effectués** (06.4).
- **Lecture imposée effectuée** : `README.md` du sprint puis `SS-06-3-TEST-FIRST.md`. Documents de planification **préservés** — aucun modifié, déplacé ni supprimé.
- **S01–S05 non réputés exécutés** : base de non-régression **mesurée avant écriture** (`npm ci`, puis S04 22/20/0/2, S05 51/45/0/6, banc 17/16/0/1). Aucune présomption à partir des dossiers.
- **Deux rectifications d'alignement** : le plan officiel impose **S06-T01→T10** (les M01→M06 de S06-2 sont **mappés**, non substitués) et **t0–t4** (repris dans le contrat). Vérifiées par `S06-CTR-11` et `S06-CTR-06`.
- **Livrables techniques** : `app/fixtures/s06-contract.json` (contrat **candidat**), `app/fixtures/s06-scenarios.json` (T01→T10 + mapping inverse), `app/tests-s06/` — **9 fichiers de tests + 1 chargeur**, `npm run test:s06`, `test:all` étendu. Jetons fictifs réduits à des **descripteurs** : aucune valeur de jeton, cookie ou code manipulée.
- **ROUGE INITIAL constaté** : **67 tests / 26 pass / 31 fail / 10 skip**. Les **31 rouges** portent tous le motif `comportement S06 manquant` réparti sur les 5 modules `app/lib/lifecycle/{order,suspension,withdrawal,revocation,measure}.mjs`. **0 crash** (`MODULE_NOT_FOUND`, `SyntaxError`, `ReferenceError`, `TypeError`) → environnement valide, **rouge fonctionnel interprétable, pas BLOCKED**. Preuve : [S06-3-PREUVE-ROUGE-INITIAL.txt](S06-3-PREUVE-ROUGE-INITIAL.txt).
- **Non-régression après écriture, identique à la base** : S04 20/0/2, S05 45/0/6, banc 16/0/1. **Aucun affaiblissement.**
- **Refus sûrs déjà passants conservés** : 7 tests `S06-NEG-*` + 2 tests de régression passent sur le code S04 présent. **Aucune sécurité désactivée pour fabriquer un rouge.**
- **Niveaux de preuve séparés** : 10 SKIP explicites (IdP réel, API exécutée, rejeu réel, répliques/cache, panne réelle, horloges, acceptation métier). **Jamais comptés comme réussite.**
- **Correction de test légitime** : `S06-PRE-02` échouait par **défaut de mon assertion** (recherche de mots dans tout le JSON, faux positif sur la liste des champs interdits). Remplacée par un **parcours des clés + recherche de valeurs de secret**, donc **renforcée**. Motif tracé en commentaire, **retest effectué** (17 pass / 0 fail / 1 skip). Aucune assertion supprimée.
- **16 liens hors `Blueprint` relevés, tous cassés**, plus un cahier `.docx` absent. Équivalents réels retrouvés sous `Blueprint/Documentation/` et **signalés sans modifier les sources** : [S06-3-ECARTS-ET-LIENS.md](S06-3-ECARTS-ET-LIENS.md). Conséquence assumée : la vérification du sens des références P07/P13 reste **partielle**.
- **Aucun compte créé, aucune suspension, aucune révocation, aucun rejeu réel, aucune panne provoquée, aucune mesure, aucun seuil.**
- **Checkpoint : arrêt.** Transmission à 06.4 : [catalogue](S06-3-CATALOGUE-TESTS.md), tests, preuve du rouge, écarts. **06.4 non engagé** — feu vert distinct requis. Silence ≠ accord.

---

## Règles permanentes rappelées

- Tests d'abord : mêmes assertions rejouées sans affaiblissement ; rouge attendu = parcours manquant en
  environnement valide ; panne d'infrastructure = **BLOCKED**, jamais un échec fonctionnel.
- N'inventer ni version, ni résultat, ni mesure, ni seuil, ni approbation. Cible non observée = INCONNU.
- Préserver les documents existants ; livrables dans `Sprint-06/Livrables/` ; liens relatifs vérifiés.
- Aucun secret dans le dépôt ni dans les preuves ; preuves expurgées ; sandbox ≠ poste utilisateur.
- Jamais de PR ; pas de push vers `develop`/`main` ; pas de merge/rebase/reset destructif sans
  autorisation. Commit et push couplés sur `arena`, local == distant vérifié.
- Aucune suppression de compte, facteur, volume ou donnée ; `emauth_bench_pgdata` conservé ; jamais `-v`.
- Arrêt après chaque sous-sprint ; décisions bloquantes posées avec options et recommandation.

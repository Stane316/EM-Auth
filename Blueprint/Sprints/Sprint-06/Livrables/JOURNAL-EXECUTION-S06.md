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

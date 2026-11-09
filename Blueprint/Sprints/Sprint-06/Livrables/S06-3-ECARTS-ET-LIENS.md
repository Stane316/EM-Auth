# S06.3 — Écarts relevés et signalement des liens hors `Blueprint`

**Version :** 1.0 · **Date :** 9 novembre 2026 · **Nature :** signalement documentaire
**Règle appliquée :** les documents existants sont **préservés** — aucun n'a été modifié, déplacé ni
supprimé. Les écarts ci-dessous sont **signalés**, pas corrigés dans les sources.

---

## 1. Liens hors `Blueprint` — à signaler avant export

**16 liens sortants ont été relevés dans les documents de planification `Sprint-06/`. Tous sont cassés.**
Ils visent un préfixe `../../../EM-AUTH/…` qui n'existe pas dans le dépôt ; le contenu réel se trouve
sous `Blueprint/Documentation/…`.

### 1.1 Table de correspondance constatée

Chaque cible a été **retrouvée** dans le dépôt. Le chemin correct est indiqué à titre de signalement ;
**aucune substitution n'a été appliquée.**

| Cible visée (inexistante) | Chemin réellement présent |
|---|---|
| `EM-AUTH/10-ROADMAP/ROADMAP.md` | `Blueprint/Documentation/10-ROADMAP/ROADMAP.md` |
| `EM-AUTH/10-ROADMAP/GOUVERNANCE.md` | `Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md` |
| `EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md` | `Blueprint/Documentation/10-ROADMAP/STACK_ARCHITECTURE.md` |
| `EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md` | `Blueprint/Documentation/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md` |
| `EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md` | `Blueprint/Documentation/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md` |
| `EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md` | `Blueprint/Documentation/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md` |
| `EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md` | `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md` |
| `EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md` | `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md` |
| `EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md` | `Blueprint/Documentation/07-ENGINEERING/TEST_STRATEGY.md` |

### 1.2 Répartition par document source

| Document | Liens sortants cassés |
|---|---:|
| `README.md` | 4 |
| `SS-06-1-MANDAT-PREREQUIS.md` | 3 |
| `SS-06-2-CONTRAT-MESURE.md` | 5 |
| `SS-06-3-TEST-FIRST.md` | 3 |
| `SS-06-5-BILAN-TRANSITION.md` | 1 |
| **Total** | **16** |

### 1.3 Autre lien cassé, interne à `Blueprint`

`README.md` et deux occurrences visent `../../Cahier-des-charges-modele.docx`, **absent**. Le cahier
officiel présent est `Blueprint/Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf`, dont
l'empreinte SHA-256 est `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` — identique
au PDF V3 transmis par l'utilisateur.

**Conséquence pour 06.3 :** les entrées documentaires `STT P07`, `traçabilité P13` et `stratégie de tests`
citées par `SS-06-3` n'ont **pas pu être lues par le lien fourni**. Le travail s'est appuyé sur le README
du sprint, la fiche 06.3, les décisions Q1–Q5 et le code réel. **La vérification du sens des références
P07/P13 demandée par l'activité 1 de 06.3 reste donc partielle** et est signalée comme telle plutôt que
prétendue accomplie.

**Livrables 06.3 :** tous les liens des nouveaux documents sont **internes à `Blueprint`** et vérifiés.

## 2. Divergences entre documents — signalées, non arbitrées

| # | Divergence | Source A | Source B | Traitement en 06.3 |
|---|---|---|---|---|
| 1 | Approbation du cahier | `README.md` §2 : « version adaptée soumise, **non réputée approuvée** » | Instruction utilisateur : « cahier officiel v3 **approuvé** selon confirmation » | L'instruction utilisateur est retenue pour le cadrage. La divergence est signalée ; le README n'est pas modifié. |
| 2 | Exécution de S01–S05 | `README.md` §2 : « exécution et clôture **non attestées** » | preuves datées présentes dans le dépôt | **Aucune présomption.** Les prérequis ont été re-vérifiés par exécution réelle des trois suites avant écriture. Les preuves antérieures ne sont citées que comme artefacts datés. |
| 3 | Identifiants de scénarios | `README.md` §9 : **S06-T01→T10** | `S06-2` : **M01→M06** | Le plan officiel fait foi ; M01–M06 sont **mappés**, vérifié par `S06-CTR-11`. |
| 4 | Repères de mesure | `README.md` §7 : **t0–t4** | `S06-2` : trois repères nommés autrement | Le contrat reprend **t0–t4**, vérifié par `S06-CTR-06`. |
| 5 | Seuils de laboratoire | `README.md` §7 : seuils utilisables « **si définis et autorisés** » | Décision **Q4 = A** : aucun seuil a priori | Aucun seuil appliqué. `seuils.* = null`, `acceptationMetier = INCONNU`, verrouillé par `S06-CTR-05` et `MES-04`. |

## 3. Écart de test corrigé — motivé et retesté

`S06-PRE-02` a échoué à sa première exécution. **Cause : défaut de l'assertion, non du comportement.**
Elle recherchait les noms de champs interdits dans l'ensemble du JSON sérialisé, ce qui produisait un
faux positif sur `champsInterditsDansPreuves`, la liste documentaire des champs à expurger.

**Correctif appliqué :** parcours récursif des **clés d'objets** et recherche de **valeurs** de forme JWT
ou de clé privée. L'assertion est **renforcée** — elle résiste désormais à un renommage — et non
affaiblie. **Aucune assertion n'a été supprimée.** Retest : `00` + `01` → **17 pass, 0 fail, 1 skip**.
Motif tracé en commentaire dans `app/tests-s06/00-preconditions.test.mjs`.

## 4. Ce qui n'a pas été fait, et pourquoi

| Élément | Statut | Motif |
|---|---|---|
| Création du compte `revoke-target.lab` | **non fait** | relève de 06.4 |
| Suspension, révocation, rejeu contre composant réel | **non fait** | relève de 06.4 sous mandat ; aucun composant démarré ici |
| Panne réelle provoquée | **non fait** | aucun mandat de panne ; modélisée par drapeau fictif |
| Vérification complète du sens des références P07/P13 | **partielle** | liens sources cassés (§1.3) |
| Mesure de délai, seuil, acceptation métier | **non fait** | aucune exécution réelle ; Q4 interdit tout seuil a priori |
| Modification des documents de planification | **non fait** | consigne de préservation |

## 5. Contrôles, limites, risques, transmission

**Contrôles effectués :** inventaire exhaustif des liens de `Sprint-06/` avec résolution effective ;
recherche des neuf équivalents réels sous `Blueprint/Documentation/` ; comparaison des énoncés du README
avec les décisions Q1–Q5 ; contrôle de préservation des sources par `git status` ; retest après
correction d'assertion.

**Limites :** aucun arbitrage n'est effectué sur les divergences — elles sont signalées au décideur ;
les chemins corrects sont proposés, non appliqués ; la lecture des sources P07/P13 par leurs liens
d'origine reste impossible.

**Risques :** exporter les documents de planification avec 16 liens cassés ; traiter une divergence
documentaire comme une décision ; croire les références P07/P13 vérifiées alors qu'elles ne l'ont pas été
par leur lien.

**Transmission à 06.4 :** catalogue et tests prêts, rouge initial archivé, écarts signalés. La correction
des liens et l'arbitrage des divergences relèvent d'une **décision distincte** de l'utilisateur ; ils ne
sont pas engagés ici.

# S04 — Diagnostic CI : échec = facturation GitHub Actions (PAS un défaut de code)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Autorité :** ANIAMBOSSOU Stane
**Statut : DIAGNOSTIQUÉ — cause racine identifiée avec preuve ; résolution = action utilisateur (facturation), pas une correction de code. Décision demandée.**

---

## 1. Symptôme

Capture utilisateur : « All checks have failed — 2 failing checks » :
- `CI banc synthetique / tests-bff (push)` — Failing after 2s
- `CI banc synthetique / tests-config-logique (push)` — Failing after 3s

Les **deux** jobs échouent en **2–4 s**, avant toute étape.

## 2. Preuve (collectée via `gh`, accès lecture désormais fonctionnel)

- `gh run list` : tous les runs `failure`, durée ~4 s.
- `gh run view 41930646155 --json jobs` : chaque job a **`steps: []`** (aucune étape exécutée) et `conclusion: failure`. Le job démarre puis meurt en ~3 s, **avant le checkout**.
- **Annotation exacte** (`gh api …/check-runs/…/annotations`) :

> « **The job was not started because recent account payments have failed or your spending limit needs to be increased. Please check the 'Billing & plans' section in your settings.** »

## 3. Cause racine

**Blocage de facturation du compte GitHub**, pas un test rouge ni une erreur de workflow :
- Un paiement du compte a échoué, **ou** le **spending limit Actions est à 0 $** (ou insuffisant), **ou** le quota inclus est épuisé.
- GitHub **refuse de démarrer le runner** tant que la facturation n'est pas régularisée. Le fichier `ci.yml` est **correct** ; aucune modification de code ne lèvera ce blocage.
- Dépôt **privé** : les minutes Actions sont décomptées du quota du plan (contrairement à un dépôt public, gratuit sur runners standard).

**Références (recherchées, datées) :** l'erreur et sa résolution sont documentées par la communauté GitHub et des analyses 2026 [1](https://github.com/orgs/community/discussions/165506) [3](https://www.devopsness.com/blog/github-actions-pricing) [4](https://github.com/orgs/community/discussions/166876). Un cas identique a été résolu en passant le dépôt public [5](https://github.com/univeros/orion/issues/13).

## 4. Ce qui est vérifié côté code (rien à corriger)

- `ci.yml` : YAML valide ; 2 jobs (`tests-config-logique` = `bench/`, `tests-bff` = `app/` avec `npm ci`).
- `bench/` : **17 tests → 16 pass / 0 fail / 1 bloqué** (T-10, Docker absent sandbox) — reproductible localement.
- `app/` : **22 tests → 20 pass / 0 fail / 2 bloqués** (sandbox) ; **22/22 sur le poste** (réel inclus).
- Node `24.22.2` : **existe** (registre npm, HTTP 200). `npm ci` + lock synchronisés.
- **Conclusion : le workflow et les tests sont sains. Le seul blocage est la facturation du compte.**

## 5. Options (décision utilisateur — je ne peux pas agir sur la facturation)

| Option | Action | Avantage | Inconvénient / risque |
|---|---|---|---|
| **A. Régulariser la facturation** (recommandé si vous voulez la CI) | GitHub → **Settings → Billing & plans** : moyen de paiement valide, **spending limit Actions > 0 $** (ex. petit plafond), vérifier les paiements échoués ; puis re-run | CI réactivée ; le quota inclus du plan Free (~2 000 min Linux/mois, sources 2026 [3](https://www.devopsness.com/blog/github-actions-pricing)) couvre largement ce petit CI | Nécessite un moyen de paiement + un plafond > 0 $ ; le plafond est un **plafond**, pas une dépense automatique, mais un dépassement du quota pourrait facturer |
| **B. Dépôt public** | Rendre le dépôt public | Actions **gratuites** sur runners standard [5](https://github.com/univeros/orion/issues/13) | **Expose** le dépôt (Blueprint, planification) — probablement inadapté au projet |
| **C. Runner auto-hébergé** | Installer un self-hosted runner sur le poste | Minutes **gratuites** | Setup + le poste doit rester allumé ; sécurité du runner à cadrer |
| **D. Désactiver temporairement la CI** | Je retire/désactive le workflow (réversible) ; tests toujours joués **localement** | Plus de checks rouges en attendant ; 0 € | Pas de CI automatique tant que non réactivée |

**Recommandation de l'agent :** si vous souhaitez conserver la CI automatique, **A** (le quota gratuit couvre ce CI ; vérifiez d'abord si le blocage n'est qu'un spending limit à 0 $). Si vous préférez ne pas configurer de paiement maintenant, **D** est un repli propre et réversible (je peux le faire sur votre feu vert). **B** est déconseillé (dépôt privé de projet). **C** est possible mais plus lourd.

> **Important :** je ne modifie ni la facturation, ni la visibilité du dépôt, ni ne désactive la CI **sans votre décision**. Le code CI reste en place, correct.

## 6. Étapes de résolution (option A) — guide utilisateur

1. Ouvrir **https://github.com/settings/billing** (compte `Stane316`).
2. **Payment information** : ajouter/corriger un moyen de paiement valide si demandé.
3. **Billing & plans → Actions / Usage limits** : vérifier le **spending limit** ; s'il est à **0 $**, le relever (un petit plafond suffit ; le quota inclus est consommé d'abord) [4](https://github.com/orgs/community/discussions/166876).
4. **Payment history** : vérifier qu'aucune facture/paiement n'est en échec.
5. Patienter (la synchro facturation peut prendre quelques heures), puis **re-run** le dernier workflow (onglet Actions → run → « Re-run jobs »).
6. Si le blocage persiste malgré un spending limit > 0 $ et aucun paiement échoué : contacter **GitHub Support** (ils peuvent réactiver Actions manuellement) [4](https://github.com/orgs/community/discussions/166876).

## 7. Décision consignée

- **Diagnostic :** facturation GitHub Actions (preuve annotation). **Aucun défaut de code.**
- **Décision attendue de l'utilisateur :** choisir A / B / C / D. **EN ATTENTE** tant que non documentée.
- **Note :** la clôture labo S04 est validée par l'utilisateur indépendamment de ce blocage CI (les tests passent en local/poste ; la CI est un blocage opérationnel de facturation, pas une régression).

## Checkpoint

Diagnostic rendu avec preuve. Le workflow est correct ; la résolution est une **action de facturation utilisateur** (ou une option alternative sur décision). **J'attends votre choix (A/B/C/D).** Aucune modification de facturation/visibilité/workflow sans votre accord.

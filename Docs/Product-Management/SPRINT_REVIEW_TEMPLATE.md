# Bilan de sprint — `Rxx / Sprint-ID`

> Rédiger à la clôture ou suspension, même si rien n’a été accepté. Conserver dans le dossier du sprint et référencer les fiches de vérification AC. Le bilan décrit des faits observés, pas le statut souhaité.

## 1. Identification et objectif

- **ID / état :** `Rxx / Sprint-ID` — `CLOS / SUSPENDU / ANNULÉ`
- **Période réelle :** `du ____ au ____` (UTC ou fuseau : `____`)
- **Branche / commit(s) de référence :** `____`
- **Décision de démarrage et autorité :** `____`
- **Objectif initial / valeur utilisateur :** `____`
- **Capacité/estimation initiale et base :** `____` / `non établie`
- **Écart entre but prévu et résultat :** `____`

## 2. Résumé mesurable

| Mesure | Prévu | Réalisé | IDs ou explication |
|---|---:|---:|---|
| Stories sélectionnées | `n` | — | `US-...` |
| Stories commencées | — | `n` | `US-...` |
| Stories acceptées par décideur | `n` | `n` | décideur/date/version/proof |
| Stories partielles | — | `n` | AC restants |
| Stories ouvertes / bloquées | — | `n` | blocage/condition de reprise |
| AC du scope de sprint | `n` | — | `AC-...` |
| AC PASS-D / PASS-U / PASS-H / PASS-I / PASS-B / PASS-O | — | `n` par niveau | niveau n’est pas interchangeable |
| AC ÉCHEC / BLOCKED / INCONNU / NON EXÉCUTÉ / À REJOUER / N/A motivé | — | `n` par verdict | références |
| Tests `pass / fail / skip / blocked` | — | `n / n / n / n` | commande, config, version |
| Travaux ajoutés / reportés | — | `n / n` | décision et raison |

## 3. Résultat par story

| US | État implémentation à la clôture | Acceptation | AC acceptés/passés | AC ouverts (IDs/verdict) | Preuves / version | Raison du report/écart |
|---|---|---|---|---|---|---|
| `US-___` | `___` | `NON ACCEPTÉE / CANDIDATE À REVUE / ACCEPTÉE` | `___` | `___` | `___` | `___` |

Pour chaque story acceptée : pointer la décision explicite du décideur habilité, sa date, la version et les AC évalués. Un PASS de test ou merge n’est pas cette décision.

## 4. Résultats d’essais et preuves

| AC | Scénario / méthode | Verdict & niveau | Commit/config | Résultat observé | Fiche/preuve relative | Limites/retour nécessaire |
|---|---|---|---|---|---|---|
| `AC-US___-__` | `___` | `___` | `___` | `___` | `___` | `___` |

- Commandes de contrôle statiques exécutées et sortie : `____`
- Tests produit réellement exécutés (commande, environnement et résultat) : `____` ou `aucun`
- Tests/skips échoués et explication : `____`
- Contrôles manuels/revue et vérificateur : `____`
- Distinguer les références historiques de l’exécution de ce sprint : `____`

## 5. Difficultés, risques et décisions

| Difficulté / risque / question | Impact constaté | Action / recommandation argumentée | Autorité / décision / date | Condition résiduelle |
|---|---|---|---|---|
| `___` | `___` | `___` | `___` | `___` |

- **Incidents ou arrêt de sécurité :** `____` / `aucun constaté`
- **Problèmes d’environnement distincts d’un défaut produit :** `____`
- **Exceptions/NON APPLICABLE :** justification, scope, risque, approbateur et revue/expiration : `____` / `aucune`

## 6. Report et changement de backlog/roadmap

| US/AC ou tâche reporté(e) | Cause (fait, pas spéculation) | Dépendance et propriétaire | Priorité/séquence proposée | Autorité d’arbitrage et date |
|---|---|---|---|---|
| `___` | `___` | `___` | `___` | `___` |

- Modifications de backlog : version/motif/historique : `____` / `aucune`
- IDs remplacés/abandonnés et liens de conservation : `____` / `aucun`
- Effet recommandé sur R01–R14 et ordre/priorité : `____` / aucun changement proposé
- Dépendances résolues, ouvertes, bloquantes : `____`

## 7. Clôture et prochaine action

- **Résultat de sprint :** `objectif atteint / partiel / non atteint` (avec référence aux faits ci-dessus)
- **Actions de suivi / responsable / échéance confirmée :** `____`
- **Mise à jour de `STORY_STATUS_REGISTER.csv` vérifiée :** oui/non; date : `____`
- **Revue du bilan / décideur / date :** `____`
- **Prochaine action recommandée :** `____`
- **Autorisation distincte requise avant le prochain sprint / phase :** `____`

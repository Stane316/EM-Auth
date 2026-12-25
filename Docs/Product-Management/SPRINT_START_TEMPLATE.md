# Démarrage de sprint — `Rxx / Sprint-ID`

> Copier ce modèle dans `Blueprint/Sprints/<Sprint-ID>/Livrables/SPRINT_START_<Sprint-ID>.md` lorsqu’un sprint est effectivement autorisé. La copie du modèle ne rend pas le sprint actif.

## 1. Identité et décision de démarrage

- **ID du sprint :** `Rxx` / identifiant opérationnel : `________`
- **État :** `PROPOSÉ / PRÊT / ACTIF` (ne garder qu’une valeur)
- **Date de préparation :** `____-__-__` (UTC ou fuseau : `____`)
- **Fenêtre réellement convenue :** `du ____ au ____` / `non fixée`
- **Responsable produit / décideur :** `________` / `à désigner`
- **Branche courante :** `________` (ne pas changer de branche pour satisfaire ce formulaire)
- **Feu vert de démarrage / référence :** `________` (qui, quand, portée)
- **Déclencheur de pause/arrêt :** `________`

## 2. Objectif utilisateur et résultat attendu

- **Objectif de sprint :** `________`
- **Valeur utilisateur attendue :** `________`
- **Résultat démontrable en fin :** `________`
- **Hors scope explicite :** `________`
- **Niveau de preuve visé :** `D / U / H / I / B / O` pour chaque AC ci-dessous; préciser pourquoi.

## 3. Stories sélectionnées et critères

| Ordre | US / titre | Priorité actuelle | AC engagés (IDs exacts) | Résultat utilisateur visé | Acceptation visée? |
|---|---|---|---|---|---|
| 1 | `US-___` | `___` | `AC-US___-__` | `___` | oui/non |
| 2 | `US-___` | `___` | `AC-US___-__` | `___` | oui/non |

Pour chaque AC sélectionné, coller la formulation actuelle ou pointer vers la ligne backlog. Vérifier explicitement que le scénario, l’attendu, l’acteur et les exclusions sont compris. Les AC non engagés d’une story restent ouverts; le sprint n’élargit pas l’acceptation implicitement.

## 4. Dépendances, prérequis, décisions

| Dépendance / prérequis | Type (US, politique, système, personne, mandat) | État observé | Responsable | Preuve / date | Si absent : décision |
|---|---|---|---|---|---|
| `___` | `___` | `À REVALIDER / PRÊT / BLOQUÉ` | `___` | `___` | `___` |

- **Cycle de dépendance détecté :** oui/non; traitement/proposition : `________`
- **Décisions à prendre avant le travail :** `________`
- **Décisions techniques ordinaires confiées à l’agent :** `________`
- **Arbitrages réservés au propriétaire / à un expert habilité :** `________`

## 5. Tâches techniques et tests prévus

| Tâche | Lien US/AC | Responsable | Dépendance | Résultat / preuve | Estimation et base |
|---|---|---|---|---|---|
| `___` | `___` | `___` | `___` | `___` | `___` |

| AC | Scénario positif/négatif | Méthode/niveau | Préconditions | Commande/étapes | Attendu | Preuve à conserver |
|---|---|---|---|---|---|---|
| `AC-US___-__` | `___` | `D/U/H/I/B/O` | `___` | `___` | `___` | `___` |

- Tests-first à écrire/adapter : `________`
- Données/identités fictives et nettoyage/retour à l’état initial : `________`
- Vérifications manuelles/navigation/accessibilité/opérationnelles : `________`
- Les skips et pannes attendus ne sont pas PASS; mode double/réel est marqué dans les preuves.

## 6. Autorisations, sécurité et ressources

- **Mandat et portée par action :** `________` / `non requis pour l’analyse documentaire seulement`
- **Cibles/environnements autorisés :** `________`
- **Données et secrets :** fictifs; aucun secret ou renseignement personnel dans les preuves.
- **Dépenses/accès tiers/notifications/modifications/destruction :** valeur, autorité et autorisation séparées, ou explicitement non prévues.
- **Conditions de stop et restauration :** `________`
- **Capacité réelle confirmée et hypothèses de charge :** `________` (si inconnue, ne pas fabriquer des heures/points).

## 7. Critères de fin du sprint

- [ ] Chaque AC engagé a un verdict courant, niveau, version et référence de preuve ou un statut `BLOCKED / INCONNU / ÉCHEC / NON EXÉCUTÉ` expliqué.
- [ ] Les mêmes assertions sont exécutées après les changements; aucun test ou critère n’est affaibli pour obtenir PASS.
- [ ] Le registre `STORY_STATUS_REGISTER.csv` est mis à jour; preuves historiques et nouvelles restent distinctes.
- [ ] Chaque US est `NON COMMENCÉE / EN COURS / PARTIELLE / IMPLÉMENTÉE — À VÉRIFIER / BLOQUÉE` avec une explication exacte.
- [ ] Les conditions Definition of Done sont vérifiées avant de proposer une story à acceptation.
- [ ] Les dépendances restantes, travaux reportés et impact roadmap sont prêts pour le bilan.
- [ ] Le bilan de sprint est rédigé avec le modèle correspondant et les références de preuve vérifiées.

## 8. Décision de readiness

- **Statut recommandé :** `PRÊT / NON PRÊT / PRÊT AVEC BLOCAGES DOCUMENTAIRES`
- **Bénéfices/risques résiduels :** `________`
- **Décisionnaire et date :** `________`
- **Prochaine action autorisée :** `________`

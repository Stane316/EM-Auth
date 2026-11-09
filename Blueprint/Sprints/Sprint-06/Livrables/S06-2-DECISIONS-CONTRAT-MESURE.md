# S06.2 — Décisions actées, contrat de retrait et protocole de mesure

**Version :** 1.0 · **Date :** 9 novembre 2026 · **Statut :** contrat défini — **aucun code, aucun essai exécuté**
**Sous-sprint de référence :** [SS-06-2](../SS-06-2-CONTRAT-MESURE.md) (plan préexistant, non modifié)
**Amont :** [S06-1](S06-1-FICHE-MANDAT-PREREQUIS.md) · **Décideur :** ANIAMBOSSOU Stane

---

## 1. Décisions actées le 09-11-2026

L'utilisateur a répondu explicitement : **« pour chacune de tes questions, je choisis la proposition A »**.

| # | Objet | Décision | Portée exacte |
|---|---|---|---|
| **Q1** | Cibles de mesure | **A** | **C1 session BFF** et **C3 IdP** sont les cibles mesurées. **C4 `/api/notes`** est traitée comme **conséquence observée** de C1, jamais comme cible indépendante. |
| **Q2** | Suspension côté IdP | **A** | Compte **dédié** `revoke-target.lab`, `enabled=false` **réversible**. Les **5 comptes S05** et le **compte admin** ne sont **jamais** touchés. |
| **Q3** | Portée de révocation | **A** | Révoquer le **refresh token** auprès de l'IdP **et** supprimer la **session BFF**. **Mesurer** la fenêtre résiduelle des jetons d'accès déjà émis. Pas de back-channel logout à ce stade. |
| **Q4** | Seuils de délai | **A** | **Aucun seuil a priori.** Mesurer d'abord, proposer ensuite. |
| **Q5** | Protocole de mesure | **A** | **Horodatages serveur**, dernier refus observé **par cible**. **Cible non observée = INCONNU**, jamais réussie. |

**Périmètre inchangé :** laboratoire synthétique, réseau local, données fictives, aucune dépense, arrêt
non destructif. **Ni pilote, ni G3+, ni production.** Travaux sur la **logique** ; interface non engagée.

**Réserve amont non refermée par S06 :** la cérémonie WebAuthn de S05 est **BLOCKED**
([S05-7](../../Sprint-05/Livrables/S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md)). Elle ne conditionne pas
les présentes mesures, qui portent sur sessions, rôles et jetons issus de S04 (prouvé 22/22).

## 2. Cible de retrait dédiée — fiche du compte fictif

| Attribut | Valeur | Justification |
|---|---|---|
| Identifiant | `revoke-target.lab` | dédié à S06, distinct des 5 comptes S05 |
| Nature | **fictif** | aucune personne réelle |
| Rôles au départ | `reader`, `writer` sur `/api/notes` | permet de mesurer un retrait de droit |
| Habilitations récupération | **aucune** (`canInitiateRecovery=false`, `canApproveRecovery=false`) | n'interfère pas avec les parcours S05 |
| Facteur MFA | **aucun enrôlé** | la cérémonie WebAuthn est BLOCKED et hors besoin de S06 |
| Réversibilité | `enabled=false` puis `enabled=true` | **aucune suppression** de compte |
| Interdits absolus | les 5 comptes S05, le compte admin, tout compte réel | Q2 |

**Création non effectuée à ce jour.** Elle relèvera de 06.4, après les tests de 06.3.

## 3. Transitions fictives et responsabilités

### 3.1 États et transitions mesurables

| Transition | Déclencheur | Cible directement touchée |
|---|---|---|
| T-A | Ordre de déconnexion BFF (`/auth/logout`) | C1 |
| T-B | Retrait d'un rôle côté IdP | C3 (identité), **effet attendu nul sur C1** |
| T-C | Suspension du compte (`enabled=false`) | C3 |
| T-D | Révocation du refresh token | C3 (jetons) |
| T-E | Réactivation (`enabled=true`, rôle rendu) | C3 — retour à l'état initial |

### 3.2 Responsabilités — simulation assumée

Un **opérateur unique** joue l'autorité de retrait et l'utilisateur. Il s'agit d'une **simulation de
rôles**, non d'une séparation humaine (DEC-04). Aucun compte réel, aucune autorité cliente réelle.
L'ordre de retrait est **journalisé côté serveur** avec son horodatage ; l'observation est faite par
sondes HTTP, pas par appréciation visuelle.

## 4. Limites des jetons — ce qui vit, ce qui meurt

État vérifié dans le code ([S06-1 §4](S06-1-FICHE-MANDAT-PREREQUIS.md)) :

| Objet | Où il vit | Effet d'une révocation IdP | Effet d'une suppression de session BFF |
|---|---|---|---|
| Session BFF (C1) | `Map()` en mémoire | **aucun** | **morte immédiatement** |
| Rôles de session | `session.roles`, instantané pris à la connexion | **aucun** — l'instantané n'est pas relu | morts avec la session |
| Jeton d'accès | `session.tokens` côté serveur | reste valide jusqu'à son `exp` | reste valide jusqu'à son `exp` |
| Refresh token | `session.tokens` côté serveur | **révoqué** (T-D) | conservé en mémoire jusqu'à suppression |
| Session IdP (C3) | Keycloak / PostgreSQL | survit à `/auth/logout` | survit |

**Conséquence à publier, non à masquer :** après un retrait côté IdP, l'accès à `/api/notes` peut
**persister** jusqu'à la fin de la session BFF, et un jeton d'accès déjà émis peut **rester valide
jusqu'à son expiration**. Ces fenêtres sont des **mesures attendues**, pas des défauts corrigés
silencieusement.

## 5. Protocole de mesure

### 5.1 Horodatages — tous côté serveur, horloge unique

| Repère | Définition |
|---|---|
| `t_ordre` | horodatage serveur de l'émission de l'ordre de retrait |
| `t_dernier_succes` | dernier accès **autorisé** observé après `t_ordre`, par cible |
| `t_premier_refus_stable` | premier refus **non suivi d'aucun succès ultérieur** dans la fenêtre, par cible |
| `delai_retrait` | `t_premier_refus_stable − t_ordre`, **par cible** |

### 5.2 Règle INCONNU — operationalisation de Q5

Le cahier (§11) demande le délai « ordre → dernier refus » par cible et impose **INCONNU** si non
observé. Operationalisation retenue, **explicite pour ne pas réinterpréter silencieusement le cahier** :

- Si aucun refus stable n'est observé avant la fin de la fenêtre : la cible est
  **NON RETIRÉE DANS LA FENÊTRE**, et `delai_retrait` = **INCONNU (non borné)**. **Jamais 0, jamais
  « réussi ».**
- Si la cible est injoignable pour cause technique : **BLOCKED**, distinct d'un refus fonctionnel et
  distinct d'INCONNU.
- Une mesure n'est **jamais** extrapolée d'une cible à l'autre. C4 est rapportée comme conséquence de
  C1, avec sa propre observation.

### 5.3 Fenêtre d'observation — paramètre de protocole, pas un seuil

Q4 interdit tout seuil a priori. La fenêtre ci-dessous est un **paramètre d'observation**, pas un
critère d'acceptation ; elle est ajustable sans décision nouvelle :

- sondes toutes les **5 secondes** ;
- observation jusqu'à **`exp` du jeton d'accès + 60 s**, plafonnée à **15 minutes** ;
- au-delà du plafond : arrêt de l'observation et verdict **INCONNU (non borné)** pour la cible.

### 5.4 Scénarios de mesure — rattachés aux exigences

| # | Séquence | Cibles observées | Résultat attendu à confirmer par la mesure | Exigence |
|---|---|---|---|---|
| **M01** | Connexion puis `/auth/logout` (T-A) | C1, C4, C3 | C1 et C4 refusent ; **C3 session IdP survit** | REQ-13-19 |
| **M02** | Session BFF vivante, retrait du rôle `writer` côté IdP (T-B) | C3, C4 | **C4 continue d'autoriser** l'écriture : instantané non relu. Délai C4 = INCONNU dans la fenêtre | REQ-13-13 |
| **M03** | Suspension `enabled=false` (T-C) | C3, C1, C4 | **nouvelle connexion refusée** ; session BFF existante **survit** | REQ-13-11 |
| **M04** | Révocation du refresh token (T-D) | C3 | **rafraîchissement refusé** ; jeton d'accès déjà émis valide jusqu'à `exp` → **fenêtre résiduelle mesurée** | REQ-13-12 |
| **M05** | Rejeu du cookie après suppression de session | C1, C4 | refus ; aucune donnée du compte précédent | REQ-13-18 |
| **M06** | Réactivation complète (T-E) | C3, C1 | retour à l'état initial, aucune séquelle | réversibilité |

**M02 est le scénario central.** Son résultat attendu est un **écart architectural**, pas une réussite :
il doit être mesuré, publié et transmis à la décision de durcissement, sans être « corrigé » en cours
de mesure.

## 6. Hors périmètre de ce contrat

Back-channel et front-channel logout OIDC ; introspection de jeton ; second RP ou seconde API
indépendante ; révocation des copies synchronisées d'un facteur ; haute disponibilité ; pilote ;
production ; interface visuelle. **Aucun seuil de délai n'est fixé.**

## 7. Règles d'arrêt

Identiques à [S06-1 §6](S06-1-FICHE-MANDAT-PREREQUIS.md) : donnée ou compte réel, cible hors périmètre,
secret exposé, sortie du réseau local, panne → **BLOCKED**, retrait du mandat. **Aucune suppression** de
compte, facteur, volume ou donnée. `emauth_bench_pgdata` conservé. Les 5 comptes S05 et l'admin ne sont
jamais modifiés.

## 8. Relais vers 06.3 — arrêt

La suite est **06.3 : tests d'abord**. Les tests seront écrits **avant** tout comportement de retrait,
avec rouge attendu en environnement valide, puis les mêmes assertions rejouées après réalisation sans
affaiblissement. Les scénarios M01 à M06 deviennent les cas de test ; les cas négatifs existants de S04
et S05 doivent rester verts.

**Aucune implémentation, aucun test et aucun essai n'ont été produits par ce document.**
**Arrêt ici, en attente de l'autorisation d'engager 06.3.**

**Contrôles effectués :** décisions transcrites depuis la réponse explicite de l'utilisateur ; cibles et
limites de jetons vérifiées dans le code avec numéros de ligne ; absence de seuil a priori vérifiée ;
planification `Sprint-06/` laissée intacte. **Limites :** aucune mesure, aucun délai observé, aucun
compte créé. **Transmission :** contrat prêt pour 06.3.

# S06.1 — Fiche de mandat, inventaire de cibles et prérequis

**Version :** 1.0 · **Date :** 8 novembre 2026 · **Statut :** ouverture documentaire — **aucune implémentation, aucun essai exécuté**
**Sous-sprint de référence :** [SS-06-1](../SS-06-1-MANDAT-PREREQUIS.md) (plan préexistant, non modifié)
**Autorisation reçue :** utilisateur, 08-11-2026 — poursuite accordée après validation navigateur déclarée de S05
**Rédacteur :** agent · **Décideur :** ANIAMBOSSOU Stane

---

## 1. Objet et périmètre

S06 porte le **cycle de vie des accès, le retrait des droits et la révocation**, avec **mesure du délai
entre l'ordre de retrait et le dernier refus observé, par cible** (REQ-13-11 à REQ-13-13, §11 du cahier).

**Périmètre autorisé à ce stade :** laboratoire synthétique, réseau local, données fictives, aucune
dépense, arrêt non destructif. **S06.1 est documentaire.** Aucune création, suspension, révocation ou
tentative de rejeu n'a été exécutée en produisant ce document.

**Décision de périmètre de l'utilisateur (08-11) :** les travaux portent sur la **logique**. L'interface
visuelle n'est pas prête et n'est pas engagée ; interface cible et MVP relèvent de S09.

## 2. Portée du mandat — ce qui est couvert, ce qui ne l'est pas

| Élément | État | Source |
|---|---|---|
| Opérateur et machine | **COUVERT** — opérateur unique, poste `C:\Users\HP\Downloads\EM Auth` | mandats S04/S05 reconduits |
| Comptes et rôles fictifs | **COUVERT** — 5 comptes S05 existants, aucun compte réel | `app/fixtures/s05-accounts.json` |
| Réseau local seul | **COUVERT** — liaison `127.0.0.1`, aucune exposition publique | `bench/compose.yaml` |
| Arrêt non destructif, volume conservé | **COUVERT** — jamais `-v` | directive permanente |
| Aucune dépense | **COUVERT** | S01→S06 sans dépense (§10.1 du cahier) |
| **Suspension d'un compte fictif via l'admin IdP** | **NON COUVERT — décision Q2 requise** | action nouvelle, non autorisée implicitement |
| **Révocation de jetons côté IdP** | **NON COUVERT — décision Q3 requise** | action nouvelle |
| **Tests de rejeu de session / jeton après retrait** | **NON COUVERT — décision Q1 requise** | nécessite cibles et fenêtre explicites |
| Pilote, G3+, production | **NON AUTORISÉ** | inchangé |

Tant que Q1 à Q3 ne sont pas décidées, **toute exécution correspondante est BLOCKED**. Le travail reste
documentaire.

## 3. Acquis réels de S04 et S05 — sans extrapolation

| Acquis | Niveau de preuve | Référence |
|---|---|---|
| BFF OIDC Code + PKCE S256, validation complète du jeton | **Réel** — connexion contre Keycloak, 22/22 sur le poste | preuves S04 |
| Session serveur opaque, rotation anti-fixation, CSRF, autorisation par requête | Logique + HTTP réel | `app/lib/session.mjs`, `authz.mjs`, `csrf.mjs` |
| MFA, enrôlement, action sensible, récupération sous double contrôle | Logique **P1** + HTTP **P2** archivés ; navigateur **P3 déclaré** | [S05-6](../../Sprint-05/Livrables/S05-6-VALIDATION-NAVIGATEUR-OPERATEUR.md) |
| Séparation humaine de deux personnes habilitées | **NON DÉMONTRÉ** | DEC-04, inchangé |
| Révocation, retrait de droits, mesure par cible | **NON COMMENCÉ** | objet de S06 |

## 4. Inventaire des cibles réellement présentes

Chaque ligne est sourcée dans le code. **Une cible absente n'est pas couverte par défaut.**

| # | Cible | Existe ? | Ce qui la contrôle | Preuve |
|---|---|---|---|---|
| C1 | **Session du BFF** | **OUI** | `Map()` en mémoire process | `app/server.mjs:64`, `sessions.set` l.143 |
| C2 | **Jeton d'accès / ID / refresh** | **OUI, stockés** | conservés côté serveur dans `session.tokens` | `app/server.mjs:142` |
| C3 | **IdP Keycloak** | **OUI** | royaume et comptes fictifs, admin API joignable via `admin-cli` | `bench/compose.yaml`, `app/scripts/setup-keycloak-client.mjs` |
| C4 | **API de test réelle** | **OUI** | `/api/notes` : GET rôle `reader`, POST rôle `writer` + CSRF | `app/server.mjs`, `app/lib/authz.mjs` |
| C5 | **Application / RP distinct** | **NON** | le BFF fait office de RP ; aucun client séparé | absence de tout code d'interface |
| C6 | Cache applicatif, réplique, second RP | **NON** | néant | aucune occurrence dans le dépôt |
| C7 | Révocation RFC 7009, back-channel logout, introspection | **NON** | aucun code | recherche `revok`/`logout` : seul `/auth/logout` local |

### 4.1 Constat structurant — à mesurer, pas à corriger en silence

`canAccess()` décide à partir de **`session.roles`**, un instantané des rôles capté à la connexion
(`app/lib/authz.mjs`). Il ne relit ni l'IdP ni les jetons à chaque requête. Conséquences **attendues et
vérifiables**, qui constituent le cœur des essais S06 :

1. `/auth/logout` supprime la session locale et efface le cookie (`app/server.mjs:159`) mais **ne révoque
   rien côté IdP** : la session Keycloak et les jetons survivent.
2. Retirer un rôle ou désactiver le compte **côté IdP** ne modifie pas `session.roles` : l'accès à
   `/api/notes` **persiste** jusqu'à l'expiration ou la suppression de la session BFF.
3. C4 étant protégée par la session BFF et non par un jeton validé à chaque appel, **C4 n'est pas une
   cible indépendante de C1**. Une mesure « multi-cibles » ne peut donc pas la compter comme telle.

Ces trois points ne sont **pas** présentés comme des défauts corrigés ni comme des échecs : ce sont des
caractéristiques de l'existant, **à mesurer et à consigner** en 06.2 puis 06.4.

## 5. Prérequis — état vérifié

| Prérequis | État | Commentaire |
|---|---|---|
| Banc et BFF opérationnels sur le poste | **ACQUIS** | preuves S04/S05 |
| Deux contextes de session distincts | **ACQUIS** | fenêtre normale + privée, éprouvé en B3/B4 |
| Comptes fictifs disponibles | **ACQUIS** | 5 comptes, habilitations connues |
| Horodatage côté serveur | **PARTIEL** | `Date.now()` présent ; protocole de mesure à définir en 06.2 |
| Cible de retrait dédiée | **ABSENT** | aucun compte dédié au retrait ; voir Q2 |
| Moyen de révocation des jetons | **ABSENT** | voir Q3 |
| Seuil de délai par cible | **NON FIXÉ — volontaire** | §11 du cahier : seuils à établir après mesures |
| Accès admin IdP pour suspension | **TECHNIQUEMENT POSSIBLE, NON AUTORISÉ** | voir Q2 |

## 6. Règles d'arrêt

Arrêt immédiat et signalement, sans tentative de contournement, si : une donnée ou un compte réel
apparaît ; une cible hors périmètre est touchée ; un secret est exposé ; une requête sort du réseau
local ; une panne d'infrastructure survient — auquel cas le verdict est **BLOCKED**, jamais un échec
fonctionnel ; le mandat est retiré. **Aucune suppression** de compte, facteur, volume ou donnée hors
mandat. `emauth_bench_pgdata` est conservé.

## 7. Décisions attendues — bloquantes avant 06.2

Ma recommandation est indiquée pour chaque question. **Aucune n'est présumée acquise.**

### Q1 — Périmètre des cibles de mesure
- **A.** Mesurer sur **C1 (session BFF)** et **C3 (IdP)**, en traitant C4 comme une **conséquence observée**
  de C1 et non comme une cible indépendante.
- **B.** Ajouter un second RP fictif pour obtenir deux cibles réellement indépendantes.
- **C.** Limiter à C1, écarts IdP consignés sans mesure.
- **➜ Recommandation : A.** Elle couvre l'exigence avec les cibles qui existent, sans inventer
  d'architecture. B est réalisable mais ajoute du code d'application alors que vous avez décidé de
  rester sur la logique ; à réserver à un besoin explicite de multi-RP.

### Q2 — Suspension d'un compte fictif côté IdP
- **A.** Créer un compte **dédié** `revoke-target.lab` et autoriser `enabled=false` sur ce seul compte.
  Les 5 comptes S05 et le compte admin ne sont **jamais** touchés.
- **B.** Ne rien suspendre côté IdP ; mesurer uniquement le retrait côté BFF.
- **C.** Autoriser la suspension puis recréer le compte après essai.
- **➜ Recommandation : A.** Un compte dédié isole le risque et rend la mesure reproductible. Aucune
  suppression n'est nécessaire : `enabled=false` est réversible.

### Q3 — Portée de la révocation des jetons
- **A.** Révoquer le **refresh token** auprès de l'IdP et supprimer la session BFF ; laisser les jetons
  d'accès déjà émis expirer naturellement, en **mesurant** cette fenêtre.
- **B.** A **plus** back-channel logout OIDC et révocation du jeton d'accès.
- **C.** BFF seul ; survie des jetons consignée comme écart.
- **➜ Recommandation : A.** Elle rend le retrait observable et mesurable sans ajouter la surface du
  back-channel. La fenêtre résiduelle des jetons d'accès est une **mesure à publier**, pas un défaut à
  masquer. B reste la cible de durcissement ultérieure.

### Q4 — Seuils de délai
- **A.** Ne fixer **aucun seuil a priori** : mesurer d'abord, proposer ensuite.
- **B.** Fixer un seuil cible avant mesure.
- **➜ Recommandation : A.** C'est explicitement la logique du §11 du cahier : plusieurs seuils sont
  volontairement non fixés avant les mesures du banc.

### Q5 — Protocole de mesure
- **A.** Horodatages serveur et journal local, du déclenchement de l'ordre au **dernier refus observé
  par cible** ; toute cible non observée est déclarée **INCONNUE**, jamais réussie.
- **B.** Mesure manuelle au navigateur.
- **➜ Recommandation : A.** Traçable, rejouable, et conforme à la règle « non observée = INCONNU ».

## 8. Suite et arrêt

Après réponses : **06.2** définira le contrat de retrait et le protocole de mesure, puis **06.3** écrira
les tests **avant** tout comportement, avec rouge attendu en environnement valide. **Aucune de ces
étapes ne démarre sans accord explicite.** Ce document s'arrête ici.

**Contrôles effectués :** lecture du code des cibles avec numéros de ligne ; vérification des
habilitations dans les fixtures ; recherche d'un code de révocation existant (aucun) ; vérification que
les fiches de planification `Sprint-06/` restent intactes. **Limites :** aucun essai exécuté, aucune
mesure, aucun seuil établi. **Transmission :** en attente des décisions Q1 à Q5.

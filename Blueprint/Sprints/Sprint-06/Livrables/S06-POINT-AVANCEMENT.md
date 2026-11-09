# Sprint 06 — Bilan d'étape à la demande de l'opérateur

**Version :** 1.0 · **Date :** 9 novembre 2026 · **Nature :** point d'avancement, **pas** le livrable 06.5
**Demande :** « fais-moi un bilan du sprint 06 déjà entamé, ne poursuis pas encore le sprint 06 avant
que je ne t'aie donné mon feu vert »
**Décideur :** ANIAMBOSSOU Stane · **Rédacteur :** agent

> **Ce document ne fait pas avancer le sprint.** Aucun test, aucun code, aucun essai, aucune mesure et
> aucun compte n'ont été produits. Les sous-sprints **06.3, 06.4 et 06.5 restent NON ENGAGÉS**. L'arrêt
> demandé est respecté ; la reprise attend un feu vert explicite.

---

## 1. Synthèse

S06 en est à sa **phase de préparation contractuelle**. Le mandat est instruit, les cibles sont
inventoriées dans le code, les cinq décisions de périmètre sont actées et le protocole de mesure est
défini. **Rien n'est encore implémenté ni mesuré.** Le sprint a produit deux livrables documentaires et
un journal ; il n'a produit **aucune ligne de code, aucun test et aucune mesure de délai**.

Le travail utile acquis à ce stade est un **résultat de lecture de code** : les mécanismes de
révocation attendus par le cahier des charges **n'existent pas** dans l'application actuelle, et
l'architecture en place propage mal un retrait de droits. C'est ce qui devra être mesuré, pas supposé.

## 2. Avancement par sous-sprint

| Sous-sprint | Objet | Statut | Livrable | Preuve |
|---|---|---|---|---|
| **06.1** | Mandat et prérequis | **RENDU — documentaire** | [S06-1](S06-1-FICHE-MANDAT-PREREQUIS.md) | inventaire des cibles avec numéros de ligne ; portée du mandat ; règles d'arrêt |
| **06.2** | Contrat de retrait et protocole de mesure | **RENDU — documentaire** | [S06-2](S06-2-DECISIONS-CONTRAT-MESURE.md) | décisions Q1–Q5 actées ; 6 scénarios M01–M06 ; règle INCONNU |
| **06.3** | Tests d'abord | **NON ENGAGÉ** | — | **0 test S06** dans le dépôt |
| **06.4** | Essais synthétiques de retrait | **NON ENGAGÉ** | — | **0 code S06**, compte `revoke-target.lab` **non créé**, **0 mesure** |
| **06.5** | Bilan et transition vers S07 | **NON ENGAGÉ** | — | le présent document est un point d'étape, pas le bilan de fin de sprint |

**Méthode de comptage, énoncée pour éviter tout pourcentage trompeur :** **2 des 5 sous-sprints**
disposent d'un livrable, **tous deux documentaires**. Cela ne représente pas 40 % du sprint : les
sous-sprints restants portent l'implémentation, les essais et les mesures, qui constituent l'essentiel
de la charge et de la valeur de preuve. **Aucun pourcentage d'avancement n'est avancé.**

## 3. Décisions actées — 09-11-2026

Réponse explicite de l'opérateur : **« pour chacune de tes questions, je choisis la proposition A »**.

| # | Décision | Portée |
|---|---|---|
| **Q1** | Cibles = **C1 session BFF** + **C3 IdP** | C4 `/api/notes` = **conséquence observée**, jamais cible indépendante |
| **Q2** | Compte **dédié** `revoke-target.lab`, `enabled=false` réversible | les **5 comptes S05** et l'**admin** ne sont **jamais** touchés |
| **Q3** | Révoquer le **refresh token** + supprimer la **session BFF** | **mesurer** la fenêtre résiduelle des jetons d'accès ; pas de back-channel logout |
| **Q4** | **Aucun seuil a priori** | mesurer d'abord, proposer ensuite |
| **Q5** | Horodatages serveur, dernier refus **par cible** | **cible non observée = INCONNU**, jamais réussie |

## 4. Constats techniques établis — par lecture de code, non par mesure

Ces quatre constats sont **vérifiés dans les fichiers**, avec leur emplacement. Ils ne sont **pas** des
résultats d'essai : aucun retrait n'a encore été exécuté.

| # | Constat | Emplacement | Conséquence pour S06 |
|---|---|---|---|
| 1 | `canAccess()` décide sur **`session.roles`**, instantané capté à la connexion ; il ne relit ni l'IdP ni les jetons | `app/lib/authz.mjs` | un retrait de rôle côté IdP **ne se propage pas** tant que la session BFF vit → scénario **M02** |
| 2 | `/auth/logout` supprime la session locale et efface le cookie, **sans rien révoquer côté IdP** | `app/server.mjs:153-162` | la session Keycloak et les jetons **survivent** → scénario **M01** |
| 3 | Les jetons accès / ID / refresh sont stockés côté serveur, mais **aucun code de révocation, introspection ou back-channel logout n'existe** | `app/server.mjs:142` ; recherche `revok`/`logout` | la capacité de révocation est **à construire**, pas à activer → 06.3 puis 06.4 |
| 4 | `/api/notes` est protégée par la **session BFF**, pas par un jeton validé à chaque appel | `app/server.mjs`, routes `/api/notes` | **C4 n'est pas une cible indépendante** ; conforme à la décision Q1 |

**Cibles réellement présentes :** session BFF en mémoire (`Map()`), jetons côté serveur, IdP Keycloak,
API de test `/api/notes`. **Absentes :** second RP ou client séparé, cache, réplique, révocation RFC 7009,
back-channel logout, introspection. Une cible absente n'est **pas** couverte par défaut.

## 5. Ce qui n'existe pas encore — vérifié dans le dépôt

| Élément | État constaté |
|---|---|
| Code applicatif S06 (retrait, révocation) | **0 fichier** |
| Tests S06 | **0 fichier** |
| Compte `revoke-target.lab` dans les fixtures | **absent** |
| Mesures de délai par cible | **aucune** |
| Scénarios M01–M06 exécutés | **aucun** |
| Preuve d'essai S06 | **aucune** |
| Planification `Sprint-06/` (5 fiches SS + README + prompts) | **intacte, non modifiée** |

## 6. Ce qui reste INCONNU

Tous les délais sont inconnus, faute de mesure : délai de retrait effectif par cible ; fenêtre résiduelle
d'un jeton d'accès après révocation du refresh token ; comportement d'une session BFF vivante après
suspension du compte ; délai de propagation d'un retrait de rôle. **Aucun de ces éléments n'est estimé,
extrapolé ou présenté comme acquis.** Conformément à Q4, **aucun seuil** n'est fixé.

## 7. Réserve amont — état après la capture du 09-11

La cérémonie WebAuthn de S05 était **BLOCKED**. Elle est **réussie et capturée** depuis
([S05-8](../../Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md)) : `ENROL_OK`, **`UV obtenue : true`**,
authentificateur virtuel `ctap2`/`internal`, compteur de signature 0 → 1, aucune boîte système.

**Deux captures restent attendues côté S05** (action sensible autorisée, OTP seul refusé) et le bandeau
de limite B3 n'est pas cité. **Ces réserves ne bloquent pas S06** : les cibles décidées en Q1 proviennent
de **S04, prouvé sur composants réels (22/22)**, et la mesure d'un retrait de session, de rôle ou de jeton
ne dépend pas de l'enrôlement d'un facteur. Elles ne peuvent pas non plus être refermées par un travail
de S06.

## 8. Risques identifiés à ce stade

| Risque | Nature | Traitement prévu |
|---|---|---|
| Présenter M02 comme un échec à corriger | biais de mesure | M02 a pour **résultat attendu un écart architectural à publier** ; interdiction de le « corriger » pendant la mesure |
| Confondre panne et refus | interprétation | panne d'infrastructure = **BLOCKED**, distinct de refus fonctionnel et distinct d'INCONNU |
| Toucher un compte hors périmètre | destruction | seul `revoke-target.lab` ; `enabled=false` réversible ; jamais les 5 comptes S05 ni l'admin ; jamais `-v` |
| Fixer un seuil déguisé | dérive de Q4 | la fenêtre d'observation est explicitement un **paramètre de protocole**, ajustable, non un critère d'acceptation |
| Compter C4 comme cible indépendante | surestimation de la couverture | Q1 la classe en conséquence observée |
| Affaiblir les assertions pour obtenir du vert | régression | mêmes assertions rejouées ; les refus sûrs S04/S05 doivent rester verts |

## 9. Conditions de reprise — non engagées

Pour engager **06.3**, il faudra un feu vert explicite. Le travail prévu, tel qu'inscrit au contrat :
écrire les tests des scénarios **M01 à M06 avant tout comportement**, constater le **rouge attendu** en
environnement valide, et n'implémenter qu'ensuite en **06.4**, avec rejeu des **mêmes assertions**.
La création du compte `revoke-target.lab` et toute suspension/restriction relèvent de **06.4**, pas avant.

**Rien de tout cela n'est commencé.** Le présent bilan s'arrête à ce constat.

## 10. Périmètre et autorisations — inchangés

Laboratoire synthétique, réseau local, données fictives, aucune dépense, arrêt non destructif.
**Ni pilote, ni G3+, ni production.** Travaux sur la **logique** ; l'interface visuelle n'est pas engagée
(interface cible et MVP en S09). Aucune autorisation nouvelle n'est créée par ce document.

## 11. Contrôles effectués et limites

**Contrôles :** comptage réel des fichiers et des tests S06 dans le dépôt ; recherche du compte
`revoke-target` dans les fixtures ; vérification que la planification `Sprint-06/` est intacte ;
relecture des quatre constats de code avec emplacement ; transcription des décisions depuis la réponse
explicite de l'opérateur ; liens relatifs vérifiés ; scan de secrets.

**Limites :** bilan d'étape sur un sprint **non implémenté** ; aucune mesure, aucun délai, aucun seuil ;
les constats sont issus de la **lecture du code**, non d'essais ; le sandbox n'a ni Docker ni navigateur,
les essais relèveront du poste. **Transmission :** en attente du feu vert pour 06.3.

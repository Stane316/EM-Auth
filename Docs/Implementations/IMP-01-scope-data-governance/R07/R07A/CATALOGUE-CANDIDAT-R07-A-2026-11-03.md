# R07-A — Catalogue candidat de données demandables

**Revue documentaire :** 2026-11-03 UTC

**Checkout examiné :** `eb4e1dec0efc3ca7303d73e230cf3e2302411850` (`arena/b6e9d1a0-em-auth`)

**Portée :** préparation R07-A uniquement, exemples synthétiques et revue des sources du dépôt. Aucun formulaire/API de demande n’a été trouvé ou créé; aucune donnée réelle n’a été consultée, extraite ou transférée.

## 1. Décision provisoire de catalogue

**Allowlist de données réellement demandables : vide — BLOCKED jusqu’à décision compétente.**

Aucun champ/catégorie ne peut être déclaré nécessaire ou accessible à une personne requérante à partir des sources présentes. R01-C a identifié des exemples de laboratoire mais aucun flux client, responsable/propriétaire de flux nommé, finalité approuvée, périmètre de demande, destination ou durée. Le backlog et le guide US-024 exigent un inventaire champ-par-champ et un responsable; la baseline dit qu’aucun workflow de demande produit n’est présent.

La table suivante est un **inventaire de candidats techniques synthétiques à revoir**, pas une allowlist, un catalogue produit, une promesse d’accès, ni une liste complète de données. Tous les éléments restent exclus des réponses ou exports réels jusqu’à confirmation de la finalité, nécessité, autorité, accès, destination et rétention. Aucun test sur corpus réel n’est autorisé par ce document.

## 2. Inventaire candidat — exemples trouvés dans le laboratoire

| ID | Catégorie / champ vu dans source synthétique | Source actuelle | Finalité démontrée par la source | Évaluation pour une demande | Owner / rôle / destination | Conservation / sensibilité | Décision actuelle |
|---|---|---|---|---|---|---|---|
| C-01 | Identifiant de sujet `subject` / claim `sub` | `app/fixtures/users.json`; mapping de session dans `app/server.mjs` | Liaison de la session fictive au sujet du labo; pour la demande de démo, pointer vers le profil fictif sélectionné | Décision porteur : inclure uniquement le `subject` synthétique de l’utilisateur fictif dans la réponse de démo; jamais une réponse réelle | Owner de la démo : porteur EM AUTH; destinataire de réponse réel inconnu | Session en mémoire dans le BFF; aucune durée de conservation de demande réelle documentée. Aucune classification juridique inférée | **INCLUS dans la mini-allowlist synthétique; EXCLU de toute réponse réelle** |
| C-02 | E-mail fictif `email` | `app/fixtures/users.json`; compte de test configuré par `app/scripts/setup-keycloak-client.mjs` | Attribut de profil de compte de laboratoire; rendu dans la réponse de démonstration fictive | Décision porteur : inclure seulement l’adresse de la fixture réservée du sujet fictif; aucun courriel réel ni notification | Owner de la démo : porteur EM AUTH; destinataire d’une demande réelle inconnu | Compte Keycloak de labo; rétention réelle/copies externes inconnues; domaines `example.com`/`example.org` réservés | **INCLUS dans la mini-allowlist synthétique; EXCLU de toute réponse réelle** |
| C-03 | Rôles `roles` (`reader`, `writer` dans les fixtures) | `app/fixtures/users.json`; autorisation du endpoint fictif dans `app/lib/authz.mjs` et `app/server.mjs` | Autoriser lecture/écriture de `/api/notes` dans la démonstration | Un rôle de démonstration n’est pas automatiquement une donnée à remettre à une personne requérante; aucune règle de demande/accès ne le prévoit | Admin/owner métier absent; BFF/API labo comme rôles techniques; demandeur/récepteur réel non défini | Rôles de fixture; durée de conservation d’un dossier ou historique de rôle inconnue | **EXCLU; synthétique seulement; permission de remise inconnue** |
| C-04 | Notes de démonstration `notes` | Réponse construite directement dans `app/server.mjs` pour `/api/notes` | Ressource fictive de démonstration, pas un dossier personnel ou corpus client | Contenu synthétique seulement; aucune donnée de demande réellement stockée ou disponible | BFF local et navigateur de démonstration; aucun owner d’application réel ni destinataire nommé | Pas de stockage métier observé pour les notes; aucune durée de données réelles applicable établie | **EXCLU de toute demande réelle; fixture de démo uniquement** |
| C-05 | Credential ID, clé publique et métadonnées de cérémonie WebAuthn (type d’appareil, état retiré, etc.) | `app/lib/mfa/webauthn-ceremony.mjs`, `app/lab/s05-lab.mjs` | Démonstration de l’enrôlement et de la vérification de facteur | Aucun lien à un workflow de demande US-024. Ne pas inclure dans un jeu de demande de personne sans décision distincte; secrets/valeurs d’assertion non copiés | BFF et authentificateur de labo; owner, tiers, destinataire et autorité de remise inconnus | Store en mémoire selon le module; traitement/copies propres à un appareil/fournisseur non qualifiés | **EXCLU; hors catalogue de demande pour ce préflight** |
| C-06 | Cookie de session, CSRF, jetons OIDC, challenge, code d’autorisation ou secret de configuration | `app/server.mjs`, `app/lib/csrf.mjs`, `app/lib/oidc.mjs`, setup Keycloak | Contrôle de session/protocole et configuration du laboratoire | **Jamais** champs de réponse ou artefacts à exporter dans ce catalogue; aucune valeur n’est reproduite | BFF/IdP de laboratoire; secrets accessibles au processus/config locale selon conception. Aucun destinataire de demande | Sensibles d’authentification; détails réels et conservation inconnus | **EXCLU explicitement; ne pas collecter/afficher dans preuve ou réponse** |
| C-07 | Journal de labo : date, événement, sujet/acteur, code de résultat et champs de contexte selon appel | `app/lab/s05-lab.mjs`; fichier local `app/lab-journal-s05.log` ignoré par Git | Observabilité du laboratoire MFA/récupération | Les événements ne sont pas un jeu de données de demande approuvé. Ne pas exposer le journal entier; champs et accès doivent être revus avant tout scénario futur | Owner du journal et lecteur autorisé non identifiés; destination observée locale au banc uniquement | Écriture locale append et mémoire; rotation, suppression, conservation et accès non définis | **EXCLU; journal de démonstration, pas source d’export** |

## 3. Scénario synthétique approuvé pour le tabletop R07-B

Le porteur a décidé la mini-allowlist de démonstration : `subject` et `email` fictifs inclus; `roles` et secrets exclus. Le cas ci-dessous exprime cette décision sans créer une API ni prétendre qu’un test applicatif a été exécuté.

- Identifiant d’essai fictif : `SYN-REQ-001`.
- Demande fictive : le sujet `sample-subject-01` demande `subject`, `email` et `roles`.
- Résultat nominal simulé : `subject` + e-mail de la fixture réservée peuvent être rendus à ce demandeur fictif dans la démo; `roles` sont omis.
- Résultat si identité/rôle non établi : aucun champ n’est rendu; statut générique et identifiant de cas seulement, transmis logiquement à `OWNER_PROJET_EM_AUTH` (porteur) pour revue, sans canal réel.
- Aucun compte réel, sélecteur de rôle comme preuve d’identité, endpoint de demande, message ou transfert réel n’est utilisé.

Ce scénario est une décision/procédure synthétique; ce n’est pas une exécution produit ni une preuve/acceptation de l’AC-US024-01 ou -02.

## 4. Décisions/questions bloquantes

1. R01-C : quel owner des flux et approbateur peut qualifier le périmètre, les finalités et les catégories? Tant que non désigné, seules les sources synthétiques sont utilisables.
2. Quelle catégorie de demande et quel champ sont dans le périmètre produit? La présence dans une fixture ne suffit pas à rendre un champ demandable.
3. Qui vérifie l’identité/le rôle du demandeur, qui peut consulter une réponse, et quel canal contrôlé reçoit une demande? R03 et R07-B n’ont pas qualifié ces acteurs/canaux.
4. Quelle destination, relation de responsabilité, localisation, durée et procédure de suppression s’appliquent aux demandes et aux réponses? Toutes restent `INCONNU`.
5. Qui approuve la finalité/nécessité et l’exclusion champ-par-champ? Cette revue n’émet aucun avis juridique ni délai.

La porte générale demeure : ne pas démarrer de demande/traitement réel tant qu’une destination, un rôle, une obligation ou un responsable reste non qualifié; escalader seulement après identification d’un canal/autorité mandatés. Aucun contact externe n’a été effectué.

## 5. État AC et portée de cette préparation

| AC | Rôle R07 | État source avant cette préparation | Résultat de ce livrable |
|---|---|---|---|
| AC-US024-01 | Primaire R07-A; appui R07-C | Implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE` dans le registre courant | Catalogue candidat documentaire créé; aucun owner/catégorie réelle ni nécessité confirmés; critère non vérifié et non accepté |
| AC-US024-02 | Primaire R07-B; appui R07-C | Implémentation `NON COMMENCÉE`; verdict `NON EXÉCUTÉ`; acceptation `NON ACCEPTÉE` | Hors du périmètre primaire R07-A; aucun canal/owner réel n’est identifié, donc routage réel `BLOCKED` |

Aucun registre canonique n’a été modifié. Le contrôle de documents ou la présence de cette table ne change pas les états d’implémentation, de vérification ou d’acceptation.

## 6. Sources consultées

- `Docs/Implementations/IMP-01-scope-data-governance/R07/R07A/PROMPT.md` et `R07/SPRINT-MASTER.md` — portée R07-A, prérequis et gate vers R07-B.
- `Docs/Implementations/IMP-01-scope-data-governance/R01/R01C/MATRICE-FLUX-FINALITES-R01-C-2026-11-03.md` et `REGISTRE-DECISIONS-R01-C-2026-11-03.md` — checkout précédent examiné; flux labo, owners et finalités réelles inconnus.
- `Docs/Product-Management/PRODUCT_BACKLOG.md` — texte canonique US-024 et AC-US024-01/02.
- `Docs/Product-Management/STORY_STATUS_REGISTER.csv` et `ACCEPTANCE_REGISTER.md` — état courant non exécuté/non accepté; aucune mise à jour faite.
- `Docs/Product-Management/IMPLEMENTATION-PLAN/AC-IMPLEMENTATION-CROSSWALK.csv` et `PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv` — AC-US024-01 est primaire R07-A, AC-US024-02 primaire R07-B.
- `Docs/Product-Management/Verification-Guides/US-024.md` — revue champ-par-champ, owner/destinataire, données synthétiques et limites.
- Code/fixtures cités dans la table — inspection statique, pas exécution de test ou service.

Les sources `Blueprint/` sont historiques seulement; aucune décision n’en est tirée.

## 7. Compte rendu du préflight R07-A

**État d’entrée revalidé :** branche `arena/b6e9d1a0-em-auth`, commit `db555b0f2a3b4f14411625af507d323f74116da0`; branche distante au même SHA et arbre propre. Les critères AC-US024-01/02 correspondent au backlog; la trace Phase 5 attribue AC-US024-01 à R07-A et AC-US024-02 à R07-B. Les deux AC restent, dans `STORY_STATUS_REGISTER.csv`, implémentation `NON COMMENCÉE`, verdict `NON EXÉCUTÉ`, acceptation `NON ACCEPTÉE`.

**Commandes et résultats de cette revue :**

- `python scripts/phase5/check_phase5_plan.py` — `PASS statique Phase 5 — 14 sprints, 43 sous-phases, 66/66 AC primaires; liens et sources vérifiés.` Le script confirme qu’il s’agit d’un contrôle documentaire uniquement, sans test produit ni acceptation.
- `git diff --check` — code de sortie 0, aucune sortie.
- Contrôle local des liens Markdown relatifs du README et du présent catalogue — liens résolus.

**Tests produit :** non lancés. La tâche n’a apporté aucun changement de comportement applicatif; aucun formulaire, API ou environnement de demande produit n’est identifié. Le scénario `SYN-REQ-001` est seulement une procédure de table-top proposée, pas une exécution, un `PASS` ni une preuve d’AC.

**Résultat R07-A :** préparation documentaire disponible; catalogue réel et allowlist restent **BLOCKED**. Les préconditions de catalogue produit (catégories d’identité et périmètre de demande décidés par un owner) ne sont pas établies. Ne pas passer à une demande ou réponse réelle et ne pas ouvrir R07-B sur une cible réelle. Toute suite synthétique doit rester étiquetée comme simulation et suivre sa porte propre.

## Addendum — mini-allowlist de laboratoire acceptée par le porteur

Le catalogue de la section 1 reste exact pour le **catalogue/allowlist de demandes réelles** : il demeure vide et bloqué. À la suite de la décision du porteur du 2026-11-03, la démo `EMAUTH-SYNTH-WEB-01` a maintenant une mini-allowlist de démonstration seulement :

- inclure `subject` et `email` fictifs de fixtures réservées (`example.com`/`example.org`) dans une simulation de réponse au profil de laboratoire;
- ne pas inclure `roles`;
- exclure strictement mot de passe, OTP, clés, secrets, cookies, sessions, jetons, assertions/challenges et journal complet;
- ne collecter, afficher ni transférer aucune donnée réelle.

C’est une décision de l’unique owner produit/technique du projet pour ses propres fixtures synthétiques; elle ne vaut pas validation juridique, réponse à un sujet réel, interface de demande existante ou acceptation d’AC-US024-01. Le propriétaire logique de routage R07-B est également le porteur; aucun canal réel n’est sélectionné. La trace du tabletop est dans [`../R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md`](../R07B/RAPPORT-TABLETOP-R07-B-2026-11-03.md), la gouvernance dans [`../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).

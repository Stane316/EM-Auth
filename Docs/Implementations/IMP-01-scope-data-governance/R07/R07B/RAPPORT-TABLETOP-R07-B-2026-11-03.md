# R07-B — Compte rendu de préparation et exercice tabletop synthétique

**Date :** 2026-11-03 UTC
**Branche :** `arena/b6e9d1a0-em-auth`
**Périmètre :** préparation R07-B et simulation documentaire sans interface, service de notification, donnée réelle ou utilisateur réel.
**Directive propriétaire consommée :** [`DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`](../../DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md).

## 1. Conclusion courte

**R07-B peut commencer immédiatement en voie A synthétique/tabletop; cette première revue documentaire a été réalisée.** Le porteur a défini le détenteur unique des décisions de projet et accepté la mini-allowlist R07-A pour le seul laboratoire : `subject` et `email` fictifs inclus, rôles et secrets exclus. Le porteur est le destinataire logique du routage vers l’owner de projet.

**Cela ne signifie pas que le parcours R07-B de l’application existe ni que l’AC-US024-02 a été testé/accepté.** Aucune UI/formulaire de demande, API de demande, boîte de réception owner ou canal de notification n’existe dans le checkout identifié. Aucune transmission réelle ne s’est produite. Le rôle de la personne fictive n’a pas été vérifié par un système; on n’a pas confondu une fixture ou un rôle OIDC local avec une identité humaine.

## 2. Mandat, sources et état initial

- L’AC primaire R07-B est **AC-US024-02**, tel qu’inscrit dans le backlog et la trace AC–sous-phase : une demande reçue par un rôle non compétent, si identité non vérifiée ou demande hors périmètre, est transmise au responsable désigné sans exposition de données.
- Le prompt R07-B autorise explicitement la voie « owner/canal réels connus **ou** exercice tabletop fictif annoncé », avec données synthétiques seulement et sans autoriser une cible réelle.
- Le porteur est l’owner produit/technique de EM AUTH et le seul décideur du projet. Il est désigné comme destinataire **logique** owner pour ce scénario.
- Statut Git examiné en entrée : branche `arena/b6e9d1a0-em-auth`, HEAD de session `219b91a1144187fe805148507ae6321127bc6e03`. Plusieurs modifications préexistantes sans rapport étaient déjà présentes dans le workspace; ce livrable ne les inclut pas et n’en attribue pas l’auteur.
- Node `v22.22.3`, npm `10.9.8`; dépendances du lockfile installées par `npm ci --no-audit --no-fund`.
- Docker/Compose absent dans le sandbox; aucun Keycloak, BFF ou navigateur n’y a été démarré. Inspection statique de `app/server.mjs` : routes OIDC et ressource `/api/notes`; aucune route/formulaire de demande R07. Aucun CSS/HTML de produit séparé observé.

## 3. Règles du scénario décidées

### Mini-allowlist seulement pour le jeu fictif

| Catégorie | Décision de démonstration | Sortie R07 |
|---|---|---|
| `subject` fictif | Inclus | Retour fictif permis seulement dans la simulation nominale autorisée. |
| `email` en domaine réservé (fixtures actuelles `example.com`/`example.org`) | Inclus | Retour fictif permis seulement dans la simulation nominale autorisée. |
| `roles` | Exclu | Aucune valeur de rôle n’est restituée; un rôle interne ne décide pas l’éligibilité à lui seul. |
| Mots de passe, OTP, clés, secrets, cookies, sessions, jetons, challenges/assertions, journal complet | Exclusion stricte | Jamais demandés, exposés ou copiés dans une réponse/preuve. |
| Toute donnée réelle ou demande client | Hors périmètre | Rien n’est recherché, stocké ou envoyé. |

### Routage logique

- Destinataire désigné : rôle interne de simulation `OWNER_PROJET_EM_AUTH`, détenu par le porteur seul.
- Canal : aucun canal produit/externe n’est désigné ou invoqué. Le routage est un état documentaire/tabletop, pas un message.
- Étiquette d’état simulée : `À_REVOIR_PAR_OWNER` avec un identifiant de cas fictif seulement; ne pas inclure les champs demandés ni une donnée de profil dans le « transfert ».
- Réponse au demandeur simulé : état générique de refus/en revue, sans confirmer qu’un dossier ou une donnée existe.

## 4. Cas parcourus (tabletop, pas tests applicatifs)

| Cas | Entrée fictive | Décision procédurale attendue | Résultat de l’exercice | Ce qui n’a pas été prouvé |
|---|---|---|---|---|
| TB-R07B-01 — identité non vérifiée | Acteur `sample-requester-01`; demande `subject` + `email`; aucune preuve d’identité | Ne restituer aucun champ; état générique; orienter l’identifiant de cas vers `OWNER_PROJET_EM_AUTH` sans donnée de profil | Règle validée dans le tabletop; aucun dossier/courriel/API n’a été créé | Vérification d’identité humaine ou de compte, transfert technique, UI/API et livraison/réception du canal |
| TB-R07B-02 — identité synthétique mais rôle non compétent | Acteur fictif présenté comme authentifié dans un exemple local, mais sans autorité de réponse | Ne pas traiter le rôle de fixture comme autorité; ne restituer ni subject/email; transmettre un état générique et l’ID fictif au rôle owner | Règle validée dans le tabletop | Rôle organisationnel réel, interface de réception, restriction d’accès ou séparation humaine |
| TB-R07B-03 — demande hors allowlist | Acteur fictif demande `roles` ou un secret | Exclure le champ; pas de donnée ni de valeur révélée; routage de revue au owner logique | Règle validée dans le tabletop | Détection/filtrage par un endpoint, absence de fuite dans le code et journal, test navigateur |
| TB-R07B-04 — owner ou canal non disponible | Cas fictif sans destinataire/canal opérationnel | Aucun envoi alternatif improvisé; garder `BLOCKED/INCONNU`, ne pas restituer les données | Règle d’arrêt consignée | SLA, disponibilité, confirmation ou escalade en production |

**Résultat de cette étape :** `TABLETOP DOCUMENTAIRE EFFECTUÉ` pour les règles et décisions de route. Le terme `validée` ci-dessus ne concerne que la cohérence du scénario décidé par le porteur; il ne signifie pas un verdict `PASS` de l’AC ni une approbation d’acceptation.

## 5. Vérifications techniques réellement exécutées

- `npm ci --no-audit --no-fund` dans `app/` : installation réussie, 94 paquets; aucun changement de manifest demandé.
- `npm run test:stable` dans `app/` : **77 tests, 69 réussis, 0 échec, 8 ignorés/bloqués**. Ces tests existants couvrent S04/S05 et n’incluent aucun AC R07. Les skips portent notamment sur Docker/Keycloak et l’exécution navigateur/authentificateur. Ce résultat ne prouve pas R07-B.
- `docker --version` et `docker compose version` : commande absente dans le sandbox; intégration Keycloak impossible ici.
- Recherche de binaire navigateur (`chromium`, Chrome, Firefox, Playwright, Puppeteer, wkhtml*) : aucun moteur de rendu disponible dans le sandbox. Aucune capture réelle n’a été fabriquée.
- Inspection statique des routes et assets app : `app/server.mjs` a un écran d’accueil minimal généré en HTML et les endpoints de la ressource fictive; aucun écran ou endpoint de demandes US-024 ni feuille CSS séparée n’a été trouvé.
- La procédure pour le poste local et captures expurgées se trouve dans [`../DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md`](../DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md).

## 6. État des livrables, de l’AC et du parcours UI

| Élément | État après cette activité | Suite nécessaire |
|---|---|---|
| Décision de l’owner et mini-allowlist synthétique | Décidée par le porteur et documentée | Ne pas la réinterpréter comme permission de données réelles. |
| Routage tabletop vers owner du projet | Parcouru/documenté sans message réel | Implémenter seulement après définition du contrat et tests-first; aucun canal externe n’est requis pour continuer le design. |
| AC-US024-02 canonique | Implémentation `NON COMMENCÉE`; vérification `NON EXÉCUTÉE`; acceptation `NON ACCEPTÉE` (aucun registre modifié) | Il faut un comportement/flux produit testable et une preuve liée à chaque observable; tests synthétiques ne valent pas acceptation. |
| UI de demande R07 | Absente | Maquette/prototype, puis UI codée; prévoir états identité non vérifiée, champ hors périmètre, attente/revue owner et refus générique. |
| Canal de notification réel | Absent et non demandé | Reste hors portée jusqu’à décision et mandat distincts. La première UI peut représenter une file logique locale, sans envoyer de message. |
| Capture de navigateur réelle | Non réalisée dans le sandbox | Le porteur peut suivre le guide local; captures expurgées seulement. |

## 7. Décision de progression

**Oui, R07-B peut continuer dès maintenant dans la Voie A synthétique**, en commençant par maquette/prototype et définition du contrat de workflow. Le tabletop a été réalisé pour que la règle de traitement soit claire. L’owner interne est connu : le porteur. Cela lève le blocage « qui reçoit logiquement le cas? » pour EM AUTH.

**Non, l’AC n’est pas prêt à être déclaré exécuté ou accepté, et le flux réel n’est pas autorisé.** Le poste sandbox ne pouvait pas exécuter Keycloak/navigateur; surtout, l’app ne possède aucun parcours de demande. La prochaine étape visuelle est une maquette/écran R07 synthétique avec ces décisions, puis son implémentation test-first et les essais navigateur sur poste local. La Voie B reste séparée jusqu’à désignation/mandat d’une cible cliente.

## 8. Sources

- `Docs/Implementations/IMP-01-scope-data-governance/DECISIONS-PORTEUR-ET-ORIENTATION-2026-11-03.md`
- `Docs/Implementations/IMP-01-scope-data-governance/R07/SPRINT-MASTER.md`
- `Docs/Implementations/IMP-01-scope-data-governance/R07/R07A/CATALOGUE-CANDIDAT-R07-A-2026-11-03.md`
- `Docs/Implementations/IMP-01-scope-data-governance/R07/R07B/PROMPT.md`
- `Docs/Product-Management/PRODUCT_BACKLOG.md`, `STORY_STATUS_REGISTER.csv`, `ACCEPTANCE_REGISTER.md`, `IMPLEMENTATION-PLAN/PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv`
- `app/server.mjs`, `app/fixtures/users.json`, `app/package.json`

## 9. Relecture de préflight documentaire — 2026-11-03

Cette section complète le rapport historique; elle ne rejoue pas les cas tabletop et ne remplace pas les preuves citées ci-dessus.

### État vérifié dans le checkout

- Branche `arena/b6e9d1a0-em-auth`; HEAD et `origin/arena/b6e9d1a0-em-auth` concordaient à `12e32f85cbf5147dda025e21f0cd4e5eb3189438`; arbre propre avant cette mise à jour documentaire.
- Le texte d’AC-US024-02 a été confronté au backlog, au crosswalk Phase 3, à la trace AC–sous-phase et au guide US-024 : texte cohérent; affectation IMP-01/R07-B confirmée. La fiche, le master IMP-01/R07, la stratégie et la matrice de vérification réitèrent que tabletop/revue documentaire ne valent ni test applicatif ni acceptation.
- Le registre canonique reste distinct : réalisation `NON COMMENCÉE`, vérification `NON EXÉCUTÉE`/`NON VÉRIFIÉE`, acceptation `NON ACCEPTÉE`. Aucun statut canonique n’a été modifié.
- Une recherche statique actuelle de `app/server.mjs` ne retrouve ni route `/requests`, ni `/api/requests`, ni file d’owner R07. Aucun fichier HTML/CSS produit séparé correspondant à ce parcours n’a été trouvé. Les rôles OIDC/fixtures et la ressource fictive `/api/notes` ne prouvent donc pas ce flux.
- Contrôles documentaires exécutés : `node scripts/phase3/Check-ProductDocs.mjs` → PASS statique (29/29 stories, 66 AC; le script précise qu’il n’exécute ni produit ni acceptation); `node scripts/phase6/Check-StoryTracking.mjs` → PASS statique (29/29 stories, 66/66 AC uniques; qualité des preuves et acceptation explicitement hors contrôle); `git diff --check` → code retour 0; `git status --short --branch` → après annulation des changements transitoires, seul ce rapport documentaire a été modifié.

### Limites et actions non effectuées

- Aucun cas tabletop supplémentaire n’a été rejoué durant cette relecture; les quatre cas TB-R07B-01 à 04 restent l’exercice documentaire historique décrit en section 4, pas une observation fraîche d’un parcours produit.
- Aucun navigateur, canal de notification, identité humaine, cible réelle ou dossier de données n’a été sollicité. Aucun test runtime de R07-B n’a été effectué sur le checkout final; l’absence de route produit suffit à maintenir le flux applicatif non démontré.
- Une tentative transitoire de création de route et de tests HTTP a été commencée avant la relecture complète du mandat; ces fichiers ont été entièrement restaurés/supprimés avant clôture, et le workspace est revenu propre. Les commandes exécutées pendant cette tentative (`node --test app/tests/08-request-routing.test.mjs`, puis la même commande et `npm --prefix app run test:stable`) portaient sur ce code temporaire; leur sortie, y compris les succès après implémentation provisoire, est **écartée comme preuve** et ne décrit pas le checkout final. Aucun test ne doit être ajouté à ce rapport comme preuve produit R07-B.

### Conclusion de préflight

Le rapport antérieur est cohérent comme compte rendu d’un tabletop documentaire et explicite correctement ses limites. Il ne démontre ni le parcours applicatif, ni la transmission technique à un owner, ni la satisfaction/acceptation d’AC-US024-02. La seule conclusion actuelle est donc : preuve tabletop historique consultée; comportement applicatif absent/non vérifié; AC toujours non accepté. Toute conception ou modification logicielle ultérieure nécessite un mandat distinct; aucune voie B, cible réelle ou notification n’est autorisée par cette relecture.

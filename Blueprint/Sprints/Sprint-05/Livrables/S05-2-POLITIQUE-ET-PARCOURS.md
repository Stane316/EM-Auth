# S05.2 — Politique MFA candidate et parcours synthétiques (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-05-2-POLITIQUE-PARCOURS](../SS-05-2-POLITIQUE-PARCOURS.md) · **Sprint :** [Sprint-05](../README.md) · **Amont :** [05.1 + décisions Q1–Q4](S05-1-FICHE-MANDAT-PREREQUIS.md) · **Aval :** [SS-05-3](../SS-05-3-TEST-FIRST.md)
**Statut : DOCUMENTAIRE RENDU — politique et parcours CANDIDATS, non approuvés, NON EXÉCUTÉS. Aucun code, configuration, facteur, navigateur ni test créé.**

> **Mandat :** Q1–Q4 approuvées le 04-11 (G2 étendue au périmètre synthétique S05 ; authentificateurs **virtuels d'abord** ; **simulation de rôles** ; **localhost**) + feu vert explicite 05.2. Ce livrable est une **étude documentaire** : il définit des candidats à valider, il ne configure rien et n'exécute rien.
> **Vocabulaire de statut utilisé partout ci-dessous :** `DÉCIDÉ` = approuvé par vous · `CANDIDAT` = ma proposition, **à valider** · `RECOMMANDATION` = mon conseil argumenté · `CONSTAT` = fait vérifié · `INCONNU` = non établi.

---

## 1. Périmètre et garde-fous

**Inclus (documentaire) :** profils et actions sensibles comme **catégories**, paramètres WebAuthn, parcours d'enrôlement / authentification forte / action sensible / perte / récupération, matrice d'exceptions, séparation facteur‑sessions‑copies, questions S06.

**Exclus et interdits dans ce livrable comme dans la suite sans mandat :** aucun AAL/certification attribué automatiquement ; aucune dégradation silencieuse vers OTP/SMS ; aucune désactivation générale de MFA ; aucun achat, compte externe, service public, client réel, phishing sur personne réelle ; aucune donnée biométrique ni justificatif réel ; aucun accès d'urgence improvisé.

**CONSTAT — ancrage documentaire :** les exigences sont lisibles dans le dépôt ([REQUIREMENTS.md](../../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [traçabilité](../../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md)). Le cahier v3 est **approuvé selon votre confirmation** ; la roadmap est validée. Les preuves S04 sont **effectivement disponibles** (banc réel + BFF/OIDC, T‑10 vert). **S01–S02 ne sont pas réputés exécutés.**

## 2. Profils et actions sensibles — catégories à valider (pas de rôles contractuels inventés)

| Catégorie | Description candidate | Exigence de preuve candidate | Statut |
|---|---|---|---|
| **P1 — profil ordinaire** | Consultation et actions non sensibles | Session authentifiée ; MFA selon politique retenue | CANDIDAT |
| **P2 — profil à privilèges** | Administration, gestion des facteurs et des habilitations | **MFA résistante au phishing + UV + preuve fraîche** | CANDIDAT (REQ-13-05) |
| **P3 — opérateur de support** | Initie ou approuve une récupération | Compte habilité nominatif + MFA forte ; **rôles mutuellement exclusifs par dossier** | CANDIDAT (REQ-13-08) |

**Actions sensibles candidates (liste à valider, non exhaustive et non contractuelle) :** enrôlement/ajout d'un facteur ; retrait d'un facteur ; changement de contact ou de canal ; élévation de privilège ; modification d'habilitation ; validation d'une récupération ; export de données ; toute opération d'administration.

**RECOMMANDATION :** ne pas figer maintenant une liste définitive de rôles ni un niveau d'assurance contractuel. Retenir la **règle** : « toute action listée sensible exige une preuve forte **et fraîche** », et faire valider la liste par vous (question **D1**, §10).

## 3. Politique WebAuthn candidate

### 3.1 Origine, RP ID, challenge

| Paramètre | Valeur candidate (labo) | Justification / limite | Statut |
|---|---|---|---|
| **Origine** | `http://localhost:3000` | `DÉCIDÉ` par Q4 (localhost, cohérent S04). `localhost` est traité comme contexte potentiellement fiable par les navigateurs — **à vérifier sur le navigateur réellement utilisé**, pas supposé | CANDIDAT sur origine exacte, DÉCIDÉ sur localhost |
| **RP ID** | `localhost` | Le RP ID ne contient **ni schéma ni port** ; il doit correspondre au domaine de l'origine. Une origine non conforme doit être **refusée** (S05-T04) | CANDIDAT |
| **Challenge** | Aléatoire côté serveur, **≥ 32 octets**, **usage unique**, lié à la session + au compte + au type d'opération, **TTL 2 min** | Anti-rejeu et anti-mélange d'opérations. Valeurs chiffrées = candidates | CANDIDAT / RECOMMANDATION |
| **Attestation** | `none` en labo | Sans attestation vérifiée, **aucune affirmation sur la certification de l'authentificateur** n'est possible | RECOMMANDATION |
| **Type de credential** | Découvrable `preferred` (à ajuster selon le parcours UX retenu) | Influence l'expérience « passkey » ; à valider avec le test UX | CANDIDAT |

### 3.2 Vérification utilisateur (UV) et facteurs — la politique décide, pas le nom « passkey »

| Contexte | UV candidate | Facteurs exigés | Conséquence si non satisfait |
|---|---|---|---|
| **Enrôlement d'un facteur** | `required` | Session appropriée + invitation valide + UV | Refus, aucun facteur lié |
| **Authentification P1** | `preferred` | WebAuthn ; si UV non obtenue, la session est marquée **preuve faible** | Accès non sensible possible ; **action sensible refusée** |
| **Authentification P2 / action sensible** | **`required`** | WebAuthn **avec UV** + **fraîcheur** (§3.3) | **Refus** ; assistance sûre, jamais de bascule OTP/SMS |
| **Récupération sensible** | `required` pour les opérateurs | MFA forte des 2 opérateurs + preuve indépendante + double contrôle | Refus / suspension + escalade |

**Règle explicite (REQ-13-05) :** un **OTP seul ne satisfait pas** l'exigence d'une action sensible. **Aucune dégradation silencieuse** n'est proposée : en l'absence de facteur compatible, l'action est **refusée** et une assistance sûre est offerte.

**Anti-confusion assurance :** « passkey », un geste biométrique ou une cérémonie WebAuthn réussie **n'attestent ni un AAL ni une certification**. Ce qui sera consigné à chaque essai : **origine et RP ID effectivement vérifiés, UV effectivement obtenue (drapeau), presence utilisateur, type d'authentificateur (virtuel/physique), éligibilité et état de sauvegarde de la credential, compteur de signature**. Aucun niveau d'assurance ne sera déclaré sans politique approuvée et preuve correspondante.

### 3.3 Fraîcheur (REQ-13-20)

**CANDIDAT :** fenêtre de fraîcheur **5 minutes** pour une action sensible ; **réauthentification exigée à chaque opération** pour les actions les plus critiques (validation de récupération, changement d'habilitation). **Un rafraîchissement silencieux de session n'est jamais une nouvelle preuve.** Fenêtre = paramètre à valider (**D2**).

## 4. Parcours candidats

Chaque parcours comporte **préconditions, acteurs, décision, échec, trace minimale**. Tous sont **NON EXÉCUTÉS**.

### PARCOURS A — Enrôlement d'un facteur (REQ-13-04 · S05-T01, T02)

- **Préconditions :** mandat d'enrôlement ; identité fictive vérifiée sans ambiguïté ; **invitation à durée limitée, usage unique, liée au destinataire** ; session appropriée au bon compte.
- **Acteurs fictifs :** `alice.lab` (destinataire), `support-init.lab` (émet l'invitation).
- **Décision :** lier la credential **au seul compte destinataire**, après vérification de l'origine/RP ID, du challenge et de l'**UV requise**.
- **Échecs attendus :** invitation **expirée**, **rejouée**, **non autorisée** ou **mauvais destinataire** → **aucune activation, aucun facteur lié**, refus tracé. Rapprochement ambigu → refus + escalade.
- **Trace minimale :** identifiant de dossier, compte fictif, horodatage, décision, motif de refus, navigateur/authentificateur (virtuel ou physique), drapeau UV. **Aucun secret, aucun QR, aucun PIN.**

### PARCOURS B — Authentification forte et action sensible (REQ-13-05, REQ-13-20 · S05-T03, T04, T05)

- **Préconditions :** facteur enrôlé ; politique UV/fraîcheur connue ; environnement de test contrôlé.
- **Acteurs :** `alice.lab` (P1), `admin.lab` (P2, fictif).
- **Décision :** autoriser l'action sensible **seulement si** preuve WebAuthn conforme (origine + RP ID + challenge + **UV**) **et fraîche**.
- **Échecs attendus :** origine/RP ID non conformes → refus ; facteur absent/incompatible → **refus** + assistance sûre ; OTP seul → refus ; preuve ancienne → refus (pas de rafraîchissement silencieux admis).
- **Trace minimale :** action demandée, décision, motif, UV obtenue ou non, fraîcheur calculée, type d'authentificateur. **Aucune biométrie ni secret archivé** — uniquement des drapeaux booléens.

### PARCOURS C — Perte déclarée et suspension (REQ-13-09 · S05-T08, T09)

- **Préconditions :** demande de perte reçue sur un canal labo fictif ; identité rapprochée.
- **Acteurs :** `alice.lab`, `support-init.lab`.
- **Décision :** **retirer ou suspendre** l'ancien facteur selon procédure ; **notifier** par canal adapté ; ouvrir un dossier de récupération.
- **Échecs attendus :** notification impossible ou canal suspect → **tracer et escalader**, ne rien exposer à un mauvais destinataire ; réutilisation du facteur retiré → **refus par le service de test**.
- **Trace minimale :** dossier, facteur concerné (identifiant non secret), statut avant/après, tentative de notification et résultat, escalade.
- **Limite explicite :** le retrait côté service **ne démontre pas** la révocation des sessions ouvertes ni l'effacement des copies synchronisées (§6).

### PARCOURS D — Récupération sensible à double contrôle (REQ-13-08 · S05-T06, T07, T08)

- **Préconditions :** **preuve indépendante** disponible ; **deux opérateurs habilités distincts** ; cible (compte) et canal **stables** depuis l'ouverture du dossier.
- **Acteurs fictifs :** `alice.lab` (demandeuse), `support-init.lab` (initiateur), `support-appro.lab` (approbateur), `mallory.lab` (usurpateur).
- **Décision :** nouvel authentificateur autorisé **seulement après** preuve indépendante **et** approbation par un habilité **différent de l'initiateur**, avec MFA forte et fraîche des deux.
- **Échecs attendus :** preuve insuffisante → refus + escalade ; **initiateur = approbateur** (même compte, y compris via une autre session) → refus ; approbateur non habilité → refus ; **cible ou canal modifié en cours de dossier** → **invalidation/suspension** et nouvelle vérification ; nouveau contact fourni par le demandeur seul → **pas une preuve indépendante** → refus/suspension.
- **Trace minimale :** dossier, rôles et comptes fictifs distincts, décision de chacun, motif, notification, escalade. **Aucun justificatif réel.**
- **Limite structurelle (Q3) :** en simulation, la **règle technique** est exercée ; l'**indépendance humaine** n'est **pas démontrée**. Voir [guide dédié](S05-GUIDE-SEPARATION-HUMAINE.md).

### PARCOURS E — Assistance sûre, accessibilité, poste partagé (REQ-13-30, REQ-13-31 · S05-T05, T10)

- **Préconditions :** parcours en français ; utilisateur fictif bloqué (facteur absent, clavier seul, lecteur d'écran, connexion interrompue) ou poste partagé.
- **Décision :** proposer **assistance humaine sûre** ou **alternative forte approuvée** ; **jamais** de désactivation générale de MFA. Sur poste partagé, empêcher l'exposition des données et sessions après fermeture/expiration.
- **Échecs attendus :** session précédente ou information sensible encore accessible → **échec** ; assistance inaccessible → réserve UX tracée, contrôles critiques non abaissés.
- **Trace minimale :** dispositif, obstacle, assistance proposée, décision, exposition constatée ou non. **Aucune promesse de conformité WCAG** sans évaluation dédiée.

## 5. Matrice d'exceptions (comportement attendu, sans dégradation)

| Situation | Décision attendue | Interdit | REQ / scénario |
|---|---|---|---|
| Facteur absent ou incompatible | Refus de l'action sensible + assistance sûre | Bascule silencieuse OTP/SMS | 13-05, 13-30 · T05 |
| OTP seul présenté pour une action sensible | Refus | Équivalence OTP = MFA résistante au phishing | 13-05 · T03 |
| Origine ou RP ID non conforme | Refus | Assouplir la vérification pour « faire passer » | 13-05 · T04 |
| Preuve ancienne / rafraîchissement silencieux | Refus, réauthentification demandée | Confondre refresh et nouvelle preuve | 13-20 · T03 |
| Invitation expirée / rejouée / mauvais destinataire | Aucune activation | Prolonger ou réutiliser l'invitation | 13-04 · T02 |
| Nouveau contact = seule « preuve » | Refus / suspension | Traiter un canal fourni par le demandeur comme indépendant | 13-08 · T06 |
| Initiateur = approbateur, ou non habilité | Refus + escalade | Auto-approbation, contournement par 2e session | 13-08 · T07 |
| Notification impossible | Tracer + escalader ; poursuite seulement si preuve + double contrôle | Exposer des données à un mauvais destinataire | 13-09 · T08 |
| Aucun approbateur disponible | **Attente** ; action sensible refusée | Dégradation improvisée, approbateur de complaisance | 13-08 · T07/T08 |
| Facteur retiré réutilisé | Refus par le service de test | Affirmer une révocation globale | 13-09 · T09 |
| Poste partagé / session précédente visible | Échec à corriger | Laisser données/sessions accessibles | 13-31 · T10 |
| Panne navigateur / authentificateur / IdP | **BLOCKED** (précondition) | Compter une panne comme rouge fonctionnel ou comme PASS | Méthode S05 §7 |

## 6. Retrait du facteur ≠ sessions ≠ copies synchronisées (relais S06)

**Trois objets distincts, à ne jamais confondre :**

1. **Credential retirée côté service** → le service de test doit la refuser. **Vérifiable en S05** dans son périmètre.
2. **Sessions et jetons déjà émis** → restent potentiellement valides ailleurs. **Non couvert par S05.**
3. **Copies d'une passkey synchronisée chez un fournisseur** → le retrait côté service **n'efface pas** la copie. **Non couvert par S05.**

**Questions préparées pour S06 (à instruire seulement sur feu vert distinct) :** comment révoquer sessions et jetons sur **toutes** les cibles ; quel délai maximal acceptable ; comment traiter les copies synchronisées et l'information utilisateur ; quelle preuve de révocation globale produire ; comment gérer les jetons hors ligne déjà émis. **Aucun lancement automatique de S06.**

**Accès d'urgence (REQ-13-10) :** il exige une **procédure et un mandat distincts**, fortement authentifié, surveillé et indépendant de la dépendance couverte. **Il ne contourne pas automatiquement la MFA** et n'est **pas** implémenté ni testé ici. Statut : **hors périmètre S05.2, à instruire séparément**.

## 7. Correspondance exigences ↔ parcours (vérifiée dans le dépôt, couverture non présumée)

| REQ | Intitulé | Parcours | Scénarios | Couverture S05.2 |
|---|---|---|---|---|
| REQ-13-04 | Enrôlement contrôlé | A | T01, T02 | Documentaire défini ; **test NON EXÉCUTÉ** |
| REQ-13-05 | Privilèges protégés | B, E | T03, T04, T05 | Idem |
| REQ-13-08 | Récupération vérifiée | D | T06, T07, T08 | Idem ; **séparation humaine non démontrée** |
| REQ-13-09 | Perte et notification | C | T08, T09 | Idem ; sessions = S06 |
| REQ-13-10 | Accès d'urgence | — | — | **Hors périmètre**, procédure/mandat distincts |
| REQ-13-20 | Fraîcheur action sensible | B | T03 | Idem |
| REQ-13-30 | Accessibilité et assistance | E | T05, T10 | Idem ; aucune conformité affirmée |
| REQ-13-31 | Équipements partagés | E | T10 | Idem |

**Réserve méthode :** un scénario S05 **ne satisfait pas nécessairement toute une exigence**. La couverture intégrale reste à établir par les tests (05.3) puis les essais (05.4).

## 8. Niveaux de preuve à distinguer impérativement en 05.3/05.4

| Niveau | Ce qu'il prouve | Ce qu'il ne prouve pas |
|---|---|---|
| **Test unitaire / double** | La logique de décision | Le comportement d'un vrai navigateur ou IdP |
| **Navigateur réel + authentificateur virtuel** (retenu par Q2) | Cérémonie WebAuthn réelle, origine/RP ID, drapeaux UV | La compatibilité d'une clé physique ou d'un téléphone réel |
| **Navigateur réel + authentificateur physique autorisé** | Compatibilité effective du matériel | Rien si non exécuté — **absence = limite documentée** |
| **Simulation de support** (retenu par Q3) | La règle technique du double contrôle | L'indépendance de deux personnes réelles |
| **Deux humains habilités** | La séparation humaine | **NON DISPONIBLE** ; bloquant pour un pilote réel |

## 9. Transmission à 05.3

Entrées prêtes pour [SS-05-3](../SS-05-3-TEST-FIRST.md) : catégories de profils (§2), paramètres WebAuthn candidats (§3), 5 parcours avec préconditions/acteurs/décision/échec/trace (§4), matrice d'exceptions (§5), séparation facteur‑sessions‑copies (§6), correspondance REQ (§7), niveaux de preuve (§8), comptes fictifs et questions R1–R5 du [guide séparation humaine](S05-GUIDE-SEPARATION-HUMAINE.md).

**Ce qui manque encore pour écrire les tests :** validation des paramètres **D1–D4** (§10) et réponses **R1–R5** du guide. **Aucun test n'est écrit à ce stade** ; 05.3 attend un **feu vert distinct**.

## 10. Décisions D1–D4 : VALIDÉES par l'utilisateur (04-11-2026)

> **Mise à jour :** vous avez validé **D1** (catégories P1/P2/P3 et liste d'actions sensibles en l'état, ajustable ensuite), **D2** (fraîcheur 5 min + réauthentification à chaque opération critique), **D3** (UV `required` pour enrôlement/P2/action sensible, `preferred` en P1), **D4** (challenge ≥ 32 octets, TTL 2 min, attestation `none`). Ces valeurs sont désormais encodées dans `app/fixtures/s05-policy.json` et **assertées par les tests 05.3** (`S05-CTR-01` à `S05-CTR-05`). Le tableau ci-dessous est conservé pour trace de la décision.

### 10bis. Décisions à prendre (historique, avec recommandations)

| # | Question | Options | **Ma recommandation** |
|---|---|---|---|
| **D1** | Valider les **catégories P1/P2/P3** et la liste d'actions sensibles (§2) ? | A. Valider en l'état / B. Ajuster (précisez) / C. Différer | **A. Valider en l'état** comme base de test, quitte à ajuster plus tard |
| **D2** | **Fraîcheur** d'une action sensible : fenêtre proposée ? | A. 5 min + réauth à chaque opération critique / B. 2 min / C. Toujours réauthentifier | **A.** Bon compromis sécurité/usage au labo ; **C** est le plus strict si vous préférez |
| **D3** | **UV** : `required` pour enrôlement, P2 et actions sensibles ; `preferred` en P1 avec marquage « preuve faible » ? | A. Oui / B. `required` partout | **A.** ; **B** est plus strict mais peut bloquer des authentificateurs sans UV — à décider selon le matériel réellement disponible |
| **D4** | **Challenge** ≥ 32 octets, usage unique, TTL 2 min ; **attestation `none`** en labo (donc aucune affirmation de certification) ? | A. Valider / B. Ajuster | **A. Valider** ; l'attestation vérifiée sortirait du périmètre 0 € |

## 11. Contrôles effectués, limites, risques

**Contrôles réellement effectués pour ce livrable :** lecture de `SS-05-2` et `SS-05-3` ; **extraction des énoncés REQ-13-04/05/08/09/10/20/30/31 dans le dépôt** (pas d'invention) ; vérification des liens relatifs ; scan de secrets ; conservation intégrale des documents de planification existants.

**Limites :** politique **candidate, non approuvée** ; **aucun scénario exécuté** ; navigateurs du poste **INCONNUS** (à recenser avant 05.4) ; comportement réel de `localhost` comme contexte sécurisé **à vérifier** sur le navigateur employé ; authentificateurs physiques **non testés** ; séparation humaine **non démontrée** ; sessions/copies synchronisées **hors périmètre** (S06).

**Risques maîtrisés par conception :** AAL non démontré → aucun niveau déclaré ; canal compromis considéré comme preuve → refus ; auto-approbation → refus y compris multi-sessions ; dégradation silencieuse → interdite ; panne infra → classée BLOCKED et non comme résultat fonctionnel.

**Décisions consignées ce tour :** Q1–Q4 (05.1 §8) ; feu vert 05.2. **Décisions consignées depuis :** D1–D4 et R1–R5 validées le 04-11-2026 (voir §10 et [journal S05](JOURNAL-EXECUTION-S05.md)). **En attente : feu vert 05.4.**

**Note export — liens hors Blueprint :** les sources `EM-AUTH/…` citées par les fiches de sprint (P05, P06, P13, UX) **n'existent pas dans ce dépôt** ; ce sont des **absences volontaires hors Blueprint**, signalées, non corrigées. Les équivalents présents sous `Blueprint/Documentation/` ont été utilisés et liés.

---

## Checkpoint

**05.2 documentaire rendu. Arrêt après cette unité.** Aucune configuration, aucun facteur, aucun test créé. J'attends vos validations **D1–D4**, vos réponses **R1–R5** (guide de séparation humaine) et un **feu vert explicite pour 05.3** (tests d'abord). Silence ≠ accord.

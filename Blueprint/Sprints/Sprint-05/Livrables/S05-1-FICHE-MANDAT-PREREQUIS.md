# S05.1 — Mandat et prérequis MFA / WebAuthn / récupération (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-05-1-MANDAT-PREREQUIS](../SS-05-1-MANDAT-PREREQUIS.md) · **Sprint :** [Sprint-05](../README.md) · **Amont :** [bilan S04](../../Sprint-04/Livrables/S04-5-BILAN-RELAIS-S05.md)
**Statut : DOCUMENTAIRE RENDU — Q1–Q4 RÉPONDUES (04-11, voir §8). Mandat G2 S05 ÉTENDU (Q1 approuvée). 05.2 documentaire engagé sur feu vert. Aucun code, facteur, navigateur, appareil ni test créé/exécuté à ce stade.**

> **Mise à jour 04-11 :** l'utilisateur a répondu Q1–Q4 et donné le feu vert 05.2. La présente fiche conserve l'état du checkpoint initial (§1–§7) ; les décisions effectives sont consignées en **§8** et dans le [journal S05](JOURNAL-EXECUTION-S05.md). L'exécution technique (05.3/05.4) s'inscrit désormais dans le **périmètre synthétique autorisé** (Q1), avec authentificateurs **virtuels d'abord** (Q2), **simulation de rôles** (Q3, voir [guide séparation humaine](S05-GUIDE-SEPARATION-HUMAINE.md)) et **localhost** (Q4) ; elle reste subordonnée à un environnement valide et à la couverture de chaque action.

> **Mandat reçu :** « je t'accorde mon feu vert pour le sprint 05 » + Tronc commun + Prompt 05.1. Ce feu vert **ouvre le sous-sprint documentaire 05.1**. Conformément au tronc commun, une **étude documentaire** est possible sans G2, mais **toute configuration/écriture/test exige un mandat G2 couvrant explicitement S05 et chaque action**. Ce livrable vérifie les preuves S04, qualifie la portée G2 pour S05, recense les inconnues et **marque l'exécution BLOCKED** en l'état.

---

## 1. Activité 1 — Décisions et preuves S04 effectivement disponibles (vérifié, pas supposé)

| Élément | État effectif (cette session) | Preuve |
|---|---|---|
| **S04 exécuté + clôturé labo** | **OUI** — clôture labo validée par l'utilisateur (04-11) | [Bilan S04.5](../../Sprint-04/Livrables/S04-5-BILAN-RELAIS-S05.md), journal S04 |
| **Banc réel (S03)** | **OUI** — Keycloak 26.8.1 + PG 18.6 opérationnels sur le poste | [Preuve T-10 vert](../../Sprint-04/Livrables/S04-PREUVE-T10-POSTE.txt) (reçue ce jour) |
| **Connexion OIDC fictive (BFF)** | **OUI** — Code+PKCE S256 réel nominal PASS sur le poste | [Preuve réel poste](../../Sprint-04/Livrables/S04-4-PREUVE-REEL-POSTE.txt) (22/22) |
| **Versions/contrôles observés** | openid-client 6.8.9, express 5.3.0 ; session/CSRF/authz testés | Catalogue S04.4 |
| **S01–S02** | **Non attestés exécutés** (documentaire) | — |
| **Cahier officiel v3** | **Approuvé selon confirmation utilisateur** (tronc commun ce jour) | Tronc commun Prompt 05.1 |
| **Roadmap** | Validée | Référentiel |

**Conclusion activité 1 :** les prérequis techniques S04 (banc + BFF + OIDC) **existent réellement** et sont prouvés. S05 peut s'appuyer dessus **sans les re-préparer**. **Aucun plan n'est présenté comme un résultat** ; seuls les éléments ci-dessus, prouvés, sont retenus.

## 2. Activité 1bis — Portée G2 pour S05 (le point bloquant)

- **G2 existante (DEC-07, 04-11) :** banc synthétique borné (fictif, isolé, 0 €), couvre **S03**. **Extension S04** confirmée explicitement (Q1, 04-11 : code BFF/app fictive, client OIDC fictif, réseau local, 0 €, arrêt non destructif).
- **Le « feu vert sprint 05 » est un signal nouveau**, mais il **ne détaille pas** la couverture de chaque action technique S05 : **WebAuthn, authentificateurs (virtuels/physiques), navigateurs, identités/facteurs fictifs, parcours de récupération, deux opérateurs, réseau, conservation, arrêt**.
- **Règle du tronc commun :** « vérifie un mandat G2 couvrant explicitement S05 et chaque action technique avant configuration, écriture ou test. Sinon limite-toi à l'étude documentaire et marque BLOCKED. »
- **Décision : exécution technique S05 = BLOCKED** tant qu'une **extension G2 explicite S05** n'est pas documentée (Q1 ci-dessous). Le **documentaire 05.1/05.2 peut avancer** (autorisé sans G2).

## 3. Activité 3 — Inventaire des moyens (à confirmer, RIEN n'est présumé possédé)

| Moyen | État | Note |
|---|---|---|
| **Navigateurs** (Chrome/Edge/Firefox, versions, support WebAuthn) | **INCONNU** | À recenser avec accord sur le poste ; aucun navigateur présumé |
| **Authentificateur virtuel** (ex. authentificateur virtuel DevTools/WebAuthn, ou logiciel) | **INCONNU / à autoriser** | Peut faciliter des scénarios automatisés ; ne prouve pas la compatibilité physique |
| **Authentificateur physique** (clé de sécurité, téléphone) | **INCONNU** | **Aucun achat implicite** ; testé seulement s'il existe, est disponible et autorisé ; absence = limite documentée, pas preuve de compatibilité |
| **Contexte sécurisé / RP ID / origine** | **À définir** | WebAuthn exige un contexte sécurisé ; `http://localhost` est un contexte sécurisé labo (comme S04) ; RP ID/origine à fixer |
| **Deux opérateurs humains distincts** | **NON DISPONIBLE en l'état** | DEC-04 : opérateur « toi et moi » (1 humain + agent). **Séparation humaine réelle non démontrée** ; 2 humains habilités à requalifier avant tout pilote réel |
| **Canal de notification fictif / support** | **INCONNU** | À définir (fictif) ; aucun canal réel présumé |

## 4. Activité 4 — Rôles fictifs nécessaires (aucune personne réelle identifiée)

| Rôle fictif | Fonction | Réalité |
|---|---|---|
| **Demandeur** | Utilisateur fictif qui enrôle / perd son facteur | Identité fictive (ex. alice.lab) |
| **Support initiateur** | Initie une demande de récupération | Rôle fictif |
| **Approbateur distinct** | Approuve la récupération (double contrôle) | Rôle fictif ; **indépendance humaine réelle NON démontrée** |
| **Observateur** (si disponible) | Trace/observe sans secret | Optionnel |

> **Important :** une **simulation de rôles par un seul opérateur** peut exercer une règle technique, mais **ne démontre pas la séparation humaine de deux opérateurs**. Aucun double contrôle humain effectif n'est affirmé sans preuve.

## 5. Activité 5 — Règles d'arrêt (à appliquer dès qu'un mandat existera)

Arrêt immédiat si : **donnée réelle ou secret détecté** (mot de passe, OTP, PIN, QR, jeton, biométrie, justificatif) ; **appareil non autorisé** ; **exposition hors périmètre** ; **facteur bloqué** ; **contrôle de sécurité désactivé** ; **retrait du mandat**. **Aucune suppression** de compte/facteur/volume hors autorisation explicite. Preuves **expurgées** systématiquement.

## 6. Questions bloquantes (avec recommandations) — décision utilisateur attendue

| # | Question | Options | **Recommandation agent** |
|---|---|---|---|
| **Q1** | **Extension G2 à S05** : approuver la portée synthétique S05 (WebAuthn synthétique, facteurs/identités fictifs, récupération simulée, réseau local, 0 €, arrêt non destructif) ? | A. Approuver / B. Ajuster / C. Refuser | **A. Approuver** la portée synthétique (lève le BLOCKED « mandat ») |
| **Q2** | **Authentificateurs** : virtuels uniquement pour démarrer, ou physiques si disponibles ? | A. Virtuels d'abord / B. Physiques si existants+autorisés / C. Les deux | **A. Virtuels d'abord** (0 € ; physique = limite documentée, testé seulement si existant et autorisé ensuite) |
| **Q3** | **Deux opérateurs / récupération** : simulation de rôles au labo, en attendant 2 humains habilités ? | A. Simulation labo / B. Attendre 2 humains | **A. Simulation labo** pour la règle technique ; **séparation humaine réelle NON démontrée**, à requalifier avant pilote |
| **Q4** | **Navigateurs + contexte sécurisé** : confirmer les navigateurs du poste et le contexte `http://localhost` (RP ID/origine labo) ? | A. localhost + navigateurs à recenser / B. Autre | **A. localhost** (contexte sécurisé labo, cohérent S04) ; recenser les navigateurs avec accord |

> **Tant que Q1–Q4 ne sont pas documentées : exécution technique S05 BLOCKED.** Le documentaire 05.2 (politique/parcours) peut être préparé sans G2, mais je m'arrête après 05.1 (unité courante) et j'attends vos réponses.

## 7. Transmission à 05.2

Relais vers [SS-05-2-POLITIQUE-PARCOURS](../SS-05-2-POLITIQUE-PARCOURS.md) : preuves S04 disponibles (§1), portée G2 à étendre (§2, Q1), moyens à confirmer (§3, Q2/Q4), rôles fictifs (§4, Q3), règles d'arrêt (§5). **05.2 (politique MFA/récupération, documentaire) peut être engagé après votre feu vert**, sans présumer l'exécution technique. Aucun scénario S05 exécuté ; tous **NON EXÉCUTÉS / BLOCKED** en l'état.

---

## 8. Décisions effectives Q1–Q4 (04-11, ANIAMBOSSOU Stane)

| # | Décision utilisateur | Portée / conséquence |
|---|---|---|
| **Q1** | **Extension G2 à S05 : APPROUVÉE** — portée synthétique : WebAuthn fictif, facteurs/identités fictifs, récupération simulée, réseau local, 0 €, arrêt non destructif. | Lève le BLOCKED « mandat » pour le **périmètre synthétique S05**. Chaque action technique doit rester dans cette portée ; hors périmètre = arrêt/demande. |
| **Q2** | **Authentificateurs : VIRTUELS D'ABORD** (0 €) ; physique testé seulement si existant + autorisé, sinon **limite documentée**. | Aucun achat. Compatibilité physique = NON DÉMONTRÉE tant que non testée ; absence = limite, pas un échec. |
| **Q3** | **Deux opérateurs : SIMULATION DE RÔLES au labo** en attendant 2 humains habilités ; **guide demandé** pour mettre en évidence la séparation humaine + réponses/constats attendus. | Guide rendu : [S05-GUIDE-SEPARATION-HUMAINE.md](S05-GUIDE-SEPARATION-HUMAINE.md). Séparation humaine réelle **NON DÉMONTRÉE** ; pilote réel bloqué sur ce point. |
| **Q4** | **Navigateurs + contexte sécurisé : LOCALHOST** (contexte sécurisé, cohérent S04). | Origine `http://localhost`, RP ID `localhost` pour le labo. Liste exacte des navigateurs du poste **à recenser** avant 05.4. |

**Feu vert 05.2 reçu (04-11)** → politique et parcours candidats rendus dans [S05-2-POLITIQUE-ET-PARCOURS.md](S05-2-POLITIQUE-ET-PARCOURS.md). **Arrêt après 05.2** ; 05.3 (tests d'abord) en attente d'un feu vert distinct.

---

## Checkpoint

**05.1 documentaire rendu.** Preuves S04 vérifiées disponibles ; **exécution technique S05 BLOCKED** (extension G2 explicite + prérequis Q1–Q4). Aucun code/facteur/appareil/test créé. **Arrêt après cette unité.** J'attends vos réponses **Q1–Q4** (recommandations ci-dessus) et un feu vert pour **05.2**. Silence ≠ accord ; aucune approbation non documentée présumée.

## Note export — liens hors `Blueprint`

Roadmap/gouvernance/exigences/exercices (`EM-AUTH/…`) : **absences volontaires hors `Blueprint`**, signalées, non corrigées. Liens internes relatifs. Aucun secret, biométrie ni donnée réelle publié.

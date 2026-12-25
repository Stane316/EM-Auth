# ACCEPTANCE_REGISTER — registre consolidé des critères et décisions

**Version :** 1.0 — consolidation documentaire Phase 7
**Source canonique des critères :** [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md)
**Sources des observations historiques :** [`PHASE_4_ACCEPTANCE_REGISTER.csv`](PHASE_4_ACCEPTANCE_REGISTER.csv) et les références listées par AC.
**Statut courant :** 66 AC — `NON EXÉCUTÉ` au sens d’une vérification actuelle Phase 6; 66 décisions — `NON ACCEPTÉE`.
**Portée :** registre documentaire. Il n’exécute pas de tests, ne transforme pas une référence en preuve et ne prend pas de décision à la place d’un propriétaire habilité.

## Règles de lecture

- Le critère textuel est copié du backlog; le scénario, attendu et observé reprennent la ligne Phase 4 correspondante.
- `Observé historiquement` décrit le constat transcrit dans le registre Phase 4; une suite ou un chemin de code cité n’est pas considéré comme exécuté par la Phase 7.
- `Verdict courant` vient du registre opérationnel Phase 6. Toute nouvelle exécution doit être consignée avec version, méthode, date et preuve dans ce registre et une fiche AC.
- Une story n’est acceptée que si tous ses critères applicables sont clos selon le workflow, puis acceptés par une autorité habilitée. Un `PASS` de test est distinct.
- Chaque référence de fichier est vérifiée relativement à la racine du dépôt. « Artefact présent » signifie seulement que le fichier existe; pas qu’il prouve le scénario.
- Les SHA historiques sont identifiés comme vérifiés dans le graphe Git courant seulement si l’objet est atteignable depuis `HEAD`; sinon ils restent rapportés/non vérifiés.

## Synthèse

| Epic | User stories | AC | Acceptées | Verdict courant |
|---|---:|---:|---:|---|
| EPIC-01 — Qualification, mandat et identité | 3 | 6 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-02 — Authentification et accès aux ressources | 4 | 11 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-03 — Sessions et preuve fraîche | 2 | 5 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-04 — Récupération et accès d'urgence | 3 | 7 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-05 — Suspension, retrait, droits et administration | 4 | 11 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-06 — Journaux, incidents, panne et exploitation | 7 | 14 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-07 — Données, minimisation et inclusion | 4 | 8 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |
| EPIC-08 — Sortie et économie | 2 | 4 | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |

**Total : 8 epics, 29 stories, 66 AC; 0 stories acceptées.**

## Registre détaillé par epic

### EPIC-01 — Qualification, mandat et identité

#### US-001 — Qualifier une application et son périmètre

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US001-01

**Critère canonique :** Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée.

**Scénario de vérification (référence Phase 4) :** Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée.

**Résultat attendu :** Étant donné une application candidate, lorsque son inventaire est approuvé, alors chaque entrée, API, propriétaire et responsable est identifié et rattaché à une preuve datée.

**Résultat observé historiquement :** No approved application/route inventory found.

**Méthode / niveau historique annoncé :** D — revue documentaire/inventaire; aucune cible approuvée.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `fe68e31` — objet atteignable depuis la branche courante; `b0ed4bc` — objet atteignable depuis la branche courante; `3f49f9f` — objet atteignable depuis la branche courante; `0b5847c` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01–S02 documentation only; no product AC completion identified.
**Guide opérationnel :** [Guide US-001](Verification-Guides/US-001.md).

##### AC-US001-02

**Critère canonique :** Étant donné un chemin d'accès direct non maîtrisé, lorsque la qualification est revue, alors ce chemin est déclaré hors couverture et l'application n'est pas présentée comme entièrement protégée.

**Scénario de vérification (référence Phase 4) :** Étant donné un chemin d'accès direct non maîtrisé, lorsque la qualification est revue, alors ce chemin est déclaré hors couverture et l'application n'est pas présentée comme entièrement protégée.

**Résultat attendu :** Étant donné un chemin d'accès direct non maîtrisé, lorsque la qualification est revue, alors ce chemin est déclaré hors couverture et l'application n'est pas présentée comme entièrement protégée.

**Résultat observé historiquement :** No approved application/route inventory found.

**Méthode / niveau historique annoncé :** D — revue documentaire/inventaire; aucune cible approuvée.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `fe68e31` — objet atteignable depuis la branche courante; `b0ed4bc` — objet atteignable depuis la branche courante; `3f49f9f` — objet atteignable depuis la branche courante; `0b5847c` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01–S02 documentation only; no product AC completion identified.
**Guide opérationnel :** [Guide US-001](Verification-Guides/US-001.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-002 — Faire approuver une opération de gestion d'accès

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US002-01

**Critère canonique :** Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage.

**Scénario de vérification (référence Phase 4) :** Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage.

**Résultat attendu :** Étant donné un ordre valide et approuvé, lorsque l'opérateur le présente, alors il est accepté avec identifiant et horodatage.

**Résultat observé historiquement :** An S06 order model exists; test results are reported on doubles. No human approval workflow observed.

**Méthode / niveau historique annoncé :** U — modèle d’ordre S06; approbation humaine O non démontrée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `0b5847c` — objet atteignable depuis la branche courante; `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01–S02 documentation; S06 synthetic order model.
**Guide opérationnel :** [Guide US-002](Verification-Guides/US-002.md).

##### AC-US002-02

**Critère canonique :** Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné.

**Scénario de vérification (référence Phase 4) :** Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné.

**Résultat attendu :** Étant donné un ordre absent, hors rôle ou visant un objet interdit, lorsque l'opération est demandée, alors aucune transition n'est exécutée et un refus expurgé est retourné.

**Résultat observé historiquement :** An S06 order model exists; test results are reported on doubles. No human approval workflow observed.; Role fixtures/order models exist; no real admin workflow or two-person approval.

**Méthode / niveau historique annoncé :** U — modèle d’ordre S06; approbation humaine O non démontrée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE; PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `0b5847c` — objet atteignable depuis la branche courante; `375e32e` — objet atteignable depuis la branche courante; `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01–S02 documentation; S06 synthetic order model.
**Guide opérationnel :** [Guide US-002](Verification-Guides/US-002.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-003 — Lier une identité individuelle et enrôler un compte

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US003-01

**Critère canonique :** Étant donné deux identités dont l'adresse e-mail coïncide, lorsque le rapprochement est ambigu, alors aucune liaison automatique n'est faite et le cas est suspendu/escaladé.

**Scénario de vérification (référence Phase 4) :** Étant donné deux identités dont l'adresse e-mail coïncide, lorsque le rapprochement est ambigu, alors aucune liaison automatique n'est faite et le cas est suspendu/escaladé.

**Résultat attendu :** Étant donné deux identités dont l'adresse e-mail coïncide, lorsque le rapprochement est ambigu, alors aucune liaison automatique n'est faite et le cas est suspendu/escaladé.

**Résultat observé historiquement :** Aucune collision de source d’identité ou cas ambigu identifiés dans les tests S05; ce critère n’a pas de résultat observé.

**Méthode / niveau historique annoncé :** U — fixtures/enrôlement; source d’identité et collision non testées.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `3f49f9f` — objet atteignable depuis la branche courante; `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01 identity qualification; S05 enrolment logic.
**Guide opérationnel :** [Guide US-003](Verification-Guides/US-003.md).

##### AC-US003-02

**Critère canonique :** Étant donné une invitation valable destinée au compte attendu, lorsque le destinataire l'accepte après autorisation, alors seul ce compte est activé; invitation expirée, rejouée ou destinée à un autre sujet ne crée aucun accès.

**Scénario de vérification (référence Phase 4) :** Étant donné une invitation valable destinée au compte attendu, lorsque le destinataire l'accepte après autorisation, alors seul ce compte est activé; invitation expirée, rejouée ou destinée à un autre sujet ne crée aucun accès.

**Résultat attendu :** Étant donné une invitation valable destinée au compte attendu, lorsque le destinataire l'accepte après autorisation, alors seul ce compte est activé; invitation expirée, rejouée ou destinée à un autre sujet ne crée aucun accès.

**Résultat observé historiquement :** Tests d’invitation/enrôlement S05 et capture virtuelle ENROL_OK/UV=true rapportés; pas d’intégration à une source d’identité réelle.

**Méthode / niveau historique annoncé :** U — fixtures/enrôlement; source d’identité et collision non testées.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01 identity qualification; S05 enrolment logic.
**Guide opérationnel :** [Guide US-003](Verification-Guides/US-003.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-02 — Authentification et accès aux ressources

#### US-004 — Authentifier un utilisateur ordinaire selon le risque

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US004-01

**Critère canonique :** Étant donné une politique de profil explicitement définie, lorsque l'utilisateur fournit une authentification conforme, alors une session authentifiée est créée sans lui accorder à elle seule des droits métier.

**Scénario de vérification (référence Phase 4) :** Étant donné une politique de profil explicitement définie, lorsque l'utilisateur fournit une authentification conforme, alors une session authentifiée est créée sans lui accorder à elle seule des droits métier.

**Résultat attendu :** Étant donné une politique de profil explicitement définie, lorsque l'utilisateur fournit une authentification conforme, alors une session authentifiée est créée sans lui accorder à elle seule des droits métier.

**Résultat observé historiquement :** S04 reports describe a lab OIDC BFF and local/host tests; dates and old commits are not verifiable in this clone.

**Méthode / niveau historique annoncé :** U/H — tests OIDC BFF de labo; politique de profil absente.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/02-enrolement.test.mjs](../../app/tests-s05/02-enrolement.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `9968f3f` — objet atteignable depuis la branche courante; `e055b02` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 lab login.
**Guide opérationnel :** [Guide US-004](Verification-Guides/US-004.md).

##### AC-US004-02

**Critère canonique :** Étant donné une politique inconnue ou un échec d'authentification, lorsque l'utilisateur tente l'accès, alors l'accès est refusé sans révéler l'existence d'un autre compte.

**Scénario de vérification (référence Phase 4) :** Étant donné une politique inconnue ou un échec d'authentification, lorsque l'utilisateur tente l'accès, alors l'accès est refusé sans révéler l'existence d'un autre compte.

**Résultat attendu :** Étant donné une politique inconnue ou un échec d'authentification, lorsque l'utilisateur tente l'accès, alors l'accès est refusé sans révéler l'existence d'un autre compte.

**Résultat observé historiquement :** T13-07 (rate limit/alerte) non exécuté; seuil, fenêtre et résultat observé absents.

**Méthode / niveau historique annoncé :** U/H — tests OIDC BFF de labo; politique de profil absente.

**Statut de preuve historique (Phase 4) :** `NON EXÉCUTÉE / INCONNUE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/02-enrolement.test.mjs](../../app/tests-s05/02-enrolement.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `9968f3f` — objet atteignable depuis la branche courante; `e055b02` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 lab login.
**Guide opérationnel :** [Guide US-004](Verification-Guides/US-004.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-005 — Protéger privilèges et actions sensibles par MFA résistante au phishing

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US005-01

**Critère canonique :** Étant donné une action classée sensible, lorsque la preuve forte requise est absente, invalide ou trop ancienne, alors l'action est refusée.

**Scénario de vérification (référence Phase 4) :** Étant donné une action classée sensible, lorsque la preuve forte requise est absente, invalide ou trop ancienne, alors l'action est refusée.

**Résultat attendu :** Étant donné une action classée sensible, lorsque la preuve forte requise est absente, invalide ou trop ancienne, alors l'action est refusée.

**Résultat observé historiquement :** S05 logic results are historical reports; browser capture covers enrollment only, not every sensitive action.

**Méthode / niveau historique annoncé :** U/H/B — logique MFA/HTTP; navigateur réel requis pour la cérémonie complète.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/03-action-sensible.test.mjs](../../app/tests-s05/03-action-sensible.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 MFA/WebAuthn.
**Guide opérationnel :** [Guide US-005](Verification-Guides/US-005.md).

##### AC-US005-02

**Critère canonique :** Étant donné une cérémonie WebAuthn requise, lorsque la preuve est valide et satisfait l'exigence de vérification utilisateur définie, alors la décision est liée à l'action et à la session attendues.

**Scénario de vérification (référence Phase 4) :** Étant donné une cérémonie WebAuthn requise, lorsque la preuve est valide et satisfait l'exigence de vérification utilisateur définie, alors la décision est liée à l'action et à la session attendues.

**Résultat attendu :** Étant donné une cérémonie WebAuthn requise, lorsque la preuve est valide et satisfait l'exigence de vérification utilisateur définie, alors la décision est liée à l'action et à la session attendues.

**Résultat observé historiquement :** La capture browser historique porte sur enrôlement; liaison de la preuve à une action sensible/session en browser n’est pas établie.

**Méthode / niveau historique annoncé :** U/H/B — logique MFA/HTTP; navigateur réel requis pour la cérémonie complète.

**Statut de preuve historique (Phase 4) :** `PREUVE BROWSER PARTIELLE / NIVEAU COMPLET BLOQUÉ — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/03-action-sensible.test.mjs](../../app/tests-s05/03-action-sensible.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 MFA/WebAuthn.
**Guide opérationnel :** [Guide US-005](Verification-Guides/US-005.md).

##### AC-US005-03

**Critère canonique :** Étant donné une indisponibilité du facteur, lorsque l'utilisateur demande une alternative, alors aucune désactivation globale de MFA ni substitution silencieuse par OTP n'est faite.

**Scénario de vérification (référence Phase 4) :** Étant donné une indisponibilité du facteur, lorsque l'utilisateur demande une alternative, alors aucune désactivation globale de MFA ni substitution silencieuse par OTP n'est faite.

**Résultat attendu :** Étant donné une indisponibilité du facteur, lorsque l'utilisateur demande une alternative, alors aucune désactivation globale de MFA ni substitution silencieuse par OTP n'est faite.

**Résultat observé historiquement :** S05 logic results are historical reports; browser capture covers enrollment only, not every sensitive action.

**Méthode / niveau historique annoncé :** U/H/B — logique MFA/HTTP; navigateur réel requis pour la cérémonie complète.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/03-action-sensible.test.mjs](../../app/tests-s05/03-action-sensible.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 MFA/WebAuthn.
**Guide opérationnel :** [Guide US-005](Verification-Guides/US-005.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-006 — Se connecter à un IdP par un flux OIDC lié à la transaction

**État d’implémentation de baseline :** `IMPLÉMENTÉE — À VÉRIFIER` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US006-01

**Critère canonique :** Étant donné une transaction OIDC valide, lorsque le code revient sur le callback attendu et que les paramètres/jetons sont valides, alors une session est créée pour le sujet attendu.

**Scénario de vérification (référence Phase 4) :** Étant donné une transaction OIDC valide, lorsque le code revient sur le callback attendu et que les paramètres/jetons sont valides, alors une session est créée pour le sujet attendu.

**Résultat attendu :** Étant donné une transaction OIDC valide, lorsque le code revient sur le callback attendu et que les paramètres/jetons sont valides, alors une session est créée pour le sujet attendu.

**Résultat observé historiquement :** S04 OIDC flow and test reports are historical; no test rerun in current checkout.

**Méthode / niveau historique annoncé :** U/H/I — tests transactionnels; IdP réel historique non rejoué ici.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/01-oidc-transaction.test.mjs](../../app/tests/01-oidc-transaction.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `9968f3f` — objet atteignable depuis la branche courante; `e055b02` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 OIDC BFF.
**Guide opérationnel :** [Guide US-006](Verification-Guides/US-006.md).

##### AC-US006-02

**Critère canonique :** Étant donné state/nonce/issuer/audience/signature/redirect incorrect, expiré ou rejoué, lorsque le callback est traité, alors aucune session n'est accordée.

**Scénario de vérification (référence Phase 4) :** Étant donné state/nonce/issuer/audience/signature/redirect incorrect, expiré ou rejoué, lorsque le callback est traité, alors aucune session n'est accordée.

**Résultat attendu :** Étant donné state/nonce/issuer/audience/signature/redirect incorrect, expiré ou rejoué, lorsque le callback est traité, alors aucune session n'est accordée.

**Résultat observé historiquement :** S04 OIDC flow and test reports are historical; no test rerun in current checkout.

**Méthode / niveau historique annoncé :** U/H/I — tests transactionnels; IdP réel historique non rejoué ici.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/01-oidc-transaction.test.mjs](../../app/tests/01-oidc-transaction.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `9968f3f` — objet atteignable depuis la branche courante; `e055b02` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 OIDC BFF.
**Guide opérationnel :** [Guide US-006](Verification-Guides/US-006.md).

##### AC-US006-03

**Critère canonique :** Étant donné une URL ou un host non approuvé, lorsque la redirection est évaluée, alors aucun open redirect ni substitution de destination n'est accepté.

**Scénario de vérification (référence Phase 4) :** Étant donné une URL ou un host non approuvé, lorsque la redirection est évaluée, alors aucun open redirect ni substitution de destination n'est accepté.

**Résultat attendu :** Étant donné une URL ou un host non approuvé, lorsque la redirection est évaluée, alors aucun open redirect ni substitution de destination n'est accepté.

**Résultat observé historiquement :** S04 OIDC flow and test reports are historical; no test rerun in current checkout.

**Méthode / niveau historique annoncé :** U/H/I — tests transactionnels; IdP réel historique non rejoué ici.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/01-oidc-transaction.test.mjs](../../app/tests/01-oidc-transaction.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `9968f3f` — objet atteignable depuis la branche courante; `e055b02` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 OIDC BFF.
**Guide opérationnel :** [Guide US-006](Verification-Guides/US-006.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-007 — Autoriser chaque requête côté ressource et bloquer les contournements

**État d’implémentation de baseline :** `IMPLÉMENTÉE — À VÉRIFIER` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US007-01

**Critère canonique :** Étant donné une session sans rôle requis ou un objet hors périmètre, lorsque la ressource est demandée, alors l'API refuse l'action.

**Scénario de vérification (référence Phase 4) :** Étant donné une session sans rôle requis ou un objet hors périmètre, lorsque la ressource est demandée, alors l'API refuse l'action.

**Résultat attendu :** Étant donné une session sans rôle requis ou un objet hors périmètre, lorsque la ressource est demandée, alors l'API refuse l'action.

**Résultat observé historiquement :** Synthetic `/api/notes` and resource guard exist; no client RP qualified.

**Méthode / niveau historique annoncé :** U/H — API synthétique; RP client et routes directes non qualifiés.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE LOCALE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `9968f3f` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 synthetic resource; S06 regressions.
**Guide opérationnel :** [Guide US-007](Verification-Guides/US-007.md).

##### AC-US007-02

**Critère canonique :** Étant donné un jeton de mauvais type, mauvaise audience, expiré ou invalide, lorsque l'API le reçoit, alors il est refusé.

**Scénario de vérification (référence Phase 4) :** Étant donné un jeton de mauvais type, mauvaise audience, expiré ou invalide, lorsque l'API le reçoit, alors il est refusé.

**Résultat attendu :** Étant donné un jeton de mauvais type, mauvaise audience, expiré ou invalide, lorsque l'API le reçoit, alors il est refusé.

**Résultat observé historiquement :** BFF-local route/header tests exist; no complete client route inventory.; Token-validation implementation/tests exist; client API coverage not established.

**Méthode / niveau historique annoncé :** U/H — API synthétique; RP client et routes directes non qualifiés.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE LOCALE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante; `9968f3f` — objet atteignable depuis la branche courante; `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 synthetic resource; S06 regressions.
**Guide opérationnel :** [Guide US-007](Verification-Guides/US-007.md).

##### AC-US007-03

**Critère canonique :** Étant donné un en-tête d'identité falsifié ou une voie directe non autorisée, lorsque la requête atteint la ressource, alors aucune identité n'est accordée par simple confiance à cet en-tête.

**Scénario de vérification (référence Phase 4) :** Étant donné un en-tête d'identité falsifié ou une voie directe non autorisée, lorsque la requête atteint la ressource, alors aucune identité n'est accordée par simple confiance à cet en-tête.

**Résultat attendu :** Étant donné un en-tête d'identité falsifié ou une voie directe non autorisée, lorsque la requête atteint la ressource, alors aucune identité n'est accordée par simple confiance à cet en-tête.

**Résultat observé historiquement :** BFF-local route/header tests exist; no complete client route inventory.

**Méthode / niveau historique annoncé :** U/H — API synthétique; RP client et routes directes non qualifiés.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE LOCALE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 synthetic resource; S06 regressions.
**Guide opérationnel :** [Guide US-007](Verification-Guides/US-007.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-03 — Sessions et preuve fraîche

#### US-008 — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions

**État d’implémentation de baseline :** `IMPLÉMENTÉE — À VÉRIFIER` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US008-01

**Critère canonique :** Étant donné une authentification réussie, lorsque la session est établie, alors son identifiant est renouvelé et le navigateur ne reçoit pas les jetons OIDC.

**Scénario de vérification (référence Phase 4) :** Étant donné une authentification réussie, lorsque la session est établie, alors son identifiant est renouvelé et le navigateur ne reçoit pas les jetons OIDC.

**Résultat attendu :** Étant donné une authentification réussie, lorsque la session est établie, alors son identifiant est renouvelé et le navigateur ne reçoit pas les jetons OIDC.

**Résultat observé historiquement :** Local session/CSRF behavior exists; session store is in-memory and lab-scoped.

**Méthode / niveau historique annoncé :** U/H — session et CSRF locale; pas de stockage partagé.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/04-recuperation.test.mjs](../../app/tests-s05/04-recuperation.test.mjs) — présent dans le checkout.
- [app/scripts/essais-s05-http.mjs](../../app/scripts/essais-s05-http.mjs) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 session/CSRF/logout.
**Guide opérationnel :** [Guide US-008](Verification-Guides/US-008.md).

##### AC-US008-02

**Critère canonique :** Étant donné une mutation protégée, lorsque le jeton CSRF manque ou est invalide, alors la mutation est refusée.

**Scénario de vérification (référence Phase 4) :** Étant donné une mutation protégée, lorsque le jeton CSRF manque ou est invalide, alors la mutation est refusée.

**Résultat attendu :** Étant donné une mutation protégée, lorsque le jeton CSRF manque ou est invalide, alors la mutation est refusée.

**Résultat observé historiquement :** Local logout exists; IdP/other RP sessions are not proven closed.

**Méthode / niveau historique annoncé :** U/H — session et CSRF locale; pas de stockage partagé.

**Statut de preuve historique (Phase 4) :** `PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/04-recuperation.test.mjs](../../app/tests-s05/04-recuperation.test.mjs) — présent dans le checkout.
- [app/scripts/essais-s05-http.mjs](../../app/scripts/essais-s05-http.mjs) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 session/CSRF/logout.
**Guide opérationnel :** [Guide US-008](Verification-Guides/US-008.md).

##### AC-US008-03

**Critère canonique :** Étant donné un logout local, lorsque la session RP est invalidée, alors le cookie rejoué est refusé et l'interface ne prétend pas que l'IdP ou les autres RP sont déconnectés sans observation.

**Scénario de vérification (référence Phase 4) :** Étant donné un logout local, lorsque la session RP est invalidée, alors le cookie rejoué est refusé et l'interface ne prétend pas que l'IdP ou les autres RP sont déconnectés sans observation.

**Résultat attendu :** Étant donné un logout local, lorsque la session RP est invalidée, alors le cookie rejoué est refusé et l'interface ne prétend pas que l'IdP ou les autres RP sont déconnectés sans observation.

**Résultat observé historiquement :** Local logout exists; IdP/other RP sessions are not proven closed.

**Méthode / niveau historique annoncé :** U/H — session et CSRF locale; pas de stockage partagé.

**Statut de preuve historique (Phase 4) :** `PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/04-recuperation.test.mjs](../../app/tests-s05/04-recuperation.test.mjs) — présent dans le checkout.
- [app/scripts/essais-s05-http.mjs](../../app/scripts/essais-s05-http.mjs) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 session/CSRF/logout.
**Guide opérationnel :** [Guide US-008](Verification-Guides/US-008.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-009 — Exiger une preuve fraîche pour une action sensible

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US009-01

**Critère canonique :** Étant donné une preuve fraîche conforme à la politique et liée à l'action demandée, lorsque l'action est évaluée, alors elle peut être autorisée sous réserve des autres droits.

**Scénario de vérification (référence Phase 4) :** Étant donné une preuve fraîche conforme à la politique et liée à l'action demandée, lorsque l'action est évaluée, alors elle peut être autorisée sous réserve des autres droits.

**Résultat attendu :** Étant donné une preuve fraîche conforme à la politique et liée à l'action demandée, lorsque l'action est évaluée, alors elle peut être autorisée sous réserve des autres droits.

**Résultat observé historiquement :** Freshness logic is tested in S05 reports; target policy is not approved.

**Méthode / niveau historique annoncé :** U — modèle de fraîcheur S05; profil métier non approuvé.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/05-cycle-vie.test.mjs](../../app/tests-s05/05-cycle-vie.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 freshness/action logic.
**Guide opérationnel :** [Guide US-009](Verification-Guides/US-009.md).

##### AC-US009-02

**Critère canonique :** Étant donné une preuve absente, ancienne ou remplacée seulement par un refresh silencieux, lorsque l'action est demandée, alors elle est refusée.

**Scénario de vérification (référence Phase 4) :** Étant donné une preuve absente, ancienne ou remplacée seulement par un refresh silencieux, lorsque l'action est demandée, alors elle est refusée.

**Résultat attendu :** Étant donné une preuve absente, ancienne ou remplacée seulement par un refresh silencieux, lorsque l'action est demandée, alors elle est refusée.

**Résultat observé historiquement :** Freshness logic is tested in S05 reports; target policy is not approved.

**Méthode / niveau historique annoncé :** U — modèle de fraîcheur S05; profil métier non approuvé.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s05/05-cycle-vie.test.mjs](../../app/tests-s05/05-cycle-vie.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 freshness/action logic.
**Guide opérationnel :** [Guide US-009](Verification-Guides/US-009.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-04 — Récupération et accès d'urgence

#### US-010 — Récupérer un compte avec preuve indépendante et double contrôle

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US010-01

**Critère canonique :** Étant donné une preuve indépendante insuffisante ou absente, lorsque la récupération est demandée, alors le dossier reste suspendu/refusé et aucun facteur n'est remplacé.

**Scénario de vérification (référence Phase 4) :** Étant donné une preuve indépendante insuffisante ou absente, lorsque la récupération est demandée, alors le dossier reste suspendu/refusé et aucun facteur n'est remplacé.

**Résultat attendu :** Étant donné une preuve indépendante insuffisante ou absente, lorsque la récupération est demandée, alors le dossier reste suspendu/refusé et aucun facteur n'est remplacé.

**Résultat observé historiquement :** S05 logic/HTTP recovery results are reported; roles and independent proof are simulated.

**Méthode / niveau historique annoncé :** U/H/O — recovery et HTTP avec rôles fictifs; deux opérateurs non démontrés.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 recovery model/HTTP role simulation.
**Guide opérationnel :** [Guide US-010](Verification-Guides/US-010.md).

##### AC-US010-02

**Critère canonique :** Étant donné que l'initiateur et approbateur sont le même compte (même ou autre session), lorsque la reprise est approuvée, alors elle est refusée.

**Scénario de vérification (référence Phase 4) :** Étant donné que l'initiateur et approbateur sont le même compte (même ou autre session), lorsque la reprise est approuvée, alors elle est refusée.

**Résultat attendu :** Étant donné que l'initiateur et approbateur sont le même compte (même ou autre session), lorsque la reprise est approuvée, alors elle est refusée.

**Résultat observé historiquement :** S05 logic/HTTP recovery results are reported; roles and independent proof are simulated.

**Méthode / niveau historique annoncé :** U/H/O — recovery et HTTP avec rôles fictifs; deux opérateurs non démontrés.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 recovery model/HTTP role simulation.
**Guide opérationnel :** [Guide US-010](Verification-Guides/US-010.md).

##### AC-US010-03

**Critère canonique :** Étant donné preuve suffisante et approbateur distinct mandaté, lorsque les étapes sont achevées, alors la reprise autorisée est tracée sans exposer le facteur.

**Scénario de vérification (référence Phase 4) :** Étant donné preuve suffisante et approbateur distinct mandaté, lorsque les étapes sont achevées, alors la reprise autorisée est tracée sans exposer le facteur.

**Résultat attendu :** Étant donné preuve suffisante et approbateur distinct mandaté, lorsque les étapes sont achevées, alors la reprise autorisée est tracée sans exposer le facteur.

**Résultat observé historiquement :** S05 logic/HTTP recovery results are reported; roles and independent proof are simulated.

**Méthode / niveau historique annoncé :** U/H/O — recovery et HTTP avec rôles fictifs; deux opérateurs non démontrés.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 recovery model/HTTP role simulation.
**Guide opérationnel :** [Guide US-010](Verification-Guides/US-010.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-011 — Retirer un facteur perdu et notifier l'utilisateur

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US011-01

**Critère canonique :** Étant donné un facteur perdu confirmé, lorsque le retrait est autorisé, alors ce facteur n'est plus accepté par le mécanisme d'authentification.

**Scénario de vérification (référence Phase 4) :** Étant donné un facteur perdu confirmé, lorsque le retrait est autorisé, alors ce facteur n'est plus accepté par le mécanisme d'authentification.

**Résultat attendu :** Étant donné un facteur perdu confirmé, lorsque le retrait est autorisé, alors ce facteur n'est plus accepté par le mécanisme d'authentification.

**Résultat observé historiquement :** Factor retirement and local journal notification are simulated; no external notification or global revocation.

**Méthode / niveau historique annoncé :** U/H — retrait local et notification simulée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 credential retirement/local notification.
**Guide opérationnel :** [Guide US-011](Verification-Guides/US-011.md).

##### AC-US011-02

**Critère canonique :** Étant donné une notification impossible, lorsque le changement est enregistré, alors l'échec est tracé et escaladé; le système ne prétend pas que la notification a abouti.

**Scénario de vérification (référence Phase 4) :** Étant donné une notification impossible, lorsque le changement est enregistré, alors l'échec est tracé et escaladé; le système ne prétend pas que la notification a abouti.

**Résultat attendu :** Étant donné une notification impossible, lorsque le changement est enregistré, alors l'échec est tracé et escaladé; le système ne prétend pas que la notification a abouti.

**Résultat observé historiquement :** Factor retirement and local journal notification are simulated; no external notification or global revocation.

**Méthode / niveau historique annoncé :** U/H — retrait local et notification simulée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 credential retirement/local notification.
**Guide opérationnel :** [Guide US-011](Verification-Guides/US-011.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-012 — Utiliser un accès d'urgence séparé et contrôlé

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US012-01

**Critère canonique :** Étant donné l'indisponibilité de la dépendance concernée, lorsque l'accès d'urgence est invoqué par un rôle autorisé, alors il utilise une preuve distincte et produit une trace vérifiable.

**Scénario de vérification (référence Phase 4) :** Étant donné l'indisponibilité de la dépendance concernée, lorsque l'accès d'urgence est invoqué par un rôle autorisé, alors il utilise une preuve distincte et produit une trace vérifiable.

**Résultat attendu :** Étant donné l'indisponibilité de la dépendance concernée, lorsque l'accès d'urgence est invoqué par un rôle autorisé, alors il utilise une preuve distincte et produit une trace vérifiable.

**Résultat observé historiquement :** No emergency-access test or implementation observed.

**Méthode / niveau historique annoncé :** D — aucun accès d’urgence ni exercice observé.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/03-retrait-droits.test.mjs](../../app/tests-s06/03-retrait-droits.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No emergency-access implementation commit identified.

**Sprint historique / provenance :** No executed implementation sprint identified.
**Guide opérationnel :** [Guide US-012](Verification-Guides/US-012.md).

##### AC-US012-02

**Critère canonique :** Étant donné un rôle, une preuve ou une approbation insuffisante, lorsque l'accès d'urgence est tenté, alors il est refusé.

**Scénario de vérification (référence Phase 4) :** Étant donné un rôle, une preuve ou une approbation insuffisante, lorsque l'accès d'urgence est tenté, alors il est refusé.

**Résultat attendu :** Étant donné un rôle, une preuve ou une approbation insuffisante, lorsque l'accès d'urgence est tenté, alors il est refusé.

**Résultat observé historiquement :** No emergency-access test or implementation observed.

**Méthode / niveau historique annoncé :** D — aucun accès d’urgence ni exercice observé.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/03-retrait-droits.test.mjs](../../app/tests-s06/03-retrait-droits.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No emergency-access implementation commit identified.

**Sprint historique / provenance :** No executed implementation sprint identified.
**Guide opérationnel :** [Guide US-012](Verification-Guides/US-012.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-05 — Suspension, retrait, droits et administration

#### US-013 — Suspendre un compte fictif afin de bloquer les nouvelles connexions

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US013-01

**Critère canonique :** Étant donné un ordre autorisé et le compte cible vérifié, lorsque l'état est passé à désactivé, alors une nouvelle authentification réelle contre l'IdP de test est refusée.

**Scénario de vérification (référence Phase 4) :** Étant donné un ordre autorisé et le compte cible vérifié, lorsque l'état est passé à désactivé, alors une nouvelle authentification réelle contre l'IdP de test est refusée.

**Résultat attendu :** Étant donné un ordre autorisé et le compte cible vérifié, lorsque l'état est passé à désactivé, alors une nouvelle authentification réelle contre l'IdP de test est refusée.

**Résultat observé historiquement :** Suspension model is present; later 71-test report is date-inconsistent and was not rerun here.

**Méthode / niveau historique annoncé :** U/I — modèle S06; IdP réel non testé.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/03-retrait-droits.test.mjs](../../app/tests-s06/03-retrait-droits.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 suspension model.
**Guide opérationnel :** [Guide US-013](Verification-Guides/US-013.md).

##### AC-US013-02

**Critère canonique :** Étant donné une nouvelle connexion refusée, lorsque les sessions existantes sont examinées, alors leur état est mesuré séparément et n'est pas déclaré fermé par extrapolation.

**Scénario de vérification (référence Phase 4) :** Étant donné une nouvelle connexion refusée, lorsque les sessions existantes sont examinées, alors leur état est mesuré séparément et n'est pas déclaré fermé par extrapolation.

**Résultat attendu :** Étant donné une nouvelle connexion refusée, lorsque les sessions existantes sont examinées, alors leur état est mesuré séparément et n'est pas déclaré fermé par extrapolation.

**Résultat observé historiquement :** Suspension model is present; later 71-test report is date-inconsistent and was not rerun here.

**Méthode / niveau historique annoncé :** U/I — modèle S06; IdP réel non testé.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/03-retrait-droits.test.mjs](../../app/tests-s06/03-retrait-droits.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 suspension model.
**Guide opérationnel :** [Guide US-013](Verification-Guides/US-013.md).

##### AC-US013-03

**Critère canonique :** Étant donné la fin de la mesure, lorsque le mandat prévoit la restauration, alors le même compte est réactivé et son état initial vérifié; aucune suppression n'est faite.

**Scénario de vérification (référence Phase 4) :** Étant donné la fin de la mesure, lorsque le mandat prévoit la restauration, alors le même compte est réactivé et son état initial vérifié; aucune suppression n'est faite.

**Résultat attendu :** Étant donné la fin de la mesure, lorsque le mandat prévoit la restauration, alors le même compte est réactivé et son état initial vérifié; aucune suppression n'est faite.

**Résultat observé historiquement :** Suspension model is present; later 71-test report is date-inconsistent and was not rerun here.

**Méthode / niveau historique annoncé :** U/I — modèle S06; IdP réel non testé.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/03-retrait-droits.test.mjs](../../app/tests-s06/03-retrait-droits.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 suspension model.
**Guide opérationnel :** [Guide US-013](Verification-Guides/US-013.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-014 — Mesurer le retrait d'accès séparément par cible

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US014-01

**Critère canonique :** Étant donné un ordre autorisé horodaté t0, lorsque chaque cible répond aux sondes prévues, alors les résultats et bornes d'observation sont enregistrés par cible, séparément.

**Scénario de vérification (référence Phase 4) :** Étant donné un ordre autorisé horodaté t0, lorsque chaque cible répond aux sondes prévues, alors les résultats et bornes d'observation sont enregistrés par cible, séparément.

**Résultat attendu :** Étant donné un ordre autorisé horodaté t0, lorsque chaque cible répond aux sondes prévues, alors les résultats et bornes d'observation sont enregistrés par cible, séparément.

**Résultat observé historiquement :** Measurement helpers operate in memory; no real IdP/API timing or agreed threshold.

**Méthode / niveau historique annoncé :** U/I — mesure synthétique; aucune cible réelle mesurée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/04-authz-dependency.test.mjs](../../app/tests/04-authz-dependency.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 measurement model.
**Guide opérationnel :** [Guide US-014](Verification-Guides/US-014.md).

##### AC-US014-02

**Critère canonique :** Étant donné une cible inaccessible ou non testée, lorsque le bilan est produit, alors cette cible est `INCONNU`/`BLOCKED` selon la cause et aucun succès global n'est revendiqué.

**Scénario de vérification (référence Phase 4) :** Étant donné une cible inaccessible ou non testée, lorsque le bilan est produit, alors cette cible est `INCONNU`/`BLOCKED` selon la cause et aucun succès global n'est revendiqué.

**Résultat attendu :** Étant donné une cible inaccessible ou non testée, lorsque le bilan est produit, alors cette cible est `INCONNU`/`BLOCKED` selon la cause et aucun succès global n'est revendiqué.

**Résultat observé historiquement :** Measurement helpers operate in memory; no real IdP/API timing or agreed threshold.

**Méthode / niveau historique annoncé :** U/I — mesure synthétique; aucune cible réelle mesurée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/04-authz-dependency.test.mjs](../../app/tests/04-authz-dependency.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 measurement model.
**Guide opérationnel :** [Guide US-014](Verification-Guides/US-014.md).

##### AC-US014-03

**Critère canonique :** Étant donné aucun seuil métier approuvé, lorsque le résultat technique est publié, alors aucune conclusion d'acceptation métier ou délai garanti n'est produite.

**Scénario de vérification (référence Phase 4) :** Étant donné aucun seuil métier approuvé, lorsque le résultat technique est publié, alors aucune conclusion d'acceptation métier ou délai garanti n'est produite.

**Résultat attendu :** Étant donné aucun seuil métier approuvé, lorsque le résultat technique est publié, alors aucune conclusion d'acceptation métier ou délai garanti n'est produite.

**Résultat observé historiquement :** Measurement helpers operate in memory; no real IdP/API timing or agreed threshold.

**Méthode / niveau historique annoncé :** U/I — mesure synthétique; aucune cible réelle mesurée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/04-authz-dependency.test.mjs](../../app/tests/04-authz-dependency.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 measurement model.
**Guide opérationnel :** [Guide US-014](Verification-Guides/US-014.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-015 — Réévaluer les droits après retrait d'un rôle

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US015-01

**Critère canonique :** Étant donné une session BFF existante avec `writer`, lorsque le rôle est retiré côté IdP, alors l'accès à l'API est essayé sur la session existante et le résultat observé est reporté sans présumer le refus instantané.

**Scénario de vérification (référence Phase 4) :** Étant donné une session BFF existante avec `writer`, lorsque le rôle est retiré côté IdP, alors l'accès à l'API est essayé sur la session existante et le résultat observé est reporté sans présumer le refus instantané.

**Résultat attendu :** Étant donné une session BFF existante avec `writer`, lorsque le rôle est retiré côté IdP, alors l'accès à l'API est essayé sur la session existante et le résultat observé est reporté sans présumer le refus instantané.

**Résultat observé historiquement :** Role-withdrawal model is present; no live resource effect measured.

**Méthode / niveau historique annoncé :** U — modèle de retrait de rôle; API réelle non testée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 role-withdrawal model.
**Guide opérationnel :** [Guide US-015](Verification-Guides/US-015.md).

##### AC-US015-02

**Critère canonique :** Étant donné une nouvelle session après le retrait, lorsque l'utilisateur demande une ressource nécessitant le rôle, alors le résultat de nouvelle autorisation est observé séparément.

**Scénario de vérification (référence Phase 4) :** Étant donné une nouvelle session après le retrait, lorsque l'utilisateur demande une ressource nécessitant le rôle, alors le résultat de nouvelle autorisation est observé séparément.

**Résultat attendu :** Étant donné une nouvelle session après le retrait, lorsque l'utilisateur demande une ressource nécessitant le rôle, alors le résultat de nouvelle autorisation est observé séparément.

**Résultat observé historiquement :** Role-withdrawal model is present; no live resource effect measured.

**Méthode / niveau historique annoncé :** U — modèle de retrait de rôle; API réelle non testée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 role-withdrawal model.
**Guide opérationnel :** [Guide US-015](Verification-Guides/US-015.md).

##### AC-US015-03

**Critère canonique :** Étant donné aucun refus stable dans la fenêtre, lorsque la mesure est close, alors le délai reste INCONNU/non borné et l'écart reste visible.

**Scénario de vérification (référence Phase 4) :** Étant donné aucun refus stable dans la fenêtre, lorsque la mesure est close, alors le délai reste INCONNU/non borné et l'écart reste visible.

**Résultat attendu :** Étant donné aucun refus stable dans la fenêtre, lorsque la mesure est close, alors le délai reste INCONNU/non borné et l'écart reste visible.

**Résultat observé historiquement :** Role-withdrawal model is present; no live resource effect measured.

**Méthode / niveau historique annoncé :** U — modèle de retrait de rôle; API réelle non testée.

**Statut de preuve historique (Phase 4) :** `PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/02-suspension.test.mjs](../../app/tests-s06/02-suspension.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S06 role-withdrawal model.
**Guide opérationnel :** [Guide US-015](Verification-Guides/US-015.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-016 — Administrer des comptes individuels et des rôles limités

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US016-01

**Critère canonique :** Étant donné un opérateur non habilité, lorsque celui-ci tente de créer, élever ou modifier un compte, alors l'opération est refusée et tracée.

**Scénario de vérification (référence Phase 4) :** Étant donné un opérateur non habilité, lorsque celui-ci tente de créer, élever ou modifier un compte, alors l'opération est refusée et tracée.

**Résultat attendu :** Étant donné un opérateur non habilité, lorsque celui-ci tente de créer, élever ou modifier un compte, alors l'opération est refusée et tracée.

**Résultat observé historiquement :** Role fixtures/order models exist; no real admin workflow or two-person approval.

**Méthode / niveau historique annoncé :** D/U — fixtures et règles de rôle; administration réelle absente.

**Statut de preuve historique (Phase 4) :** `PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/01-oidc-transaction.test.mjs](../../app/tests/01-oidc-transaction.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01–S02 governance; S05 synthetic role fixtures.
**Guide opérationnel :** [Guide US-016](Verification-Guides/US-016.md).

##### AC-US016-02

**Critère canonique :** Étant donné une opération sensible nécessitant approbation, lorsque l'approbateur est absent ou non distinct selon la politique, alors l'opération n'est pas exécutée.

**Scénario de vérification (référence Phase 4) :** Étant donné une opération sensible nécessitant approbation, lorsque l'approbateur est absent ou non distinct selon la politique, alors l'opération n'est pas exécutée.

**Résultat attendu :** Étant donné une opération sensible nécessitant approbation, lorsque l'approbateur est absent ou non distinct selon la politique, alors l'opération n'est pas exécutée.

**Résultat observé historiquement :** Role fixtures/order models exist; no real admin workflow or two-person approval.

**Méthode / niveau historique annoncé :** D/U — fixtures et règles de rôle; administration réelle absente.

**Statut de preuve historique (Phase 4) :** `PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/01-oidc-transaction.test.mjs](../../app/tests/01-oidc-transaction.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S01–S02 governance; S05 synthetic role fixtures.
**Guide opérationnel :** [Guide US-016](Verification-Guides/US-016.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-06 — Journaux, incidents, panne et exploitation

#### US-017 — Consulter une trace d'audit minimale et protégée

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US017-01

**Critère canonique :** Étant donné une opération sensible, lorsque l'événement est journalisé, alors acteur, type, cible, horodatage et résultat sont conservés sans mot de passe, code, cookie, jeton ou secret.

**Scénario de vérification (référence Phase 4) :** Étant donné une opération sensible, lorsque l'événement est journalisé, alors acteur, type, cible, horodatage et résultat sont conservés sans mot de passe, code, cookie, jeton ou secret.

**Résultat attendu :** Étant donné une opération sensible, lorsque l'événement est journalisé, alors acteur, type, cible, horodatage et résultat sont conservés sans mot de passe, code, cookie, jeton ou secret.

**Résultat observé historiquement :** S04-T09 is a real-flow test/skip; no product audit trail observed.

**Méthode / niveau historique annoncé :** D — aucune preuve d’audit trail produit; S04-T09 réel est bloqué/skip.

**Statut de preuve historique (Phase 4) :** `TEST RÉEL BLOQUÉ / NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/07-http-security-boundaries.test.mjs](../../app/tests/07-http-security-boundaries.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No product audit-log implementation commit identified.

**Sprint historique / provenance :** S04 T09 was a real-flow check/skip; no product audit-log sprint.
**Guide opérationnel :** [Guide US-017](Verification-Guides/US-017.md).

##### AC-US017-02

**Critère canonique :** Étant donné un rôle non autorisé, lorsque le journal est consulté ou modifié, alors l'accès est refusé et l'essai est lui-même signalé conformément à la politique.

**Scénario de vérification (référence Phase 4) :** Étant donné un rôle non autorisé, lorsque le journal est consulté ou modifié, alors l'accès est refusé et l'essai est lui-même signalé conformément à la politique.

**Résultat attendu :** Étant donné un rôle non autorisé, lorsque le journal est consulté ou modifié, alors l'accès est refusé et l'essai est lui-même signalé conformément à la politique.

**Résultat observé historiquement :** No audit-log access/integrity mechanism identified.

**Méthode / niveau historique annoncé :** D — aucune preuve d’audit trail produit; S04-T09 réel est bloqué/skip.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/07-http-security-boundaries.test.mjs](../../app/tests/07-http-security-boundaries.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No protected audit-log implementation commit identified.

**Sprint historique / provenance :** S04 T09 was a real-flow check/skip; no product audit-log sprint.
**Guide opérationnel :** [Guide US-017](Verification-Guides/US-017.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-018 — Qualifier et escalader un incident

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US018-01

**Critère canonique :** Étant donné un incident fictif, lorsque l'opérateur le qualifie, alors l'événement, la cible, les éléments expurgés et la décision sont conservés avec accès limité.

**Scénario de vérification (référence Phase 4) :** Étant donné un incident fictif, lorsque l'opérateur le qualifie, alors l'événement, la cible, les éléments expurgés et la décision sont conservés avec accès limité.

**Résultat attendu :** Étant donné un incident fictif, lorsque l'opérateur le qualifie, alors l'événement, la cible, les éléments expurgés et la décision sont conservés avec accès limité.

**Résultat observé historiquement :** No incident exercise or notification workflow observed.

**Méthode / niveau historique annoncé :** D — contrôle de journaux/integrité non livré.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/03-session-csrf.test.mjs](../../app/tests/03-session-csrf.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No incident-exercise commit identified.

**Sprint historique / provenance :** S02/S08 planning only; no incident exercise.
**Guide opérationnel :** [Guide US-018](Verification-Guides/US-018.md).

##### AC-US018-02

**Critère canonique :** Étant donné un acteur ou délai réglementaire inconnu, lorsque l'escalade est nécessaire, alors le système n'invente aucune notification ni échéance et dirige le cas vers le responsable identifié.

**Scénario de vérification (référence Phase 4) :** Étant donné un acteur ou délai réglementaire inconnu, lorsque l'escalade est nécessaire, alors le système n'invente aucune notification ni échéance et dirige le cas vers le responsable identifié.

**Résultat attendu :** Étant donné un acteur ou délai réglementaire inconnu, lorsque l'escalade est nécessaire, alors le système n'invente aucune notification ni échéance et dirige le cas vers le responsable identifié.

**Résultat observé historiquement :** No incident exercise or notification workflow observed.

**Méthode / niveau historique annoncé :** D — contrôle de journaux/integrité non livré.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/03-session-csrf.test.mjs](../../app/tests/03-session-csrf.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No incident-exercise commit identified.

**Sprint historique / provenance :** S02/S08 planning only; no incident exercise.
**Guide opérationnel :** [Guide US-018](Verification-Guides/US-018.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-019 — Refuser une action sensible lorsque son état ne peut être vérifié

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US019-01

**Critère canonique :** Étant donné un contrôle d'état requis indisponible, lorsque l'action sensible est demandée, alors l'action est refusée avec une indication utilisable et un verdict technique distinct.

**Scénario de vérification (référence Phase 4) :** Étant donné un contrôle d'état requis indisponible, lorsque l'action sensible est demandée, alors l'action est refusée avec une indication utilisable et un verdict technique distinct.

**Résultat attendu :** Étant donné un contrôle d'état requis indisponible, lorsque l'action sensible est demandée, alors l'action est refusée avec une indication utilisable et un verdict technique distinct.

**Résultat observé historiquement :** Injected/model failure paths exist; no real outage was caused.

**Méthode / niveau historique annoncé :** U — modèle fail-closed; aucune panne réelle provoquée.

**Statut de preuve historique (Phase 4) :** `PREUVE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/03-session-csrf.test.mjs](../../app/tests/03-session-csrf.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante; `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 injected IdP failure; S06 fail-closed model.
**Guide opérationnel :** [Guide US-019](Verification-Guides/US-019.md).

##### AC-US019-02

**Critère canonique :** Étant donné que la panne ou l'état n'a pas été observé, lorsque le bilan est produit, alors le résultat est BLOCKED/INCONNU selon la cause et jamais compté comme PASS.

**Scénario de vérification (référence Phase 4) :** Étant donné que la panne ou l'état n'a pas été observé, lorsque le bilan est produit, alors le résultat est BLOCKED/INCONNU selon la cause et jamais compté comme PASS.

**Résultat attendu :** Étant donné que la panne ou l'état n'a pas été observé, lorsque le bilan est produit, alors le résultat est BLOCKED/INCONNU selon la cause et jamais compté comme PASS.

**Résultat observé historiquement :** Injected/model failure paths exist; no real outage was caused.

**Méthode / niveau historique annoncé :** U — modèle fail-closed; aucune panne réelle provoquée.

**Statut de preuve historique (Phase 4) :** `PREUVE MODÈLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests/03-session-csrf.test.mjs](../../app/tests/03-session-csrf.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `6ba12dd` — objet atteignable depuis la branche courante; `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S04 injected IdP failure; S06 fail-closed model.
**Guide opérationnel :** [Guide US-019](Verification-Guides/US-019.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-020 — Sauvegarder et restaurer sans réactiver un accès retiré

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US020-01

**Critère canonique :** Étant donné une sauvegarde autorisée, lorsque la restauration est répétée en environnement isolé, alors l'intégrité et le résultat sont vérifiés sans modifier la production ou un système réel.

**Scénario de vérification (référence Phase 4) :** Étant donné une sauvegarde autorisée, lorsque la restauration est répétée en environnement isolé, alors l'intégrité et le résultat sont vérifiés sans modifier la production ou un système réel.

**Résultat attendu :** Étant donné une sauvegarde autorisée, lorsque la restauration est répétée en environnement isolé, alors l'intégrité et le résultat sont vérifiés sans modifier la production ou un système réel.

**Résultat observé historiquement :** No backup/restore isolation exercise observed.

**Méthode / niveau historique annoncé :** D — aucun exercice de sauvegarde/restauration.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/06-mesure.test.mjs](../../app/tests-s06/06-mesure.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No backup/restore exercise commit identified.

**Sprint historique / provenance :** S08 planned; no restore exercise.
**Guide opérationnel :** [Guide US-020](Verification-Guides/US-020.md).

##### AC-US020-02

**Critère canonique :** Étant donné un retrait postérieur au point de sauvegarde, lorsque l'environnement restauré est évalué avant ouverture, alors le retrait est réconcilié et l'accès reste fermé tant que l'état est inconnu.

**Scénario de vérification (référence Phase 4) :** Étant donné un retrait postérieur au point de sauvegarde, lorsque l'environnement restauré est évalué avant ouverture, alors le retrait est réconcilié et l'accès reste fermé tant que l'état est inconnu.

**Résultat attendu :** Étant donné un retrait postérieur au point de sauvegarde, lorsque l'environnement restauré est évalué avant ouverture, alors le retrait est réconcilié et l'accès reste fermé tant que l'état est inconnu.

**Résultat observé historiquement :** No post-snapshot revocation reconciliation observed.

**Méthode / niveau historique annoncé :** D — aucun exercice de sauvegarde/restauration.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/06-mesure.test.mjs](../../app/tests-s06/06-mesure.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No restore-reconciliation commit identified.

**Sprint historique / provenance :** S08 planned; no restore exercise.
**Guide opérationnel :** [Guide US-020](Verification-Guides/US-020.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-021 — Obtenir un relais de support et d'escalade

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US021-01

**Critère canonique :** Étant donné un cas nécessitant une assistance, lorsque l'utilisateur suit le canal documenté, alors le destinataire et les responsabilités sont identifiés.

**Scénario de vérification (référence Phase 4) :** Étant donné un cas nécessitant une assistance, lorsque l'utilisateur suit le canal documenté, alors le destinataire et les responsabilités sont identifiés.

**Résultat attendu :** Étant donné un cas nécessitant une assistance, lorsque l'utilisateur suit le canal documenté, alors le destinataire et les responsabilités sont identifiés.

**Résultat observé historiquement :** No support-relay exercise or owner confirmed.

**Méthode / niveau historique annoncé :** D/O — relais/table-top non exécuté.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/06-mesure.test.mjs](../../app/tests-s06/06-mesure.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No support/exercise commit identified.

**Sprint historique / provenance :** S08/S11 planned; no support exercise.
**Guide opérationnel :** [Guide US-021](Verification-Guides/US-021.md).

##### AC-US021-02

**Critère canonique :** Étant donné l'absence de relais habilité, lorsque le service ne peut poursuivre sûrement, alors la capacité est signalée indisponible plutôt que de confier l'opération à un acteur non autorisé.

**Scénario de vérification (référence Phase 4) :** Étant donné l'absence de relais habilité, lorsque le service ne peut poursuivre sûrement, alors la capacité est signalée indisponible plutôt que de confier l'opération à un acteur non autorisé.

**Résultat attendu :** Étant donné l'absence de relais habilité, lorsque le service ne peut poursuivre sûrement, alors la capacité est signalée indisponible plutôt que de confier l'opération à un acteur non autorisé.

**Résultat observé historiquement :** No support-relay exercise or owner confirmed.

**Méthode / niveau historique annoncé :** D/O — relais/table-top non exécuté.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/06-mesure.test.mjs](../../app/tests-s06/06-mesure.test.mjs) — présent dans le checkout.

**Références de commit historiques :** No support/exercise commit identified.

**Sprint historique / provenance :** S08/S11 planned; no support exercise.
**Guide opérationnel :** [Guide US-021](Verification-Guides/US-021.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-022 — Mesurer et convenir des objectifs de service

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US022-01

**Critère canonique :** Étant donné chaque fonction critique, lorsque le service est proposé pour usage réel, alors indicateur, méthode, fenêtre, responsable et seuil convenu sont documentés.

**Scénario de vérification (référence Phase 4) :** Étant donné chaque fonction critique, lorsque le service est proposé pour usage réel, alors indicateur, méthode, fenêtre, responsable et seuil convenu sont documentés.

**Résultat attendu :** Étant donné chaque fonction critique, lorsque le service est proposé pour usage réel, alors indicateur, méthode, fenêtre, responsable et seuil convenu sont documentés.

**Résultat observé historiquement :** Aucun seuil/SLI/SLO métier convenu; le modèle S06 conserve l’état INCONNU sans seuil.

**Méthode / niveau historique annoncé :** D/U — modèle de mesure; seuil métier inconnu.

**Statut de preuve historique (Phase 4) :** `INCONNUE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S02/S06 measurement model; no accepted SLO.
**Guide opérationnel :** [Guide US-022](Verification-Guides/US-022.md).

##### AC-US022-02

**Critère canonique :** Étant donné un seuil absent, lorsque les mesures sont présentées, alors la conclusion métier reste INCONNUE et aucun SLA n'est annoncé.

**Scénario de vérification (référence Phase 4) :** Étant donné un seuil absent, lorsque les mesures sont présentées, alors la conclusion métier reste INCONNUE et aucun SLA n'est annoncé.

**Résultat attendu :** Étant donné un seuil absent, lorsque les mesures sont présentées, alors la conclusion métier reste INCONNUE et aucun SLA n'est annoncé.

**Résultat observé historiquement :** Aucun seuil/SLI/SLO métier convenu; le modèle S06 conserve l’état INCONNU sans seuil.

**Méthode / niveau historique annoncé :** D/U — modèle de mesure; seuil métier inconnu.

**Statut de preuve historique (Phase 4) :** `INCONNUE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `375e32e` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S02/S06 measurement model; no accepted SLO.
**Guide opérationnel :** [Guide US-022](Verification-Guides/US-022.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-029 — Maintenir les dépendances et la chaîne logicielle

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US029-01

**Critère canonique :** Étant donné un candidat livré, lorsque les dépendances sont contrôlées, alors versions, licence et advisories sont associés au build et les éléments bloquants ont un correctif ou une exception autorisée.

**Scénario de vérification (référence Phase 4) :** Étant donné un candidat livré, lorsque les dépendances sont contrôlées, alors versions, licence et advisories sont associés au build et les éléments bloquants ont un correctif ou une exception autorisée.

**Résultat attendu :** Étant donné un candidat livré, lorsque les dépendances sont contrôlées, alors versions, licence et advisories sont associés au build et les éléments bloquants ont un correctif ou une exception autorisée.

**Résultat observé historiquement :** Rejeu courant de bench/tests: 16 pass, 0 fail, 1 skip (Docker absent), 2026-11-03; cela ne teste pas le registre/advisory/veille de cette AC. Aucun audit npm exécuté.

**Méthode / niveau historique annoncé :** D/U — banc/lockfiles/test infrastructure; pas de veille CI complète.

**Statut de preuve historique (Phase 4) :** `PREUVE INFRASTRUCTURE SEULE — AC NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/06-mesure.test.mjs](../../app/tests-s06/06-mesure.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `a67edb8` — objet atteignable depuis la branche courante; `8168e9c` — objet atteignable depuis la branche courante; `cb58e77` — objet atteignable depuis la branche courante; `4f2783a` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S03 bench/lockfiles; S07 planned for continuous maintenance.
**Guide opérationnel :** [Guide US-029](Verification-Guides/US-029.md).

##### AC-US029-02

**Critère canonique :** Étant donné une mise à jour de dépendance, lorsque le changement est intégré, alors les tests concernés et l'inventaire sont rejoués et versionnés.

**Scénario de vérification (référence Phase 4) :** Étant donné une mise à jour de dépendance, lorsque le changement est intégré, alors les tests concernés et l'inventaire sont rejoués et versionnés.

**Résultat attendu :** Étant donné une mise à jour de dépendance, lorsque le changement est intégré, alors les tests concernés et l'inventaire sont rejoués et versionnés.

**Résultat observé historiquement :** Rejeu courant de bench/tests: 16 pass, 0 fail, 1 skip (Docker absent), 2026-11-03; cela ne teste pas le registre/advisory/veille de cette AC. Aucun audit npm exécuté.

**Méthode / niveau historique annoncé :** D/U — banc/lockfiles/test infrastructure; pas de veille CI complète.

**Statut de preuve historique (Phase 4) :** `PREUVE INFRASTRUCTURE SEULE — AC NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.
- [app/tests-s06/06-mesure.test.mjs](../../app/tests-s06/06-mesure.test.mjs) — présent dans le checkout.

**Références de commit historiques :** `a67edb8` — objet atteignable depuis la branche courante; `8168e9c` — objet atteignable depuis la branche courante; `cb58e77` — objet atteignable depuis la branche courante; `4f2783a` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S03 bench/lockfiles; S07 planned for continuous maintenance.
**Guide opérationnel :** [Guide US-029](Verification-Guides/US-029.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-07 — Données, minimisation et inclusion

#### US-023 — Qualifier les finalités et transferts avant les données réelles

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US023-01

**Critère canonique :** Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés.

**Scénario de vérification (référence Phase 4) :** Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés.

**Résultat attendu :** Étant donné une finalité et un flux de données, lorsque le service est qualifié, alors catégories nécessaires, accès, sous-traitants, lieux, durée et responsabilités sont documentés.

**Résultat observé historiquement :** P03 registers/analyzes hypothetical flows; no client flow qualified.

**Méthode / niveau historique annoncé :** D — analyse documentaire P03; aucun flux client réel.

**Statut de preuve historique (Phase 4) :** `PREUVE DOCUMENTAIRE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** P03 docs only; no application commit identified.

**Sprint historique / provenance :** P03 documentary analysis only.
**Guide opérationnel :** [Guide US-023](Verification-Guides/US-023.md).

##### AC-US023-02

**Critère canonique :** Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé.

**Scénario de vérification (référence Phase 4) :** Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé.

**Résultat attendu :** Étant donné une destination, un rôle ou une obligation non qualifiée, lorsque des données réelles seraient utilisées, alors le traitement n'est pas démarré et le point est escaladé.

**Résultat observé historiquement :** P03 registers/analyzes hypothetical flows; no client flow qualified.

**Méthode / niveau historique annoncé :** D — analyse documentaire P03; aucun flux client réel.

**Statut de preuve historique (Phase 4) :** `PREUVE DOCUMENTAIRE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** P03 docs only; no application commit identified.

**Sprint historique / provenance :** P03 documentary analysis only.
**Guide opérationnel :** [Guide US-023](Verification-Guides/US-023.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-024 — Traiter les demandes et minimiser les données

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US024-01

**Critère canonique :** Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus.

**Scénario de vérification (référence Phase 4) :** Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus.

**Résultat attendu :** Étant donné un parcours produit, lorsque les champs collectés sont revus, alors chaque champ a une finalité/documentation et ceux qui ne sont pas nécessaires sont exclus.

**Résultat observé historiquement :** No request-management workflow delivered.

**Méthode / niveau historique annoncé :** D — workflow de demande absent.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** No request-workflow commit identified.

**Sprint historique / provenance :** S02/S09/S11 planned; no product workflow.
**Guide opérationnel :** [Guide US-024](Verification-Guides/US-024.md).

##### AC-US024-02

**Critère canonique :** Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données.

**Scénario de vérification (référence Phase 4) :** Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données.

**Résultat attendu :** Étant donné une demande reçue par un rôle non compétent, lorsque l'identité n'est pas vérifiée ou la demande est hors périmètre, alors elle est transmise au responsable désigné sans exposition de données.

**Résultat observé historiquement :** No request-management workflow delivered.

**Méthode / niveau historique annoncé :** D — workflow de demande absent.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** No request-workflow commit identified.

**Sprint historique / provenance :** S02/S09/S11 planned; no product workflow.
**Guide opérationnel :** [Guide US-024](Verification-Guides/US-024.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-025 — Utiliser des parcours en français et accessibles

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US025-01

**Critère canonique :** Étant donné les parcours critiques, lorsque l'utilisateur navigue au clavier et avec les technologies retenues, alors les contrôles, erreurs et actions sont identifiables et utilisables.

**Scénario de vérification (référence Phase 4) :** Étant donné les parcours critiques, lorsque l'utilisateur navigue au clavier et avec les technologies retenues, alors les contrôles, erreurs et actions sont identifiables et utilisables.

**Résultat attendu :** Étant donné les parcours critiques, lorsque l'utilisateur navigue au clavier et avec les technologies retenues, alors les contrôles, erreurs et actions sont identifiables et utilisables.

**Résultat observé historiquement :** French lab texts exist; keyboard/screen-reader/accessibility tests were not observed.

**Méthode / niveau historique annoncé :** D/B — français dans le labo; pas d’audit assistif.

**Statut de preuve historique (Phase 4) :** `PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 French lab screens; accessibility work planned for S09.
**Guide opérationnel :** [Guide US-025](Verification-Guides/US-025.md).

##### AC-US025-02

**Critère canonique :** Étant donné un obstacle, lorsque l'utilisateur demande de l'aide, alors une alternative sûre et accessible existe sans désactiver un contrôle essentiel.

**Scénario de vérification (référence Phase 4) :** Étant donné un obstacle, lorsque l'utilisateur demande de l'aide, alors une alternative sûre et accessible existe sans désactiver un contrôle essentiel.

**Résultat attendu :** Étant donné un obstacle, lorsque l'utilisateur demande de l'aide, alors une alternative sûre et accessible existe sans désactiver un contrôle essentiel.

**Résultat observé historiquement :** French lab texts exist; keyboard/screen-reader/accessibility tests were not observed.

**Méthode / niveau historique annoncé :** D/B — français dans le labo; pas d’audit assistif.

**Statut de preuve historique (Phase 4) :** `PREUVE PARTIELLE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 French lab screens; accessibility work planned for S09.
**Guide opérationnel :** [Guide US-025](Verification-Guides/US-025.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-026 — Protéger les données sur un poste partagé

**État d’implémentation de baseline :** `PARTIELLEMENT IMPLÉMENTÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US026-01

**Critère canonique :** Étant donné une session fermée, lorsque le second utilisateur ouvre un nouveau contexte, alors aucune donnée/session du premier n'est accessible via les parcours couverts.

**Scénario de vérification (référence Phase 4) :** Étant donné une session fermée, lorsque le second utilisateur ouvre un nouveau contexte, alors aucune donnée/session du premier n'est accessible via les parcours couverts.

**Résultat attendu :** Étant donné une session fermée, lorsque le second utilisateur ouvre un nouveau contexte, alors aucune donnée/session du premier n'est accessible via les parcours couverts.

**Résultat observé historiquement :** S05 shared-device tests are model/HTTP evidence; browser cache/back navigation and other RP sessions remain unverified.

**Méthode / niveau historique annoncé :** U/H/B — modèles/HTTP; navigateur, cache et autres RP non validés.

**Statut de preuve historique (Phase 4) :** `PREUVE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 shared-workstation model/tests; browser validation incomplete.
**Guide opérationnel :** [Guide US-026](Verification-Guides/US-026.md).

##### AC-US026-02

**Critère canonique :** Étant donné un cookie rejoué après invalidation locale, lorsque l'API est sollicitée, alors l'accès est refusé; l'état des autres sessions est rapporté séparément.

**Scénario de vérification (référence Phase 4) :** Étant donné un cookie rejoué après invalidation locale, lorsque l'API est sollicitée, alors l'accès est refusé; l'état des autres sessions est rapporté séparément.

**Résultat attendu :** Étant donné un cookie rejoué après invalidation locale, lorsque l'API est sollicitée, alors l'accès est refusé; l'état des autres sessions est rapporté séparément.

**Résultat observé historiquement :** S05 shared-device tests are model/HTTP evidence; browser cache/back navigation and other RP sessions remain unverified.

**Méthode / niveau historique annoncé :** U/H/B — modèles/HTTP; navigateur, cache et autres RP non validés.

**Statut de preuve historique (Phase 4) :** `PREUVE SIMULÉE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** `2e64343` — objet atteignable depuis la branche courante; `6a9f913` — objet atteignable depuis la branche courante.

**Sprint historique / provenance :** S05 shared-workstation model/tests; browser validation incomplete.
**Guide opérationnel :** [Guide US-026](Verification-Guides/US-026.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

### EPIC-08 — Sortie et économie

#### US-027 — Exporter et quitter sous mandat

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US027-01

**Critère canonique :** Étant donné un mandat de sortie et un format approuvé, lorsque l'export est exécuté, alors seules les données autorisées sont exportées et le résultat est contrôlé.

**Scénario de vérification (référence Phase 4) :** Étant donné un mandat de sortie et un format approuvé, lorsque l'export est exécuté, alors seules les données autorisées sont exportées et le résultat est contrôlé.

**Résultat attendu :** Étant donné un mandat de sortie et un format approuvé, lorsque l'export est exécuté, alors seules les données autorisées sont exportées et le résultat est contrôlé.

**Résultat observé historiquement :** No product export/migration operation observed.

**Méthode / niveau historique annoncé :** D — export et migration absents.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** No export/migration commit identified.

**Sprint historique / provenance :** S12 planned; no export/migration.
**Guide opérationnel :** [Guide US-027](Verification-Guides/US-027.md).

##### AC-US027-02

**Critère canonique :** Étant donné des identifiants, rôles ou facteurs non mappés, lorsque la sortie est évaluée, alors elle n'est pas déclarée réussie avant réconciliation et ré-enrôlement requis.

**Scénario de vérification (référence Phase 4) :** Étant donné des identifiants, rôles ou facteurs non mappés, lorsque la sortie est évaluée, alors elle n'est pas déclarée réussie avant réconciliation et ré-enrôlement requis.

**Résultat attendu :** Étant donné des identifiants, rôles ou facteurs non mappés, lorsque la sortie est évaluée, alors elle n'est pas déclarée réussie avant réconciliation et ré-enrôlement requis.

**Résultat observé historiquement :** No product export/migration operation observed.

**Méthode / niveau historique annoncé :** D — export et migration absents.

**Statut de preuve historique (Phase 4) :** `NON VÉRIFIÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** No export/migration commit identified.

**Sprint historique / provenance :** S12 planned; no export/migration.
**Guide opérationnel :** [Guide US-027](Verification-Guides/US-027.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

#### US-028 — Comparer le coût total de possession

**État d’implémentation de baseline :** `NON COMMENCÉE` (baseline documentaire à revalider avant sprint).
**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.

##### AC-US028-01

**Critère canonique :** Étant donné des options de solution, lorsque l'étude est validée, alors mêmes fonctions, horizon, volumes et niveaux de service sont comparés et les hypothèses sont visibles.

**Scénario de vérification (référence Phase 4) :** Étant donné des options de solution, lorsque l'étude est validée, alors mêmes fonctions, horizon, volumes et niveaux de service sont comparés et les hypothèses sont visibles.

**Résultat attendu :** Étant donné des options de solution, lorsque l'étude est validée, alors mêmes fonctions, horizon, volumes et niveaux de service sont comparés et les hypothèses sont visibles.

**Résultat observé historiquement :** TCO model exists but has no approved comparable offers, prices or budget.

**Méthode / niveau historique annoncé :** D — TCO documentaire; offres et budget non approuvés.

**Statut de preuve historique (Phase 4) :** `PREUVE DOCUMENTAIRE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** No product TCO commit identified.

**Sprint historique / provenance :** S11/S12 planned; TCO documents only.
**Guide opérationnel :** [Guide US-028](Verification-Guides/US-028.md).

##### AC-US028-02

**Critère canonique :** Étant donné un tarif ou poste de coût manquant, lorsque le total est présenté, alors le coût reste incomplet/inconnu et n'est pas présenté comme budget approuvé.

**Scénario de vérification (référence Phase 4) :** Étant donné un tarif ou poste de coût manquant, lorsque le total est présenté, alors le coût reste incomplet/inconnu et n'est pas présenté comme budget approuvé.

**Résultat attendu :** Étant donné un tarif ou poste de coût manquant, lorsque le total est présenté, alors le coût reste incomplet/inconnu et n'est pas présenté comme budget approuvé.

**Résultat observé historiquement :** TCO model exists but has no approved comparable offers, prices or budget.

**Méthode / niveau historique annoncé :** D — TCO documentaire; offres et budget non approuvés.

**Statut de preuve historique (Phase 4) :** `PREUVE DOCUMENTAIRE — NON ACCEPTÉE`.

**Verdict courant :** `NON EXÉCUTÉ`.
**Décision d’acceptation :** `NON ACCEPTÉE`.
**Preuve/limites historiques :** Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.

**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**
- [Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md](../../Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) — présent dans le checkout.

**Références de commit historiques :** No product TCO commit identified.

**Sprint historique / provenance :** S11/S12 planned; TCO documents only.
**Guide opérationnel :** [Guide US-028](Verification-Guides/US-028.md).

**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.

## Références communes et règle d’actualisation

- [Backlog central](PRODUCT_BACKLOG.md) — source des identifiants et formulations d’AC.
- [Registre courant opérationnel par AC](STORY_STATUS_REGISTER.csv) — implémentation, verdict et décision courants.
- [Workflow Phase 6](PHASE_6_STORY_TRACKING_WORKFLOW.md) — statuts, définition de terminé, exceptions et arbitrage.
- [Index des guides US](Verification-Guides/README.md) et [playbook général](PHASE_3_VERIFICATION_PLAYBOOK.md).
- [Modèle de preuve AC](AC_VERIFICATION_RECORD_TEMPLATE.md) — à compléter pour chaque exécution réelle.
- [Traçabilité sprint/commit](IMPLEMENTATION_TRACEABILITY.md) — correspondances et limites des anciens artefacts.

Toute nouvelle vérification met à jour le registre courant et conserve les résultats précédents. Une donnée manquante reste `INCONNU`, `BLOCKED` ou non exécutée; ne pas inventer de résultat, d’autorité ni d’acceptation.

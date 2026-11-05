# Journal d'exécution — Sprint-05 (MFA WebAuthn, enrôlement, récupération)

**Objet :** tracer l'avancement réel des sous-sprints S05.1 → S05.5, checkpoints et autorisations. Livrables nouveaux dans `Sprint-05/Livrables/` ; aucun document existant modifié/déplacé/supprimé (tronc commun). Ne présume aucun résultat non exécuté.
**Branche de travail unique :** `arena/b6e9d1a0-em-auth`. **Opérateur :** « toi et moi » (DEC-04) — agent présente/prépare, ANIAMBOSSOU Stane corrige/contrôle.

---

## Tableau de statut

| Sous-sprint | Livrable | Statut | Notes |
|---|---|---|---|
| 05.1 Mandat et prérequis | [Fiche mandat](S05-1-FICHE-MANDAT-PREREQUIS.md) | **DOCUMENTAIRE RENDU — exécution technique BLOCKED** | Preuves S04 vérifiées disponibles ; extension G2 explicite S05 + Q1–Q4 à confirmer. Aucun code/facteur/appareil/test. |
| 05.2 Politique MFA et récupération | — | NON COMMENCÉ | Documentaire possible sans G2 ; attend feu vert. |
| 05.3 Tests d'abord | — | NON COMMENCÉ | Requiert mandat + contrat + environnement valides. |
| 05.4 Essais synthétiques | — | NON COMMENCÉ | Requiert mandat, appareils/opérateurs autorisés. |
| 05.5 Bilan + relais S06 | — | NON COMMENCÉ | Requiert résultats 05.1–05.4 effectifs. |

---

## Entrées d'exécution

### 04-11-2026 — Ouverture S05 (feu vert) ; T-10 vert reçu (Q4 S04 levée) ; CI désactivée (option D) ; S05.1 documentaire rendu, exécution BLOCKED

- **Mandat reçu :** « je t'accorde mon feu vert pour le sprint 05 » + Tronc commun + Prompt 05.1. Le feu vert **ouvre le sous-sprint documentaire 05.1**. Tronc commun : étude documentaire possible sans G2 ; **toute configuration/écriture/test exige un mandat G2 couvrant explicitement S05 et chaque action**.
- **CI — option D appliquée (décision utilisateur) :** l'échec CI étant un **blocage de facturation GitHub Actions** (pas un défaut de code, voir [diagnostic S04](../../Sprint-04/Livrables/S04-CI-DIAGNOSTIC-FACTURATION.md)), le workflow `.github/workflows/ci.yml` est passé en **`workflow_dispatch` seul** (déclencheurs push/PR retirés, commentés pour réactivation). Plus de checks automatiques rouges ; jobs intacts ; tests toujours joués en local. YAML validé.
- **Preuve T-10 reçue (Q4 S04 levée) :** `EM-AUTH-T10-VERT.txt` → **T-10 VERT** sur le poste (`pass 1 / fail 0 / skipped 0`), encodage UTF-8 propre (guide suivi). Archivée : [S04-PREUVE-T10-POSTE.txt](../../Sprint-04/Livrables/S04-PREUVE-T10-POSTE.txt). Le banc est réellement opérationnel.
- **Récupération sandbox :** re-clone (refs perdues, HEAD `219b91a`) → restauré `fetch` + `reset --mixed origin/arena` (HEAD `a246a05`, arbre préservé). Aucun fichier perdu.
- **S05.1 EXÉCUTÉ (documentaire) :** lecture `Sprint-05/README.md` + `SS-05-1`. **Livrable :** [S05-1-FICHE-MANDAT-PREREQUIS.md](S05-1-FICHE-MANDAT-PREREQUIS.md) — (1) preuves S04 **effectivement disponibles** (banc + BFF + OIDC réel, clôture validée ; S01/S02 non attestés ; cahier v3 approuvé selon utilisateur) ; (1bis) **portée G2 pour S05 = point bloquant** (G2 couvre S03, extension S04 explicite, mais **S05 non explicitement couvert** → exécution technique BLOCKED) ; (3) inventaire moyens **INCONNU** (navigateurs, authentificateurs virtuels/physiques, contexte sécurisé/RP ID, 2 opérateurs, canal fictif) ; (4) rôles fictifs (demandeur/support initiateur/approbateur distinct/observateur ; **séparation humaine réelle non démontrée**) ; (5) règles d'arrêt ; (6) **questions Q1–Q4 avec recommandations** ; (7) transmission 05.2.
- **Conformité tronc commun :** aucun appareil/réseau utilisé sans accord ; aucun achat/compte externe/client réel/exposition ; aucun facteur/authentificateur créé ; identités/facteurs/rôles/canaux fictifs uniquement ; aucune preuve réelle (mot de passe/OTP/PIN/QR/jeton/biométrie) ; distingue faits/hypothèses/recommandations/décisions ; documents existants préservés ; liens hors Blueprint signalés.
- **Checkpoint :** 05.1 documentaire rendu, **exécution technique S05 BLOCKED**. **Arrêt après cette unité.** J'attends les réponses **Q1–Q4** (extension G2, authentificateurs, deux opérateurs, navigateurs/contexte) et un feu vert **05.2**. Silence ≠ accord ; aucune approbation non documentée présumée.

---

## Règles rappelées (tronc commun S05 + directives permanentes)

- Préserver les documents existants ; nouveaux livrables dans `Sprint-05/Livrables/` ; liens hors Blueprint signalés.
- **G2 doit couvrir explicitement S05 et chaque action technique** avant configuration/écriture/test ; sinon documentaire + BLOCKED.
- Identités, facteurs, rôles, canaux **fictifs** ; pas de phishing sur personnes réelles, aucun achat/compte externe/client réel/exposition publique implicite ; aucun appareil/réseau sans accord ; aucune suppression hors mandat.
- Distinguer faits/hypothèses/recommandations/décisions ; tests doubles vs composants réels ; authentificateurs virtuels/physiques ; simulation vs deux opérateurs effectifs. N'inventer ni appareil, résultat, AAL, conformité, approbation.
- Preuves expurgées (aucun mot de passe, OTP, PIN, QR, jeton, biométrie, justificatif réel).
- Bloc git merge nommé en tête de chaque livraison de commandes ; but + résultat attendu de chaque commande ; commit + push couplés sur arena, local == distant vérifié ; jamais PR/merge/rebase/reset/force-push sans autorisation (exception : reset --mixed de récupération après re-clone, arbre préservé).
- Sandbox ≠ poste réel ; arrêt après chaque sous-sprint ; silence ≠ accord.

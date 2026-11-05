# Journal d'exécution — Sprint-05 (MFA WebAuthn, enrôlement, récupération)

**Objet :** tracer l'avancement réel des sous-sprints S05.1 → S05.5, checkpoints et autorisations. Livrables nouveaux dans `Sprint-05/Livrables/` ; aucun document existant modifié/déplacé/supprimé (tronc commun). Ne présume aucun résultat non exécuté.
**Branche de travail unique :** `arena/b6e9d1a0-em-auth`. **Opérateur :** « toi et moi » (DEC-04) — agent présente/prépare, ANIAMBOSSOU Stane corrige/contrôle.

---

## Tableau de statut

| Sous-sprint | Livrable | Statut | Notes |
|---|---|---|---|
| 05.1 Mandat et prérequis | [Fiche mandat](S05-1-FICHE-MANDAT-PREREQUIS.md) | **RENDU + Q1–Q4 DÉCIDÉES (04-11)** | G2 étendue au périmètre synthétique S05 ; virtuels d'abord ; simulation de rôles ; localhost. |
| 05.2 Politique MFA et récupération | [Politique et parcours](S05-2-POLITIQUE-ET-PARCOURS.md) + [Guide séparation humaine](S05-GUIDE-SEPARATION-HUMAINE.md) | **DOCUMENTAIRE RENDU — candidats à valider (D1–D4, R1–R5)** | 5 parcours + matrice d'exceptions + relais S06 ; aucun AAL, aucune dégradation ; rien exécuté. |
| 05.3 Tests d'abord | — | NON COMMENCÉ — attend feu vert | Mandat OK (Q1) ; requiert validation D1–D4/R1–R5 + environnement valide. |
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

### 04-11-2026 — Q1–Q4 décidées ; guide de séparation humaine rendu ; 05.2 documentaire rendu (feu vert reçu)

- **Décisions utilisateur reçues (04-11, ANIAMBOSSOU Stane), consignées dans [05.1 §8](S05-1-FICHE-MANDAT-PREREQUIS.md) :**
  - **Q1 APPROUVÉE** — extension G2 à S05, portée synthétique : WebAuthn fictif, facteurs/identités fictifs, récupération simulée, réseau local, **0 €**, arrêt non destructif. → le BLOCKED « mandat » est **levé pour ce périmètre** ; toute action hors portée reste soumise à demande.
  - **Q2 — authentificateurs VIRTUELS D'ABORD** ; physique testé seulement si existant **et** autorisé, sinon **limite documentée**. Aucun achat.
  - **Q3 — SIMULATION DE RÔLES** au labo en attendant 2 humains habilités, **avec production d'un guide** demandée explicitement par l'utilisateur.
  - **Q4 — LOCALHOST** comme contexte sécurisé (cohérent S04). Liste exacte des navigateurs du poste **toujours à recenser** avant 05.4.
- **Guide rendu (demande Q3) :** [S05-GUIDE-SEPARATION-HUMAINE.md](S05-GUIDE-SEPARATION-HUMAINE.md) — principe initiateur/approbateur distincts ; tableau **ce que la simulation prouve vs ne prouve pas** ; 5 comptes fictifs proposés ; séquences S05-T06/T07/T08 ; **réponses attendues R1–R5** (avant 05.3) et **constats attendus C1–C5** (pendant 05.4, avec modèle de fiche) ; règles d'arrêt spécifiques. Conclusion permanente : « séparation **technique** exercée en simulation ; séparation **humaine** non démontrée », pilote bloqué sur ce point.
- **Feu vert 05.2 reçu → 05.2 EXÉCUTÉ (documentaire seul).** Lecture `SS-05-2` + `SS-05-3` ; **extraction réelle des énoncés REQ-13-04/05/08/09/10/20/30/31** depuis `Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md` (aucune exigence inventée). **Livrable :** [S05-2-POLITIQUE-ET-PARCOURS.md](S05-2-POLITIQUE-ET-PARCOURS.md) — catégories P1/P2/P3 + actions sensibles **candidates** (pas de rôles contractuels inventés) ; politique WebAuthn (origine `http://localhost:3000`, **RP ID `localhost`**, challenge ≥ 32 octets usage unique TTL 2 min, attestation `none`, **UV `required`** pour enrôlement/P2/action sensible, `preferred` en P1 avec marquage « preuve faible », fraîcheur 5 min candidate) ; **5 parcours A→E** (enrôlement, action sensible, perte/suspension, récupération double contrôle, assistance/accessibilité/poste partagé) avec préconditions, acteurs fictifs, décision, échecs, trace minimale ; **matrice d'exceptions** (12 cas) ; **séparation credential retirée / sessions / copies synchronisées** + questions S06 ; accès d'urgence **hors périmètre** (procédure et mandat distincts) ; correspondance REQ vérifiée ; **niveaux de preuve** non transposables ; décisions **D1–D4** avec recommandations.
- **Garde-fous respectés :** **aucun AAL ni certification attribué** ; **aucune dégradation silencieuse vers OTP/SMS** (OTP seul = refus pour action sensible, REQ-13-05) ; nouveau contact du demandeur **≠ preuve indépendante** ; `initiateur == approbateur` refusé **y compris via une seconde session** ; changement de cible/canal = invalidation/suspension ; notification impossible = trace + escalade ; panne navigateur/authentificateur/IdP = **BLOCKED**, pas rouge fonctionnel.
- **Aucune exécution technique :** aucun code, configuration, facteur, authentificateur, compte, navigateur ou test créé. Documents de planification Sprint-05 **intacts**. Liens hors Blueprint (`EM-AUTH/…`) signalés comme absences volontaires ; équivalents `Blueprint/Documentation/` utilisés.
- **Récupération sandbox :** re-clone #9 détecté (HEAD `219b91a`, refs perdues) → `fetch` + `reset --mixed origin/arena` → HEAD `8a0198b`, arbre propre, aucun fichier perdu.
- **Checkpoint :** 05.2 documentaire rendu. **Arrêt après cette unité.** En attente : validations **D1–D4**, réponses **R1–R5**, **feu vert 05.3**. Silence ≠ accord.

---

## Règles rappelées (tronc commun S05 + directives permanentes)

- Préserver les documents existants ; nouveaux livrables dans `Sprint-05/Livrables/` ; liens hors Blueprint signalés.
- **G2 doit couvrir explicitement S05 et chaque action technique** avant configuration/écriture/test ; sinon documentaire + BLOCKED.
- Identités, facteurs, rôles, canaux **fictifs** ; pas de phishing sur personnes réelles, aucun achat/compte externe/client réel/exposition publique implicite ; aucun appareil/réseau sans accord ; aucune suppression hors mandat.
- Distinguer faits/hypothèses/recommandations/décisions ; tests doubles vs composants réels ; authentificateurs virtuels/physiques ; simulation vs deux opérateurs effectifs. N'inventer ni appareil, résultat, AAL, conformité, approbation.
- Preuves expurgées (aucun mot de passe, OTP, PIN, QR, jeton, biométrie, justificatif réel).
- Bloc git merge nommé en tête de chaque livraison de commandes ; but + résultat attendu de chaque commande ; commit + push couplés sur arena, local == distant vérifié ; jamais PR/merge/rebase/reset/force-push sans autorisation (exception : reset --mixed de récupération après re-clone, arbre préservé).
- Sandbox ≠ poste réel ; arrêt après chaque sous-sprint ; silence ≠ accord.

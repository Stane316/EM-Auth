# Journal d'exécution — Sprint-04 (Intégration OIDC et BFF synthétique)

**Objet :** tracer l'avancement réel des sous-sprints S04.1 → S04.5, les checkpoints et les autorisations. Livrable nouveau dans `Livrables/` ; il ne modifie aucun document existant (tronc commun). Il ne présume aucun résultat non exécuté.
**Branche de travail unique :** `arena/b6e9d1a0-em-auth`. **Opérateur :** modèle « toi et moi » (DEC-04) — agent présente/prépare, ANIAMBOSSOU Stane corrige/contrôle.

---

## Tableau de statut

| Sous-sprint | Livrable | Statut | Notes |
|---|---|---|---|
| 04.1 Mandat et prérequis | [Fiche mandat](S04-1-FICHE-MANDAT-PREREQUIS.md) + [Étude CI](S04-1-CI-ETUDE-PROJET.md) | **DOCUMENTAIRE RENDU — exécution BLOCKED** | Portée G2 S04 à confirmer (Q1) ; CI à activer sous autorisation (Q2). Banc S03 = preuves effectives vérifiées. |
| 04.2 Contrat OIDC + menaces | — | NON COMMENCÉ (étude documentaire possible sans exécution) | Peut être préparé sur demande, indépendamment du BLOCKED technique. |
| 04.3 Tests d'abord | — | NON COMMENCÉ | Requiert mandat S04 + banc autorisés. |
| 04.4 Intégration BFF + session | — | NON COMMENCÉ | Requiert mandat + tests établis. |
| 04.5 Bilan + relais S05 | — | NON COMMENCÉ | Requiert résultats 04.1–04.4 effectifs. |

---

## Entrées d'exécution

### 04-11-2026 — S04.1 EXÉCUTÉ (documentaire) : feu vert sprint 4 + directive CI ; portée à confirmer, exécution BLOCKED

- **Mandat reçu :** « mettons en place la CI, tu as mon feu vert pour passer au sprint 4 » + **Prompt 04.1 officiel**. Application du tronc commun + fiche `SS-04-1-MANDAT-PREREQUIS`.
- **Activité 1 (G2) :** décision **DEC-07 / G2** trouvée (04-11, ANIAMBOSSOU Stane) — portée = **banc synthétique borné (fictif, isolé, 0 €)**, couvre **S03**, ne mentionne pas explicitement le développement applicatif S04. Le « feu vert sprint 4 » est un **signal nouveau** enregistré, mais la portée S04 doit être **confirmée explicitement** (machine, opérateur, code, réseau, données fictives, conservation, arrêt). **Exécution technique S04 : BLOCKED** (Q1).
- **Activité 2 (preuves S03) :** preuves effectives vérifiées (banc démarré poste, versions/digests 2×, 17 tests, exposition 127.0.0.1, arrêt non destructif, bilan S03.5). Le plan S04 (28 oct.) présumait S03 non exécuté ; **des preuves existent depuis** (04-11). Réserves reportées : CI BLOCKED, protections INCONNU, capture T-10 à archiver. **S01/S02 non attestés exécutés.**
- **Activité 3 (machine/contexte) :** machine qualifiée (PROC-111352) ; contexte sécurisé navigateur + port BFF = INCONNU (à définir 04.2) ; client/app fictifs à créer sous mandat ; comptes/secrets fictifs hors dépôt.
- **Activité 4 (permissions) :** portée de chaque permission tabulée ; code/config/app/installation/CI = à confirmer ; conservation/arrêt = cadre acquis ; suppression volume = interdit hors mandat.
- **Activité 5 (G1/G2) :** G2 labo acquise (banc), extension S04 à confirmer ; G1 construction cible distincte, non requise pour le labo. Conception documentaire 04.2 possible sans exécution.
- **CI (directive utilisateur) :** état NON EXÉCUTÉE/BLOQUÉE ; faisabilité recherchée (Free privé 2 000 min/mois + 500 Mo, 0 € dans le quota, sources datées). **Livrable dédié** : [S04-1-CI-ETUDE-PROJET.md](S04-1-CI-ETUDE-PROJET.md) — projet de workflow Phase 1 (config/logique) + Phase 2 optionnelle (banc réel + secrets fictifs), guide d'activation pas-à-pas. **Activation BLOCKED** (vérifier Actions + autorisation de création).
- **Livrables rendus :** [S04-1-FICHE-MANDAT-PREREQUIS.md](S04-1-FICHE-MANDAT-PREREQUIS.md) + [S04-1-CI-ETUDE-PROJET.md](S04-1-CI-ETUDE-PROJET.md) + ce journal. Dossier distinct `Livrables/` créé sous Sprint-04 ; documents existants préservés.
- **Vérification agent :** sandbox re-clonée (refs perdues) → restaurée via `fetch` + `reset --mixed origin/arena` (arbre identique à `4f2783a`, aucun fichier perdu). Suite rejouée : **17 tests, 16 V / 0 R / 1 B** (T-10, Docker absent).
- **Questions bloquantes posées (avec recommandations) :** Q1 portée S04 synthétique (recommandé : approuver) ; Q2 CI (recommandé : Phase 1 d'abord) ; Q3 contexte navigateur (recommandé : http://localhost, labo) ; Q4 capture T-10 (recommandé : archiver).
- **Checkpoint :** 04.1 documentaire rendu, **exécution technique BLOCKED**. J'attends les confirmations Q1/Q2. **Aucun code/config/conteneur/workflow créé ou exécuté.** Arrêt après cette unité.

---

## Règles rappelées (tronc commun + directives permanentes)

- Préserver les documents existants (ni modifiés, ni déplacés, ni supprimés) ; nouveaux livrables dans `Livrables/`.
- **G2 ne couvre S04 que si sa portée le prévoit** ; ne pas présumer qu'un plan/une autorisation S03 suffit. Sans mandat → documentaire + BLOCKED.
- G1 (construction cible) distincte de G2 (labo) ; aucune donnée/service réel, aucun achat/compte externe/exposition publique implicite.
- Distinguer faits / hypothèses / décisions / tests réels / doubles / preuves ; n'inventer ni version, résultat, approbation.
- Tests-first (rouge fonctionnel en environnement valide ; panne = BLOCKED) ; mêmes assertions rejouées ; cas négatifs préservés.
- **Directive n°1 :** commit + push couplés sur `arena`, local == distant vérifié. **n°2 :** jamais PR/merge/rebase/reset/force-push sans autorisation ; pas de push develop/main. **n°4 :** toute décision avec recommandation explicite. **n°5 :** commandes exactes + scripts → `.txt` + double vérif environnement. **n°6 :** décisions bloquantes expliquées, recherchées, mises en œuvre ou demandées précisément.
- **Directives 04-11 (S03) :** bloc git merge nommé en tête de chaque livraison ; but + résultat attendu de chaque commande.
- Sandbox ≠ poste réel ; preuves expurgées ; arrêt après chaque sous-sprint ; silence ≠ accord.

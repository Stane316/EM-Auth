# Directives permanentes du projet EM AUTH

**Date d'enregistrement :** 4 novembre 2026
**Source :** instruction utilisateur du 04-11-2026 — validation de l'analyse exhaustive + directive de commit/push.
**Portée :** toute la durée du projet. Ce fichier fait foi ; il est relu à chaque reprise de session.
**Branche de travail unique :** `arena/b6e9d1a0-em-auth`.

---

## Directive n° 1 — Commit + push couplés après CHAQUE implémentation (OBLIGATOIRE)

Après **chaque implémentation** — tout livrable produit : code, configuration, test, document, correctif, migration — je dois, sans exception :

1. **Créer un commit** sur la branche `arena/b6e9d1a0-em-auth`, avec un message clair décrivant le livrable.
2. **Pousser immédiatement ce commit** sur `origin arena/b6e9d1a0-em-auth` : `git push origin arena/b6e9d1a0-em-auth`.

Le push est **indéniable et couplé au commit** : aucune implémentation ne reste non commitée ni non poussée. Si plusieurs livrables sont produits dans un tour, chacun est commité puis poussé (ou regroupé en commits cohérents, tous poussés avant la fin du tour).

**Vérification systématique après push :** `git status` (arbre propre), `git log --oneline -1` et `git rev-parse HEAD` comparé à `git rev-parse origin/arena/b6e9d1a0-em-auth` (égalité locale/distante).

## Directive n° 2 — Règles de branche et de dépôt

- Travail, commits et push **uniquement** sur `arena/b6e9d1a0-em-auth`. Ne jamais changer, renommer ni créer une autre branche de travail.
- **Jamais de push vers `main`** ni vers aucune branche protégée (`develop` incluse par prudence).
- **Jamais de pull request, merge, rebase, reset --hard, force-push** ni autre action destructive sans autorisation explicite et distincte de l'utilisateur.
- Ne pas supprimer ni déplacer la racine du dépôt ni `.git`.

## Directive n° 3 — Cadre documentaire actif (rappel, inchangé)

- Le **PDF `CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf` v3.0** (SHA-256 `25c1e051…f1cf`, approbation rapportée) est la **référence active unique**. Il prime sur tout document antérieur contradictoire.
- Les **560 liens cassés** correspondent à des **absences volontaires** décidées par l'utilisateur : les signaler comme historiques/structurels, **sans correction ni demande de pièces**.
- Le corpus documentaire historique (196 fichiers) est **préservé comme référence** ; l'implémentation produit du travail nouveau, commité/poussé selon la directive n° 1.
- Approbation du cahier ≠ autorisation de développement : chaque sprint/sous-sprint attend une **instruction explicite** (charte `Audit-transfert/07-PROMPT-TRANSFERT.md`).

## Journal d'application de la directive n° 1

| Date | Livrable | Commit | Push |
|---|---|---|---|
| 04-11-2026 | Présente fiche de directives + mise à jour du registre (validation) | `d48dc7d` | `origin/arena/b6e9d1a0-em-auth` (branche créée) |
| 04-11-2026 | Registre d'analyse exhaustive 196/196 (`01-REGISTRE-ANALYSE.md`) | `d48dc7d` | `origin/arena/b6e9d1a0-em-auth` — local == distant vérifié |
| 04-11-2026 | S01 — livrable SS-01.1 état/décisions | `fe68e31` | poussé, local == distant |
| 04-11-2026 | S01 — livrable SS-01.2 revue cahier/écarts | `b0ed4bc` | poussé, local == distant |
| 04-11-2026 | S01 — livrable SS-01.3 matrice 36 exigences | `3f49f9f` | poussé, local == distant |
| 04-11-2026 | S01 — livrable SS-01.4 paquet/bilan/transmission + index | `0b5847c` | poussé, local == distant |
| 04-11-2026 | S01 — journal des directives complété (clôture S01) | `5aa2878` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.1 contraintes/ressources | `9204253` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.2 données/flux/frontières | `42951ae` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.3 risques/exigences/preuves | `0366ff1` | poussé, local == distant |
| 04-11-2026 | S02 — livrable SS-02.4 arbitrage/bilan/transmission + index | `173ffe0` | poussé, local == distant |
| 04-11-2026 | S02 — journal des directives complété (clôture S02 documentaire) | présent commit | poussé, local == distant |

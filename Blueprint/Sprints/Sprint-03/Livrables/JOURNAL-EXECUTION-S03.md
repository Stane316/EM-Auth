# Journal d'exécution — Sprint 03 (LIVRABLE, dossier distinct)

**Version :** 1.0 · **Date ouverture :** 4 novembre 2026 · **Auteur :** agent Arena
**Objet :** tracer l'avancement réel des sous-sprints S03.1 → S03.5, les checkpoints et les autorisations. Ce journal est un livrable nouveau dans `Livrables/` ; il ne modifie aucun document existant (tronc commun). Il ne présume aucun résultat non exécuté.

**Légende statut :** `NON COMMENCÉ` · `EN COURS` · `SOUMIS (checkpoint)` · `VALIDÉ utilisateur` · `BLOCKED`.

---

## État des sous-sprints

| Sous-sprint | Livrable | Statut | Preuve / note |
|---|---|---|---|
| **03.1 Mandat et faisabilité** | [S03-1-FICHE-MANDAT-FAISABILITE.md](S03-1-FICHE-MANDAT-FAISABILITE.md) | **SOUMIS (checkpoint)** | Fiche de mandat + inconnues + procédure d'arrêt + faisabilité documentaire rendues. Aucun acte technique exécuté. |
| 03.2 Versions et dépendances | — | NON COMMENCÉ | Attend checkpoint 03.1 + mandat téléchargements/digests. |
| 03.3 Tests d'abord et CI | — | NON COMMENCÉ | Attend 03.1–03.2 + mandat écriture/exécution. |
| 03.4 Banc synthétique | — | NON COMMENCÉ | Attend G2 (acquise) + autorisations précises + versions + tests. |
| 03.5 Bilan et relais | — | NON COMMENCÉ | Synthèse des sorties réelles 03.1–03.4. |

---

## Entrées du journal

### 04-11-2026 — S03.1 engagé (documentaire) puis soumis au checkpoint

- **Déclencheur :** l'utilisateur a transmis le tronc commun + les 5 prompts du Sprint 03 (feu vert pour engager S03). Application de la règle d'arrêt après chaque sous-sprint → **S03.1 seul** ce tour.
- **Vérifications effectuées (documentaires) :** lecture `README.md` Sprint-03 + fiche `SS-03-1` ; contrôle des décisions attestées ([04-DOSSIER §0](../../../Audit-reprise/04-DOSSIER-DECISIONS-RECOMMANDATIONS.md)) ; relecture des preuves `.txt` (ENV-CHECK 10:56, PROC-CHECK 11:13).
- **Droits constatés :** G2 reçue par écrit (distincte de la roadmap) ; machine autorisée + mesurée ; opérateur « toi et moi » ; données fictives manuelles ; plafond 0 € ; familles de versions + Compose confirmées. **G1 non franchie** (construction cible) ; S01/S02 non réputés exécutés.
- **Livrable produit :** fiche de mandat (§1 droits, §2 périmètre technique proposé à confirmer, §3 capacité, §4 inconnues I-01→I-08, §5 procédure d'arrêt, §6 faisabilité documentaire **FAISABLE sous mandat**, §7 transmission 03.2, §8 contrôles/limites/risques).
- **Point saillant :** PostgreSQL **natif** détecté sur le poste (10 proc + pg_ctl) → proposition de port **5433** pour le PostgreSQL du banc afin d'éviter un conflit 5432 (non invasif).
- **Aucun acte technique :** pas de pull, pas de conteneur, pas de test, pas de diagnostic supplémentaire sur le poste. Exécution technique **EN ATTENTE** des autorisations précises (§2) et des sous-sprints 03.2/03.3.
- **Checkpoint :** soumis à l'utilisateur — confirmation du périmètre technique précis (§2) et feu vert pour S03.2.
- **Git :** travail sur `arena/b6e9d1a0-em-auth` ; livrables S03.1 commités **`12300ac`**, push vérifié **local == distant** (après erreurs GitHub 500 transitoires, retry réussi).

---

## Règles rappelées (tronc commun)

- Préserver les documents existants (ni modifiés, ni déplacés, ni supprimés) ; nouveaux livrables dans `Livrables/`.
- Distinguer faits / hypothèses / recommandations / décisions / résultats ; n'inventer ni version, digest, coût, test ni approbation.
- Vérifier mandat, machine, opérateur, données fictives, réseau, ressources, téléchargements, conservation, arrêt **avant chaque action technique** ; sans autorisation → préparation documentaire + BLOCKED.
- Aucun client/donnée réelle, service exposé, compte externe, dépense, pilote ou production implicite. Ne détruire aucun volume/fichier hors mandat.
- Sandbox ≠ poste réel. Preuves expurgées. Arrêt après chaque sous-sprint ; silence ≠ accord.
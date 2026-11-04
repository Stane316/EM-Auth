# Index des livrables — Sprint-02 (SS-02.1 → SS-02.5)

**Date :** 4 novembre 2026 · **Branche :** `arena/b6e9d1a0-em-auth` · **Statut du sprint :** revue documentaire TERMINÉE AVEC POINTS BLOQUANTS, soumise pour revue humaine.
**Référence active :** [cahier officiel v3](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) · [directives permanentes](../../../Audit-reprise/00-DIRECTIVES-PROJET.md) · [README Sprint-02](../README.md).

## Livrables

| # | Fichier | Contenu | Commit |
|---|---|---|---|
| 02.1 | [SS-02-1-CONTRAINTES-RESSOURCES.md](SS-02-1-CONTRAINTES-RESSOURCES.md) | Inventaire sourcé (13 éléments), sandbox ≠ poste utilisateur, questionnaire 7 thèmes sans réponse supposée, charges 14 h/286 h cohérentes sous hypothèse, repères coûts non devis | `9204253` |
| 02.2 | [SS-02-2-DONNEES-FRONTIERES.md](SS-02-2-DONNEES-FRONTIERES.md) | Critères DC1–DC7 fixés avant revue ; 9 acteurs, 7 catégories de données, 9 flux, frontières IdP/BFF/app ; 7 traitements à qualifier ; questions juridiques sans conclusion inventée | `42951ae` |
| 02.3 | [SS-02-3-RISQUES-PREUVES.md](SS-02-3-RISQUES-PREUVES.md) | 21 entrées menaces→risques→REQ/T13 ; liens vérifiés contre REQUIREMENTS + matrice P13 (corrections P18) ; critères négatifs ; seuils/preuves manquants ; 0 test exécuté | `0366ff1` |
| 02.4 | [SS-02-4-ARBITRAGE-TRANSITION.md](SS-02-4-ARBITRAGE-TRANSITION.md) | Paquet d'arbitrage : 9 décisions EN ATTENTE (ARB-S02-01→09) ; revue G1 non franchie ; préparation G2 sans exécution ; bilan S02 ; transmission S03 sans lancement | `173ffe0` |
| 02.5 | [SS-02-5-ADDENDUM-REPRISE.md](SS-02-5-ADDENDUM-REPRISE.md) | Addendum de reprise (UC-02) : réconciliation préparation/dépôt (DR-16), preuve machine partielle (JSON, DR-17), droits Git, grille références + stratégie D1–D4 soumise à arbitrage | Commit du présent lot (voir journal des directives) |

## Lecture recommandée

02.1 (contraintes) → 02.2 (données/frontières) → 02.3 (risques/preuves) → **02.4 (arbitrage : point d'entrée pour la décision)** → 02.5 (addendum de reprise : réconciliation + preuve machine). Pour les recommandations détaillées par décision : [dossier de décisions](../../../Audit-reprise/04-DOSSIER-DECISIONS-RECOMMANDATIONS.md).

## États clés à retenir

- **Décision attestée :** S02-REV-01 (validation utilisateur du 04-11, portée documentaire S01/S02 uniquement).
- **Portes :** G0 satisfaite (S01) ; **G1 NON FRANCHIE ; G2 NON FRANCHIE** ; G3–G5 non abordées. Remettre ce dossier ne lève aucune porte.
- **Tests :** 0 exécuté ; 36 T13 + scénarios VT/IT06/AMT/STT/INT09/DPT10 décrits, tous NON EXÉCUTÉS.
- **Inconnues majeures :** cas/application/propriétaire, poste réel, opérateurs/double contrôle, budget/domaine, versions exactes, seuils, qualifications juridiques.
- **S03 :** non lancé, aucun dossier S03 créé ; banc synthétique conditionné à ARB-S02-09 (G2) + opérateur/machine désignés.

## Intégrité

- Chaque livrable commité puis poussé individuellement sur `arena/b6e9d1a0-em-auth`, égalité local==distant vérifiée à chaque push (journal : [00-DIRECTIVES-PROJET](../../../Audit-reprise/00-DIRECTIVES-PROJET.md)).
- Aucun document préexistant modifié (hors journal des directives) ; les 560 liens cassés d'origine sont des absences volontaires, signalées sans correction.
- Liens des livrables : tous internes à `Blueprint/` ; les fiches de sprint préexistantes pointent vers `../../../EM-AUTH/...` (absences volontaires).

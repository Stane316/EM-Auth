# Sous-sprint 07.1 — Mandat, moyens et état initial

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Vérifier les autorisations, les résultats réellement disponibles de S06 et les moyens de revue/CI avant tout scan, changement ou utilisation de plateforme.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [plan S06](../Sprint-06/README.md), [bilan S06 attendu](../Sprint-06/SS-06-5-BILAN-TRANSITION.md), [CI sécurisée P16](../../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md), [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Une fiche de bilan attendue n'est pas une preuve d'exécution.

## Activités
1. Rechercher le mandat G2 et vérifier si sa portée couvre **S07** : code, tests, scans, outils, accès au dépôt et à la forge, runner, réseau, données fictives, opérateur, fenêtre, stockage, budget et arrêt. Sans portée suffisante, demander extension et classer l'action BLOCKED.
2. Relever les preuves S06 effectivement disponibles : versions, code ou configurations autorisés, tests de retrait et risques résiduels. Un plan de sprint ou un fichier de prompt ne prouve pas l'existence d'un dépôt ou d'un résultat.
3. Identifier avec accord du propriétaire les capacités du poste, les moyens de forge, plan, dépôt privé, droits, quota, règles de branche, runner et réviseur indépendant. Ne pas créer de compte, dépôt, token ni modifier de règle sans mandat explicite.
4. Préparer les conditions d'arrêt : secret réel détecté, cible hors périmètre, code non fiable reçu par un runner privilégié, vulnérabilité critique non traitée ou retrait de mandat. Ne pas supprimer de fichiers ni modifier l'historique sans autorisation spécifique.
5. Séparer G2 pour le laboratoire de G1 pour la construction cible, et des décisions éventuelles d'achat, de service externe et de production.

## Critères et sorties
Chaque autorisation et ressource a une source ou un statut INCONNU/BLOCKED. Le mode local ne démontre pas une branche protégée ; une personne compétente distincte n'est pas inventée. Livrables futurs : fiche de mandat, inventaire des moyens et réserves ; transmettre à [07.2](SS-07-2-DEPENDANCES-DURCISSEMENT.md).

## Risque
Scanner ou modifier un dépôt tiers sans droit, ou supposer un plan payant et une revue indépendante. En l'absence de mandat, rester en mode documentaire.

# Sous-sprint 03.1 — Mandat et faisabilité du banc

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Établir les limites d'un laboratoire synthétique et vérifier ce qui est connu des autorisations, de la machine, du temps et des risques avant toute action technique. Une préparation documentaire peut avancer sans permission d'exécuter le banc.

## Entrées
[Roadmap S03](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [contraintes et ressources S02](../Sprint-02/SS-02-1-CONTRAINTES-RESSOURCES.md), [arbitrage S02](../Sprint-02/SS-02-4-ARBITRAGE-TRANSITION.md), [faisabilité](../../../EM-AUTH/10-ROADMAP/COUTS_FAISABILITE.md), [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Les fiches S02 sont des plans ; un éventuel résultat doit être identifié séparément et ne peut être inventé.

## Activités
1. Relever mandat et décisions effectivement disponibles : version, périmètre, auteur habilité, opérateur, machine et date. Si G2 ou une autorisation technique manque, état EN ATTENTE ; ne pas la déduire de la validation de la roadmap.
2. Préparer le périmètre à faire autoriser : données fictives ; composants réels de test ; téléchargement ; installation et lancement ; chemins et volumes ; réseau/ports ; collecte de preuves ; consommation de ressources ; arrêt et conservation. Pas de données client, compte externe, dépense ou exposition publique implicites.
3. Obtenir ou demander, uniquement auprès du propriétaire et avec son accord, OS, CPU, mémoire disponible, disque, virtualisation, moteur de conteneurs, connectivité et droits. Ne pas exécuter de diagnostic sur une machine tierce sans permission.
4. Comparer les besoins estimés à la capacité connue ; la recommandation de limite Keycloak de 2 Go ne garantit pas que le banc complet tient sur la machine. Si la capacité est inconnue, préparer un essai mesuré **futur** et autorisé plutôt qu'affirmer la faisabilité.
5. Préparer les règles d'arrêt : dépendance manquante, erreur de capacité, secret/donnée réelle détecté, exposition non permise, dépassement de plafond, version critique non corrigée ou retrait de mandat. Arrêter sans supprimer de données ou volumes non explicitement couverts.
6. Si G2, poste ou droits manquent, produire uniquement une note de besoins et de blocage. Une PoC fictive relève de G2 ; l'implémentation cible reste conditionnée à G1.

## Critères de vérification
Avant action : critères et champ du mandat ; après revue : chaque permission est rattachée à une preuve ou marquée INCONNUE/EN ATTENTE. Les chiffres de la sandbox sont attribués à la sandbox seulement. Aucun environnement ne démarre si son accès, son périmètre ou son opérateur n'est pas autorisé.

## Sorties si exécuté
Fiche de mandat et de ressources, tableau des inconnues, procédure d'arrêt et décision de faisabilité **documentaire**. Transmettre à [03.2](SS-03-2-VERSIONS-DEPENDANCES.md), sans lancer le banc.

## Risques
Diagnostic sur machine non autorisée, hypothèse de budget nul, confusion entre PoC et produit cible, suppression de volumes hors mandat. Chaque risque bloque l'action concernée jusqu'à clarification.

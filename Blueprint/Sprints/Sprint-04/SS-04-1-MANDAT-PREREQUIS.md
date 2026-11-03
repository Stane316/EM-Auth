# Sous-sprint 04.1 — Mandat et prérequis de l'intégration

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h.

## Objectif
Vérifier l'autorisation de S04 et l'existence des preuves nécessaires du banc synthétique, sans supposer que S03 a été exécuté ni que G1/G2 sont franchies.

## Entrées
[Roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) ; [plan S03](../Sprint-03/README.md) ; [bilan S03 attendu](../Sprint-03/SS-03-5-BILAN-TRANSITION.md) ; [portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). La fiche de bilan S03 est un plan, non un bilan réellement produit.

## Activités
1. Rechercher les décisions documentées relatives à G2 et vérifier si elles couvrent **explicitement** le développement et les tests synthétiques de S04 ; relever auteur habilité, version, période, opérateur, machine et limites. Sinon demander extension et marquer l'exécution BLOCKED.
2. Vérifier les éventuelles preuves effectives de S03 : versions et avis, IdP et base réels, préconditions, contrôle du réseau, données fictives, preuves expurgées et état de conservation. Une absence de preuve n'est pas un échec produit, mais bloque le scénario concerné.
3. Faire qualifier la machine, le contexte sécurisé pour le navigateur, la connectivité locale, les ports, le client et l'application fictifs, les comptes et secrets de test ; aucune application ou identité réelle, aucun service externe ou achat implicite.
4. Définir portée de chaque permission : écriture et exécution de code/tests, configuration du client OIDC fictif, installation si nécessaire, réseau, journalisation, conservation et arrêt. Ne supprimer aucune donnée/volume hors mandat.
5. Distinguer G2 pour le laboratoire et G1 avant construction cible ; préparer les questions bloquantes sans arrêter la conception documentaire lorsqu'elle est possible.

## Contrôles et critères
Avant action technique : mandat, portée et préconditions vérifiables. Après revue : chaque condition est justifiée ou marquée INCONNUE/BLOCKED ; aucune preuve ni autorisation inventée. Un banc manquant ou inapte est préparé uniquement sous mandat approprié.

## Sorties et transfert
Fiche de mandat et de préconditions, état du banc et inconnues ; relais vers [04.2](SS-04-2-CONTRAT-OIDC.md). Ces livrables sont futurs, pas déjà produits.

## Risque
Assimiler la validation de roadmap à l'autorisation de programmer ou utiliser des données client. En l'absence de portée démontrée, s'arrêter à la préparation documentaire.

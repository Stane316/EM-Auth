# Sous-sprint 02.4 — Arbitrage des contraintes et transition vers S03

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 2 h, humain actif 1 h ; total 3 h, soit 0,75 journée théorique de 4 h, hors attente de décision.

## Objectif
Rassembler les contraintes, frontières, risques et preuves en un paquet d'arbitrage permettant de préparer G1 et G2. Transmettre les travaux documentaires à S03 sans lancer automatiquement son banc synthétique.

## Entrées
Résultats effectivement produits de [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md), [02.2](SS-02-2-DONNEES-FRONTIERES.md) et [02.3](SS-02-3-RISQUES-PREUVES.md) ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) ; [décisions et portes](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md). Si une étape n'a pas été exécutée, la signaler et transmettre uniquement des faits vérifiés.

## Activités
1. Consolider constat, source, date, niveau de confiance, impact et action pour chaque contrainte ouverte ; distinguer documents historiques et décisions récentes.
2. Préparer les arbitrages sur : premier cas et application, responsabilités, matériel et disponibilité, stack et versions à revalider, budget et exploitation, politique MFA/récupération, seuils et besoins de conseil juridique.
3. Pour chaque décision, préciser options possibles, conséquences, personne ou rôle habilité **à confirmer**, preuve attendue et étape qu'elle bloque. Une question portant sur un pilote ne doit pas paralyser une étude documentaire non bloquée.
4. Examiner la porte **G1** : cadre produit, ressources et version de stack approuvés avant implémentation cible, selon la roadmap. Relever chaque élément établi ou manquant, sans auto-approbation.
5. Préparer **G2** : autorisation distincte d'une PoC synthétique ; définir futur périmètre, données fictives, machine, opérateur, commandes, réseau, limites, coûts et conditions d'arrêt à valider avant S03. Ne pas exécuter ni installer ces éléments dans S02.
6. Rédiger un bilan et une fiche de transfert S03 : contraintes connues, inconnues, hypothèses, risques, tests à écrire, preuves disponibles, prérequis et décisions en attente. Conserver les sources antérieures et ne pas créer de dossiers détaillés S03 sans demande.

## Questions à présenter

| Question | Porte ou conséquence | État à consigner |
|---|---|---|
| Quel cas et quelle application sont retenus, avec quel propriétaire ? | G1 et qualification cible ; obligatoire avant pilote. | Inconnu jusqu'à décision/documentation. |
| Quelles ressources, compétences et versions de stack sont approuvées ? | G1 avant construction cible. | Recommandation non finale. |
| Quel poste et quel environnement synthétique peuvent être utilisés ? | G2 / S03 ; mesure autorisée nécessaire. | À confirmer. |
| Qui autorise, qui opère et qui assure le double contrôle ? | G2 pour exécution ; G3 pour support/pilote. | À confirmer selon l'étape. |
| Quels coûts, domaines, fournisseurs, lieux et traitements sont admis ? | Dépense, exposition et données réelles. | Inconnus ; aucune autorisation implicite. |
| Quels seuils et preuves faut-il pour le retrait et la reprise ? | Réception et service. | À définir. |

## Critères de sortie
- Les faits et inconnues sont liés à une source et à un responsable pressenti ; les conséquences sont liées à la bonne porte.
- Un éventuel accord documenté indique auteur, date, version, portée, réserves et preuve ; sinon **EN ATTENTE**. L'agent ne signe pas à la place de la direction.
- Le bilan S02 distingue revue documentaire, tests décrits, tests exécutés et autorisations ; les résultats non réalisés ne sont pas représentés comme accomplis.
- Le paquet peut être remis avec des blocages, mais aucune implémentation cible ou PoC n'est lancée avant les portes et autorisations correspondantes.

## Livrables futurs
Note d'arbitrage, tableau de décisions attestées ou en attente, bilan S02 et fiche de transmission S03. Les documents de cette liste sont attendus **si le sous-sprint est exécuté** ; leur mention n'atteste ni leur existence ni une décision.

## Risque majeur
Prendre la remise du plan pour la levée de G1 ou G2. Réponse : états distincts, preuves datées et autorisation limitée à l'action effectivement décidée.

# Sous-sprint 02.1 — Contraintes et ressources réelles

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 2 h, humain actif 1 h ; total 3 h, soit 0,75 journée théorique de 4 h.

## Objectif
Construire un inventaire vérifiable des moyens, du temps, des responsabilités et des dépendances, sans confondre environnement de l'agent et poste utilisateur. Qualifier les manques sans les remplir par défaut.

## Entrées et préconditions
[Roadmap S02](../../../EM-AUTH/10-ROADMAP/ROADMAP.md), [faisabilité et TCO](../../../EM-AUTH/10-ROADMAP/COUTS_FAISABILITE.md), [gouvernance](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md), [Sprint 01](../Sprint-01/README.md) et tout bilan S01 effectivement disponible. Le dossier S01 est un plan, pas une preuve d'exécution. Toute collecte auprès d'un tiers ou inspection de machine exige l'accord du propriétaire.

## Activités
1. Dresser l'inventaire des informations déjà présentes et qualifier source, date, portée et fiabilité ; attribuer « confirmé », « à vérifier » ou « inconnu ».
2. Préparer un questionnaire sur le poste réel : système, processeur, RAM, espace disponible, virtualisation, navigateur, alimentation et connectivité. Ne lancer aucun diagnostic sur un poste tiers sans autorisation ; ne pas inventer ses caractéristiques.
3. Recueillir si l'intéressé le souhaite sa disponibilité réelle, les cours, examens, repos et contraintes ; confronter l'hypothèse de 8–12 h actives/semaine à la réalité, sans exiger 7 h par jour.
4. Identifier si connus : domaine et sous-domaine, application et propriétaire, équipe, compétences, responsable d'exploitation, suppléant, accès au support et possibilité de double contrôle. Sinon indiquer les questions à trancher et la porte impactée.
5. Distinguer budget autorisé, budget non défini, postes de coût, fournisseurs et devis. Ne pas déduire qu'un hébergement ou un paiement existe parce que le directeur prévoit de gérer ces sujets.
6. Examiner la faisabilité de principe : les 2 Go de limite recommandée par Keycloak pour de petits déploiements en conteneur ne dimensionnent ni l'ensemble du poste ni la production ; seules des mesures autorisées permettront de conclure.

## Questionnaire minimal à préparer

| Thème | Question / preuve à obtenir | Si absence de réponse |
|---|---|---|
| Poste | Quel OS, CPU, RAM, stockage libre et accès à la virtualisation ? | Faisabilité locale INCONNUE. |
| Temps | Quels créneaux réalistes, périodes d'examens et indisponibilités ? | Calendrier indicatif uniquement. |
| Cas | Quelle organisation, quelle application et qui autorise l'accès ? | Pas de construction cible qualifiée ni pilote. |
| Exploitation | Qui exploite, remplace et approuve une récupération sensible ? | Double contrôle/support non démontrés. |
| Budget / domaine | Quel plafond, titulaire du domaine et mode d'approbation des dépenses ? | Aucun achat ni exposition. |
| Stack | Quelles compétences et contraintes techniques sont réellement disponibles ? | Choix recommandé mais non finalisé. |

## Contrôles et sortie
Avant revue : fixer champs, sources et règles d'état. Après revue : aucune valeur sans origine ni statut ; l'observation de sandbox, si mentionnée, reste clairement distincte du poste réel. Livrables futurs : inventaire daté, questionnaire et bilan des inconnues ; transmettre les contraintes utiles à [02.2](SS-02-2-DONNEES-FRONTIERES.md).

## Risques
Donnée personnelle ou accès machine collecté sans mandat ; capacité, budget ou opérateur imaginés ; calendrier présenté comme engagement. Arrêter toute collecte non autorisée et laisser INCONNU.

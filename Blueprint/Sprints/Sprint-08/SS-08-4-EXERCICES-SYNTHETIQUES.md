# Sous-sprint 08.4 — Exercices synthétiques de sauvegarde et restauration

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Sous mandat et après tests-first, exercer une copie chiffrée fictive, des pannes contrôlées et une restauration isolée avec réconciliation. Aucun exercice n'est exécuté par la présente fiche.

## Préconditions cumulatives
- G2 couvre explicitement S08 et chaque action : composants et données fictifs, sauvegarde, clé de test, cible séparée, injection de panne, réseau, alertes, opérateur, conservation et arrêt. Achat, compte ou service externe demandent un accord distinct.
- Banc et prérequis S07 réellement établis ; source, copie, cible de restauration et trace synthétique indépendante clairement identifiées ; communications et notifications externes neutralisées sauf autorisation spécifique.
- Contrat [08.2](SS-08-2-STRATEGIE-REPRISE.md), tests [08.3](SS-08-3-TEST-FIRST.md), horloges, marqueurs d'écriture, mesures et seuils locaux décidés ; absence de seuil métier documentée.
- Premier test du comportement nominal manquant exécuté en environnement valide et échec attendu consigné ; aucune donnée personnelle ou clé réelle.

## Activités futures
1. Relire mandat et vérifier identités de la source, de la copie et de la cible séparée ; arrêter si un chemin, réseau ou destinataire réel est présent hors périmètre.
2. Produire la copie de laboratoire chiffrée et isolée ; enregistrer versions, périmètre, état de l'intégrité et disponibilité de la clé fictive sans la divulguer. Vérifier aussi le refus d'un accès ou déchiffrement non autorisé.
3. Sur le système de test uniquement, introduire des écritures fictives, puis après le point sauvegardé une suspension et un retrait. Préserver indépendamment la trace de ces actions pour la réconciliation, selon le mandat.
4. Restaurer sur cible distincte avec communications externes neutralisées ; vérifier source, compatibilité, clé, intégrité et données restaurées. Exercer aussi une copie corrompue/incompatible et constater l'arrêt sûr.
5. Réconcilier les retraits postérieurs depuis la trace de test indépendante puis vérifier le refus par cible avant réouverture. Si trace absente, compromise ou cible non observable : maintenir fermés les accès concernés, état INCONNU et escalade.
6. Sous autorisation explicite, simuler les pannes DB/IdP/SMTP de test et de collecte d'alertes ; observer comportement de refus sûr, alerte et escalade. Un simulateur SMTP ne prouve pas la délivrabilité d'un prestataire réel.
7. Mesurer `t0`, point `tp` réellement récupérable, `tr`, `tv` après vérification métier sûre et réconciliation ; relever écritures perdues, trous, horloges et incertitudes. Comparer au seuil local convenu uniquement ; sans objectif métier, conformité métier INCONNUE.
8. Rejouer les mêmes assertions et cas négatifs, sans affaiblissement ; documenter toute correction légitime et son retest. Expurger preuves ; arrêter ou conserver les ressources selon mandat, sans suppression non autorisée.

## Critères de sortie
Sauvegarde de laboratoire réellement chiffrée et restaurée sur cible isolée, réconciliation et refus observés pour les cibles incluses, pannes et mesures qualifiées par mode réel/double. Un échec critique bloque la porte de pilote concernée ; aucun SLA, conformité ou délai de production n'est déduit.

## Sorties si exécuté
Rapport de sauvegarde/restauration, journal d'exercice expurgé, mesures `t0/tp/tr/tv` et pertes, état des cibles et alertes, écarts et ressources conservées ; transmettre à [08.5](SS-08-5-BILAN-TRANSITION.md).

## Risques
Copie illisible, clé perdue, notifications réelles, suppression hors mandat ou résurrection de droits. Arrêter, maintenir fermés les accès concernés et escalader selon le périmètre autorisé.

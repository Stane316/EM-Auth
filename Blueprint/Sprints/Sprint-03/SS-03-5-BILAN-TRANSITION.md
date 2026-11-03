# Sous-sprint 03.5 — Bilan, décision et relais vers S04

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 1 h ; total 4 h, soit 1 journée théorique de 4 h, hors attente de décision.

## Objectif
Rassembler les preuves réellement obtenues, les limites du laboratoire et les décisions nécessaires avant l'intégration OIDC de S04. Ne pas transformer un banc fonctionnel en autorisation de construction cible ou de pilote.

## Entrées
Mandats et faisabilité de [03.1](SS-03-1-MANDAT-FAISABILITE.md), versions de [03.2](SS-03-2-VERSIONS-DEPENDANCES.md), tests/CI de [03.3](SS-03-3-TEST-FIRST-CI.md), résultats de [03.4](SS-03-4-BANC-SYNTHETIQUE.md), s'ils existent ; [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md).

## Activités
1. Relever uniquement les autorisations, versions, machines, jeux fictifs et travaux réellement documentés ; identifier les étapes non exécutées et leurs motifs.
2. Rassembler les preuves : préconditions, test rouge attendu, changement autorisé, retest, logs expurgés, environnement et statut. Séparer observations de disponibilité, tests à doubles, composants réels, CI et protections de branche.
3. Qualifier les écarts et risques ouverts : incompatibilité, capacité, exposition, secrets, stockage, absence de CI ou droits. Tout écart critique entraîne BLOCKED pour l'objectif concerné.
4. Constater l'état d'arrêt et de conservation des ressources de test ; ne pas supprimer des fichiers ou volumes non couverts par un mandat.
5. Préparer S04 : client fictif et IdP de test, application synthétique, OIDC Code + PKCE, contrôles state/nonce/issuer/audience/redirect, session et CSRF ; ces éléments sont des **objectifs futurs**, pas des fonctionnalités déjà testées en S03.
6. Préparer une décision portant sur la suite, son opérateur, la machine, le périmètre et les autorisations. Le statut de G1, G2 et d'une éventuelle autorisation S04 reste séparé. Ne pas créer le dossier détaillé S04 ni exécuter ses travaux sans demande.

## Critères et statuts
- Bilan daté et reproductible ; aucune preuve sans scénario, version et environnement.
- CI locale ou distante et protections ont des états distincts. Un repli local seul ne démontre pas la fermeture d'une branche privée.
- Si un contrôle manque : statut NON EXÉCUTÉ, INCONNU ou BLOCKED selon le cas ; pas de clôture technique complète non justifiée.
- Si mandat, tests, composants et contrôles requis sont effectivement obtenus et revus, présenter la clôture S03 à la personne habilitée. À défaut, transmettre un bilan partiel et les actions bloquées.

## Livrables futurs
Rapport de tests et de limites, inventaire de versions, état des ressources et des décisions, bilan S03 et fiche de transmission S04. Leur énumération ne prouve pas leur existence ou leur validation.

## Risque majeur
Confondre laboratoire synthétique et preuve d'intégration, de conformité ou d'aptitude à la production. Un essai prouve seulement son scénario et son environnement ; toute extension exige une nouvelle qualification.

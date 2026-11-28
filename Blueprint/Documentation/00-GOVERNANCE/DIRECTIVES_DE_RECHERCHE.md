# Directives complémentaires du porteur — conduite autonome de la recherche

**Identifiant :** GOV-DIR-2026-01

**Version :** 1.1

**Statut :** ACTIVE — directives de conduite communiquées par le porteur ; ne vaut pas approbation des recommandations produit par le directeur

**Date de mise à jour :** 2026-11-03

**Objet :** orienter la recherche et la construction autorisée, permettre les décisions techniques ordinaires sans validation intermédiaire et définir les cas d’arbitrage.

**Périmètre :** recherche, analyse, documentation et travaux/implémentations dans le périmètre expressément validé ; cette directive n’autorise pas à elle seule un nouveau sprint, la production, une dépense, des données réelles ou un accès tiers.

**Dépendances :** [blueprint](../references/BLUEPRINT.md), [audit](PROJECT_CONTEXT.md), [plan directeur](RESEARCH_MASTER_PLAN.md).

**Décisions concernées :** DEC-01 à DEC-04 ; les hypothèses et recommandations restent distinctes des décisions validées.

**Vérification restante :** actualiser les livrables des phases à partir de recherches et d’essais réellement effectués, sans supposer une validation du directeur.

## 1. Informations et orientations rappelées

Le porteur a retransmis les réponses du directeur : EM AUTH est une plateforme d’authentification et de gestion des accès, assortie d’intégration et d’accompagnement, destinée aux applications critiques et aux accès aux données sensibles. Le produit ne stocke pas nécessairement les données métier et ne remplace ni le chiffrement, ni les sauvegardes, ni un DLP. Les secteurs, ressources et catégories de clients sont ceux décrits dans le [contexte](PROJECT_CONTEXT.md) et le [blueprint](../references/BLUEPRINT.md) : ils constituent un marché potentiel, pas des intégrations ou des clients pilotes confirmés.

La protection doit être forte et proportionnée à la criticité, rendre l’usurpation très difficile, limiter l’impact d’un compte compromis et maîtriser les coûts. L’UX doit tenir compte d’appareils et compétences variés, des connexions instables et des équipements partagés. L’ambition est une évolution progressive depuis l’authentification forte vers une plateforme régionale d’identité et de confiance numérique, centrée sur l’interopérabilité, la vie privée, le cycle de vie des authentificateurs, la valeur durable et la rentabilité.

## 2. Règle fondamentale : rechercher, recommander, avancer

1. Une phase peut viser la recherche/documentation ou la construction par sprint, selon le plan et le feu vert correspondant. L’autorisation de construire suit les limites précisées en §8 et §9; elle ne transforme pas les phases restantes en approbation générale d’implémentation.
2. Ne pas interrompre les travaux pour demander une validation sur chaque décision technique ordinaire. Rechercher, comparer, retenir une **recommandation de travail argumentée** et poursuivre les travaux dans le périmètre autorisé; appliquer les déclencheurs d’arbitrage §9 pour les décisions à conséquence importante.
3. Chaque phase doit fournir un résultat exploitable : livrables, sources et limites, comparaisons, choix de travail motivé, impacts sécurité/qualité/coût et exploitation, risques résiduels, critères de vérification, mise à jour des registres et passage logique à la suite. Documenter au besoin une trajectoire MVP et une perspective de long terme.
4. Ne pas transformer le manque d’information en blocage systématique de la recherche. Utiliser des hypothèses réalistes, préciser leurs conséquences et les conditions de révision. Ne pas présenter une hypothèse comme un fait, une recommandation comme une décision approuvée, ou une proposition de mesure comme un résultat de test.
5. Le directeur sera sollicité **à la fin du programme** avec un cahier des charges et un cadre cohérent : s’il approuve le chemin proposé, préparer l’implémentation ; s’il le réoriente, actualiser les décisions et livrables concernés. Les consultations intermédiaires sont toutefois requises pour les déclencheurs d’arbitrage de §9. Cette règle n’autorise pas à engager une dépense, traiter des données réelles, accéder à un système ou réaliser une opération externe sans l’autorisation requise.
6. Les étiquettes de préparation à l’implémentation décrivent le niveau de maturité du dossier et ne doivent pas servir à interrompre la recherche. Une difficulté particulière doit être documentée et contournée autant que possible, sans masquer les risques ni fabriquer une preuve.

## 3. Cas d’usage et environnement de recherche

Les réponses du directeur définissent un large marché potentiel, sans arrêter le premier segment ni l’application cible. Les recherches doivent comparer les cas d’usage et **proposer** le meilleur premier scénario avec les informations disponibles, en particulier selon la criticité, l’utilité réelle, l’intégrabilité, la sécurité et le coût. Une organisation B2B avec application web interne est une piste de travail et non une décision imposée ou un client identifié.

Si aucun environnement client autorisé n’est disponible, une application de démonstration et un fournisseur d’identité fictif ou de test peuvent servir de scénario de preuve de concept ; une telle preuve ne démontre pas la compatibilité avec une application réelle. Les comparaisons doivent s’inspirer du contexte béninois, sans attribuer à un client fictif des caractéristiques non observées. Toute PoC doit respecter les autorisations et être signalée comme exécutée uniquement si elle l’a effectivement été.

## 4. Hébergement et modèle économique

**Information communiquée par le porteur :** le directeur dispose déjà d’un domaine ; la solution est destinée à être mise en place sur un sous-domaine associé, et le directeur gérera l’hébergement et ses coûts. L’adresse du domaine et l’identité du fournisseur ne sont pas indiquées dans le message ; un domaine existant ne démontre pas qu’un hébergement, un certificat, une supervision, des sauvegardes ou les ressources nécessaires sont déjà disponibles. Ne pas inventer le lien de l’entreprise ni supposer connaître son domaine.

La recherche doit recommander un modèle d’hébergement et de service adapté, comparer les alternatives pertinentes et élaborer un modèle économique clair à destination du directeur : ressources, hébergement, licences, maintenance, support, sécurité, sauvegardes, intégration et coûts éventuels de notification. Distinguer tarifs officiellement vérifiés, hypothèses, postes non chiffrables et coûts variables. Mettre l’accent sur le rapport efficacité, qualité et prix, sans renoncer aux contrôles de sécurité essentiels. Le fait que le directeur gère les dépenses ne signifie pas qu’un budget ou un achat est approuvé.

## 5. Droit, données et cybersécurité au Bénin

Approfondir les recherches sur le Code du numérique béninois, ses modifications, textes d’application, décrets et autres textes pertinents, ainsi que les communications et procédures officielles de l’APDP. Examiner les traitements réellement envisagés, leur localisation, les acteurs et responsabilités, les formalités, les transferts, les éventuelles notifications et obligations contractuelles ou sectorielles. Vérifier la version et l’état des textes avant d’affirmer une obligation ; distinguer textes officiels, pistes secondaires, recommandations techniques et avis juridique. Préparer les questions à soumettre à un professionnel ou à l’autorité compétente lorsqu’une qualification définitive est nécessaire, sans suspendre pour autant les autres recherches.

L’objectif est une proposition conçue pour le Bénin et révisable pour les autres marchés ; il ne faut pas annoncer une conformité juridique acquise sans analyse des textes applicables et validation appropriée.

## 6. Criticité et objectifs de service

Déduire et comparer des scénarios de criticité, de populations, d’appareils, de support, de reprise et de révocation à partir des recherches et de la vision du directeur. Proposer, lorsque possible, des objectifs chiffrés de disponibilité/SLO, de reprise/RTO, de perte de données/RPO et de délai de révocation en explicitant périmètre, méthode de calcul, source ou hypothèse, coût et compromis. Ces objectifs seront **des propositions motivées**, non des engagements ou mesures observées. Aucune valeur chiffrée n’a été confirmée dans les réponses communiquées.

## 7. Statut du travail demandé maintenant

Le porteur demande ici de **documenter et mémoriser ces consignes dans le workspace**, puis d’attendre sa demande pour commencer la phase 0 ou la phase 1 conformément au plan. Ne pas lancer maintenant une nouvelle phase de recherche, une PoC, une implémentation ou une demande de validation au directeur. Le plan actuel commence par P01 — cadrage et audit : le prochain démarrage pourra reprendre P01 et la compléter en appliquant cette directive, ou utiliser une phase 0 si une réorganisation explicite du plan le justifie.


## 8. Actualisation du porteur — construction par sprints, découverte stratégique et compte rendu

**Instruction du porteur, 2026-11-03 :** la roadmap est approuvée comme guide indicatif flexible, et le porteur autorise le travail de construction selon cette roadmap, progressivement, sprint par sprint. Le Sprint 6 est le point de reprise déclaré; il doit être achevé avant de passer au Sprint 7. Les questions de configuration, tests, ressources ou profils se qualifient au moment où le sprint concerné en dépend. Cette instruction remplace la limite historique de §7 qui demandait d'attendre avant toute implémentation et ne transforme pas une recommandation en approbation de cible ou d'architecture.

**Limites :** aucun déploiement en production n'est autorisé par cette instruction actuelle. La priorité de recherche est de déterminer le problème réel, les profils qui le rencontrent, la solution/alternative la plus utile, la cible et le modèle d'exploitation/stack adaptés. L'autorisation de poursuivre le travail par sprint ne vaut pas autorisation de traiter des données réelles, d'accéder à un système client/tiers, de dépenser, d'exposer un service ou de lancer une opération de service hors de son mandat précis. Les exigences de preuve, de tests par niveau, de sécurité, de revue et de retour arrière restent applicables.

### Recherche déclenchée par un point bloqué

Ne pas laisser une condition non satisfaite sans action d'étude. Pour chaque point qui bloque un livrable ou une décision, reformuler la question, préciser les personnes/risques touchés, chercher en priorité les sources publiques primaires au Bénin puis en Afrique de l'Ouest (CEDEAO/UEMOA/pays concernés), comparer solutions, alternatives et contraintes, qualifier les limites et données manquantes, proposer un chemin vérifiable et réversible, puis noter l'autorisation ou l'arbitrage humain nécessaire. Ne jamais combler un manque par un chiffre, une conformité, une configuration ou une décision inventés. Si l'accès terrain est impossible, poursuivre l'analyse documentaire et définir la preuve à obtenir plus tard.

### Format obligatoire des bilans de livraison

À chaque compte rendu, dresser un inventaire explicite des fichiers **modifiés, créés et supprimés**, avec chemin exact, raison du changement et synthèse de ce qui a été ajouté/retiré ou corrigé. Préciser les vérifications effectuées, leur niveau (lecture documentaire, liens, test unitaire/intégration/poste/navigateur/CI, etc.), les limites, le commit/push et les commandes PowerShell complètes pour récupérer/intégrer le travail et exécuter les tests locaux pertinents. N'omettre aucun fichier de documentation au motif qu'il s'agit seulement de documentation. Ne pas supprimer de fichier sans justification et autorisation adaptées.


## 9. Instruction du porteur — Phase 6 : autonomie et arbitrage (2026-11-03)

L’autonomie technique est importante dans tout périmètre expressément approuvé : corrections de bugs, tests, refactoring justifié, qualité, documentation, configurations, sécurité circonscrite, architecture justifiée, simplification, résolution de blocages, dépendances évaluées, recherche, choix techniques raisonnables et procédures peuvent être décidés et réalisés sans demandes d’autorisation répétitives. Justifier les décisions importantes et vérifier les changements.

Consulter le porteur/directeur si plusieurs options stratégiques sont réelles ou les recherches mitigées; si la décision change significativement la vision, la cible ou le périmètre; si elle entraîne dépense importante, risque majeur ou conséquence irréversible; si elle requiert une autorisation humaine/institutionnelle; si la légitimité/cadre d’un traitement de données sensibles est incertain; ou si l’arbitrage est nécessaire pour retenir raisonnablement une recommandation. Poursuivre en parallèle les travaux indépendants et réversibles, sans contourner l’autorisation manquante.

Toute demande d’arbitrage respecte obligatoirement le format **PROBLÈME, CONTEXTE, RECHERCHES, RECOMMANDATION PRINCIPALE, POURQUOI, AVANTAGES, LIMITES, ALTERNATIVES, CONSÉQUENCES, PLAN D’EXÉCUTION, DÉCISION ATTENDUE**. Si la recommandation est mitigée ou les options équivalentes, exposer les compromis franchement et demander l’arbitrage; sinon recommander clairement l’option la mieux étayée et avancer lorsqu’elle est dans le périmètre autorisé. Une approbation de phase/recommandation ne vaut pas autorisation distincte de production, accès tiers, données réelles, dépense ou action irréversible.

Le protocole détaillé et son registre de traçabilité figurent dans [Phase 6 — Mode d’autonomie et d’arbitrage](../01-DISCOVERY/PHASE-6-MODE-AUTONOMIE-ARBITRAGE.md).

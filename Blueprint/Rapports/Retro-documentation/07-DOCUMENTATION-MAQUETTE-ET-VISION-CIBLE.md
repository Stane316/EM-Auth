# 07 — Maquette, état de la vision cible et réalité applicative

## Conclusion essentielle

`code.html` est une **maquette interactive autonome**, pas l’interface de l’application Express du dépôt. Ses 22 vues et leurs adresses `/demo/...` ne sont pas des routes de `app/`; plusieurs boutons n’agissent que sur un état JavaScript local, dont des actions explicitement dites « simulées ». Les seules correspondances avec le code du laboratoire sont partielles, par exemple le flux OIDC BFF, la ressource `/api/notes`, ou la cérémonie WebAuthn S05, qui sont des composants distincts de la maquette.

Le document de mapping lié ci-dessous donne, pour chacune des 22 vues, l’événement simulé, l’exigence candidate affichée, les routes/modules réellement trouvés ou absents, la preuve disponible et une phrase sûre pour une présentation.

## Provenance de la maquette et méthode

La pièce a été examinée à l’emplacement temporaire hors dépôt `/tmp/arena-coding-uploads/code.html`. Empreinte SHA-256 observée : `c743333a555052b827947744fdb99657a04662cd4eb0af499c3943018ab120b9`; taille 101 460 octets, 1 784 lignes. Elle n’est pas suivie par Git : aucune révision/branche ne peut être donnée comme provenance Git. La source porte elle-même un bandeau « Démonstration frontend autonome », données/sessions/événements synthétiques et « aucun jeton ni crypto opérationnelle ».

L’analyse a été statique : identifiants E01–E13/A01–A09, commentaires/fonctions de rendu, gestionnaires `onclick`, état initial et catalogue/matrice HTML comparés aux routes/modules et preuves du checkout. **Aucun test navigateur de cette maquette, aucune démonstration live et aucune route `/demo/...` n’ont été exécutés.** Tailwind, Lucide et polices chargés depuis CDN introduisent en outre une dépendance réseau de présentation.

Les REQ-13/Mxx intégrés au HTML renvoient aux propositions P12/P13; P13 indique que les 36 REQ sont des MUST candidats non approuvés et que les tests T13 sont tous `NON EXÉCUTÉS`. Leur présence dans une maquette n’est ni une approbation métier ni une preuve de conformité.

## Mapping écran par écran

**Voir le livrable détaillé :** [Mapping des 22 vues — comportement, exigence, code, preuve et formulation sûre](07-MAPPING-22-VUES-MAQUETTE.md).

Repères synthétiques :

- **A01, A02, E01** : qualification, mandat et invitation conceptuels — aucun outil applicatif de gestion de périmètre/mandats/invitations client n’est identifié.
- **A08** : le bouton de maquette simule l’enrôlement. Le laboratoire S05 a une vraie route/cérémonie distincte; une capture d’enrôlement virtuel `ENROL_OK`, UV vraie est archivée. Cela ne valide pas la vue elle-même ni un authentificateur physique.
- **E02–E06/E09** : quelques thèmes existent dans le BFF ou le laboratoire MFA, mais les pages et interactions de la maquette ne leur sont pas reliées. Un succès de route/test ne prouve pas une parité de vue.
- **E07/A03/E08/A05** : les parcours de support/journal S05 existent dans le laboratoire avec comptes/roles synthétiques. La sélection de rôles n’établit pas deux contrôleurs humains indépendants ni un canal de support réel.
- **A04/E10/E11** : S06 n’a pas d’implémentation de cycle de vie ni de mesure réelle; le précheck est `BLOCKED`. Les confirmations, délais et états de cibles préremplis dans la maquette ne sont pas des résultats.
- **E12/E13/A06/A07/A09** : compte à rebours, indisponibilité globale, sauvegarde/restauration, export et accès d’urgence ne sont pas démontrés comme capacités de l’application par les preuves consultées.

## Ce qui existe dans le laboratoire — sans assimilation à la maquette

- **BFF/Express** : [`app/server.mjs`](../../../app/server.mjs) expose notamment `/`, `/auth/login`, `/auth/callback`, `/auth/logout`, `/api/csrf`, `/api/notes`. Les jetons restent côté serveur; la session est en mémoire et la ressource est fictive. Le rapport S04 du poste utilisateur déclare une connexion Keycloak de labo et un accès à `/api/notes`; la sandbox a un résultat séparé, 20 PASS et deux intégrations bloquées.
- **MFA/récupération S05** : [`app/lab/s05-lab.mjs`](../../../app/lab/s05-lab.mjs) expose des routes `/lab/...` pour cérémonie WebAuthn, action sensible et support. L’enrôlement virtuel est capturé; action sensible positive et refus OTP seul en navigateur restent à capturer. Les rôles de support sont explicitement simulés.
- **Cycle de vie S06** : `app/lib/lifecycle/` absent au précheck. Aucune suspension/retrait/révocation multi-cible ou mesure t0–t4 n’est rapportée comme effectuée; S06.4 `BLOCKED`.
- **Interface cible** : les écrans existants du laboratoire sont Express/HTML SSR, pas l’application React/Vite envisagée dans les documents de vision. Les fichiers d’interface ne rendent pas la maquette `code.html` disponible via une route produit.

Les comptes de tests et preuves précises, avec provenance et limites, sont dans les fiches [S04](04-DOCUMENTATION-SPRINT-04.md), [S05](05-DOCUMENTATION-SPRINT-05.md) et [S06](06-DOCUMENTATION-SPRINT-06.md), ainsi que dans la [matrice de preuves](../Audit-retrospectif/12-REFERENCES-ET-PREUVES-PHASE-1.md).

## Vision cible et conditions de passage

Le cahier P12 envisage un service B2B étroit et vérifiable : une organisation et une application cible au départ, en gardant les alternatives (renforcer l’existant, passerelle, service dédié ou statu quo). C’est une **proposition de recherche**, non un client, périmètre, protocole, budget ou architecture approuvés. La feuille de route formelle et son statut sont exposés en [08 — État et matrice roadmap/exigences](08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md).

Avant de présenter une vue comme une fonctionnalité livrée, il faudrait, au minimum :

1. décider le périmètre et les rôles avec l’autorité concernée; associer des exigences approuvées;
2. implémenter un parcours et ses états côté serveur/API, pas uniquement une vue statique;
3. prouver les cas positifs et négatifs dans l’environnement visé avec identifiants de build, versions, tests et captures traçables;
4. vérifier l’accessibilité et l’expérience de récupération sans retirer un contrôle de sécurité;
5. vérifier les dépendances, opérateurs, reprise, journaux, engagements et autorisations avant un pilote;
6. conserver les statuts `CONÇU`, `IMPLÉMENTÉ`, `TESTÉ`, `BLOCKED`, `NON EXÉCUTÉ` et `FUTUR` distincts.

Aucun de ces critères ne transforme automatiquement les vues de maquette en interface cible, et aucune validation live n’est autorisée par la présente rétrospective.

## Sources

- Source de maquette hors dépôt : `code.html` et empreinte ci-dessus; la copie n’est pas committée.
- Code applicatif : `app/server.mjs`, `app/lab/s05-lab.mjs`, `app/lib/`.
- Exigences proposées : [MVP P12](../../Documentation/04-PRODUCT-SPECIFICATION/MVP_SCOPE.md), [exigences P13](../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [traçabilité P13](../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md).
- Preuves ciblées : [S04 poste](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-REEL-POSTE.txt), [S04 sandbox](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt), [S05.8](../../Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md), [S06.4](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt).

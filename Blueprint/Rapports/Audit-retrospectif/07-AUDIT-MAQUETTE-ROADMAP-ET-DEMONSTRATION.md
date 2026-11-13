# 07 — Audit de la maquette, de la roadmap et du guide de démonstration

## 1. Maquette HTML : distinction correcte, cartographie insuffisante

### Sources indépendantes observées

`/tmp/arena-coding-uploads/code.html` est hors Git et mesure 101 460 octets / 1 784 lignes comptées par `wc -l` (la fiche 07 annonce 1 785; différence d’un retour final de ligne, à ne pas dramatiser). Le HTML possède 22 fonctions de rendu par vue, plus `renderCurrentView()` (23 fonctions `render*` au total); 22 IDs E01–E13 et A01–A09 sont énumérés. Il charge Tailwind depuis `cdn.tailwindcss.com`, Lucide depuis `unpkg.com` et des polices Google, donc style/icônes dépendent d’accès réseau. L’UI affiche « Rôle simulé », les fonctions `setPersona`, `initialSimState`, `resetSimulationState` et des actions libellées « Succès simulé »/« Simuler une panne cible » sont présentes (HTML lignes 103, 137–141, 427–484, 1020–1023, 1470–1473, 1770). Cela confirme que les changements de persona/états d’écran ne sont pas des authentifications ou révocations de backend.

Comparaison technique indépendante : l’app réelle du dépôt est `app/server.mjs` (Express SSR), `app/lab/s05-lab.mjs` et modules `app/lib/*`; pas de React/Vite. Le commit `6ba12dd` introduit le BFF; `6a9f913` ajoute les écrans HTML serveur du labo. Aucune page du fichier HTML ne constitue en soi une route ou un résultat du BFF.

### Évaluation de l’ancien document 07

Points corrects : déclare maquette autonome; identifie données/états simulés, CDN et aucune validation navigateur dans l’audit; distingue UI cible React/Vite de pages SSR; ne prétend pas que les vues sont livrées.

Insuffisances : le tableau contient sept catégories métier seulement (connexion, ressources, enrôlement, action sensible, récupération, sessions/retrait, admin/audit). Il ne relie pas chaque vue E01–E13/A01–A09 à un module/route/preuve/statut; n’explique pas les transitions, les handlers de simulation, la vue A09 urgence, le bouton de confirmation des cibles ou les usages d’alerte; ne détaille ni le catalogue ni la matrice visibles dans la maquette. La source n’est pas versionnée dans Git et son empreinte n’est pas consignée dans 07.

**Verdict maquette : Partiellement conforme — utile pour éviter une confusion majeure, insuffisant pour l’audit écran-par-écran exigé.** Priorité P1 pour mapping de vues/états; P2 pour inventaire des interactions/accessibilité.

## 2. Roadmap et état après S06

### Références d’origine

- `Blueprint/Documentation/10-ROADMAP/ROADMAP.md` définit les phases/sprints et leurs dépendances, avec statuts historiques `PROPOSED` dans des documents de recherche.
- `Blueprint/Sprints/Sprint-06/README.md` décrit objectifs S06.1–06.5, ten tests candidats S06-T01–T10 et conditions cumulatives avant essais réels.
- Les livrables S06.3–S06.5 et le code attestent un état actuel limité : tests-first présents, modules S06 absents, opérations réelles `BLOCKED`, aucune mesure t0–t4. Le rapport technique antérieur (p. 7–10) indiquait S06 non commencé à sa date, avant les artefacts futurs datés 09–12 novembre.

### Évaluation de l’ancien document 08

Le document 08 respecte plusieurs principes : il donne l’état par composant, évite le pourcentage global, décrit une roadmap comme conditionnelle et impose des gates sur preuves, autorisations, CI, résilience et intégration cliente. Il est cohérent avec l’absence de lifecycle S06 et ne revendique pas de pilote.

Lacunes : la roadmap en phases A–G n’est pas une transposition traçable des 12 sprints v3; certains sujets (réconciliation de provenance, captures WebAuthn manquantes) sont justifiés par les pièces de reprise mais leur ordre de priorité n’est pas explicitement adopté par le décideur. Les critères de sortie restent génériques et peu reliés aux REQ/T13/risques, aux responsables ou estimations du plan initial. Les dates sont volontairement absentes, ce qui est prudent; il faut aussi qualifier que certains statuts documentaires arrivent de commits futur-datés vis-à-vis de la session.

**Verdict roadmap : Partiellement conforme (prudente, mais traçabilité/alignement par exigence insuffisants).** P1 pour lier chaque phase aux sprints et critères d’origine; P2 pour expliciter les dépendances et arbitrages non décidés.

## 3. Guide de démonstration et présentation

### Exactitude et honnêteté

Le document 09 répond correctement à plusieurs questions du directeur : problème, architecture en termes généraux, OIDC, MFA et réserves, S06, CI, roadmap. Il interdit explicitement de vendre le labo comme produit/pilote, recommande d’utiliser les captures plutôt que de relancer une cérémonie sans prérequis et prévient que double rôle simulé n’est pas double contrôle humain.

Ces précautions rendent la **présentation orale** raisonnablement honnête. Elles ne suffisent pas à rendre les actions proposées démontrables de manière reproductible. La fiche 09 n’inclut pas : commande vérifiée de lancement/test, URL exacte pour chaque écran, compte fictif/role à utiliser, résultat/attente à l’écran, piège/rollback, capture référencée à chaque étape, procédure de découverte/health, commande d’arrêt non destructif ou scénario de repli chronométré. Les commandes ne sont pas mentionnées, et aucune commande de démo n’a été testée dans ce guide.

Le rapport technique cite 25 routes; l’index de code permet d’établir les chemins de labo, mais le document 09 n’en donne pas. Les prérequis sont seulement des conditions (autorisation, Docker, dépendances, comptes) sans procédure de vérification actionnable. Le fait que `app/node_modules` était absent et Docker non installé dans la sandbox d’audit rend encore plus important de séparer un script de démo « poste » des preuves statiques.

### Préparation aux questions

| Question de directeur | Présence dans le guide 09 | Suffisance |
|---|---|---|
| Quel problème résout EM Auth? | Message d’ouverture, cadrage v3. | Assez pour introduction, pas d’exemple métier/client (client inconnu). |
| Comment fonctionne la solution? | BFF→Keycloak→API, table de démo. | Vue d’ensemble; pas de séquence ou schéma détaillé dans le guide lui-même. |
| Pourquoi cette architecture/technologie? | Partiellement dans 00/04. | Pas de comparaison de décisions ou coûts/alternatives. |
| Qu’est-ce qui a été réalisé? | Résumé S04/S05 et tests. | Oui au niveau de synthèse; provenance pas assez reliée au commit. |
| Fonctionnalités réellement opérationnelles? | Réponses OIDC/MFA précises et réserves S06. | Globalement oui, sur portée fictive; ajouter conditions et preuves exactes. |
| Limites et difficultés? | Session en mémoire, WebAuthn, récupération simulée, CI, S06. | Oui, mais les incidents PG18/T-10 et faux rouge S04 sont omis de cette trame. |
| Que reste-t-il / prochaines étapes? | S06, CI, résilience, MVP, pilote. | Oui comme proposition; dépendances sont peu reliées au plan/REQ. |
| Démonstration reproductible? | Pas de commande ni déroulé écran par écran. | **Non.** |

**Verdict démo :** Conforme pour un discours prudent, **non conforme comme guide d’exécution**. Correction P1 attendue avant utilisation comme runbook; démo live uniquement après mandat et validation technique distincte.

## 4. Matrice cible de correction à proposer après feu vert

Pour chacune des 22 vues de `code.html`, construire une ligne : ID/vue/titre → actions visibles → état simulation (fonction JS) → exigence/module mentionné par HTML → endpoint ou absence dans `app/` → preuve indépendante → statut prévu/conçu/implémenté/partiel/simulé/futur → risque de présenter à tort → phrase de démonstration autorisée. Pour la démo, garder un scénario statique au niveau des preuves déjà capturées jusqu’à disponibilité du banc autorisé; ne pas fabriquer de sorties de commande.

# 09 — Plan de remédiation priorisé

**Statut : proposition seulement.** Aucun des changements ci-dessous n’a été apporté aux documents de rétro-documentation existants. Leur exécution nécessite le feu vert de l’utilisateur. Les anomalies P0 exigent d’abord une décision/source humaine; un rédacteur ne peut pas inventer une chronologie ou une relation de branches.

## P0 — À résoudre avant de déclarer la documentation historique fiable

| ID | Document/section | Problème et preuve | Action proposée | Dépendances |
|---|---|---|---|---|
| R-01 / A-01 | `00 §3`, fiches 05–06, README audit | Des commits/livrables sont datés du 4–12 novembre 2026 alors que date session 03-11; S06 precheck/bilan incluent l’incohérence. | Demander au propriétaire des pièces une réconciliation explicite : date réelle de référence, fuseau, horodatages, contexte de dépôt/import. Tant qu’aucune réponse, ajouter une note uniforme « dates déclarées, occurrence calendaire non vérifiée » aux tableaux chronologiques. Ne pas modifier les preuves sources. | Réponse humaine; hash/version des artefacts concernés. |
| R-02 / A-02 | `00 §4`, `08-ETAT`, index | Pas de merge-base Git entre `origin/main` (a80a478) et branche de travail (219b91a); zéro merge dans lignée observée. | Confirmer quelle ref constitue le main historique attendu et si le graphe est volontaire. Documenter l’ascendance réelle; ne lancer ni merge, ni rebase, ni reset, ni push dans le cadre documentaire. | Confirmation du propriétaire/forgerie; refs correctes. |
| R-03 | Toutes dates/stats de commits dans 03/08 | Rapport au 08-11 déclare 47 commits; remote courant a 54 commits inclusifs et 53 au-delà du HEAD local. | Créer une référence d’état Git datée (HEAD, SHA de remote, refs examinées, méthode de comptage) et préciser à quel snapshot s’applique chaque nombre. | R-01/R-02 pour la date et le graphe. |

## P1 — Compléments nécessaires à la traçabilité et à la démonstration

| ID | Document/section | Problème constaté | Contenu précis à ajouter | Sources / dépendances |
|---|---|---|---|---|
| R-04 / A-03 | 01–06 | Les fiches sont des synthèses, pas une couverture des activités de chaque sous-sprint. | Une sous-section par SS original : objectif, critères/portes, ordre des actions, résultat initial, correction, résultat final, preuve par environnement, non exécuté/inconnu, transmission. Ajouter les tableaux de [02](02-AUDIT-SOURCES-ET-SOUS-SPRINTS.md). Ne pas recopier tout le texte des prompts; extraire les faits distinctifs. | Tous `README`, `PROMPTS`, `SS-*`, livrables/journaux. Résoudre dates P0 lorsqu’elles affectent la chronologie. |
| R-05 / A-04, A-09 | 01–09, surtout 03–06 | Pas de mapping commit-diff pour les changements majeurs. | Pour chaque phase, inclure short SHA, date déclarée, auteurs, chemins touchés, changement vérifié et preuve. Insérer les corrections `de13830`, `0c70f2f`, `e055b02`, `8a0198b`, `6a9f913`, `9dddcf9`, `1345656`, `375e32e`, `6500f6f`, `af10712`. Clarifier explicitement code S05 `mfa/lifecycle` vs S06 `lib/lifecycle`. | Analyse Git de 03; branche/provenance P0 clarifiées ou dates qualifiées. |
| R-06 | 01–06, rubriques en fin de chaque fiche | Deux rubriques pédagogiques prévues sont absentes. | Ajouter **« Ce que je peux dire au directeur »** (3–5 phrases, non technique et sans promesse) et **« Ce que je dois absolument comprendre »** (concepts, point de code/test/preuve et questions de maîtrise) à chacune des six fiches; éviter la répétition mot pour mot du résumé. | R-04 et l’audit pédagogique 05. |
| R-07 / A-06 | 07 §correspondance | 7 catégories ne rendent pas compte des 22 vues du HTML. | Établir un tableau pour chacune E01–E13/A01–A09, actions/événements et simulation JS, exigence citée, code/route réellement existant ou absence, preuve, statut, limite et phrase de démo sûre. Ajouter SHA-256 de `code.html` et noter que la pièce est hors Git. | Inspection statique actualisée; mapping code/tests; pas de test browser affirmé sans résultat. |
| R-08 / A-07 | 09 et support de présentation | Guide oral honnête, mais procédure de démo non reproductible. | Après autorisation, rédiger runbook séparé : prérequis vérifiables, versions, commandes exactes issues de `bench/README.md` et `app/README.md`, URL/route et compte fictif, résultats attendus, critères d’arrêt, conservation/arrêt non destructif, captures référencées et plan de repli statique. Annoter chaque action `TESTÉE` ou `NON TESTÉE`; pas d’opération S06. | Mandat/poste et démo à valider avant d’affirmer commandes/testés; environnement n’est pas disponible actuellement. |
| R-09 | 08 et 01 §synthèse | Roadmap en phases pas de lien explicite aux douze sprints/REQ/T13/portes et sources. | Ajouter colonne source/REQ/prérequis, livrable observable, statut approuvé/proposé, décideur/dépendance non renseigné comme `INCONNU`; maintenir les dates nulles tant qu’elles ne sont pas autorisées. | Cahier v3, `ROADMAP.md`, README de chaque sprint et matrice d’exigences. |

## P2 — Approfondissement technique, cohérence et pédagogie

| ID | Document/section | Problème | Correction proposée | Sources |
|---|---|---|---|---|
| R-10 / A-08 | 00 et 03–06 | Noms de technologies souvent listés avec rôle général, sans installation/intégration réelle ou séquence. | Ajouter mini-fiches didactiques (problème, raison sourcée/« choix documenté mais motif inconnu », version, config, module/fonction, entrée-sortie, test et limite) pour Node/ESM, Express, openid-client, Keycloak, PostgreSQL/Compose, cookies/CSRF, SimpleWebAuthn et CI. Pas de justification inventée lorsque non consignée. | Code, `package*.json`, README bench/app, commits et docs de choix. |
| R-11 / A-10 | 00/05/07 | Risque de faire assimiler WebAuthn à biométrie serveur. | Expliquer que la vérification utilisateur est réalisée par authentificateur; aucune donnée biométrique brute n’est requise/visible dans l’app d’après les sources consultées; distinguer passkey, vérification locale et validation de signature. | `webauthn-ceremony.mjs`, capture S05.8, limites de la preuve. |
| R-12 | 03–05 | Les corrections successives ne sont pas assez didactiques. | Ajouter une petite chronologie « symptôme → diagnostic → correction → même assertion rejouée » pour PG18, T-10, faux rouge S04 et ordre R5. | Preuves `.txt`, `git show` ci-dessus. |
| R-13 | Tous | Glossaire général ne suffit pas au point d’usage. | Définir les 3–6 termes du sprint localement et illustrer PKCE, CSRF, WebAuthn, refresh token, SLO/RPO/RTO avec exemples fictifs. | Cahier + code; données uniquement fictives. |
| R-14 | README/00 | L’ancienne version des documents n’a pas de manifest de hash et les fichiers sont non suivis au HEAD local. | Lors d’une validation future, joindre manifest d’empreintes/date/snapshot, sans prétendre que le commit est déjà présent ou forcer un état Git. | A-02 et règles de branche/humain. |

## P3 — Finition

| ID | Document | Ajustement | Source |
|---|---|---|---|
| R-15 / A-12 | 07 | Harmoniser « 1 785 lignes » vs `wc -l` 1 784; préciser 22 vues et 22 renderers de vues + dispatcher. | `/tmp/arena-coding-uploads/code.html`. |
| R-16 | Toutes | Harmoniser écriture des statuts `PASS/FAIL/SKIP`, accents/noms de versions, format d’identifiants et renvois par §/commit. | Dictionnaire de statuts de 00; contrôle final. |
| R-17 | README rétro | Ajouter liens vers le dossier d’audit, mais uniquement après accord pour la phase correction (la présente phase conserve les documents intacts). | Audit présent. |
| R-18 / A-13 | Fiches sources S01–S06 | 113 liens relatifs non résolus, surtout vers le sous-arbre historique `EM-AUTH/` absent; documents candidats équivalents existent sous `Blueprint/Documentation/`. | Vérifier l’identité/version de chaque cible puis remplacer les liens uniquement après autorisation. Ne pas substituer le cahier modèle absent par le cahier v3 sans confirmer qu’il s’agit bien de la référence attendue. |
| R-19 / A-14 | `Retro-documentation/01`, `02`, `03`, `08` | Reconstituer la préparation machine à partir de `Audit-reprise/05`, diagnostics, scripts et commits : état initial BLOCKED, RAM/disque/Docker, ajustements de poste, présence PostgreSQL natif et choix 5433. | Décrire les observations et actions par étape, séparer faits de machine et simulation, préciser que mesures poste ne sont pas preuve de prod et résoudre la chronologie avant toute synthèse datée. |

## Ordre recommandé après feu vert

1. **Clarification humaine P0** : dates, refs et sens des branches; consigner les réponses et les inconnues restantes.
2. **Traçabilité source/commit P1** : réviser la matrice des sous-sprints et la chronologie avant la prose afin de ne pas recopier une datation erronée.
3. **Compléter fiches S01–S06 P1** avec les rubriques pédagogiques, les étapes détaillées et les sources.
4. **Compléter les documents 07–09** par mapping 22 vues, roadmap reliée aux objectifs, puis runbook démonstration distinct.
5. **Finitions P2/P3**, vérification indépendante de liens, de références, de nombres et cohérence croisée.
6. **Seconde revue d’audit** avec la même grille et les mêmes statuts; ne déclarer conforme que les éléments vérifiés.

## Estimation de l’ampleur

Ordre de grandeur pour la correction rédactionnelle **après disponibilité des réponses P0** : **environ 20–32 heures de travail documentaire ciblé**, plus **4–8 heures** de relecture croisée, références/empreintes et seconde validation. Cela couvre le développement de 32 entrées de couverture, six fiches sprint plus détaillées et les matrices maquette/roadmap/démo. L’attente d’une réponse sur calendrier/branches n’est pas estimable et peut bloquer une chronologie définitive. Toute nouvelle preuve technique ou démonstration live est hors de cette estimation et nécessite mandat/environnement séparés.

Cette estimation est une planification du chantier de correction, non un relevé d’heures, devis ou demande de dépense.

## Limite de mandat

La présente étape termine l’audit et sa proposition de remédiation. L’utilisateur a approuvé la remédiation et demandé un plan séquentiel préalable, fourni dans [10 — Plan d’implémentation](10-PLAN-IMPLEMENTATION-REMEDIATION.md). À la publication du plan, la réécriture des documents audités n’a pas commencé; aucun changement applicatif ni S07 ne sont autorisés par ce mandat.

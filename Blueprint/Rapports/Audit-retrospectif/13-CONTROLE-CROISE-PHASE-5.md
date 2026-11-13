# 13 — Contrôle croisé et consolidation documentaire — Phase 5

## Portée et méthode

Le contrôle porte sur les **11 fichiers de la série initiale** (`README.md` et les fiches 00–09) ainsi que sur le mapping dédié ajouté en Phase 4. Total réellement contrôlé : **12 fichiers Markdown**. Les dossiers primaires (`Blueprint/Documentation`, `Blueprint/Sprints`, `app/`, `bench/`, `.github/`, `scripts/`) ont été lus en référence mais ne sont pas la série rétrospective à harmoniser.

Le contrôle a combiné :

1. lecture croisée des fiches et du README pour terminologie, dates, versions, résultats, statut et séquence des Phases 1–5;
2. vérification automatique des destinations relatives et ancres internes, puis vérification manuelle des références/candidats historiques consignés dans la matrice 12;
3. comparaison des principales affirmations avec les preuves primaires, leur environnement et leur niveau;
4. inspection de `git status`/diff avant et après les corrections, sans exécuter l’application ni les suites de tests.

Les seules corrections Phase 5 sont éditoriales : `00-GUIDE-GENERAL-ET-FONDATIONS.md`, `README.md`, la matrice d’audit `12-REFERENCES-ET-PREUVES-PHASE-1.md`, et le présent rapport. Aucune fiche primaire de sprint, preuve originale, maquette source, code, configuration, dépendance ou lockfile n’a été modifié.

## Checklist de contrôle interne

| # | Contrôle | Résultat | État / trace |
|---|---|---|---|
| 1 | Inventorier la série et la séquence de lecture | **PASS** | 11 fichiers initiaux + mapping des 22 vues = 12 fichiers contrôlés; index README réconcilié. Séquence rétrospective 00–09 et phases documentaires 1–5 identifiée. |
| 2 | Uniformiser le vocabulaire des statuts | **PASS après correction** | Le lexique commun 00/README distingue conçu, proposé/futur, approuvé, implémenté, partiel, testé/PASS/FAIL, simulé, capturé, déclaré, non exécuté, blocked, inconnu et absent/non implémenté. |
| 3 | Vérifier les dates et leur provenance | **PASS avec réserve ouverte** | Les dates portées sont rapportées, non transformées en chronologie réelle. `00` et les documents S06 disent explicitement que `2026-11-09T12:43:18Z` est incohérent avec la date faisant autorité `2026-11-03` du précheck; la preuve reste à réconcilier. |
| 4 | Vérifier versions et environnements cités | **PASS** | Les références distinctes sont conservées : Node 22.22.3 dans les rejouages sandbox consignés; Node 24.x sur le poste rapporté; Express 5.3.0, `openid-client` 6.8.9, Keycloak 26.8.1 et PostgreSQL 18.6 dans les sources de S03/S04. Déclaré/résolu/installé/exécuté ne sont pas confondus. |
| 5 | Croiser compteurs S03–S06 | **PASS après correction** | S03 17/16 PASS/1 BLOCKED dans le rejeu sandbox; S04 sandbox 20 PASS + 2 intégrations bloquées, preuve poste 22/22 séparée; S05 45 PASS/0 FAIL/6 SKIP et 10/10 HTTP rapportés; S06 garde les compteurs de l’artefact seulement, non validés temporellement. |
| 6 | Vérifier le mapping des 22 vues | **PASS** | 22 IDs distincts sont mappés. Aucun chemin `/demo/...` n’est donné comme route applicative; les analogues et absences sont explicites. Source HTML hors Git, SHA-256 consigné; aucune exécution navigateur de la maquette. |
| 7 | Contrôler la roadmap et les exigences | **PASS avec décisions ouvertes** | La matrice 08 relie S01–S12 aux REQ/Mxx candidates, portes, dépendances, livrables, statut et décideur. Roadmap/P12/P13 restent PROPOSED; T13 NON EXÉCUTÉS; aucune date ou approbation inventée. |
| 8 | Vérifier que chaque démonstration a un niveau de preuve | **PASS avec limite** | Runbook 09 sépare source de code, preuve historique de poste, preuve sandbox et `NON TESTÉ`; voie statique de repli fournie. Aucune validation live n’a été exécutée ou autorisée par Phase 5. |
| 9 | Vérifier les liens relatifs de la série | **PASS** | Vérificateur Python de lecture seule sur les 14 Markdown concernés (12 fichiers rétrospectifs + matrice 12 + présent rapport) : destinations et ancres internes contrôlées, aucun lien cassé; détail ci-dessous. |
| 10 | Vérifier les références historiques et non-équivalences | **PASS — réserves conservées** | La matrice 12 conserve 27 candidats homonymes `INCONNUE`, deux modèles DOCX/PDF `ABSENTE`, une archive voisine `INCONNUE` et les pièces `HORS DÉPÔT`; aucun remplacement implicite n’est accepté. Contrôle des candidats présents/absents reproduit. |
| 11 | S’assurer que les conclusions importantes sont dans la matrice | **PASS après correction** | La matrice 12 couvre maintenant OIDC/BFF, MFA/WebAuthn, récupération/séparation humaine, S06, mapping maquette, statut roadmap/portes et runbook; chaque ligne pointe vers code/livrable/preuve primaire et limite. |
| 12 | S’assurer qu’aucune source primaire n’a été modifiée | **PASS** | Diff Phase 5 limité à `00`, `README`, matrice d’audit 12 et ce rapport. Aucun fichier source de sprint, test, preuve, code/configuration, dépendance ou lockfile modifié. Aucun test, serveur, installation, commande CI ou endpoint lancé. |

### Corrections apportées après le contrôle croisé

- `00` présentait encore les compteurs S06 comme un « rejeu courant » et dans les résultats reproduits, tandis que les fiches 06/08/09 les qualifiaient d’artefact à date incohérente. Le texte les traite maintenant comme des compteurs **inscrits dans l’artefact**, non comme un rejeu confirmé au précheck.
- `00` donnait 1 785 lignes pour la maquette alors que la lecture de la source exacte et le mapping 07 en comptent 1 784. La taille reste 101 460 octets; l’empreinte est référencée au mapping.
- Le statut Git affiché en `00` était le snapshot initial à 219b91a/af10712 et le texte ne décrivait pas les phases 2–4. La section est maintenant explicitement historique puis indique le snapshot Phase 5 `14c0d57`, sans effacer le constat initial.
- Le vocabulaire central ne séparait pas suffisamment `NON EXÉCUTÉ`, `BLOCKED`, `INCONNU`, `PARTIEL` et `ABSENT`. Le guide 00 et le README partagent maintenant des définitions compatibles.
- La matrice 12 a été complétée pour les 22 vues, la roadmap/exigences et le runbook; les questions sans preuve sont laissées ouvertes.

## Vérification des liens et références historiques

### Résultat automatique — liens relatifs de la série

Vérificateur Python de lecture seule exécuté sur 12 fichiers de la série rétrospective (README, guide 00 et fiches 01–09, mapping compris), plus la matrice 12 et le présent rapport :

- Fichiers Markdown contrôlés : **14**.
- Destinations relatives contrôlées : **261**; cible absente : **0**.
- Ancres vers des titres Markdown contrôlées : **7**; ancre non résolue : **0**.
- Contrôle limité aux liens Markdown relatifs; URLs externes sont simplement référencées et ne sont pas déclarées disponibles par ce test.

**Erratum Phase 6 :** le script Phase 5 translitté les accents des titres en ASCII et n’a pas reproduit `github-slugger`; son résultat de 0 ancre cassée était donc incomplet. Le second contrôle a trouvé neuf ancres non compatibles avec `github-slugger@2.0.0`, les a corrigées dans les fiches 01–06, l’audit 08 et la matrice 11, puis a revérifié l’ensemble : voir [second audit Phase 6](14-SECOND-AUDIT-PHASE-6.md). Les nombres ci-dessus restent le relevé de la méthode initiale et ne doivent plus être lus comme validation finale des ancres.

### Références historiques et candidats

La matrice 12 §1 continue de porter le résultat du rapprochement effectué à partir des sources :

- les 27 liens historiques littéraux `EM-AUTH/...` n’ont pas de cible à leur chemin d’origine dans le checkout; leurs candidats homonymes sous `Blueprint/Documentation/` existent mais leur identité/version n’est pas attestée : **27 `INCONNUE`, 0 `CONFIRMÉE`**;
- les deux fichiers modèles `Cahier-des-charges-modele.docx/.pdf` ne sont pas présents : **`ABSENTE`**; le cahier officiel v3 est un document différent, non un remplacement implicite;
- le document d’archive `05-JOURNAL-REVISION-PROMPTS-SPRINTS.md` n’existe pas au chemin cité; un voisin de nom différent existe, équivalence **`INCONNUE`**;
- `code.html`, captures originales et pièces jointes citées demeurent **HORS DÉPÔT** si aucune version Git ne les porte. L’empreinte du `code.html` cartographié identifie les octets examinés, pas leur provenance Git ni l’auteur/calendrier de génération.

Aucune référence ambigüe n’a été silencieusement redirigée vers un fichier homonyme.

## Conclusions importantes et preuve primaire

| Conclusion contrôlée | Preuve primaire de référence | Statut sûr retenu |
|---|---|---|
| BFF OIDC S04 : sandbox et poste sont deux niveaux distincts; intégration poste rapportée 22/22, CI sans succès établi. | `S04-3-PREUVE-TESTS-ROUGE.txt`, `S04-4-PREUVE-INTEGRATION.txt`, `S04-4-PREUVE-REEL-POSTE.txt`, diagnostic CI, `app/server.mjs`, workflow. | Laboratoire testé selon scénario; CI non validée; pas de production. |
| S05 : code et tests logiques/HTTP; enrôlement virtuel capturé; actions navigateur et indépendance humaine restent non démontrées. | `S05-3-PREUVE-TESTS-SANDBOX.txt`, `S05-4-RAPPORT-ESSAIS.md`, `S05-8-LEVEE-BLOCAGE-ENROLEMENT.md`, capture, `app/lab/s05-lab.mjs`. | Partiel/capturé selon scénario; rôles de support simulés. |
| S06 : pas de modules lifecycle ni de mesures; BLOCKED et dates de l’artefact à réconcilier. | `S06-3-PREUVE-ROUGE-INITIAL.txt`, `S06-4-PRECHECK-BLOCKED.txt`, `S06-5-BILAN-RELAIS-PROVISOIRE.md`, absence vérifiée des modules. | Artefact à réconcilier; S06.4 BLOCKED; t0–t4 NON EXÉCUTÉS. |
| Aucune vue `/demo/...` n’est une route du backend; analogues nommés seulement quand code/proof partielle existe. | `code.html` hors Git, SHA dans le mapping 07; `app/server.mjs`, `app/lab/s05-lab.mjs`; [mapping détaillé](../Retro-documentation/07-MAPPING-22-VUES-MAQUETTE.md). | Cartographie statique; UI non testée. |
| Roadmap et 36 REQ/T13 restent proposés, les jalons nécessitent décisions et portes observables. | Roadmap, GOUVERNANCE, P12/P13 `PROPOSED`, exigences/traçabilité et leurs champs de statut. | Plan proposé; exigences candidates; portes à approuver/valider par décideurs nommés. |
| Le runbook de démonstration n’exécute aucune procédure live. | Code et scripts inspectés en lecture seule; preuves référencées par [09](../Retro-documentation/09-GUIDE-DEMONSTRATION-ET-PRESENTATION.md). | Présentation statique; validation live NON TESTÉE, mandat distinct nécessaire. |

Les affirmations auxquelles aucune preuve suffisante n’est attachée sont inscrites au registre de questions ci-dessous, et non comblées par extrapolation.

## Registre des questions non résolues

| ID | Question / inconnue | Pourquoi ouverte / preuve manquante | Décideur ou source à solliciter | État / condition de fermeture |
|---|---|---|---|---|
| Q-01 | Quelle est la chronologie réelle des artefacts datés du 4–12 novembre par rapport à la date de référence du 3 novembre? | Les dates portées coexistent avec la date de session faisant autorité; ordre Git seul ne confirme pas l’heure calendaire réelle. | Propriétaire des artefacts / autorité de session. | **OUVERTE**; réponse/provenance documentée sans réécrire les originaux. |
| Q-02 | L’horodatage de `S06-3-PREUVE-ROUGE-INITIAL.txt` est-il erroné, ou la date de session/precheck doit-elle être expliquée? | Le fichier porte `2026-11-09T12:43:18Z`; le précheck porte la date faisant autorité `2026-11-03` et ne valide pas l’artefact temporellement. | Propriétaire de la preuve / opérateur l’ayant produite. | **OUVERTE**; explication de provenance ou nouveau test-first mandaté et horodaté. Aucun chiffre confirmé avant cela. |
| Q-03 | La roadmap et le périmètre P12/P13 sont-ils approuvés et quelles portes G0–G5 sont effectivement franchies? | Sources explicitement `PROPOSED`; G0 est indiqué non obtenu; activité technique ne vaut pas décision formelle. | Directeur; chaque propriétaire de porte dans GOUVERNANCE. | **OUVERTE**; décision par écrit avec portée et conditions. |
| Q-04 | Quel client, application, propriétaire de service, finalités et organisation seraient visés? | Aucun client/application réelle ou inventaire d’accès client établi. | Directeur et organisation cliente, si identifiée. | **INCONNUE**; ne pas engager intégration/pilote sans mandat. |
| Q-05 | Quels seuils, appareils, politique MFA, accessibilité, SLO/RPO/RTO et critères d’acceptation s’appliquent? | Propositions et paramètres de protocole existent, mais pas d’acceptation métier signée/mesures correspondantes. | Directeur + organisation; opérateur/support à désigner. | **OUVERTE**; critères sourcés, décideur et preuve définis avant essai. |
| Q-06 | Qui fournit réellement deux opérateurs humains indépendants et le support de récupération? | Le laboratoire S05 utilise des rôles simulés; aucune identité/organisation réelle indépendante démontrée. | Directeur/organisation; personnes à nommer sous mandat futur. | **INCONNUE**; ne pas appeler la simulation un double contrôle humain. |
| Q-07 | Quand et sous quel mandat la procédure live du runbook sera-t-elle validée? | Aucune validation live de Phase 4/5; services et dépendances ne sont pas supposés disponibles; le runbook interdit de déduire une autorisation. | Autorité qui délivre le mandat et opérateur de laboratoire. | **NON TESTÉ / EN ATTENTE**; mandat distinct, précheck, cible locale et règles d’arrêt avant toute action. |
| Q-08 | Quand les réserves navigateur S05 (action sensible positive, refus OTP seul) seront-elles capturées? | S05.8 prouve l’enrôlement virtuel seulement; les deux parcours restent à capturer. | Opérateur autorisé, navigateur/authentificateur virtuel. | **NON EXÉCUTÉ**; capture propre par scénario sous mandat futur. |
| Q-09 | L’application S06 sera-t-elle implémentée et mesurée, et quel délai de révocation est acceptable? | Modules lifecycle absents; S06.4 BLOCKED; aucune mesure t0–t4; aucun seuil décidé. | Directeur pour seuil/périmètre; opérateur pour preuve technique. | **FUTUR / INCONNU**; réconciliation de date, implémentation autorisée, mêmes tests et mesures par cible. |
| Q-10 | La CI GitHub a-t-elle été réactivée ou exécutée avec succès depuis le workflow manuel? | Le fichier a `workflow_dispatch`; diagnostic antérieur rapporte facturation avant checkout; aucun succès CI n’est consigné ici. | Administrateur du dépôt/compte Actions. | **INCONNU**; preuve de run et des protections, ne pas extrapoler depuis les tests locaux. |
| Q-11 | Quel est le statut de versions et l’équivalence des 27 références `EM-AUTH/...` historiques? | Candidats homonymes présents mais provenance/version historique manquante. | Propriétaire des archives originales. | **INCONNUE**; comparer des versions/empreintes ou conserver l’absence sans réécriture. |
| Q-12 | Où se trouve la provenance/version officielle de la maquette hors dépôt? | SHA identifie les octets du fichier observé, sans historique Git, auteur certifié ou preuve de génération. | Fournisseur de la pièce / propriétaire du produit. | **HORS DÉPÔT / OUVERT**; joindre une provenance fiable si disponible; ne pas fabriquer un commit d’origine. |
| Q-13 | Quel est le lien exact entre la note de base de branche `219b91a` et les références `main` observées? | Rapport Git observe des historiques/réfs et l’absence de merge-base visible dans le snapshot concerné; le contexte historique n’explique pas la divergence. | Propriétaire du dépôt / mainteneur GitHub. | **NON RÉCONCILIÉ**; conserver graphe, note et snapshot séparément jusqu’à confirmation. |
| Q-14 | Le modèle historique DOCX/PDF et l’archive de journal citée peuvent-ils être retrouvés? | Les deux modèles sont ABSENTS; l’archive a seulement un candidat de nom différent. | Propriétaire des archives. | **ABSENTE / INCONNUE**; aucune substitution par le cahier v3 ou le fichier voisin sans provenance. |

## Attribution du contrôle interne

**Contrôle documentaire attribué à : Assistant Arena — cohérence et navigation, Phase 5.** Cette attribution décrit les vérifications énumérées ci-dessus sur les fichiers et preuves disponibles dans le checkout; elle ne constitue pas une signature ou approbation humaine, une décision du directeur, une approbation des exigences, un audit de sécurité ni une autorisation d’exécution. **Validation du propriétaire du projet : non recueillie dans cette livraison.**

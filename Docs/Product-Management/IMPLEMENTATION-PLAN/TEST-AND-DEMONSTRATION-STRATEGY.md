# Stratégie de tests, preuves et démonstrations

**Statut :** stratégie proposée pour revue, non exécutée comme campagne de test produit. Le contrôle de ce plan a uniquement inventorié les suites et leurs résultats documentés; aucune suite applicative n’a été rejouée ici.

## 1. Baseline des preuves actuellement disponibles

| Niveau | Fait / résultat disponible | Limite et réutilisation |
|---|---|---|
| Tests banc `bench/` | Phase 7 rapporte `npm test` : 17 au total, 16 pass, 0 fail, 1 skip T-10 faute de Docker. | Rapport source historique; pendant ce plan, `bench/node_modules` absent : aucun rejeu. Contrôles de configuration/fixtures ≠ démarrage ou produit. |
| Tests BFF `app/tests` | Phase 7 rapporte `npm test` : 26 au total, 24 pass, 0 fail, 2 skip; contexte local avec doubles/HTTP local. | Aucun Keycloak réel; dépendances absentes maintenant, tests non rejoués dans cette mission. |
| Tests S05 | Phase 7 rapporte 51 tests, 45 pass, 0 fail, 6 skip. | Logique/labo et doubles; navigateur/facteur humain, notification réelle et accessibilité restent distincts; non rejoué ici. |
| Tests S06 | Phase 7 documente un snapshot test-first de 67 tests, 26 pass, 31 fail attendus, 10 skip avant l’implémentation visée; la reconstitution ultérieure dit que les modèles purs sont présents avec tests rapportés 61 pass, 0 fail, 10 skip. | Snapshots/version/commande ne sont pas réconciliés par rejeu de cette mission. Les modèles n’appellent pas IdP/RP; S06.4 réel déclaré BLOCKED. Aucune interprétation unifiée du rouge historique. |
| Suites historiques Windows/navigateur | Captures et journaux S05, tests poste, rapports de sessions sont conservés. | Source et dates rapportées, scénarios de portée limitée et pas toujours contemporains; non rejoués sur le poste utilisateur. |
| CI | Workflow `workflow_dispatch` déclaré dans Phase 7; pas de run CI par ce plan. | PASS local ≠ CI; les limites de facturation/accès et toute activation sont une décision séparée. |
| Nouvelle vérification dans cette mission | Tentatives conditionnelles `npm test`, `npm run test:s05`, `npm run test:s06`, `bench/npm test` vérifiées seulement après détection de `node_modules`. Toutes ont retourné `BLOCKED: .../node_modules absent`; aucune commande de test n’a été lancée. | Aucun paquet installé. Les résultats Phase 7 restent cités comme documents, pas comme preuve courante. |

## 2. Modèle de niveaux de preuve

| Niveau | Environnement / exemple | Peut conclure | Ne peut pas conclure |
|---|---|---|---|
| D0 — inspection documentaire/statique | Source, schéma, routes, manifestes, versions et liens. | Présence, cohérence référentielle ou lacune documentaire. | Comportement d’exécution, qualité ou acceptation produit. |
| T1 — unité / propriétés avec doubles | Fonctions pures, erreurs/refus et modèles lifecycle. | Règles encodées sous les hypothèses du double. | IdP/RP, navigateur, latence, humain ou disponibilité. |
| T2 — service local / HTTP | Process Express et API locale, doubles d’adaptateur isolés. | Frontières HTTP et comportement local couvert. | Service réel ou config client/proxy/exploitation. |
| T3 — intégration synthétique réelle | Keycloak/DB/containers de test et ressources dédiées, après autorisation. | Intégration concrète dans l’environnement/versions déclarés. | Application/client/identités réelles ou SLA; extrapolation à d’autres cibles. |
| T4 — navigateur/appareil/technologie assistive | Parcours UI, WebAuthn, clavier/lecteur d’écran et contexte partagé. | Scénarios/versions/appareils réellement exercés. | Population générale, accessibilité universelle ou authentificateur non testé. |
| T5 — rôle humain / opération | Deux opérateurs distincts, support, incident, restauration, approbation. | Rôle et procédure observés dans l’exercice documenté. | Couverture continue, compétence générale ou disponibilité future. |
| T6 — CI / livraison | Workflow distant, build/artifact, contrôles du commit et triggers. | Seulement le run/commit/config effectivement observé. | Exécution ou qualité de tous les changements futurs. |
| T7 — cible réelle autorisée | Application/IdP/API de test désignés et fenêtre/mandat. | Observation limitée à chaque cible, version et période. | Autres RP/API, totalité des sessions, production, conformité ou résultat global non mesuré. |

## 3. Méthode test-first et verdicts

1. Relier assertion à `AC-USxxx-yy` et à l’observable/cible; vérifier l’AC et les décisions d’autorité sans les modifier.
2. Préparer un environnement valide, les versions et données synthétiques; confirmer qu’un échec initial est **fonctionnel** (comportement manquant) plutôt qu’un crash, service absent ou accès bloqué.
3. Pour un comportement nouveau autorisé, écrire les tests exécutables avant la réalisation. Un refus déjà sûr qui passe reste PASS; ne pas forcer un rouge artificiel.
4. Conserver chaque assertion négative/positive. Après changement, rejouer le même test/config/version; inclure régression, security boundaries et test direct-route pertinent.
5. Si un prérequis manque : BLOCKED; si la cible ne peut être observée : INCONNU; test non lancé : NON EXÉCUTÉ; aucun de ces états n’est FAIL produit ni PASS.
6. Expurger preuve, ne pas conserver mot de passe, jeton, cookie, OTP, clé, donnée personnelle superflue ou capture révélant un secret.
7. Mettre à jour `STORY_STATUS_REGISTER.csv` par AC avec date, version, commande, niveau, lien preuve, verdict et blocage; décision formelle d’acceptation reste séparée.

## 4. Couverture de vérification par implémentation

Les 66 lignes de [`AC-IMPLEMENTATION-CROSSWALK.csv`](AC-IMPLEMENTATION-CROSSWALK.csv) sont la matrice AC→E00/Ixx→Rxx→histoire. Les familles de tests ci-dessous déterminent l’orientation; une fiche Rxx devra choisir des cas précis à partir du guide US existant, et non créer un deuxième registre parallèle.

| Implémentation | Classes minimales de vérification | Démo de sortie proposée | Inconnues bloquantes fréquentes |
|---|---|---|---|
| I01 Identités/admin/audit | collisions identité, invitation expirée/rejouée, ordre valide/invalide, autorisation par rôle, séparation approbateur/opérateur, accès/intégrité des événements, secrets expurgés. | Parcours synthétique d’activation et opération refusée, journal consultable par rôle autorisé. | Source de vérité, autorités, approbateurs réels, audit store/rétention. |
| I02 OIDC/ressource/session | state/nonce/PKCE/redirect/replay/issuer/audience; profil; route direct, mauvais rôle, CSRF, expiration/cookie, logout/rejeu. | Login d’un sujet fictif à travers IdP test puis accès à ressource autorisée et refus d’une route interdite. | IdP/cible absent, profils ou permissions non décidés, session partagée/IdP logout non couvert. |
| I03 MFA/récupération | facteur fort/absent/invalide/ancien; action liée au challenge/sujet; refresh seul; auto-approbation, preuve insuffisante, retrait et notification; alternatives. | Action sensible avec preuve fraîche et refus après perte/expiration; récupération par rôles requis. | Facteur/appareil, politique, preuve indépendante, canal réel et deux personnes. |
| I04 suspension/retrait | ordre, nouvelle connexion vs session existante, token/caches, rôle retiré, probes chaque RP/API, cible silencieuse, réactivation. | Tableau daté par cible et réconciliation de l’état initial. | Mandat, clients test, liste exhaustive des cibles, seuil métier et restauration. |
| I05 demande/accessibilité/poste partagé | champs nécessaires/non nécessaires; rôle demande; clavier/focus/lecteur d’écran; messages français; deuxième utilisateur, cache, back/forward, cookie révoqué. | Démonstration par appareils/parcours réellement disponibles, avec écarts et exclusions. | Responsable de données, UI cible, appareils et utilisateurs assistifs. |
| I06 opérations/continuité | incident/escalade, restauration positive/partielle, traces indépendantes, retrait après snapshot, accès après restore, support, SLI et objectifs. | Exercice isolé t0/tp/tr/tv et écarts/reconciliation; runbook suivi. | Choix persistance, RTO/RPO/BIA, personnels/canaux et autorisation d’exercice. |
| I07 sortie/TCO | mandat/allow-list export, checksum, mapping, omis/non-portable, post-snapshot, tarifs inconnus, comparaison périmètre/horizon identiques. | Artefact de sortie fictif vérifié et comparatif avec postes manquants visibles. | Formats/propriétaire, fournisseurs/devis, conseil, contrat et autorisation. |

## 5. Tests visuels, UX, E2E et opérations

- **Visuel/usabilité :** vérifier écrans/états/erreurs, zoom/clavier, focus, langage, retour arrière et messages de récupération. Captures avant/après annotées sans PII/secrets; liste des navigateurs/versions. Ne pas faire de conformité WCAG générale à partir d’une seule passe manuelle.
- **E2E intégré :** parcourir du sujet synthétique jusqu’à la ressource métier test, y compris refus et session partagée; tirer la preuve des services effectivement démarrés. Éviter l’E2E « tout dans une suite » si une panne rend impossible de classifier la couche.
- **Résilience/ops :** séparée de la fonction de login; aucun arrêt réseau/service, restauration destructrice, rotation de secret, notification ou retrait réel sans mandat, procédure de retour et opérateurs.
- **Sécurité :** tests négatifs des frontières de confiance, secrets/logs, rôles, tokens et rejeu; audit indépendant/pentest éventuel ne sont pas remplacés par les tests internes et exigent mandat/compétence.
- **Performance :** pas de seuil inventé; benchmark après population/capacité/SLO décidés et avec environnement nommé. Aucune performance mesurée dans cette mission.

## 6. Contenu obligatoire d’un dossier de preuve

`AC_ID`, but/scénario, build/commit, configuration/version, environnement/cible, rôle et type de données, préconditions/mandat, commande/étapes exactes, résultat brut expurgé, verdict et justification, niveau T1–T7, dates/heure et horloge si mesure, captures/logs avec chemins, écarts, limites et personne décisionnaire pour acceptation. Lien à un rapport ne remplace pas la pièce de preuve; un PASS par une seule cible ne devient pas global.

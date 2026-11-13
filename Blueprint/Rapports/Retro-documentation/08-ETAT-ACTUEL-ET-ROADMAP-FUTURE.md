# 08 — État actuel et roadmap future

## Photographie vérifiable du prototype

L’état ci-dessous est celui des fichiers consultés dans le workspace, comparés aux blobs de la pointe distante `origin/arena/b6e9d1a0-em-auth` (`af107127bd01a76bf715e562a73772bd86609f84`). Le HEAD local de l’audit était `219b91a1144187fe805148507ae6321127bc6e03`; 154 fichiers non suivis correspondaient au contenu distant sans être suivis par ce HEAD. Ne pas présenter ces deux états Git comme synchronisés.

| Domaine | État constaté | Limite centrale |
|---|---|---|
| Référence et cadrage | Cahier v3 et livrables S01/S02 présents. | Livrables documentaires; plusieurs décisions/portes restent distinctes. |
| Banc | Compose Keycloak 26.8.1 / PostgreSQL 18.6 et fixtures présents. | Services non démarrés dans la sandbox; pas un environnement de production. |
| BFF/OIDC | Express, `openid-client`, flux de laboratoire et preuve poste rapportée. | Sessions en mémoire; connexion/idP de labo. |
| Session/CSRF/autorisation | Modules et tests présents; API de notes synthétique. | Rôle chargé à la connexion; retrait externe instantané non démontré. |
| MFA/récupération | Code S05, tests et preuve d’enrôlement WebAuthn virtuel archivés. | Action sensible et OTP navigateur à capturer; double contrôle humain non démontré. |
| Retrait/révocation S06 | Contrat et tests-first présents. | Modules lifecycle absents; test-first a des rouges fonctionnels; intégration BLOCKED, aucune mesure. |
| Interface cible | Maquette conceptuelle séparée. | Pas d’interface React cible reliée au BFF dans l’état observé. |
| Livraison | Workflow GitHub Actions manuel dans le fichier inspecté. | Pas de CI automatique active ni de contrôles de sécurité de livraison établis. |
| Exploitation | Plans ultérieurs existent. | Sauvegardes, restauration, supervision, SLO, support et pilote non démontrés. |

## Résultats de tests de l’audit

- S04 logique : 20 réussis / 0 échec (les 2 cas d’intégration réelle du bilan n’étaient pas dans ce rejeu).
- S05 : 45 réussis / 0 échec / 6 ignorés sur 51.
- Banc : 16 réussis / 0 échec / 1 ignoré sur 17; Docker manquant bloque la disponibilité réelle.
- S06 : 26 réussis / 31 échecs attendus car le comportement lifecycle manque / 10 ignorés sur 67.

Ces résultats sont ceux des commandes de test de l’audit, pas une exécution CI, ni une revalidation de chaque preuve poste. Ils ne doivent pas être additionnés en un pourcentage global.

## Roadmap conditionnelle

La séquence ci-dessous est une proposition de planification à partir du cahier v3 et des écarts observés; elle n’est ni un nouveau mandat, ni une date approuvée, ni une promesse de livraison.

| Phase | Objectif de sortie observable | Dépendances / porte avant d’avancer |
|---|---|---|
| **A. Stabiliser les preuves** | Réconcilier dates/versions des artefacts; confirmer la branche et l’état source; inventorier l’environnement autorisé. | Revue humaine des divergences chronologiques; état de référence et mandat explicites. |
| **B. Clôturer les réserves S05** | Capturer action sensible positive et refus OTP seul dans le navigateur virtuel; conserver les réserves sur tests physiques et séparation humaine. | Navigateur/environnement contrôlé et opérateur autorisé; ne pas utiliser d’authentificateur réel sans mandat. |
| **C. Réaliser S06** | Implémenter lifecycle selon contrat, puis mesurer C1/C3 séparément et C4 comme conséquence; publier séries t0–t4 et incertitude. | Dépendances installées, services du labo disponibles, horodatage reconcilié, compte dédié vérifié; aucune panne provoquée sans mandat distinct. |
| **D. Renforcer livraison (S07)** | CI automatique avec tests et contrôles de sécurité, preuves de réussite, protections de branche vérifiées. | Résoudre le blocage de facturation/permissions; approbation explicite et secrets maîtrisés. |
| **E. Résilience (S08)** | Sauvegarde chiffrée, surveillance, restauration testée en environnement isolé et critères mesurés. | Architecture de stockage, rétention, clés, RPO/RTO et responsabilité décidés. |
| **F. MVP et intégration (S09)** | UI cible reliée à API, tests intégrés, recette synthétique puis application cliente si autorisée. | Persona et client cible validés, exigences/acceptation, contrat et modèle de données établis. |
| **G. Pilote/exploitation/coûts (S10–S12)** | Plan de pilote, support, exploitation, réversibilité et coût documentés avec autorisations. | Mandat client, financement, responsabilités juridiques, sécurité et critères d’arrêt acceptés. |

## Garde-fous de décision

- Toute porte ou seuil doit avoir un décideur, une valeur approuvée, une source et une date ; sinon garder `À DÉFINIR`.
- Aucun compte réel, secret, donnée réelle, dépense, service externe ou cible non autorisée ne fait partie de la roadmap par défaut.
- Ne pas conclure « prêt au pilote » sur la seule présence de tests unitaires ou d’une maquette.
- Le constat S06 reste `BLOCKED / INCONNU` pour les opérations réelles; le code manquant est un travail à autoriser et réaliser, pas un résultat déjà acquis.
- Les dates des artefacts postérieures au 3 novembre 2026 restent à réconcilier avant leur usage comme jalons calendaires.

## Sources de référence

Cahier v3, matrice S01, addendum S02, bilans S03–S05, contrat et précheck S06, workflow `.github/workflows/ci.yml`, code `app/` et `bench/`. Les liens et qualifications détaillés figurent dans le [guide 00](00-GUIDE-GENERAL-ET-FONDATIONS.md) et les fiches par sprint.

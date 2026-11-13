# 09 — Runbook de présentation et démonstration à niveaux vérifiables

## 0. Règle d’exécution et niveaux de vérification

**Ce runbook n’autorise aucune démonstration live.** La Phase 4 est documentaire; démarrer Docker, installer des dépendances, exécuter des tests, appeler l’IdP, ouvrir une session, créer/modifier des comptes ou produire une panne exige un mandat séparé. Aucun serveur ni test applicatif n’a été lancé dans cette phase.

Codes de statut utilisés ci-dessous :

- **SOURCE VÉRIFIÉE** — fichier/route/commande présent dans le checkout par lecture statique; ne signifie pas qu’un serveur répond.
- **PREUVE ARCHIVÉE — POSTE** — rapport transmis par l’opérateur qui décrit une exécution sur son poste; non rejouée par la sandbox.
- **PREUVE ARCHIVÉE — SANDBOX** — sortie d’une exécution passée dans la sandbox, avec ses limites.
- **NON TESTÉ (cette phase)** — action non exécutée par ce runbook; aucun résultat courant n’est promis.
- **BLOCKED / PRÉREQUIS** — précondition manquante consignée; ce n’est pas un échec fonctionnel.

## 1. Résumé oral d’ouverture (30 secondes)

> « EM AUTH dispose d’un laboratoire d’authentification OIDC et de parcours MFA/récupération fictifs. Certaines règles sont testées par doubles ou par HTTP dans le labo; un rapport distinct du poste utilisateur décrit une connexion Keycloak réussie, et une capture montre un enrôlement WebAuthn avec authentificateur virtuel. Ces résultats ne valident pas toutes les vues de la maquette : ses 22 écrans sont simulés et leurs `/demo/...` ne sont pas des routes applicatives. S06 n’a pas été implémenté/mesuré et reste bloqué. Le projet n’est ni prêt pour la production ni autorisé pour un pilote. »

## 2. Préparation de la présentation statique — voie de repli recommandée

**Voie disponible sans lancer d’application.** Durée indicative de parole seulement, pas une durée de test. Présenter les fichiers/preuves comme documents, avec leurs environnements indiqués.

| Étape | Ouvrir/montrer | Dire explicitement | Niveau / résultat que la pièce autorise |
|---|---|---|---|
| 1 — vision | [07 Maquette](07-DOCUMENTATION-MAQUETTE-ET-VISION-CIBLE.md) puis [mapping des 22 vues](07-MAPPING-22-VUES-MAQUETTE.md) | Les vues et `/demo/...` sont des états frontend simulés; aucun d’eux n’est une route de l’app. | Analyse statique de HTML hors dépôt; navigateur de maquette non testé dans cette phase. |
| 2 — architecture | [S04](04-DOCUMENTATION-SPRINT-04.md), puis les sources `app/server.mjs` et `app/lib/` si une revue de code est utile. | BFF→Keycloak→ressource `/api/notes` fictive; session mémoire; cookie != jeton; les doubles sont séparés de l’intégration. | **POSTE** : rapport S04 fourni par l’utilisateur dit 22/22 PASS, dont T01-reel/T09. **SANDBOX** après implémentation : 20 PASS, 2 SKIP/BLOCKED. Ne pas amalgamer. |
| 3 — parcours MFA | [Capture S05.8](../../Sprints/Sprint-05/Livrables/S05-8-CAPTURE-B0TER-ENROL-OK.png) et [note de preuve](../../Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md). | Capture d’enrôlement de laboratoire avec authentificateur virtuel, `ENROL_OK`, UV obtenue true; action sensible et refus OTP seul navigateur restent à capturer. | **POSTE/PIÈCE FOURNIE** : capture examinée par le rapport; non rejouée dans cette phase; pas d’appareil physique ni de preuve d’identité humaine. |
| 4 — récupération | [S05.4 rapport](../../Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md), en signalant l’essai HTTP et le rôle support simulé. | Les 10 essais HTTP déclarés conformes portent sur un laboratoire et des identités synthétiques; pas de séparation de deux personnes prouvée. | **SANDBOX / RAPPORT ARCHIVÉ**; ce n’est pas une procédure de support réelle. |
| 5 — révocation | [S06 précheck](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt), [fiche 06](06-DOCUMENTATION-SPRINT-06.md). | S06.4 `BLOCKED`; modules lifecycle absents; aucun compte cible, retrait, jeton manipulé ou délai t0–t4 mesuré. | **BLOCKED / NON EXÉCUTÉ**. L’artefact de tests-first a une date portée à réconcilier; ne pas le présenter comme résultat revalidé. |
| 6 — roadmap | [08 état/matrice](08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md) et [roadmap officielle](../../Documentation/10-ROADMAP/ROADMAP.md). | P12/P13 et roadmap sont proposés; exigences, portes et responsables restent à approuver/désigner selon lignes. Aucune date annoncée. | Document de planification, pas mandat ni prévision approuvée. |

### Commandes de consultation de pièces (lecture seule)

Ces commandes ouvrent des fichiers du dépôt et ne démarrent pas l’application. Les chemins sont présents au checkout; la présentation affichée dépend du terminal.

```sh
sed -n '1,220p' Blueprint/Rapports/Retro-documentation/07-MAPPING-22-VUES-MAQUETTE.md
cat Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-REEL-POSTE.txt
cat Blueprint/Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt
cat Blueprint/Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md
cat Blueprint/Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt
```

**Résultat :** lecture de pièces statiques seulement. Ces commandes ne valident ni les routes HTTP, ni la connexion actuelle, ni la fraîcheur des services. La capture image peut être ouverte dans un visualiseur séparément; ne pas modifier l’originale.

## 3. Inventaire des routes et commandes — vérification, pas autorisation

Les routes ci-dessous ont été constatées par lecture du code. **Cette Phase 4 ne les a pas appelées.** Le domaine `localhost` et le code de laboratoire ne constituent pas un mandat d’exécution.

| Élément | Présence connue | Résultat historique disponible | Vérification dans cette phase / conduite sûre |
|---|---|---|---|
| `/auth/login`, `/auth/callback` | **SOURCE VÉRIFIÉE** dans `app/server.mjs`. | Rapport poste S04 indique un flux Code+PKCE réel au Keycloak de labo dans son environnement. La sandbox a testé la logique à doubles. | **NON TESTÉ maintenant.** Ne pas ouvrir l’URL sans mandat distinct et banc autorisé; ne pas annoncer que le service est actuellement démarré. |
| `GET /api/notes` | **SOURCE VÉRIFIÉE**; ressource synthétique protégée par session/rôle. | Le rapport S04 poste décrit l’accès nominal du compte fictif `alice`; les vérifications de rôle ont aussi des résultats à doubles. | **NON TESTÉ maintenant.** Résultat de poste archivé ne garantit pas la réponse du checkout/environnement actuel. |
| `POST /auth/logout`, `GET /api/csrf`, `POST /api/notes` | **SOURCE VÉRIFIÉE**; protection CSRF dans le code. | Tests S04 logiques sur cookie/session/CSRF; aucune revendication de déconnexion globale. | **NON TESTÉ maintenant.** Ne pas simuler un logout ni une mutation sur un serveur vivant. |
| `/lab/enrolement`, `/lab/api/enrolment/options`, `/lab/api/enrolment/verify` | **SOURCE VÉRIFIÉE** dans `app/lab/s05-lab.mjs`. | S05.8 contient une capture réussie d’enrôlement virtuel. | **NON TESTÉ maintenant.** Cérémonie navigateur live requiert une autorisation, un onglet et un authentificateur compatibles. |
| `/lab/action-sensible`, `/lab/api/action/*` | **SOURCE VÉRIFIÉE** pour les routes de laboratoire. | Tests logiques/HTTP rapportés; action positive et refus OTP seul en navigateur restent à capturer. | **NON TESTÉ maintenant.** Ne pas présenter un test HTTP comme preuve navigateur. |
| `/lab/support/ouvrir`, `/lab/support/approuver`, `/lab/journal`, `/lab/facteur/retirer` | **SOURCE VÉRIFIÉE**; laboratoire de récupération et de retrait logique de facteur. | 10/10 essais HTTP rapportés conformes après correction; rôles de support simulés, journal local. | **NON TESTÉ maintenant.** Aucun humain/support réel, notification externe ou retrait multi-cible. |
| `/demo/...` dans le catalogue `code.html` | Chaînes statiques du catalogue de maquette; **aucune route correspondante dans `app/`**. | Aucune preuve d’endpoint; actions frontend modifient des variables de simulation/alertes. | Ne pas naviguer vers ces chemins comme fonctions produit. La voie de repli est le mapping statique, pas l’interaction des boutons. |
| `cd app && node --test --test-reporter=spec` | Commande documentée dans les preuves S04. | Sandbox historique après implémentation : **20 PASS, 0 FAIL, 2 SKIP/BLOCKED**; les deux nécessitent le banc réel. Une preuve de poste séparée rapporte 22/22. | **NON EXÉCUTÉ dans cette phase.** Résultat dépend de l’environnement; ne pas présenter le chiffre de poste comme résultat courant. |
| `node --test "tests-s05/*.test.mjs"` depuis `app/` | Commande documentée dans la preuve de rejeu S05. | Sandbox historique : **45 PASS, 0 FAIL, 6 SKIP** sur 51. Les essais HTTP 10/10 sont dans une autre pièce. | **NON EXÉCUTÉ dans cette phase.** Les six skips et la provenance restent visibles. |
| `node --test "tests-s06/*.test.mjs"` depuis `app/` | Commande inscrite dans l’artefact S06.3. | L’artefact inscrit 67 tests et compteurs, mais sa date portée (`2026-11-09`) est jugée chronologiquement incohérente avec le précheck (`2026-11-03`); les compteurs ne sont pas validés comme preuve temporelle dans la passe. | **NON TESTÉ / À RÉCONCILIER**; ne pas le relancer sous ce runbook et ne pas annoncer ces compteurs comme une validation. |
| `npm ci`, `npm run setup:keycloak`, `npm start`; démarrage Docker Compose | Fichiers/scripts présents; `npm start` lance le BFF local et setup peut créer/configurer des ressources fictives/secrets de labo. | Précheck S06 constate dépendances/services absents dans son environnement; la Phase 4 n’a pas contrôlé ni démarré ces services. | **NON TESTÉ et NON AUTORISÉ ici.** Installation, réseau, génération de secret, création de comptes ou démarrage requièrent mandat distinct, précheck et procédure opérateur approuvée. Aucun résultat attendu ne peut être promis avant cela. |
| CI GitHub Actions | Workflow source présent, `workflow_dispatch` uniquement; déclencheurs push/PR commentés. | Diagnostic S04 rapporte des jobs empêchés par facturation avant checkout; aucune exécution réussie consignée ici. | **NON TESTÉ ici.** Ne pas annoncer CI verte ni déclencher manuellement sans approbation/autorité compte. |

## 4. Porte d’entrée obligatoire avant une future démonstration live

Une exécution live est **hors périmètre de la présente tâche**. Avant tout futur runbook d’exécution, demander et consigner un mandat distinct précisant au minimum :

1. objectif, personne responsable, périmètre et environnement autorisés;
2. services, ports, compte de labo et données fictives exacts; aucune cible client/tiers;
3. versions/dépendances déjà disponibles et politique d’accès réseau; aucun `npm ci` présumé;
4. propriétaire des secrets et mode de chargement hors dépôt; ne jamais les afficher ni les coller dans le navigateur;
5. opérations permises/interdites, règles d’arrêt, arrêt non destructif et traitement du volume;
6. capture des versions, commandes, heure déclarée, sortie expurgée et niveau de preuve, avec distinction poste/sandbox/CI;
7. autorisation séparée pour toute panne, suppression, modification d’identité réelle ou sortie de localhost.

Tant que cette porte n’est pas satisfaite, la procédure live est **BLOCKED / NON TESTÉE**; ne pas fournir un faux résultat attendu. Un guide de déblocage S06 n’est pas une autorisation.

## 5. Questions fréquentes : réponses circonscrites

**La maquette est-elle un produit fonctionnel ?** Non. Elle est un HTML autonome et simulé hors Git; les chemins `/demo/...` ne sont pas les routes applicatives.

**La connexion a-t-elle fonctionné ?** Le rapport transmis du poste utilisateur affirme que oui pour le flux nominal Keycloak de labo. La sandbox a un rapport distinct sur la logique; aucun test live n’a lieu dans ce runbook.

**Le MFA est-il démontré ?** Une capture établit un enrôlement WebAuthn virtuel précis avec UV obtenue. Elle ne prouve pas l’action sensible dans le navigateur, un appareil physique, la séparation humaine, une certification ni la production.

**La révocation fonctionne-t-elle ?** Non établi : S06 est `BLOCKED`, aucun module lifecycle n’est présent dans l’état observé et aucune mesure t0–t4 n’est produite.

**Quand le pilote aura-t-il lieu ?** Aucune date n’est approuvée. Client, autorisations, seuils, exploitation et portes de gouvernance restent à établir.

## 6. Formule de clôture sûre

> « Nous pouvons montrer aujourd’hui les preuves archivées et leurs limites, et parcourir statiquement la vision. Nous ne faisons pas de démonstration live avec ce runbook. Les prochaines étapes restent conditionnelles aux décisions, portes, environnement et preuves listés dans la matrice roadmap. »

## Sources

[Mapping de maquette](07-MAPPING-22-VUES-MAQUETTE.md) · [état/roadmap](08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md) · [preuves S04](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-INTEGRATION.txt) et [preuve poste](../../Sprints/Sprint-04/Livrables/S04-4-PREUVE-REEL-POSTE.txt) · [preuves S05](../../Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md) et [capture S05.8](../../Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md) · [précheck S06](../../Sprints/Sprint-06/Livrables-S06-4-5/S06-4-PRECHECK-BLOCKED.txt) · [workflow CI](../../../.github/workflows/ci.yml).

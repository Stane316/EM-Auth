# SS-02.1 — Contraintes et ressources réelles (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 02.1 — Contraintes et ressources
**Rédaction :** agent Arena (exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** inventaire documentaire exécuté ; aucune collecte auprès d'un tiers, aucun diagnostic sur poste utilisateur, aucune installation ni test produit.
**Mandat :** instruction utilisateur du 04-11-2026 (validation du paquet S01 + prompts 02.1→02.4) ; [fiche SS-02-1](../SS-02-1-CONTRAINTES-RESSOURCES.md) ; [README Sprint-02](../README.md).
**Référence active :** [cahier officiel v3](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) ; [directives permanentes](../../../Audit-reprise/00-DIRECTIVES-PROJET.md).

> **Nuance S01 consignée :** l'utilisateur a communiqué « tu as ma validation » le 04-11-2026, validant le paquet documentaire S01 et autorisant la poursuite vers S02. Le tronc commun S02 rappelle que « le Sprint 01 détaillé n'est pas réputé exécuté » : les [livrables S01](../../Sprint-01/Livrables-SS-01/00-INDEX.md) existent et sont utilisés comme entrées, mais les décisions/portes S01 (G1, G2, client, budget, seuils) restent **EN ATTENTE**. Aucune porte n'est franchie implicitement.

---

## 1. Méthode et règles d'état

Chaque élément est qualifié **confirmé** (source datée identifiable), **à vérifier** (information présente mais non validée pour le cas réel) ou **inconnu** (aucune source). Aucune valeur n'est remplie par défaut. La sandbox de l'agent est explicitement distinguée du poste utilisateur. Les estimations de charge ne sont pas des disponibilités.

## 2. Inventaire des informations disponibles

| Élément | Information disponible | Source | Statut | Porte impactée |
|---|---|---|---|---|
| Poste utilisateur (OS/CPU/RAM/disque/virtualisation/navigateur/alimentation/connectivité) | Aucune caractéristique réelle fournie | — | **INCONNU** | G2 (banc), faisabilité locale |
| Sandbox agent (environnement d'exécution, PAS le poste utilisateur) | Debian 12 ; 2 vCPU ; 3,8 GiB RAM ; Node v22.22.3 ; npm 10.9.8 ; Python 3.11.2 ; Docker/Java/psql absents ; git 2.39.5 | Observation lecture seule du 04-11 (§3) | Confirmé (sandbox seulement) | Aucune : ne dimensionne pas le poste réel |
| Sandbox (mention historique) | « ~1,9 Gio RAM, ~21 Gio libres, Node présent, Docker non détecté » | [COUTS_FAISABILITE](../../../Documentation/10-ROADMAP/COUTS_FAISABILITE.md) (28-10) | À vérifier (instantané antérieur différent) | Aucune : environnement agent, pas poste utilisateur |
| Disponibilité étudiante | Hypothèse 8–12 h actives/semaine ; cours 7–13 h ; certains jours 2 h ; samedi variable ; dimanche libre | [ROADMAP](../../../Documentation/10-ROADMAP/ROADMAP.md) ; [README S02](../README.md) | **À vérifier** (hypothèse, non relevé) | Calendrier indicatif |
| Cas / organisation / application | Scénario B = 1 organisation + 1 app web interne (cadre de travail) ; aucun client/application réel identifié | [PDF v3 §5.1](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) ; [STACK_ARCHITECTURE](../../../Documentation/10-ROADMAP/STACK_ARCHITECTURE.md) | Cadre confirmé ; cas réel **INCONNU** | G1, G3 |
| Domaine / sous-domaine / hébergement | Le directeur prévoit de gérer l'hébergement et son coût ; titulaire, région, fournisseur non établis | [DIRECTOR_DECISION_BRIEF](../../../Documentation/09-VALIDATION/DIRECTOR_DECISION_BRIEF.md) | **INCONNU** (prévision ≠ autorisation) | Dépense, exposition, G3 |
| Budget | Aucune enveloppe ; aucune dépense autorisée ; repères de prix non devis | [COUTS_FAISABILITE](../../../Documentation/10-ROADMAP/COUTS_FAISABILITE.md) | **INCONNU** | Achat, G1/G3 |
| Rôles / exploitation / double contrôle | Opérateur, suppléant, responsable traitement, application : non désignés | [GOUVERNANCE D04/D07](../../../Documentation/10-ROADMAP/GOUVERNANCE.md) ; [P18](../../../Documentation/09-VALIDATION/MVP_READINESS_REPORT.md) | **INCONNU** | G2 (exécution), G3 (support) |
| Compétences | Non établies ; stack recommandée suppose compétences Keycloak/Node/React/PostgreSQL | [STACK_ARCHITECTURE](../../../Documentation/10-ROADMAP/STACK_ARCHITECTURE.md) | **INCONNU** | G1 |
| Familles de stack | Validées par le PDF v3 (Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS/Express 5/openid-client 6, React 19/Vite, Debian/Compose/Nginx, Vitest/Playwright) | [PDF v3 §6.1](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) | **Confirmé** (familles) | G1 (versions exactes à vérifier) |
| Correctifs / digests | À fixer à l'implémentation ; avis body-parser 28-10 (CVE-2026-111181, ≥ 2.4.0 ou `inflate:false` temporaire) | [PDF v3 §6.1](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) ; [STACK_ARCHITECTURE](../../../Documentation/10-ROADMAP/STACK_ARCHITECTURE.md) | **À vérifier** | G1, S03/S07 |
| Matériel de test / authentificateurs | Non supposés disponibles ; passkeys/WebAuthn à valider sur appareils réels | [GOUVERNANCE H04](../../../Documentation/10-ROADMAP/GOUVERNANCE.md) | **INCONNU** | G2, S05 |

## 3. Sandbox observée (lecture seule) — distincte du poste utilisateur

Observation du 04-11-2026, strictement en lecture seule (aucune installation, aucun code, aucun PoC) :
- OS : Debian GNU/Linux 12 (bookworm) ; CPU : 2 vCPU ; RAM : 3,8 GiB ; Node v22.22.3 ; npm 10.9.8 ; Python 3.11.2 ; git 2.39.5.
- Absents : Docker, Java, client PostgreSQL (`psql`).

**Cette sandbox est l'environnement d'exécution de l'agent, pas l'ordinateur de l'étudiant ni l'hébergement du directeur.** Elle ne garantit ni persistance ni performance. Le document historique `COUTS_FAISABILITE` (28-10) mentionnait ~1,9 Gio : instantané antérieur différent, sans valeur pour le poste réel. Aucune de ces observations ne permet de conclure sur la faisabilité locale du poste utilisateur, qui reste **INCONNUE**.

## 4. Questionnaire préparé (sans supposer de réponse, sans accès tiers)

| Thème | Question / preuve à obtenir | Si absence de réponse |
|---|---|---|
| Poste réel | OS, CPU, RAM, stockage libre, accès virtualisation, navigateur, alimentation, connectivité ? | Faisabilité locale INCONNUE |
| Temps | Créneaux réalistes, cours, examens, repos, indisponibilités ? | Calendrier indicatif uniquement |
| Cas | Quelle organisation, quelle application, quel propriétaire autorise l'accès ? | Pas de construction cible qualifiée ni pilote |
| Exploitation | Qui exploite, qui remplace, qui approuve une récupération sensible (2 personnes distinctes) ? | Double contrôle/support non démontrés |
| Budget / domaine | Plafond, titulaire du domaine, mode d'approbation des dépenses, région ? | Aucun achat ni exposition |
| Stack / compétences | Compétences réellement disponibles (Keycloak, Node, React, PostgreSQL), contraintes techniques ? | Choix recommandé mais non finalisé |
| Appareils | Quels authentificateurs/appareils partagés/postes sont accessibles pour tests autorisés ? | Compatibilité WebAuthn INCONNUE |

**Aucune réponse collectée dans ce sous-sprint** ; le questionnaire est transmis pour recueil autorisé ultérieur. Aucun diagnostic n'a été lancé sur un poste tiers.

## 5. Cohérence des charges et de la capacité

- **S02 :** 10 h agent + 4 h humain = 14 h (3,5 j théoriques de 4 h) ; ventilation de préparation, non relevé de temps.
- **Roadmap :** 194 A + 92 H = 286 h ; 24–36 semaines hors attentes ; capacité indicative 8–12 h/sem.
- **Cohérence :** 286 h / (8–12 h/sem) ≈ 24–36 semaines : ordre de grandeur cohérent **sous hypothèse** de capacité soutenue, non garantie. Les 14 h de S02 ne s'ajoutent pas automatiquement à un temps déjà consommé inconnu ; aucun « reste précis » n'est annoncé.
- **Capacité réelle :** INCONNUE tant que les créneaux de l'étudiant ne sont pas recueillis. Pas de 7 h/jour supposé ; examens et repos à intégrer.

## 6. Faisabilité de principe (Keycloak / conteneur)

La fiche et `COUTS_FAISABILITE` rappellent que Keycloak recommande une limite d'**au moins 2 Go** pour de petits déploiements conteneurisés. **Ce repère ne dimensionne ni l'ensemble du poste (OS + PostgreSQL + navigateur + build) ni la production.** Seules des mesures autorisées sur le poste réel (ou un serveur de test autorisé) permettraient de conclure. En l'état : faisabilité locale **INCONNUE** ; aucune promesse de capacité. Aucun GPU/abonnement IA/entraînement de modèle n'est requis pour le produit.

## 7. Repères de coûts (non devis, aucune sélection)

Issus de `COUTS_FAISABILITE` (repères vérifiés à la date du document, à revalider) : GitHub Free $0 (2 000 min CI/mois, 500 Mo Packages annoncés) ; GitHub Team $4/utilisateur/mois affiché (sièges inconnus, protections à vérifier) ; Hetzner 6,49 €/mois HT = prix d'appel indicatif d'une offre distincte, **pas un devis** ; Let's Encrypt DV sans frais (domaine/exploitation non gratuits) ; SMS Twilio $0,2985/segment (exemple, **non recommandé** comme MFA résistante au phishing). **Aucun fournisseur sélectionné, aucun budget, aucune conversion de devise supposée.**

## 8. Contrôles réellement réalisés

1. Lecture intégrale des sources : ROADMAP, COUTS_FAISABILITE, GOUVERNANCE, STACK_ARCHITECTURE, README S02, fiche SS-02-1, livrables S01.
2. Observation lecture seule de la sandbox (OS/CPU/RAM/Node/Docker/Java/psql) ; aucune installation ni exécution de code.
3. Qualification source/statut de chaque élément ; aucune valeur sans origine.
4. Vérification de cohérence des charges (14 h S02 ; 286 h roadmap ; capacité indicative).
5. `git status` : aucun fichier préexistant modifié avant création du livrable.

**Aucun test produit exécuté ; aucun accès tiers ; aucune donnée réelle collectée.**

## 9. Réserves et transmission à 02.2

**Réserves :** poste utilisateur, temps réel, cas, budget, rôles, compétences, appareils tous INCONNUS ou à vérifier ; sandbox ≠ poste réel ; repères de prix non devis ; familles de stack validées mais correctifs à vérifier.

**Contraintes transmises à [02.2](SS-02-2-DONNEES-FRONTIERES.md) :**
1. Scénario de travail = 1 organisation + 1 app web interne (cadre PDF), cas réel INCONNU → cartographie logique conditionnelle.
2. Aucune donnée réelle, aucun rôle juridique attribué sans fait ; finalités/bases/rétention/transferts à qualifier.
3. Rôles exploitation/support/double contrôle INCONNUS → responsabilités pressenties, non attribuées.
4. Hébergement/région INCONNUS → pas d'hypothèse de résidence.

**Bilan 02.1 :** inventaire daté et sourcé, questionnaire préparé, sandbox distinguée du poste utilisateur, charges/capacité vérifiées sous hypothèse. Livrable soumis pour revue humaine ; aucune inconnue transformée en réponse fictive.

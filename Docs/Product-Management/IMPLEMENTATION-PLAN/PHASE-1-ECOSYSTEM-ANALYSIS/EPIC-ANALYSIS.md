# Analyse des huit epics

> Analyse Phase 1 du contenu canonique de `PRODUCT_BACKLOG.md`. Les intitulés et objectifs sont reproduits depuis la source; l’analyse est une interprétation, non une modification du backlog. Les propositions ne valent ni arbitrage produit ni autorisation de traitement réel.

## EPIC-01 — Qualification, mandat et identité

**Objectif canonique :** ne protéger et ne gérer que des identités, applications, chemins et opérations dont les responsabilités et l'autorisation sont établies.

**Domaine fonctionnel :** Gouvernance de la cible, autorité sur les opérations, identité individuelle et enrôlement.

**Acteurs :** Décideur/propriétaire d’application; opérateur; approbateur; utilisateur; source d’identité.

**Capacités :** Qualifier la surface (US-001), autoriser une mutation (US-002), rapprocher/enrôler (US-003).

**Dépendances principales :** Constitution du mandat, inventaire des routes/owners, approbations, source d’identité, IdP et invitation.

**Chevauchements et frontières :** US-001 fournit le périmètre à US-002/007/023; US-002 gouverne US-003 et les opérations ultérieures; US-003 préalable aux parcours authentifiés.

**Risques et recommandation de découpage :** US-001 et US-002 sont capacités fondatrices, mais différentes: qualification documentaire vs enforcement d’ordre. US-003 est identité/enrôlement, pas simple sous-tâche de l’IdP. Risque de considérer une cible nommée comme exhaustive ou un ordre technique comme mandat réel; absence de rôle/approbateur établis bloque la mutation.

**Stories couvertes :** [US-001](USER-STORY-ANALYSIS.csv), [US-002](USER-STORY-ANALYSIS.csv), [US-003](USER-STORY-ANALYSIS.csv).

## EPIC-02 — Authentification et accès aux ressources

**Objectif canonique :** fournir un accès protégé par un parcours de connexion adapté et faire appliquer les droits côté ressource.

**Domaine fonctionnel :** Connexion de l’utilisateur et application des décisions d’accès au point de ressource.

**Acteurs :** Utilisateur ordinaire; administrateur; IdP; propriétaire de ressource/API.

**Capacités :** Authentifier selon risque (US-004), MFA forte (US-005), fédérer par OIDC lié à transaction (US-006), autoriser chaque requête côté ressource (US-007).

**Dépendances principales :** EPIC-01 identité/périmètre; choix de profil; IdP/client/redirect; ressource et modèle d’autorisations; session US-008.

**Chevauchements et frontières :** US-004/006 sont complémentaires (politique de connexion et protocole); US-005 partage facteurs avec US-009/010/011; US-007 dépend du périmètre US-001 et porte la décision métier.

**Risques et recommandation de découpage :** Ne pas fondre authentification, fédération et autorisation; les dépendances apparentes US-004↔US-006 doivent être ordonnées par contrats minimaux et non cycliquement. Profil de risque non décidé; IdP/l’application réelle absents; BFF éventuel rend trompeuse l’exigence générique de jeton API; oublier un accès direct compromet l’ensemble.

**Stories couvertes :** [US-004](USER-STORY-ANALYSIS.csv), [US-005](USER-STORY-ANALYSIS.csv), [US-006](USER-STORY-ANALYSIS.csv), [US-007](USER-STORY-ANALYSIS.csv).

## EPIC-03 — Sessions et preuve fraîche

**Objectif canonique :** maîtriser la session locale du RP, les cookies, la CSRF, la déconnexion précise et la fraîcheur des actions.

**Domaine fonctionnel :** Cycle de vie de session locale RP, défense CSRF et assurance fraîche d’action sensible.

**Acteurs :** Utilisateur; RP/BFF; navigateur; IdP; API/ressource.

**Capacités :** Rotation et invalidation locale (US-008); preuve fraîche pour action sensible (US-009).

**Dépendances principales :** EPIC-02 OIDC/session, cookies et politique de fraîcheur; US-005 MFA/action; interface navigateur.

**Chevauchements et frontières :** US-008 soutient US-009 et US-026; logout local distinct du logout IdP/autres RP; fraîcheur issue du facteur/IdP alimente l’autorisation US-007.

**Risques et recommandation de découpage :** Epic cohérent mais AC-US008 rassemble plusieurs mécanismes de session; distinguer fixation, cookie, CSRF, invalidation et portée logout en vérification. Seuils de session et fraîcheur non arbitrés; mocks ne prouvent pas navigateur/IdP; surpromesse de logout fédéré ou stockage local de tokens.

**Stories couvertes :** [US-008](USER-STORY-ANALYSIS.csv), [US-009](USER-STORY-ANALYSIS.csv).

## EPIC-04 — Récupération et accès d'urgence

**Objectif canonique :** permettre une reprise contrôlée sans faciliter l'usurpation ni créer un chemin de contournement.

**Domaine fonctionnel :** Récupérer l’accès et traiter facteur perdu ou panne sans créer de chemin plus faible.

**Acteurs :** Utilisateur bloqué; approbateur distinct; opérateur; administrateur IdP; propriétaire service.

**Capacités :** Récupération double contrôle (US-010), retirer facteur et notifier (US-011), accès d’urgence conditionnel (US-012).

**Dépendances principales :** EPIC-01 identité/ordre; EPIC-02 facteurs; preuve/canal indépendant; journal US-017; analyse de risque et responsables.

**Chevauchements et frontières :** US-011 utilise la récupération US-010 mais le retrait et la notification ont états propres; US-012 n’est applicable qu’après décision de risque; US-018/021 fournissent relais/incidents.

**Risques et recommandation de découpage :** US-010 et 011 peuvent former un workflow mais garder des résultats et responsabilités distincts; US-012 est conditionnelle, pas un MUST implicite. Double compte ne prouve pas double personne; aucune preuve/canal réel; urgence peut devenir backdoor; notification nominale non explicitement couverte.

**Stories couvertes :** [US-010](USER-STORY-ANALYSIS.csv), [US-011](USER-STORY-ANALYSIS.csv), [US-012](USER-STORY-ANALYSIS.csv).

## EPIC-05 — Suspension, retrait, droits et administration

**Objectif canonique :** empêcher les nouvelles connexions, mettre à jour les droits et mesurer le résultat séparément sur chaque cible autorisée.

**Domaine fonctionnel :** Mutation administrative des comptes/rôles, retrait des droits, observation des effets et verdict séparé par cible.

**Acteurs :** Opérateur habilité; approbateur; propriétaire ressource; utilisateur; IdP; moniteur.

**Capacités :** Suspendre compte fictif (US-013), mesurer révocation (US-014), observer droits résiduels (US-015), administrer rôles (US-016).

**Dépendances principales :** EPIC-01 mandat/identité; EPIC-02 autorisation/API; sessions US-008; audit US-017; protocole de mesures et IdP.

**Chevauchements et frontières :** US-013 est une mutation, US-014 agrège les observations, US-015 mesure une fenêtre résiduelle, US-016 gère le modèle de rôle; US-019 encadre l’inconnu.

**Risques et recommandation de découpage :** Ne pas confondre action, délai d’effet, mesure et décision d’autorisation; US-014/015 se chevauchent sur révocation mais leurs sorties sont distinctes. Les cibles labo C1/C3/C4 ne sont pas universelles; seuils/cadence/horloges non décidés; réussite de mesure peut révéler un accès persistant plutôt qu’un contrôle conforme.

**Stories couvertes :** [US-013](USER-STORY-ANALYSIS.csv), [US-014](USER-STORY-ANALYSIS.csv), [US-015](USER-STORY-ANALYSIS.csv), [US-016](USER-STORY-ANALYSIS.csv).

## EPIC-06 — Journaux, incidents, panne et exploitation

**Objectif canonique :** rendre les opérations sensibles observables et permettre une exploitation/reprise encadrée.

**Domaine fonctionnel :** Observabilité protégée, refus fail-closed, reprise, escalade, objectifs de service et hygiène de chaîne logicielle.

**Acteurs :** Opérateur; analyste incident; propriétaire service; mainteneur; décideur métier; relais.

**Capacités :** Audit protégé (US-017), escalade incident (US-018), refus si état invérifiable (US-019), backup/restore (US-020), relais (US-021), objectifs (US-022), dépendances (US-029).

**Dépendances principales :** Toutes opérations sensibles; décisions/responsables et politique; stockage/temps; dépendances/build; BIA, canaux/support.

**Chevauchements et frontières :** US-017 transversal; US-019 applicable à mutation, facteur et mesure; US-020 dépend d’état/audit indépendant; US-021 soutient incident; US-022 consomme mesures; US-029 transversal CI.

**Risques et recommandation de découpage :** Epic très large: séparer capacités logicielles (audit, fail-closed, backup, scan) des procédures humaines/SLO/relais. US-029, placé dans l’epic exploitation, relève aussi de gouvernance engineering transversale. Pas de responsables, rétention, SLA, seuils, source indépendante, politique d’avis CVE ou d’exception; la documentation seule n’instaure pas le service.

**Stories couvertes :** [US-017](USER-STORY-ANALYSIS.csv), [US-018](USER-STORY-ANALYSIS.csv), [US-019](USER-STORY-ANALYSIS.csv), [US-020](USER-STORY-ANALYSIS.csv), [US-021](USER-STORY-ANALYSIS.csv), [US-022](USER-STORY-ANALYSIS.csv), [US-029](USER-STORY-ANALYSIS.csv).

## EPIC-07 — Données, minimisation et inclusion

**Objectif canonique :** maîtriser les données et proposer des parcours accessibles sans affaiblir les contrôles.

**Domaine fonctionnel :** Qualifier les flux de données, réduire collecte et divulgation, assurer accessibilité/langue et isoler les postes partagés.

**Acteurs :** Responsable traitement/conformité; personne concernée; utilisateur; personne utilisant technologie d’assistance; opérateur.

**Capacités :** Qualifier finalités/transferts (US-023), traiter demandes/minimiser (US-024), parcours français/accessibles (US-025), poste partagé (US-026).

**Dépendances principales :** US-001 inventaire cible; politiques données/canaux; US-008 sessions; interface réellement livrée et testeurs/appareils.

**Chevauchements et frontières :** US-023 précède données réelles et US-024; US-025 transversal à tous parcours, en particulier US-004/005/010; US-026 combine session US-008 et accessibilité US-025.

**Risques et recommandation de découpage :** Ne pas réduire l’accessibilité à une revue conformité ni minimisation à formulaire; US-026 est sécurité session/UX aussi bien que données. Architecture seule ne décide pas conformité; UI produit accessible absente; transferts, finalités, demandes et technologies d’assistance non spécifiés.

**Stories couvertes :** [US-023](USER-STORY-ANALYSIS.csv), [US-024](USER-STORY-ANALYSIS.csv), [US-025](USER-STORY-ANALYSIS.csv), [US-026](USER-STORY-ANALYSIS.csv).

## EPIC-08 — Sortie et économie

**Objectif canonique :** rendre les coûts et la sortie visibles avant engagement, sans inventer de prix ou de transfert de facteurs.

**Domaine fonctionnel :** Rendre la réversibilité et le coût comparables avant engagement financier ou opérationnel.

**Acteurs :** Propriétaire service; opérateur mandaté; décideur budget; fournisseur.

**Capacités :** Exporter/sortir sous mandat et réconcilier (US-027); comparer TCO homogène (US-028).

**Dépendances principales :** US-003 mapping identité, US-023 data/autorité, US-021 support, fournisseur/offres, capacité et horizon.

**Chevauchements et frontières :** US-027 dépend données/fournisseur/mapping; US-028 dépend offres, volumes, service et US-021/023; décisions d’engagement sont gates hors implémentation seule.

**Risques et recommandation de découpage :** Le TCO et la réversibilité sont analyses de décision, pas seulement fonctionnalités. Ils ont une relation via options/fournisseur mais peuvent être évalués séparément. Aucun devis, volume, format, budget, traitement autorisé ou exercice de sortie observé; export valide ne démontre pas migration réussie.

**Stories couvertes :** [US-027](USER-STORY-ANALYSIS.csv), [US-028](USER-STORY-ANALYSIS.csv).

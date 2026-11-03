# Registre d'analyse exhaustive — corpus EM AUTH du dépôt

**Date :** 3 novembre 2026 · **Statut :** analyse documentaire de reprise, aucune implémentation · **Mandat :** instruction utilisateur du 03-11-2026 « les absences sont voulues ; le contenu du dépôt GitHub fait foi ; lire et analyser l'ensemble des fichiers présents ».

**Méthode :** lecture intégrale fichier par fichier des 195 Markdown + 1 PDF présents dans le dépôt. Les fichiers absents (anciens cahiers DOCX/PDF, `uploads/`, archives ZIP, `Roadmap-ingenierie/`) sont **volontairement exclus** par décision utilisateur : ils ne sont plus traités comme des manques à combler ; les liens qui les référencent sont des références historiques. Chaque entrée ci-dessous donne le rôle, le statut porté par le fichier, l'analyse et la cohérence avec le cahier officiel v3 (`../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf`, SHA-256 vérifié `25c1e051…f1cf`).

**Rappel de priorité :** le PDF v3 approuvé prévaut sur tout document antérieur contradictoire. Les statuts « PROPOSED / RESEARCH / non approuvé » des documents d'octobre décrivent l'état antérieur à l'approbation ; ils ne s'appliquent plus au cahier officiel ni aux familles de stack qu'il retient.

---

## 1. Racine `Blueprint/Documentation/` (5 fichiers)

### 00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md
- **Rôle :** notice de priorité et de protection du PDF officiel. **Statut :** RÉFÉRENCE OFFICIELLE APPROUVÉE (rapportée par l'utilisateur le 01-11-2026).
- **Analyse :** cohérente avec le transfert. Fixe la règle de priorité, l'interdiction de modification silencieuse, la distinction approbation ≠ autorisations d'exécution. Les chemins absolus cités (`/home/user/Blueprint/…`, `/home/user/uploads/…`) décrivent l'ancien workspace ; le lien relatif vers le PDF fonctionne dans le dépôt. Aucune contradiction avec le PDF.

### 01-REPERAGE-REFERENCES-HISTORIQUES.md
- **Rôle :** repérage textuel des formulations « cahier non approuvé / stack recommandée » dans 171 MD de l'ancien workspace (32 fichiers touchés). **Statut :** contrôle indicatif.
- **Analyse :** utile comme carte des divergences historiques ; ne modifie aucun document. Son périmètre (171 fichiers, anciens chemins) est celui d'avant transfert ; le dépôt actuel en contient 195, la liste reste indicative. Cohérent avec la règle de priorité.

### INDEX.md
- **Rôle :** index des fichiers de recherche P01–P18 + roadmap. **Statut :** RESEARCH, 28-10-2026.
- **Analyse :** inventaire fidèle des livrables de recherche ; chaque entrée porte « PROPOSED/RESEARCH » et « non exécuté ». Daté d'avant l'approbation v3 : ses mentions « sans budget ni stack validée » sont historiques. Liens internes au dossier Documentation valides.

### README.md
- **Rôle :** porte d'entrée du dossier de recherche. **Statut :** RESEARCH 0.1.
- **Analyse :** déclare explicitement « aucun MVP, fournisseur, budget ni architecture approuvé » (état d'octobre) et renvoie vers la directive ultérieure. Historique ; la notice officielle et le PDF priment aujourd'hui. Renvoie correctement vers INDEX, PROJECT_CONTEXT, MASTER_PLAN, MVP_READINESS.

### CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf
- **Rôle :** source de vérité v3.0 (14 pages, 01-11-2026). **Statut :** approuvé (rapporté).
- **Analyse :** SHA-256 identique au transfert et à la pièce jointe ; contenu relu intégralement : 36 exigences p. 5–8, stack p. 8, architecture p. 9, 12 sprints p. 10–11, critères prévisionnels p. 12–13, annexe B (NIST SP 800-63B-4, RFC 9700, Keycloak, PostgreSQL, avis Express/body-parser 28-10-2026, WCAG 2.2, SGG Bénin). Métadonnées : auteur ANIAMBOSSOU Stane, création 01-11-2026 18:28 +01, producteur LibreOffice 24.2 ; mot-clé résiduel « V2 » sans effet sur le contenu. Figures 1–3 non analysées visuellement (Descriptions textuelles p. 4 et 9 exploitées).

### references/BLUEPRINT.md
- **Rôle :** blueprint de cadrage initial du directeur (source C01). **Statut :** référence 1.0, historique.
- **Analyse :** (entrée complétée après lecture intégrale, cf. §12).

## 2. `00-GOVERNANCE/` (25 fichiers)

### PROJECT_CONTEXT.md (P01)
- **Rôle :** cadrage et audit initial. **Statut :** PROPOSED, 28-10-2026.
- **Analyse :** 11 orientations O-01→O-11 (plateforme auth+accès, marchés potentiels, frontières « ne remplace pas annuaire/autorisations/chiffrement/sauvegardes/DLP », contraintes appareils/connectivité/français, vision Bénin, domaine du directeur rapporté sans preuve d'infrastructure). Comparaison qualitative de 5 directions (A web interne délégué = scénario de travail DEC-05 ; B renforcement ; C VPN ; D IdP maison ; E mutualisé). Écarts E-01→E-06 documentés (numérotations D divergentes, portes blueprint vs autonomie de recherche). Cohérent avec la vision du PDF v3 ; le scénario A préfigure la première tranche validée. Aucune donnée terrain.

### DIRECTIVES_DE_RECHERCHE.md
- **Rôle :** consignes du porteur pour la recherche autonome. **Statut :** PROPOSED (instructions de conduite), 28-10-2026.
- **Analyse :** règle « rechercher, recommander, avancer » sans validation intermédiaire ; revue globale du directeur en fin de programme ; aucune implémentation autorisée par ce message. Info rapportée : le directeur dispose d'un domaine et gérera hébergement/coûts (intention, pas budget). Droit béninois : Code du numérique + APDP à qualifier, pas de conformité présumée. Ces directives concernent la recherche passée ; elles ne remplacent pas les portes G1–G5 actuelles.

### DECISION_REGISTER.md
- **Rôle :** registre des décisions de recherche DEC-01→DEC-22. **Statut :** RESEARCH.
- **Analyse :** toutes les décisions sont PROVISOIRE/RECOMMANDÉ, aucune validée par le directeur à cette date. DEC-05/06 (scénario web interne B2B), DEC-09 (WebAuthn privilégiés), DEC-12/13 (IAM/OIDC conditionnels), DEC-15 (React/TS/Node/Keycloak/PostgreSQL candidats), DEC-17 (36 exigences candidates), DEC-22 (BLOCKED implémentation). **Convergence remarquable avec le PDF v3** qui valide ensuite ces orientations comme cadre officiel ; les statuts « non approuvé » sont historiques (cf. consolidation C13/X01).

### OPEN_QUESTIONS.md
- **Rôle :** 80 questions ouvertes Q01→Q80 par phase. **Statut :** RESEARCH.
- **Analyse :** inconnues structurées (segment/pilote, environnement, hébergement/budget, données/droit, criticité/seuils, appareils, opérateurs, révocation par cible, CI, accessibilité, contrats). La plupart restent ouvertes aujourd'hui et correspondent aux arbitrages G1–G5 ; aucune réponse inventée. Q06/Q07/Q80 : décrets 2025 cryptologie/identification et formalités APDP à vérifier avant données réelles.

### RISK_REGISTER.md
- **Rôle :** 104 risques R01→R104. **Statut :** RESEARCH, qualitatif.
- **Analyse :** couverture complète (intégration, récupération usurpée, vol de session, révocation non effective, restauration qui ressuscite les droits, coûts/licences, supply chain, accessibilité, multi-tenant prématuré, confusion recommandation/approbation R11/R77/R103). Tous les essais référencés sont NON EXÉCUTÉS. R101 : ne pas déduire un délai de notification « 72 h » du droit béninois. Aligné avec les exigences PDF REQ-13-05/08/12/21/26/27/34/35.

### SOURCE_REGISTER.md
- **Rôle :** registre des sources consultées le 28-10-2026 (S, C, M, L, A, J, T, D, P…). **Statut :** RESEARCH.
- **Analyse :** ~150 sources avec niveau de lecture explicite (page lue vs extrait de moteur) et limites. Sources primaires : NIST SP 800-63B-4/A-4, RFC 9700/OIDC Core/WebAuthn L3, OWASP, CISA, Keycloak/authentik/ZITADEL/Entra/Auth0 (licences, prix US datés), lois béninoises 2017-20/2020-35 (lecture partielle, OCR), APDP (guides archivés), SGG. Avertissements répétés : pas de lecture intégrale des textes longs, pas d'avis juridique, prix à revérifier. **À revalider à l'implémentation** (versions, CVE, tarifs, textes consolidés).

### RESEARCH_MASTER_PLAN.md
- **Rôle :** plan directeur des 18 phases avec dépendances et fiches. **Statut :** PROPOSED.
- **Analyse :** graphe de dépendances P01→P18 cohérent ; chaque fiche définit objectif, sources, livrable, acceptation, clôture. Sections « Avancement documentaire » ajoutées par phase : toutes clôturées documentairement sous hypothèses, aucun test. Critère de clôture du programme : BLOCKED (lien MVP_READINESS). Ne pas confondre ces phases avec les sprints S01–S12.

### P01→P18_PHASE_REPORT.md (18 fichiers)
- **Rôle :** bilans de phase. **Statut :** PROPOSED, 28-10-2026.
- **Analyse commune :** chaque bilan distingue travaux documentaires réalisés / preuves non exécutées / transmission. Aucun entretien, test, PoC, devis, avis juridique ou restauration exécuté. P18 : **BLOCKED** pour construction cible et pilote, pas pour recherche/PoC fictive autorisée.
- **Par phase :** P01 cadrage (O/H/E, DEC-05) ; P02 marché (6 scénarios, PME/ETI Bénin recommandé, baseline existant à comparer, MH-01→05) ; P03 droit (7 traitements/7 flux hypothétiques, textes 2018/2021 lus partiellement, décrets 2025 non établis) ; P04 menaces (8 actifs, 9 frontières, 20 menaces TH/20 essais VT) ; P05 méthodes (matrice phishing/coût/terminaux, 14 AMT, WebAuthn+UV prioritaire) ; P06 cycle de vie (8 IDL, 18 IT06, double contrôle) ; P07 sessions (16 STT, profils de durées non contractuels) ; P08 IAM (5 candidats, E01–E08, 12 POC08) ; P09 protocoles (16 INT09, profil réel INCONNU) ; P10 déploiement (D0–D4, RACI, 12 DPT10) ; P11 stack/coûts (C01–C17, 12 STE11) ; P12 MVP (M01–M13 MUST, 8 PRO12) ; P13 exigences (36 REQ/T13, DEC-17) ; P14 UX (13 écrans E01–E13, 18 UXT14) ; P15 architecture (5 flux, 8 ADR, 20 AT15, OpenAPI différé) ; P16 ingénierie (36 preuves, 6 portes G16) ; P17 opérations (RACI, runbooks, 16 OP17) ; P18 cohérence (audit liens, backlog B00–B16, BLOCKED).
## 3. `01-DISCOVERY/` (4 fichiers)

### MARKET_AND_USE_CASES.md (P02)
- **Rôle :** étude marché et sélection du premier cas. **Statut :** PROPOSED.
- **Analyse :** segment recommandé = PME structurée/ETI béninoise, une application web interne intégrable non vitale temps réel ; 6 scénarios A–F comparés qualitativement (A premier choix, B renforcement de l'existant = alternative commerciale sérieuse, C VPN, D ERP historique, E banque/fintech, F suite bureautique). Sources publiques M01–M10 avec limites (ARCEP = abonnements, pas marché IAM ; ASIN non lu au-delà du titre). UC-P02-01 décrit le parcours collaborateur ; Grafana cité comme exemple de labo, non pilote. 5 hypothèses réfutables MH-01→05, critères d'éligibilité pilote, formule TCO. Cohérent avec la première tranche du PDF ; aucune demande commerciale prouvée.

### P02_DISCOVERY_AND_PILOT.md
- **Rôle :** protocole d'entretiens, inventaire d'intégration, mesures et critères d'arrêt. **Statut :** PROPOSED, non exécuté.
- **Analyse :** guides par rôle (direction, IT, support, utilisateurs), modèle d'inventaire (application, IdP, accès directs, sessions, appareils), scénarios A documentaire / B labo synthétique / C pilote volontaire, journal d'essais sans secrets, arrêts immédiats définis. Réutilisable pour S02/S10 sous mandat ; rien n'a été exécuté.

### LEGAL_ASSESSMENT.md (P03)
- **Rôle :** qualification juridique exploratoire Bénin. **Statut :** RESEARCH, non avis juridique.
- **Analyse :** Code du numérique loi 2017-20 (Livre V ; art. 391 transferts, 405 déclaration, 407 autorisations dont biométrie/identifiant national/interconnexion/État tiers, 427 notification « sans délai » — pas de 72 h inventé, 428 AIPD, 435 registre), loi 2020-35 lue intégralement, consolidation actuelle non trouvée, décrets 2025 cryptologie/identification annoncés mais non établis. Rôles responsable/sous-traitant à contractualiser selon les faits ; 4 options A–D (baseline existant, dédié client = scénario de travail, mutualisé conditionnel, prototype fictif). Porte opérationnelle en 6 points avant données réelles. Cohérent avec REQ-13-24/25/35 du PDF ; aucune conformité affirmée.

### PROCESSING_REGISTER.md
- **Rôle :** registre hypothétique de traitements T01–T07 et flux F01–F07. **Statut :** RESEARCH, modèle non renseigné.
- **Analyse :** T01 comptes, T02 authentification/MFA, T03 audit, T04 support, T05 sauvegardes, T06 notifications, T07 relation commerciale EM ; chaque ligne « à qualifier ». Rappel : un accès distant depuis un autre pays peut être un transfert ; le synthétique n'est pas automatiquement exempt d'obligations si des opérateurs réels sont identifiables. Base utile pour REQ-13-24/25 ; aucune donnée réelle.
## 4. `02-SECURITY-RESEARCH/` (9 fichiers)

### INITIAL_SECURITY.md
- **Rôle :** contrôles structurants initiaux (P04–P07). **Statut :** RESEARCH.
- **Analyse :** tableau méthodes (mot de passe, TOTP, SMS, push, WebAuthn, FIDO2, certificats, adaptatif) avec limites phishing/réseau ; 8 scénarios de menaces avec mesures et essais prévus. Rappels clés : AAL2/AAL3 ≠ « MFA » ; révocation IdP ≠ révocation sessions applicatives/JWT ; urgences ≠ accès permanent plus faible. Cohérent avec le PDF (REQ-13-05/06/12/21).

### THREAT_MODEL.md (P04)
- **Rôle :** modèle de menaces STRIDE. **Statut :** RESEARCH.
- **Analyse :** 8 actifs A01–A08, 9 frontières B01–B09 (B09 conditionnelle multi-tenant), DFD 12 flux DF01–DF12, 20 menaces TH01–TH20 avec chemins/contrôles/essais VT/résiduels, 4 chaînes d'attaque bout-en-bout (AiTM→session, support→facteur→privilège, départ→session persistante, panne→contournement), 8 exigences SEC-P04-01→08. Architecture réelle inconnue ; aucun score de probabilité. Base directe des exigences PDF M03–M09 ; à actualiser sur le système réel.

### THREAT_TEST_PLAN.md
- **Rôle :** 20 essais VT01→VT20. **Statut :** PROPOSED, tous NON EXÉCUTÉS.
- **Analyse :** règles d'engagement strictes (mandat écrit pour réel, faible volume, preuves expurgées, PASS seulement sur environnement identifié). Couvre phishing origine, récupération frauduleuse, rejeu session, bypass, OIDC/SAML négatifs, élévation, isolation, révocation, pannes, énumération, secrets, logs, poste partagé, restauration, DNS/TLS, pipeline, support, autorisation métier, panne de journalisation. Réutilisable pour S04–S09 sous mandat.

### AUTHENTICATION_METHODS.md (P05)
- **Rôle :** matrice comparative des méthodes. **Statut :** RESEARCH.
- **Analyse :** définitions rigoureuses (facteur, résistance phishing ≠ anti-rejeu, local ≠ hors ligne, UV vs UP, BE/BS, passkeys synchronisées non AAL3). 10 méthodes comparées ; DEC-09 : WebAuthn+UV prioritaire pour privilégiés/sensible avec second moyen indépendant, TOTP transitoire conditionnel pour ordinaires seulement, jamais d'équivalence anti-phishing. Exigences AUTH-01→06, TCO paramétrable sans prix. Aligne exactement avec REQ-13-05/06 du PDF ; compléments (UV, attestation) à vérifier à l'implémentation.

### AUTHENTICATION_EVALUATION.md
- **Rôle :** inventaire appareils + 14 essais AMT-01→14. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** fiche d'inventaire sans données personnelles inutiles ; protocole sûr (environnement fictif d'abord, preuves sans PIN/QR/seeds) ; essais origine/RP, UV, ajout facteur, compatibilité OS/navigateurs, inter-appareils, TOTP rejeu, secours indépendant, fraude reprise, voies faibles privilégiées, poste partagé, logs sans secrets, coupures, PKI, accessibilité. Aucun appareil inventorié à ce jour.

### IDENTITY_LIFECYCLE.md (P06)
- **Rôle :** cycle de vie identité/authentificateur/récupération. **Statut :** PROPOSED.
- **Analyse :** 9 rôles hypothétiques avec séparation (le double contrôle exige deux personnes indépendantes, pas un double clic) ; modèles d'état identité (DEMANDÉ→…→ARCHIVÉ), authentificateur (RÉVOQUé non réactivable), dossier de récupération (R0→R5 : réception sans divulgation, qualification, preuves indépendantes sur canal préétabli, second approbateur, réenrôlement limité, contrôle/clôture) ; changement de cible/preuve/canal invalide la validation. Accès d'urgence = restauration d'administration, pas récupération utilisateur. Sync idempotente, pas de réactivation par événement ancien. 8 exigences IDL-01→08. Très cohérent avec REQ-13-03/04/08/09/10/11/12 du PDF.

### IDENTITY_RECOVERY_EXERCISES.md
- **Rôle :** 18 exercices IT06-01→18 + atelier de simulation. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** cas nominaux et négatifs (création non autorisée, collision e-mail, invitation rejouée, usurpation support, auto-approbation, changement post-validation, perte totale, facteur retiré, départ avec cible en panne, urgence, secrets dans logs, doublons d'événements, activation ancienne, accessibilité, passkey synchronisée compromise, notification impossible, réemploi e-mail). Mesure ordre→dernier refus par cible. Aucun acteur réel sollicité.

### SESSIONS_AND_TOKENS.md (P07)
- **Rôle :** sémantique sessions/jetons/fédération. **Statut :** RESEARCH.
- **Analyse :** distinction session IdP / session RP / code / ID token / access token / refresh / assertion SAML ; états et expirations (inactivité, durée depuis auth forte, plafond continu, action sensible avec auth_time/max_age/acr réellement obtenus) ; profils de durées **d'expérimentation non contractuels** (30 min/8 h ordinaire, 15 min/4 h privilégié, access 5 min, introspection 0 s sensible, refresh désactivé par défaut) ; 6 stratégies comparées (état serveur, introspection, JWT court, JWT+état, DPoP/mTLS, BFF) ; DEC-11 ; événements (logout local/global, départ, perte facteur, changement droits, compromission clé) ; mesure t0→t4 par cible avec INCONNU si non observé ; profils OIDC (Code+PKCE S256, validation complète, (iss,sub), refresh rotation/liaison, RFC 7009 200≠propagation, logout back/front-channel) et SAML conditionnel ; cookies __Host-, rotation, JWKS. Cohérent avec REQ-13-16/18/19/20/21/36 ; les valeurs chiffrées restent des propositions de labo à valider.

### SESSION_REVOCATION_TESTS.md
- **Rôle :** 16 tests STT-01→16 + fiche de mesure. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** fixation/CSRF, logout+rejeu+poste partagé, désactivation multi-appareils, retrait rôle avec token valide, OIDC/SAML négatifs, fraîcheur, refresh rotation/rejeu, révocation 200/503, introspection en panne, logout partiel, secrets dans logs, rotation clés/JWKS, DPoP/mTLS, back-channel logout token, retrait pendant opération. Fiche t0→t4 avec cadence et horloges ; cible non observée = INCONNU. Prêt pour S04/S06 sous mandat.
## 5. `03-TECHNOLOGY-RESEARCH/` (12 fichiers)

### ARCHITECTURE_OPTIONS.md
- **Rôle :** première comparaison d'architectures (P08 initial). **Statut :** RESEARCH.
- **Analyse :** 5 options (renforcer chaque app, service central maison, étendre IdP existant, IAM complet, hybride) avec critères éliminatoires ; candidats PoC (IdP existant, Keycloak, SaaS, app démo OIDC) ; rappel que la config Keycloak par défaut ne garantit pas MFA obligatoire. Historique, convergent avec DEC-12 puis le PDF.

### IAM_COMPARISON.md (P08)
- **Rôle :** comparaison solutions/architectures IAM. **Statut :** RESEARCH.
- **Analyse :** 8 portes éliminatoires E01–E08 (intégration, MFA/reprise, fin d'accès, autorisations, exploitation, données, licence, gouvernance) ; 5 architectures A0–A4 ; 5 candidats (Keycloak Apache 2.0, authentik MIT+Enterprise, ZITADEL AGPL-3.0-only+exceptions, Entra ID, Auth0) avec capacités documentées, limites (export realm Keycloak ≠ sauvegarde complète ; forward-auth authentik par domaine sans règles par app ; SAML ZITADEL IdP→SP seulement documenté ; export hash/MFA Auth0 sur demande) ; prix publics datés non devis ; pondération proposée sans classement ; réversibilité en 5 points (ré-enrôlement MFA non présumé migrable). DEC-12. Le PDF v3 tranche ensuite pour Keycloak 26.x : cette comparaison reste la justification documentée du choix.

### IAM_POC_PLAN.md
- **Rôle :** protocole de PoC comparative isolée, 12 essais POC08-01→12. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** conditions strictes (versions+hash, réseau non public, données synthétiques, pas de compte SaaS sans autorisation), composants fictifs (source, 2 utilisateurs+admin, RP, API, proxy), mesures horodatées, seuils définis avant essai, destruction de l'environnement après. Directement réutilisable pour S03/S06 sous mandat ; aucun PoC lancé.

### INTEGRATION_PROTOCOLS.md (P09)
- **Rôle :** protocoles et contrat d'intégration. **Statut :** RESEARCH.
- **Analyse :** profil réel INCONNU ; DEC-13 OIDC Code+PKCE S256 conditionnel, SAML si voie sûre supportée, proxy seulement si chemins maîtrisés ; 6 voies comparées (OIDC, SAML, proxy, LDAP, SCIM, API propriétaire) ; flux OIDC détaillé en 6 étapes (state/nonce/verifier, anti mix-up RFC 9207, validation ID token complète, (iss,sub), userinfo sub, API distincte) ; discovery/JWKS sûrs ; SAML SP-initiated préféré, anti-wrapping, IdP-initiated à risque ; SCIM sens/erreurs/idempotence ; contrat par lien/environnement et table d'erreurs (pas de retry aveugle, 200≠propagation, état incertain refusé). 7 exigences IN-01→07. Cohérent avec REQ-13-13→20 du PDF.

### APPLICATION_PROFILE.md
- **Rôle :** fiche d'inventaire d'application. **Statut :** PROPOSED, modèle vierge.
- **Analyse :** tous champs INCONNU ; échelle de preuve DÉCLARÉ/DOCUMENTÉ VERSIONNÉ/OBSERVÉ/TESTÉ ; aucun secret à y inscrire. À remplir au premier contact avec une application réelle (S02/S10).

### INTEGRATION_INTEROP_TESTS.md
- **Rôle :** 16 essais INT09-01→16. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** OIDC négatifs (state, PKCE, issuer, ID token, userinfo), API (type/audience/rôles), SAML (signature, wrapping, RelayState, non sollicité), proxy (bypass, en-têtes), retrait (sessions/tokens/SCIM), pannes (JWKS/introspection), fraîcheur, natif, logs/poste partagé. INCONNU si non observé ; labo ≠ validation app réelle. Prêt pour S04/S06/S10.

### DEPLOYMENT_MODELS.md (P10)
- **Rôle :** comparaison des modèles de déploiement. **Statut :** RESEARCH.
- **Analyse :** 5 modèles D0–D4 (existant, dédié client, hébergé/managé, SaaS, hybride) ; distinction lieu/contrôle/exploitation/service ; 6 portes DP-01→06 ; RACI provisoire C/E/H/O par couche ; cartographie 7 flux juridiques ; 12 modes de panne avec réponses sûres ; sauvegardes (export realm insuffisant, PITR perd les écritures postérieures), restauration avec réconciliation des retraits avant réouverture ; BIA/RTO/RPO/SLI/SLO/SLA définis sans chiffres ; réversibilité ; modèle de service à négocier. DEC-14 (D0/D1 référence). Cohérent avec le déploiement Debian/OCI/Compose du PDF et REQ-13-26/27/28.

### DEPLOYMENT_EXERCISES.md
- **Rôle :** 12 exercices DPT10-01→12. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** relais d'alerte, flux/pays, coupure réseau, urgence admin, restauration isolée, réconciliation post-restauration, perte de logs, compromission de clé, rollback, migration/sortie, SLI synthétique, TCO. Aucun exercice destructif sans mandat. Base de S07/S09/S11.

### SERVICE_MODEL_WORKSHEET.md
- **Rôle :** fiche de service et canevas de coûts. **Statut :** PROPOSED, non rempli.
- **Analyse :** tous champs INCONNU (client, modèle, titulaire, RACI, couverture, BIA, SLI/SLO/SLA, RTO/RPO, révocation, réversibilité, mandats) ; 12 postes de coût × D0–D4 ; règle « INCONNU ≠ zéro » ; dossier d'acceptation avant service réel. À compléter avec le directeur (G1/G5).

### STACK_AND_COST.md (P11)
- **Rôle :** stack et coûts complets. **Statut :** RESEARCH.
- **Analyse :** DEC-15 = socle faible complexité : existant d'abord, sinon React+TypeScript / Node LTS TypeScript (alternatives Java/Spring, Python/Django) / PostgreSQL / Keycloak candidats, BFF conditionnel, secrets maîtrisés, CI protégée ; 6 portes SC-01→06 ; comparaison par couche (UI, backend, stockage, secrets, CI) ; prix publics datés 28-10 (Entra P1 7 USD, Auth0 B2C 35 USD, GitHub Team 4 USD, Actions 0,006 USD/min, AWS SM 0,40 USD/secret, Vercel Pro 20 USD) explicitement non devis Bénin ; PostgreSQL 14 EOL 12-11-2026, dev-file impropre production ; gouvernance CVE (inventaire, KEV, exceptions bornées). 9 exigences STK-01→09. **Le PDF v3 valide ensuite cette pile en versions précises (Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS, Express 5, openid-client 6, React 19/Vite)** ; les avertissements de revalidation (versions, CVE, prix) restent applicables à l'implémentation.

### TCO_MODEL.md
- **Rôle :** modèle TCO paramétré C01–C17. **Statut :** PROPOSED.
- **Analyse :** formule TCO(H)=I+Σ(R+P)+X+L, inconnu≠zéro, TCO INCOMPLET si poste manquant ; comparaison complète vs incrémentale (ne retrancher que les coûts réellement évitables) ; sensibilité bas/central/haut ; seuil de bascule N* ; exemple pédagogique fictif A=B=480 USD explicitement non estimatif. Aucun chiffre réel.

### STACK_EVALUATION.md
- **Rôle :** 12 essais STE11-01→12. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** comparaison à service égal, licences/EOL, BFF/CSRF/XSS, retrait P07, restauration, secrets/rotation, PR non fiable, vulnérabilités, formules TCO (exemple 480), sensibilité, migration. Aucune version réelle inventoriée.
## 6. `04-PRODUCT-SPECIFICATION/` (7 fichiers)

### MVP_SCOPE.md (P12)
- **Rôle :** périmètre produit arbitrable. **Statut :** PROPOSED (DEC-16).
- **Analyse :** service B2B pour une organisation + une application web interne intégrable (maximum initial de pilote, pas restriction de la vision) ; 5 options A–E (existant, dédié, passerelle, multi-clients différé, statu quo) ; **M01–M13 MUST** (périmètre/autorité, identité/enrôlement, MFA proportionnée, récupération/urgence, retrait multi-cibles mesuré, moindre privilège, intégration sûre, sessions/postes partagés/panne, audit, données P03, exploitation/reprise, accessibilité/aide, réversibilité/coût) ; S01–S06 SHOULD conditionnels (SCIM, console, dashboards, 2e app, marque, auto-service) ; COULD/LATER (multi-tenant, IGA/PAM, mobile natif, hors ligne, HA multi-région exclus au lancement) ; 8 parcours P-A→P-H ; règle de non-report des contrôles critiques ; manuel contrôlé acceptable si démontré. **C'est la matrice directe des 36 exigences du PDF v3** ; le PDF valide ce périmètre comme tranche 1.

### PRODUCT_EVIDENCE_AND_METRICS.md
- **Rôle :** hypothèses H12-01→08, protocole terrain, métriques MET12-01→08, tests PRO12-01→08. **Statut :** PROPOSED, NON VÉRIFIÉS/NON EXÉCUTÉS.
- **Analyse :** méthode de recherche neutre (ne pas suggérer qu'un IAM est nécessaire), recrutement diversifié autorisé, collecte minimale P03 ; dictionnaire de mesures rigoureux (dénominateur nul = NON CALCULABLE, traces manquantes = INCONNU, retrait = dernier refus par cible, refus de fraude = résultat sûr). Aucune donnée terrain. Réutilisable pour la validation produit post-MVP.

### CAHIER_DES_CHARGES_DIRECTEUR.md (P13)
- **Rôle :** cahier directeur v0.1 (document de travail). **Statut :** PROPOSED, 28-10-2026.
- **Analyse :** version de recherche antérieure au PDF officiel v3 ; mêmes capacités M01–M13, options, responsabilités, conditions de non-lancement. **Le PDF v3 approuvé le supplante comme référence** ; ce fichier reste l'historique de la proposition soumise. Aucune contradiction de fond avec le PDF (le PDF ajoute stack précise, sprints et critères chiffrés prévisionnels).

### PRD.md
- **Rôle :** définition produit. **Statut :** PROPOSED.
- **Analyse :** 6 user stories US-01→06 reliées aux REQ ; frontières (pas de hors ligne, multi-client grande échelle, conformité sectorielle, SLA) ; parcours qualification→sortie ; mesures MET12. Cohérent avec le PDF ; besoins non observés.

### FRD.md
- **Rôle :** comportements fonctionnels candidats. **Statut :** PROPOSED.
- **Analyse :** états identité/récupération/retrait (CONFIRMÉ seulement si chaque cible confirmée ; cible non observée ≠ succès) ; 10 cas UC-01→10 avec erreurs et liens REQ/T13 ; interfaces conceptuelles sans route inventée ; branche OIDC conditionnelle ; non-fonctionnels sans objectifs numériques décidés. Base directe des futures spécifications d'implémentation S04–S08.

### REQUIREMENTS.md (P13)
- **Rôle :** registre des 36 exigences testables REQ-13-01→36. **Statut :** PROPOSED (MUST candidats).
- **Analyse :** chaque exigence = origine Mxx + résultat négatif + preuve T13 ; paramètres à fixer avant service réel listés (politique MFA, seuils par cible, durées, urgence, SLI/SLO, RTO/RPO, rétention, P03, budget). **Correspondance vérifiée avec les 36 exigences du PDF v3 p. 6–8** (mêmes identifiants et intentions ; le PDF les approuve comme exigences de la tranche 1). Tous les T13 NON EXÉCUTÉS ; acceptation INCONNUE sans seuils/preuves.

### REQUIREMENTS_TRACEABILITY.md
- **Rôle :** matrice besoin→exigence→risque→composant→test. **Statut :** PROPOSED.
- **Analyse :** 36 lignes complètes, toutes NON EXÉCUTÉ ; correction P18 des associations de risques signalée (plusieurs ID pointaient vers des risques de sens différent, corrigés sans changer exigences/tests) ; protocole commun d'essai (mandat, isolement, preuves expurgées, statuts PASS/FAIL/INCONNU/NA/NON EXÉCUTÉ) ; composants logiques, aucune API validée. Traçabilité saine, à maintenir à l'implémentation.
## 7. `05-UX-UI/` (3 fichiers)

### UX_SPECIFICATION.md (P14)
- **Rôle :** spécification UX et accessibilité. **Statut :** PROPOSED (DEC-18).
- **Analyse :** parcours web français, clavier/lecteurs d'écran, messages non révélateurs, états « en cours/confirmé/refusé/**résultat inconnu** » ; poste partagé sans stockage de secrets ; déconnexion honnête sur sa portée ; pas de réémission automatique après coupure (idempotence côté service à qualifier P15) ; expiration sans effacement des bornes absolues ; cible de conception **WCAG 2.2 AA** avec tableau de critères (dont 3.3.8 authentification accessible) sans conformité revendiquée ; écrans tiers (IdP/OS) à tester car non maîtrisés. Cohérent avec REQ-13-30/31 et les critères UX du PDF p. 12–13.

### SCREEN_CATALOG.md
- **Rôle :** 13 maquettes textuelles E01–E13 + table des messages sensibles. **Statut :** PROPOSED.
- **Analyse :** E01 invitation, E02 identification (message générique unique), E03 méthodes autorisées (pas de repli faible), E04 défi frais, E05 transition, E06 déconnexion (portée réelle), E07 perte/aide (ne jamais demander de secret), E08 suivi récupération, E09 approbation sensible (double contrôle), E10 retrait par cible (confirmé/en cours/échec/non confirmé), E11 résultat inconnu, E12 expiration, E13 indisponibilité. Table « message sûr / à éviter » directement réutilisable pour l'implémentation React (S05/S08). Aucun contact fictif présenté comme réel.

### UX_ACCESSIBILITY_TEST_PLAN.md
- **Rôle :** 18 essais UXT14-01→18. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** éthique (volontariat, pas de secrets ni diagnostic médical), matrice appareils/navigateurs/lecteurs/connectivité à renseigner, protocole de mesure neutre ; couvre invitation, collision, MFA privilégiée, fraîcheur, usurpation, double contrôle, retrait partiel, poste partagé, expiration, coupures avant/après effet serveur, secrets, clavier, lecteurs, zoom, 3.3.8, étude utilisateurs, moyens alternatifs. Acceptation réelle = utilisateurs+appareils autorisés+audit+revue sécurité. Base de S08/S10.
## 8. `06-ARCHITECTURE/` (5 fichiers)

### SYSTEM_ARCHITECTURE.md (P15)
- **Rôle :** architecture de référence. **Statut :** PROPOSED (DEC-19).
- **Analyse :** vue de contexte T0–T3 (navigateur non fiable, client, composant EM/client, tiers) ; 6 composants logiques avec « ne garantit pas » ; 5 options A–E ; 5 flux F01 connexion OIDC conditionnelle (transaction liée, validation complète, (iss,sub), cookie serveur), F02 contrôle de ressource (fonction+objet+propriétés), F03 enrôlement/reprise, F04 retrait avec vérification par cible (200≠effet), F05 coupure/202=acceptation pas effet ; protections (SSRF, callback sans fuite de code, isolation au-delà de organization_id). **Préfigure directement l'architecture du PDF p. 9** (Keycloak IdP, BFF Node/Express, React, PostgreSQL, Nginx) ; le PDF tranche les conditionnelles.

### DATA_MODEL.md
- **Rôle :** modèle de données logique. **Statut :** PROPOSED.
- **Analyse :** 12 entités (Organisation, Identité à id opaque, Liaison externe (issuer,subject), Application/cible, Attribution, Session RP, Moyen d'auth (métadonnées seulement, IdP source technique), Opération, Approbation, RésultatCible, ÉvénementAudit, Déduplication) ; états identité et opération (reçue→…→confirmée/partielle/échouée/inconnue) ; pas de biométrie centrale ; restauration ≠ restauration de droits ; gouvernance P03 par champ. Base du schéma PostgreSQL à concevoir en S04/S06 (le PDF ne fige pas le schéma).

### API_CONTRACTS.md
- **Rôle :** contrats sémantiques d'interface. **Statut :** PROPOSED.
- **Analyse :** 9 opérations logiques C15-01→09 (auth, fin session, demande récupération, approbation, ordre retrait, état par cible, exécution/vérification cible, ressource, export) ; OpenAPI volontairement différé (ADR15-06) ; sémantique HTTP (202=acceptée durablement pas exécutée, 403/404 anti-énumération, 409/412, 429/503 sans replay, problem+json RFC 9457) ; **dédoublonnage transactionnel** (clé opaque+empreinte canonique, conflit si contenu différent, purge→INCONNU pas réexécution, unicité distante non garantie). À convertir en OpenAPI réel après choix des interfaces (S04+).

### ARCHITECTURE_DECISIONS.md
- **Rôle :** 8 ADR15-01→08. **Statut :** RECOMMANDÉ/PROVISOIRE.
- **Analyse :** existant d'abord, BFF+session serveur+OIDC Code PKCE candidat, ressource propriétaire des décisions, état par cible avec INCONNU, données minimales/source qualifiée, contrat sémantique avant OpenAPI, sauvegarde+réconciliation, pas de multi-tenant implicite. Cohérent avec le PDF ; les ADR restent la trace de justification.

### ARCHITECTURE_VALIDATION.md
- **Rôle :** 20 essais AT15-01→20 + revue. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** cartographie/bypass, collision, OTP seul refusé, double contrôle, OIDC nominal+négatifs, jetons API, BOLA/mass assignment, sessions/CSRF, retrait mesuré, cible indisponible, coupure après effet, concurrence de clés, crash/purge dédup, logs sans secrets, restauration sans résurrection, flux P03, UX tierce, SSRF. Couvre les risques R87–R91 spécifiques P15. Prêt pour S04–S09.

## 9. `07-ENGINEERING/` (4 fichiers)

### TEST_STRATEGY.md (P16)
- **Rôle :** stratégie de validation (DEC-20). **Statut :** PROPOSED.
- **Analyse :** 9 niveaux (revue, unitaire, contrat, intégration réelle, E2E, sécurité/chaîne, accessibilité, résilience, métier/conformité/coûts) ; verdicts PASS/FAIL/INCONNU/NON EXÉCUTÉ/NA justifié ; mocks ≠ interop ; fréquence par étape (changements, promotion, livraison, post-livraison) ; anomalies bloquant/majeur/mineur avec exceptions bornées et signées ; pas de pilote avec bloquant ouvert. **Compatible avec le test-first imposé par les prompts de sprint révisés** ; Vitest/Playwright du PDF s'y intègrent.

### REQUIREMENT_TEST_EVIDENCE.md
- **Rôle :** matrice des 36 preuves attendues. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** 36 lignes REQ/T13/risque/preuve attendue (inventaires, journaux d'essais, tableaux horodatés par cible, dossiers expurgés) ; preuve attendue ≠ preuve existante ; N/A seulement avec contrôle équivalent. Sera le squelette du dossier de recette des sprints S04–S12.

### SECURE_ENGINEERING_CI.md
- **Rôle :** conventions d'ingénierie + CI/CD sécurisée. **Statut :** PROPOSED.
- **Analyse :** changements liés exigence/menace/test, revue distincte, branches protégées, secrets hors dépôt/logs, lockfiles, actions épinglées SHA, migrations versionnées ; chaîne non fiable→runner isolé sans secrets→reconstruction depuis source protégée→artefact digest+SBOM/provenance→tests→promotion du même artefact ; prudence pull_request_target/workflow_run ; OIDC CI contraint ; SLSA non revendiqué ; 4 options d'outillage non choisies. Aucun workflow créé (dépôt : 0 workflow vérifié). Base de S01/S02/S11.

### RELEASE_EVIDENCE_AND_GATES.md
- **Rôle :** 6 portes G16-0→5 + fiche d'exécution + dossier de release. **Statut :** PROPOSED.
- **Analyse :** préparation, fusion, candidat (digest), sécurité/interop, recette (36 exigences), promotion (même artefact, accord propriétaire) ; N/A jamais pour un risque critique ; modèle de fiche à dupliquer ; dossier en 6 parties ; changement critique→réexécution ; flaky≠répéter jusqu'au vert. À articuler avec les portes G0–G5 du transfert (G16 = portes internes de livraison, complémentaires).

## 10. `08-OPERATIONS/` (4 fichiers)

### OPERATIONS_GUIDE.md (P17)
- **Rôle :** guide d'exploitation (DEC-21). **Statut :** PROPOSED.
- **Analyse :** RACI candidat 9 fonctions (titulaire+suppléant+canal vérifié exigés, sinon service non prêt) ; cartographie dépendances avant pilote ; rythme d'activités à contractualiser ; comparaison D0–D4 ; supervision (sonde de parcours, silence=INCONNU, pas de secrets dans alertes) ; 5 portes avant production dont restauration bout-en-bout exercée. Cohérent avec REQ-13-26→29 et S07/S09/S11.

### INCIDENT_AND_RECOVERY_RUNBOOKS.md
- **Rôle :** runbooks IR17-01→05. **Statut :** PROPOSED.
- **Analyse :** incident général (détecter, coordonner, contenir sans désactiver MFA, préserver, éradiquer/récupérer avec réconciliation, communiquer) ; **notification Bénin : art. 427 « sans délai », modèle APDP lu seulement par extrait, ne pas importer 72 h RGPD, signaler immédiatement au responsable+conseil** ; compte privilégié compromis ; secret/clé/certificat (révocation côté émetteur, rotation, clés de chiffrement vs signature) ; panne IdP/DNS/état ; restauration sans résurrection en 6 étapes (historique postérieur retrouvé indépendamment, sinon accès fermés). Aucun contact/outil présumé. Base directe de S07/S09.

### SERVICE_LEVELS_AND_ECONOMICS.md
- **Rôle :** SLI/SLO/SLA/RTO/RPO + économie. **Statut :** PROPOSED, aucune valeur engagée.
- **Analyse :** 6 fonctions avec SLI candidats et « fausses preuves à exclure » (200≠accès final, cible non observée≠0 délai, job vert≠restauration) ; fiche objectif vierge À DÉFINIR ; inducteurs de coûts opérationnels + sensibilité ; critères d'invalidation (pas d'opérateur, reprise non exercée, couverture non financée). Les seuils chiffrés du PDF p. 12–13 sont **prévisionnels** et devront être confirmés ici avant service réel.

### OPERATIONS_EXERCISES.md
- **Rôle :** 16 exercices OP17-01→16. **Statut :** PROPOSED, NON EXÉCUTÉS.
- **Analyse :** relais opérateur, SLI synthétique, perte de collecte, facteur admin perdu/usurpation, retrait mesuré, cible inaccessible, logout/rejeu, copies/restauration, réconciliation post-restauration, historique absent, RTO/RPO chronométrés, incident données, secret/clé compromis, coupure après effet, sortie/TCO. Aucun exécuté ; production conditionnée à exercices réels.

## 11. `09-VALIDATION/` (6 fichiers)

### MVP_READINESS_REPORT.md (P18)
- **Rôle :** rapport de maturité. **Statut :** PROPOSED, verdict **BLOCKED** (implémentation cible et pilote réel).
- **Analyse :** justification du verdict vs READY/READY_WITH_LIMITED_OPEN_ITEMS/REQUIRES_REFRAMING ; tableau livrables établis vs réalité ; portes de levée A (décision globale/cadrage), B (qualification avant pilote), C (données réelles/service) cumulatives ; déclencheurs de réorientation ; DEC-22. **État historique d'octobre** : l'approbation PDF v3 rapportée en novembre lève la partie « décision globale sur le cadre » mais pas les preuves techniques (tests, interop, restauration) ni les autorisations ; les portes G1–G5 du transfert restent la référence actuelle.

### DIRECTOR_DECISION_BRIEF.md
- **Rôle :** paquet de décision directeur. **Statut :** PROPOSED.
- **Analyse :** 5 options A–E, résultats M01–M13, responsabilités/argent/risques, 5 points à décider, chemins poursuivre/réorienter/interrompre, questions en suspens (organisation, application, budget, pays, support). Historique : le PDF v3 constitue la réponse rapportée à ce paquet (approbation du cadre), sans PV daté retrouvé dans le dépôt.

### IMPLEMENTATION_BACKLOG.md
- **Rôle :** backlog B00–B16. **Statut :** PROPOSED, aucun ticket autorisé/exécuté.
- **Analyse :** B00 revue directeur, B01 terrain, B02 mandat/inventaire, B03 P03, B04 coûts, B05 identité, B06 IdP/protocoles, B07 MFA, B08 serveur/sessions, B09 retrait par cible, B10 CI, B11 exploitation, B12 UX, B13 revue indépendante, B14 pilote/production, B15 automatisation P1, B16 expansion P2. **Les 12 sprints S01–S12 du PDF opérationnalisent ce backlog** avec efforts chiffrés ; la correspondance est cohérente (B00→S01, B02/B03→S02, B06→S03, etc.).

### COHERENCE_AUDIT.md
- **Rôle :** audit de cohérence P18. **Statut :** PROPOSED.
- **Analyse :** méthode réelle (liens/ancres locaux, comptage 36 REQ/T13, lecture ciblée sémantique) ; **constat corrigé : associations de risques erronées dans matrices P13/P16 et P14/P15** (R21/R40/R33 mal employés), corrigées sans changer exigences/tests ; complétude d'étiquetage ≠ couverture sémantique ; BLOCKED vise MVP cible pas recherche. Honnête et utile ; le registre des risques reste la source du sens.

### LINK_AND_TRACE_AUDIT.md
- **Rôle :** résultats du contrôle local de liens. **Statut :** PROPOSED.
- **Analyse :** à la date P18 : 82 MD, 604 liens locaux, 0 absent, 0 ancre introuvable, 36/36 IDs dans les 3 matrices. **Ces chiffres décrivent l'ancien dossier** ; le dépôt actuel (195 MD, 1 863 liens, 560 cassés vers des pièces volontairement supprimées) a un autre périmètre ; ne pas réutiliser ces chiffres comme état actuel.

### MVP_READINESS_HISTORIQUE.md
- **Rôle :** état initial BLOCKED (avant P03–P18). **Statut :** RESEARCH, historique.
- **Analyse :** liste des manques d'alors (depuis comblés documentairement par P03–P18) ; 5 critères de levée ; PoC fictive permise. Archive utile de la progression ; ne pas confondre avec le rapport final.
## 12. `10-ROADMAP/` (7 fichiers) et `references/` (1 fichier)

### README.md
- **Rôle :** index du lot roadmap (28-10-2026). **Statut :** PROPOSED / RECOMMENDATIONS NON APPROUVÉES.
- **Analyse :** renvoie aux 6 documents du lot ; rappelle P18 BLOCKED et le cahier directeur antérieur conservé. En-tête historique : le PDF v3 approuvé postérieur prime (écart X01 déjà documenté en consolidation).

### ROADMAP.md
- **Rôle :** 12 sprints, charges, jalons, critères. **Statut :** PROPOSED (lu au tour précédent).
- **Analyse :** S01–S12 = 194 h agent + 92 h humain = 286 h ; 71,5 j de 4 h ; 24–36 semaines ; critères de fin par sprint. **Repris et approuvé par le PDF v3 p. 10–11** (mêmes charges) ; les critères chiffrés du PDF sont prévisionnels. Premier sous-sprint SS-01-1.

### STACK_ARCHITECTURE.md
- **Rôle :** stack principale et alternatives. **Statut :** PROPOSED (lu au tour précédent).
- **Analyse :** pile React/TS + Node LTS/TS + Keycloak + PostgreSQL + BFF ; alternatives et repli ; sécurité par couche. **Validée en versions précises par le PDF v3 p. 8** (Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS, Express 5, openid-client 6, React 19/Vite, Debian/OCI/Compose/Nginx, Vitest/Playwright).

### GOUVERNANCE.md
- **Rôle :** décisions, hypothèses, risques, portes du lot roadmap. **Statut :** PROPOSED (lu au tour précédent).
- **Analyse :** portes et arbitrages alignés sur P01–P18 ; historique, complété par la gouvernance de transfert (G0–G5) et les prompts révisés.

### COUTS_FAISABILITE.md
- **Rôle :** ressources, scénarios économiques, plafonds de connaissance. **Statut :** PROPOSED, aucune dépense autorisée.
- **Analyse :** sandbox agent observée alors (2 vCPU, ~1,9 Gio RAM, ~21 Gio, pas de Docker) ≠ poste utilisateur ≠ hébergement ; Keycloak ≥2 Go conteneurisé ; repères datés (GitHub Free 2 000 min, Team 4 USD, Hetzner 6,49 € prix d'appel incohérent avec calculateur, Let's Encrypt DV gratuit mais exploitation payante, Cloudflare email 3 000 puis 0,35 USD/1 000, Twilio Bénin 0,2985 USD/segment) ; 3 scénarios (minimal local 0 dépense nouvelle, MVP exploitable devis inconnus, montée en charge inconnue) ; formule coût par sprint et TCO N mois ; aucune dépense effectuée. Cohérent avec l'approche « pas d'achat sans besoin documenté ».

### SOURCES.md
- **Rôle :** sources actualisées du lot roadmap (28-10-2026). **Statut :** documentation éditeur, non devis.
- **Analyse :** 18 sources datées avec limites : Keycloak 26.8.1/Java 21/PostgreSQL 18→14, correctifs 26.7.5, PostgreSQL 14 EOL 12-11-2026, Node 24 LTS, Express 5 + **CVE-2026-111181 (body-parser 2.4.0, inflate:false temporaire)** — repris dans l'annexe B du PDF ; openid-client v6 ESM Node 20+ ; NIST/RFC ; GitHub plans/protections (protection classique privée pas sur Free) ; Hetzner/LE/Cloudflare/Twilio ; SGG lois. À revalider à l'implémentation (versions/CVE/prix).

### AUDIT_INVENTAIRE.md
- **Rôle :** audit de conservation de l'ancien workspace + inventaire des 82 MD préexistants. **Statut :** RESEARCH, 28-10-2026.
- **Analyse :** méthode intégrale UTF-8 (832 259 caractères) avec limite explicite (lecture automatisée ≠ relecture humaine exhaustive) ; ancien workspace non-Git ; 0 doublon exact entre 82 MD ; blueprint original = copie references/BLUEPRINT (SHA identique) ; cahier directeur antérieur PROPOSED conservé ; archives ZIP conservées ; **0 suppression/déplacement/archivage** ; table des 82 fichiers avec dépendants/statut/valeur/action (tous « conserver ») ; livrables du lot roadmap listés. **Document historique précieux** : il décrit l'ancien environnement (82 MD + ZIP + uploads), pas le dépôt actuel (195 MD, Git, sans ZIP) ; les suppressions ultérieures sont volontaires (décision utilisateur) et ne contredisent pas sa règle de conservation d'alors.

### references/BLUEPRINT.md
- **Rôle :** blueprint directeur v1.0, source de cadrage initiale (C01). **Statut :** cadre de référence directeur (orientations confirmées D-01→D-08, choix techniques non approuvés à l'époque).
- **Analyse (lecture intégrale, 1 627 lignes) :** 21 sections. Vision plateforme auth+accès avec services (D-01), sécurité proportionnée (D-05), contraintes locales smartphones/connectivité/postes partagés (D-06), vision régionale Bénin→Afrique (D-07) ; non-confirmés explicites (pilote, IdP, stack, cloud, budget…) ; 4 domaines A authentification / B identités / C fédération-sessions / D autorisation avec 5 options de frontière ; 5 scénarios A–E ; méthodes à évaluer (passkeys, clés, OTP, push, certificats, adaptatif) ; 12 principes de sécurité, 22 menaces minimales, 14 étapes de cycle de vie ; UX connectivité instable/postes partagés/accessibilité ; architecture logique/déploiement/multi-tenant/interop/API/données ; exigences testables sans chiffres inventés ; DevSecOps 15 types de tests et 11 critères de blocage ; exploitation/continuité/incidents ; TCO et modèles commerciaux ; **7 phases de recherche avec portes** (différentes des 18 phases P01–P18 et des 12 sprints) ; 56 livrables cibles ; risques R-01→05 et inconnues P0/P1/P2 ; 12 règles de collaboration (ne pas implémenter trop tôt, valider les phases, sources primaires). **Cohérence forte avec tout le corpus dérivé et le PDF v3** ; le PDF concrétise ses orientations sans le contredire ; ses portes de validation par phase restent la philosophie des G0–G5.
## 13. `Consolidation-Partie-I/` (7 fichiers) — lecture complète

### 00-REFERENCE-GLOBALE-EM-AUTH.md
- **Rôle :** référence globale de consolidation (lu au tour 1). **Statut :** actif, hiérarchie des sources.
- **Analyse :** pose la primauté du PDF v3 approuvé, distingue historique/recherche/approuvé, renvoie aux 6 autres fichiers ; base de la réconciliation documentaire.

### 01-SOURCES-ET-PHASES.md (252 lignes, lu intégralement sur deux passes)
- **Rôle :** table d'inventaire de tout le corpus + transmissions par phase. **Statut :** consolidation active.
- **Analyse :** inventaire ligne à ligne (Documentation, anciens cahiers DOCX/PDF supprimés depuis, Sprints S01–S12 avec noms exacts des 60 fiches SS, uploads) ; **avoue explicitement que l'inventaire ≠ lecture intégrale de chaque fichier** (les rapports de phase et documents nécessaires ont été lus, les autres inventoriés) — c'est précisément la lacune que la présente passe exhaustive comble ; table P01→P18 « question/recommandation historique → limite → dépendance suivante » ; liens `../../EM-AUTH/...` hérités de l'ancien workspace (cassés dans le dépôt actuel, cohérent avec les 560 liens cassés volontaires).

### 02-EXIGENCES-ET-INDICATEURS.md
- **Rôle :** exigences et indicateurs consolidés (lu au tour 1). **Statut :** actif.
- **Analyse :** relie les 36 REQ du PDF aux REQ-13 historiques et aux indicateurs prévisionnels ; base de la matrice de conformité à construire en S01/S04+.

### 03-ARCHITECTURE-ET-FLUX.md
- **Rôle :** architecture/stack/flux consolidés. **Statut :** familles retenues au PDF, rien d'installé/vérifié.
- **Analyse :** 10 composants avec frontières (Nginx, React 19/Vite, BFF Node/TS/Express, Keycloak 26.x, PostgreSQL 18.x, sauvegardes/supervision, opérateurs, extensions hors tranche) ; stack détaillée 11 lignes avec alternatives = propositions de modification à valider ; **6 flux F1 qualification → F2 enrôlement/connexion → F3 récupération → F4 retrait → F5 incident/reprise → F6 sortie**, chacun avec erreurs/contrôles/T13 non exécutés ; outils/services avec actions avant usage. **Carte opérationnelle la plus directement exploitable pour les sprints S03–S11.**

### 04-RESSOURCES-COMPLEMENTAIRES.md
- **Rôle :** analyse critique de la recherche EM-Cloud Secure (autre projet). **Statut :** analyse, aucune adoption.
- **Analyse :** lecture structurée des sections A–F ; garde-fous explicites : Fastify/Better Auth/Drizzle/Casbin ne remplacent pas la pile approuvée ; DLP/agents Windows/Android hors périmètre EM AUTH ; shadcn/ui + TanStack Table = options UI à évaluer (licences/accessibilité) ; OWASP/ASVS = références pour T13 ; immudb/OCSF/ECS = pistes logs non retenues ; **correction d'erreur : RFC 8555 = ACME, pas mTLS** ; inventaire complet du tableau de synthèse tiers (≈70 entrées avec licences/priorités rapportées, à revérifier). Empêche la contamination de périmètre entre les deux projets.

### 05-DECISIONS-ET-RISQUES.md
- **Rôle :** décisions/risques consolidés (lu au tour 1). **Statut :** actif.
- **Analyse :** synthétise DEC/risques et les écarts X entre historique et PDF ; complète la gouvernance de transfert.

### 06-GIT-ET-CONFIGURATIONS.md
- **Rôle :** état Git/configurations (lu au tour 1). **Statut :** actif.
- **Analyse :** décrit l'ancien workspace non-Git et le registre des configurations externes ; le dépôt GitHub actuel (créé 03-11-2026) est postérieur ; registre des comptes/domaines/services à tenir à jour dès S02/S03.
## 14. `Audit-agentique/` (4 fichiers) — lecture complète

### 00-AUDIT-FINAL-ECOSYSTEME.md
- **Rôle :** audit de l'écosystème agentique (lu au tour 1, 03-11-2026). **Statut :** constat daté.
- **Analyse :** verdict « oui sous conditions » pour la contribution documentaire ; capacidades critiques non vérifiées ; à refaire dans chaque nouvel environnement (le présent dépôt Arena constitue un nouvel environnement : Git réel désormais disponible, contrairement au constat d'alors).

### 01-MATRICE-CAPACITES.md
- **Rôle :** matrice de ~40 capacités × sprints + 13 étapes × 7 niveaux (P/D/C/E/T/V/M). **Statut :** CONFIRMÉ / SOUS CONDITIONS / PARTIEL / NON DISPONIBLE / NON VÉRIFIÉ / NON NÉCESSAIRE.
- **Analyse :** à sa date : fichiers/shell/tests synthétiques CONFIRMÉS ; dépôt réel, push, CI, Docker, Keycloak/PostgreSQL, Playwright, WebAuthn, double contrôle, retrait par cible, sauvegarde, juridique = NON VÉRIFIÉS ; Node 20 ≠ 24 ; MCP NON NÉCESSAIRE au MVP. **Mise à jour dans l'environnement actuel** : dépôt Git réel + gh authentifié CONFIRMÉS (branche dédiée, pas de PR) ; Node 22.22.3 ≠ 24 ; Docker/navigateurs toujours absents ; le reste inchangé. Sert de grille de réévaluation au démarrage de chaque sous-sprint.

### 02-COLLABORATION-ET-PREPARATION.md
- **Rôle :** workflow VS Code / agent / GitHub sans PR. **Statut :** guide proposé.
- **Analyse :** incompatibilité signalée entre dépôt privé à PR obligatoire et interdiction de PR (à vérifier côté règles — ici rulesets vides, protection main non vérifiable 403) ; guide humain de relevé Git sans secrets ; séquence contrôlée en 8 étapes (mandat distinct doc/code, branche dédiée, test-first, commit ciblé, push autorisé, revue utilisateur, fetch≠merge, checkpoint) ; données à réunir (OS/RAM/virtualisation, équipe, second approbateur, environnement Node 24/conteneurs, budget). **Règles reprises par le prompt de transfert 07 et respectées dans la présente mission.**

### 03-OPTIONS-ET-DECISIONS.md
- **Rôle :** comparaison des environnements et décisions restantes. **Statut :** options, pas décisions.
- **Analyse :** 4 environnements (agentique actuel, machine locale, hybride recommandé à étudier en premier, distant alternatif) sur 7 critères ; modèle local non requis ; limites et reprises (dépôt, Docker, authentificateurs, consoles graphiques, support/juridique, persistance, pilote) ; ordre de reprise en 5 points (dépôt sans PR → poste → équipe/budget → réconcilier Sprints avec PDF + instruction explicite → portes/mandats/test-first/checkpoints). Cohérent avec l'état actuel : l'instruction explicite de démarrer un sous-sprint n'a pas encore été donnée.

## 15. `Audit-transfert/` (10 fichiers) — état de lecture

### 00-RAPPORT-AUDIT.md — LU INTÉGRALEMENT
- **Rôle :** audit du workspace avant transfert (03-11-2026). **Statut :** analyse/plan proposés à l'époque.
- **Analyse :** 197 fichiers recensés alors (187 MD, 4 PDF, 2 DOCX, 3 ZIP) ; lecture automatisée de 193 fichiers avec limite explicite (pas de comparaison sémantique exhaustive) ; sources de vérité hiérarchisées (PDF v3 SHA conforme, notice, roadmap validée selon utilisateur, consolidation, sprints historiques, P01–P18, audit agentique) ; chronologie V1→V2→V3 (approbation rapportée, PV absent) ; doublons SHA (PDF officiel=original ; blueprint=copie) ; ZIP : dossier 82 (1 différent INDEX), première-tranche 14 (10 différents), roadmap 89 (tous identiques, seul candidat suppression sous conditions) ; contradictions à réconcilier (cahier « non approuvé », stack « candidate », J0≠G0, EM-Cloud Secure ≠ EM Auth, critères prévisionnels) ; structure cible logique ; 4 points bloquants avant partie II. **Le dépôt actuel (195 MD + 1 PDF, sans ZIP/DOCX/uploads) est l'aboutissement du transfert décrit ; les absences sont volontaires.**

### 01-REGISTRE-INTEGRAL.md — LU INTÉGRALEMENT
- **Rôle :** registre intégral des 206 fichiers de l'ancien workspace (instantané 03-11-2026). **Statut :** classification + proposition, pas comparaison sémantique exhaustive.
- **Analyse :** 193 textes extraits sans erreur ; 10 entrées système/cache pip « NE PAS TOUCHER » ; 4 cahiers V1/V2 « REMPLACÉ/ARCHIVER LOGIQUEMENT » (28+4+1+1 liens entrants) ; PDF v3 « VALIDÉ officiel, 9 liens entrants, référence unique » ; 7 consolidation « ACTIF SECONDAIRE, vérifier liens » ; 82 fichiers Sprints « PLAN HISTORIQUE À RÉCONCILIER » avec liens entrants par fichier (README 9–12, fiches 4–7) ; 102 recherche « COMPLÉMENT HISTORIQUE, PDF prime, pas de fusion sans vérification » (SOURCE_REGISTER 55 liens, ROADMAP 43, REQUIREMENTS 34, LEGAL_ASSESSMENT 29…) ; 3 ZIP « ARCHIVE HISTORIQUE » ; 4 uploads « PROTÉGÉE ». **Confirme la structure et les rôles ; les liens entrants comptés expliquent une partie des 560 liens cassés actuels (cibles volontairement retirées).**
### 02-EVOLUTION-ET-DECISIONS.md — LU INTÉGRALEMENT
- **Rôle :** évolution des 18 phases + chronologie des cahiers + registre des divergences. **Statut :** synthèse d'audit.
- **Analyse :** table P01→P18 « résultats successifs / valeur autonome / conserver » (bilans ≠ résumés exhaustifs, études+protocoles+exercices complémentaires) ; INITIAL_SECURITY et ARCHITECTURE_OPTIONS non doublons ; chronologie cahiers (P13 0.1 → V1 → V2 modèle MLOps → V3 approuvée) ; **registre des changements** : stack candidat→retenu, OIDC conditionnel→retenu/SAML reporté, WebAuthn recommandé→exigé pour privilèges, seuils→cibles prévisionnelles, J0 non obtenu→G0 documentaire satisfait, retrait immédiat nouvelle connexion + délais par cible à convenir, sprints à réconcilier, P18 BLOCKED à réévaluer. **Document pivot de la réconciliation historique↔v3 ; cohérent avec mes constats.**

### 03-PLAN-NETTOYAGE.md — LU INTÉGRALEMENT
- **Rôle :** plan de nettoyage contrôlé soumis à validation. **Statut :** PROPOSÉ à l'époque, depuis exécuté selon décisions utilisateur (06).
- **Analyse :** conservations (PDF, originaux, sprints, recherches, ZIP historiques) ; exclusion logique des V1/V2 du paquet actif sans destruction ; réconciliation des 24 fichiers prompts/README par surcouche ou révision traçable ; seul candidat suppression = roadmap.zip sous 5 conditions ; structure cible logique ; procédure en 5 étapes ; 4 décisions demandées. L'état actuel du dépôt reflète les choix opérés ensuite (suppressions volontaires confirmées par l'utilisateur).

### 04-INVENTAIRE-ARCHIVES.md — LU INTÉGRALEMENT
- **Rôle :** inventaire comparé des 3 ZIP (185 entrées, SHA-256 + CRC). **Statut :** constat historique.
- **Analyse :** dossier.zip 82 entrées (81 identiques, INDEX.md différent) ; premiere-tranche.zip 14 (10 différentes = registres gouvernance d'avant P03–P18, témoins historiques uniques) ; roadmap.zip 89 (toutes identiques). Les ZIP ne sont plus dans le dépôt (suppression volontaire) ; ce document reste la trace de leur contenu et des écarts.

### 05-JOURNAL-REVISION-PROMPTS.md — LU INTÉGRALEMENT
- **Rôle :** journal des 12 révisions de prompts (03-11-2026), SHA-256 avant/après + diff exact par sprint. **Statut :** révision autorisée et effectuée ; originaux dans une archive ZIP (absente du dépôt actuel).
- **Analyse :** chaque PROMPTS-SOUS-SPRINTS.md a reçu (1) la notice de priorité du 03-11 (PDF v3 prévaut, stack validée en familles, jamais de PR, pas de push protégé, checkpoint par sous-sprint) et (2) le remplacement de « cahier non réputé approuvé » par « cahier officiel v3 approuvé selon confirmation utilisateur » ; S01 : consignes 01.1/01.2 réécrites (ne plus « conserver le cahier soumis », ne plus rédiger de nouveau cahier, MLOps historique seulement). **README et fiches SS NON modifiés → statuts historiques à contextualiser en lisant chaque sprint.** Les 12 SHA après révision permettent de vérifier l'intégrité des prompts actuels.
### 06-ETAT-NETTOYAGE-ET-TRANSFERT.md — LU (tour 1)
- **Rôle :** état des opérations de nettoyage/transfert. **Analyse :** opérations effectuées vs en attente ; cohérent avec le dépôt actuel.

### 07-PROMPT-TRANSFERT-EM-AUTH.md — LU INTÉGRALEMENT (290 lignes, 17 sections)
- **Rôle :** prompt maître de reprise et développement contrôlé. **Statut :** directive de mission (la présente session en est l'application côté audit).
- **Analyse :** §0 comprendre/inventorier/auditer d'abord, aucune implémentation, arrêt après rapport initial ; §1 principes absolus (PDF prioritaire, pas de PR, pas de push main/protégé, pas de merge/rebase/reset/force sans accord, secrets jamais exposés, transfert≠autorisation de coder) ; §2 contexte (rédacteur ANIAMBOSSOU Stane, destinataire EDOH Agnitè Maxim W. S., une organisation/une app web interne, données fictives d'abord, exclusions SAML/SCIM/facturation/multitenant/HA/hors-ligne) ; §3 hiérarchie + SHA du PDF ; §4 les 18 phases documentaires ≠ sprints exécutés, chronologie, Roadmap-ingenierie supprimé ; §5 chemins historiques à retrouver ; §6 stack retenue p. 8–9 ; §7 les 36 exigences résumées sujet par sujet ; §8 sécurité/données/critères prévisionnels p. 12–13 ; §9 roadmap 12 sprints 286 h (194 A + 92 H), capacité étudiante 8–12 h/sem à confirmer ; §10 portes G0–G5/J0–J5 distinctes ; §11 audit réel du dépôt en 7 étapes ; §12 documentation des commandes et interventions humaines ; §13 Git sans PR ; §14 développement par sous-sprint en 9 étapes (test-first, rouge fonctionnel vs BLOCKED infrastructure, mêmes assertions, preuves expurgées, commit/push sous mandat, arrêt à chaque checkpoint) + statuts ; §15 suivi documentaire ; §16 limites ; §17 rapport initial obligatoire en 7 points + phrase de clôture imposée. **La présente mission suit ce cadre : audit seul, aucun développement, rapport final avec la phrase d'attente.**

### 08-CHECKLIST-TRANSFERT.md — LU INTÉGRALEMENT
- **Rôle :** checklist de complétude du transfert (03-11-2026). **Statut :** bilan honnête.
- **Analyse :** COUVERT (historique, phases, audit, cahier, vision, stack, exigences, roadmap, prompts révisés, Git sans PR, test-first, G1–G5) ; PARTIEL (nettoyage) ; NON RÉCUPÉRÉ (modèle intégral distinct de prompt) ; NON EFFECTUÉ alors (transfert matériel) ; EN ATTENTE (suppression ZIP) ; NON ÉTABLIS (juridique, budget, pilote, sécurité indépendante). **Le transfert matériel a depuis eu lieu (dépôt GitHub actuel) ; les réserves techniques/juridiques demeurent.**

### 09-COMPTE-RENDU-FINAL.md — LU (tour 1)
- **Rôle :** compte rendu final de la mission de transfert. **Analyse :** clôture documentaire honnête, pas de déclaration de transfert entièrement achevé à l'époque.

## 16. Avancement de la passe exhaustive (mis à jour à chaque tour)

- **[Section harmonisée en fin de mission — l'état final fait foi en §19.]** Couverture atteinte : **196/196 fichiers suivis lus intégralement et consignés** — Documentation 92 (4 MD racine + PDF 14 p. + 86 MD 00→10 + references/BLUEPRINT.md), Sprints 82 (§17), Audit-transfert 10 (§15), Consolidation-Partie-I 7 (§13), Audit-agentique 4 (§14), racine Blueprint 1 = EM-Cloud-Secure (§18).
- Rectification : le décompte « 102 MD » venait du REGISTRE-INTEGRAL de l'ancien workspace ; le dépôt actuel contient **86 MD dans 00→10** (25+4+9+12+7+3+5+4+4+6+7), vérifié par `git ls-files`.
- Aucun fichier existant modifié, aucun commit/push, aucune implémentation ; seul ce registre a été créé.
## 17. `Sprints/` (82 fichiers) — lecture exhaustive par sprint

**Constat transversal (valable pour les 12 dossiers) :** chaque sprint contient README (plan détaillé, non exécuté), PROMPTS-SOUS-SPRINTS (révisé le 03-11 avec notice de priorité PDF v3 + tronc commun + prompts par sous-sprint) et fiches SS (objectifs, entrées, activités, contrôles, sorties, risques, estimations A/H). Tous les README/fiches conservent les formulations historiques d'avant v3 (« cahier proposé/soumis non approuvé », « stack recommandée à confirmer », liens vers Cahier-des-charges-modele.docx et ../../../EM-AUTH/... aujourd'hui cassés) : **la notice des prompts et le PDF v3 priment** ; aucun sprint n'est exécuté. Les estimations par sous-sprint totalisent exactement les charges de la roadmap (194 A + 92 H = 286 h).

### Sprint-01 — Validation et cadrage (6 fichiers, 14 h = 10 A + 4 H) — LU 6/6
- README/PROMPTS/SS-01-1 lus au tour 1 ; SS-01-2 (3+1 h) : revue du cahier vs sources et modèle éditorial, « prêt à soumettre » ≠ « approuvé » — **obsolète sur ce point : le prompt révisé interdit de rédiger un nouveau cahier, le PDF v3 est déjà approuvé** ; SS-01-3 (3+1 h) : matrice 36 exigences/T13, seuils ouverts (retrait par cible, RTO/RPO, SLO, fraîcheur), exemple de fiche REQ-13-12, préparation test-first sans exécution ; SS-01-4 (2+1 h) : paquet d'arbitrage, matrice de décisions (cahier, cas/propriétaires, stack, G2, données/budget, seuils), transition S02, EN ATTENTE si pas de décision. **Premier sous-sprint candidat SS-01-1 (2+1 h) confirmé par la roadmap.**

### Sprint-02 — Contraintes, risques et préparation (6 fichiers, 14 h = 10 A + 4 H) — LU 6/6
- README : inventorier contraintes réelles (poste, temps, domaine, application, équipe, exploitation), préparer G1 et G2 distinctes ; capacité étudiante 8–12 h/sem à confirmer ; 0 dépense nouvelle prévue ; définition de terminé en 6 points ; risques propres (sandbox≠poste, estimation≠disponibilité, pilote inventé, scénario≠contrôle, mauvais sens des risques, autorisation doc≠permission technique).
- PROMPTS : notice 03-11 + tronc commun « cahier officiel v3 approuvé selon confirmation utilisateur » + 4 prompts (02.1 contraintes, 02.2 données/frontières, 02.3 risques/preuves, 02.4 arbitrage).
- SS-02-1 (2+1 h) : questionnaire minimal (poste OS/CPU/RAM/virtualisation, temps, cas, exploitation, budget/domaine, stack), Keycloak 2 Go ne dimensionne pas le poste ; SS-02-2 (3+1 h) : cartographie logique acteurs/données/flux/frontières, responsabilités IdP/BFF/application, P03 à qualifier ; SS-02-3 (3+1 h) : correspondances prioritaires scénario→REQ/T13 (05 phishing, 08 reprise, 12 retrait, 14 autorisation, 18/21 session/panne, 27 restauration), critères négatifs, pas de score inventé ; SS-02-4 (2+1 h) : paquet G1/G2, questions à présenter, transition S03 sans lancer le banc.
### Sprint-03 — Banc synthétique et fondations (7 fichiers, 26 h = 18 A + 8 H) — LU 7/7
- README : banc de laboratoire isolé/réversible avec **Keycloak et PostgreSQL réels** + données fictives ; G2 obligatoire avant toute installation/exécution ; méthode test-first distinguant rouge fonctionnel vs BLOCKED infrastructure ; pas de tag `latest` en preuve ; CI privée ou repli local documenté (repli ≠ protection équivalente) ; définition de terminé en 6 points ; risques (pas de G2, versions vulnérables, fuite secret, exposition, rouge par panne, protections CI supposées, suppression accidentelle).
- PROMPTS : notice + tronc commun G2 + 5 prompts (mandat, versions, tests/CI, banc, bilan).
- SS-03-1 (3+1 h) : fiche de mandat (machine, opérateur, téléchargements, réseau, volumes, plafond, arrêt), sandbox≠poste, règles d'arrêt ; SS-03-2 (4+2 h) : matrice versions/licences/digests/avis (compatibilité Keycloak/PostgreSQL/Java, body-parser à revalider), pas de latest ; SS-03-3 (4+2 h) : catalogue de tests (config, séparation données, disponibilité=précondition, secrets), CI GitHub Free privé sans protection classique → vérifier plan ; SS-03-4 (4+2 h) : montage du banc sous mandat, ports locaux, mêmes assertions, arrêt non destructif par défaut ; SS-03-5 (3+1 h) : bilan, états distincts CI/protections, préparation S04 (OIDC Code+PKCE, state/nonce/issuer/audience/redirect, session/CSRF) sans le lancer. **Docker absent ici → SS-03-4 a priori BLOCKED sans décision explicite.**
### Sprint-04 — Intégration OIDC et BFF synthétique (7 fichiers, 24 h = 16 A + 8 H) — LU 7/7
- README : connexion app fictive → BFF → Keycloak réel, Code + PKCE S256, session serveur, CSRF, autorisation côté ressource ; client confidentiel, state/nonce/verifier à usage unique, redirect exacte, validation issuer/audience/signature/algorithme/expiration ; cookie HttpOnly/Secure/SameSite + rotation ; jetons jamais dans URL/logs/localStorage ; **9 scénarios S04-T01→T09** (nominal, state, nonce, issuer/audience/signature/expiration, redirect/PKCE, cookie/CSRF, droits, panne, journaux/arrêt) tous NON EXÉCUTÉS ; correspondances REQ-13-14/16/18/21/36 ; doubles contrôlés pour jetons malformés ≠ réponse Keycloak réel.
- PROMPTS : notice + tronc commun G2 couvrant S04 + 5 prompts.
- SS-04-1 (3+1 h) : portée G2 explicite S04, preuves S03 réelles exigées ; SS-04-2 (3+2 h) : contrat OIDC pas à pas, frontières, menaces (callback rejoué, fixation, CSRF, ID token≠access token) ; SS-04-3 (4+2 h) : tests avant code, fiche de preuve type, refus sûr déjà PASS conservé ; SS-04-4 (4+2 h) : implémentation minimale sous mandat, mêmes assertions, pas d'IdP maison ; SS-04-5 (2+1 h) : bilan, ce que S04 ne démontre pas (MFA, récupération, révocation globale), relais S05.
### Sprint-05 — MFA, enrôlement, récupération (7 fichiers, 26 h = 18 A + 8 H) — LU 7/7
- README : WebAuthn pour privilèges/actions sensibles (origine, RP ID, challenge, UV selon politique ; pas d'AAL automatique) ; récupération = preuve indépendante + **deux personnes habilitées distinctes** (nouveau contact ≠ preuve) ; pas de bascule silencieuse OTP/SMS ; retrait facteur ≠ révocation sessions/copies synchronisées ; **10 scénarios S05-T01→T10** NON EXÉCUTÉS ; 4 niveaux de preuve (double, virtuel, physique, simulation humaine) jamais interchangeables ; REQ-13-04/05/08/09/10/20/30/31.
- PROMPTS : notice + tronc commun (pas de phishing réel, pas d'achat d'authentificateur, expurge biométrie/QR/PIN) + 5 prompts.
- SS-05-1 (3+1 h) : mandat S05, inventaire appareils/rôles fictifs ; SS-05-2 (3+2 h) : politique candidate, parcours, exceptions ; SS-05-3 (4+2 h) : tests avant config, fiche de preuve S05-T07 ; SS-05-4 (5+2 h) : essais sous mandat, 8 activités, arrêt/conservation ; SS-05-5 (3+1 h) : bilan, relais S06 (retrait multi-cibles). **Authentificateurs physiques et second opérateur non disponibles ici → limites documentées, pas PASS extrapolé.**
### Sprint-06 — Cycle de vie, sessions, révocation (7 fichiers, 30 h = 20 A + 10 H) — LU 7/7
- README : suspension/retrait sur cibles de laboratoire ; **protocole de mesure t0→t4** (ordre, traitement source, effet IdP, dernier refus stable, confirmation) avec cadence/horloges/incertitude ; JWT autonome = fenêtre résiduelle à mesurer par cible ; seuil laboratoire ≠ seuil métier (métier absent = conclusion INCONNUE) ; **10 scénarios S06-T01→T10** NON EXÉCUTÉS ; REQ-13-11/12/13/14/18/19/21/31/36 ; API de test « réelle » = exécutée en labo, pas cliente.
- PROMPTS : notice + tronc commun (désactivation/rejeu/panne sous mandat) + 5 prompts.
- SS-06-1 (4+2 h) : mandat, inventaire des cibles ; SS-06-2 (4+2 h) : contrat de retrait, fiche de cible, t0–t4 ; SS-06-3 (4+2 h) : tests avant comportement, fiche S06-T04 ; SS-06-4 (4+2 h) : essais 8 activités, mesure par cible, non-régression API ; SS-06-5 (4+2 h) : bilan, relais S07 (durcissement/CI). **Sprint le plus chargé avec S10 (30 h) ; cœur de la preuve de révocation exigée par le PDF.**
### Sprint-07 — Durcissement, dépendances, CI sécurisée (7 fichiers, 26 h = 18 A + 8 H) — LU 7/7
- README : chaîne non fiable→runner isolé sans secrets→revue distincte+règles de branche→artefact digest+SBOM/provenance→examen ; pas de déploiement auto ; GitHub Free privé sans protection classique (à revérifier) ; marqueurs de secrets **non fonctionnels** uniquement ; **10 scénarios S07-T01→T10** (dépendances, body-parser si présent, marqueur secret, contribution non fiable, branche/revue, SAST, image, SBOM, régression, exception) NON EXÉCUTÉS ; REQ-13-22/23/34/36.
- PROMPTS : notice + tronc commun + 5 prompts.
- SS-07-1 (3+1 h) : mandat, moyens forge/plan/réviseur ; SS-07-2 (4+2 h) : inventaire versions résolues (transitives), avis à jour, durcissement, SBOM limites ; SS-07-3 (4+2 h) : tests des politiques avant règles, isolation runners, fiche S07-T03 ; SS-07-4 (4+2 h) : scans/contrôles sous mandat, preuve de branche protégée sinon BLOCKED, pas d'équivalence repli local ; SS-07-5 (3+1 h) : bilan, relais S08. **Ici : dépôt privé réel disponible, protection main non vérifiée (403), 0 workflow → la preuve de branche/CI reste à établir sous mandat.**

### Sprint-08 — Fiabilité, sauvegarde, reprise (7 fichiers, 26 h = 18 A + 8 H) — LU 7/7
- README : copies chiffrées isolées, restauration sur **cible distincte** avec communications externes neutralisées, **réconciliation des retraits post-sauvegarde depuis trace indépendante** (absente = accès fermés + INCONNU) ; mesure **t0/tp/tr/tv** (tp = dernier point réellement récupérable ≠ fin de copie) ; RTO/RPO = objectifs à décider, pas des mesures ; **10 scénarios S08-T01→T10** NON EXÉCUTÉS ; REQ-13-21/22/26/27/28/29/34/35 ; échec critique bloque la porte pilote.
- PROMPTS : notice + tronc commun (pas de notification réelle, isolation restauration) + 5 prompts.
- SS-08-1 (3+1 h) : mandat, règles d'arrêt (cible=source, route externe, clé manquante) ; SS-08-2 (4+2 h) : stratégie clés/récupération, protocole de mesure ; SS-08-3 (4+2 h) : tests avant config, fiche S08-T05 ; SS-08-4 (4+2 h) : exercices 8 activités (copie, corruption, restauration, réconciliation, pannes DB/IdP/SMTP, mesures) ; SS-08-5 (3+1 h) : bilan, relais S09. **Aligné avec IR17-05 et OP17-08/09/10/11.**

### Sprint-09 — MVP synthétique intégré, sécurité, UX (7 fichiers, 24 h = 16 A + 8 H) — LU 7/7
- README : parcours E2E sur pile de laboratoire réelle, **checklist M01→M13** (13 besoins avec limite/preuve future chacun), **10 scénarios S09-T01→T10** (enrôlement, connexion+sensible, récupération, retrait, poste partagé, coupure avant/après effet, clavier/assistance, restauration, journaux, sortie/coûts) NON EXÉCUTÉS ; **jalon J2** conditionné à intégration+sécurité+UX+support+restauration démontrés ; G3 distincte ; pas de validation métier sans utilisateurs réels.
- PROMPTS : notice + tronc commun (G3 séparée, pas de recrutement implicite) + 5 prompts.
- SS-09-1 (3+1 h) : mandat, cadre éthique/juridique si participants ; SS-09-2 (3+2 h) : matrice besoins/exigences/parcours/preuves, critères J2 ; SS-09-3 (4+2 h) : tests E2E avant changement, fiche S09-T06 (coupure post-effet = INCONNU, pas de réémission aveugle) ; SS-09-4 (4+2 h) : essais intégrés 7 activités ; SS-09-5 (2+1 h) : bilan J2 motivé, questions G3/S10. **S09 = J2 (MVP synthétique), pas un pilote.**

### Sprint-10 — Préparation et conduite conditionnelle d'un pilote autorisé (7 fichiers, 30 h = 20 A + 10 H) — LU 7/7
- README : **séquence anti-circularité des portes** (la roadmap place le choix du client « après G3 » alors que G3 l'exige : préparation → essais préalables limités sous mandat écrit → décision G3 par responsables habilités → pilote autorisé → bilan, G4/G5 ensuite) ; aucun client/application/fournisseur/budget établi dans les sources → préparation documentaire possible, **pilote réel BLOCKED** ; tableau des 7 domaines de preuve G3 (organisation, valeur, sécurité indépendante, interop/révocation, données/droit, exploitation, budget/décision) ; **consentement non présumé base systématique** (contexte d'emploi) ; pseudonymisation ≠ anonymisation ; **10 scénarios S10-T01→T10** NON EXÉCUTÉS ; **J3** seulement si pilote réel décidé et satisfait.
- PROMPTS : notice 03-11 présente + tronc commun (aucun contact tiers/pilote sans mandat, G3 distincte) + 5 prompts.
- SS-10-1 (4+2 h) : état J2 réel, critères de sélection, registre de permissions ; SS-10-2 (4+2 h) : cas/application/flux, questions juridiques au conseil local (pas d'avis inventé, pas de délai APDP inventé), clauses à valider ; SS-10-3 (4+2 h) : tests d'abord + dossier G3, fiche preuve S10-T05 (retrait par cible), revue sécurité **indépendante de l'auteur** ; SS-10-4 (4+2 h) : pilote uniquement post-G3 + autorisations cumulatives, pas de crypto/protocole maison, pas de conversion en exploitation sans G4 ; SS-10-5 (4+2 h) : bilan J3 motivé, relais S11/G4. **Cohérent avec P18 BLOCKED et la gouvernance G0→G5.**

### Sprint-11 — Préparation exploitation et décision G4 (7 fichiers, 24 h = 16 A + 8 H) — LU 7/7
- README : organisation soutenable (rôles, suppléants, plages — **un étudiant seul ≠ astreinte 24/7**) ; runbooks (panne IdP/DB/réseau, compromission, secret divulgué, collecte interrompue, restauration, TLS, récupération sensible, sortie) ; **SLI/SLO/SLA distingués**, RTO/RPO et seuil de retrait à convenir (aucun chiffre inventé) ; mesures t0/tp/tr/tv reprises de S08 ; **11 scénarios S11-T01→T11** NON EXÉCUTÉS (relais, sonde absente, compromission compte/secret, retrait partiel, restauration, réconciliation, reprise, TLS staging, incident, G4) ; **G4/J4 sur décision attestée seulement**, G5 distincte ; secret compromis = révocation côté émetteur (effacer l'affichage ne révoque pas) ; aucun délai légal générique inventé.
- PROMPTS : notice 03-11 présente + tronc commun (pas de SLA/astreinte/délai légal inventés) + 5 prompts.
- SS-11-1 (3+1 h) : état G3/J3, mandats par action ; SS-11-2 (3+2 h) : matrice responsabilités, champs SLI (population/numérateur/dénominateur/fenêtre/exclusions), TCO incomplet ≠ TCO complet ; SS-11-3 (4+2 h) : runbooks + tests avant config, exercice de procédure ≠ test logiciel rouge, fiche S11-T07 ; SS-11-4 (4+2 h) : exercices contrôlés 7 activités (alerte, compromission, restauration+réconciliation, mesures, TLS de test) ; SS-11-5 (2+1 h) : dossier G4/J4, relais S12. **Cohérent avec OP17, IR17 et SERVICE_LEVELS_AND_ECONOMICS.**

### Sprint-12 — Offre, réversibilité, décision G5 (7 fichiers, 22 h = 14 A + 8 H) — LU 7/7
- README : dossier d'offre **sans engagement** (service+intégration accompagnée, responsabilités, exclusions : EM AUTH ne remplace ni chiffrement applicatif, ni sauvegardes, ni DLP, ni autorisations métier) ; **formule TCO(H)** = initiaux + récurrents + variables + sortie + risques quantifiés, poste manquant = sous-total partiel ≠ TCO complet ; **marge sur prix ≠ majoration sur coût** (formules distinctes) ; scénario de travail fictif (organisation + app web interne), segments = pistes non validées ; **10 scénarios S12-T01→T10** NON EXÉCUTÉS (offre, économie, contrat, revue indépendante, export, retrait, réenrôlement, reprise après sortie, défaillance, dossier G5) ; rappel 286 h = 194 A + 92 H ; **G5/J5 explicite**, remise documentaire possible avec G5 EN ATTENTE/BLOCKED.
- PROMPTS : notice 03-11 présente + tronc commun (pas de prospection/signature/prix inventé) + 5 prompts.
- SS-12-1 (3+1 h) : état des portes, scénario fictif, grille de questions ; SS-12-2 (3+2 h) : offre bornée, matrice de responsabilités, réconciliation des coûts, devis sourcés/datés ; SS-12-3 (3+2 h) : points contractuels, qualification juridique par conseil, termes de référence de la revue indépendante (portée : AiTM, WebAuthn, double contrôle, retrait par cible, isolation) ; SS-12-4 (3+2 h) : **réversibilité test-first** (export sans secrets, retrait par cible, réenrôlement facteur non portable avec preuve d'identité indépendante, échec = arrêt sûr, rien effacé par défaut) ; SS-12-5 (2+1 h) : dossier G5 + **bilan de roadmap distinguant plans rédigés et exécution réelle**. **Clôt la chaîne G0→G5 sans automaticité.**

## 18. `Blueprint/EM-Cloud-Secure_sources_recherche.md` — LU INTÉGRALEMENT (1 545 lignes, 166 419 o, 4 tronçons)

- **Rôle :** recherche de sources pour un **autre projet** du même auteur, « EM-Cloud Secure » (DLP endpoint Windows + console web + étude Android), datée du 02-11-2026. **Statut :** recherche documentée, non normative pour EM AUTH ; déjà analysée indirectement via Consolidation-04 (§13), désormais lue en direct.
- **Méthode déclarée :** chaque lien ouvert (code HTTP + titre relevés), métadonnées GitHub via API REST, npm/NuGet via registres machines, instantané au 02-11-2026 ; marqueurs [FAIT]/[HYPOTHÈSE]/[RECOMMANDATION] ; aucun chiffre de performance/prix inventé ; données non publiques marquées [NON VÉRIFIÉ].
- **Corrections aux pré-recherches (8) :** zavetsec-dlp inexistant (404) ; Presidio = MIT (pas Apache-2.0) et migré vers data-privacy-stack ; OpenDLP réel = ezarko/opendlp (GPL-3.0, abandonné 2014) ; URLs shadcn refactorisées ; doc Recharts → recharts.github.io ; minifilter = filesys/miniFilter ; doc WiX → docs.firegiant.com ; doc « Windows DLP » héritée retirée (Purview).
- **Partie A (console React+TS+Vite) :** shadcn/ui + satnaing/shadcn-admin + TanStack Table + Recharts/Motion recommandés (MIT) ; benchmarks UX Purview/Defender/Elastic/Wazuh ; **code interdit** : Kibana (Elastic License/SSPL), Wazuh (GPL-2.0), EUI (licence non tranchée), 21st.dev (hétérogène) ; Tremor écarté comme dépendance (~13 mois sans commit) ; composants maison DeviceStatusBadge/EmptyState alimentés par données réelles uniquement.
- **Partie B (serveur Node/TS) :** Fastify + Drizzle (SQLite dev → PostgreSQL prod) + Better Auth + Casbin + argon2 + otplib ; OWASP Cheat Sheets (CC-BY-SA), ASVS v5.0.0, API Top 10 ; OCSF préféré à ECS/CEF ; RFC 6238/4226/8555, NIST SP 800-63B-4 ; journal infalsifiable : chaînage de hash recommandé plutôt qu'immudb ; **Keycloak étudié mais écarté du MVP** (« lourd ») — contraste assumé avec EM AUTH où Keycloak 26.x est retenu par le PDF v3.
- **Partie C (agent Windows C#/.NET 10) :** FileSystemWatcher avec perte d'événements documentée (InternalBufferOverflowException) ; ETW, WMI/SetupAPI, Worker Service, DPAPI ; classification = Presidio réimplémenté en C# + validation contextuelle (Luhn) + score de confiance ; libyara.NET (BSD-3) au lieu de YaraSharp (2019, sans licence) ; AesGcm .NET 10 (taille de tag obligatoire), NIST SP 800-38D/800-57 ; hiérarchie DEK→KEK→DPAPI→clé de récupération hors ligne ; tableau canal par canal user-mode vs minifilter (« USB détecté ≠ copie détectée ≠ copie bloquée ») ; **signature noyau EV + Dev Portal + HLK + altitude, coûts/délais non publiés** ; Velopack/WiX (MS-RL à valider)/MSIX (limites pour un agent).
- **Partie D (concurrence) :** Purview, Trellix, Broadcom/Symantec, Forcepoint, Safetica, Endpoint Protector, miniOrange, ManageEngine ; prix non publics sauf « starts from $795 » ManageEngine via agrégateur = indicatif ; différenciation visée : on-premise, données au pays, français, support local.
- **Partie E (Android) :** Keystore (TEE/StrongBox), DPC device owner, VPN toujours active ; **lecture SMS et Accessibility interdites sur Google Play** hors app par défaut/MDM autorisé ; aucune API publique Mobile Money MTN/MOOV identifiée ; recommandation : ne pas ouvrir le chantier Android avant MVP Windows démontré.
- **Partie F (conformité Bénin) :** Loi 2017-20 Code du numérique Livre V (art. 381 territorialité, 434 exploitabilité, 448 réclamation, 462-464/483 APDP — vérifiés dans le PDF officiel SGG/APDP) ; **loi modificative 2020-35 : page vérifiée, contenu NON VÉRIFIÉ** ; RGPD = comparaison, jamais équivalence ; 12 exigences à faire valider (statut responsable/sous-traitant, déclaration préalable, minimisation des payloads, conservation, droits, score de risque ≠ décision automatisée…) ; modèles tarifaires observés ; 10 preuves attendues avant vente B2B.
- **Synthèses :** tableau ~70 ressources priorisées P1/P2/P3 ; 17 décisions ouvertes (Fastify vs NestJS, Drizzle vs Prisma, Better Auth vs Keycloak, minifilter, DEK par fichier, MSI vs MSIX…) ; liens écartés documentés (404, licences, état) ; plan d'utilisation en 7 jours ; discipline explicite (pas de minifilter, pas de promesse de blocage, pas d'Android, pas de code sous licence non tranchée, pas d'annonce de conformité).
- **Analyse critique :** (1) document tiers **sans autorité sur EM AUTH** — stack, périmètre (DLP ≠ IAM) et portes diffèrent ; le PDF v3 reste l'unique référence active. (2) Méthode alignée avec l'esprit EM AUTH : honnêteté des preuves, pas de chiffres inventés, licences vérifiées, limites documentées. (3) Défauts internes relevés à la lecture : coquilles et fragments de texte corrompus (caractères chinois mêlés, mots déformés) dispersés dans les parties A/B/C/D/F — n'affectent pas la structure mais signalent une édition dégradée ; les affirmations « vérifiées » sont un instantané du 02-11 non re-vérifié ici ; les scripts `/home/user/tools/*.py` et listes d'URLs cités en fin de rapport sont **absents du dépôt** (absence volontaire, cohérente avec le transfert). (4) Utile comme réserve de sources (OWASP, NIST, RFC, SGG/APDP) déjà recoupée par Consolidation-04.

## 19. Avancement final — couverture exhaustive atteinte

- **COUVERTURE : 196/196 fichiers suivis lus intégralement et consignés** (195 MD + 1 PDF), vérifié fichier par fichier contre `git ls-files` : Documentation 92 (§1→§12), Consolidation-Partie-I 7 (§13), Audit-agentique 4 (§14), Audit-transfert 10 (§15), Sprints 82 (§17), EM-Cloud-Secure 1 (§18). Les 18 PHASE_REPORT sont consignés en entrée groupée §2 ; les 58 fiches SS le sont par sprint §17.
- **Vigilances levées :** fin de 01-REPERAGE confirmée (52 lignes, conclusion « Aucun déplacement ni suppression n'a été effectué ») ; §16 harmonisé ; ZIP Audit-transfert/Archives confirmé absent du disque et de git (absence volontaire).
- **Cohérence vérifiée sur les 12 sprints :** charges par sous-sprint = roadmap/PDF (14/14/26/24/26/30/26/26/24/30/24/22 = 286 h = 194 A + 92 H) ; tous les scénarios S04-T→S12-T sont NON EXÉCUTÉS ; les notices de révision 03-11 sont présentes dans les 12 fichiers PROMPTS ; les README/fiches gardent les statuts historiques d'avant v3 (écart connu, traité par la notice).
- **Structure réelle clarifiée :** le corpus historique « EM-AUTH » est transféré sous `Blueprint/Documentation/` (86 MD 00→10 + BLUEPRINT + 4 MD racine + PDF) ; les liens `../../../EM-AUTH/...` des sprints sont donc structurellement cassés (cible déplacée/retirée), conformément aux absences volontaires.
- **Mission documentaire achevée :** synthèse finale consolidée présentée en français dans le chat. Aucune implémentation, aucun commit/push, aucun fichier existant modifié. Toute suite (SS-01-1 ou autre) attend une instruction explicite.

## 20. Validation utilisateur et directive permanente (04-11-2026)

- **Validation :** l'utilisateur a validé l'analyse exhaustive et la synthèse finale consolidée le 04-11-2026.
- **Directive permanente nouvelle :** après **chaque implémentation**, effectuer un **commit** puis **indéniablement un push couplé** sur la branche de session `arena/b6e9d1a0-em-auth` — jamais `main`, jamais de PR. Directive à conserver pour **toute la durée du projet**.
- **Consignation :** `Blueprint/Audit-reprise/00-DIRECTIVES-PROJET.md` (fichier de directives relu à chaque reprise, avec journal d'application commit/push).
- **Application immédiate :** le présent registre et la fiche de directives sont commités et poussés sur `origin/arena/b6e9d1a0-em-auth` (première application de la directive). Les mentions « aucun commit/push » des sections antérieures décrivent la phase d'audit close ; elles ne s'appliquent plus aux livrables postérieurs à la validation.
- **Inchangé par ailleurs :** PDF v3 = référence active unique ; 560 liens cassés = absences volontaires non corrigées ; aucun sprint exécuté sans instruction explicite.

# Évolution des recherches et registre des décisions

[Retour au rapport](00-RAPPORT-AUDIT.md) · **Statut :** synthèse d'audit ; ne modifie aucune décision ou source antérieure. Le [cahier officiel v3](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) prévaut sur les documents historiques.

## 1. Évolution interne des 18 phases retrouvées

Chaque ligne indique la relation concrète entre résultats d'une même phase. Les bilans, études et plans de test ont des rôles distincts ; la présence d'un bilan ne prouve pas qu'il reproduit tous les résultats précédents. Les liens directs vers chaque bilan et ses livrables figurent dans l'[inventaire par phase existant](../Consolidation-Partie-I/01-SOURCES-ET-PHASES.md#1-les-18-phases-retrouvées) et les fichiers individuels sont dans le [registre intégral](01-REGISTRE-INTEGRAL.md).

| Phase | Résultats successifs / relation examinée | Valeur autonome et décision d'audit |
|---|---|---|
| P01 cadrage | `PROJECT_CONTEXT.md` → `P01_PHASE_REPORT.md`, registres et directives. | Bilan synthétise le contexte mais pas toutes les déclarations, hypothèses et divergences ; conserver sources et bilan. |
| P02 marché | `MARKET_AND_USE_CASES.md` + `P02_DISCOVERY_AND_PILOT.md` → bilan P02. | Étude comparative et protocole pilote ont des fonctions différentes ; aucune demande terrain démontrée. Conserver. |
| P03 droit | `LEGAL_ASSESSMENT.md` + `PROCESSING_REGISTER.md` → bilan P03. | Analyse et registre de flux sont complémentaires ; droit courant et rôles réels à qualifier. Conserver. |
| P04 menaces | `THREAT_MODEL.md` + `THREAT_TEST_PLAN.md` → bilan P04. | Les menaces, frontières et vingt essais ne sont pas réduits à la synthèse. Aucun essai exécuté ; conserver. |
| P05 méthodes | `AUTHENTICATION_METHODS.md` + `AUTHENTICATION_EVALUATION.md` → bilan P05. | Comparaison et protocole appareils complémentaires ; WebAuthn privilégié désormais exigé par la v3. Conserver et contextualiser. |
| P06 cycle de vie | `IDENTITY_LIFECYCLE.md` + `IDENTITY_RECOVERY_EXERCISES.md` → bilan P06. | États/procédures et 18 exercices non exécutés ont des valeurs propres. Conserver. |
| P07 sessions | `SESSIONS_AND_TOKENS.md` + `SESSION_REVOCATION_TESTS.md` → bilan P07. | Sémantique des jetons et mesure par cible complémentaires ; ne pas supprimer les scénarios ou confondre cible inconnue et succès. |
| P08 IAM | `IAM_COMPARISON.md` + `IAM_POC_PLAN.md` → bilan P08. | L'analyse d'options et 12 essais de PoC non exécutés sont distincts. Keycloak désormais retenu ; les options servent au réexamen, pas à rouvrir silencieusement la décision. |
| P09 intégration | `INTEGRATION_PROTOCOLS.md`, `APPLICATION_PROFILE.md`, `INTEGRATION_INTEROP_TESTS.md` → bilan P09. | Profils d'application, tests négatifs et étude ont des informations uniques ; OIDC initial retenu par v3, SAML hors première tranche. Conserver. |
| P10 déploiement | `DEPLOYMENT_MODELS.md`, `SERVICE_MODEL_WORKSHEET.md`, `DEPLOYMENT_EXERCISES.md` → bilan P10. | Comparaison, collecte de données et 12 exercices non exécutés complémentaires. Aucun hébergeur choisi ; conserver. |
| P11 stack/coût | `STACK_AND_COST.md`, `TCO_MODEL.md`, `STACK_EVALUATION.md` → bilan P11 ; roadmap et PDF précisent ensuite la stack. | La V3 retient les familles, mais TCO C01–C17 et protocole d'évaluation restent utiles ; prix/versions datés à vérifier. Pas de fusion destructrice. |
| P12 MVP | `MVP_SCOPE.md` + `PRODUCT_EVIDENCE_AND_METRICS.md` → bilan P12. | Périmètre et hypothèses/métriques ont valeur distincte ; PDF prévaut pour les exigences et seuils prévisionnels. |
| P13 spécifications | Cahier directeur 0.1, `PRD.md`, `FRD.md`, `REQUIREMENTS.md`, `REQUIREMENTS_TRACEABILITY.md` → bilan ; cahiers V1/V2 puis V3. | Ancien cahier n'est plus actif, mais PRD/FRD et matrices contiennent scénarios détaillés ; aucune équivalence intégrale prouvée. Conserver avec priorité PDF. |
| P14 UX | `UX_SPECIFICATION.md`, `SCREEN_CATALOG.md`, `UX_ACCESSIBILITY_TEST_PLAN.md` → bilan. | Parcours, maquettes textuelles et 18 essais UX sont complémentaires ; aucun résultat de test. |
| P15 architecture | `SYSTEM_ARCHITECTURE.md`, `DATA_MODEL.md`, `API_CONTRACTS.md`, `ARCHITECTURE_DECISIONS.md`, `ARCHITECTURE_VALIDATION.md` → bilan. | Flux, modèles, contrats sémantiques, ADR et 20 essais ont valeur distincte ; détails non validés par le seul PDF. |
| P16 ingénierie | `TEST_STRATEGY.md`, `REQUIREMENT_TEST_EVIDENCE.md`, `SECURE_ENGINEERING_CI.md`, `RELEASE_EVIDENCE_AND_GATES.md` → bilan. | Stratégie, matrice, règles CI et portes sont complémentaires ; aucune CI et aucun test attestés. |
| P17 opérations | `OPERATIONS_GUIDE.md`, `INCIDENT_AND_RECOVERY_RUNBOOKS.md`, `SERVICE_LEVELS_AND_ECONOMICS.md`, `OPERATIONS_EXERCISES.md` → bilan. | Responsabilités, procédures, mesures et 16 exercices distincts ; aucun support ou restauration prouvé. |
| P18 validation | `MVP_READINESS_HISTORIQUE.md` → `MVP_READINESS_REPORT.md` + audit, backlog, paquet directeur et bilan P18. | Le rapport récent cite l'état initial mais ne le reproduit pas entièrement ; anciens motifs à requalifier, aucune suppression sûre prouvée. |

Les résultats de recherche initiaux `INITIAL_SECURITY.md` et `ARCHITECTURE_OPTIONS.md` ne sont pas des doublons exacts de P04–P11. Leur valeur historique et les liens entrants justifient conservation pour l'instant ; pas de preuve que toutes hypothèses et justifications ont été reprises ailleurs.

## 2. Chronologie condensée des cahiers et décisions

| Étape | Ancien état et source | État actuel / justification | Statut / question |
|---|---|---|---|
| Recherche initiale / P01–P13 | [Cahier exploratoire P13](../../EM-AUTH/04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md) 0.1 ; options et exigences candidates. | Recherche de direction, puis formalisation du cahier. | HISTORIQUE ; décision client et preuves non établies. |
| V1 | [DOCX V1](../Cahier-des-charges.docx), 28-10, version 1.0 proposée. | Formalise 36 exigences et scénarios, non approuvé à l'époque. | REMPLACÉ comme cahier actif. |
| V2 | [DOCX V2](../Cahier-des-charges-modele.docx), 28-10, version 2.0 proposition pour décision ; adaptation au modèle éditorial MLOps fourni. | Structure enrichie conformément au modèle de rédaction, sans importer le projet MLOps. | REMPLACÉ comme cahier actif ; valeur des détails non intégrés à vérifier. |
| V3 | [PDF officiel](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf), version 3.0 du 1-11 ; approbation communiquée par l'utilisateur. | Source de vérité unique : périmètre une organisation/app, architecture et familles techniques, 36 exigences, 12 sprints et indicateurs prévisionnels. | VALIDÉ selon utilisateur ; date exacte et preuve documentaire séparée de l'approbation non fournies. |
| Évolutions / abandons | SAML, SCIM, facturation, multitenant et HA étudiés. | PDF les exclut ou reporte de la première tranche, sans les déclarer interdits pour toujours. | VALIDÉ pour le périmètre initial ; aucune exigence spécifiquement abandonnée avec motif documenté n'a été établie. |

## 3. Registre des changements et divergences

| Sujet | Antérieur / source | Actuel / source | Raison et statut |
|---|---|---|---|
| Cahier approuvé | V1/V2 et anciens sprints : proposé ou soumis. | PDF v3 approuvé selon confirmation utilisateur ; [notice](../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md). | Remplacement chronologique documenté ; VALIDÉ pour la v3. |
| Stack | P11 et ancien registre DEC-15 : Keycloak, PostgreSQL, Node et React candidats. | PDF p. 8 retient ces familles et Express/openid-client, React/Vite, Compose, Nginx, Vitest/Playwright. | Changement de statut par approbation du cahier ; patchs, coûts, hébergement et preuve de fonctionnement À VÉRIFIER. |
| Protocole | P09 : OIDC conditionnel, SAML comparé. | PDF p. 4–8 : OIDC Code + PKCE, SAML hors premier lot. | VALIDÉ pour tranche initiale ; compatibilité de l'application réelle À VÉRIFIER. |
| MFA | P05 : WebAuthn recommandé pour sensible selon disponibilité. | PDF p. 4–6 : MFA résistante au phishing pour privilèges et sensible, sans repli silencieux OTP/SMS. | VALIDÉ en exigence ; compatibilité matériel, support et essais À VÉRIFIER. |
| Tests et cibles | P13/P16 scénarios candidats ; seuils historiques souvent à fixer. | PDF p. 12–13 définit des cibles prévisionnelles, sans preuves d'exécution. | VALIDÉ comme cibles prévisionnelles ; mesures et seuils restants À DÉCIDER. |
| Roadmap / portes | Ancien J0 historique non obtenu ; roadmap ensuite validée, modèle reçu. | G0 documentaire satisfait ; J0 global et G1–G5 ne sont pas démontrées. | VALIDÉ partiellement ; décisions et mandats techniques À VÉRIFIER. |
| Retrait | Anciennes études : délai par cible à convenir et cible inconnue. | PDF p. 12 : nouvelle connexion refusée immédiatement ; refus par cible selon délai convenu, non observé = inconnu. | Exigence active ; méthode d'horodatage et seuils par cible À DÉCIDER, mesure NON EXÉCUTÉE. |
| Cloud Secure | Recherche autre projet recommande Fastify/Better Auth et étudie DLP. | PDF EM Auth retient Express/Keycloak ; autre recherche est complément contextuel seulement. | Différence de projet, pas remplacement de stack. |
| Sprints | Dossiers 1–12 rédigés avant v3 ; dossier de réingénierie 01–02 supprimé antérieurement à la demande utilisateur. | Dossiers originaux préservés ; versions et statuts obsolètes à réconcilier avant usage. | À TRAITER sous mandat ; pas d'exécution prouvée. |
| P18 | Rapport historique BLOCKED pour cible et pilote. | Cahier et roadmap désormais approuvés mais cas, sécurité, exploitation, budget et droits non établis. | Conclusion actuelle complète À RÉÉVALUER ; l'approbation ne lève pas toutes les lacunes. |

## 4. Arbitrages et inconnues

Déterminer emplacement physique ou séparation logique des versions historiques ; décider du ZIP redondant et de la méthode de réconciliation des prompts ; confirmer quel modèle intégral de prompt de transfert est demandé ; déterminer la structure portable, le dépôt autorisé et les documents à y transférer. Aucun client, application réelle, budget, hébergeur, SLA, base juridique, contrôle indépendant, PoC ou essai n'est réputé établi.

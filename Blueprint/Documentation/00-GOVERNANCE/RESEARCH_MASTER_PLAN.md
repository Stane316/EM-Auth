# Plan directeur de recherche EM AUTH — 18 phases
**Version :** 0.1 | **Statut :** PROPOSED | **Mise à jour :** 2026-10-28

**Objectif :** organiser la recherche jusqu’aux spécifications et à la décision de démarrage. **Périmètre :** conception et préparation ; aucune mise en production. **Dépendances :** [audit](PROJECT_CONTEXT.md), [blueprint](../references/BLUEPRINT.md). **Décisions :** DEC-01 à DEC-04. **Vérifications :** disponibilité des personnes, sources et pilote.

## Directive de conduite actualisée

Appliquer les [directives complémentaires](DIRECTIVES_DE_RECHERCHE.md) : recherche autonome, choix de travail argumentés et revue globale du directeur en fin de programme ; pas de demande systématique à chaque phase. Les mentions de validation dans les fiches concernent la validation finale, l’accès autorisé ou le passage à l’implémentation, et ne suspendent pas les recherches qui peuvent se poursuivre sous hypothèses. Aucune nouvelle phase ne démarre avant demande du porteur.

## Méthode et état
Le plan commence par le cadrage puis explore en parallèle conformité, menaces et marché ; les composants dépendent des choix de pilote. P01 est clôturée au niveau documentaire sous hypothèses ; P02 a livré sa recherche documentaire et sa recommandation, sans entretiens ni sélection de pilote réel ; P03–P18 sont clôturées au niveau documentaire sous hypothèses et sans essais réels ; les validations de terrain, d’implémentation et de service restent à exécuter. Une recherche exploratoire peut précéder une approbation, mais une porte ne peut pas être réputée franchie. Efforts indiqués en **relatif** (S/M/L), non en jours, faute d’équipe et budget.

## Dépendances
- P01 ← aucune : Cadrage et audit.
- P02 ← P01 : Marché et cas d’usage.
- P03 ← P01,P02 : Conformité et données.
- P04 ← P02 : Menaces et frontières.
- P05 ← P02,P04 : Méthodes d’authentification.
- P06 ← P02,P04,P05 : Identités et récupération.
- P07 ← P04,P05,P06 : Sessions, jetons et fédération.
- P08 ← P02,P04,P05,P07 : Solutions et architectures IAM.
- P09 ← P02,P07,P08 : Protocoles et intégration.
- P10 ← P03,P08,P09 : Déploiement et exploitation.
- P11 ← P08,P09,P10 : Stack et coûts.
- P12 ← P02,P03,P04,P06,P08,P10,P11 : Produit et MVP.
- P13 ← P06,P07,P09,P12 : Exigences et cahier des charges.
- P14 ← P06,P12,P13 : UX et accessibilité.
- P15 ← P07,P09,P10,P11,P13,P14 : Architecture détaillée, données et API.
- P16 ← P11,P13,P15 : Ingénierie et validation.
- P17 ← P03,P10,P11,P15,P16 : Opérations, incidents et économie.
- P18 ← P12,P13,P14,P15,P16,P17 : Cohérence et préparation finale.

## Conventions communes à chaque fiche
Informations disponibles : orientations du directeur, blueprint et résultats de recherche datés ; tout ce qui manque reste inconnu. Hors périmètre commun : code définitif, données réelles et validation fictive. Sources prioritaires : sources primaires citées dans le registre, complétées par documentation fournisseur versionnée, textes officiels et preuves terrain. Pour toute comparaison : sécurité comme seuil éliminatoire, coût complet et réversibilité. Toutes les phases produisent un bilan (résultats, sources, décisions, risques, critères atteints/manquants, suite) et mettent à jour index, sources, risques et décisions. Une PoC n’est menée que sur environnement autorisé, isolé et sans données réelles. Critère de clôture commun : livrables complets, références vérifiées, incohérences résolues et porte applicable satisfaite. Risques communs : absence d’accès réel, sources mouvantes et absence de validation ; ne pas confondre livrable rédigé et phase close.

## Fiches opérationnelles
### P01 — Cadrage et audit
- **Objectif et problème :** Distinguer orientations et inconnues.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à cadrage et audit ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Blueprint et mandat ; pas de faits internes inventés.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Inventaire des documents, rapprochement des formulations et écarts.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `00-GOVERNANCE/PROJECT_CONTEXT.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** aucune ; **décision :** Distinguer orientations et inconnues.
- **Acceptation :** Déclarations reconnues, contradictions et portes consignées. **Clôture / validation :** Revue humaine pour interprétations contestées.
- **Risques et inconnues :** Blueprint et mandat ; pas de faits internes inventés ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P01 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P02 — Marché et cas d’usage
- **Objectif et problème :** Choisir une hypothèse commerciale vérifiable.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à marché et cas d’usage ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Segments, applications, utilisateurs et budget non établis.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Entretiens, inventaire de systèmes et comparaison d’intégrabilité, coût et impact.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `01-DISCOVERY/MARKET_AND_USE_CASES.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P01 ; **décision :** Choisir une hypothèse commerciale vérifiable.
- **Acceptation :** Scénarios comparés, hypothèses et critères de pilote documentés. **Clôture / validation :** Sélection du segment et pilote par le directeur.
- **Risques et inconnues :** Segments, applications, utilisateurs et budget non établis ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P02 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P03 — Conformité et données
- **Objectif et problème :** Qualifier juridiquement les traitements envisagés.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à conformité et données ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Pays, nature des données, transferts et contrats inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Lire lois consolidées, APDP et conseil local ; registre traitement et responsabilités.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `01-DISCOVERY/LEGAL_ASSESSMENT.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P01,P02 ; **décision :** Qualifier juridiquement les traitements envisagés.
- **Acceptation :** Textes, version, juridiction et zones d’incertitude tracés. **Clôture / validation :** Avis juridique et autorisations avant données réelles.
- **Risques et inconnues :** Pays, nature des données, transferts et contrats inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P03 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P04 — Menaces et frontières
- **Objectif et problème :** Modéliser les attaques du scénario.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à menaces et frontières ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Architecture et criticité provisoires.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; DFD, STRIDE, scénarios AitM, récupération, session, DoS et tests.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `02-SECURITY-RESEARCH/THREAT_MODEL.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P02 ; **décision :** Modéliser les attaques du scénario.
- **Acceptation :** Actifs, frontières, contrôles et résiduels associés à des essais. **Clôture / validation :** Actualisation après architecture réelle.
- **Risques et inconnues :** Architecture et criticité provisoires ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P04 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P05 — Méthodes d’authentification
- **Objectif et problème :** Comparer facteurs et résistance au phishing.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à méthodes d’authentification ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Parc matériel et capacités inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; NIST, W3C, FIDO et OWASP ; comparer OTP, push, passkeys, clés et certificats.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P02,P04 ; **décision :** Comparer facteurs et résistance au phishing.
- **Acceptation :** Matrice phishing, coût, terminaux, récupération, réseau et recommandations. **Clôture / validation :** Test compatibilité des appareils réels.
- **Risques et inconnues :** Parc matériel et capacités inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P05 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P06 — Identités et récupération
- **Objectif et problème :** Spécifier enrôlement, cycle de vie et support.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à identités et récupération ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Identité source, preuve et agents support inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Analyser perte, remplacement, double contrôle, urgence et départ ; exercices.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P02,P04,P05 ; **décision :** Spécifier enrôlement, cycle de vie et support.
- **Acceptation :** Rôles, transitions, abus et essais négatifs décrits. **Clôture / validation :** Responsable client et procédure approuvés avant pilote.
- **Risques et inconnues :** Identité source, preuve et agents support inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P06 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P07 — Sessions, jetons et fédération
- **Objectif et problème :** Définir sémantique de session et révocation.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à sessions, jetons et fédération ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Protocoles applicatifs et délais d’effet inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Lire RFC 9700/OIDC ; scénarios de renouvellement, logout, JWT et sessions RP.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P04,P05,P06 ; **décision :** Définir sémantique de session et révocation.
- **Acceptation :** Durées justifiées, frontières IdP/RP et tests de révocation définis. **Clôture / validation :** Mesurer révocation sur véritable application.
- **Risques et inconnues :** Protocoles applicatifs et délais d’effet inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P07 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P08 — Solutions et architectures IAM
- **Objectif et problème :** Comparer architectures et produits admissibles.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à solutions et architectures iam ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Infrastructure et compétences inconnues.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Grille éliminatoire puis comparaison renforcement, central, IdP, complet, hybride ; PoC isolée.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P02,P04,P05,P07 ; **décision :** Comparer architectures et produits admissibles.
- **Acceptation :** Licences, sécurité, limitations, exploitation et réversibilité étayées. **Clôture / validation :** Arbitrage humain avant architecture figée.
- **Risques et inconnues :** Infrastructure et compétences inconnues ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P08 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P09 — Protocoles et intégration
- **Objectif et problème :** Définir le profil réel de l’application.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à protocoles et intégration ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Version et capacités applicatives non connues.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Documentation versionnée ; OIDC, SAML ou autres selon inventaire ; tests interop.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P02,P07,P08 ; **décision :** Définir le profil réel de l’application.
- **Acceptation :** Flux, configuration, responsabilités, erreurs et essais négatifs définis. **Clôture / validation :** Accès à environnement d’essai autorisé.
- **Risques et inconnues :** Version et capacités applicatives non connues ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P09 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P10 — Déploiement et exploitation
- **Objectif et problème :** Comparer hébergé, client et hybride.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à déploiement et exploitation ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Responsable exploitation et exigences de service inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Comparer sécurité, coût, localisation, sauvegarde, réversibilité et support.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P03,P08,P09 ; **décision :** Comparer hébergé, client et hybride.
- **Acceptation :** Matrice responsabilités, modes de panne et hypothèses coût disponibles. **Clôture / validation :** Accord contractuel et modèle de service.
- **Risques et inconnues :** Responsable exploitation et exigences de service inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P10 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P11 — Stack et coûts
- **Objectif et problème :** Déterminer ensemble technique et coût complet.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à stack et coûts ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Équipe, ressources et prix négociés inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Comparer frontend, backend, stockage, secrets et CI ; sources officielles tarifs/licences.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P08,P09,P10 ; **décision :** Déterminer ensemble technique et coût complet.
- **Acceptation :** Choix et alternatives, TCO paramétré et limites datées. **Clôture / validation :** Valider budget, renouveler prix et CVE.
- **Risques et inconnues :** Équipe, ressources et prix négociés inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P11 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P12 — Produit et MVP
- **Objectif et problème :** Traduire valeur en périmètre arbitrable.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à produit et mvp ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Besoins non observés et segment non approuvé.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Priorisation MUST/SHOULD/COULD/LATER, exclusions, critères métier et métriques.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `04-PRODUCT-SPECIFICATION/MVP_SCOPE.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P02,P03,P04,P06,P08,P10,P11 ; **décision :** Traduire valeur en périmètre arbitrable.
- **Acceptation :** Pas de sécurité critique différée sans analyse ; alternatives et risques. **Clôture / validation :** Approbation du périmètre par le directeur.
- **Risques et inconnues :** Besoins non observés et segment non approuvé ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P12 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P13 — Exigences et cahier des charges
- **Objectif et problème :** Définir produit et comportements testables.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à exigences et cahier des charges ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Périmètre et objectifs de service provisoires.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Rédiger cahier, PRD, FRD, exigences et traçabilité avec identifiants.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `04-PRODUCT-SPECIFICATION/REQUIREMENTS.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P06,P07,P09,P12 ; **décision :** Définir produit et comportements testables.
- **Acceptation :** Origine, priorité, erreur et test associés à toute exigence critique. **Clôture / validation :** Revue directeur puis validation sécurité.
- **Risques et inconnues :** Périmètre et objectifs de service provisoires ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P13 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P14 — UX et accessibilité
- **Objectif et problème :** Définir parcours et interfaces sûrs.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à ux et accessibilité ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Capacités matérielles et utilisateurs non observés.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Flux normal/erreur, postes partagés, perte de réseau ; tests utilisateurs autorisés.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `05-UX-UI/UX_SPECIFICATION.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P06,P12,P13 ; **décision :** Définir parcours et interfaces sûrs.
- **Acceptation :** Écrans, états, messages, accessibilité et limites spécifiés. **Clôture / validation :** Tests utilisateurs et appareils réels.
- **Risques et inconnues :** Capacités matérielles et utilisateurs non observés ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P14 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

### P15 — Architecture détaillée, données et API
- **Objectif et problème :** Établir contrats et responsabilités.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à architecture détaillée, données et api ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Architecture et application non validées.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Diagrammes, modèles, dictionnaire, API/OpenAPI si justifié ; décisions ADR.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P07,P09,P10,P11,P13,P14 ; **décision :** Établir contrats et responsabilités.
- **Acceptation :** Flux, permissions, erreurs, données et contrats tracés. **Clôture / validation :** Revue de sécurité et preuve d’interop.
- **Risques et inconnues :** Architecture et application non validées ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P15 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P16 — Ingénierie et validation
- **Objectif et problème :** Préparer développement et sécurité.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à ingénierie et validation ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Stack et contraintes d’équipe inconnues.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Conventions, CI, tests unitaires, sécurité, isolement, compatibilité et blocages.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `07-ENGINEERING/TEST_STRATEGY.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P11,P13,P15 ; **décision :** Préparer développement et sécurité.
- **Acceptation :** Chaque exigence critique a un test et une preuve attendue. **Clôture / validation :** Exécution et revue avant livraison.
- **Risques et inconnues :** Stack et contraintes d’équipe inconnues ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P16 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P17 — Opérations, incidents et économie
- **Objectif et problème :** Préparer exploitation et réponse.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à opérations, incidents et économie ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Effectifs, hébergement et objectifs de service inconnus.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Runbooks, sauvegarde/restauration, incident, monitoring, clés et support ; TCO.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `08-OPERATIONS/OPERATIONS_GUIDE.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P03,P10,P11,P15,P16 ; **décision :** Préparer exploitation et réponse.
- **Acceptation :** Responsables, dépendances, exercices et limites définis. **Clôture / validation :** Restauration et procédure exercées avant production.
- **Risques et inconnues :** Effectifs, hébergement et objectifs de service inconnus ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P17 dans le graphe et l’audit final.
- **Effort relatif :** L ; non assimilable à une durée ou à un devis.

### P18 — Cohérence et préparation finale
- **Objectif et problème :** Auditer dossier et planifier la construction.
- **Justification / périmètre inclus :** produire les preuves nécessaires à cette décision, en se limitant à cohérence et préparation finale ; exclusions et règles communes ci-dessus.
- **Questions :** quelles options sont sûres et faisables pour le cas réel ? Quelles conditions les invalident ?
- **Données / hypothèses à vérifier :** Approbations et tests peuvent manquer.
- **Sources et méthodes :** sources primaires et spécifiques au domaine ; Audit de liens et matrice besoin-exigence-risque-composant-test ; backlog et paquet directeur.
- **Comparaisons / essais :** comparer alternatives et impact sécurité/coûts ; essais uniquement si pertinents et autorisés, ne jamais présumer leur réussite.
- **Livrable prévu :** `09-VALIDATION/MVP_READINESS_REPORT.md` ; bilan et registres communs. Le chemin est prévisionnel si non présent dans l’index.
- **Dépendances :** P12,P13,P14,P15,P16,P17 ; **décision :** Auditer dossier et planifier la construction.
- **Acceptation :** Lacunes explicites ; décision READY, READY_WITH_LIMITED_OPEN_ITEMS, BLOCKED ou REQUIRES_REFRAMING justifiée. **Clôture / validation :** Aucune clôture par simple existence des fichiers.
- **Risques et inconnues :** Approbations et tests peuvent manquer ; dépendance aux preuves et aux responsabilités.
- **Utilité suivante :** sert les phases qui citent P18 dans le graphe et l’audit final.
- **Effort relatif :** M ; non assimilable à une durée ou à un devis.

## Conditions de clôture du programme
Cahier des charges et MVP approuvés ; contrats, sécurité, UX, exploitation et tests cohérents ; sources et limites traçables ; risques résiduels attribués ; mise à jour des registres ; bilan et plan d’implémentation. Statut actuel : [BLOCKED](../09-VALIDATION/MVP_READINESS_REPORT.md). Les livrables détaillés non encore créés sont explicitement futurs ; l’index recense seulement les fichiers existants.

## Avancement documentaire P03
P03 : recherche documentaire clôturée sous réserves, [bilan](P03_PHASE_REPORT.md) et [analyse juridique exploratoire](../01-DISCOVERY/LEGAL_ASSESSMENT.md) ; les formalités réelles et l'avis local restent à obtenir. Prochaine phase P04 ; la recherche ne dépend pas d'une approbation intermédiaire. Aucun traitement réel avant portes opérationnelles P03.


## Avancement documentaire P04
P04 : [bilan](P04_PHASE_REPORT.md), [modèle de menaces](../02-SECURITY-RESEARCH/THREAT_MODEL.md) et [plan d'essais](../02-SECURITY-RESEARCH/THREAT_TEST_PLAN.md) créés ; clôture documentaire sous hypothèses, actualisation nécessaire selon architecture réelle. Aucun test exécuté. P05 et recherches dépendantes peuvent continuer sans approbation intermédiaire ; P03 s'applique à toute donnée réelle.


## Avancement documentaire P05
P05 : [étude](../02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md), [protocole de compatibilité](../02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md) et [bilan](P05_PHASE_REPORT.md) créés. Clôture de recherche documentaire sous hypothèses ; compatibilité et sécurité réelles non validées, tous les essais NON EXÉCUTÉS. P06 peut poursuivre sans approbation intermédiaire ; portes P03 avant données réelles.


## Avancement documentaire P06
P06 : [cycle de vie et récupération](../02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md), [exercices](../02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md) et [bilan](P06_PHASE_REPORT.md) créés. Clôture documentaire sous hypothèses : avant pilote, responsable client et procédure approuvés, droits et obligations P03 satisfaits. Tous exercices non exécutés ; P07 peut poursuivre sans validation intermédiaire.


## Avancement documentaire P07
P07 : [sémantique sessions/jetons](../02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md), [tests et mesures](../02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md) et [bilan](P07_PHASE_REPORT.md) créés. Clôture documentaire sous hypothèses ; seuils, protocole, application et délai réel inconnus ; tous tests NON EXÉCUTÉS. P08 peut poursuivre sans approbation intermédiaire ; accès réels et conformité P03 restent soumis aux autorisations applicables.


## Avancement documentaire P08
[Comparaison IAM](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md), [PoC comparative](../03-TECHNOLOGY-RESEARCH/IAM_POC_PLAN.md) et [bilan](P08_PHASE_REPORT.md) créés. Baseline, architectures et produits étudiés sous hypothèses ; aucun test exécuté, aucune porte PASS, arbitrage humain avant architecture figée. P09–P11 peuvent poursuivre la recherche ; les autorisations restent requises pour environnement, accès, dépenses et données réels.


## Avancement documentaire P09
[Protocoles](../03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md), [fiche applicative](../03-TECHNOLOGY-RESEARCH/APPLICATION_PROFILE.md), [tests d'interopérabilité](../03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md) et [bilan](P09_PHASE_REPORT.md) créés. Profil réel et accès à environnement d'essai inconnus ; 16 essais non exécutés. Clôture documentaire sous hypothèses ; P10–P11 peuvent poursuivre, mais pilote et architecture figée nécessitent preuves et arbitrage humain.


## Avancement documentaire P10
[Modèles de déploiement](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md), [fiche service/TCO](../03-TECHNOLOGY-RESEARCH/SERVICE_MODEL_WORKSHEET.md), [exercices](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md) et [bilan](P10_PHASE_REPORT.md) créés. Recherche clôturée sous hypothèses ; les 12 exercices ne sont pas exécutés. Responsables, localisation, accord de service, contrat et objectifs restent inconnus ; ces portes concernent pilote/service réel, pas la recherche P11.


## Avancement documentaire P11
[Stack et coûts](../03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md), [modèle TCO](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md), [essais](../03-TECHNOLOGY-RESEARCH/STACK_EVALUATION.md) et [bilan](P11_PHASE_REPORT.md) créés. Recherche clôturée sous hypothèses : recommandations conditionnelles, prix publics datés et coûts paramétrés ; budget/équipe/prix négociés et CVE d'un inventaire réel inconnus. 12 STE11 non exécutés ; P12 peut poursuivre sans approbation intermédiaire.


## Avancement documentaire P12
[Périmètre MVP](../04-PRODUCT-SPECIFICATION/MVP_SCOPE.md), [hypothèses et métriques](../04-PRODUCT-SPECIFICATION/PRODUCT_EVIDENCE_AND_METRICS.md) et [bilan](P12_PHASE_REPORT.md) créés. M01–M13 MUST et alternatives documentées ; aucun besoin observé, segment ou périmètre approuvé, aucune mesure, entretien ou test ; huit PRO12 non exécutés. P13 peut poursuivre sous hypothèses ; approbation du périmètre à la revue globale et autorisations avant engagement/pilote.


## Avancement documentaire P13
[Cahier directeur](../04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md), [PRD](../04-PRODUCT-SPECIFICATION/PRD.md), [FRD](../04-PRODUCT-SPECIFICATION/FRD.md), [exigences](../04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [traçabilité](../04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) et [bilan](P13_PHASE_REPORT.md) créés. 36 exigences critiques et essais T13 associés, non exécutés. Aucun seuil, périmètre ou sécurité validé ; P14–P18 se poursuivent sous hypothèses.


## Avancement documentaire P14
[Spécification UX](../05-UX-UI/UX_SPECIFICATION.md), [catalogue de 13 écrans](../05-UX-UI/SCREEN_CATALOG.md), [plan de 18 essais](../05-UX-UI/UX_ACCESSIBILITY_TEST_PLAN.md) et [bilan](P14_PHASE_REPORT.md) créés. Parcours, états et accessibilité proposés ; appareils/utilisateurs inconnus et 18 essais NON EXÉCUTÉS. Clôture documentaire seulement ; validation UX sur appareils et utilisateurs réels autorisés, sans suspendre P15–P18.


## Avancement documentaire P15
[Architecture](../06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md), [données](../06-ARCHITECTURE/DATA_MODEL.md), [contrats API](../06-ARCHITECTURE/API_CONTRACTS.md), [ADR](../06-ARCHITECTURE/ARCHITECTURE_DECISIONS.md), [validation](../06-ARCHITECTURE/ARCHITECTURE_VALIDATION.md) et [bilan](P15_PHASE_REPORT.md) créés. Architecture et client non validés ; 20 AT15 NON EXÉCUTÉS ; revue de sécurité et interop réelles nécessaires. P16–P18 se poursuivent sous hypothèses.


## Avancement documentaire P16
[Stratégie](../07-ENGINEERING/TEST_STRATEGY.md), [matrice des 36 preuves](../07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md), [ingénierie CI](../07-ENGINEERING/SECURE_ENGINEERING_CI.md), [portes de livraison](../07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md) et [bilan](P16_PHASE_REPORT.md) créés. Tous T13 restent NON EXÉCUTÉS ; aucune CI ni revue ou interop exécutée. P17–P18 continuent sous hypothèses.


## Avancement documentaire P17
[Guide d’exploitation](../08-OPERATIONS/OPERATIONS_GUIDE.md), [procédures incident et reprise](../08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md), [service et économie](../08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md), [16 exercices](../08-OPERATIONS/OPERATIONS_EXERCISES.md) et [bilan](P17_PHASE_REPORT.md) créés. Tous OP17 NON EXÉCUTÉS ; effectifs, couverture, budget et seuils inconnus. Restauration et procédure à exercer avant production ; P18 peut avancer sous hypothèses.


## Avancement documentaire P18 et programme
[Rapport de préparation](../09-VALIDATION/MVP_READINESS_REPORT.md), [paquet directeur](../09-VALIDATION/DIRECTOR_DECISION_BRIEF.md), [audit](../09-VALIDATION/COHERENCE_AUDIT.md), [backlog](../09-VALIDATION/IMPLEMENTATION_BACKLOG.md) et [bilan](P18_PHASE_REPORT.md) créés. Programme documentaire clôturé sous hypothèses ; **BLOCKED** pour MVP cible et pilote réel, sans empêcher recherche ou PoC fictive autorisée. Revue globale et preuves effectives nécessaires.


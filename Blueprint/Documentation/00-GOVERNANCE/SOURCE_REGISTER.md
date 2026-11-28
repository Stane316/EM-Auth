# Registre initial des sources
**Version :** 0.1 | **Statut :** RESEARCH | **Mise à jour :** 2026-11-03

Objectif : traçabilité des premiers résultats ; limites : **extraits des résultats de recherche consultés**, pas lecture intégrale des textes ; conclusions à vérifier en lecture primaire détaillée avant spécification finale. Consultation 2026-10-28 ; dates des pages non affichées : « non précisée ».

| ID | Titre / auteur / date | Lien et sujet | Conclusion soutenue et limite |
|---|---|---|---|
| S01 | Digital Identity Guidelines SP 800-63B-4, NIST, date de publication à confirmer | https://pages.nist.gov/800-63-4/sp800-63b.html | OTP non résistant au phishing ; NIST AAL2 propose une option résistante ; application au Bénin et conformité AAL non présumées. |
| S02 | Best Current Practice for OAuth 2.0 Security, Lodderstedt et al., RFC 9700, janvier 2025 | https://www.rfc-editor.org/rfc/rfc9700.html | PKCE public obligatoire, recommandé confidentiel, correspondance exacte des URI sous exceptions ; vérifier profil intégral. |
| S03 | Server Administration Guide, Keycloak, version « latest », date variable | https://www.keycloak.org/docs/latest/server_admin/index.html | WebAuthn disponible ; le flux conditionnel par défaut peut passer sans deuxième facteur configuré ; fonctionnalités/configuration à vérifier sur version épinglée. Documentation fournisseur, pas test indépendant. |
| S04 | Specifications implemented, Keycloak, date non précisée | https://www.keycloak.org/securing-apps/specifications | OIDC et WebAuthn annoncés ; certification citée pour version spécifique, aucune garantie pour configuration pilote. |
| S05 | Autorité de Protection des Données Personnelles, RAPDP, date non précisée | https://www.rapdp.org/en/node/26 | Référence l’autorité et le code numérique ; ne démontre aucune obligation particulière au pilote. |
| S06 | Data Protection Laws of the World: Benin, DLA Piper, 2025 selon résultat | https://www.dlapiperdataprotection.com/index.html?t=law&c=BJ | Piste secondaire sur le régime ; attention à ses affirmations sur la loi de 2009, statut/abrogation à vérifier au texte officiel ; pas d’avis juridique. |

À étudier : texte consolidé officiel, APDP, OIDC Core, WebAuthn, OWASP ASVS et guides, licences, tarifs, support, avis CVE/GHSA ; aucune source non lue ne constitue une preuve.

## Sources de cadrage P01

Consultées le 2026-10-28 dans les éléments de cette conversation et du workspace. Ces sources établissent des orientations déclarées ; elles ne prouvent pas les conditions de marché ou les capacités techniques.

| ID | Source, auteur et date | Localisation / portée | Limite |
|---|---|---|---|
| C01 | Blueprint définitif de cadrage, version 1.0, organisation EM Consulting Bénin indiquée sur le document ; date de publication non indiquée | [Copie workspace](../references/BLUEPRINT.md), document joint par le porteur, notamment §§2–6, 9, 15, 17 et 20 | Document de cadrage interne ; les orientations qu’il rapporte ne valident pas les choix techniques. |
| C02 | Mandat maître EM AUTH, communiqué par le porteur dans cette conversation ; date de rédaction non indiquée | Message utilisateur initial, §§1–3, 7–8, 13 et 17–19 | Message conversationnel non sauvegardé en texte intégral dans le dossier ; reflète le mandat, pas un témoignage client. |
| C03 | Réponses du directeur retransmises et consignes ultérieures du porteur, dans cette conversation | Synthèse et provenance dans [directives complémentaires](DIRECTIVES_DE_RECHERCHE.md), §§1–6 | Retransmission indirecte ; aucun entretien direct ni URL ou domaine précis fourni dans les éléments accessibles. |
| C04 | Documents initiaux de recherche et registres du workspace, version 0.1 | [Index](../INDEX.md) et documents listés | Productions de travail antérieures ; ne constituent pas des preuves indépendantes du marché ou des essais. |

La numérotation O-01–O-11 de P01 est distincte des identifiants D du mandat et du blueprint, dont certains libellés diffèrent.

## Sources de recherche P02

Consultation : **2026-10-28**. Le niveau de lecture et l’incertitude sont précisés ci-dessous. Les informations de licences et de produits évoluent ; revérifier avant achat ou implémentation.

| ID | Titre, auteur et date | Lien ; contenu pertinent | Lecture et limites |
|---|---|---|---|
| M01 | Politique nationale de promotion et de développement des PME 2025–2034, ministère des PME et de la Promotion de l’emploi du Bénin, avril 2025 | https://pmepe.gouv.bj/doc/447/download — section II : MPME et contraintes | Premières pages et section II consultées ; outil limité aux 30 premières pages. Le chiffre de plus de 90 % ne mesure pas le marché IAM et dépend des définitions/statistiques reprises par le document. |
| M02 | Observatoire de l’Internet, ARCEP Bénin, tableau de bord au 30 septembre 2025, publié décembre 2025 selon l’URL | https://arcep.bj/wp-content/uploads/2025/12/Observatoire_Internet_T3_2025_TaB.pdf — tableaux 1–2, 79 373 abonnements fixes et 10 624 169 mobiles actifs | Document ouvert ; abonnements et non personnes/entreprises uniques ; mesures 2025 non actuelles au sens instantané et pas indicateurs IAM. |
| M03 | World Bank Group Provides $137 Million to Help Accelerate Digital Integration..., Banque mondiale, 10 mars 2026 | https://www.worldbank.org/en/news/press-release/2026/03/11/world-bank-group-provides-137-million-help-accelerate-digital-integration-job-creation-in-benin-liberia-and-sierra-leone — difficultés régionales de connectivité | Communiqué lu ; contexte trois pays, non enquête de connectivité de PME béninoises spécifiques ; chiffres du projet ne sont pas ceux du marché EM AUTH. |
| M04 | L’ASIN dévoile le tout premier rapport national sur les vulnérabilités et incidents du cyberespace béninois, ASIN, 1 juillet 2025 | https://asin.bj/article/50/l-asin-devoile-tout-premier-rapport-national-vulnerabilites-incidents-cyberespace-beninois/ | L’ouverture n’a retourné que le titre ; l’extrait du moteur mentionne des failles d’authentification et de contrôle d’accès. Rapport complet non lu ; pas de généralisation statistique. |
| M05 | Features and licenses for Microsoft Entra multifactor authentication, Microsoft, date affichée par recherche 2025-03-04, contenu évolutif | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-licensing — MFA de base et licences conditionnelles | Section et tableau lus ; page annonce par ailleurs une possible restriction d’accès. Documentation fournisseur, conditions, disponibilité locale et prix à revérifier. |
| M06 | Server Administration Guide et Specifications implemented, Keycloak, version du guide affichée 26.8.1 le jour de lecture | https://www.keycloak.org/docs/latest/server_admin/index.html ; https://www.keycloak.org/securing-apps/specifications — protocoles et statut de conformité | Introduction et tableau OIDC lus ; l’indication Certified (18.0.0) correspond à une version spécifiée, pas certification automatique de toute configuration. Aucun essai produit. |
| M07 | Global IT Service, site commercial, date de publication non indiquée | https://gits.bj/en — activité cybersécurité, conformité, développement annoncée | Page d’accueil lue ; déclarations commerciales non auditées, capacités IAM et prix non vérifiés ; ne préjuge pas du statut concurrent/partenaire. |
| M08 | Votre entreprise informatique au Bénin, Gaël Conseil, date non indiquée | https://www.gaelconseil.com/entreprise-informatique-benin/ — services annoncés en cybersécurité, cloud, support | Contenu pertinent lu ; page commerciale comportant aussi références à d’autres pays ; présence locale, qualité et couverture IAM non auditées. |
| M09 | Lois promulguées, Secrétariat général du gouvernement du Bénin, index actualisé, date variable | https://sgg.gouv.bj/documentheque/lois/5/ — entrée 2020-35 trouvée dans l’extrait du moteur | L’entrée ne s’affiche pas dans le contenu récupéré à l’ouverture. Texte législatif complet et consolidé non lu en P02 ; pas de conclusion juridique. |
| M10 | Configure Generic OAuth authentication, Grafana Labs, documentation « latest », date non indiquée | https://grafana.com/docs/grafana/latest/setup-grafana/configure-access/configure-authentication/generic-oauth/ — intégration OAuth et options | Sections initiales et configuration de connexion lues ; documentation éditeur évolutive, version réelle et sécurité de configuration à tester. |

Les sources C01–C04 documentent les orientations internes ; M01–M10 ne démontrent ni clientèle pilote ni volonté de payer.

## Sources de recherche P03
Consultées le 28-10-2026 ; liens et textes à recontrôler avant déploiement. Sources datées, aucune veille exhaustive prouvée.

| ID | Titre, auteur, date | URL et contenu utilisé | Lecture / limites |
|---|---|---|---|
| L01 | Loi n° 2017-20 du 20 avril 2018 portant Code du numérique, République du Bénin, SGG | https://sgg.gouv.bj/doc/loi-2017-20/download — Livre V, art. 391, 405, 407, 427, 428 et 435 | PDF officiel de 247 pages téléchargé ; extraction ciblée pages PDF 147, 154–155, 165 et 170, OCR imparfait. Pas de lecture intégrale ni de consolidation actuelle établie. |
| L02 | Loi n° 2020-35 du 6 janvier 2021 modifiant et complétant la loi 2017-20, SGG | https://sgg.gouv.bj/doc/loi-2020-35/download | Texte lu intégralement ; modifie articles 121, 125, 464 et dénomination ministérielle. Ne démontre pas absence d'autres modifications. |
| L03 | Guide de mise en conformité, APDP Bénin, 2022 | https://archive.apdp.bj/wp-content/uploads/2022/01/GUIDE-DE-MISE-EN-CONFORMITE_Pt_YD_revu.pdf | Début et partie obligations lus ; guide d'orientation, non texte normatif ; actualité et modalités à confirmer. |
| L04 | Procédures et outils de conformité, APDP, pages archivées et formulaires 2023 | https://archive.apdp.bj/procedures/ ; https://archive.apdp.bj/les-outils-de-la-conformite/ | Pages lues ; déclaration/autorisation et annexes. Vérifier formulaires courants et formalités applicables ; ne pas conclure à une autorisation tacite. |
| L05 | Compte rendu du Conseil des ministres du 2 juillet 2025, SGG | https://sgg.gouv.bj/cm/2025-07-02/ | Section I-3 lue ; annonce huit textes dont cryptologie et identification. Numéros, publication, contenu et entrée en vigueur des textes précis non établis. |
| L06 | Référentiel FSSNQ et arrêté n°006/MND 2023, ASIN | https://asin.bj/doc/16/download | Début et définition du commanditaire lus ; référentiel technique long non lu intégralement ; champ exact à qualifier au cas réel. |
| L07 | Les obligations, présentation juridique hébergée APDP, 2022 | https://archive.apdp.bj/wp-content/uploads/2022/04/ORT-ALLADA.pdf | Extraits et section transfert consultés ; présentation non normative et ne remplace pas analyse des textes ou avis. |
| L08 | Délibérations, APDP, date variable | https://archive.apdp.bj/deliberations/ | Index consulté ; les autorisations citées concernent leurs propres bénéficiaires, non EM AUTH. |


## Sources de recherche P04
Consultation **28-10-2026**. Sources techniques internationales non constitutives en elles-mêmes d'obligations béninoises ; aucun produit n'est certifié par leur citation. Les passages utilisés ont été lus via ouverture ciblée ou extraits de recherche, comme indiqué.

| ID | Titre, auteur, date | URL et résultat | Périmètre / limites |
|---|---|---|---|
| S01 | Digital Identity Guidelines: Authentication and Authenticator Management, NIST SP 800-63B-4, 2025 | https://pages.nist.gov/800-63-4/sp800-63b.html — AAL, phishing, récupération, session | Introduction ouverte et sections ciblées via extraits ; AAL2 doit offrir une option résistante au phishing dans son cadre, AAL3 en exige ; pas une preuve AAL ni obligation béninoise automatique. |
| S02 | Best Current Practice for OAuth 2.0 Security, IETF RFC 9700, janvier 2025 | https://www.rfc-editor.org/rfc/rfc9700.html — URI exactes, PKCE, CSRF, protection des jetons | Introduction ouverte et sections 2, 4.11, 4.14 consultées via extraits ; s'applique si OAuth retenu, ne suffit pas à spécifier OIDC. |
| S03 | OAuth 2.0 for Browser-Based Applications, IETF RFC 10017, 2026 | https://www.rfc-editor.org/info/rfc10017/ — risques JavaScript, architectures et jetons | Introduction ouverte et sections 5–7 via extraits ; cible clients OAuth navigateur, exclut certaines applications OIDC simple domaine ; pas applicable à tous les systèmes web. |
| S04 | Web Authentication Level 3, W3C Recommendation, 25 août 2026 | https://www.w3.org/TR/2026/REC-webauthn-3-20260825/ — liaison au RP et cas d'usage | Introduction et éléments consultés ; aucune preuve de compatibilité d'un appareil ou configuration donnée, ni assurance contre malware/session volée. |
| S05 | #StopRansomware: ALPHV Blackcat, CISA/FBI/HHS, révision 27 février 2024 | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-353a — usurpation support, AiTM et cookies | Résumé et début technique ouverts ; section relative à AiTM et MFA repérée par extrait. Cas observés non représentatifs statistiquement du Bénin. |
| S06 | Threat modelling, OWASP Security Culture, date non indiquée | https://owasp.org/www-project-security-culture/stable/6-Threat_Modelling/ — DFD, frontières, STRIDE, mesures et essais | Méthode lue ; outil méthodologique, pas preuve d'exhaustivité. |
| S07 | Authentication Cheat Sheet, OWASP, date variable | https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html — limitation, messages, verrouillage et DoS | Introduction et recommandations initiales ouvertes ; partie verrouillage via extraits ; vérifier version à l'implémentation. |
| S08 | Logging Cheat Sheet, OWASP, date variable | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html — événements, secrets et panne de journalisation | Introduction ouverte et exclusion/sécurité via extraits ; les logs ne prouvent pas une non-répudiation absolue. |
| S09 | Russian State-Supported Cyber Actors Conduct Phishing Campaign Targeting Zimbra, CISA et partenaires, 23 juillet 2026 | https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-204a — reprise de cookies et vol de session | Extrait moteur consulté ; cas spécifique, page complète non lue ; pas preuve de vulnérabilité d'EM AUTH. |
| S10 | CISA Cross-Sector Cybersecurity Performance Goals v2.0, décembre 2025 | https://www.cisa.gov/sites/default/files/2025-12/CPG_Report_2.0_508c.pdf — hiérarchie MFA et priorité privilèges | Extrait de recherche seulement ; document américain, pas norme juridique locale et pas test d'un authentificateur précis. |


## Sources de recherche P05
Consultées le **28-10-2026**. Ces références techniques ne constituent ni droit béninois ni preuve de compatibilité, de certification ou de sécurité d'EM AUTH. Les recommandations FIDO sont celles d'un consortium de promotion de standards et ne remplacent pas les tests.

| ID | Titre, organisme et date | Lien / résultat | Étendue et limites |
|---|---|---|---|
| A05-01 | SP 800-63B-4, Authenticator and Verifier Requirements, NIST, 2025 | https://pages.nist.gov/800-63-4/sp800-63b/authenticators/ — facteurs, mots de passe, OTP et phishing | Introduction et mots de passe ouverts ; sections OTP, PSTN, phishing par extraits de recherche ; cadre fédéral américain et contexte de conformité spécifiques. |
| A05-02 | SP 800-63B-4, Syncable Authenticators, NIST, 2025 | https://pages.nist.gov/800-63-4/sp800-63b/syncable/ — sync, UV, BE/BS et AAL3 | Début et exigences d'implémentation lus ; exportabilité inhérente des clés synchronisables et non-éligibilité AAL3 dans ce cadre ; ne certifie aucun fournisseur. |
| A05-03 | SP 800-63B-4, Authenticator Event Management, NIST, 2025 | https://pages.nist.gov/800-63-4/sp800-63b/events/ — ajout de facteurs, reprise et notification | Sections début, ajout et reprise lues ; conditions AAL2 via extraits de recherche ; les délais NIST ne sont pas appliqués comme engagement EM AUTH. |
| A05-04 | Web Authentication Level 3, W3C Recommendation du 25 août 2026 | https://www.w3.org/TR/2026/REC-webauthn-3-20260825/ — RP, authentificateur, présence et vérification | Début de spécification lu en P04, détails accessibles via A05-07 ; spécification longue non lue intégralement ; ne démontre aucune compatibilité de parc. |
| A05-05 | Replacing Password-Only Authentication with Passkeys in the Enterprise, FIDO Alliance, date non établie indépendamment | https://fidoalliance.org/white-paper-replacing-password-only-authentication-with-passkeys-in-the-enterprise/ — synchronisation, clés, postes partagés | Sections 2–4 consultées via extrait de recherche, conclusion ouverte ; préconisations de consortium, applications à tester. |
| A05-06 | High Assurance Enterprise FIDO Authentication, FIDO Alliance, date non établie indépendamment | https://fidoalliance.org/white-paper-high-assurance-enterprise-fido-authentication/ — synchronisation, récupération et gestion des clés | Sections récupération/déploiement ouvertes ; attestation et fournisseurs exigent analyse propre, sans preuve qu'un modèle satisfait une politique. |
| A05-07 | Passkey Security Cheat Sheet, OWASP, date non indiquée et contenu évolutif | https://cheatsheetseries.owasp.org/cheatsheets/Passkey_Security_Cheat_Sheet.html — UV/UP, RP, vérification et attestation | Sections introductives et inscription ouvertes ; guide technique, ne remplace pas spécification complète ni revue de bibliothèque. |
| A05-08 | Multifactor Authentication Cheat Sheet, OWASP, date non indiquée et contenu évolutif | https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html — facteurs, limites d'OTP/SMS | Introduction ouverte ; sections OTP et SMS via extraits ; recommandations générales non preuve de contexte béninois. |
| A05-09 | RFC 6238, TOTP, IETF, mai 2011 | https://www.rfc-editor.org/rfc/rfc6238.html — temps, secret, pas de temps | Introduction et exigences initiales ouvertes ; RFC informative, pas d'hypothèse de réseau ou d'interopérabilité réelle. |
| A05-10 | Implementing Phishing-Resistant MFA, CISA, octobre 2022 | https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf — comparaison MFA et number matching | Extraits du document consultés par recherche ; daté, recommandations américaines, pas de validation locale. |


## Sources de recherche P06
Consultées le 28-10-2026. Ces sources techniques ne sont ni loi béninoise ni preuve de conformité d'EM AUTH ; les sources techniques et niveaux NIST s'appliquent à leur propre cadre. Aucune consultation de conseil ni d'autorité.

| ID | Titre, auteur et date | Lien / apport | Lecture et limites |
|---|---|---|---|
| C06-01 | Digital Identity Guidelines: Identity Proofing and Enrollment, NIST SP 800-63A-4, 2025 | https://pages.nist.gov/800-63-4/sp800-63a/proofing/ — résolution, validation et vérification | Introduction, processus et rôles ouverts ; aucun IAL établi pour le scénario ; preuve proportionnée à définir. |
| C06-02 | Authenticator Event Management, NIST SP 800-63B-4, 2025 | https://pages.nist.gov/800-63-4/sp800-63b/events/ — liaison, reprise, notification et révocation | Sections ajout/reprise et perte lues ; exigences AAL2 propres à NIST, pas de certification de la proposition. |
| C06-03 | Privacy Considerations, NIST SP 800-63A-4, 2025 | https://pages.nist.gov/800-63-4/sp800-63a/privacy/ — minimisation, transparence et recours | Début et sections minimisation/notice lus ; droit américain distinct de P03. |
| C06-04 | Scattered Spider AA23-320A, CISA et partenaires, révisé 29 juillet 2025 | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a — usurpation d'employés et détournement support/MFA | Résumé et début technique ouverts ; cas documenté, non preuve d'une attaque sur EM AUTH ou statistique béninoise. |
| C06-05 | System for Cross-domain Identity Management: Protocol, IETF RFC 7644, septembre 2015 | https://www.rfc-editor.org/rfc/rfc7644.html — gestion de ressources identité | Introduction ouverte, opérations via recherche ; SCIM conditionnel, interopérabilité et sécurité réelles non testées ; vérifier mises à jour applicables. |
| C06-06 | Multifactor Authentication Cheat Sheet, OWASP, contenu évolutif, date non indiquée | https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html — perte, changement et notification | Sections reset et changement lues ; recommandations générales à adapter. |
| C06-07 | Passkey Security Cheat Sheet, OWASP, contenu évolutif | https://cheatsheetseries.owasp.org/cheatsheets/Passkey_Security_Cheat_Sheet.html — ajout, reprise et retrait | Sections de sécurité initiales ouvertes en P05, cycle de vie via extraits ; pas preuve d'implémentation. |
| C06-08 | Manage emergency access accounts in Microsoft Entra ID, Microsoft, page évolutive | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access — secours, MFA, monitoring | Introduction et configuration ouvertes ; accès marqué comme pouvant nécessiter autorisation. Spécifique produit, non choix de Microsoft ni règle générale. |
| C06-09 | Identity Proofing Requirements, NIST SP 800-63A-4, 2025 | https://pages.nist.gov/800-63-4/sp800-63a/ial-general/ — exceptions, fraude, formation et alternatives | Passages ciblés via extraits de recherche ; exigences de son cadre, pas obligation de biométrie dans EM AUTH. |


## Sources de recherche P07
Consultation le **28-10-2026**. Normes et recommandations techniques dans leurs domaines ; pas d'obligation béninoise automatique ni conformité ou essai établis. Consultation ciblée ; textes longs non lus intégralement.

| ID | Titre, auteur, date | URL / apport | Lecture et limites |
|---|---|---|---|
| J07-01 | OAuth 2.0 Security Best Current Practice, IETF RFC 9700, janvier 2025 | https://www.rfc-editor.org/rfc/rfc9700.html — PKCE, redirection, refresh et risque de rejeu | Introduction ouverte et §2/4 extraits de recherche ; règles applicables aux profils OAuth correspondants. |
| J07-02 | OpenID Connect Core 1.0, OpenID Foundation, final errata 2, décembre 2023 | https://openid.net/specs/openid-connect-core-1_0.html — authentification, ID token, fraîcheur | Sommaire/ouverture et §3.1.3.7 extraits de recherche ; spécification non lue intégralement. |
| J07-03 | OpenID Connect Back-Channel Logout 1.0, OpenID Foundation, final errata 1, décembre 2023 | https://openid.net/specs/openid-connect-backchannel-1_0.html — notification et validation du Logout Token | Introduction ouverte ; §2.4–2.8 extraits de recherche ; nécessite support et joignabilité du RP, non garantie universelle. |
| J07-04 | OpenID Connect RP-Initiated Logout 1.0, OpenID Foundation, septembre 2022 | https://openid.net/specs/openid-connect-rpinitiated-1_0.html — demande de sortie au fournisseur | Introduction et début §2 ouverts ; demande ne démontre pas terminaison globale. |
| J07-05 | OAuth 2.0 Token Revocation, IETF RFC 7009, août 2013 | https://www.rfc-editor.org/rfc/rfc7009.html — HTTP 200, 503, cascades et propagation | Sections 2.1–3 ouvertes ; comportement réel d'AS/RS à tester. |
| J07-06 | OAuth 2.0 Token Introspection, IETF RFC 7662, octobre 2015 | https://www.rfc-editor.org/rfc/rfc7662.html — état actif, accès et cache | Sections 2.1–2.2 ouvertes, cache/sécurité par extraits ; `active` dépend de l'implémentation. |
| J07-07 | Digital Identity Guidelines: Authentication, NIST SP 800-63B-4, 2025 | https://pages.nist.gov/800-63-4/sp800-63b/session/ ; https://pages.nist.gov/800-63-4/sp800-63b/aal/ — sessions distinctes et limites AAL | Session §5.1 ouverte ; §2.2/2.3 via extraits de recherche ; recommandations et exigences dans cadre NIST, aucune certification EM AUTH. |
| J07-08 | JSON Web Token Best Current Practices, IETF RFC 8725, février 2020 | https://www.rfc-editor.org/rfc/rfc8725.html — confusion, algorithmes, issuer et audience | Passages §2–3 consultés via extraits ; nécessité de profils différents selon type de JWT. |
| J07-09 | OAuth 2.0 Demonstrating Proof of Possession, IETF RFC 9449, septembre 2023 | https://www.rfc-editor.org/rfc/rfc9449.html — liaison, limites XSS et rejeu | Introduction ouverte, §7/11 via extraits ; support des trois parties et anti-rejeu à tester. |
| J07-10 | OAuth 2.0 for Browser-Based Applications, IETF RFC 10017, 2026 | https://www.rfc-editor.org/info/rfc10017/ — BFF et client navigateur | Introduction ouverte en P04, sections 5–6 via extraits ; champ limité aux clients OAuth navigateur. |
| J07-11 | SAML V2.0 Technical Overview, OASIS Security Services TC, Committee Draft 02, 25 mars 2008 | https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html — profils et SLO | Page ouverte, §5.3 via extraits ; document de présentation, ne remplace pas normes SAML/profil ni test d'implémentation. |
| J07-12 | Profiles for OASIS SAML V2.0, OASIS, 15 mars 2005 | https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf — profils SSO et Single Logout | Extraits de recherche §4.4, PDF non lu intégralement ; vérifier errata et profil retenu. |


## Sources de recherche P08
Consultées le **28-10-2026** ; pages dynamiques et `main`, versions et prix doivent être figés et revérifiés. Documentation éditeur = déclaration du fournisseur, non test indépendant. Pages longues lues partiellement ; distinction précisée ci-dessous. Dates non affichées notées « non indiquée ».

| ID | Titre, auteur, date | URL, conclusion et limite de lecture |
|---|---|---|
| T08-01 | Zero Trust Architecture, NIST, août 2020 | https://csrc.nist.gov/pubs/sp/800/207/final — résumé lu ; pas de confiance fondée sur position réseau et authentification/autorisation distinctes ; document intégral non lu, pas une obligation locale. |
| T08-02 | LICENSE.txt, Keycloak project, Apache License 2.0 janvier 2004 | https://github.com/keycloak/keycloak/blob/main/LICENSE.txt — en-tête et premières sections lus ; dépôt `main`, vérifier artefacts et dépendances. |
| T08-03 | Keycloak, Keycloak project, date non indiquée | https://www.keycloak.org/ — page lue : OIDC/SAML, courtage et LDAP/AD annoncés ; ne prouve pas intégration, disponibilité ni logout global réel. |
| T08-04 | LICENSE, authentik project, 2023 | https://github.com/goauthentik/authentik/blob/main/LICENSE — texte lu : MIT et exceptions ; vérifier licence du répertoire enterprise et des dépendances pour version distribuée. |
| T08-05 | Importing and exporting realms, Keycloak project, date non indiquée | https://www.keycloak.org/server/importExport — premier segment lu : limites d'export et arrêt nœuds ; ne garantit pas sauvegarde complète. |
| T08-06 | Proxy provider, authentik project, date non indiquée | https://docs.goauthentik.io/add-secure-apps/providers/proxy/ — premier segment lu : modes, identité par en-têtes, pas de règles par application en forward-auth de domaine ; sécurité du déploiement non testée. |
| T08-07 | Pricing, authentik Security, date non indiquée | https://goauthentik.io/pricing/ — page lue : limites des éditions, tarifs et support ; offre publique susceptible de changement, aucun devis local. |
| T08-08 | LICENSING.md, ZITADEL, date non indiquée | https://github.com/zitadel/zitadel/blob/main/LICENSING.md — page lue : AGPL-3.0-only et exceptions ; pas avis juridique, version `main`. |
| T08-09 | ZITADEL Self-Hosted, ZITADEL, date non indiquée | https://zitadel.com/self-hosted — page lue : licence commerciale et support, présentation commerciale non preuve d'isolation, disponibilité ou conformité. |
| T08-10 | SAML Endpoints in ZITADEL, ZITADEL, 2026 | https://zitadel.com/docs/apis/saml/endpoints — extrait de recherche : ZITADEL IdP vers SP ; ne prouve pas sens inverse ou SLO de bout en bout. |
| T08-11 | Microsoft Entra Pricing, Microsoft, date non indiquée | https://www.microsoft.com/en-us/security/microsoft-entra-pricing — premier segment lu : prix US P1 et conditions ; disponibilité locale et contrat non confirmés. |
| T08-12 | Pricing, Auth0 / Okta, date non indiquée | https://auth0.com/pricing — premier segment lu : page interactive B2C, prix selon volume/offre ; ni contrat B2B ni tarif béninois. |
| T08-13 | Export Password Hashes and MFA Secrets, Auth0, date non indiquée | https://auth0.com/docs/manage-users/user-migration/export-password-hashes-and-mfa-secrets — extraits de recherche : demande, revue d'éligibilité, aucun délai garanti ; portabilité et cryptographie de la destination non établies. |
| T08-14 | Configuring a reverse proxy, Keycloak project, date non indiquée | https://www.keycloak.org/server/reverseproxy — premier segment lu : restrictions réseau, écrasement en-têtes et gestion ; exemple de contrôle, non preuve de configuration déployée. |
| T08-15 | High availability overview, Keycloak project, date non indiquée | https://www.keycloak.org/high-availability/introduction — page lue : dépendances externes et responsabilité globale de l'opérateur ; support et disponibilité à vérifier version choisie. |


## Sources de recherche P09
Consultation le **28-10-2026**. Normes techniques et bonnes pratiques dans leurs champs, non obligations locales automatiques. Lectures **partielles** signalées ; extraits de recherche ne garantissent pas lecture intégrale. Aucune preuve de configuration ni de compatibilité de l'application réelle.

| ID | Titre, auteur, date | URL — conclusion et limites |
|---|---|---|
| I09-01 | Best Current Practice for OAuth 2.0 Security, IETF RFC 9700, janvier 2025 | https://www.rfc-editor.org/rfc/rfc9700.html — segment 1 §2 : redirect exact, PKCE, anti mix-up ; autres § par extraits. ROPC interdit dans champ RFC ; ne vérifie aucune implémentation. |
| I09-02 | OpenID Connect Core 1.0 errata 2, OpenID Foundation, décembre 2023 | https://openid.net/specs/openid-connect-core-1_0.html — segment 2 introduction ; §2 et §3.1.3.7 par extraits de recherche : claims et validation ID token ; texte entier non lu. |
| I09-03 | OAuth 2.0 for Browser-Based Applications, IETF RFC 10017, août 2026 | https://www.rfc-editor.org/rfc/rfc10017.html — segment 1 et §6 par extraits : PKCE et risques XSS ; BFF ne bloque pas actions pilotées par JS malveillant. |
| I09-04 | OAuth 2.0 for Native Apps, IETF RFC 8252, octobre 2017 | https://www.rfc-editor.org/rfc/rfc8252.html — segment 1 §4–6 lu : navigateur externe et PKCE ; pas preuve de support mobile réel. |
| I09-05 | OAuth 2.0 Authorization Server Issuer Identification, IETF RFC 9207, mars 2022 | https://www.rfc-editor.org/rfc/rfc9207.html — segment 0 introduction et §1 : paramètre `iss` anti mix-up ; support des deux extrémités à tester. |
| I09-06 | OpenID Connect Discovery 1.0 errata 2, OpenID Foundation, décembre 2023 | https://openid.net/specs/openid-connect-discovery-1_0.html — segment 0 introduction ; métadonnées et endpoints ; sécurité de la source et configuration à vérifier. |
| I09-07 | Profiles for OASIS SAML V2.0, OASIS, mars 2005 ; SAML Errata 05, OASIS, mai 2012 | https://docs.oasis-open.org/security/saml/v2.0/saml-profiles-2.0-os.pdf ; https://docs.oasis-open.org/security/saml/v2.0/errata05/os/saml-v2.0-errata05-os.html — §4.1.4 et E26 par extraits ; PDF et errata non lus intégralement ; spécification selon profil. |
| I09-08 | SAML Security Cheat Sheet, OWASP, date non indiquée | https://cheatsheetseries.owasp.org/cheatsheets/SAML_Security_Cheat_Sheet.html — segment 0 lu : validation, clés de confiance et wrapping ; conseil complémentaire, ne remplace norme ni test. |
| I09-09 | System for Cross-domain Identity Management Protocol, IETF RFC 7644, septembre 2015 | https://www.rfc-editor.org/rfc/rfc7644.html — segment 1 §2 et §3 pagination/erreurs par extraits ; SCIM ne définit pas sa propre authentification, support des opérations à vérifier. |
| I09-10 | Cursor-Based Pagination of SCIM Resources, IETF RFC 9865, octobre 2025 | https://www.rfc-editor.org/rfc/rfc9865.html — segment 0 introduction/§2 : extension à RFC 7643/7644 ; support conditionnel. |
| I09-11 | OpenID Connect Back-Channel Logout 1.0 errata 1, OpenID Foundation, décembre 2023 | https://openid.net/specs/openid-connect-backchannel-1_0.html — segment 1 §2.1–2.4 : découverte et URI RP, limites de livraison ; pas garantie de retrait global. |
| I09-12 | What is Self-Certification, OpenID Foundation, date non indiquée | https://openid.net/certification/what-is-self-certification-faq/ — segment 0 : déclaration de conformité d'un déploiement à des profils ; n'atteste pas l'intégration EM AUTH. |


## Sources de recherche P10
Consultation le **28-10-2026** ; sources techniques de recommandation, documentation fournisseur ou document APDP, non preuve de produit ou d'environnement EM. Lectures ciblées, pas de lecture intégrale des longs guides. Les obligations locales et formalités réelles sont examinées dans [P03](../01-DISCOVERY/LEGAL_ASSESSMENT.md), sous réserve de version actuelle et avis spécialisé.

| ID | Titre, auteur et date | URL, résultat et limites |
|---|---|---|
| D10-01 | Contingency Planning Guide for Federal Information Systems, NIST SP 800-34 Rev.1 mise à jour 11 novembre 2010 | https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final — résumé de la page officielle lu ; BIA et plans de continuité ; document intégral non lu ; cadre fédéral américain non loi béninoise. |
| D10-02 | #StopRansomware Guide, CISA/NSA/FBI/MS-ISAC, septembre 2023 et page évolutive | https://www.cisa.gov/stopransomware/ransomware-guide — segment 0 lu : sauvegardes chiffrées hors ligne et testées ; sections sur immutabilité par extraits de recherche ; pas preuve de sauvegarde chez EM. |
| D10-03 | Technical Reference Architecture SCuBA, CISA, page évolutive 2024 | https://www.cisa.gov/resources-tools/services/technical-reference-architecture-tra — segment 0 et §6.1/6.9 par extraits : fournisseur SaaS et client partagent les responsabilités ; chaque contrat diffère. |
| D10-04 | Pièces à joindre au formulaire unique, APDP Bénin, date non indiquée | https://apiprod.apdp.bj/storage/f330ebafae74b1ab250a44db1848c632/LISTE.PIECES-A-JOINDRE_FORMULAIRE-UNIQUE.pdf — segment 0 lu : documents de sécurité, sous-traitance et transferts ; liste non exhaustive et version/régime à confirmer, pas avis juridique. |
| D10-05 | Importing and exporting realms, Keycloak project, page évolutive | https://www.keycloak.org/server/importExport — segment 0 lu : export incomplet et cohérence sous conditions ; exemple produit/version à confirmer, pas choix technologique. |
| D10-06 | Recovering a CloudNativePG cluster from an S3 backup, Keycloak project, page évolutive | https://www.keycloak.org/high-availability/single-cluster/deploy-cnpg-recovery — segment 0 lu et section stale data par extraits : PITR perd écritures postérieures ; exemple spécifique, pas procédure universelle. |
| D10-07 | Manage emergency access accounts in Microsoft Entra ID, Microsoft, page évolutive | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access — segment 0 lu : accès fort et indépendance fédération ; exemple Entra seulement, support/contrat non prouvé. |
| D10-08 | Implementing SLOs, Steven Thurgood et David Ferguson, Google SRE Workbook, 2018 | https://sre.google/workbook/implementing-slos/ — segment 0 lu et définitions par extraits : objectifs fondés sur mesures et parties prenantes ; chiffres du livre non cibles EM. |
| D10-09 | Security in AWS Backup, AWS, date non indiquée | https://docs.aws.amazon.com/aws-backup/latest/devguide/security-considerations.html — segment 0 lu : responsabilité client pour plans et tests de restauration ; exemple AWS, aucun contrat AWS présumé. |
| D10-10 | High availability overview, Keycloak project, page évolutive | https://www.keycloak.org/high-availability/introduction — page lue : HA dépend de base, réseau et exploitation, objectifs à valider par opérateur ; aucune topologie adoptée. |


## Sources de recherche P11
Consultées le **28-10-2026**, lecture ciblée du premier segment sauf indication ; pages dynamiques et marchés/versions susceptibles d'évoluer. Les prix publics US et exemples ne sont pas des devis béninois. Licences à vérifier pour la version, ses dépendances et le modèle commercial ; sources techniques ne démontrent pas la sécurité de l'intégration.

| ID | Titre — auteur/date | URL — constat et limites |
|---|---|---|
| T11-01 | Creating a React App — React, page évolutive | https://react.dev/learn/creating-a-react-app — déploiement statique ou serveur ; recommandations éditeur, pas preuve de sécurité ou UX. |
| T11-02 | Node.js Releases — Node.js, page évolutive | https://nodejs.org/en/about/previous-releases — LTS recommandée en production ; cycle dépend version ; date et compatibilité à renouveler. |
| T11-03 | Spring Security — Spring, page évolutive | https://spring.io/projects/spring-security — authentification et protections annoncées ; configuration et compatibilité réelles non testées. |
| T11-04 | Security in Django 5.2 — Django Software Foundation, page versionnée | https://docs.djangoproject.com/en/5.2/topics/security/ — XSS/CSRF/SQL et limites ; ne démontre aucune configuration EM. |
| T11-05 | PostgreSQL License — PostgreSQL Global Development Group, page évolutive | https://www.postgresql.org/about/licence/ — conditions de licence ; dépendances et service commercial non examinés. |
| T11-06 | Configuring the database — Keycloak, page courante | https://www.keycloak.org/server/db — tableau support et dev-file non production ; version documentaire et couple réel à vérifier avant usage. |
| T11-07 | Versioning Policy — PostgreSQL Global Development Group, page évolutive | https://www.postgresql.org/support/versioning/ — support 5 ans, branche 14 fin prévue 12-11-2026 ; version et politique actualisables. |
| T11-08 | AWS Secrets Manager pricing — Amazon Web Services, page évolutive | https://aws.amazon.com/secrets-manager/pricing/ — exemple officiel 0,40 USD/secret/mois et 0,05 USD/10k appels ; tarif régional dynamique non confirmé, autres services en sus. |
| T11-09 | OpenBao LICENSE — OpenBao, dépôt main | https://github.com/openbao/openbao/blob/main/LICENSE — licence racine MPL 2.0 ; pas analyse exhaustive de dépendances. |
| T11-10 | HashiCorp Licensing FAQ et Vault Enterprise license keys — HashiCorp, FAQ modifiée 2024 ; documentation évolutive | https://www.hashicorp.com/en/license-faq et https://developer.hashicorp.com/vault/docs/license — BSL/version et règles de licence Enterprise ; FAQ affichée partiellement, consulter texte et conseil juridique pour usage commercial précis. |
| T11-11 | GitHub plans and pricing — GitHub, page évolutive | https://github.com/pricing — Team 4 USD/utilisateur/mois et 3 000 minutes affichées ; plan et éligibilité par dépôt à confirmer. |
| T11-12 | Secure use reference — GitHub Docs, page évolutive | https://docs.github.com/en/actions/reference/security/secure-use — moindre privilège et limites du masquage ; premier segment, outil non choisi. |
| T11-13 | OpenID Connect — GitHub Docs, page évolutive | https://docs.github.com/en/actions/concepts/security/openid-connect — jetons courts sous relation de confiance configurée ; sécurité des claims et environnement à vérifier. |
| T11-14 | Pricing et Hobby Plan — Vercel, pages évolutives | https://vercel.com/pricing et https://vercel.com/docs/plans/hobby — Pro 20 USD/mois et crédit, Hobby personnel non commercial ; frais additionnels, taxes et conditions du plan. |
| T11-15 | Actions runner pricing — GitHub Docs, page évolutive | https://docs.github.com/en/billing/reference/actions-runner-pricing — Linux x64 2 cœurs 0,006 USD/min, arrondi par job ; allocations et périmètre du contrat à confirmer. |
| T11-16 | Compute minutes — GitLab Docs, page évolutive | https://docs.gitlab.com/ci/pipelines/compute_minutes/ — 400 min GitLab.com Free et facteurs pour runners d'instance ; mode auto-hébergé et quotas diffèrent. |
| T11-17 | Microsoft Entra pricing — Microsoft, page US évolutive | https://www.microsoft.com/en-us/security/microsoft-entra-pricing — P1 7 USD/utilisateur/mois, paiement annuel ; marché, licence existante et contrat à vérifier. |
| T11-18 | Pricing — Auth0, page évolutive | https://auth0.com/pricing — état affiché par défaut B2C Essentials 35 USD/mois jusqu'à 500 MAU ; ne s'applique pas d'office à B2B, à un pays ou à toutes les fonctions. |
| T11-19 | LICENSE.txt — Keycloak, dépôt main | https://github.com/keycloak/keycloak/blob/main/LICENSE.txt — licence racine Apache 2.0 ; pas garantie d'assistance ou licence des extensions. |
| T11-20 | Known Exploited Vulnerabilities Catalog — CISA, page évolutive | https://www.cisa.gov/known-exploited-vulnerabilities-catalog — catalogue de priorisation ; ne démontre pas absence de vulnérabilité ou obligation béninoise. |
| T11-21 | Amazon RDS for PostgreSQL pricing — AWS, page évolutive | https://aws.amazon.com/rds/postgresql/pricing/ — dimensions instance/zone/stockage ; prix dynamiques de région non récupérés, aucun montant retenu. |
| T11-22 | Software Supply Chain Security Cheat Sheet — OWASP, page évolutive | https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html — risques source/build/dépendances et mesures ; lecture partielle, guide non certification. |


## Sources de recherche P12
Consultées le **28-10-2026** ; lectures ciblées, premier segment sauf indication. Recommandations étrangères et normes sont des références, pas des obligations béninoises ni des résultats clients. Les sources P02–P11 restent applicables.

| ID | Titre — auteur/date | URL — constat et limites |
|---|---|---|
| P12-S01 | How the discovery phase works — GOV.UK Service Manual, page évolutive | https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works — premier segment : étudier besoins, contraintes, baseline avant construction ; cadre UK, non preuve locale. |
| P12-S02 | Secure by Design — CISA, page évolutive | https://www.cisa.gov/securebydesign — sécurité comme exigence produit et MFA/log/SSO ; guide US, pas obligation béninoise ni validation de configuration. |
| P12-S03 | Understanding SC 3.3.8 Accessible Authentication (Minimum) — W3C WAI, page évolutive | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html — premier segment : mécanisme/alternative pour charge cognitive, gestionnaires et coller ; critère ciblé, ne démontre pas conformité WCAG globale. |
| P12-S04 | Indicateurs QoS des opérateurs mobiles 15–21 août 2026 — ARCEP Bénin, 28-08-2026 | https://arcep.bj/publication-des-indicateurs-de-qualite-de-service-qos-des-operateurs-mobiles-au-benin-periode-du-15-au-21-aout-2026/ — page lue sur segments 0 et recherche indexée : indicateurs jugés globalement conformes ; agrégation/période ne préjugent pas du réseau d'un client. |
| P12-S05 | Benin World Bank Enterprise Survey 2024, dictionnaire — Banque mondiale, 2024–2025, page modifiée 15-05-2025 | https://microdata.worldbank.org/catalog/6672/data-dictionary/F1 — premier segment et extraits indexés : présence de variables sur connectivité et interruptions ; microdonnées non téléchargées ni analysées, aucun résultat chiffré retenu. |
| P12-S06 | NIST SP 800-63B-4 Authentication and Authenticator Management — NIST, 26-08-2025 | https://pages.nist.gov/800-63-4/sp800-63b.html — segment 0 : AAL2 exige deux facteurs et propose option résistante au phishing ; contexte US, ne certifie pas EM, pas obligation béninoise. |
| P12-S07 | Designing good government services — GOV.UK Service Manual, page évolutive | https://www.gov.uk/service-manual/design/introduction-designing-government-services — segment 0 : parcours complet et aide humaine ; cadre UK, besoin local non observé. |
| P12-S08 | Web Content Accessibility Guidelines 2.2 — W3C, recommandation 12-12-2024 | https://www.w3.org/TR/WCAG22/ — segment 0 : critères testables d'accessibilité ; lecture partielle et aucune conformité produit démontrée. |
| P12-S09 | OpenID Connect Core 1.0 — OpenID Foundation, 2014 | https://openid.net/specs/openid-connect-core-1_0-final.html — segment 0 : périmètre de l'authentification fédérée ; profil réel, autorisations métier et interopérabilité non établis. |


## Sources de recherche P13
Consultées le 28-10-2026 ; lectures ciblées, premier segment sauf précision. Normes et guides techniques ne sont pas des lois béninoises ni des preuves d’implémentation. P03 conserve les vérifications juridiques et limites de consolidation.

| ID | Titre, auteur et date | URL — conclusion et limite |
|---|---|---|
| P13-S01 | Writing user stories — GOV.UK, dernière mise à jour 23-05-2016 | https://www.gov.uk/service-manual/agile-delivery/writing-user-stories — acteur, besoin, résultat et critères ; guide britannique, besoins EM non observés. |
| P13-S02 | NIST SP 800-218 SSDF 1.1 — Souppaya, Scarfone et Dodson, février 2022 | https://csrc.nist.gov/pubs/sp/800/218/final — page/abstract lu : pratiques de développement sûr et communication fournisseur ; pas certification ou obligation béninoise. |
| P13-S03 | RFC 9700 Best Current Practice for OAuth 2.0 Security — IETF, janvier 2025 | https://www.rfc-editor.org/rfc/rfc9700.html — premier segment et extraits sur PKCE et redirections ; applicable si OAuth retenu, pas preuve de configuration. |
| P13-S04 | NIST SP 800-63B-4, Authenticators — NIST, 26-08-2025 | https://pages.nist.gov/800-63-4/sp800-63b/authenticators/ — segment 0 et extraits : mots de passe/OTP non résistants au phishing ; cadre US, aucune certification AAL. |
| P13-S05 | ASVS 5.0 V7.2 session management — OWASP, page évolutive | https://cornucopia.owasp.org/taxonomy/asvs-5.0/07-session-management/02-fundamental-session-management-security — contrôle serveur et renouvellement de session ; pas évaluation ASVS complète. |
| P13-S06 | Understanding WCAG 2.2 3.3.8 — W3C, page évolutive | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html — premier segment : aide, gestionnaire/coller et limites du critère ; pas déclaration de conformité complète. |
| P13-S07 | Les outils de la conformité — APDP Bénin, page archivée, date non précisée | https://archive.apdp.bj/les-outils-de-la-conformite/ — segment 0 : formulaires et annexes sous-traitance/transfert ; versions et régime applicable à vérifier avec APDP/conseil. |
| P13-S08 | RFC 7009 OAuth 2.0 Token Revocation — Lodderstedt et al., août 2013 | https://www.rfc-editor.org/rfc/rfc7009.html — segment 0 : mécanisme de demande de révocation ; pas preuve que chaque RP/API a cessé d’accepter le jeton. |


## Sources de recherche P14
Consultées le 28-10-2026 ; lectures ciblées et limites ci-dessous. WCAG et WebAuthn sont références techniques, sans obligation juridique locale présumée ni conformité EM démontrée ; guides de service ne constituent pas résultats utilisateurs béninois.

| ID | Titre — auteur/date | URL — portée et limite |
|---|---|---|
| UX14-01 | WCAG 2.2 — W3C, recommandation 12-12-2024 ; Understanding 3.3.8 — W3C WAI, page évolutive | https://www.w3.org/TR/WCAG22/ et https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html — segment 1 de WCAG et segment 0 du guide lus ; critères et mécanismes d’authentification ; aucune conformité globale démontrée. |
| UX14-02 | User Notification, Forms Tutorial — W3C WAI, 2023 | https://www.w3.org/WAI/tutorials/forms/notifications/ — page lue : résumé, libellés, erreurs liées et notifications ; techniques à vérifier avec technologies réelles. |
| UX14-03 | Passkeys — FIDO Alliance, page évolutive | https://fidoalliance.org/passkeys/ — segment 0 principalement bandeau de cookies, détails par extraits de recherche ; authentification inter-appareil et clé amovible possibles selon conditions, pas de compatibilité réelle prouvée. |
| UX14-04 | Web Authentication Level 2 — W3C, recommandation 08-04-2021 | https://www.w3.org/TR/webauthn-2/ — segment 0 et extraits ciblés : API, consentement et contexte utilisateur ; utilisateur physique peut différer sur authentificateur partagé. Lecture non intégrale ; vérifier versions et errata. |
| UX14-05 | Authentication Cheat Sheet — OWASP, page évolutive | https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html — segment 0 et extraits ciblés sur messages génériques/énumération ; compromis UX et sécurité à vérifier. |
| UX14-06 | Error message — GOV.UK Design System, page évolutive | https://design-system.service.gov.uk/components/error-message/ — segment 0 : erreur locale et résumé liés ; conservation des champs non applicable sans analyse aux secrets et postes partagés. |
| UX14-07 | Common techniques to build offline applications — Jake Archibald / web.dev, 2020 | https://web.dev/articles/offline-cookbook — segment 0 et extraits : différents caches et états ; ne prouve pas autorisation hors ligne ni recommandation de rejouer opérations sensibles. |
| UX14-08 | NIST SP 800-63B-4, Authenticators — NIST, 26-08-2025 | https://pages.nist.gov/800-63-4/sp800-63b/authenticators/ — lecture ciblée P13 et extraits : OTP non résistant au phishing ; cadre US, aucune certification AAL. |


## Sources de recherche P15
Consultées le 28-10-2026, via lecture ciblée (premier segment sauf indication) et extraits de recherche ciblés ; ces sources ne prouvent ni compatibilité ni sécurité du produit envisagé. Normes et bonnes pratiques ne valent pas obligation juridique locale.

| ID | Auteur, titre, date | URL, constat, limites |
|---|---|---|
| P15-S01 | IETF, RFC 9700 — Best Current Practice for OAuth 2.0 Security, janvier 2025 | https://datatracker.ietf.org/doc/html/rfc9700 — lecture segment 0 et extraits : risques, transaction liée, PKCE S256, redirect strict ; l’application exacte dépend du profil. |
| P15-S02 | OpenID Foundation, OpenID Connect Core 1.0, errata set 2, 2026 | https://openid.net/specs/openid-connect-core-1_0.html — table des matières segment 0 et extraits ciblés section validation : issuer, audience et nonce ; aucune validation réelle. |
| P15-S03 | OWASP, API Security Top 10, 2023 | https://api-security.owasp.org/editions/2023/en/0x11-t10/ — page lue : BOLA, propriétés, fonctions, SSRF et consommation ; guide de menaces, pas certification. |
| P15-S04 | IETF, RFC 7644 — SCIM Protocol, septembre 2015 | https://datatracker.ietf.org/doc/html/rfc7644 — segment 0 et extraits recherche : gestion d’identités normalisée, endpoints, sécurité ; options et implémentations à qualifier. |
| P15-S05 | IETF, RFC 7009 — OAuth 2.0 Token Revocation, août 2013 | https://datatracker.ietf.org/doc/html/rfc7009 — segment 0 et extraits : 200 peut aussi répondre à un jeton invalide ; propagation et périmètre des sessions à mesurer. |
| P15-S06 | IETF, RFC 9110 — HTTP Semantics, juin 2022 | https://datatracker.ietf.org/doc/html/rfc9110 — segment 0 et extraits §9.2.2 : ne pas rejouer automatiquement non-idempotent sans garantie ; mécanisme déduplication proposé par le dossier, pas imposé par RFC. |
| P15-S07 | IETF, RFC 9457 — Problem Details for HTTP APIs, juillet 2023 | https://datatracker.ietf.org/doc/html/rfc9457 — segment 0 : format d’erreur machine ; éviter divulgation, ne remplace pas erreurs OAuth/SCIM. |
| P15-S08 | OpenAPI Initiative, OpenAPI Specification 3.1.1, 24 octobre 2024 | https://spec.openapis.org/oas/v3.1.1.html — segment 0 et extraits : description d’interface ; versions ultérieures existent, aucune version ni sécurité d’API adoptée. |
| P15-S09 | IETF, RFC 7662 — OAuth 2.0 Token Introspection, octobre 2015 | https://datatracker.ietf.org/doc/html/rfc7662 — extraits recherche : état actif, autorisation du serveur de ressource, limites sur cache et disponibilité à qualifier ; non testé. |


## Sources de recherche P16
Consultées le 28-10-2026. Lectures ciblées indiquées, sans prétendre à une analyse intégrale des normes ; aucune obligation béninoise ni certification n’est déduite de ces références.

| ID | Titre, auteur et date | URL et constat / limite |
|---|---|---|
| P16-S01 | Secure Software Development Framework v1.1 — NIST SP 800-218, 2022 | https://csrc.nist.gov/projects/ssdf — segment 0 lu : préparation, protection, production et réponse ; exemples adaptables, pas obligation locale. Draft 1.2 mentionné par NIST ; statut final à vérifier ultérieurement. |
| P16-S02 | CI/CD Security Cheat Sheet — OWASP, page évolutive | https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html — segment 0 et extraits : isolation, revue et moindre privilège ; guide, pas validation d’une CI. |
| P16-S03 | SLSA Build Track Basics — OpenSSF, spécification v1.2 | https://slsa.dev/spec/v1.2/build-track-basics — page lue : provenance L1 et exigences croissantes L2/L3 ; aucun niveau revendiqué. |
| P16-S04 | OWASP ASVS 5.0.0 — OWASP, 30 mai 2025 | https://asvs.owasp.org/ — page lue : référentiel de vérification web ; niveau et périmètre à choisir, aucun audit ASVS réalisé. |
| P16-S05 | Secure use reference — GitHub, page évolutive | https://docs.github.com/en/actions/reference/security/secure-use — segment 0 et extraits : permissions et risque d’exécution de code non fiable ; exemple fournisseur, non sélection ni garantie des réglages par défaut. |
| P16-S06 | Selecting Web Accessibility Evaluation Tools — W3C WAI, 2024 | https://www.w3.org/WAI/test-evaluate/tools/selecting/ — segment 0 lu : outils ne déterminent pas seuls accessibilité ; revue humaine et contexte réels nécessaires. |
| P16-S07 | 2026 Minimum Elements for SBOM — CISA et partenaires, communiqué du 29 juillet 2026 | https://www.cisa.gov/news-events/news/cisa-and-partners-unveil-updated-software-bill-materials-resource-improves-transparency-security-and — communiqué lu ; éléments dont licence et contexte, mais SBOM n’établit ni sécurité ni obligation locale. |
| P16-S08 | RFC 9700, Best Current Practice for OAuth 2.0 Security — IETF, janvier 2025 | https://datatracker.ietf.org/doc/html/rfc9700 — déjà consulté en P15 ; recherches complémentaires ciblées ; cas de tests conditionnels au profil retenu. |


## Sources de recherche P17
Consultées le 28-10-2026. Lectures ciblées et limites précisées ; sources techniques et étrangères ne sont pas obligations juridiques béninoises, et aucun résultat d’exploitation n’en découle.

| ID | Auteur, titre, date | URL, constat et limites |
|---|---|---|
| P17-S01 | NIST, SP 800-61 Rev. 3, Incident Response Recommendations, avril 2025 | https://csrc.nist.gov/pubs/sp/800/61/r3/final — page de publication lue ; préparation, détection, réponse et reprise dans gestion des risques ; ne remplace pas procédure spécifique. |
| P17-S02 | CISA et partenaires, #StopRansomware Guide, 2023, copie 2025 | https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf — fetch direct a échoué ; extraits de recherche : sauvegardes hors ligne chiffrées et tests de reprise ; pas de lecture complète. |
| P17-S03 | NIST, glossaire RTO et RPO, sources SP 800-34 Rev.1 | https://csrc.nist.gov/glossary/term/rto et https://csrc.nist.gov/glossary/term/rpo — pages lues, définitions ; aucun objectif EM ou délai constaté. |
| P17-S04 | Thurgood et Ferguson / Google, Implementing SLOs, SRE Workbook | https://sre.google/workbook/implementing-slos/ — segment 0 et extraits de recherche : SLI, objectifs et décision métier ; exemples Google non cibles EM. |
| P17-S05 | OWASP, Secrets Management Cheat Sheet, page évolutive | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html — segment 0 lu : droits minimaux, rotation et révocation effective ; modèle technique à adapter. |
| P17-S06 | AWS, REL09-BP04, récupération périodique des données | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html — segment 0 lu : restaurer et vérifier intégrité/RTO/RPO ; documentation fournisseur, AWS non sélectionné. |
| P17-S07 | APDP, Politique de gestion des incidents de violation de données personnelles, date de publication non établie | https://apiprod.apdp.bj/storage/1c6fe348e3baacef3e9ff2e35c18936a/Politique-de-gestion-des-incidents-CORRIGEE.pdf — fetch direct échoué ; extraits moteur seulement. Formulations liées au risque à confronter à l’art. 427 et version consolidée actuelle, nature/portée du modèle et conseil local ; ne pas trancher sur extrait. |
| P17-S08 | IETF, RFC 7009, OAuth Token Revocation, août 2013 | https://datatracker.ietf.org/doc/html/rfc7009 — lu P15 et extraits P17 : propagation et 200 pour jeton invalide ; effet par RP/API à observer séparément. |


## Sources de recherche P18
Recherches du 28-10-2026 et sources déjà lues en P15–P17 ; portée documentaire uniquement. Pas de preuve d’un service EM ou d’application obligatoire du droit étranger.

| ID | Source et date | URL et limite |
|---|---|---|
| P18-S01 | NIST SSDF SP 800-218 v1.1, 2022 | https://csrc.nist.gov/projects/ssdf — extrait recherché P18, page directement lue P16 ; exigences, protection et réponse, sans certification du projet. |
| P18-S02 | OWASP Application Security Verification Standard 5.0.0, 2025 | https://asvs.owasp.org/ — page directement lue P16 ; référentiel de vérification et portée ; aucun audit ASVS réalisé. |
| P18-S03 | APDP, présentation obligations du responsable, avril 2022 | https://archive.apdp.bj/wp-content/uploads/2022/04/ORT-ALLADA.pdf — recherche ciblée P18, consultation antérieure P03 ; art. 427 et notifications, version actuelle et portée à confirmer par conseil. |
| P18-S04 | IETF RFC 9700, Best Current Practice for OAuth 2.0 Security, janvier 2025 | https://datatracker.ietf.org/doc/html/rfc9700 — lu de façon ciblée en P15 ; recherche P18 surtout extrait d’ancien draft, ne le présente pas comme texte final distinct ; profil OIDC conditionnel et non testé. |


## Sources de recherche Phase 3

Consultation documentaire le **2026-11-03**. Les sources officielles décrivent leur propre périmètre, non la demande commerciale d'EM AUTH. Aucune donnée de micro-enquête, de marché IAM privé, ni de devis n'a été obtenue. Les pages produits et les textes juridiques doivent être revérifiés avant engagement.

| ID | Titre, auteur / date | URL et usage | Lecture, périmètre et limites |
|---|---|---|---|
| P3-01 | Rapport annuel de vulnérabilités et d'incidents, ASIN, exercice 2025 (date de publication non affichée dans le PDF consulté) | https://asin.bj/doc/168/download ; page officielle https://asin.bj/documents/ | Rapport lu par segments pertinents (résumé, périmètre, méthode, vulnérabilités, secteurs et fuites). Périmètre : institutions étatiques et OIIC; les entreprises privées ordinaires sont exclues. Le texte détaille ses sources opérationnelles et ses limites. Plusieurs figures/tableaux affichent des décomptes différents pour une même vulnérabilité; éviter de traiter les nombres détaillés comme une série parfaitement cohérente. Les fuites de mots de passe sont une source de risque, pas un décompte de clients ou d'incidents IAM privés. |
| P3-02 | World Bank Enterprise Survey 2024 — Benin, Banque mondiale, métadonnées créées le 15-05-2025 | https://microdata.worldbank.org/catalog/6672 ; dictionnaire https://microdata.worldbank.org/catalog/6672/data-dictionary/F1 | Métadonnées lues. 364 observations au niveau établissement; univers des entreprises privées formelles éligibles d'au moins cinq employés, stratifié par secteur/taille/région. Le questionnaire inclut infrastructure/interruptions Internet et gestion, mais ne mesure pas directement les contrôles IAM décrits dans Phase 3. Fichier microdonnées et résultats statistiques non analysés; ne pas extrapoler aux entreprises informelles/micro ni au marché IAM. |
| P3-03 | Identification system in Benin: Increasing access to services, Caroline Tassot et Luis Iñaki Alberro, Banque mondiale, 26-06-2024 | https://blogs.worldbank.org/en/nasikiliza/identification-system-in-benin-increasing-access-to-services | Page intégrale lue. Contexte du système d'identité fondamentale/fID et de l'accès à des services; identité civile/fondamentale distincte d'un annuaire professionnel, d'un IdP et de l'autorisation métier. Article institutionnel de vulgarisation, pas une analyse du marché IAM. |
| P3-04 | Stratégie nationale de sécurité numérique 2023–2026, ASIN / Gouvernement du Bénin, publication non précisée dans la notice consultée | https://asin.bj/doc/92/download ; index officiel https://asin.bj/documents/ | PDF parcouru par segments (vision, contexte, objectifs et orientations). Contexte de numérisation et de sécurité nationale; stratégie publique, non preuve d'achat ou de besoin d'une entreprise cliente particulière. Certaines déclarations de synthèse ne sont pas utilisées comme statistiques de marché. |
| P3-05 | Loi 2017-20 portant Code du numérique, République du Bénin; textes APDP | https://sgg.gouv.bj/doc/loi-2017-20/download ; https://service.apdp.bj/procedures/ | Références officielles et recherche exploratoire; l'analyse P03 contient les articles, réserves de consolidation et limites. Ne constitue pas un avis juridique ni une décision sur le champ de qualification des services de sécurité. |
| P3-06 | SP 800-63B-4, NIST, 26-08-2025 | https://pages.nist.gov/800-63-4/sp800-63b.html | Introduction et niveaux d'assurance examinés. Référence de conception pour authentification, facteurs et cycle de vie; contexte fédéral américain, pas une exigence béninoise automatiquement applicable ni une évaluation d'EM AUTH. |
| P3-07 | RFC 9700, Best Current Practice for OAuth 2.0 Security, IETF, janvier 2025 | https://www.rfc-editor.org/rfc/rfc9700.html | Page et introduction lues; bonnes pratiques OAuth à utiliser si le profil est retenu. Ne constitue ni test OIDC de l'application du client ni preuve de sécurité du dépôt. |
| P3-08 | Keycloak, documentation officielle et licence; Microsoft Entra/Auth0 et autres sources fournisseur, détails déjà répertoriés en P08/P11 | https://www.keycloak.org/ ; voir lignes T08-02 à T08-15 et T11-17 à T11-19 ci-dessus | Capacités et prix doivent être séparés, datés, versionnés et comparés aux tenants/licences réels. Déclarations du fournisseur, non essai ou devis au Bénin. |
| P3-09 | West Africa Unique Identification for Regional Integration and Inclusion (WURI), Banque mondiale, fiche projet évolutive | https://projects.worldbank.org/en/projects-operations/project-detail/P161329 | Programme régional d'identité fondamentale; le programme couvre plusieurs pays dont le Bénin, le Burkina Faso, le Niger et le Togo. Il porte sur l'identification et l'accès aux services, pas sur la demande d'IAM commercial/organisationnel; n'établit pas un marché adressable pour EM AUTH. |

**Recherche terrain absente :** aucun entretien, participant, test utilisateur, inventaire client, consultation de fournisseur, devis ni accès système. Les catégories et profils de la Phase 3 sont des recommandations/hypothèses à réfuter, pas des résultats d'échantillonnage.


## Sources de recherche Phase 4

Consultation documentaire le **2026-11-03**. Les textes juridiques ont été consultés dans les versions accessibles indiquées, sans prétendre à une consolidation juridique complète. Les prix sont des affichages web dynamiques, non des devis et non des dépenses engagées. L’analyse et ses limites sont dans [Phase 4 — Conditions réelles d’exploitation](../01-DISCOVERY/PHASE-4-CONDITIONS-REALES-EXPLOITATION.md).

| ID | Titre / auteur / date | URL et usage | Lecture, périmètre et limites |
|---|---|---|---|
| F4-01 | Loi n° 2017-20 portant Code du numérique, République du Bénin, texte SGG consulté Phase 5 | https://sgg.gouv.bj/doc/loi-2017-20/download ; copie de comparaison https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf | Texte primaire SGG ouvert; contexte de l’article 278 et dispositions du Code utilisées avec la loi 2020-35 et décrets d’application. Texte initial, pas une consolidation actuelle certifiée. |
| F4-02 | Loi n° 2020-35 du 06 janvier 2021 modifiant le Code du numérique, SGG Bénin, texte intégral consulté Phase 5 | https://sgg.gouv.bj/doc/loi-2020-35/download ; page documentaire https://sgg.gouv.bj/doc/loi-2020-35/ | Texte primaire SGG consulté; modifie notamment les articles 121, 125 et 464 et une dénomination ministérielle. Ne constitue pas, seule, un Code consolidé postérieur; avis local requis pour l’application au service réel. |
| F4-03 | Compte rendu Conseil des ministres du 02 juillet 2025, SGG Bénin | https://sgg.gouv.bj/cm/2025-07-02/ | Page officielle lue; annonce huit textes d’application, notamment niveaux de garantie de l’identification électronique et cryptologie. Annonce gouvernementale, ne remplace pas le décret publié ni l’analyse de vigueur. |
| F4-04 | Catalogue des décrets, SGG Bénin, juillet 2025 | https://sgg.gouv.bj/documentheque/decrets/15/ | Indexation consultée; les textes complets SGG des décrets 2025-364, 2025-366 et 2025-368 ont depuis été consultés en Phase 5 (F5-01, F5-04, F5-05). Les questions d’applicabilité à un modèle de service réel restent ouvertes. |
| F4-05 | Arrêté n° 2023-006/MND/DC/SGM/CTJ/CJ/SA/006SGG23 sur les fournisseurs de services de sécurité numérique, ASIN, 2023 | https://asin.bj/doc/45/download ; index https://asin.bj/documents/ | PDF lu par segments dont articles 1–8. Article 2 circonscrit son champ aux services à entités concernées par politique SSI de l’État ou politique infrastructures critiques; qualification et application au service envisagé à confirmer par conseil. |
| F4-06 | Outils/formulaires de conformité, Autorité de Protection des Données Personnelles (APDP), page dynamique | https://service.apdp.bj/les-outilsde-la-conformite/ | Page ouverte; oriente vers obligations/formulaires, pas lecture exhaustive des formulaires actuels. Le guide APDP 2021 consulté par recherche complète l’analyse, mais ne remplace pas le Code consolidé. |
| F4-07 | Communiqué final 69e session ordinaire de l’Autorité CEDEAO, 19 juillet 2026 | https://www.ecowas.int/wp-content/uploads/2026/07/Final-Communique_-ENG.pdf | PDF lu par sections; le communiqué annonce l’adoption de l’acte révisé sur protection des données. Texte intégral de l’acte, publication officielle, entrée en vigueur et effet national non vérifiés. |
| F4-08 | Révision de l’acte CEDEAO de protection des données — communiqué CEDEAO, 22 novembre 2024 | https://www.ecowas.int/member-states-experts-validate-the-revised-supplementary-act-a-sa-1-01-10-on-personal-data-protection-within-ecowas/ | Page lue; en 2024 les experts validaient un projet à présenter aux ministres. Sert à établir l’évolution chronologique, non le statut juridique actuel. |
| F4-09 | NIST SP 800-63B-4, Authentication Assurance Levels et Session Management, NIST, 26 août 2025 | https://pages.nist.gov/800-63-4/sp800-63b/aal/ ; https://pages.nist.gov/800-63-4/sp800-63b/session/ | Sections concernées lues; repères AAL2 (24 h global, 1 h inactivité recommandé) et AAL3 (12 h global, 15 min inactivité recommandé), plus indépendance de session RP/IdP. Référence US, pas droit béninois, pas certification EM AUTH. |
| F4-10 | OAuth 2.0 Token Revocation, IETF RFC 7009, août 2013 | https://www.rfc-editor.org/rfc/rfc7009.html | Début et passages ciblés lus; endpoint de révocation normalisé, mais la propagation et l’invalidation dans le RP/API doivent être vérifiées séparément. |
| F4-11 | OAuth 2.0 for Native Apps, IETF RFC 8252, BCP 212, octobre 2017 | https://www.rfc-editor.org/rfc/rfc8252.html | Introduction lue; recommande l’agent externe/navigateur pour l’autorisation OAuth native. Référence d’architecture future uniquement, aucune application mobile réalisée. |
| F4-12 | Understanding Success Criterion 3.3.8 Accessible Authentication (Minimum), W3C WAI, WCAG 2.2 | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html | Page lue; alternatives aux tests cognitifs, gestionnaires de mots de passe et collage. Référence d’accessibilité; aucun audit ni conformité testée. |
| F4-13 | Tarifs VPS, Open BJ, page commerciale consultée 2026-11-03 | https://open.bj/ | Page produit/prix ouverte; VPS managé affiché à partir de 30 000 FCFA/mois avec 4 vCPU, 8 Go RAM, 160 Go NVMe. Déclaration du fournisseur; SLA, prix final, localisation des copies et périmètre contractuel non audités. |
| F4-14 | Tarifs VPS, Benin Hosting, page commerciale consultée 2026-11-03 | https://www.beninhosting.com/hebergement-vps-benin/ | Page ouverte; offre Standard affichée 25 000 FCFA/mois, 2 cœurs, 2 Go, 30 Go, 1 To. Déclaration fournisseur; sécurité, résidence, contrat et SLA non vérifiés. |
| F4-15 | Pricing, Auth0, page dynamique consultée 2026-11-03 | https://auth0.com/pricing | Grille officielle ouverte; Essentials B2C affiché 35 USD/mois jusqu’à 500 MAU, B2B/Enterprise et options à distinguer. Prix et conditions régionaux/contractuels non validés pour le Bénin. |
| F4-16 | Microsoft Entra pricing, Microsoft, page dynamique en-US consultée 2026-11-03 | https://www.microsoft.com/en-us/security/microsoft-entra-pricing | Page officielle ouverte; P1 affiché 7 USD/utilisateur/mois payé annuellement, Entra Suite 12 USD. Le prix varie selon accord et marché; disponibilité et coût marginal d’une licence existante inconnus. |
| F4-17 | Amazon Lightsail pricing, Amazon Web Services, page dynamique consultée 2026-11-03 | https://aws.amazon.com/lightsail/pricing/ | Page officielle ouverte; plan Linux affiché à 12 USD/mois pour 2 Go, 2 vCPU, 60 Go SSD et transfert annoncé. Région, options, sauvegardes, taxes et coûts complets restent à vérifier. |
| F4-18 | Application Security Verification Standard 5.0.0, OWASP, 30 mai 2025 | https://owasp.org/www-project-application-security-verification-standard/ | Page de projet consultée; référentiel pour vérification d’applications web. Aucun niveau ASVS n’est choisi et aucun audit EM AUTH n’a eu lieu. |


## Sources de recherche Phase 5

Consultation ciblée le **2026-11-03** pour résoudre des incertitudes juridiques identifiées en Phase 4. Les pages SGG exposent des textes primaires; une extraction OCR de PDF n’est pas une copie certifiée et ne dispense pas de lire le PDF original lorsqu’une qualification juridique dépend d’un mot, d’une annexe ou d’une date. L’index ECOWAS consulté n’est qu’un canal officiel de publication consulté, non preuve universelle d’absence de publication.

| ID | Titre, auteur / date | URL et usage | Lecture, périmètre et limites |
|---|---|---|---|
| F5-01 | Décret n° 2025-364 du 02 juillet 2025 fixant les spécifications techniques, normes et procédures minimales relatives aux niveaux de garantie des schémas d’identification électronique et leur cadre d’interopérabilité, SGG Bénin | https://sgg.gouv.bj/doc/decret-2025-364/download | Texte et six segments incluant annexes consultés. Articles 2–7, 9–17 et annexe 1 (niveaux faible/substantiel/élevé, inscription, moyens, authentification, gouvernance); annexe 2 (ensemble minimal de données). Le texte vise les schémas d’identification électronique et leur interopérabilité, pas automatiquement tout IAM privé. Tableaux OCR comportent erreurs/références mal rendues; vérifier le PDF original et faire qualifier l’activité par conseil. |
| F5-02 | Loi n° 2017-20 du 20 avril 2018 portant Code du numérique, SGG Bénin | https://sgg.gouv.bj/doc/loi-2017-20/download | Texte primaire SGG consulté pour le contexte de l’article 278 et les définitions. Texte initial; lu avec la loi 2020-35 et textes ultérieurs, non consolidation certifiée. |
| F5-03 | Loi n° 2020-35 du 06 janvier 2021 modifiant et complétant la loi 2017-20, SGG Bénin | https://sgg.gouv.bj/doc/loi-2020-35/download ; page https://sgg.gouv.bj/doc/loi-2020-35/ | Texte complet SGG consulté; modifie les articles 121, 125, 464 et une désignation ministérielle. Ce texte modificatif ne consolide pas le Code. |
| F5-04 | Décret n° 2025-366 du 02 juillet 2025 sur la déclaration, l’autorisation et l’accréditation des moyens et services de cryptologie, SGG Bénin | https://sgg.gouv.bj/doc/decret-2025-366/download | Texte et annexe consultés par segments. Articles 3–5, 7, 13 et annexe 1 examinés pour les catégories de moyens et prestataires. La classification juridique d’un produit/service déterminé EM AUTH n’est pas établie; les exceptions sont conditionnelles. Revoir le PDF avant toute décision. |
| F5-05 | Décret n° 2025-368 du 02 juillet 2025 relatif à l’interception et à l’accès aux données, et dispositions particulières de cryptologie, SGG Bénin | https://sgg.gouv.bj/doc/decret-2025-368/download | Texte consulté par segments; articles 17–20 traitent de coopération/déchiffrement sur décision écrite et motivée dans le cadre légal visé. Ne pas généraliser en accès permanent ou obligation universelle de backdoor; applicabilité selon activité et avis juridique. |
| F5-06 | Catalogue des décrets juillet 2025, SGG Bénin | https://sgg.gouv.bj/documentheque/decrets/15/ | Catalogue consulté après recherche ciblée des textes du Conseil des ministres du 02-07-2025. Le document complet du décret 2025-364 retrouvé à l’URL primaire F5-01; le catalogue n’est pas à lui seul un texte normatif. |
| F5-07 | Communiqué final de la 69e session ordinaire de l’Autorité CEDEAO, 19 juillet 2026 | https://www.ecowas.int/wp-content/uploads/2026/07/Final-Communique_-ENG.pdf | Communiqué officiel consulté; établit l’annonce d’adoption de l’acte révisé, non son libellé intégral, publication ou date d’entrée en vigueur. |
| F5-08 | Legal Text / Legal Journal, ECOWAS Digital Observatory (ECODOB), page consultée 03-11-2026 | https://ecodob.ecowas.int/legal_journal | Page officielle parcourue (4 segments) et recherches ciblées « revised », « personal data », « 2026 »; le texte affiché sous Supplementary Act demeure A/SA.1/01/10 de 2010. Conclusion limitée : texte révisé non retrouvé dans l’index consulté. Ne prouve ni absence de publication ailleurs ni entrée en vigueur/inapplicabilité. |
| F5-09 | Member States Experts Validate the Revised Supplementary Act A/SA.1/01/10 on Personal Data Protection Within ECOWAS, ECOWAS, 2024 | https://www.ecowas.int/member-states-experts-validate-the-revised-supplementary-act-a-sa-1-01-10-on-personal-data-protection-within-ecowas/ | Page officielle consultée comme jalon chronologique : annonce validation d’un projet à présenter pour approbation; ne prouve pas la forme finale adoptée ou publiée. |

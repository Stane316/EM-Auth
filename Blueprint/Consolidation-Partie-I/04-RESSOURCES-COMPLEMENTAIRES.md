# Analyse de la recherche complémentaire EM-Cloud Secure

[Retour à la référence globale](00-REFERENCE-GLOBALE-EM-AUTH.md) · [Source complète transmise](../../uploads/EM-Cloud-Secure_sources_recherche.md), 1 545 lignes, datée du 2 novembre 2026. Document d'un **autre projet**, non spécification d'EM AUTH. Les mentions « FAIT », licences, prix, versions et HTTP de ce document sont des affirmations attribuées à sa recherche ; elles n'ont pas été revérifiées individuellement pendant cette partie I. Vérifier sources officielles, licence précise, maintenance, compatibilité, sécurité et coût avant toute décision.

## 1. Méthode, périmètre et conclusions

Lecture structurée de l'intégralité du fichier, y compris méthode/corrections, sections A–F, tableau de synthèse, hypothèses, exclusions et plan en sept jours. Les 7 jours, les priorités P1/P2/P3 et les usages qui y sont présentés concernent **EM-Cloud Secure**, pas la roadmap EM AUTH. Le tableau de la section 3 répertorie toutes les entrées de son tableau de synthèse ; le document original contient des explications et sources supplémentaires.

- **A Front-end :** React/Vite coïncident avec le cahier ; bibliothèques UI, tableaux et design systems sont des options à évaluer pour l'accessibilité, les droits, la maintenance et les licences. Aucun template ni console supplémentaire n'est retenu. Un tableau de bord DLP n'est pas un besoin EM AUTH implicite.
- **B Serveur/API :** guides OWASP, contrôles de session, limitation, autorisations et inventaire d'événements sont des sources potentiellement utiles pour T13. Keycloak est déjà retenu par le PDF. Fastify et Better Auth ne remplacent pas Express 5 ou Keycloak ; Drizzle ou Casbin ne sont pas choisis. Un moteur de politiques ne dispense pas du contrôle côté ressource.
- **C Agent Windows, DLP, cryptographie, drivers :** besoins et intégrations propres à l'autre projet. Ne pas créer d'agent, pilote noyau, classification ou DLP EM AUTH ; éventuellement consulter NIST sur gestion des clés/sauvegardes si un besoin explicitement identifié apparaît. Un algorithme ou « journal infalsifiable » ne prouve pas un système sûr.
- **D Marché DLP :** concurrents et tarifs DLP ne sont ni concurrence IAM démontrée ni TCO EM AUTH ; pas de transposition des offres, prix ou fonctions.
- **E Android :** MDM, permissions, Play et agent Android hors première tranche ; ne pas confondre navigateur mobile compatible WebAuthn et application native ou contrôle de terminal.
- **F Droit/commercial :** textes et sources officielles béninoises sont des pistes de vérification, avec conseil et texte applicable à jour. Le RGPD est à qualifier selon champ territorial, pas automatiquement applicable. Aucune conclusion de conformité ou prix importé.

## 2. Sélection argumentée et décisions

| Ressource / type | Pertinence EM AUTH et intégration possible | Limites, coût et décision |
|---|---|---|
| [OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [ASVS](https://asvs.owasp.org/), [API Security](https://api-security.owasp.org/) | Checklist pour risques, contrôles de session et API ; relier aux REQ-13 et tests, pas aux fonctionnalités DLP. | Références documentaires non suffisantes pour certification ; vérifier version et licence de reproduction. **À consulter**, aucune nouvelle dépendance. |
| [Keycloak](https://www.keycloak.org/) | IdP OIDC/WebAuthn de la stack explicitement retenue ; config et fonctionnement à tester avec BFF et Postgres. | Autohébergement, compétences, disponibilité et sauvegarde coûtent ; source Cloud recommande de ne pas l'adopter pour son autre projet, **ce conseil ne s'applique pas à EM AUTH**. |
| [shadcn/ui](https://github.com/shadcn-ui/ui), [shadcn-admin](https://github.com/satnaing/shadcn-admin), [TanStack Table](https://github.com/TanStack/table) | Éventuelle aide UI React/Vite pour formulaires, tableaux et administration minimale, si besoin réel et test accessibilité. | Dépendances, licences, packages transités, poids, données de démo et maintenance à contrôler ; pas d'économie démontrée ni intégration approuvée. Option, pas nouvelle architecture. |
| [Apache Casbin](https://github.com/apache/casbin) | Bibliothèque de politiques potentiellement pertinente si contrôle d'accès applicatif devient complexe. | Le PDF impose contrôle côté ressource, pas ce moteur ; effort, modèle, risque et tests à comparer à la solution minimale. Non retenu. |
| [Better Auth](https://github.com/better-auth/better-auth), [Fastify](https://github.com/fastify/fastify) | Alternatives étudiées dans l'autre projet, non nécessaires à la pile actuelle. | Modifierait respectivement IdP/BFF ; pas de migration ou dépendance sans proposition et validation explicites. TOTP seul non équivalent à MFA résistante au phishing. |
| [immudb](https://github.com/codenotary/immudb), [OCSF](https://github.com/ocsf/ocsf-schema) / [ECS](https://github.com/elastic/ecs) | Pistes pour intégrité ou schéma de logs si besoins et volumes démontrés. | Exploitation, licence et protection contre altération à évaluer ; simple chaînage de hash stocké au même endroit ne garantit pas l'infalsifiabilité. Pas de service supplémentaire retenu. |
| [Code numérique SGG](https://sgg.gouv.bj/doc/loi-2017-20/), [APDP](https://apdp.bj/) | Pistes pour actualiser le cadre des traitements et transferts. | Vérifier texte consolidé, champ et formalités avec conseil ; aucune base légale ni délai de notification automatique. |
| RFC 8555 | Référence possible pour ACME/certificats. | Le tableau de l'autre étude l'étiquette « ACME / mTLS » : RFC 8555 traite ACME ; ne pas l'utiliser seule comme référence d'authentification mutuelle TLS. Vérification protocolaire distincte nécessaire. |

Les gains possibles de réutilisation ne sont pas mesurés. Aucune installation, activation, dépense ou changement de stack n'est autorisé par cette analyse.

## 3. Inventaire du tableau de synthèse de l'autre étude

Les statuts ci-dessous concernent la **pertinence potentielle pour EM AUTH**, non la validité technique ou juridique de chaque lien. « Différé/hors périmètre » n'invalide pas la source pour son projet d'origine. La licence et la priorité rapportées sont celles du document tiers, à revérifier avant réutilisation.

| Partie | Ressource / lien source | Licence et priorité rapportées par l'étude | Lecture pour EM AUTH |
|---|---|---|---|
| A | [shadcn/ui](https://github.com/shadcn-ui/ui) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [shadcn-admin (Vite)](https://github.com/satnaing/shadcn-admin) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [shadcn blocks Dashboard / Sidebar / Login](https://ui.shadcn.com/blocks/dashboard) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [shadcn Data Table](https://ui.shadcn.com/docs/components/base/data-table) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [TanStack Table](https://github.com/TanStack/table) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [TanStack × shadcn (exemple officiel)](https://tanstack.com/table/latest/docs/framework/react/examples/kitchen-sink-shadcn-base) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [shadcn Dark Mode + Theming](https://ui.shadcn.com/docs/dark-mode) | MIT ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Recharts (+ shadcn Chart)](https://github.com/recharts/recharts) | MIT ; P2 | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Motion](https://github.com/motiondivision/motion) | MIT ; P2 | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Carbon Design System (benchmark)](https://github.com/carbon-design-system/carbon) | Apache-2.0 ; P3 | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Purview Activity Explorer (UX incidents)](https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer) | n/a ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Defender device control report (UX événement USB)](https://learn.microsoft.com/en-us/defender-endpoint/device-control-report) | n/a ; **P1** | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Trellix Incident Manager (UX)](https://www.trellix.com/products/dlp/) | n/a ; P2 | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Elastic Security (timeline)](https://www.elastic.co/docs/solutions/security) | n/a (Kibana: ⚠️) ; P2 | UI possible à évaluer ; pas de dashboard DLP implicite. |
| A | [Wazuh (navigation, groupes d'agents)](https://documentation.wazuh.com/current/user-manual/index.html) | ⚠️ GPL-2.0 (lecture) ; P3 | UI possible à évaluer ; pas de dashboard DLP implicite. |
| B | [Fastify](https://github.com/fastify/fastify) | MIT ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [@fastify/rate-limit](https://github.com/fastify/fastify-rate-limit) | MIT ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [Drizzle ORM](https://github.com/drizzle-team/drizzle-orm) | Apache-2.0 ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [Better Auth](https://github.com/better-auth/better-auth) | MIT ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [Apache Casbin (RBAC/ABAC)](https://github.com/apache/casbin) | Apache-2.0 ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [argon2 (npm)](https://github.com/ranisalt/node-argon2) | MIT ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [OWASP Cheat Sheets (7 pages)](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) | CC-BY-SA-4.0 ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [OWASP ASVS v5.0.0](https://asvs.owasp.org/) | n/a ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [OWASP API Security Top 10](https://api-security.owasp.org/editions/2023/en/0x11-t10/) | n/a ; P2 | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [OCSF (schéma d'événements)](https://github.com/ocsf/ocsf-schema) | Apache-2.0 ; **P1** | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [ECS](https://github.com/elastic/ecs) | Apache-2.0 ; P2 | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [RFC 6238 (TOTP)](https://datatracker.ietf.org/doc/html/rfc6238) | n/a ; P2 | Référence potentielle sécurité/API ; aucune substitution de stack. |
| B | [RFC 8555 (ACME / mTLS)](https://datatracker.ietf.org/doc/html/rfc8555) | n/a ; P2 | Référence potentielle sécurité/API ; aucune substitution de stack. |
| C | [Purview Endpoint DLP](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about) | n/a ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Purview DLP policy reference](https://learn.microsoft.com/en-us/purview/dlp-policy-reference) | n/a ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [AesGcm (.NET 10)](https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.aesgcm) | n/a ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [DPAPI / ProtectedData](https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.protecteddata) | MIT ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [NIST SP 800-38D (GCM)](https://csrc.nist.gov/pubs/sp/800/38/d/final) | n/a ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [NIST SP 800-57 Pt1 Rev.5](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final) | n/a ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Presidio (catalogue de règles)](https://github.com/data-privacy-stack/presidio) | MIT ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [FileSystemWatcher (limites)](https://learn.microsoft.com/en-us/dotnet/api/system.io.filesystemwatcher) | n/a ; **P1** | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Windows-driver-samples `filesys/miniFilter`](https://github.com/microsoft/Windows-driver-samples/tree/main/filesys/miniFilter) | MS-PL ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Filter Manager Concepts](https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/filter-manager-concepts) | n/a ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Allocated filter altitudes](https://learn.microsoft.com/en-us/windows-hardware/drivers/ifs/allocated-altitudes) | n/a ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Driver Signing Policy](https://learn.microsoft.com/en-us/windows-hardware/drivers/install/kernel-mode-code-signing-policy--windows-vista-and-later-) | n/a ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Driver Code Signing Requirements (EV)](https://learn.microsoft.com/en-us/windows-hardware/drivers/dashboard/code-signing-reqs) | n/a ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [mdatp-devicecontrol (outils Defender)](https://github.com/microsoft/mdatp-devicecontrol) | MIT ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Microsoft/libyara.NET](https://github.com/Microsoft/libyara.NET) | BSD-3-Clause ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [Velopack (installateur + MAJ)](https://github.com/Velopack/Velopack) | MIT ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [WiX Toolset](https://github.com/wixtoolset/wix) | MS-RL (⚠️) ; P3 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| C | [WMI / SetupAPI / ETW](https://learn.microsoft.com/en-us/windows/win32/wmisdk/) | n/a ; P2 | DLP/agent Windows hors périmètre ; crypto à vérifier selon besoin. |
| D | [Purview (concurrent)](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about) | n/a ; **P1** | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [Trellix DLP](https://www.trellix.com/products/dlp/) | n/a ; **P1** | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [Broadcom/Symantec DLP](https://docs.broadcom.com/doc/data-loss-prevention-family-en) | n/a ; **P1** | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [Forcepoint DLP](https://www.forcepoint.com/product/dlp-data-loss-prevention) | n/a ; P2 | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [Endpoint Protector](https://www.endpointprotector.com/) | n/a ; P2 | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [Safetica (tarifs)](https://safetica.com/pricing) | n/a ; P2 | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [miniOrange DLP](https://www.miniorange.com/dlp/) | n/a ; P2 | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| D | [ManageEngine Endpoint DLP Plus](https://www.manageengine.com/endpoint-dlp/) | n/a ; P2 | Marché DLP distinct ; aucune valeur IAM ni prix transposable. |
| E | [Android Keystore](https://developer.android.com/privacy-and-security/keystore) | n/a ; P2 | Android natif/MDM hors première tranche. |
| E | [DPC Device control](https://developer.android.com/work/dpc/device-management) | n/a ; P2 | Android natif/MDM hors première tranche. |
| E | [Android Enterprise feature list](https://developers.google.com/android/work/requirements) | n/a ; P2 | Android natif/MDM hors première tranche. |
| E | [Play — Sensitive permissions / Accessibility](https://support.google.com/googleplay/android-developer/answer/16558241) | n/a ; **P1** | Android natif/MDM hors première tranche. |
| E | [Play — SMS/Call Log permissions](https://support.google.com/googleplay/android-developer/answer/9047303) | n/a ; **P1** | Android natif/MDM hors première tranche. |
| E | [Play — AccessibilityService](https://support.google.com/googleplay/android-developer/answer/10964491) | n/a ; P2 | Android natif/MDM hors première tranche. |
| E | [TestDPC (exemple de référence)](https://github.com/googlesamples/android-testdpc) | Apache-2.0 ; P3 | Android natif/MDM hors première tranche. |
| F | [Code du numérique (SGG, officiel)](https://sgg.gouv.bj/doc/loi-2017-20/) | n/a ; **P1** | Piste juridique ; champ et texte à qualifier avec conseil. |
| F | [Code du numérique (PDF APDP)](https://www.afapdp.org/wp-content/uploads/2018/06/Benin-Loi-2017-20-Portant-code-du-numerique-en-Republique-du-Benin.pdf) | n/a ; **P1** | Piste juridique ; champ et texte à qualifier avec conseil. |
| F | [APDP](https://apdp.bj/) | n/a ; **P1** | Piste juridique ; champ et texte à qualifier avec conseil. |
| F | [RGPD (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2016/679/oj) | n/a ; P2 | Piste juridique ; champ et texte à qualifier avec conseil. |
| F | [CNIL](https://www.cnil.fr/fr) | n/a ; P2 | Piste juridique ; champ et texte à qualifier avec conseil. |
| F | [African Data Protection (Bénin)](https://www.africadataprotection.org/pays/benin.html) | n/a ; P2 | Piste juridique ; champ et texte à qualifier avec conseil. |

Les sections sources contiennent d’autres liens et détails que ce tableau ; le document complet reste la référence du recensement d’origine. Les ressources marquées 404 ou licences à risque dans les sections 3.1–3.4 de la source ne sont pas retenues ; ne pas les importer sans vérification.

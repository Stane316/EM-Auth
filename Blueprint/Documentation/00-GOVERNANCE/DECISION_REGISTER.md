# Registre des décisions
**Version :** 0.1 | **Statut :** RESEARCH | **Mise à jour :** 2026-10-28

Objectif : suivre recommandations et portes ; dépendances : audit, recherche ; validation : responsable habilité non identifié.

| ID | Problème / options | Critères et preuves | Proposition, statut et confiance | Conséquences, coût et réexamen |
|---|---|---|---|---|
| DEC-01 | Premier cas : web interne OIDC / VPN / ERP historique / banque | intégrabilité, criticité, accès pilote, coût ; [étude](../01-DISCOVERY/MARKET_AND_USE_CASES.md) | Web OIDC comme scénario de travail, **PROVISOIRE**, confiance faible : pas de preuve client | Réduit le périmètre de recherche, mais pas un choix commercial ; revoir à réception d’un environnement réel. Coût et délai non chiffrables. |
| DEC-02 | Construire IdP / intégrer IdP existant / hybride | sécurité, coût de possession, compatibilité ; [comparaison](../03-TECHNOLOGY-RESEARCH/ARCHITECTURE_OPTIONS.md) | Examiner d’abord réutilisation IdP, **RECOMMANDÉ**, confiance modérée | Moins de protocole maison, dépendance d’exploitation et de licence ; aucun produit choisi. Réviser si intégration impossible ou coût défavorable. |
| DEC-03 | Authentification phishing-résistante / OTP seul | NIST, [recherche](../02-SECURITY-RESEARCH/INITIAL_SECURITY.md) | Tester WebAuthn pour comptes privilégiés, **RECOMMANDÉ**, non validé ; confiance modérée | Matériel et récupération à vérifier ; pas de garantie anti-vol de session. Revoir après inventaire et tests des dispositifs. |
| DEC-04 | Décision de cadrage cible / pilote | application réelle, responsabilité, ressources, contrats et preuves manquent; [rapport](../09-VALIDATION/MVP_READINESS_REPORT.md) | Cible réelle, pilote et production **NON PRÊTS**; construction incrémentale sous roadmap désormais autorisée par le porteur | PoC sans données réelles autorisable ; coûts et délais non estimés. Revoir après fermeture des portes. |

Aucune décision ci-dessus n’a été validée par le directeur. Les options non recommandées ne sont pas déclarées rejetées. Les responsabilités et dates de validation restent à renseigner.

## DEC-05 — Scénario de référence pour la recherche P01

- **Problème :** conduire une recherche cohérente malgré un marché et un environnement pilote non confirmés.
- **Options :** application web interne avec délégation (A), renforcement spécifique (B), VPN/serveur (C), IdP construit en interne (D), plateforme partagée/hybride (E) ; comparaison initiale dans [l’audit §6](PROJECT_CONTEXT.md).
- **Critères :** capacité de démonstration, risque, complexité d’intégration, maintenance et coût total ; preuves de cadrage C01–C04, non évaluations techniques ni données clients.
- **Décision de travail :** étudier d’abord A et conserver B/C comme alternatives ; un environnement fictif autorisé peut aider à raisonner. **PROVISOIRE**, confiance faible sur adéquation au marché.
- **Avantages et limites :** périmètre de recherche plus clair ; dépend entièrement des interfaces et besoins réels. Aucune compatibilité ni coût avantageux n’est prouvé.
- **Sécurité :** vérifier MFA, récupération, sessions, permissions et contournements, quel que soit le fournisseur ; aucune protection n’est prouvée.
- **Coûts / architecture / calendrier :** coûts et durée non chiffrés ; privilégier une comparaison d’IdP, ne présélectionner ni pile ni fournisseur.
- **Risques résiduels :** biais de sélection, besoin non démontré, intégration impossible et exploitation sous-estimée.
- **Réexamen :** P02 après comparaison de marché, P08–P11 après évaluation technique et économique, ou dès réception d’informations pertinentes. Aucun responsable n’a approuvé le scénario.

## DEC-06 — Segment et cas d’usage initiaux issus de P02

- **Problème :** formuler une première hypothèse commerciale exploitable sans inventer de client ou d’étude terrain.
- **Options :** six scénarios A–F comparés dans [l’étude P02 §4](../01-DISCOVERY/MARKET_AND_USE_CASES.md) ; l’utilisation des protections natives constitue une véritable alternative, pas une option écartée.
- **Critères :** valeur possible et criticité, intégrabilité, sécurité, disponibilité, coût d’exploitation, support et capacité de démonstration ; références M01–M10 dans [registre](SOURCE_REGISTER.md#sources-de-recherche-p02).
- **Recommandation :** **RECOMMANDÉ**, PME structurée ou entreprise intermédiaire au Bénin, une application web interne intégrable, intégration ou réutilisation de l’identité selon le contexte. Ce choix précise DEC-01 et DEC-05 sans les transformer en décisions approuvées.
- **Confiance :** modérée sur la cohérence du scénario avec le mandat ; faible sur l’existence d’une demande payante et la compatibilité d’un client réel.
- **Avantages / limites :** démonstration concentrée sur un parcours complet ; risque de cibler un besoin déjà résolu ou une application non intégrable.
- **Sécurité :** authentification, récupération, désactivation, logs et contrôle des chemins de contournement sont requis dans le scénario ; les méthodes seront précisées en P04–P07 et aucune n’a été testée.
- **Coûts :** aucun prix ni économie démontrés ; comparer infrastructure, licences, intégration, exploitation, support et option existante.
- **Architecture :** ne choisit ni fournisseur ni modèle d’hébergement ; le domaine existant ne démontre pas l’existence d’une infrastructure.
- **Calendrier :** aucune durée engagée ; inventaire et essais réels nécessitent des autorisations.
- **Risque résiduel :** biais d’échantillonnage, absence de clientèle, impossibilité d’intégration, coût disproportionné et incertitude juridique.
- **Réexamen :** réfutation MH-01–05, données terrain ou résultats P03–P11 ; présentation globale au directeur en fin de programme.

## DEC-07 — Référence documentaire pour données et conformité
- **Statut : RECOMMANDÉ**, sans engagement de déploiement ou choix d'hébergeur. Contexte : P02 et inconnues Q04.
- **Options et critères :** existant, environnement dédié client, mutualisation/service géré, prototype synthétique ; comparer données et accès, séparation, transferts, sécurité, exploitation, coûts et réversibilité dans [P03 §3](../01-DISCOVERY/LEGAL_ASSESSMENT.md).
- **Choix de travail :** conserver l'existant comme baseline ; étudier un environnement dédié sous contrôle client ; garder le mutualisé conditionnel et le synthétique pour recherche. Aucun gain économique démontré, aucune infrastructure présumée.
- **Conditions d'invalidation :** insuffisance des protections ou de l'opérateur, absence d'autorisation, transfert non admissible, isolement non démontré, coût ou intégration excessifs ; revoir selon résultats P04–P11 et avis local.
- **Risques résiduels :** obligations et textes actuels non confirmés, acteurs et pays inconnus ; aucune donnée réelle avant portes P03. Décision commerciale finale au directeur en fin de programme.


## DEC-08 — Base de modélisation et priorités de sécurité P04
- **Statut : RECOMMANDÉ**, pas une approbation d'architecture ou de produit. Dépend de DEC-06/07 et du [modèle de menaces](../02-SECURITY-RESEARCH/THREAT_MODEL.md).
- **Options :** authentification résistante au phishing ou OTP/push ; état serveur ou jetons autonomes ; secours contrôlé ou arrêt sécurisé ; existant, dédié ou mutualisé ; comparaison §6, coûts non chiffrés.
- **Recommandation :** évaluer les protections de bout en bout ; privilégier méthodes résistantes au phishing pour privilèges et accès sensibles, récupération robuste, autorisation applicative, révocation mesurée et défaut sécurisé. Réutiliser l'existant si ses garanties sont démontrées ; aucun fournisseur choisi.
- **Conditions d'invalidation :** voies secondaires non protégées, incompatibilité client, délai de révocation supérieur au besoin, manque d'isolement ou coûts/compétences insuffisants. Absence d'essais et architecture réelle inconnue ; ni compatibilité ni niveau AAL prouvés.
- **Réexamen :** résultats P05–P11, systèmes et essais autorisés ; directeur arbitre le cadre global en fin de programme. Avant accès ou données réels, portes et autorisations P03.


## DEC-09 — Méthodes d’authentification à comparer en P05
- **Statut : RECOMMANDÉ**, sans choix de fournisseur, budget ou protocole et sans validation finale ; précise DEC-08.
- **Options et critères :** existant, OTP/push, passkeys synchronisées ou liées, clés FIDO et certificats ; phishing, facteurs, réseaux, terminaux, reprise, coût et accessibilité comparés dans [P05 §2](../02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md).
- **Recommandation :** méthodes résistantes au phishing pour privilèges et actions sensibles, WebAuthn avec UV en candidat prioritaire selon matériel ; second moyen indépendant et reprise contrôlée. Pour comptes ordinaires seulement, TOTP en transition si nécessité démontrée, risque documenté et responsable ; pas de qualification anti-phishing. Baseline existante étudiée.
- **Invalider / réexaminer :** appareils ou UV incompatibles, secours faible, partage d'identifiant, sync non contrôlée, PKI non maîtrisée, coût/support excessifs ou exigence réelle supérieure ; résultats P06–P11/P14. Aucun devis, essai, certification ou preuve de faisabilité locale.
- **Conséquences :** coûts d'authentificateurs, distribution, aide et reprise à modéliser ; aucune dépense engagée. Autorisations P03 avant réel ; décision finale humaine lors du paquet directeur.


## DEC-10 — Source, reprise et séparation des rôles pour P06
- **Statut : RECOMMANDÉ**, non approbation d'un client, d'une procédure opérationnelle ou d'une technologie ; dépend DEC-06, DEC-08 et DEC-09.
- **Options :** source client manuelle contrôlée, annuaire existant, synchronisation standard conditionnelle ; preuves en personne, à distance, authentificateurs secondaires et codes ; comparaison [P06 §4](../02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md).
- **Recommandation de travail :** s'appuyer sur source client si autorité/qualité vérifiées ; authentificateur de secours indépendant ; en perte totale vérifier source et lien demandeur par moyens indépendants, double contrôle réel des opérations sensibles et notification ; accès d'urgence séparé. Pas de preuve civile ou IAL présumé.
- **Invalider :** source non fiable, identité non vérifiable, preuves dépendant d'un canal compromis, auto-approbation, politique MFA contournable ou propagation invérifiable. Petite structure : tiers autorisé ou révision plutôt que réduction silencieuse des contrôles.
- **Impacts :** personnel, continuité, formation et matériels à chiffrer ; disponibilité et délais non garantis. Avant pilote, responsable client, procédure et autorisations opérationnelles/juridiques nécessaires ; pas d'interruption de la recherche ni choix imposé au directeur.


## DEC-11 — Sémantique de sessions et stratégie de révocation à étudier
- **Statut : RECOMMANDÉ**, pas de protocole, fournisseur, SLO ou architecture approuvés. Dépend de DEC-08–10 et [P07](../02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md).
- **Options :** session RP serveur, jeton opaque/introspection, JWT court avec ou sans état et mécanismes de liaison ; coût, réseau, sécurité et conditions d'invalidation comparés §3.
- **Référence de travail :** baseline existante ; privilégier contrôle serveur de session RP et, si possible, éviter l'exposition des jetons au navigateur. Choix de validation des API selon délai réellement nécessaire ; exigences et durée d'expérimentation provisoires, non engagées.
- **Rejeter/réviser :** application non intégrable ou contournable, fin de session RP impossible, retrait plus lent que besoin réel, cache indéfini ou échec de logout masqué. JWT seul ne garantit pas révocation immédiate ; aucune mesure réalisée.
- **Réexamen :** P08–P11 et STT sur application autorisée ; propriétaire fixe exigences avant pilote, P03 et approbation des accès applicables. Recherche continue sans validation intermédiaire.


## DEC-12 — Comparaison conditionnelle des architectures IAM
- **Statut : RECOMMANDÉ**, décision de travail, non approbation d'architecture, licence, achat ou hébergement.
- Baseline A0 à comparer d'abord aux architectures A1–A4 ; candidats documentaires Keycloak, authentik, ZITADEL, Entra ID et Auth0, sans présélection définitive ; [critères et limites](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md).
- FAIL à une porte E01–E08 exclut l'option pour le cas considéré ; INCONNU empêche validation de pilote mais pas recherches. Décision à réviser si l'existant satisfait besoins à coût inférieur, si intégration/mode de licence ne convient pas, ou si le risque d'un courtier excède son gain.
- P09–P11 approfondissent les conditions ; PoC et application réelle autorisée restent non testés. Arbitrage humain avant architecture figée.


## DEC-13 — Profil de protocole conditionnel par application
- **Statut : RECOMMANDÉ** ; pas de protocole ou fournisseur approuvé, aucun profil réel constaté.
- Utiliser baseline existante et fiches versionnées ; considérer OIDC code+PKCE S256 pour client web compatible, SAML SP initié si OIDC non disponible et contrôles applicables, passerelle seulement sans bypass ; SCIM/LDAP pour usage et direction distincts. [Analyse et conditions](../03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md).
- Invalider si transaction ou assertion non vérifiée, liaison identité ambiguë, MFA/révocation insuffisante, accès direct incontrôlé, support ou droits incompatibles. INCONNU ne permet pas l'acceptation pilote.
- Validation : mandat et environnement réel autorisé, preuves INT09/P07 et arbitrage humain avant architecture figée ; P10–P11 se poursuivent sous hypothèses.


## DEC-14 — Comparaison des modèles de déploiement et service
- **Statut : RECOMMANDÉ** ; aucune localisation, fournisseur, architecture ou prestation approuvée. [Recherche P10](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md).
- Baseline D0 et instance dédiée sous contrôle du client D1 comme références documentaires ; D2 hébergé/managé, D3 SaaS et D4 hybride à comparer si intégration, sécurité et coût le justifient. P03 DEC-07 et P08 DEC-12 maintenus.
- Rejeter pour le cas si acteur responsable ou accès insuffisant, sécurité/retrait ou reprise ne satisfont pas seuils convenus, traitement/transfert non autorisé, coût ou sortie impossible. Inconnu ≠ échec constaté mais empêche validation de pilote.
- Contrat, modèle de service, acteurs, P03 et essais autorisés à obtenir avant service réel ; arbitrage humain avant architecture figée. P11 peut continuer sous hypothèses.


## DEC-15 — Ensemble technique de travail et évaluation économique
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [étude P11](../03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md). Non approuvé, pas de commande, fournisseur ou version choisis.
- Évaluer d'abord existant renforcé ; si nouvelles briques nécessaires, interface légère et BFF/session côté serveur si web approprié, backend modulaire en technologie maîtrisée, IdP standard compatible, base relationnelle maintenue, secrets et CI sécurisés. React/TypeScript, Node LTS, Keycloak et PostgreSQL = candidats conditionnels ; Spring ou Django, SaaS ou hybride restent alternatives.
- FAIL d'une porte sécurité P04–P10, licence, intégration, exploitation, coût ou support exclut l'option pour le cas ; INCONNU interdit validation pilote. TCO et équipe réels inconnus. Actualiser prix/versions/CVE et valider budget, contrats et responsabilités avant engagement, pas à chaque phase de recherche.


## DEC-16 — Scénario produit et périmètre MVP
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [périmètre P12](../04-PRODUCT-SPECIFICATION/MVP_SCOPE.md). Périmètre et segment non approuvés, recherche et preuves terrain incomplètes.
- Étudier en premier un service B2B pour une organisation et une application interne intégrable, avec assistance et contrôles complets M01–M13 ; comparer renforcement de l'existant, service dédié, passerelle qualifiée, plateforme élargie et statu quo.
- Aucun contrôle critique n'est différé ; automatisation peut être reportée seulement si alternative manuelle contrôlée, responsable et mesurée satisfait les seuils du cas. Les exigences nécessaires à un segment plus sensible remontent en MUST ou le cas est exclu.
- Revue et approbation globale du directeur en fin de programme ; accord client, budget, accès, obligations P03 et essais avant engagement/pilote. P13–P18 se poursuivent sous hypothèses.


## DEC-17 — Baseline documentaire des exigences
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [cahier](../04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md), [registre](../04-PRODUCT-SPECIFICATION/REQUIREMENTS.md). Aucun périmètre, budget, système ou objectif de service n’est approuvé.
- Utiliser les 36 exigences critiques candidates et T13 associés pour les phases ultérieures, avec origine M01–M13, risques, erreurs et critères ; alternatives P12 maintenues. Réviser dès que preuves réelles disponibles.
- Présenter le cadre complet au directeur en fin de programme, puis revue sécurité avant réalisation ou pilote ; droits, dépenses, traitements et accès nécessitent autorisations. Recherche P14–P18 non suspendue.


## DEC-18 — Parcours UX accessibles et sûrs
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [spécification](../05-UX-UI/UX_SPECIFICATION.md). Aucun design, appareil, méthode ou fournisseur validé.
- Parcours web en français, messages sans énumération, traitement honnête des échecs et états inconnus, poste partagé et aide humaine sûre ; WCAG 2.2 AA cible de conception proposée, pas déclaration de conformité.
- MFA résistante au phishing pour privilèges/actions sensibles reste indispensable ; aucune solution accessible mais plus faible n’est automatiquement substituée. Pages IdP/OS et compatibilité doivent être qualifiées ; tests utilisateurs et appareils réels autorisés avant validation du cas.


## DEC-19 — Architecture, données et contrats sous hypothèses
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [architecture](../06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md), [ADR](../06-ARCHITECTURE/ARCHITECTURE_DECISIONS.md).
- Qualifier l’existant, puis si nécessaire IdP standard et BFF/session serveur pour application web compatible, OIDC Code + PKCE S256 conditionnel ; ressource propriétaire des autorisations, suivi de retrait par cible, INCONNU en absence de preuve.
- Aucune stack, hébergement, protocole, fournisseur ou coût retenus ; revue sécurité, preuves interop et exploitation exigées avant pilote. Contrats sémantiques ne sont pas une API existante.


## DEC-20 — Validation et chaîne de développement sûres
- **Statut : RECOMMANDÉ**, 28-10-2026. [Stratégie](../07-ENGINEERING/TEST_STRATEGY.md) ; [preuves](../07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md).
- Tests positifs/négatifs multi-niveaux, traçabilité des 36 exigences, séparation code non fiable et secrets, artefact identifié et revue compétente avant livraison. Preuve absente ou cible inobservable = NON EXÉCUTÉ/INCONNU, non PASS.
- Outils, stack, équipe, coût, seuils et environnement non choisis ; aucune conformité ou exécution revendiquée. Recherche et P17–P18 continuent sous hypothèses.


## DEC-21 — Exploitation et réponse sous hypothèses
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [guide](../08-OPERATIONS/OPERATIONS_GUIDE.md) et [runbooks](../08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md).
- Comparer existant renforcé et dédié contrôlé client, puis autres modèles ; couvrir opérateurs, suppléants, support, surveillance, sauvegarde protégée, reprise et réconciliation des retraits, incidents et TCO.
- Aucun hébergement, SLA, RTO/RPO, coût ou personnel validé ; exercices et responsabilités réels requis avant production. P18 poursuit la recherche sous hypothèses.


## DEC-22 — Rapport global et séquence de préparation
- **Statut : RECOMMANDÉ**, 28-10-2026 ; [paquet directeur](../09-VALIDATION/DIRECTOR_DECISION_BRIEF.md) et [rapport](../09-VALIDATION/MVP_READINESS_REPORT.md).
- Présenter le dossier global, retenir comme hypothèse B2B une organisation et une application web interne intégrable, comparer d’abord l’existant ; arbitrer en fin de programme et réaliser le backlog sous les mandats nécessaires.
- **Mise à jour porteur 2026-11-03 :** la construction est autorisée par étapes selon la roadmap; reprise déclarée à S06, S07 après clôture S06. Cela ne vaut pas approbation du directeur sur le cadre produit complet, ne lève pas G1 pour une cible réelle, et n’autorise ni pilote, données réelles ou production. Les conditions de test/service propre à chaque sprint restent applicables.



## DEC-23 — Problème, cible et valeur de travail après Phase 3

- **Statut : RECOMMANDATION DE TRAVAIL**, 2026-11-03; confiance faible sur la demande et la volonté de payer. [Analyse stratégique Phase 3](../01-DISCOVERY/PHASE-3-ANALYSE-STRATEGIQUE.md).
- **Problème à tester :** assurer et prouver l'accès des personnes habilitées à une application d'organisation sur l'ensemble du cycle (authentification, MFA/récupération, changement/désactivation et sessions), avec un opérateur et une procédure définis. Ne pas réduire la proposition à un OTP ou à un IdP neuf.
- **Profil de découverte prioritaire :** organisation privée formelle au Bénin disposant d'une application web intégrable, d'un propriétaire métier/app, d'un responsable informatique/opérateur et d'un écart documenté par rapport à l'IdP et aux contrôles existants. Aucun secteur, effectif, client, budget, stack de production ou achat fixé.
- **Approche :** renforcer/intégrer l'IdP déjà disponible en baseline; ne construire/fournir un nouvel IdP que si sécurité, coût complet, support, intégrabilité et réversibilité démontrent un avantage net. La pile actuelle est maintenue pour les sprints et le laboratoire, non qualifiée comme optimale/production.
- **Preuves :** rapport ASIN officiel 2025 signale des enjeux dans son périmètre étatique/OIIC, mais ne représente pas les firmes privées; WBES 2024 couvre des établissements formels ≥5 employés mais ne mesure pas directement IAM et ses microdonnées n'ont pas été analysées. Aucune entrevue, test d'intégration ou intention d'achat démontrée.
- **Cibles différées :** public/OIIC, finance/paiements, santé : forte criticité et besoin potentiel, mais qualification, assurance, contrats, opérateur et conformité à étudier avant un premier pilote réel. Éducation et entreprises numériques sont cibles secondaires conditionnelles.
- **Révision :** entretiens autorisés, profil d'application, inventaire d'IdP/licences, données sur support/retrait, TCO et tests interop/UX. Si l'existant résout le problème ou si aucun opérateur n'est disponible, modifier le positionnement ou ne pas lancer.


## DEC-24 — Approbation du porteur de l’orientation de travail Phase 3

- **Statut : APPROUVÉE PAR LE PORTEUR COMME ORIENTATION DE TRAVAIL**, 2026-11-03; voir [analyse stratégique Phase 3](../01-DISCOVERY/PHASE-3-ANALYSE-STRATEGIQUE.md) et [conditions d’exploitation Phase 4](../01-DISCOVERY/PHASE-4-CONDITIONS-REALES-EXPLOITATION.md). Cette mise à jour consigne la validation explicitement rapportée par le porteur; elle ne constitue pas l’approbation finale du directeur.
- Le porteur confirme les recommandations de Phase 3, notamment le premier cas d’usage proposé et les autres recommandations : poursuivre l’étude autour d’une organisation privée formelle au Bénin, d’une application web interne intégrable et d’un problème d’accès mesurable, en comparant d’abord l’identité/IdP et les contrôles existants.
- Cette approbation fixe une **direction de recherche et de travail**, non un secteur, une organisation, un client, une application, une intégration, un fournisseur, un budget, une architecture de production ou une décision d’achat. La demande commerciale demeure non validée par le terrain.
- La supervision du directeur de stage est maintenue; le porteur reste responsable du projet. Les responsables opérationnels/clients et les personnes habilitées à autoriser un système réel ne sont pas désignés.
- **Ne vaut pas autorisation** de production, pilote réel, traitement de données réelles, accès à un système tiers, exposition réseau ou dépense. Pas de conformité juridique ou sécurité présumée. La Phase 1 doit être achevée avant mise en production; les autorisations propres au cas réel demeurent requises.
- **Réexamen :** résultats documentés de recherche terrain autorisée, inventaire d’application et d’IdP, mesures de retrait et d’exploitation, TCO et revue juridique; validation globale du directeur selon la gouvernance de fin de programme.

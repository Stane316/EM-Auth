# Phase 5 — Reconstruction proposée de la roadmap et des sprints restants

**Version :** référentiel de planification Phase 5, consolidé Phase 7 — 2026-11-03 UTC
**Statut :** roadmap validée par l’utilisateur comme orientation indicative, sans calendrier rigide. Aucun sprint R01–R14 n’est lancé ou engagé par cette validation; portes, mandats, décisions métier et autorisation d’exécution restent distincts.
**Sources de travail :** backlog (29 US/66 AC), revues Phase 3 et Phase 4, synthèse historique S01–S06, ROADMAP et dossiers proposés S07–S12.

## 1. Décision recommandée

Repartir des dépendances et de l’état constaté du produit, pas de l’ordre S07→S12. Conserver les objectifs encore utiles, mais reconstituer **14 incréments proposés R01–R14** avec des sorties vérifiables et sans calendrier, charge horaire ou promesse d’équipe inventés. Ils sont une séquence de planification, pas des engagements intangibles.

Le backlog contient 29 stories et 66 AC; les revues précédentes n’en déclarent aucune acceptée. Les éléments S04–S06 sont des capacités limitées de laboratoire ou des modèles synthétiques. Les dossiers S07–S12 sont des plans; aucune preuve d’exécution de ces sprints n’a été identifiée. Les lockfiles, le banc et un workflow CI manuel existent déjà : les prochains travaux ne doivent pas reconstruire ces éléments sans d’abord mesurer leur état et leur écart.

La proposition garde les 29 stories dans le périmètre planifié. **US-012** reste conditionnelle à une analyse de risque documentée : elle sera mise en œuvre si l’accès d’urgence est nécessaire; sinon, seule une décision motivée de non-applicabilité peut la sortir du travail fonctionnel — pas une omission implicite ni une acceptation automatique. Le pilote réel de l’ancien S10 est un jalon optionnel sous G3, non un sprint de base ni une story du backlog.

## 2. Constat produit, dépendances et règles de planification

### État de départ à utiliser

- S04 a un BFF/OIDC de laboratoire, une API synthétique, des sessions locales et des tests locaux/historiques; ni l’application cible, ni l’interopérabilité client, ni l’autorisation métier exhaustive ne sont établies.
- S05 contient une logique MFA/WebAuthn et récupération avec doubles/simulations et une preuve de navigateur de portée limitée; facteurs matériels, double contrôle humain, politique métier et opérations réelles ne sont pas démontrés.
- S06 contient des modèles purs de suspension/retrait/mesure, non un appel IdP ou une observation de ressource réelle. Les AC de révocation restent à démontrer sur cibles autorisées.
- Les sources Phase 3 montrent 29 stories, 66 AC, 36 T13 et des dépendances explicites. Le contrôle statique valide la structure, pas le produit.
- Le produit cible, les profils de risque, les responsables/acteurs métier, les seuils et certaines portes G1–G5 ne sont pas établis par la seule existence d’un document ou d’un prototype.

### Dépendances à rendre acycliques

1. **US-004 ↔ US-006 : dépendance circulaire dans le backlog.** Le profil/politique d’authentification doit être décidé avant le flux, tandis que le comportement complet d’US-004 dépend du flux OIDC. Proposition : R01 produit une décision de profil minimale comme *prérequis technique* (pas une acceptation de US-004); R04 exécute d’abord la fédération US-006 sur contrat d’identité/politique approuvé, puis ferme US-004 de bout en bout. Corriger le lien de dépendance du backlog pour viser le *contrat de politique* plutôt que la complétion préalable d’US-004.
2. **US-014 ↔ US-015 : dépendance circulaire de mesure.** Proposition : définir le protocole commun « cible, ordre horodaté, sondes, session existante/nouvelle, refus, fin de fenêtre » avant les essais; R11 exerce US-015 et produit les observations horodatées; US-014 agrège et qualifie ensuite par cible. Dans le backlog, remplacer le lien US-015→complétion US-014 par une dépendance au protocole commun; US-015 reste une source d’observations pour l’agrégation US-014.
3. **US-002 et US-017 : trace minimale vs audit complet.** US-002 nécessite une preuve de l’ordre accepté/refusé, mais ne doit pas attendre la totalité du système d’audit protégé US-017. R03 définit un événement minimal associé à l’ordre; R12 traite le journal d’audit produit, l’accès, l’intégrité et la rétention. Dans le backlog, viser ce mécanisme d’événement minimal comme dépendance d’US-002, pas la complétion d’US-017; l’événement minimal n’est pas compté comme satisfaction de US-017.

Ces clarifications ont été reportées dans le backlog v0.2 lors de la Phase 6, sans changer les AC ni leurs décisions d’acceptation. Elles servent au séquencement indicatif de la roadmap validée; les décisions métier et readiness restent à arbitrer avant les incréments concernés.

### Qualité des stories et raffinements nécessaires

Les 29 US sont correctement identifiées et leurs 66 AC sont formulés en BDD; cela suffit à construire une couverture de plan, **pas** à chiffrer ou engager toute l’implémentation. Les README S07–S12 décrivent des domaines/sous-sprints, mais ne font pas de rattachement systématique et univoque aux US/AC du backlog; la présente matrice est rétrospective et ne prétend pas qu’un ancien sprint avait cette portée.

Avant l’incrément dépendant, préciser au minimum : propriétaire/cible et routes pour US-001; qui autorise et comment tracer pour US-002; source autoritative de sujet et règles de collision pour US-003; profils de risque pour US-004; facteurs/appareils supportés pour US-005; ressource/API et rôle pour US-007; fraîcheur et seuil pour US-009; preuve indépendante et deux rôles humains pour US-010; canal de notification pour US-011; applicabilité/autorité d’urgence pour US-012; IdP/API de test et fenêtre pour US-013–015; rôles admin et rétention des traces pour US-016–017; responsables et obligations d’incident pour US-018; périmètre de sauvegarde et source indépendante pour US-020; canal/opérateur/couverture pour US-021; indicateurs/seuils/BIA pour US-022; responsables compétents et flux pour US-023–024; appareils/parcours d’assistance pour US-025–026; format/exporteur/fournisseur pour US-027; offres/capacité et coûts sources pour US-028; politique de correctif/exceptions pour US-029.

Ces raffinements sont des tâches de décision ou d’investigation à l’intérieur des incréments proposés; les questions techniques vérifiables ne sont pas reportées sans essai. Une décision métier, juridique ou d’autorité ne sera pas remplacée par une hypothèse de planification. Aucun nouveau récit utilisateur n’est ajouté à ce stade : les lacunes identifiées relèvent de décisions, d’enablers techniques ou de critères d’essai déjà représentés dans les 29 stories; réviser ce choix si la qualification R01 révèle un besoin utilisateur distinct.

### Arbitrage des alternatives

| Option | Avantage | Risque / coût | Décision |
|---|---|---|---|
| Garder S07–S12 tels quels | Peu de changement nominal et dossiers de sous-sprints déjà détaillés. | Séquence trop liée à des hypothèses de pilote/stack, travaux S08/S11 redondants, S09 couvre indistinctement M01–M13, responsabilités et dépendances circulaires restent masquées. | Non retenue comme séquence d’exécution. Garder les documents comme sources, pas comme engagements. |
| Faire passer tôt le pilote et l’offre commerciale | Retours utilisateurs et signaux économiques rapides. | Aucune cible/client, mandat, preuve de sécurité, équipe d’assistance, restauration ou décision G3/G4 attestée; risque de dépenses et de conclusions prématurées. | Non retenue. Préparer tôt les critères et un pré-screen économique, mais garder G3/G4/G5 conditionnelles. |
| Planifier par dépendances et portes, avec travail documentaire tôt | Réduit les cycles, permet d’investiguer les inconnues et protège les engagements réels; chaque story garde sa traçabilité. | Plus d’incréments de taille variable; les études réelles dépendent des personnes et autorisations. | **Recommandée.** Les inconnues techniques deviennent des tâches d’investigation bornées, pas une raison de bloquer le plan entier. |

## 3. Réévaluation des anciens sprints S07–S12

| Ancien sprint | Pertinence actuelle | Réalisé / redondant à contrôler | Stories et dépendances | Charge/cohérence observées | Décision proposée |
|---|---|---|---|---|---|
| **S07 — dépendances, durcissement, CI** | Oui : US-029 est transverse et doit protéger toute livraison. | S03 a déjà produit un banc, des fixtures, des lockfiles et des contrôles. Un workflow manuel existe; ne pas refaire un banc ni annoncer une CI continue sans vérifier le workflow réel et les règles Forge. Aucun sprint S07 exécuté n’est établi. | L’ancien README n’alloue pas précisément les 66 AC. Associer surtout US-029; ne pas faire du scan ou de protection de branche une capacité produit sans dépôt/plan/mandat vérifiés. | 18 h agent + 8 h humaines, 2–3 semaines et accès Forge sont des estimations hypothétiques; mêmes ordres de grandeur que d’autres sprints malgré des travaux très différents. | Scinder : baseline/reproductibilité en R02, contrôles de dépendances comme règle de définition de fini dans chaque incrément. N’acheter ni service ni plan Forge par défaut. |
| **S08 — sauvegarde, reprise, incidents techniques** | Oui, nécessaire avant exploitation réelle; US-020 et une partie de US-019/US-018/US-022. | Aucune sauvegarde/restauration produit n’est attestée; le volume du banc n’est pas une preuve de reprise. Les modèles S06 ne traitent pas une restauration. Les exercices de sauvegarde, alertes et reprise réapparaissent en S11. | Dépend du stockage/configuration réellement retenu, du modèle de données et d’une trace indépendante pour réconcilier les retraits. | Mélange stratégie, sauvegarde, panne DB/IdP/SMTP, supervision et RTO/RPO; 26 h ne sont pas justifiées par une cible connue. | Garder le besoin, déplacer US-020 en R13 opérationnel après choix de persistance et US-013–017; séparer SLI et incident en R13. Recherche de stratégie possible dès R01, exécution uniquement sur cible de test autorisée. |
| **S09 — MVP intégré et couverture M01–M13** | Oui comme contrôle d’intégration, pas comme story unique. | Pas de MVP complet ou de pile intégrée qualifiée. Les tests unitaires/locaux S04–S06 et le banc S03 couvrent des périmètres distincts. Faire « tout M01–M13 » une fois en fin de chaîne dupliquerait les tests de sprint et cacherait les inconnues. | Doit consommer les sorties des stories de base et critères convenus; G2 pour le laboratoire, G3 distincte pour les données/cibles réelles. | Liste E2E, sécurité, panne, UX, support, restauration, juridique et coûts trop vaste pour une enveloppe uniforme de 24 h sans cible. | Supprimer le grand sprint fourre-tout. Intégrer les tests dans R03–R13 et garder une revue de couverture J2 après R13, limitée aux parcours effectivement livrés; préparer ensuite les décisions de sortie/coût de R14 avant tout J3/G3. |
| **S10 — préparation/pilote G3** | Le jalon est utile si une organisation et une application sont identifiées; ce n’est pas une hypothèse de réalisation. | Aucun client, pilote, contrat, cible ou G3 n’est attesté. Les essais S04–S06 de laboratoire ne deviennent pas qualification préalable client. | Dépend des stories de login, contrôle d’accès, MFA, retrait, audit, données, support et sortie; approbations et mandats propres à l’organisation. | Un sprint de 30 h + 2–3 semaines ignore potentiellement les attentes de client, conseil, revue indépendante, financement et autorisations. | Conserver uniquement comme **option conditionnelle** après J2, décision G3 explicite et mandats. Pas de date ni de sprint engagé dans la roadmap de base. |
| **S11 — exploitation G4** | Oui : il faut préparer support, continuité et objectifs avant d’exposer un pilote; US-018/020/021/022 et runbooks. | Aucun support contracté, incident exercé, astreinte, backup/restore ou SLO convenu. Recouvre S08 pour reprise et alertes; ne pas dupliquer le même exercice. | Dépend d’une architecture cible, des responsables, des preuves de suspension/audit, d’un BIA et de coûts; la décision G4 doit suivre les preuves du pilote, pas le précéder. | Beaucoup de responsabilités humaines dans 24 h agent/humain non confirmées; l’exercice exige des opérateurs, pas uniquement de la documentation. | Réorganiser en R13 pour construire le dossier et les preuves pré-G3; reporter la décision G4 après un pilote G3 autorisé. Aucun SLA/24×7 présumé. |
| **S12 — offre, contrats, réversibilité G5** | Oui, mais l’étude économique et des flux de données doit commencer avant une décision technique irréversible. | TCO existant est documentaire sans offres/budget approuvés; aucune sortie/migration n’a été exercée. Les contrats, formalités et avis juridiques ne sont pas des tests logiciel ni présumés acquis. | US-023 est déplacée tôt; US-027/028 restent en R14 lorsque service, support, dépendances, sortie et devis sont mieux connus. G5 dépend de G3/G4 selon le périmètre. | Les sous-sprints couvrent offre, coûts, juridique, audit indépendant, export, réenrôlement et G5 : charge 22 h non défendable avant devis et avis. | Scinder l’analyse préliminaire (R01), la sortie et le TCO final (R14); la décision G5 demeure un jalon d’autorité, pas un sprint automatique. |

**Conclusion 5.1 :** aucun S07–S12 n’est accepté comme réalisé. S07 et S08 gardent des objectifs valables mais sont bornés aux écarts réels; S09 devient un point de contrôle d’intégration; S10 demeure conditionnel; S11 et S12 sont décomposés et repositionnés. Les README et preuves historiques restent des références, pas des contrats de travail.

## 4. Nouvelle séquence proposée

### R01 — Qualifier le périmètre et les contraintes de données

- **Objectif :** établir pour quel produit/cas candidat il vaut la peine de construire, les limites de périmètre et les inconnues qui exigent décision humaine.
- **Charge qualitative provisoire :** M — cadrage multi-acteurs; charge surtout documentaire, décisions à obtenir.
- **Stories / AC :** US-001 (AC-US001-01, 02); US-023 (AC-US023-01, 02).
- **Dépendances :** aucune story produit préalable; US-023 après inventaire candidat US-001.
- **Tâches techniques :** inventaire des points d’entrée/routes/API et propriétaires; carte hypothétique des flux/champs; registre des rôles, finalités, lieux et durées à confirmer; pré-screen TCO/risque (sans prétendre clôturer US-028); contrat d’identité, profils d’authentification et protocole t0/cibles comme décisions/enablers; ne pas recueillir de données réelles.
- **Prérequis :** accès aux cahiers/décideur pour documenter le candidat; si aucune application n’est choisie, faire une analyse de candidat fictif et marquer les éléments bloqués.
- **Résultats attendus :** cible ou shortlist sourcée, écarts de portée, flux à qualifier et décisions demandées; aucun accord légal ou inventaire réel n’est inventé.
- **Fin du sprint :** chaque ligne a propriétaire/source/date ou statut inconnu; les risques et décisions non déléguables sont soumis; pas d’AC de cible réelle déclarée vérifiée sans preuve.

### R02 — Base d’ingénierie et chaîne de dépendances

- **Objectif :** sécuriser la livraison incrémentale sur le dépôt existant avant d’étendre le prototype.
- **Charge qualitative provisoire :** S/M — écart limité aux contrôles manquants; peut grossir si la Forge doit changer.
- **Stories / AC :** US-029 (AC-US029-01, 02), avec contrôles techniques transversaux maintenus ensuite à chaque livraison.
- **Dépendances :** peut se dérouler en parallèle de R01; réutilise S03 et la configuration CI déjà présentes.
- **Tâches techniques :** inventorier locks et dépendances directes/transitives; exécuter le contrôle de dépendances adapté après décision; corriger les écarts pertinents ou faire documenter une exception autorisée; valider déclenchement réel du workflow manuel et sa couverture; tests de pipeline/attendus sécurité; identifier contrôle d’origine de build/artifact seulement si disponible; distinguer limites forge/plan.
- **Prérequis :** environnement local disponible; accès Forge seulement si le mandat et la fonctionnalité sont présents. Aucun achat ou secret réel requis.
- **Résultats attendus :** état de référence reproductible et décision claire « déjà couvert / lacune / bloqué »; pas de reconstitution de S03 ni de revendication de surveillance continue non configurée.
- **Fin du sprint :** versions/licences/advisories du candidat sont traçables, changements retestés et workflow de mise à jour versionné; chaque lacune a responsable ou statut INCONNU. La définition de fini est appliquée ensuite aux R03–R14.

### R03 — Ordres autorisés et identité non ambiguë

- **Objectif :** rendre l’opération d’accès attribuable et lier une identité à un compte attendu avant l’authentification.
- **Charge qualitative provisoire :** M — deux stories dépendantes; preuve de source d’identité et approbation potentiellement bloquante.
- **Stories / AC :** US-002 (AC-US002-01, 02); US-003 (AC-US003-01, 02).
- **Dépendances :** R01 pour cible et source d’identité candidate; R02 pour le flux de livraison; US-003 après la règle d’ordre/mandat US-002.
- **Tâches techniques :** définir rôles et autorité; événement minimal accepté/refusé avec horodatage/identifiant pour un ordre; mapping subject/source sans e-mail comme clé unique par défaut; invitations expirées/rejouées et collision; expurgation et contrôles à doubles puis sur IdP de laboratoire si autorisé.
- **Prérequis :** propriétaire et politique d’identité désignés; comptes synthétiques; approbateurs réels requis uniquement si un contrôle humain est évalué.
- **Résultats attendus :** chaîne d’ordre testable, refus d’ordre hors rôle, critères de rapprochement et d’invitation explicites; le journal minimal n’est pas l’audit complet US-017.
- **Fin du sprint :** AC positifs et négatifs exercés dans les catégories autorisées; collision ambiguë n’accorde aucun accès; aucun résultat réel déduit des fixtures.

### R04 — Fédération OIDC et profil d’authentification ordinaire

- **Objectif :** valider la session fédérée et le refus sûr pour un profil précis, au lieu d’étendre le BFF de laboratoire sans cible.
- **Charge qualitative provisoire :** M/L — 5 AC, intégration IdP et dépendance de politique; séparer tests locaux et accès réel.
- **Stories / AC :** US-006 (AC-US006-01 à 03); US-004 (AC-US004-01, 02).
- **Dépendances :** R03; profil d’authentification décidé en R01. Ordre interne : vérifier le contrat d’identité/politique, finir US-006, puis fermer US-004 end-to-end.
- **Tâches techniques :** qualifier l’intégration `openid-client`/Keycloak déjà présente et ses versions; vérifier state/nonce/issuer/audience/redirect et replay; tester host/URL autorisés; définir les profils et le refus si politique inconnue; réutiliser le code existant plutôt que re-implémenter.
- **Prérequis :** client IdP de test, secrets de laboratoire et URLs autorisées; sans service accessible, compléter les tests locaux et laisser l’intégration BLOCKED.
- **Résultats attendus :** flux lié à la transaction pour la cible de test, sans droits métier automatiques; couverture/limites de l’IdP consignées.
- **Fin du sprint :** AC négatifs et positifs passent sur version/config qualifiées; panne/absence de service n’est pas comptée comme PASS; le profil est approuvé par le responsable compétent.

### R05 — Autorisation ressource et cycle de session local

- **Objectif :** séparer authentification, droits métier et session RP; protéger les appels directs.
- **Charge qualitative provisoire :** M — 6 AC mais périmètre borné à un inventaire de routes/ressources qualifié.
- **Stories / AC :** US-007 (AC-US007-01 à 03); US-008 (AC-US008-01 à 03).
- **Dépendances :** R04 et inventaire US-001; si aucune application cible, conserver un slice synthétique explicitement non-produit.
- **Tâches techniques :** lister chaque route/API; tester décisions serveur, rôles/objets, jetons de mauvais type/audience/expiration; vérifier headers falsifiés et chemins directs; renouvellement/invalidité session, cookie, CSRF et logout local; classer les sessions IdP/autres RP séparément.
- **Prérequis :** route de ressource testable et matrice de droits validée; modifications de cible réelle uniquement sous autorisation.
- **Résultats attendus :** matrice route→permission et preuves de refus; limite entre `/api/notes` de démo et application réelle toujours explicite.
- **Fin du sprint :** toutes routes inventoriées dans le périmètre ont tests positifs/négatifs; logout local ne prétend pas fermer les autres sessions; aucun contournement connu du périmètre accepté silencieusement.

### R06 — MFA et fraîcheur pour action sensible

- **Objectif :** relier une preuve forte/fraîche à une action et au bon contexte sans transformer la politique candidate en politique générale.
- **Charge qualitative provisoire :** M/L — 5 AC, facteur matériel ou parcours navigateur peut exiger un incrément distinct.
- **Stories / AC :** US-005 (AC-US005-01 à 03); US-009 (AC-US009-01, 02).
- **Dépendances :** R03–R05, catégorie d’action et profil de risque décidé; sélection et support d’authentificateur.
- **Tâches techniques :** réviser les modules WebAuthn/MFA existants; établir test navigateur complet; prouver l’association challenge/subject/session/action; vérifier preuve absente, invalide, ancienne, refresh seul et alternative facteur indisponible; protéger contre baisse silencieuse vers OTP.
- **Prérequis :** politique d’action sensible et niveau de vérification approuvés; authentificateur matériel si le profil le requiert; sinon annoncer exactement l’équivalent testé.
- **Résultats attendus :** décisions de fraîcheur et de niveau liées à chaque parcours; lacunes d’appareil ou de politique en attente, pas d’assurance supérieure revendiquée.
- **Fin du sprint :** tous AC disposent de cas négatifs correspondants; capture de l’enrôlement seule ne vaut pas preuve d’action sensible; niveau complet non accepté sans authentificateur et parcours requis.

### R07 — Minimisation et traitement des demandes

- **Objectif :** matérialiser un chemin sûr de minimisation et d’orientation des demandes après qualification des flux.
- **Charge qualitative provisoire :** S/M — deux AC; poids de décision juridique et de désignation du responsable plus élevé que le volume de code.
- **Stories / AC :** US-024 (AC-US024-01, 02).
- **Dépendances :** R01/US-023 pour finalités, catégories, responsable et canal; R04–R05 pour les parcours et rôles du produit.
- **Tâches techniques :** inventorier les champs par parcours; exclure les champs sans finalité; définir rôle de réception, vérification d’identité et transfert minimal; tests de refus et de non-divulgation; ne pas coder une échéance juridique non validée.
- **Prérequis :** responsable de traitement/canal habilité à désigner; à défaut, livrer le flux documentaire et marquer l’endpoint produit BLOCKED.
- **Résultats attendus :** matrice champ→finalité→rétention et parcours de transfert expurgé; aucune collecte réelle ou conformité présumée.
- **Fin du sprint :** chaque champ couvert est nécessaire ou retiré; demandes hors rôle ne révèlent aucune donnée et sont dirigées uniquement vers un responsable attesté.

### R08 — Récupération et perte de facteur

- **Objectif :** fermer les voies de reprise qui pourraient contourner l’authentification forte.
- **Charge qualitative provisoire :** L — 5 AC et contrôle humain sensible; scinder si source de preuve ou deux opérateurs indisponibles.
- **Stories / AC :** US-010 (AC-US010-01 à 03); US-011 (AC-US011-01, 02).
- **Dépendances :** R03–R06; US-011 après US-010.
- **Tâches techniques :** séparer demandeur/approbateur et prouver que deux identités distinctes sont exigées; valider le retrait du facteur côté IdP et le résultat de notification/échec; commencer par une notification simulée avant tout canal réel.
- **Prérequis :** rôles et source de preuve indépendante décidés; environnement et comptes de test; disponibilité de deux opérateurs distincts si le scénario humain doit être démontré.
- **Résultats attendus :** récupération suspendue en cas de preuve insuffisante; retrait d’un facteur confirmé; notification non aboutie tracée sans prétendre qu’elle a été envoyée.
- **Fin du sprint :** refus d’un seul acteur/session, preuve insuffisante et facteur retiré validés; absence de deux opérateurs réels laisse l’AC de séparation humaine non vérifiée. Scinder R08 si l’intégration IdP ou la preuve indépendante dépasse une unité raisonnable.

### R09 — Accessibilité française et équipement partagé

- **Objectif :** rendre les parcours utilisables et sûrs pour une personne assistée ou un poste partagé, sans affaiblir les contrôles.
- **Charge qualitative provisoire :** M/L — 4 AC, variété d’appareils et audit assistif à borner par parcours.
- **Stories / AC :** US-025 (AC-US025-01, 02); US-026 (AC-US026-01, 02).
- **Dépendances :** R04–R06 et US-010 pour la voie d’assistance; R05 pour session/logout.
- **Tâches techniques :** naviguer clavier/focus et lecteur d’écran sur parcours critique; revoir libellés/erreurs français; définir assistance alternative autorisée; deux contextes utilisateurs successifs, cache, retour arrière, cookie rejoué et autres RP séparés.
- **Prérequis :** interface et appareils/technologies d’assistance disponibles; si absents, livrer une grille d’essai et laisser ces cas NON EXÉCUTÉS.
- **Résultats attendus :** écarts observés par parcours et équipement; périmètre testé plutôt qu’une conformité WCAG générale.
- **Fin du sprint :** contrôles et messages utilisables dans le périmètre qualifié; aucune donnée du premier utilisateur récupérable par les tests prévus; alternatives d’aide n’annulent pas MFA.

### R10 — Suspension des nouvelles connexions

- **Objectif :** faire passer le modèle lifecycle vers une opération autorisée et mesurable sur un IdP de test, sans prétendre à la révocation globale.
- **Charge qualitative provisoire :** M/L — 3 AC, dépend d’un IdP de test et d’une procédure sûre de restauration.
- **Stories / AC :** US-013 (AC-US013-01 à 03).
- **Dépendances :** R03–R05; US-002, US-003, compte de test dédié, protocole de mesure décidé en R01.
- **Tâches techniques :** comparer le modèle aux réponses IdP réelles; créer/contrôler l’état seulement sous mandat; tester nouvelle connexion, état de sessions existantes et restauration de l’état initial; introduire panne contrôlée uniquement dans le périmètre synthétique autorisé.
- **Prérequis :** client IdP test, compte fictif, garde-fous d’arrêt/restauration et mesures horodatées; sinon état BLOCKED et travail documentaire seulement.
- **Résultats attendus :** refus de nouvelle connexion observé, sessions existantes distinctement mesurées, retour à l’état initial prouvé; action sensible refuse si l’état requis est indisponible.
- **Fin du sprint :** journal de toutes transitions, preuve de restauration/absence de suppression et statut séparant PASS, BLOCKED, INCONNU; aucun résultat sur une seule cible n’est généralisé.

### R11 — Retrait de rôle, fail-closed et mesure par cible

- **Objectif :** mesurer d’abord la propagation du changement de rôle, appliquer les décisions fail-closed et publier des bornes de retrait séparées par RP/API.
- **Charge qualitative provisoire :** L — 8 AC et sondes multi-cibles; découper par famille de cible si le périmètre dépasse une application/RP/API maîtrisable.
- **Stories / AC :** US-015 (AC-US015-01 à 03); US-014 (AC-US014-01 à 03); US-019 (AC-US019-01, 02).
- **Dépendances :** R05 et R10; contrat de mesure R01. Ordre interne : US-015 génère les sondes sur session existante/nouvelle; US-014 consolide toutes cibles requises; US-019 utilise les états/cibles mesurés pour ses décisions sûres.
- **Tâches techniques :** instrumenter t0, sondes, statuts et horloges; retirer un rôle fictif; observer sessions/jetons/caches et chaque ressource; produire borne/unconstrained sans seuil métier inventé.
- **Prérequis :** RP/API de test qualifiés, propriétaire et fenêtre d’observation; seuil fourni par le métier pour toute comparaison d’acceptation.
- **Résultats attendus :** effet et délais par cible, cible invisible INCONNU/BLOCKED, seuil métier à convenir; aucun SLA ou délai global extrapolé.
- **Fin du sprint :** toutes cibles autorisées sont rapportées individuellement; résultat stable ou non borné explicite; les actions sensibles refusent si leur état requis est indisponible; aucune conclusion globale si une cible n’a pas répondu.

### R12 — Administration, audit protégé et décision d’accès d’urgence

- **Objectif :** fournir la gestion minimale d’acteurs/rôles et une trace consultable; décider si un accès d’urgence est requis, sans confondre logs applicatifs et audit produit.
- **Charge qualitative provisoire :** L — 6 AC, politiques, journaux et rôles d’autorité; séparer accès d’urgence si l’analyse le déclenche.
- **Stories / AC :** US-016 (AC-US016-01, 02); US-017 (AC-US017-01, 02); US-012 (AC-US012-01, 02) si l’analyse de risque le rend applicable.
- **Dépendances :** R03, R10–R11; responsabilités, politique d’administration, événements/rétention et analyse d’impact décidés. Ordre interne : définir US-016 et les rôles d’urgence avant de décider/mettre en œuvre US-012; US-017 consomme les événements issus de R03 et R11.
- **Tâches techniques :** permissions serveur et séparation d’approbateur; journal acteur/type/cible/horodatage/résultat expurgé; ACL, tentative de lecture/modification par rôle non autorisé, détection d’altération et limite de collecte; rattacher l’ordre R03 sans le considérer comme audit complet; décider la nécessité d’un accès d’urgence et, si requis, définir preuve distincte, autorité, approbation et journal.
- **Prérequis :** rôles, responsable de journal et autorité de risque désignés; stockage et conservation choisis; environnement contrôlé et clés/secrets exclus des tests.
- **Résultats attendus :** opérations non habilitées refusées et journalisées; audit protégé observable; accès d’urgence implémenté/testé s’il est requis, ou non-applicabilité motivée.
- **Fin du sprint :** tests positifs/négatifs pour chaque rôle, intégrité et secrets expurgés; perte de collecte visible; rôle ou durée non décidé = INCONNU; accès d’urgence absent sans décision de non-applicabilité = reste ouvert, pas accepté.

### R13 — Préparation opérationnelle, continuité et dossier G4

- **Objectif :** préparer et, sous autorisation, éprouver les contrôles d’exploitation qui conditionnent un pilote et une décision G4 ultérieure; ce sprint ne franchit pas G4.
- **Charge qualitative provisoire :** L — 8 AC et exercice opérationnel; scinder continuité technique de la mise en place du support si la capacité est insuffisante.
- **Stories / AC :** US-018 (AC-US018-01, 02); US-020 (AC-US020-01, 02); US-021 (AC-US021-01, 02); US-022 (AC-US022-01, 02).
- **Dépendances :** R10–R12; données/stockage cible et source de réconciliation; décideur BIA, responsables d’incident, opérateur et suppléant; US-022 exploite mesures R11.
- **Tâches techniques :** procédures incident/escalade expurgées; backup/restauration isolée après choix de stockage; rejouer un retrait post-snapshot depuis trace indépendante; désigner canal et couverture réelle; définir SLI/SLO/SLA, RTO/RPO seulement avec le décideur; mesurer t0/tp/tr/tv.
- **Prérequis :** mandat de tests, ressources isolées, clé de test et personnes habilitées; aucun exercice destructif ou service tiers non autorisé.
- **Résultats attendus :** restauration et état de retrait réconciliés; support et escalade proposés/attribués; objectifs et budget explicitement décidés ou INCONNUS; dossier de préparation G4 prêt à être complété par des preuves du pilote.
- **Fin du sprint :** procédure de reprise exerce un cas positif et négatif; absence de trace garde les accès concernés fermés; contact/couverture vérifié; R13 n’est ni un service exploité ni un PASS G4; la décision G4 attend les preuves d’un pilote G3 autorisé et l’approbation habilitée. Fractionner si restauration et organisation du support ne peuvent être estimées ensemble.

### R14 — Sortie, réenrôlement et décision économique

- **Objectif :** établir une sortie réaliste et comparer le coût total avant toute décision commerciale ou dépendance fournisseur.
- **Charge qualitative provisoire :** M/L — 4 AC; dépend surtout de devis, formats, avis et décisions externes, pas d’un volume technique certain.
- **Stories / AC :** US-027 (AC-US027-01, 02); US-028 (AC-US028-01, 02).
- **Dépendances :** R01, R03, R07, R13; fournisseurs et données exportables identifiés; offres/devis et capacité de support disponibles.
- **Tâches techniques :** schéma d’export/mapping rôles; vérifier intégrité et accès sur données fictives; distinguer facteurs/clefs non portables et réenrôlement; coûts comparables même périmètre/horizon, sources et date des devis; lister postes inconnus.
- **Prérequis :** mandat et format de sortie approuvés pour essai synthétique; aucun export ou contact réel implicite; devis/avis compétents disponibles pour total complet.
- **Résultats attendus :** plan de sortie vérifiable, essai fictif si autorisé, comparatif TCO avec inconnues visibles et option de décision; aucun prix/budget fabriqué.
- **Fin du sprint :** seuls les champs autorisés sortent; mapping non résolu bloque le succès; coûts/manquants sont explicites; pas d’offre ou G5 sans validation par les responsables.

### Jalon conditionnel J3 — ancien S10 (hors séquence de base)

Après R01–R14 et revue intégrée J2, un propriétaire peut décider de préparer une qualification de pilote. **Aucun AC backlog n’est attribué à ce jalon comme substitut des sprints précédents.** L’entrée exige organisation/application identifiées, mandat écrit, revue juridique et sécurité compétente, support/financement, preuves de restauration et seuils/risques discutés. G3 est décidée par l’autorité compétente; le pilote lui-même nécessite une autorisation distincte. Sans ces conditions, le jalon reste EN ATTENTE/BLOCKED et aucune date de pilote n’est planifiée. **Après le pilote seulement**, les responsables peuvent décider G4/J4 sur preuves d’exploitation, objectifs, équipe, budget et écarts; G5/J5 demeure ensuite distincte.

## 5. Couverture de toutes les stories restantes

| Story | AC prévus | Proposition | État de planification |
|---|---|---|---|
| US-001 | 01–02 | R01 | Planifiée |
| US-002 | 01–02 | R03 | Planifiée |
| US-003 | 01–02 | R03 | Planifiée |
| US-004 | 01–02 | R04 | Planifiée; dépendance clarifiée |
| US-005 | 01–03 | R06 | Planifiée |
| US-006 | 01–03 | R04 | Planifiée; dépendance clarifiée |
| US-007 | 01–03 | R05 | Planifiée |
| US-008 | 01–03 | R05 | Planifiée |
| US-009 | 01–02 | R06 | Planifiée |
| US-010 | 01–03 | R08 | Planifiée |
| US-011 | 01–02 | R08 | Planifiée |
| US-012 | 01–02 | R12 | Conditionnelle à l’analyse de risque; sinon N/A motivé par une autorité |
| US-013 | 01–03 | R10 | Planifiée |
| US-014 | 01–03 | R11 | Planifiée; agrège les mesures US-015 |
| US-015 | 01–03 | R11 | Planifiée; observations avant agrégation US-014 |
| US-016 | 01–02 | R12 | Planifiée |
| US-017 | 01–02 | R12 | Planifiée |
| US-018 | 01–02 | R13 | Planifiée |
| US-019 | 01–02 | R11 | Planifiée |
| US-020 | 01–02 | R13 | Planifiée après choix de persistance |
| US-021 | 01–02 | R13 | Planifiée |
| US-022 | 01–02 | R13 | Planifiée après mesure/décideur BIA |
| US-023 | 01–02 | R01 | Planifiée; documentaire avant données réelles |
| US-024 | 01–02 | R07 | Planifiée après US-023 |
| US-025 | 01–02 | R09 | Planifiée après récupération/accessibilité produit |
| US-026 | 01–02 | R09 | Planifiée après sessions/US-025 |
| US-027 | 01–02 | R14 | Planifiée avant tout engagement réel |
| US-028 | 01–02 | R14 | Planifiée; pré-screen économique dès R01, clôture avec offres/capacité |
| US-029 | 01–02 | R02 | Planifiée; contrôle de fini transversal à chaque incrément; ne pas refaire S03 |

Aucune story n’est supprimée ou hors périmètre dans cette proposition. « Planifiée » ne signifie ni exécutée, ni prête, ni acceptée. La sortie de chaque sprint produit ses preuves et un état distinct par AC; les AC qui dépendent d’une cible non disponible restent BLOCKED/INCONNU.

## 6. Prérequis transversaux, tâches techniques et portes

- **Préparer n’est pas exécuter :** R01/R02 peuvent investiguer et proposer des contrats en documentaire/local. Toute modification de comptes, IdP, ressources externes, données réelles, achat, scan externe, panne, pilote, déploiement ou contact tiers exige son mandat/périmètre explicite.
- **Investigation time-boxée :** inconnue de target/CI/stack/mesure = ticket de découverte avec question, source, méthode non destructive, résultat attendu et condition de sortie. Une inconnue investigable ne bloque pas la conception des autres slices; une inconnue réglementaire ou décision d’autorité ne peut pas être décidée par l’agent.
- **Règles de sécurité de livraison :** tests exécutables avant les comportements à créer, même assertion après modification; conserver les refus sûrs; panne d’outil/cible = BLOCKED, pas échec produit; secrets/données fictifs seulement en laboratoire.
- **Sorties minimales par AC :** version/configuration, préconditions/mandat, scénario, mode de preuve, résultat observé ou INCONNU, artefact expurgé, date et décision par autorité. Un commit, un chemin de test ou un test vert d’une autre couche n’accepte pas une story.
- **Jalons séparés :** G1 (cible/ressources), G2 (PoC autorisé), G3/J3 (pilote), G4/J4 (exploitation), G5/J5 (commercialisation) demeurent des décisions distinctes. Aucun sprint ne les franchit par livraison documentaire seule.

## 7. Répartition temporelle indicative, sans engagement de charge

Les estimations des anciens READMEs (souvent 24–30 heures et 2–3 semaines) ne s’appuient pas ici sur une vélocité actuelle démontrée; plusieurs ajoutent une attente d’autorisation ou de devis qui n’est pas du temps de travail. Cette proposition n’invente donc ni heures, story points, durée calendaire ni capacité humaine.

Ordre logique recommandé : **R01 et R02 peuvent avancer en parallèle**; R03→R04→R05→R06; R07 après R01 et les parcours; R08 après R03/R06; R09 après R05/R06/R08; R10 après R03/R05; R11 après R10; R12 après R10/R11; R13 après R11/R12; R14 après R07/R13. Les validations techniques locales peuvent se chevaucher si cela ne masque pas une dépendance d’acceptation. Les bloqueurs d’autorisation suspendent uniquement l’action concernée, pas nécessairement l’analyse documentaire.

Ré-estimer avec l’équipe et le propriétaire après chaque incrément. Si l’accès humain, la pile réelle, la revue indépendante ou le volume de routes rendent un sprint trop large, **le scinder avant de l’engager**, pas réduire les AC ou les critères de sécurité pour tenir un calendrier.

## 8. Conditions de clôture de cette Phase 5 de planification

- Les objectifs, réalisés/absents, chevauchements et limites des six anciens sprints sont analysés sans les convertir en exécutions.
- Chaque sprint proposé possède identifiant, but, US/AC, dépendances, tâches techniques, prérequis, résultats et conditions de fin.
- Les 29 stories et les 66 AC sont affectés à la proposition; l’optionnalité d’US-012 et du jalon pilote est explicite.
- Les cycles de dépendances, la redondance S08/S11 et la largeur de S09 sont traités; les estimations historiques non démontrées ne sont pas reprises comme engagement.
- La roadmap est validée comme orientation indicative de planification; elle n’est pas un engagement calendrier. **Aucune réalisation de sprint, pilote, dépense, opération réelle ou phase ultérieure n’est automatiquement autorisée par ce document.**

## 9. Sources consultées

- [Backlog produit](PRODUCT_BACKLOG.md), [registre Phase 4](PHASE_4_ACCEPTANCE_REGISTER.csv), [matrice de traçabilité](PHASE_4_TRACEABILITY_MATRIX.md), [revue qualité Phase 4](PHASE_4_QUALITY_REVIEW.md) et [synthèse des sprints S01–S06](PHASE_4_SPRINT_STORY_MAP.md).
- [Roadmap antérieure](../../Blueprint/Documentation/10-ROADMAP/ROADMAP.md) et [gouvernance](../../Blueprint/Documentation/10-ROADMAP/GOUVERNANCE.md).
- Dossiers de planification antérieurs : [S07](../../Blueprint/Sprints/Sprint-07/README.md), [S08](../../Blueprint/Sprints/Sprint-08/README.md), [S09](../../Blueprint/Sprints/Sprint-09/README.md), [S10](../../Blueprint/Sprints/Sprint-10/README.md), [S11](../../Blueprint/Sprints/Sprint-11/README.md) et [S12](../../Blueprint/Sprints/Sprint-12/README.md); prompts et sous-sprints correspondants conservés comme références, non comme engagements.
- [Revue de conformité Phase 3](PHASE_3_CONFORMITY_REVIEW.md) et [playbook de vérification](PHASE_3_VERIFICATION_PLAYBOOK.md) pour les préconditions et limites de preuve.

---

**État de gouvernance après validation de la roadmap :** orientation R01–R14 acceptée pour la planification. Avant chaque sprint, compléter sa fiche de démarrage, confirmer readiness/dépendances, obtenir l’autorisation distincte requise et consigner le bilan; aucun sprint n’est actif par cette validation. La prochaine action d’exécution demeure suspendue jusqu’au feu vert correspondant.

# P15 — Architecture système de référence
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Données](DATA_MODEL.md) · [Contrats API](API_CONTRACTS.md) · [ADR](ARCHITECTURE_DECISIONS.md) · [Revue et essais](ARCHITECTURE_VALIDATION.md) · [Bilan](../00-GOVERNANCE/P15_PHASE_REPORT.md) · [Sources P15](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p15).

## 1. Décision de travail et périmètre
**DEC-19 RECOMMANDÉ :** d’abord qualifier et renforcer l’existant ; si insuffisant, étudier une architecture modulaire à IdP standard et, pour une application web compatible, un BFF et une session RP côté serveur, reliés par OIDC Code + PKCE S256 conditionnel. Séparer source d’identité, authentification, session, autorisation métier et suivi de retrait ; vérifier chaque cible, jamais déduire la révocation globale d’un succès API. Ce n’est ni une stack ni un déploiement choisis ; déployer un nouveau composant seulement si les bénéfices dépassent les coûts et si les portes de sécurité sont franchies.

Hypothèses : une organisation et une application interne intégrable à étudier, aucune application ou autorité réelle vérifiée. Aucun domaine, fournisseur, nombre d’utilisateurs, budget, technique, disponibilité, propriété légale ou rôle réel attribué. Le directeur prévoit la gestion de l’hébergement et de son coût ; opérateur, client et tiers restent à contractualiser. MVP exclut par défaut plateforme multi-clients, bus obligatoire, SCIM automatique, SAML ou interface d’administration complète ; ces options sont conditionnelles. EM AUTH ne remplace ni autorisations métier, chiffrement applicatif, sauvegardes ni DLP du client. Liens : [P07](../02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md), [P09](../03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md), [P10](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_MODELS.md), [P11](../03-TECHNOLOGY-RESEARCH/STACK_AND_COST.md), [P13](../04-PRODUCT-SPECIFICATION/REQUIREMENTS.md), [P14](../05-UX-UI/UX_SPECIFICATION.md).

## 2. Vue de contexte et frontières de confiance
```text
  Source autoritative client [T1] --ordre mandaté--> Gestion des identités [T2]
          |                                             | état/facteur
          |                            +----------------v------------------+
          |                            | IdP / AS [T2 ou fournisseur T3] |
          |                            +-------------+---------------------+
          |                           HTTPS nav /     | code, jetons / état
  Utilisateur [T0] --HTTPS--> UI / BFF-RP [T2] <----+  (si OIDC retenu)
                                   | contrôle session + autorisation
                                   v
                         Application / API métier [T1 ou T2]
                           |      ^ politique et ressources client
                           |      +---- serveur de ressource applique contrôle
                           v
        Gestion des opérations [T2] --adaptateurs contrôlés--> cibles IdP/RP/API
                 | audit expurgé                         | statut et vérification
                 v                                       v
        Journal restreint / sauvegarde             Suivi par cible + escalade
```
T0 navigateur non fiable ; T1 ressources client et source sous autorité à qualifier ; T2 composant logique EM ou client suivant contrat ; T3 tiers éventuel. Ce schéma n’implique ni réseau unique, ni produit tiers, ni propriété d’infrastructure. Aucun des liens n’est automatiquement fiable parce qu’interne : authentification mutuelle ou autre mécanisme qualifié pour machine-machine selon risque ; HTTPS/TLS, validation certificats, contrôle d’identité et droits à chaque frontière. Communications externes, clés, secrets, DNS, zones et localisations à inventorier.

| Composant logique | Rôle et frontière | Ne garantit pas / propriétaire à déterminer |
|---|---|---|
| Source client | Publie état et identifiant d’origine après mandat ; qualité et ordre évalués. | Ne prouve pas seule l’identité humaine ; source indisponible n’autorise pas création. |
| IdP / AS | Authentification et moyens, politique MFA, jetons ou assertions selon profil. | Ne décide pas automatiquement des droits métier ou de l’effet d’un retrait sur RP/API. |
| BFF / RP | Client confidentiel si éligible, transaction, session côté serveur, anti-CSRF et contrôle de sortie. | Ne rend pas XSS inoffensif ; le navigateur peut accomplir des actions au nom de la victime. |
| Application / ressource | Contrôle à chaque requête droits métier, objets, propriétés et portée ; inventaire routes directes. | Ne délègue pas entièrement ses décisions à la présence d’un jeton. |
| Service d’opérations | Autorisation, approbations, coordination, états par cible et réconciliation. Peut être manuel contrôlé. | Ne prétend pas obtenir un effet dans une cible qui ne l’a pas confirmé. |
| Stockage, journaux, secrets | Conservation minimale, contrôle d’accès distinct, sauvegarde et restauration. | Aucune rétention, résidence, clé ou solution donnée comme acquise. |

## 3. Alternatives, invalidation et coût relatif
| Option | Sécurité / intégration | Coûts complets et critères d’invalidation |
|---|---|---|
| A — Renforcer l’existant | Moins de nouveaux composants si contrôle, MFA, retrait et preuve sont déjà possibles ; explorer en premier. | Audit, licences, changements RP, exploitation, support, migration. Invalider pour le cas si une voie directe ne peut être fermée ou un contrôle essentiel ne peut être satisfait. |
| B — IdP standard + RP/BFF | Identité centralisée ; jetons gardés côté serveur si architecture choisie. Risques session, CSRF, dépendance IdP et intégration. | BFF, exploitation et maintenance, configuration, compétences, stockage, tests et formation. Invalider si application incompatible, IdP ne permet pas MFA / preuve de fraîcheur / reprise, ou coûts non soutenables. |
| C — Passerelle devant application | Moins de modification apparente mais chemins contournables, confiance aux en-têtes et autorisations métier restent à traiter. | Réseau, maintenance, cartographie de routes, sécurité API et tests de contournement. Invalider sans fermeture de tous accès directs, stripping d’en-têtes, identité attestée et autorisations effectives. |
| D — Client navigateur sans BFF | Moins de serveur spécifique mais exposition accrue des jetons à l’environnement navigateur ; considérer uniquement si contrôles et risques qualifiés P07/P09. | Coût de développement sécurisé, gestion de jetons et réponse incident ; invalider si risque d’exposition ou révocation ne répond pas aux critères. |
| E — Hébergé / SaaS / hybride | Peut réduire certaines tâches locales mais ajoute dépendance fournisseur, sous-traitance et transferts. | Abonnements, réseau, support, sortie et coûts client ; invalider si sécurité, obligations, localisation ou réversibilité non démontrées. |

Aucune option n’a de score probant faute d’inventaire. Renseigner C01–C17 du [TCO P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md) sur mêmes fonctions, horizon et niveau de service. Aucun montant, disponibilité, coût unitaire ou gain prétendu. Sécurité essentielle non différée. Une procédure manuelle n’est acceptable que mandatée, reproductible, protégée et mesurée ; automatisation différable seulement si résultat reste conforme.

## 4. Flux de référence et garanties
### F01 — Connexion web conditionnelle OIDC
1. Navigateur demande accès au RP ; si absence de session, BFF crée transaction à durée limitée, état aléatoire et `nonce` lié, `code_verifier` secret et challenge S256 ; redirige vers l’IdP autorisé.
2. L’IdP authentifie avec la méthode autorisée ; le BFF reçoit le code via URI précisément enregistrée, vérifie liaison transaction / état et émetteur approprié, usage unique et absence de rejeu ; échange code par canal serveur authentifié avec verifier.
3. Le client valide ID token selon profil OIDC : émetteur exact et de confiance, signature/algorithmes, audience/client et `azp` si applicable, expiration, nonce si envoyé, et preuve `auth_time`/`acr` selon politique convenue. L’identité est `(issuer, subject)` ; e-mail n’est pas clé unique. Erreur = aucune session.
4. BFF régénère identifiant de session, stocke jetons nécessaires côté serveur chiffrés/protégés selon analyse, renvoie cookie sécurisé HttpOnly, Secure, SameSite adapté au flux ; anti-CSRF effectif. Autorisation métier toujours à la ressource. Le client ne transmet pas l’ID token comme access token à l’API. Voir [INT09](../03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md).

Les mécanismes de `state`, nonce et PKCE sont liés à la transaction et à la session ; pas de redirection ouverte, mélange d’émetteurs, grant mot de passe ou implicit par défaut [P15-S01, S02]. Les exigences SAML se traitent séparément si ce protocole est choisi : profil P09, signature, destinataire, audience, replay et confiance explicites, aucun champ OIDC n’y est transposé mécaniquement.

### F02 — Contrôle de ressource
À chaque accès : établir principal et éventuel client machine ; vérifier token destiné à la ressource, émetteur, signature/algorithme ou introspection autorisée, durée et portée selon le profil ; vérifier statut à jour si exigé ; autoriser **fonction + objet + propriétés** en contexte client, rôle et cible. Décision indéterminée ou état requis indisponible = refus pour action sensible ; ne pas exposer objets étrangers. Validation locale d’un JWT signé n’établit pas qu’il n’a pas été révoqué : introspection, état serveur ou stratégie démontrée requis si le délai de retrait l’impose. Limites et cache qualifiés par cible.

### F03 — Enrôlement, changement et reprise
Source client autorisée émet demande, rapprochement sur identifiant stable et preuve adaptée ; collision mise en attente. Un approbateur mandaté distinct intervient pour reprise sensible ; le connecteur IdP exécute et confirme l’enrôlement, notifie par canal de confiance et enregistre résultat minimal. Aucune image de pièce ou secret dans l’API de coordination ; P06 reste autorité sur preuve, perte et réinitialisation. Notification non confirmée entraîne escalade, pas dissimulation.

### F04 — Retrait et fin de session
Ordre authentifié et mandaté + cible et inventaire figé/versionné → suspension des nouvelles connexions → révocation session RP et jetons selon capacités → retrait des droits côté ressource → **vérification du refus** sur chaque cible incluse. Les actions sont suivies séparément, avec horodatage, portée et preuves expurgées ; statut global confirmé seulement lorsque chaque cible applicable est vérifiée. `HTTP 200` RFC 7009 peut signifier jeton invalide ; il ne prouve pas fin de toutes sessions ni propagation [P15-S05]. Si cible inaccessible ou impossible à observer : INCONNU, escalade et contrôle compensatoire autorisé ; seuils par cible à convenir, départ de mesure : ordre autorisé P13.

### F05 — Coupure et état d’opération
Une soumission sensible non confirmée peut avoir été traitée. Répondre 202 seulement après persistance durable de l’opération selon contrat : c’est une acceptation, pas un effet ; consulter l’état autorisé, jamais annoncer réussite depuis l’interface. Si réponse perdue, utiliser identifiant connu ou recherche autorisée / support ; aucune réémission automatique côté navigateur. [Contrat de déduplication](API_CONTRACTS.md#5-dédoublonnage-et-pannes) pour une éventuelle API ne garantit pas l’unicité d’un effet distant. Adapter la réconciliation aux capacités de chaque cible ; si état distant non vérifiable, INCONNU et escalade.

## 5. Protection et exploitation
- Inventaire routes, ports, protocoles et versions ; API et administration protégées, pas de confiance implicite aux en-têtes de navigateur ; passerelle éventuelle supprime en-têtes d’identité entrants et établit un canal authentifié vers RP. Pas d’accès direct non contrôlé.
- Sessions serveur : limites d’inactivité, absolue et fraîcheur séparées ; régénération contre fixation ; logout RP invalide serveur, protège CSRF, puis vérification ; aucune promesse de déconnexion d’autres RP ou IdP. Les accès d’urgence distincts sont cadrés par P06 et P10.
- Clés et secrets : inventaire propriétaire, accès minimal, stockage séparé des configurations, rotation/révocation, sauvegarde de clés et procédure de fuite ; aucun mot de passe, token, OTP, cookie, code de récupération, verifier ou assertion dans audit/URL/support. Un callback OIDC peut contenir un code dans l’URL : empêcher capture et conservation côté proxy, journaux et référent, retour à URL propre. Aucun placement volontaire de jeton d’accès dans URL.
- SSRF : endpoints tiers enregistrés administrativement et approuvés, validation URI/DNS et redirections, interdiction destinations internes non prévues et contrôle egress ; ne jamais suivre des URLs de configuration client librement. Limites de taille, débit et coûts, alertes et protection contre déni ; CORS restrictif si nécessaire ; validation des contenus et dépendances tierces.
- Journal minimal restreint et protégé, synchronisation horaire et détection de perte, pas d’invention de rétention. Sauvegarde isolée et chiffrée, restauration testée en environnement autorisé ; **réconciliation des changements postérieurs**, révoqués et sessions avant réouverture, sinon rester fermé. SLO/RTO/RPO non déterminés, pas de promesse hors ligne.
- Isolation d’une organisation logique dans le cas de référence ; si plusieurs organisations, partition et contrôle à toutes les couches, y compris cache, journaux, export et sauvegarde, tests croisés et choix d’isolement distinct ; une simple colonne `organization_id` ne démontre pas isolation.

## 6. Responsabilités candidates, non contractées
| Activité | Responsable candidat / preuve à convenir | Dépendance / échec |
|---|---|---|
| Autorité de l’identité, mandat et approbation | Organisation cliente ; nomination, qualité source, délégations. | Absence = mise en attente, pas création ni reprise sensible. |
| Authentification et preuve fraîche | Propriétaire IdP et intégrateur ; configuration, version et preuve. | Indisponible = pas d’action sensible. |
| Droits métier et chemins directs | Propriétaire application ; inventaire, contrôles serveur, vérification. | Route non maîtrisée = périmètre non protégé. |
| Coordonnateur, suivi de retrait et support | Opérateur contracté avec client ; accès, relais et escalade. | Cible non observée = INCONNU ; pas de succès global. |
| Infrastructure et coûts | Directeur prévoit gestion hébergement et coût ; opérateur concret non désigné. | Budget, sauvegarde, support, mesures et mandat nécessaires. |
| Traitement, localisation, sous-traitants | À établir avec responsable de traitement et conseil P03. | Aucun traitement réel non autorisé ; ne pas déduire légalité d’un choix technique. |

## 7. Critères de décision et suite
Avant pilote : profils réels inventoriés, autorités et contrats, examen de sécurité et menace révisés, preuve positive et négative interopérabilité, essais de retrait par cible, reprise, accessibilité et réconciliation, risques résiduels acceptés, budget et traitement conformes. [Plan P15](ARCHITECTURE_VALIDATION.md) et [36 exigences P13](../04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md). L’inconnu interdit d’affirmer validation ; il ne bloque pas la recherche P16–P18. Aucun code applicatif, PoC, simulation, requête fournisseur ou test réel n’a été effectué en P15.

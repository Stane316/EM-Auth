# P04 — Modèle de menaces et frontières de confiance
**Version :** 0.1 | **Statut :** RESEARCH | **Date :** 28-10-2026  
**Scénario :** PME/entreprise intermédiaire, une application web interne et une fonction d'identité intégrable, hypothèses P02/DEC-06 et P03/DEC-07. [P02](../01-DISCOVERY/MARKET_AND_USE_CASES.md) · [Données et flux juridiques](../01-DISCOVERY/PROCESSING_REGISTER.md) · [Sources S01–S10](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p04) · [Plan d'essais](THREAT_TEST_PLAN.md) · [Bilan P04](../00-GOVERNANCE/P04_PHASE_REPORT.md).

**Statut des preuves :** DFD conceptuel, scénarios et contrôles proposés ; aucune architecture, configuration, compatibilité ou protection n'est vérifiée. Aucun système client ni test d'intrusion consulté ou exécuté. Aucun score ne prétend mesurer une probabilité réelle. Une revue humaine et une actualisation sur le système réel sont nécessaires avant mise en service.

## 1. Objet, exclusions et hypothèses réfutables
Objectif : identifier comment les frontières peuvent être franchies, définir des contrôles et des essais discriminants, sans présupposer un fournisseur ou un protocole. Couvre connexion, administration, comptes/facteurs, récupération, sessions, échanges d'intégration, logs, support, disponibilité et données de sauvegarde. SAML/OIDC, multi-tenant et connexions amont sont **conditionnels**, pas des choix. Les autorisations métier restent de la responsabilité de l'application ; l'identité centrale ne remplace ni sécurité du poste, chiffrement, sauvegarde, DLP ou autorisation métier.

| Hypothèse | Conséquence de travail | Réfutation / action |
|---|---|---|
| H01 Une application web peut déléguer et fermer ses accès alternatifs | DFD d'un parcours unique | Application non intégrable ou accès direct incontrôlable → étudier l'existant, arrêter le scénario ou réviser l'intégration ; aucun contournement promis. |
| H02 Employés, administrateurs et support sont distincts et comptes nominatifs | Privilèges séparés et audit | Comptes partagés, délégations floues ou droits permanents → revoir flux, responsabilité et faisabilité. |
| H03 Le réseau et les postes ne sont pas dignes de confiance | Échanges protégés et contrôle des sessions | Malware ou appareil partagé élargit les attaques ; WebAuthn ne sécurise pas tout le poste. |
| H04 Une source d'identités et un service d'authentification existent ou seront étudiés | Flux d'annuaire et données factices | Si aucun annuaire ou délégation, revoir les éléments F04–F05 ; aucune solution imposée. |
| H05 Connectivité variable et diversité des appareils sont des contraintes à évaluer | Gestion explicite des pannes et UX | Absence de mesures ou d'appareils disponibles : ne pas déclarer compatibilité/offline. |
| H06 Architecture, criticité, effectifs et seuils sont inconnus | Priorités qualitatives prudentes | Dès que client et impacts sont connus, réévaluer risques, scénarios et budgets. |

## 2. Actifs, adversaires et limites
| ID | Actif / propriété | Pourquoi / conséquence si compromis |
|---|---|---|
| A01 | Identités, attributs et appartenance | mauvaise attribution ou exposition de données personnelles. |
| A02 | Facteurs, secrets, clés de signature/chiffrement, comptes de service | prise de compte, émission d'identités ou accès massifs. |
| A03 | Sessions, cookies, codes, jetons d'accès/renouvellement | reprise de session même après MFA. |
| A04 | Politiques MFA, configuration des clients, redirections et administration | contournement, fausse fédération ou élévation. |
| A05 | Accès métier et données de l'application | opération non autorisée malgré authentification correcte. |
| A06 | Journaux, alertes, traces et preuves | fuite, effacement et réponse aux incidents compromise. |
| A07 | Disponibilité du service, DNS, réseau, stockage, sauvegardes | interruption d'accès et reprise non garantie. |
| A08 | Poste, navigateur, domaine, TLS et outils de livraison | phishing, scripts malveillants et falsification. |

**Adversaires considérés :** externe sans compte ; voleur de mots de passe/sessions et acteur AiTM ; utilisateur légitime abusif ; administrateur ou agent support compromis/malveillant ; fournisseur ou chaîne logicielle compromis ; utilisateur d'un poste partagé ; attaquant qui provoque pannes ou saturation. Les pannes et erreurs de configuration sont aussi prises en compte. Pas de présupposé sur leur fréquence locale.

## 3. DFD de référence et frontières
Légende : `[acteur]`, `(processus)`, `{stockage}` ; `|Bxx|` changement de domaine de confiance. Les identifiants de flux ci-dessous sont **DF01–DF12**, distincts des flux juridiques F01–F07 de P03.

```text
[U utilisateur / navigateur / appareil]
   |B01| DF01 accès / authentification
   v
(P1 application métier) <--- |B02| DF02 identité fédérée ---> (P2 service identité)
   | DF03 autorisation métier / session                           | 
   v                                                             |B03| DF04
{D1 données métier}                                         {D2 comptes, facteurs,
                                                             sessions, configuration}
[Admin client] --|B04| DF05 administration---------------------> P2
[Support autorisé] --|B04| DF06 support limité----------------> P2 / P1
[Source d'identité client, si présente] --|B05| DF07----------> P2
P2 --|B06| DF08 notification facultative--> [prestataire e-mail/SMS]
P1/P2 --|B06| DF09 événements-------------> {D3 journaux / supervision}
P1/P2/D2 --|B06| DF10 sauvegardes---------> {D4 sauvegardes / restauration}
[Exploitant / pipeline] --|B07| DF11 déploiement / secrets ---> P1 / P2
[DNS / fournisseur réseau] --|B08| DF12 domaine, résolution et connectivité --> U/P1/P2
```
DF02 représente un échange logique, possiblement via le navigateur et/ou serveur ; aucun jeton ni protocole n'est imposé. Les bases, opérateurs et connexions peuvent être fusionnés ou éclatés. Ce diagramme ne prouve aucune frontière technique déployée.

| Frontière | Données / entrée | Confiance supposée et vérification |
|---|---|---|
| B01 poste/réseau ↔ application et service d'identité | authentifiants, cookie, code ; navigateur potentiellement compromis | HTTPS vérifié, origine, session et protection des secrets ; poste partagé et phishing à tester. |
| B02 application ↔ identité | identité, assertions, codes, jetons si protocole retenu | provenance, destinataire, intégrité et liaison de requête à valider côté application ; pas d'autorisation métier implicite. |
| B03 service ↔ magasin | comptes, facteurs, configuration, sessions, clés | comptes de service minimaux, protection des données, secrets et sauvegardes ; confidentialité et intégrité. |
| B04 utilisateurs/support/admin ↔ plan de contrôle | demandes de récupération et changements de privilèges | identité forte, rôles distincts, accord d'accès, journal et revue ; un support légitime n'est pas automatiquement administrateur. |
| B05 source d'identité ↔ service | création, désactivation, appartenance | authenticité, ordre et fraîcheur ; synchronisation, collisions et retrait à vérifier. |
| B06 service ↔ tiers / stockage | notification, logs, sauvegarde et accès éventuels | droits limités, transport, protection et pays à qualifier P03 ; définir défaillance et restauration. |
| B07 pipeline/exploitation ↔ composants | artefacts, configuration, secrets et versions | authentifier, limiter et tracer modifications ; protéger dépendances et dépôts. |
| B08 DNS et accès réseau ↔ utilisateurs/services | résolution, certificats et disponibilité | contrôle du domaine, DNS, TLS, renouvellement ; certificat valide d'un faux domaine ne prouve pas légitimité. |
| B09 organisation A ↔ B, uniquement si mutualisation | identités, journaux, objets, sauvegardes et plans de contrôle | contexte organisation dérivé et contrôlé côté serveur partout ; vérifier isolation et restauration. |

## 4. Méthode et priorisation
Décomposition des actifs/flux/frontières, puis STRIDE : **S** usurpation, **T** altération, **R** répudiation, **I** divulgation, **D** indisponibilité, **E** élévation. Chaque scénario indique chemin, contrôle, test et résiduel ; plusieurs catégories peuvent s'appliquer. Priorité de recherche **P0** = compromission d'identité, privilèges, isolation ou indisponibilité structurante ; **P1** = exposition/perturbation importante selon contexte. Ce n'est ni CVSS, ni probabilité mesurée ni score de risque résiduel. Les contrôles sont des exigences candidates à traiter avant un pilote réel quand applicables, non des fonctionnalités déjà implémentées. Propriétaire des risques : **à désigner** par les organisations réelles ; aucune acceptation implicite.

## 5. Catalogue STRIDE — chemin → contrôle → essai → résiduel
| ID / priorité | STRIDE, actif, frontière et chemin d'attaque | Contrôles candidats | Test / résiduel même après contrôle |
|---|---|---|---|
| TH01 P0 | S/I, A02–03, B01 : phishing AiTM relaie mot de passe et OTP, obtient une session. | Favoriser MFA résistant au phishing pour accès privilégiés et sensibles ; WebAuthn correctement lié à l'origine, contrôle des parcours de secours et gestion de session. | VT01 : faux domaine et vraie origine ; OTP reste relayable ; session ou poste compromis restent à risque. |
| TH02 P0 | S/E, A02/A04, B04 : fraude à la récupération ou enrôlement d'un facteur après usurpation du support. | Identité vérifiée sur canal indépendant, double contrôle proportionné pour privilèges, notification, délai/revue selon contexte ; retrait anciens facteurs et sessions selon politique. | VT02 : demande non prouvée refusée, lien/facteur rejoué refusé ; collusion et preuve d'identité imparfaite subsistent. |
| TH03 P0 | S/I, A03, B01–B02 : vol d'un cookie/jeton par poste, XSS, support ou journal ; réutilisation après MFA. | Sessions côté serveur si faisable, cookies Secure/HttpOnly/SameSite adaptés, prévention XSS/CSRF, durées et révocation testées ; ne pas consigner les secrets. | VT03 : rejeu après sortie, désactivation et expiration ; un jeton bearer encore valide ou endpoint compromis demeure réutilisable. |
| TH04 P0 | S/E, A04/A05, B02 : chemin direct, compte local, proxy ou API contourne l'authentification et la MFA. | Inventaire de tous chemins ; accès direct interdit ou exception documentée et aussi protégée ; tests applicatifs. | VT04 : URL directe, API et compte local ne contournent pas la politique ; spécificités héritées peuvent invalider le scénario. |
| TH05 P0 | S/T/E, A03/A04, B02 : si OIDC, mauvais redirect, code injecté, émetteur/audience invalide. | Code + PKCE, redirections exactes, liaison CSRF/nonce selon flux, validation issuer, audience, signature et temps ; usage de bibliothèque éprouvée. | VT05 : variations négatives et rejeu refusés ; sécurité dépend de configuration et implémentation. |
| TH06 P0 | S/T/E, A03/A04, B02 : si SAML, assertion altérée, émetteur/destinataire incorrect ou rejeu. | Profil SAML sûr : valider signature sur l'élément effectivement consommé, émetteur, audience, destinataire, période et identifiant anti-rejeu ; lier la réponse à la demande lorsque applicable. | VT06 : assertion modifiée, rejouée, mauvais destinataire et enveloppement rejetés ; profil à déterminer selon produit. |
| TH07 P0 | E/T, A04/A05, B04 : compte privilégié compromis ou politique MFA modifiée. | MFA résistante au phishing, moindre privilège, comptes nominatifs, séparation admin, approbation changements sensibles et traçabilité. | VT07 : compte ordinaire ne peut s'élever ; action sensible génère preuve ; administrateur compromis peut conserver un large pouvoir. |
| TH08 P0 | I/E, A01/A05/A06, B09 conditionnelle : utilisateur A modifie contexte ou objet pour accéder à B. | Contexte serveur, contrôle objet et opérations, isolation des magasins/logs et clés selon modèle ; tests de restauration. | VT08 : lecture, modification, export, logs et sauvegarde inter-organisations refusés ; applicable seulement si mutualisé. |
| TH09 P0 | E/S, A01/A05, B05 : compte supprimé reste actif ou synchronisation restaure rôle retiré. | Autorité d'identité claire, opérations idempotentes, suppression/désactivation, contrôle séquence ; invalider sessions et autorisations selon délai convenu. | VT09 : désactivation, modification rôle et événements retardés ; jetons déjà émis et sessions applicatives peuvent persister jusqu'à borne mesurée. |
| TH10 P0 | D, A07, B01/B06/B08 : saturation, panne IdP, DNS, e-mail ou connectivité. | Limites multi-dimensions, capacité, supervision, stratégie de panne et procédures de reprise ; refuser nouvelle authentification si identité invérifiable. | VT10 : panne injectée et charge autorisée ; indisponibilité résiduelle, aucune garantie de connexion hors ligne. |
| TH11 P0 | D/S, A01/A07, B01 : verrouillage déclenché contre d'autres comptes ; password spraying et énumération. | Limitation par compte et source, délais graduels, réponses génériques, protection anti-automatisation et voie de reprise sécurisée ; pas de seuil inventé. | VT11 : simulation faible volume ; pas d'énumération évidente ni verrouillage permanent attaquable ; arbitrage faux positifs/accessibilité. |
| TH12 P0 | I/E, A02/A04, B03/B07 : fuite de clés, secrets de client ou configuration CI/CD. | Coffre/gestion de secrets, droits minimaux, rotation/révocation documentée, séparation environnements et contrôle des artefacts. | VT12 : recherche de secrets synthétiques, accès non autorisé, rotation ; un opérateur ou système de secrets compromis reste critique. |
| TH13 P1 | R/I/T, A06, B06 : logs contenant jetons ou altérés pour masquer actions. | Événements utiles, minimisation avant émission, contrôle d'accès, protection intégrité et alerte sur rupture ; P03 pour durées. | VT13 : tester entrées hostiles, secrets et suppression ; journaux seuls ne démontrent pas non-répudiation. |
| TH14 P0 | I/E, A03/A05, B01 : session oubliée sur poste partagé, compte suivant hérite des droits. | Comptes individuels, session éphémère et expiration configurées, déconnexion serveur/application, réauthentification sensible ; formation et interface claire. | VT14 : changement d'utilisateur/navigateur et retour arrière ; malware ou authentificateur partagé restent possibles. |
| TH15 P0 | T/I/D, A07/A02, B06 : sauvegarde volée, chiffrée ou restauration remet droits et clés révoqués. | Sauvegarde protégée, accès isolé, protection des clés, reprise avec réconciliation comptes et révocations ; test de restauration. | VT15 : restauration isolée et contrôle d'identité ; protection et RTO/RPO inconnus jusqu'aux mesures. |
| TH16 P0 | S/T, A08/A02, B08 : domaine, DNS ou certificat compromis, fausse page ou perte d'accès. | Administrer domaine/DNS à privilèges minimaux et MFA, protéger changements, surveiller certificats et renouvellement. | VT16 : simulation de changement et certificat expiré en environnement isolé ; si domaine ou poste compromis, risque systémique persiste. |
| TH17 P0 | E/T/I, A02/A04/A08, B07 : dépendance, image ou compte de déploiement compromis introduit code malveillant. | Provenance et intégrité, mises à jour, séparation de droits, revue et inventaire composants ; procédure d'urgence. | VT17 : artefact altéré non déployé, permissions non autorisées refusées ; dépendance de confiance ne disparaît pas. |
| TH18 P1 | S/E/I, A01/A02, B04/B06 : aide ou fournisseur distant abuse de ses droits ou de ses accès. | Accès autorisé nominatif, temporaire et ciblé, journal, contrat et vérification de pays ; revue et retrait. | VT18 : accès expiré ou hors périmètre refusé et tracé ; opérateur disposant de droits peut agir malicieusement durant la fenêtre. |
| TH19 P0 | E/I, A05, B02/B03 : utilisateur authentifié accède à une fonction ou objet métier hors droits. | Autorisation côté application sur chaque action et objet, refus par défaut, séparation des rôles ; identité ≠ permission. | VT19 : compte valide non autorisé refuse lecture/modification API et interface ; logique métier réelle à analyser. |
| TH20 P1 | T/D, A06/A07, B06 : panne de journalisation ou disque plein bloque service ou efface preuves. | Tampon borné, surveillance capacité, politique de panne explicite par opération, protection contre injection et analyse des pertes. | VT20 : log indisponible/plein ; décider pour chaque action si arrêt sécurisé ou poursuite contrôlée, sans supposer zéro perte. |

### Chaînes d'attaque à traiter de bout en bout
1. **AiTM → session :** lien frauduleux → OTP relayé → session volée → API. Une MFA OTP limite le simple vol de mot de passe mais n'est pas résistante à l'AiTM ; WebAuthn valide réduit le phishing de l'authentification sans empêcher vol de session, malware ou récupération faible (TH01–03).
2. **Support → facteur → privilège :** usurpation support → récupération → ajout d'un facteur → modification politique → persistance. La récupération doit être analysée avec la même rigueur que le chemin normal (TH02/07/18).
3. **Départ employé → session persistante :** événement de départ → annuaire → identité → application → jeton/session existante. Mesurer chaque propagation, y compris cache et API : l'invalidation IdP seule ne garantit pas celle d'un jeton autonome déjà émis (TH09).
4. **Panne → contournement :** identité inaccessible → administrateur active un compte local ou support retire MFA. Prévoir stratégie de continuité avec privilèges limités, autorisation et audit ; ne pas transformer panne en accès ouvert (TH04/10).

## 6. Comparaison de solutions et conditions d'invalidation
| Arbitrage | Option, bénéfice et limites | Coût complet / condition d'invalidation |
|---|---|---|
| Authentification | WebAuthn/passkey bien configuré : résistance au phishing au moment de l'authentification ; compatibilité, politique de synchronisation, authentificateurs perdus et poste partagé à examiner. OTP/push : plus accessible sur certains appareils mais non résistant au relais AiTM ; push fatigue et SIM swap selon mécanisme. | Coût appareils/clés de secours, onboarding, assistance et remplacement à évaluer. Une voie OTP ou récupération faible peut annuler l'objectif de résistance de bout en bout ; ne pas la présenter comme équivalente. |
| Sessions / révocation | Session côté serveur et invalidation centrale : maîtrise possible mais état et disponibilité à opérer. Jeton autonome court : vérification distribuée, mais validité possible jusqu'à expiration ; introspection/liste de révocation ou contrôle serveur ajoute dépendance. | Mesurer délai par application, API et caches ; si délai requis non atteignable, changer conception ou refuser le cas. Aucun objectif chiffré présumé. |
| Disponibilité | Refus d'accès lors d'échec de vérification protège confidentialité mais interrompt travail ; accès d'urgence restreint possible seulement si inventorié, approuvé, authentifié fortement, audité et régulièrement testé. | Frais et contraintes de secours, supervision et reprise. Invalider si la voie d'urgence contourne silencieusement MFA ou autorisations ; ne pas promettre accès hors ligne. |
| Déploiement | Existant natif comme baseline ; dédié : séparation et exploitation à vérifier ; mutualisé : B09, rayon d'impact et support à démontrer. | Comparer exploitation, licences, preuves d'isolation, restauration, capacité, formation et réversibilité ; absence d'isolation prouvée invalide le mutualisé. |
| Intégration navigateur | Si OAuth navigateur pertinent : backend intermédiaire peut réduire exposition directe de jetons au JavaScript, mais ajoute serveur, cookies/CSRF et exploitation ; client navigateur direct a d'autres contraintes de stockage et XSS. | RFC 10017 cible applications navigateur agissant comme client OAuth, et non toute app utilisant uniquement OIDC ; aucun choix architecture/protocole. Invalider si contrôles réels insuffisants. |

## 7. Exigences candidates et décisions de sécurité
**SEC-P04-01** Authentification et récupération : aucune entrée non documentée ne contourne les protections imposées ; utilisateurs privilégiés protégés contre phishing par méthode vérifiée ; authentificateurs de secours et vérification d'identité explicitement proportionnés. **SEC-P04-02** Toute application applique ses autorisations métier côté serveur. **SEC-P04-03** Sessions et jetons ont une fin, révocation et propagation observables ; pas d'affirmation d'effet instantané sans mesure. **SEC-P04-04** Plans de contrôle et supports sont séparés et audités. **SEC-P04-05** Les frontières de données, clés, logs et sauvegardes sont protégées. **SEC-P04-06** Défaut sécurisé, résilience et reprise sont testés. **SEC-P04-07** Si mutualisé, isolation sur chaque interface et donnée dérivée démontrée. **SEC-P04-08** Si fédération, profils et validations négatives spécifiques sont testés. Détail et critères [VT01–VT20](THREAT_TEST_PLAN.md).

**Recommandation DEC-08 :** privilégier une approche par parcours complet, avec résistance au phishing pour les accès privilégiés, récupération robuste, contrôles applicatifs et vérification de révocation ; étudier l'existant et ne pas choisir d'IdP. C'est une référence de recherche, non une décision approuvée, ni une certification NIST. Les textes NIST/CISA sont recommandations techniques américaines, pas obligations béninoises automatiques ; formalités P03 distinctes.

## 8. Prochaines étapes et déclencheurs de révision
Réviser après inventaire des flux réels, application/protocoles, utilisateurs, hébergement, contrats/support, facteurs, coûts et criticité ; en cas de changement d'architecture, incident, nouvelle dépendance ou transfert. Atelier pluridisciplinaire avec propriétaire métier, sécurité, application, exploitation, support et juridique à organiser quand acteurs connus. P05–P07 détaillent MFA, récupération, sessions et révocation ; P08–P11 vérifient architecture, intégration et opérations ; P13–P17 convertissent contrôles en tests et procédures. Aucun score résiduel définitif ni risque accepté à ce stade.

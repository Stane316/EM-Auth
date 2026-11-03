# P06 — Identités, cycle de vie, récupération et support
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
Dépendances : [P02 scénario](../01-DISCOVERY/MARKET_AND_USE_CASES.md) · [P03 données](../01-DISCOVERY/LEGAL_ASSESSMENT.md) · [P04 menaces](THREAT_MODEL.md) · [P05 authentification](AUTHENTICATION_METHODS.md) · [exercices P06](IDENTITY_RECOVERY_EXERCISES.md) · [sources C06-01–C06-09](../00-GOVERNANCE/SOURCE_REGISTER.md#sources-de-recherche-p06) · [bilan](../00-GOVERNANCE/P06_PHASE_REPORT.md).

**Cadre :** spécification candidate pour une organisation cliente hypothétique et une application intégrable, sans présumer RH, annuaire, prestataires, pays, agents ou service support existants. Aucun client, source d'identité, preuve, agent, SLA ou niveau d'assurance n'a été confirmé. Aucun entretien, exercice ou test effectué ; pas de preuve de conformité ou avis juridique. Il s'agit d'une procédure de conception à adapter, non d'une autorisation de traiter des données réelles. Avant pilote : propriétaire client et procédures approuvés, autorisations d'accès et portes P03 satisfaites. Cela ne bloque pas la recherche.

## 1. Hypothèses, finalité et limites
Le client décide qui doit accéder et à quelles fonctions ; l'exploitant d'identité assure les opérations confiées, l'application applique ses autorisations métier. Une identité source peut être un registre client contrôlé ou annuaire existant ; **aucune source n'est encore qualifiée**. Les utilisateurs, administrateurs et support sont nominatifs même sur poste partagé. Les comptes techniques et d'urgence ont un cycle distinct. La désactivation IdP ne prouve pas la clôture des sessions applicatives ni révocation immédiate des jetons (P07).

**Vocabulaire :** identité de compte ≠ preuve de personne physique ≠ droit d'accès ≠ authentificateur. NIST 800-63A distingue résolution (identifier sans collision), validation (vérifier exactitude/authenticité) et vérification (lier demandeur et identité). Un e-mail reçu, une fiche RH ou l'assertion d'un responsable ne prouve pas automatiquement ces trois étapes, ni un niveau IAL. NIST/OWASP/CISA sont références techniques, pas des obligations béninoises automatiques et aucune conformité IAL/AAL n'est revendiquée. Selon P03, conserver un minimum, pas de NPI, copie de pièce, vidéo, biométrie ou transfert par défaut ; qualifier les traitements, base, rôle et autorisation nécessaires avant données réelles.

## 2. Rôles et séparation des responsabilités
Les rôles ci-dessous sont **fonctions hypothétiques**, non affectations réelles. Avant pilote, nommer personnes et remplaçants, habilitations, canaux et contrat ; une même personne ne doit pas initier et approuver une opération exigeant deux personnes indépendantes. Un simple clic supplémentaire par la même personne n'est pas un double contrôle.

| Rôle | Responsabilité candidate | Limites et preuve |
|---|---|---|
| Propriétaire client du processus identité | Désigne source, règles d'éligibilité, preuve, seuils, responsables et procédures ; approuve pilote | Pas de délégation implicite à EM ; nom, remplaçant et approbation avant pilote. |
| Source autorisée / référent organisation | Atteste statut et changements autorisés, apporte une référence source stable | N'est pas nécessairement autorité légale ou preuve de personne ; contrôler origine et fraîcheur. |
| Propriétaire métier / approbateur d'habilitations | Approuve rôle métier, durée et accès demandés | N'accorde pas par défaut privilège d'administration système. |
| Opérateur identité | Exécute création, suspension et changements après preuves ; contrôle synchronisation | Pas d'auto-approbation sensible ni accès illimité ; actions nominatives journalisées. |
| Agent support niveau 1 | Ouvre dossier, authentifie selon procédure, informe et escalade | Ne demande jamais mot de passe, OTP, PIN, graine ni code de récupération ; pas de réinitialisation à lui seul pour cas sensible. |
| Vérificateur / second approbateur indépendant | Vérifie pièces minimales / demande et autorise les actions à haut risque | Compte distinct, identité et habilitation vérifiées, pas de confirmation sur canal fourni par demandeur. |
| Exploitant EM ou tiers, si mandaté | Exécute tâches et accès documentés, conserve preuves minimales | Instructions, rôle juridique, accès limité et pays définis ; ne remplace pas le responsable client. |
| Sécurité / réponse à incident | Qualifie suspicion, confinement, investigation et notification | Peut suspendre préventivement selon procédure ; notifications légales P03, pas de 72 h importé. |
| Personne concernée | Signale perte ou action non reconnue, gère ses authentificateurs | Voie accessible de signalement ; aucun devoir de communiquer ses secrets. |

## 3. Modèle d'état — identité, authentificateur et demande
Les états sont logiques ; implémentation et noms d'API non choisis. Les systèmes réels doivent tracer les changements et garantir l'absence de réactivation par événement ancien.

### 3.1 Identité et habilitations
`DEMANDÉ → EN_VÉRIFICATION → APPROUVÉ_NON_ACTIF → ACTIF → SUSPENDU → ACTIF ou DÉSACTIVÉ → ARCHIVÉ/SUPPRIMÉ selon décision et obligations`.

| Transition | Déclencheur / autorité | Gardes, effets et preuves |
|---|---|---|
| Demande → vérification | Besoin formulé par client autorisé | Identifiant interne stable non réutilisé, source et compte cible, rôle demandé, demandeur et contexte ; collision ou ambiguïté → enquête, aucune fusion automatique. |
| Vérification → approuvé non actif | Validation client / identité selon risque | Source et capacité du demandeur établies ; contrôles de la personne et éligibilité proportionnés, attribution approuvée ; pas de secret envoyé en clair. Un dossier incomplet ne devient pas actif. |
| Approuvé → actif | Inscription sécurisée et authentificateur initial conforme | Invitation liée à compte et finalité, courte durée/usage unique selon politique ; vérification du destinataire, facteur rattaché, rôle minimal et notification. Un lien seul ne démontre pas la personne. |
| Actif → mise à jour | Changement de poste, équipe ou contact | Source autorisée, contrôle d'approbation, suppression des anciens rôles non maintenus ; adresse de récupération modifiée séparément avec authentification renforcée et notification aux contacts préexistants lorsque disponibles. |
| Actif → suspendu | Incident, perte, congé ou suspicion | Suspension déclenchée via canal vérifié ; refuser toute nouvelle authentification/accès couvert, enclencher révocation et informer exploitant/application ; raison tracée, contestation prévue. Suspension préventive peut engendrer DoS, mécanisme de revue requis. |
| Suspendu → actif | Demande positive après résolution | Révérifier source, situation et autorisation ; vérifier facteurs, droits et sessions ; ne pas réactiver par simple réception d'un événement ancien. |
| Actif/suspendu → désactivé | Départ ou fin d'éligibilité confirmé par source | Désactiver compte, facteurs et nouvelles connexions, retirer rôles et accès applicatifs, déclencher invalidation sessions/jetons selon capacités ; tracer chaque cible et confirmer ou escalader échec. |
| Désactivé → archivé/supprimé | Fin des durées justifiées et absence de conservation nécessaire | Réconcilier données, preuves et sauvegardes ; suppression ou conservation encadrée et traçable selon P03. Pas de durée inventée. |
| Désactivé → réactivation | Nouvelle autorisation explicite et vérifiée | Requalification et nouveaux droits minimaux ; ne jamais recycler automatiquement identité, adresse ni anciens privilèges. |

**Départ :** enregistrer émission de l'ordre, réception, désactivation IdP, retrait des droits appli, invalidation des facteurs, sessions et jetons, puis contrôle de chaque cible. Mesurer `délai total = dernier accès applicable refusé − heure effective de l'ordre autorisé` et chacun des délais intermédiaires ; tenir compte des accès hors fédération, caches et jetons autonomes. Seuil à définir par le client selon criticité. Si une cible reste non confirmée : statut **EN ÉCHEC / À RÉCONCILIER**, alerte et mesure compensatoire ; aucune garantie d'instantanéité.

### 3.2 Authentificateur
`NON_ENRÔLÉ → EN_ATTENTE → ACTIF → SUSPENDU → ACTIF ou RÉVOQUÉ → REMPLACÉ`. RÉVOQUÉ ne se réactive pas silencieusement ; une nouvelle liaison suit la procédure d'ajout/reprise. L'enregistrement doit identifier compte, type, propriétés constatées, état et dates ; pas stocker secret ou QR dans journal. Perte signalée → suspension/révocation proportionnée rapidement, notifier et examiner les sessions selon risque ; si l'identité du signalant est incertaine, permettre le signalement, contenir de façon proportionnée et enquêter sans permettre l'ajout d'un nouveau facteur. Une copie synchronisée peut rester chez le fournisseur après retrait côté RP : tester le rejet par le RP, pas prétendre effacer toutes les copies.

### 3.3 Dossier de récupération
`OUVERT → QUALIFICATION → PREUVES_EN_ATTENTE → VALIDATION → EXÉCUTION → CONTRÔLE → CLOS` ; embranchements `REFUSÉ`, `SUSPENDU_SUSPICION`, `EXPIRÉ` ou `ANNULÉ`. Aucun dossier expiré/refusé ne peut exécuter une opération ; changement de compte cible, de preuve, de canal ou de demandeur **invalide la validation précédente**. Identifiant de dossier, actions, responsables et résultats sont corrélés sans secrets.

## 4. Options de source et de preuve : analyse et invalidation
| Option | Avantages / limites de sécurité | Coûts, invalidation et preuve |
|---|---|---|
| Source client existante manuelle avec double vérification | Possible pour petit pilote ; erreurs, doublons, retard et fraude interne ; fiche d'emploi ≠ identité civile vérifiée. | Exploitation et disponibilité humaines ; invalider si absence d'autorité claire, de séparation ou de canal indépendant. Vérifier échantillon fictif et réconciliation. |
| Annuaire client existant synchronisé | Réutilise cycle de vie si qualité et statut fiables ; peut propager erreurs et droits obsolètes. | Intégration, licences, surveillance et reprise ; invalider si attributs non stables, suppression non propagée ou source non qualifiée. |
| Provisionnement automatisé standardisé, par ex. SCIM si retenu | Échange structuré ; ne prouve pas autorité des données, propagation correcte ni sécurité par défaut. | Développement/configuration, service account, surveillance ; invalider si interface non supportée, droits excessifs ou événements obsolètes. RFC 7644 est un candidat, pas choix de protocole. |
| Preuve en personne auprès d'un agent autorisé | Peut renforcer liaison demandeur/compte ; dépend formation et documents ; fraude/collusion restent possibles. | Déplacements et accessibilité ; pas de copie ni biométrie par défaut ; évaluer obligations P03 avant collecte. |
| Vérification distante et rappel sur canal préétabli | Meilleure accessibilité potentielle, mais numéros et voix usurpables, compte de messagerie compromis. | Support et contrôles ; ne pas considérer un rappel, vidéo ou voix isolés comme preuve forte ; si canaux compromis ou nouveaux, escalader. |
| Codes / contacts de récupération | Disponibilité ; secret transmissible, relayable et conservation délicate ; contact peut être manipulé. | Assistance et renouvellement ; non résistant au phishing, ne pas autoriser seul pour reprendre un compte privilégié. |

**DEC-10 :** pour la recherche, privilégier la source client existante **si** elle est désignée et ses données fiables, avec gestion d'accès approuvée et contrôle humain pour opérations sensibles ; comparer manuel contrôlé et synchronisation. Aucune technologie de source, de preuve ou d'hébergement n'est choisie. Une source inexistante, inaccessible ou incapable de retraits fiables invalide l'hypothèse du pilote et impose recadrage ou alternative sûre. Les référents ne deviennent pas « autorités légales » par simple désignation.

## 5. Procédures candidates de bout en bout
### 5.1 Enrôlement initial
1. Demande initiée par autorité client habilitée, rôle et finalité clairement définis ; authentifier demandeur et approbateur, vérifier non-doublon sur identifiant stable, pas e-mail seul.
2. Déterminer preuves nécessaires pour le contexte, source et statut, résolution des collisions et canal indépendant préétabli. Si preuve de personne exigée, valider et vérifier selon politique, sans assimiler invitation e-mail à preuve ; informer et minimiser selon P03.
3. Approuver identité et droits par rôles autorisés ; compte reste inactif ou restreint à une cérémonie de liaison, **sans accès métier**.
4. Lier premier authentificateur via mécanisme validé ; empêcher réutilisation ou transfert d'invitation ; pour accès sensibles, ne pas s'appuyer seulement sur lien e-mail ou mot de passe connu. Enrôler un moyen de secours indépendant lorsque applicable.
5. Contrôler activation et droits effectifs, notifier le canal déjà établi lorsque disponible ; délivrer instructions, support accessible et signalement fraude. Enregistrer résultat, horodatage et références, non secrets. Tant qu'un garde manque : refuser activation, remédier ou annuler.

### 5.2 Ajout ou remplacement alors qu'un facteur valide subsiste
Réauthentifier récemment avec méthode adaptée à la politique du compte, pas seulement cookie ; confirmer compte et authentificateur à ajouter ; authentifier l'opérateur si intervention ; enregistrer lien à usage unique et anti-rejeu ; notifier via canal indépendant existant. Si changement de téléphone/e-mail de récupération, ne pas faire du contact nouvellement déclaré la seule preuve d'autorité. Vérifier nouveau moyen puis, si perte/compromission, retirer l'ancien et examiner sessions. Une méthode faible ajoutée à un compte privilégié annule l'objectif de résistance au phishing, même si le facteur principal est fort.

### 5.3 Perte de tous les facteurs — protocole assisté
**R0 Réception :** créer demande sans divulguer existence du compte ; relever uniquement coordonnées de rappel déjà connues par la source, pas celles suggérées par appelant. Informer sur déroulement et possibilité de contestation ; ne demander ni PIN, code, mot de passe ni QR.

**R1 Qualification :** identifier précisément compte cible et niveau de privilège, cause, facteurs perdus et risque de compromission ; geler changements non nécessaires et permettre signalement de fraude. Si identité insuffisamment établie, suspendre préventivement selon risques sans octroyer de nouvel accès ; escalader si source/contact indisponible.

**R2 Preuves indépendantes :** combiner une confirmation d'éligibilité auprès de la source client **sur canal repris d'un registre approuvé préexistant**, et une vérification du lien réel entre demandeur et compte par procédure approuvée distincte (p. ex. présentation en personne à un agent client formé, ou mécanisme indépendant pré-enrôlé et non compromis). Vérifier chaîne de délégation et absence de conflit. Un responsable hiérarchique seul, numéro donné par appelant, simple selfie, appel vidéo ou connaissance d'informations publiques ne suffisent pas. Si les deux vérifications reposent sur le même compte, appareil, agent ou source compromise, elles ne sont pas indépendantes ; escalader.

**R3 Décision :** pour privilèges ou risque élevé, second approbateur nominatif indépendant vérifie les preuves et la cible ; pas d'auto-approbation. Si preuves insuffisantes, désaccord ou suspicion de fraude : **REFUS / SUSPENSION**, responsable sécurité, possibilité de contestation et alternative accessible ; aucune dérogation d'urgence automatique. Le double contrôle réduit la fraude individuelle, pas la collusion.

**R4 Réenrôlement :** autoriser seulement la liaison d'un nouveau moyen conforme, à portée et validité limitées ; ne pas créer de session métier ou admin par un simple code de récupération. Pour privilégié, la reprise doit aboutir à une authentification résistante au phishing avant accès privilégié. Retirer moyens compromis et examiner/révoquer sessions selon politique/capacités ; suivre propagation et échecs.

**R5 Contrôle et clôture :** authentification légitime confirmée, audit des changements et approbations, alerte au canal antérieur si disponible et non compromis, revue des facteurs et droits, documentation minimale, clôture. Si notification impossible, enregistrer et escalader, ne pas utiliser seulement le contact modifié ; traiter impossibilité selon politique approuvée. Faire vérifier ultérieurement les exceptions et supprimer les preuves non nécessaires selon durée juridique établie.

Pour le cadre NIST AAL2, 800-63B-4 prévoit notamment deux codes obtenus par méthodes distinctes, ou un code plus un authentificateur à facteur unique lié, ou une nouvelle preuve d'identité si initialement effectuée. **Ces exemples ne rendent pas à eux seuls un parcours résistant au phishing, ne certifient pas EM AUTH et ne remplacent pas la procédure proportionnée ci-dessus.** Si le client ne peut fournir preuves indépendantes suffisantes, attendre ou réexaminer le scénario plutôt qu'ouvrir le compte.

### 5.4 Mutation et départ / arrivées simultanées
Comparer source et état cible, retirer les rôles non autorisés avant ajout des nouveaux, valider nouveaux droits métier, informer l'application. En cas de départ urgent, isoler d'abord, puis réconcilier ; ne pas attendre un traitement de nuit sans exigence approuvée. L'e-mail d'un ancien salarié ne doit pas être réutilisé comme identifiant stable ou automatiquement rattaché à un nouveau salarié. Si une mutation crée ambiguïté d'identité, bloquer l'élévation et escalader.

### 5.5 Accès d'urgence séparé
Un accès d'urgence est une capacité de restauration **d'administration**, pas une récupération silencieuse du compte d'un utilisateur ni une permission métier générale. Définir scénarios autorisés (indisponibilité du fournisseur ou verrouillage administrateur), titulaire/responsable, durée d'usage, périmètre minimal et procédure de clôture ; authentification forte résistante au phishing et indépendante des mêmes dépendances de panne, protection physique, contrôle de garde, surveillance et alerte via canal indépendant si possible, rapprochement avec approbations, rotation/revue après usage et essais autorisés réguliers. Prévoir chaîne d'approbation alternative préalablement désignée si approbateur indisponible ; si elle n'existe pas, escalader plutôt que contourner silencieusement. Pour compte technique partagé exceptionnel, attribuer chaque activation à une personne et conserver preuve. Une exclusion ciblée d'une politique défaillante n'est **pas** une dispense générale de MFA ; solution exacte dépend du fournisseur. Aucun mécanisme d'urgence n'est déployé ni testé.

## 6. Synchronisation, concurrence et sécurité des changements
Si la synchronisation est pertinente : identifier système faisant autorité pour chaque attribut et état, identifiant immuable/non réutilisé, versions ou ordre des événements, horodatage de réception et statut, comptes de service minimaux, transport, journalisation et protection des données. Appliquer contrôles conditionnels/versionnement si pris en charge ; traitements idempotents, détection de doublons, conflits et événements hors ordre, réconciliation périodique et alertes. Une ancienne mise à jour d'activation ne doit jamais écraser une désactivation plus récente. Documenter gestion des échecs : file bornée, reprise, surveillance et correction autorisée. SCIM, si choisi, permet des opérations de gestion mais **ne garantit pas** par lui-même l'ordre, les retraits applicatifs, ni la révocation des sessions. Tester les propriétés réellement implémentées.

## 7. Contrôles, traçabilité et preuves candidates
| Exigence | Besoin → menace P04 / composant | Critère et essai futur |
|---|---|---|
| IDL-01 | Compte légitime → TH02/09 ; source et demande | Seule demande autorisée crée un compte minimal ; collision stoppe activation. IT06-01/02. |
| IDL-02 | Liaison sûre → TH01/02/07 ; inscription | Invitation rejouée/refacturée et mauvais compte refusés ; AUTH-01/02 P05 ; IT06-03. |
| IDL-03 | Reprise légitime → TH02/18 ; support et approbateur | Preuves indépendantes, double contrôle sensible et notification ; usurpation/auto-approbation refusées. IT06-04–07. |
| IDL-04 | Perte et départ → TH03/09 ; IdP + application | Facteur retiré refusé, propagation et droits/sessions suivis séparément, anomalies escaladées ; IT06-08/09. |
| IDL-05 | Résilience → TH04/10 ; urgence | Accès de secours fort, limité, surveillé, justifié, sans désactiver silencieusement MFA ; IT06-10/11. |
| IDL-06 | Minimisation et audit → TH12/13/18 ; support et journaux | Traces attribuées sans mots de passe, OTP, QR ni copie non nécessaire ; accès limité et droits P03 ; IT06-12. |
| IDL-07 | Données fiables → TH09 ; source/synchronisation | Doublons, répétitions et ordre inverse ne créent ni double compte ni réactivation ; échec détecté et réconcilié ; IT06-13/14. |
| IDL-08 | Inclusion → TH02/10 ; canal de secours | Alternative accessible avec assurance comparable et contestation ; pas de refus automatique pour absence de smartphone ; IT06-15. |

## 8. Opérations, coûts et conditions de passage
Indicateurs proposés, non cibles : demandes par type, taux de dossiers incomplets/rejetés, temps de récupération, changements de facteur contestés, délai total et par étape de départ, échecs de synchronisation, délais de notification, nombre et revue des usages d'urgence, tests réalisés, difficultés d'accessibilité. Préciser population, horloge, interprétation, données minimales et gouvernance P03 ; ne pas transformer un taux faible de plaintes en preuve de sécurité.

**TCO comparatif** : source manuelle/synchronisée + intégration + licences + effectifs support et contrôle indépendant + formation + authentificateurs principal/secours/remplacement + gestion des preuves et rétention + notification + audit/monitoring + exercices + intervention d'urgence + indisponibilité et réversibilité. Quantités, devis, temps agents et fréquences d'incident inconnus ; pas de prix inventé. Double contrôle réduit risque de fraude mais exige deux personnes disponibles ; si petite structure ne peut l'assurer, tiers autorisé et indépendant ou révision du modèle, pas auto-validation.

**Avant pilote réel :** (1) nommer propriétaire client, remplaçants et source ; (2) approuver par personnes compétentes politique de preuve, procédures, rôle, responsabilité, seuils et support ; (3) qualifier P03 et obtenir avis/formalités/autorisations applicables, contrats et autorisations d'accès ; (4) démontrer à l'aide d'essais les inscriptions, reprises, départs, récupération, urgence et accès application ; (5) documenter résiduels, incidents et décisions humaines. À défaut, poursuivre seulement recherche et données fictives contrôlées. Les politiques chiffrées, règles sectorielles et preuves clients ne sont pas déterminées.

**Transmission :** P07 traite limites de sessions et révocations, P08–P11 options et exploitation, P12–P17 exigences métier, backlog, test et runbooks ; P18 audit des preuves. Réviser à chaque changement de source, rôle, fournisseur, menace, personne responsable ou procédure.

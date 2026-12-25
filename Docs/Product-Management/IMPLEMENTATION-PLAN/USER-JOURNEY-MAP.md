# Cartographie des parcours utilisateurs et démonstrations

**Statut :** cible proposée, construite sur les acteurs du cahier/backlog; aucun parcours réel n’a été observé ni validé avec utilisateur final.
**Principe :** l’application réelle, ses chemins d’accès, ses acteurs et son IdP doivent être qualifiés avant une démonstration de capacité produit. La route `/api/notes` est uniquement une ressource synthétique connue.

## Acteurs et responsabilités à distinguer

| Acteur | Intérêt dans le parcours | Preuve humaine attendue / limite |
|---|---|---|
| Utilisateur ordinaire | Invitation, connexion, accès ressource, session, aide, poste partagé. | La fiction de test ne démontre ni population, ni accessibilité réelle, ni compréhension utilisateur. |
| Utilisateur privilégié / approbateur | Action sensible, authentification forte/fraîche, revue d’une opération. | Un rôle simulé ne prouve pas l’indépendance de deux personnes. |
| Demandeur et opérateur autorisé | Demande, ordre, suspension/retrait, réactivation/restauration. | Mandat, séparation des rôles et cible doivent être explicites; scénario papier ≠ opération. |
| Propriétaire d’application / API | Inventaire des routes, droits, accès directs, limites de couverture. | Aucun propriétaire/app cible n’est encore établi par le laboratoire. |
| Responsable d’identité / IdP | Source de vérité, subject, invitation, comptes et facteurs. | Les fixtures Keycloak de labo ne valent pas l’IdP de l’organisation. |
| Support et responsable incident | Aide, récupération, escalade, notifications, continuité. | Le laboratoire n’établit ni canal, ni astreinte, ni personnes disponibles. |
| Responsable données / conseil compétent | Finalités, demandes, conservation, transfert et base de traitement. | Ce plan n’est ni une décision juridique, ni une qualification de conformité. |
| Responsable opérationnel / décideur de service | Sauvegarde, réconciliation, objectifs, coûts et éventuelles portes G3–G5. | Aucune approbation d’exploitation, budget ou seuil n’est attesté par cette carte. |

## Parcours de bout en bout proposés

| ID | Parcours et enchaînement | Story / capacité | Démo fonctionnelle requise | Refus / cas limites prioritaires |
|---|---|---|---|---|
| J01 | Qualifier application → inventaire points d’entrée/API → attribuer propriétaires → marquer chemins directs inconnus hors promesse. | US-001 / E00 | Dossier versionné avec une matrice route→propriétaire→couverture et décision de revue datée. | Chemin direct non maîtrisé; propriétaire absent; périmètre non approuvé : pas de claim « entièrement protégé ». |
| J02 | Demande d’accès → ordre autorisé → résolution d’identité → collision contrôlée → invitation ciblée → activation unique. | US-002/003/016/017 / I01 | Sujet synthétique, ordre accepté/refusé tracé, invitation liée à un seul compte, événement d’audit expurgé consultable avec rôle permis. | Ordre absent/hors rôle, e-mail collision, invitation expirée/rejouée/autre sujet, tentative d’altérer ou lire le journal. |
| J03 | Accéder à l’écran/login → redirection OIDC → callback transactionnel → session locale → route ressource → logout local. | US-004/006/007/008 / I02 | Navigateur de test avec IdP autorisé, URL/callback, route métier de test et résultats explicités; logout vérifié côté BFF. | State/nonce/issuer/redirect/rejeu invalide; profil/politique inconnu; mauvais rôle/audience; accès direct; CSRF; cookie/session expiré. |
| J04 | Enrôler facteur → authentifier → initier action sensible → établir fraîcheur/profil → autoriser ou refuser la mutation. | US-005/009 / I03 | Cérémonie complète et autorisée avec facteur correspondant au profil; preuve liée au sujet, session, contexte d’action et horodatage. | Facteur absent/invalide/ancien; refresh seul; baisse silencieuse du niveau; profil inconnu. La capture d’enrôlement seule n’est pas la démo. |
| J05 | Perte de facteur → demande → preuve indépendante → approbation distincte → retrait facteur → notification/échec tracé → enrôlement sûr. | US-010/011; US-012 si applicable / I03 | Deux identités humaines lorsque l’AC le requiert; retirer le facteur test et observer la notification dans un canal de test réel si autorisé. | Auto-approbation, preuve insuffisante, approbateur unique/simulé, destinataire incorrect, canal indisponible; aucun contournement de MFA. |
| J06 | Ordre de suspension → bloquer nouveaux logins → relever les sessions existantes par cible → retirer rôle → mesurer chaque RP/API → décision fail-closed si état inconnu. | US-013/014/015/019 / I04 | Rapport cible par cible, horloge/sondes et intervalle, état de restauration, limites et cible invisible. Exécution seulement sous mandat. | Nouvelle session encore acceptée; cible silencieuse; cache/jeton non observé; seuil métier absent; aucune affirmation « globalement révoqué ». |
| J07 | Demande de la personne → déterminer responsable/objet → réduire champs → transférer au rôle compétent → tracer sans divulgation excessive. | US-023/024 / E00 + I05 | Parcours avec données fictives, dictionnaire champ/finalité et preuve de refus/redaction. | Demande au mauvais rôle, donnée superflue, identité non confirmée, base/délai/juridiction inconnus. |
| J08 | Utilisateur rencontre obstacle → aide/alternative accessible → authentification maintenue → fermeture de session → prochain utilisateur ouvre contexte partagé. | US-025/026 / I05 | Parcours clavier/lecteur d’écran selon dispositifs ciblés; deux contextes distincts; retour arrière/cache/cookie rejoué testés. | Aide qui désactive contrôle essentiel; données précédentes lisibles; accès via autre RP; obstacle matériel non pris en charge. |
| J09 | Incident détecté → escalade → restauration isolée → réconcilier retraits intervenus après snapshot → confirmer ce qui est et n’est pas revenu. | US-018/020/021/022 / I06 | Exercice sur données fictives isolées, trace indépendante, mesure t0/tp/tr/tv et rapprochement avant/après. | Trace absente, opérateur non joignable, restauration partielle, accès retiré réactivé, objectif non défini : BLOCKED/INCONNU, pas PASS. |
| J10 | Mandat de sortie → calculer champs autorisés → export fictif → vérifier intégrité/mapping → réenrôler facteur non portable → comparer les coûts complets/inconnus. | US-027/028 / I07 | Export non secret et checksum, rapprochement identités/rôles, liste de réenrôlement, comparaison même horizon et postes. | Champ non autorisé, mapping ambigu, facteur présenté comme portable, devis/tarif absent traité comme 0, engagement G5 implicite. |

## Surfaces d’expérience : réel connu vs cible

| Surface | État connu dans le dépôt | Rôle dans une démo future |
|---|---|---|
| `app/lab` / routes de démonstration | Laboratoire synthétique S05; ne pas confondre avec UI produit cible. | Réutilisable pour tests de logique/formation si périmètre et versions sont annoncés. |
| BFF Express et `/api/notes` | Service local de démonstration; OIDC/session/CSRF/autorisation observés dans le code; storage en mémoire. | Démonstrateur technique I02 uniquement, pas application cliente/production. |
| Keycloak/PostgreSQL du `bench/` | Compose/fixtures du banc; Docker absent lors du contrôle S03/Phase7 déclaré; tests T-10 réels restent distincts. | Banc synthétique seulement après préflight local et mandat; jamais preuve de compte client. |
| Interface React cible | Non observée dans `app/`, bien que la pile cible la cite. | Nécessitera sa propre réalisation autorisée et son intégration avant parcours UI produit. |
| Application métier/API de l’organisation | Non identifiée/qualifiée dans les sources consultées. | Précondition pour prétendre que l’auth protège un cas réel; chemins inconnus exclus de la promesse. |
| Support, notification, audit externe et sauvegarde opérationnelle | Documents/tests candidats; acteurs/canaux et essais réels non établis. | Démos de simulation explicites avant tout exercice réel, avec critères d’observation et autorisation. |

## Séquence recommandée pour les démonstrations

1. Démo isolée des capacités déjà présentes, explicitement **prototype synthétique** et sans revendication d’acceptation.
2. Démo d’une implémentation Ixx seulement après sa clôture proposée : scénario nominal + négatifs, version exacte, cible, niveaux testés, limites connues et preuves consultables.
3. Démo intégrée par utilisateur type après que les dépendances de cette personne sont réellement disponibles; intégrer n’est pas fusionner les statuts de preuve.
4. Démo sur environnement réel uniquement avec mandat et ressources qualifiées. Les portes G3/G4/G5 sont des décisions d’autorité séparées, non critères techniques auto-franchis.

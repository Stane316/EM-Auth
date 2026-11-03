# Sous-sprint 04.2 — Contrat OIDC et frontières de confiance

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 3 h, humain actif 2 h ; total 5 h, soit 1,25 journée théorique de 4 h.

## Objectif
Spécifier le flux de laboratoire, ses paramètres et limites de confiance, et préparer les critères de refus avant tout code autorisé. Une étude documentaire ne constitue pas une intégration fonctionnelle.

## Entrées
[04.1](SS-04-1-MANDAT-PREREQUIS.md), [protocoles P09](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_PROTOCOLS.md), [tests d'interopérabilité P09](../../../EM-AUTH/03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md), [architecture recommandée](../../../EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md), [sessions P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md).

## Activités
1. Décrire acteurs et frontières : navigateur et poste fictif, application/BFF, Keycloak réel de test, base réelle si utilisée, ressource/API fictive et stockage des preuves. Marquer chaque frontière et accès comme hypothèse jusqu'à vérification.
2. Définir pas à pas le flux Authorization Code avec client confidentiel et PKCE S256 : initiation, création et conservation transactionnelle de `state`, nonce et vérificateur ; redirection exacte ; callback ; échange serveur ; validation ; création/rotation de session ; contrôle d'accès.
3. Définir les vérifications déléguées à une bibliothèque OIDC maintenue : issuer attendu, signature et clés, algorithmes autorisés, audience, validité temporelle, nonce et contrôles applicables au profil ; `state` et PKCE doivent être liés à la transaction et à usage unique. Les valeurs exactes sont fixées dans l'environnement autorisé, jamais inventées dans ce plan.
4. Préciser session serveur et cookies `HttpOnly`, `Secure`, `SameSite` adaptés ; renouvellement d'identifiant et protection CSRF des opérations modifiant l'état. Les jetons restent côté serveur, pas dans URL, journaux ou `localStorage`.
5. Définir un exemple minimal de droits fictifs décidé côté ressource ; séparer identité, session, rôle et autorisation. Prévoir refus sûr si état nécessaire indisponible.
6. Cartographier menaces : callback rejoué, redirection non enregistrée, vol/fixation de session, CSRF, jetons invalides, perte de l'IdP/base et accès à une ressource sans droit. Associer aux scénarios S04 et aux exigences P13 sans prétendre une couverture intégrale.

## Critères et vérification
Avant revue : critères de complétude du flux, contrôles et refus. Après revue : pour chaque étape, acteur, donnée, validation, conservation et preuve sont définis ou marqués à confirmer ; aucun secret ni nom de domaine réel supposé. Contrôler le contrat avec les sources et la personne technique habilitée.

## Sorties et transfert
Contrat logique OIDC, schéma textuel du flux, frontières, règles de session et table menaces/scénarios ; transmission à [04.3](SS-04-3-TEST-FIRST.md). Aucun protocole n'est implémenté par cette fiche.

## Risques
Déléguer les droits métier à la seule authentification ; oublier le nonce ou réutiliser une transaction ; traiter l'ID token comme un access token ; laisser une exception TLS de test devenir une configuration de production.

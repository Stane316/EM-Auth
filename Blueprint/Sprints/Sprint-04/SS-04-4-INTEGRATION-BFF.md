# Sous-sprint 04.4 — Intégration synthétique du BFF et des sessions

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat et tests préalables, réaliser le minimum nécessaire à une démonstration fictive de connexion OIDC, session serveur et autorisation d'une ressource de test. Ce document ne constitue pas l'implémentation.

## Préconditions cumulatives
- G2 et portée S04 attestées ; droits d'écriture, de configuration, d'exécution et de réseau, machine et opérateur couverts ; données et identité fictives.
- Banc réel Keycloak/PostgreSQL documenté, avec contexte navigateur et communications sécurisés pour le profil de laboratoire ; versions et avis revérifiés.
- Contrat [04.2](SS-04-2-CONTRAT-OIDC.md) et tests [04.3](SS-04-3-TEST-FIRST.md) disponibles ; au moins le test nominal du comportement absent exécuté et son échec attendu expliqué dans un environnement valide.
- Aucun client, service ou secret réel. Dépense, téléchargement non couvert, accès externe et exposition publique exigent une autorisation distincte.

## Activités futures
1. Relire le mandat, le contrat et les résultats de test ; configurer le client OIDC **fictif** avec redirect URI exacte et permissions minimales dans le Keycloak de test autorisé. Aucun secret de test dans le dépôt ou les preuves.
2. Utiliser une bibliothèque OIDC maintenue et la stack validée pour le laboratoire. Appliquer Code + PKCE S256 et validation des réponses ; conserver state, nonce et vérificateur liés à la transaction, à usage unique. Ne pas réinventer le serveur d'identité ou la cryptographie.
3. Créer une session côté serveur, avec cookie opaque protégé, renouvellement à l'authentification et contrôles CSRF adaptés aux opérations modifiant l'état. Garder les jetons côté serveur ; utiliser un contexte sécurisé pour les essais navigateur et ne jamais promouvoir un relâchement de test.
4. Implémenter une ressource fictive qui vérifie les droits côté serveur à chaque requête et refuse le cas sans droit. Cette démonstration n'attribue aucun droit à une application cliente réelle.
5. Exécuter les mêmes assertions préparées en 04.3 et les scénarios négatifs ; enregistrer versions, commandes, mode réel/double, résultats et preuves expurgées. Ne pas supprimer, affaiblir ou neutraliser un test pour obtenir PASS ; si un test est corrigé pour une raison légitime, documenter la modification et refaire la preuve.
6. Tester la panne d'une dépendance autorisée et vérifier l'échec contrôlé ; ne pas prétendre que la révocation globale ou la récupération MFA sont complètes. Vérifier l'absence de secrets dans les traces et arrêter ou conserver les ressources selon le mandat, sans suppression non autorisée.

## Critères de sortie
Connexion nominale et refus des cas négatifs effectivement démontrés pour les scénarios visés, avec résultats et limites explicites ; contrôle d'accès côté ressource et sécurité de session vérifiés. Une preuve par double reste qualifiée comme telle. Toute panne de précondition ou scénario manquant reste BLOCKED/INCONNU/NON EXÉCUTÉ ; aucun PASS par défaut.

## Sorties si exécuté
Code et configuration de laboratoire uniquement dans l'emplacement autorisé ; tests et preuves expurgées ; inventaire de versions, ressources et secrets fictifs gérés ; écarts et état d'arrêt. Transmettre à [04.5](SS-04-5-BILAN-TRANSITION.md). Aucune écriture de code ni lancement n'est effectué par la rédaction actuelle.

## Risques
Exposition publique d'un IdP de test, jeton dans le navigateur ou les logs, validation insuffisante, cookies mal configurés, test mocké présenté comme réel. Suspendre et corriger sous mandat ; ne pas promouvoir l'environnement comme production.

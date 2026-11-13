# 07 — Maquette, vision cible et écart avec le produit réel

## Conclusion essentielle

La maquette `code.html` est une démonstration interactive autonome, pas l’interface React du cahier des charges ni une page rendue par le BFF. Elle illustre une vision et des états; ses boutons et personas peuvent simuler des réussites. Le laboratoire applicatif réel est une application Express/SSR distincte, limitée à des données et comptes fictifs. Il ne faut pas annoncer les écrans de la maquette comme des fonctionnalités livrées.

## Maquette observée

L’analyse statique de la pièce `code.html` relève 101 460 octets, 1 785 lignes, 22 vues (E01–E13 et A01–A09), 22 fonctions de rendu et des gestionnaires intégrés. Le document contient un état initial simulé (`initialSimState`), changement de persona (`setPersona`) et des contrôles qui modifient les états pour les besoins de la démonstration. Il indique lui-même un contexte synthétique et des limites sur plusieurs contrôles. Tailwind et Lucide proviennent de CDN ; leur chargement peut échouer en environnement hors ligne. Aucun test navigateur de la maquette n’a été exécuté dans cet audit.

## Application réellement présente

Le serveur du dépôt est [`app/server.mjs`](../../../app/server.mjs), avec des routes d’authentification, API de notes et labo MFA. Les écrans de `/lab` sont générés côté serveur et les règles sensibles résident dans les modules du BFF. Ils sont implémentés en JavaScript ESM avec Express, et non en React/Vite. Cette différence de technologie est documentée comme choix de prototype accéléré et écart à traiter lors d’une phase UI/MVP.

## Correspondance conceptuelle — pas une équivalence fonctionnelle

| Élément conceptuel de la maquette | Code/labo correspondant | Ce que l’on peut dire | Ce qui reste à faire pour l’équivalence cible |
|---|---|---|---|
| Connexion / identité | OIDC du BFF (`/auth/*`) | Flux de labo avec Keycloak; connexion réelle rapportée sur poste. | Parcours UI cible, intégration à une vraie application cliente, UX/accessibilité et déploiement. |
| Tableau de bord / ressources | API synthétique `/api/notes` et routes lab | Ressource fictive protégée par session/rôle. | API métier réelle, modèle multi-organisation, contrôles et tests d’intégration autorisés. |
| Enrôlement MFA | Routes S05 et cérémonie SimpleWebAuthn | Règle et code existent; enrôlement virtuel capturé selon la preuve S05.8. | Terminer les cas navigateur ouverts, compatibilité appareils, gestion opérationnelle, tests d’accessibilité/sécurité. |
| Action sensible | Règle d’action sensible S05 | Tests HTTP/logiques couvrent des cas; ce n’est pas une preuve de chaque interaction UI. | Capture positive navigateur, refus OTP seul navigateur, liaison à une vraie API métier. |
| Récupération / double contrôle | Routes lab de récupération | Parcours de labo et tests; rôle sélectionné/séparation humaine partiellement simulés. | Identités et habilitations indépendantes, canal réel, séparation physique démontrée, processus et audit. |
| Sessions et retrait global | BFF + contrat S06 | Session mémoire et rôles copiés à la connexion. | Implémenter lifecycle S06, mesurer les cibles séparément, stockage persistant et invalidation globale. |
| Admin / audit | États de démonstration dans la maquette | Des panneaux visuels peuvent illustrer une idée. | Backend réel, journal fiable, contrôle d’accès, rétention, revue et conformité à définir. |

La table indique des correspondances de thème seulement; elle ne certifie pas une parité d’écran, de comportement ou d’accessibilité.

## Éléments à livrer avant d’appeler cela le MVP

1. Confirmer les parcours et rôles avec les décideurs concernés ; traduire les maquettes en exigences traçables.
2. Concevoir et implémenter l’interface cible (React/Vite si le choix v3 est confirmé), relier chaque vue à une API réelle et supprimer les états simulés des parcours présentés comme fonctionnels.
3. Mettre en place tests UI et accessibilité, scénarios positifs/négatifs et preuves navigateur reproductibles.
4. Résoudre le cycle de vie S06 et les stratégies de session/jetons ; distinguer clairement effets locaux, IdP et ressources.
5. Définir sécurité de livraison, secrets, observabilité, sauvegarde/restauration et modèle d’exploitation avant déploiement.
6. Prévoir une recette sur une application cliente et un mandat convenu, sans réutiliser des comptes ou données du labo.

## Sources

La pièce source est `code.html` transmise hors dépôt; le serveur et les modules de labo sont dans [`app/`](../../../app/). Le cahier v3 demeure la référence de la cible. Les preuves WebAuthn et S06 sont décrites dans les documents [05](05-DOCUMENTATION-SPRINT-05.md) et [06](06-DOCUMENTATION-SPRINT-06.md).

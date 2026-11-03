# Sous-sprint 03.4 — Mise en place encadrée du banc synthétique

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après autorisation explicite, créer et contrôler un environnement local de test fictif intégrant de vrais composants Keycloak et PostgreSQL, limité au démarrage et à la vérification du banc. Aucun tel environnement n'est créé par ce document.

## Préconditions cumulatives
- G2 et actions précises autorisées : machine, opérateur, téléchargements, commandes, données, réseau, stockage, consommation, conservation et arrêt.
- Disponibilité/capacité du poste vérifiées avec l'accord du propriétaire ; pas d'utilisation automatique de la sandbox ou d'un serveur tiers.
- Références, compatibilité et avis examinés en [03.2](SS-03-2-VERSIONS-DEPENDANCES.md) ; tests et préconditions établis en [03.3](SS-03-3-TEST-FIRST-CI.md).
- Données et identifiants **fictifs**, exclusivement pour test, sans secrets réels ; chemins et volumes autorisés.

## Activités futures ordonnées
1. Relire mandat, versions et critères ; vérifier que la suite de tests est exécutable et que l'échec attendu a été enregistré pour les contrôles du comportement manquant. Si une dépendance n'est pas prête, classer BLOCKED et résoudre l'infrastructure sous autorisation, sans déclarer un rouge fonctionnel.
2. Préparer la configuration minimale du banc avec versions/digests documentés, comptes et données fictifs, volumes clairement identifiés et configuration séparée des données de production. Protéger les secrets de test hors dépôt et journaux.
3. Lancer les composants de laboratoire réels autorisés ; limiter interfaces et ports à l'hôte local ou au réseau expressément admis. Une interface d'administration ou de base de données ne doit pas devenir publique par défaut ; vérifier l'état effectif, pas seulement la configuration prévue.
4. Exécuter les mêmes tests que ceux écrits avant configuration ; conserver résultats attendus, résultats constatés et preuve expurgée. Tester les cas négatifs et les contrôles de séparation, sans prétendre qu'un démarrage prouve une intégration OIDC ou une MFA.
5. Exécuter les contrôles locaux de chaîne logicielle et, si autorisée, la CI prévue ; identifier tests à doubles et tests Keycloak/PostgreSQL réels. Si CI indisponible, la marquer NON EXÉCUTÉE/BLOQUÉE même si les tests locaux passent.
6. Consigner ressources, occupation et incidents réellement observés sans extrapoler à la production. Arrêter les composants et vérifier l'arrêt. Ne supprimer ni conteneurs, volumes ou données persistantes que s'ils sont identifiés et expressément couverts par le mandat ; sinon conserver et signaler.

## Critères de sortie
Composants réels et versions identifiés, données fictives, périmètre réseau constaté, tests correspondants et journaux expurgés. Absence d'observation d'un contrôle = INCONNU ou NON EXÉCUTÉ, non PASS. Un problème critique ou une exposition non autorisée entraîne arrêt et escalade.

## Sorties si exécuté
Configuration et tests autorisés versionnés selon le mandat ; preuves de versions, préconditions, résultats et arrêt ; inventaire des ressources conservées ; écarts et limites. Transmettre à [03.5](SS-03-5-BILAN-TRANSITION.md). Ne pas publier d'identifiant ni de secret.

## Risques
Panne de mémoire, configuration mal isolée, fuite de credentials de test, installation ou accès non autorisé, confusion entre mode de développement et sécurité de production, suppression d'un volume hors périmètre. Suspendre l'action et enregistrer l'écart.

# Options d’architecture — première comparaison
**Version :** 0.1 | **Statut :** RESEARCH | **Mise à jour :** 2026-10-28

Objectif : organiser l’évaluation sans choix de pile ; dépendances : scénario provisoire, sécurité, S02–S04 ; décision DEC-02 ; vérifications : coût, licence, documentation versionnée et PoC.

**Critères éliminatoires :** application intégrable sans accès direct contournant la protection ; parcours de récupération et révocation testables ; responsabilités d’exploitation identifiées ; conformité et disponibilité compatibles. Une capacité non vérifiée est inconnue, pas absente.

| Option | Intégration / valeur | Sécurité et opérations | Conclusion |
|---|---|---|---|
| Renforcer chaque application | Adapté à une application modifiable | Répétition d’intégrations, risque de dérive | Comparer si aucune fédération. |
| Construire service central | Contrôle et flexibilité potentiels | Implémenter et maintenir protocole et sécurité ; panne centrale | Risque élevé ; ne pas privilégier sans raison spécifique. |
| Étendre IdP existant | Réutilise authentification/fédération ; dépend du contexte | Exploitation et mises à jour restent nécessaires ; fonctions et licences à vérifier | Première voie d’évaluation, non choix fournisseur. |
| Plateforme IAM complète | Fonctions plus vastes | Coût, complexité et surface d’attaque plus élevés | Reporter si non justifié par pilote. |
| Hybride | Répond à contraintes locales possibles | Plus de composants et responsabilité distribuée | Comparer si contrainte réelle le justifie. |

**Candidats de PoC :** IdP existant du client s’il existe ; Keycloak auto-hébergé ; fournisseur IAM hébergé pertinent après définition de contraintes et vérification des tarifs ; une application de démonstration OIDC. Keycloak documente WebAuthn et OIDC, mais la configuration par défaut ne garantit pas MFA obligatoire [S03]. Pas de matrice concurrentielle complète, coûts vérifiés, licence vérifiée ou recommandation définitive de stack à ce stade.

**PoC autorisée à préparer, non exécutée :** données fictives, environnement isolé ; enrôler administrateur, imposer WebAuthn, tester chemin sans facteur, callback exacte, PKCE, désactivation, expiration, déconnexion sur application et récupération. Mesurer incompatibilités et coût d’exploitation, conserver versions et résultats reproductibles ; ne pas exposer service ou données réelles sans approbation. Un IdP ne peut pas révoquer magiquement toutes les sessions indépendantes.

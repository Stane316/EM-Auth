# Collaboration VS Code / agent / GitHub et préparation

[Retour à l'audit](00-AUDIT-FINAL-ECOSYSTEME.md) · [Guide Git existant](../Consolidation-Partie-I/06-GIT-ET-CONFIGURATIONS.md). Aucun dépôt, branche de départ, compte, accès ou machine locale n'a été vérifié dans cet audit.

## 1. Verdict sur le workflow

| Étape demandée | État et condition |
|---|---|
| Utilisateur dans VS Code | NON VÉRIFIÉ : logiciel et OS personnel inconnus. |
| Agent dans son workspace | CONFIRMÉ pour les fichiers et commandes de cette session, pas un clone de votre ordinateur. |
| Accès dépôt autorisé | NON VÉRIFIÉ : pas de dépôt détecté ; connecteur GitHub non pris en charge par le mécanisme testé. Une autre voie Git est possible à évaluer, pas acquise. |
| Branche dédiée / commit | Test local isolé réussi ; permissions et conventions du vrai dépôt inconnues. |
| Code / tests | Code possible sous mandat, tests produit dépendent du banc ; aucune validation EM AUTH effectuée. |
| Push branche | NON VÉRIFIÉ : remote, identité et permissions absents de preuve. |
| Revue par l'utilisateur | Possible en principe dans VS Code/GitHub ou par fichiers/patch ; aucun transfert ou affichage du dépôt réel testé. |
| Synchronisation | NON VÉRIFIÉE ; fetch ne vaut pas fusion ; merge/rebase/cherry-pick uniquement sur instruction distincte. |
| Aucune PR | Instruction absolue ; aucune PR créée par cet audit. Vérifier que les règles ne l'imposent pas. |

Un dépôt privé dont la règle impose systématiquement une pull request est **incompatible avec le workflow interdit de PR** tant qu'une politique compatible n'est pas décidée et appliquée par les responsables. Ne pas créer de PR, contourner la protection ou modifier les règles automatiquement.

## 2. Guide humain — relever le dépôt sans exposer de secrets

**But :** identifier le dossier et l'état local. **Prérequis :** l'utilisateur ouvre le dossier qu'il est autorisé à consulter dans VS Code ; Git installé ; shell PowerShell ou terminal intégré. Si l'OS n'est pas Windows, les commandes Git ci-dessous sont identiques dans un terminal Unix compatible, mais le chemin dépend de la machine.

1. Dans VS Code, **Fichier → Ouvrir le dossier**, choisir le dossier autorisé. Puis **Terminal → Nouveau terminal**.
2. Exécuter séparément :

   ```powershell
   git rev-parse --show-toplevel
   git branch --show-current
   git status --short --branch
   ```

3. Résultat attendu : racine, branche et liste éventuelle de modifications. Si `not a git repository`, le dossier ouvert n'est pas un dépôt Git utilisable : ne pas lancer `git init`, `reset`, `clone` ou supprimer des fichiers sans décision séparée.
4. Avant de partager quoi que ce soit, retirer chemins personnels, noms confidentiels, fichiers sensibles et données clients. Indiquer seulement si le dépôt est accessible, la branche autorisée, l'existence de modifications et la façon sécurisée de donner accès. Ne pas partager jeton, mot de passe, clé privée, cookie ou URL avec identifiants. Les noms de fichiers peuvent eux-mêmes être sensibles ; partager une synthèse si nécessaire.
5. Si un accès agent est souhaité, le propriétaire choisit et autorise un mécanisme adapté, avec droits minimaux et durée limitée. La voie concrète dépend de l'interface et n'est pas vérifiée ici ; éviter de coller un secret dans le chat. Tester lecture d'abord, puis droits d'écriture uniquement sur branche dédiée avec autorisation distincte.

**Erreur de droits / push refusé :** arrêter, relever un message expurgé, demander au propriétaire ; ne pas désactiver la protection. **Modifications locales :** ne pas les écraser, sauvegarder ou déplacer sans son accord ; demander la stratégie de travail. **Conflit :** documenter les chemins non sensibles, les deux branches et les options ; ne pas fusionner ni choisir silencieusement.

## 3. Séquence future contrôlée

1. Lire PDF officiel, plan de sprint et sous-sprint concernés ; vérifier l'ordre et les droits. Obtenir autorisation de développement distincte de la documentation.
2. Auditer Git et les changements existants, lire la politique de branches. Si dépôt absent, suspendre l'action Git et proposer la remise de fichiers ou patch, après accord.
3. Sur instruction, créer une branche dédiée à partir de la base validée ; confirmer son nom avant toute écriture. Ne jamais travailler/pousser directement sur `main`, `master` ou une branche protégée.
4. Préparer les tests avant modification ; implémenter seulement l'unité autorisée ; exécuter tests, analyser les erreurs et corriger sans affaiblir les assertions.
5. Vérifier les fichiers et `git diff` en local, en excluant secrets et données inutiles ; sous instruction, ajouter uniquement les fichiers appropriés et créer un commit. Ne pas collecter `git diff` brut si des informations sensibles peuvent y figurer.
6. Sous autorisation explicite et après confirmation du remote et de la branche, pousser la branche dédiée si permissions vérifiées ; pas de force push, PR ou workflow qui en crée une. Rapporter commit, branche, tests et limites sans divulguer secret.
7. L'utilisateur examine les changements dans son outil. Une synchronisation ultérieure exige état propre ou plan préservant les modifications, instruction explicite et vérification. `fetch` n'implique pas de merge ; en cas de conflit ou divergence, arrêter et demander arbitrage.
8. Arrêter au checkpoint du sous-sprint et attendre l'instruction suivante. Aucun contrôle ne vaut feu vert global.

## 4. Données à réunir pour une préparation technique sûre

- Version d'OS, architecture CPU, RAM, stockage libre et virtualisation supportée ; accès à des navigateurs et authentificateurs de test. Le poste utilisateur n'est pas la sandbox.
- Compétences et disponibilité des personnes, y compris un second approbateur pour la récupération sensible et une revue indépendante ; aucune astreinte 24/7 supposée.
- Dépôt et règles de branches compatibles avec l'interdiction des PR ; permissions temporaires, workflow de revue et configuration hors Git.
- Environnement autorisé capable d'exécuter Node 24, conteneurs, Keycloak, PostgreSQL et navigateur ; versions corrigées et digests à vérifier, données fictives et limites réseau définies. Un dimensionnement précis nécessite mesures.
- Budget et coûts de maintenance/support, stockage/sauvegardes et juridiques ; ne pas souscrire avant validation.
- Si des données réelles ou un système tiers sont envisagés, mandats, rôles, finalités, base légale, contrats et transferts qualifiés séparément.

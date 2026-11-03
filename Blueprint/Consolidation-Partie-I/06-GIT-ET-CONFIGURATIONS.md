# Guide de contribution Git et registre des configurations externes

[Retour à la référence globale](00-REFERENCE-GLOBALE-EM-AUTH.md) · **Statut :** procédure proposée pour un futur dépôt, pas un état de dépôt réel ni mandat de développement. L'utilisateur travaille sous VS Code sur sa machine ; l'agent dispose d'un workspace distinct. OS utilisateur, GitHub, dépôt, branches, permissions, shell et chemins ne sont pas connus.

## 1. Règles impératives

- **Jamais de pull request**, directement ou par outil/workflow. Une branche poussée ne devient pas une autorisation de PR.
- Aucun push automatique sur `main`, `master` ou branche protégée ; aucun merge, rebase, cherry-pick, reset ou suppression destructrice sans mandat explicite. `fetch` ne vaut pas autorisation de fusion.
- Observer `git status` avant modification ; préserver les changements non committés, les secrets et le travail d'autres intervenants. Signaler divergence/conflit ; ne pas modifier l'historique en force.
- Créer une branche, commit ou push seulement si autorisés, après contrôle des politiques et droits ; noms et branche de départ **à déterminer** à partir du dépôt réel. Ne pas inventer une convention.
- Ne jamais ajouter ni afficher de mots de passe, jetons, clés, fichiers `.env` réels ou données client dans Git ou un rapport. Documenter noms de variables uniquement ; un `.env.example` sans secret sera préparé si et lorsque pertinent et autorisé.

## 2. Procédure future, sous réserve d'autorisation

Les commandes suivantes utilisent Git, s'exécutent dans le terminal VS Code **PowerShell** sur la machine utilisateur ou le shell de l'agent selon l'emplacement du dépôt ; elles sont des modèles adaptés à Git et non une preuve que le dépôt existe. Ne pas copier des valeurs entre chevrons littéralement : l'utilisateur communique un chemin/nom **non secret** après vérification. Les commandes d'inspection locales ne requièrent pas d'accès réseau ; ne pas afficher d'URL de remote pouvant contenir des identifiants.

1. **Ouvrir le dossier autorisé** dans VS Code : Fichier → Ouvrir le dossier ; dans le terminal intégré, vérifier :

   ```powershell
   git rev-parse --show-toplevel
   git branch --show-current
   git status --short --branch
   ```

   Résultat : chemin racine, branche et état. « not a git repository » signifie que le bon dossier n'est pas ouvert ou qu'il ne s'agit pas d'un dépôt : arrêter, ne pas lancer `git init` ou `clone` sans mandat.
2. Vérifier les droits, modifications existantes et politique de branches ; relever un état sans données sensibles. Pour voir les changements à revoir : `git diff --stat` puis, si autorisé, `git diff` en évitant de divulguer des secrets. Ne pas présumer que des fichiers non suivis sont inutiles.
3. Si nécessaire et explicitement autorisé, `git fetch` depuis la configuration existante ; c'est une opération réseau de lecture, pas un merge. Contrôler la branche de départ et toute divergence ; ne pas synchroniser de façon destructive.
4. Une fois une base et un nom de branche approuvés, l'agent peut créer sa branche dédiée avec `git switch -c <nom-branche>` depuis la base vérifiée. L'opération modifie le checkout ; préserver l'état existant, stopper si risque de conflit ou de perte. Un autre workspace/clonage autorisé peut isoler les tâches.
5. Réaliser uniquement le sous-sprint autorisé, tests et revue ; inspecter les fichiers précisément avant `git add <chemins-autorises>`. Ne pas utiliser d'ajout global aveugle. Contrôler le diff indexé avec `git diff --cached` sans publier de secret ; retirer un fichier de l'index uniquement après avoir compris les effets, sans supprimer son contenu.
6. Sous instruction explicite, effectuer `git commit -m "<message-approuve>"` puis vérifier l'identifiant et l'état. Si une donnée sensible a été commise, interrompre et organiser sa révocation avec le responsable ; ne pas tenter une réécriture d'historique de sa propre initiative.
7. Pour un push explicitement autorisé, vérifier destination et branche non protégée, puis pousser la branche dédiée selon la configuration réelle ; ne jamais forcer. Rapporter branche, commit, fichiers, tests et limites **sans PR**.
8. L'utilisateur peut consulter les différences sur GitHub/VS Code, ou avec autorisation récupérer la branche distante via `git fetch`, puis l'examiner en lecture. Tout changement de checkout, merge, rebase ou cherry-pick exige de préserver le travail local et une autorisation séparée. En cas de conflit, arrêter et communiquer les fichiers concernés, sans effacement ni résolution présumée.

**Dépannage :** Git absent → demander installation par personne autorisée ; push refusé → vérifier droits et protection sans les contourner ; modifications locales → conserver et demander stratégie ; conflit → expliquer options, attendre ; accès distant non vérifié → ne pas déclarer push possible. Jamais demander un jeton en clair ; connexion via mécanisme sécurisé approuvé par l'utilisateur.

## 3. Registre des configurations externes

Ce registre est prévisionnel, non un inventaire d'installations réelles. Les procédures détaillées et commandes adaptées à la machine seront préparées par sprint après mandat et accès, sans divulguer les valeurs sensibles.

| ID / service | Utilité / sprint candidat | Responsable / prérequis | Secret éventuel — ne pas transmettre | Vérification et dépannage | Statut |
|---|---|---|---|---|---|
| EXT-01 Dépôt/forge privée | Sources et CI S03/S07 | Utilisateur autorise l'agent et choisit politique ; accès dépôt et branche | Identifiant ou clé de session | Vérifier état local, droits et règles ; signaler refus sans contourner. | NON VÉRIFIÉ |
| EXT-02 Ordinateur/VS Code/Git | Édition et collaboration S01–S03 | Utilisateur ; OS, ressources et versions à inventorier | Aucun secret requis pour inventaire | Ouvrir dossier et commandes d'inspection ; demander chemin si absent. | NON VÉRIFIÉ |
| EXT-03 Conteneurs / images | Banc Keycloak/Postgres S03 | Agent ou utilisateur selon environnement et mandat ; CPU/RAM/disque et réseau | Éventuelles clés locales | Vérifier versions, digests, séparation ; arrêt si insuffisant. | NON VÉRIFIÉ |
| EXT-04 IdP et DB de test | OIDC, MFA, intégration S03–S06 | Opérateur autorisé ; comptes fictifs et accès isolés | Mots de passe/clé de test sous gestion sécurisée | Santé, version, tests positifs/négatifs sur composants réels ; refuser données réelles hors mandat. | NON CONFIGURÉ / NON VÉRIFIÉ |
| EXT-05 Appareils/navigateurs | WebAuthn et accessibilité S05/S09 | Utilisateur, propriétaire et volontaires autorisés | Facteurs privés jamais transmis | Tester matériel et navigateur ; distinguer authentificateur virtuel/physique. | NON VÉRIFIÉ |
| EXT-06 Domaine / DNS / hébergement / TLS | Exposition autorisée et renouvellement S08–S11 | Directeur et propriétaire ; localisation, devis et droits | Clés privées, API DNS | Vérifier propriété/renouvellement en environnement approprié ; ne rien modifier sans accord. | À DÉCIDER |
| EXT-07 Messagerie et notifications | Invitation/support S05/S10 | Compte et fournisseur autorisés, règles et destinataires | Clés API/identifiants | Test fictif dans périmètre ; erreur de livraison → escalade. | À DÉCIDER |
| EXT-08 Stockage sauvegarde / clés | Reprise S08/S11 | Propriétaire, cible isolée, rétention et accès | Clé de chiffrement et récupération | Restauration isolée, intégrité et réconciliation ; absence historique = accès fermés. | À DÉCIDER |
| EXT-09 Supervision / support | Détection et gestion incident S08/S11 | Opérateur/suppléant, canaux et budget | Identifiants de service | Tester alerte et silence ; pas d'astreinte présumée. | À DÉCIDER |
| EXT-10 API/MCP agentique | Assistance au développement seulement si besoin justifié | Outil, permissions et coût à vérifier en partie III | Jetons API / OAuth | Inventorier méthodes sans divulguer secrets ; non requis par PDF. | NON VÉRIFIÉ / NÉCESSITÉ INCONNUE |

Ce registre n'autorise pas la création de comptes, souscription, installation locale ou exposition réseau. Les modes d'emploi manuels complets seront adaptés à l'outil réellement choisi lors des sprints correspondants ; inventer dès maintenant des étapes d'interface ou valeurs n'aiderait pas à la reproductibilité.

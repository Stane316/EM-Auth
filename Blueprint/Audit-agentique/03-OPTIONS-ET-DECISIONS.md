# Options d'écosystème et décisions restantes

[Retour au rapport](00-AUDIT-FINAL-ECOSYSTEME.md) · Les scénarios ci-dessous ne remplacent pas la stack du cahier, ne sont pas des décisions et ne constituent pas un devis. Les données de la machine personnelle, des abonnements et des quotas ne sont pas disponibles.

## 1. Comparaison

| Critère | Environnement agentique actuel | Machine locale utilisateur | Hybride local + agent | Environnement distant alternatif |
|---|---|---|---|---|
| Capacité observée | Shell, fichiers, Git local et petits tests confirmés ; Node 20, pas de Docker/navigateur détecté. | **Inconnue** : OS, mémoire, stockage, virtualisation et logiciels non inspectés. | Collaboration envisageable : utilisateur exécute matériel/navigateur, agent analyse et prépare ; non testée. | Possible en principe après sélection, configuration et mandat ; aucun fournisseur ni accès choisi. |
| Conformité à la pile | Insuffisante à démontrer : Node 24/Compose/Keycloak/Postgres/Playwright non testés. | À mesurer sur matériel réel. | Dépend des deux côtés et de leur synchronisation ; ne prouve pas compatibilité. | Dépend de la capacité, des droits et du réseau. |
| Coût | Coût agent, réseau et quotas **inconnus** ; aucun prix total établi. | Matériel existant possible mais énergie, stockage, temps et licences non chiffrés. | Additionner coûts des deux environnements et synchronisation sans double comptage ; inconnu. | Hébergement, stockage, trafic, sécurité et sortie à obtenir par devis. |
| Confidentialité | Sandbox séparée ; ne pas exposer secrets ou données réelles sans qualification. | Données peuvent rester sous contrôle local si sécurité et sauvegarde maîtrisées ; non prouvé. | Transferts et accès doivent être définis ; risques de copies, secrets et divergences. | Localisation et prestataires à qualifier juridiquement ; risques et transferts à examiner. |
| Fiabilité / maintenance | Exécution ponctuelle observée ; pas d'astreinte ni service durable garanti. | Dépend de matériel, disponibilité et sauvegardes de l'utilisateur. | Dépend du relais humain, du dépôt, de la documentation et des droits. | Dépend du fournisseur et de l'équipe ; contrat et reprise nécessaires. |
| Complexité | Faible pour documentation ; banc complet non démontré. | Installation et maintenance à évaluer selon OS et compétences. | Coordination Git, versions, réseau et appareils plus complexe ; contrôlable si bien documentée. | Administration, coûts, sécurité et intégration potentiellement plus élevés. |
| Recommandation | Utiliser pour étude et tâches explicitement autorisées avec preuves. | Inventorier et tester avant de la juger suffisante ; aucun modèle local imposé. | **Option à étudier en premier**, sans adoption : partage les rôles et permet tests sur appareils réels si disponibles. | Repli si la machine et l'environnement présent sont insuffisants, après comparaison et budget. |

Un modèle local n'est pas une condition du projet : sans RAM/GPU/stockage, modèle, coût énergétique, qualité et essais, aucune conclusion de faisabilité n'est possible. De même, rien ne prouve qu'un modèle hébergé soit nécessaire pour chaque tâche. Évaluer l'agent sur des tâches concrètes autorisées ; garder revue humaine et essais indépendants pour les contrôles critiques.

## 2. Limites, alternatives et conditions de reprise

| Limite et impact | Nature | Alternatives et compromis | Actions de l'utilisateur / reprise |
|---|---|---|---|
| Aucun dépôt projet accessible : branches, fetch/push et CI bloqués. | Peut être temporaire ; cause exacte inconnue. | Accès Git à branche dédiée si l'interface le permet ; à défaut fichiers ou patch à appliquer soi-même, plus de vérifications manuelles. | Fournir chemin ou méthode sécurisée et permissions minimales ; pas de secret en clair. Vérifier état et règles avant tout changement. |
| Connecteur GitHub unsupported par le mécanisme testé. | Limite du mécanisme disponible dans cette conversation. | Git authentifié ou autre outil autorisé peuvent être possibles ; aucune de ces options n'est actuellement prouvée. | Examiner connexion/droits ; rester sans push tant que non testé. |
| Docker et navigateur non détectés, Node 20 au lieu de 24 : banc S03 et tests réels incertains. | État observé du PATH, pas impossibilité permanente. | Environnement déjà équipé, machine utilisateur ou service de test ; compare RAM, coûts, sécurité, confidentialité et maintenance. | Fournir mesures non sensibles et autoriser environnement spécifique ; vérifier versions et capacités avant installation. |
| Authentificateurs et double contrôle non disponibles dans les preuves : S05/S10 incertains. | Moyens matériels et humains à identifier. | Authentificateur virtuel pour partie des tests, **sans le confondre** avec matériel réel ; puis matériel et personnes habilités pour tests appropriés. | Préciser équipements et opérateurs ; autoriser les essais ; définir récupération sûre. |
| Configuration graphique non testée : consoles externes incertaines. | Capacité non vérifiée de cette interface. | Guide manuel et preuve expurgée, ou outil d'automatisation après mandat et test. | Réaliser étapes de compte/OAuth ou autoriser outil ; ne pas transmettre secret. |
| Support, audit indépendant et juridique non établis : G3/G4 et service bloqués. | Organisationnel ; pas résolu par un modèle IA. | Recruter/désigner relais et conseil, ajuster périmètre si insuffisant. | Nommer responsables, évaluer coûts, obtenir mandats et revue compétente. |
| Mémoire/persistance de sessions : opérations continues non prouvées. | Dépend de l'environnement et du service. | Fichiers versionnés, sauvegarde et reprises documentées ; suivi humain et support financé. | Prévoir responsable, sauvegardes, suivi et procédures de reprise. |
| Cas client et cadre juridique non établis : pilote et données réelles interdits sans conditions. | Dépend de tiers et de décisions. | Continuer sur données fictives autorisées, ou qualifier un pilote sous mandat propre. | Identifier application, responsable, droits, conditions et revue de sécurité. |

## 3. Décisions et ordre de reprise

1. Confirmer l'état réel du dépôt, la possibilité de partage sécurisé et les règles sans PR. En cas de protection imposant une PR, demander au propriétaire de définir une politique compatible ; ne pas désactiver ni contourner une règle soi-même.
2. Obtenir les caractéristiques non sensibles du poste et la disponibilité des appareils, puis comparer local et environnement distant avec coûts et sécurité. Aucun achat ou installation n'est implicitement approuvé.
3. Identifier l'équipe, les opérateurs, les rôles de contrôle indépendant et les délais disponibles. Déterminer le budget et la localisation des services réels ultérieurement.
4. Consulter les plans déjà présents sous `Blueprint/Sprints/`, **les réconcilier avec le cahier officiel** et demander l'instruction explicite pour la première unité à exécuter. Une validation documentaire ou une analyse de capacité ne vaut pas autorisation de code.
5. Avant tests ou pilote : vérifier les portes et mandats pertinents, établir le banc fictif et test-first, conserver preuves, s'arrêter à chaque checkpoint et obtenir l'autorisation suivante.

Le verdict pourra évoluer vers « oui, avec interventions humaines » uniquement après vérification de chaque capacité critique, de la couverture humaine et des autorisations ; aucun résultat favorable n'est présumé.

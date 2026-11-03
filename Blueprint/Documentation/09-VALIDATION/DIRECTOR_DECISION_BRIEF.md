# EM AUTH — Paquet de décision pour le directeur
**Version :** 1.0 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Cahier directeur](../04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md) · [Verdict et portes](MVP_READINESS_REPORT.md) · [Backlog](IMPLEMENTATION_BACKLOG.md) · [Coûts](../08-OPERATIONS/SERVICE_LEVELS_AND_ECONOMICS.md) · [Index complet](../INDEX.md).

## Décision demandée en fin de programme
Prendre connaissance du dossier et décider de **poursuivre le cadrage du scénario recommandé**, de le réorienter ou de ne pas engager de construction. Cette présentation ne suppose ni approbation, ni client, ni contrat. L’autorisation de dépenses ou d’accès, et les décisions sur des données réelles, doivent être données séparément par les personnes habilitées.

## 1. Proposition de valeur et limites
EM AUTH vise l’authentification et la gestion des accès, avec intégration et accompagnement, adaptés au risque et au coût. Scénario recommandé pour commencer : **une organisation B2B et une application web interne intégrable**, à identifier et vérifier. Le directeur a évoqué des marchés et applications plus larges ; ce premier scénario ne constitue ni une exclusion définitive ni un premier client. Le besoin réel et la disposition à payer restent à étudier.

La solution ne garantit pas automatiquement la sécurité des postes, le chiffrement ou la sauvegarde métier, le DLP, les autorisations métier ou les accès qui contournent la couche d’identité. Elle ne promet ni accès hors ligne, ni retrait instantané partout, ni disponibilité chiffrée.

## 2. Arbitrages : options comparables et rejet
| Option | Atout possible | Point décisif / risque | Conséquence économique |
|---|---|---|---|
| A. Renforcer l’existant | Moins de nouvelles briques si fonctions satisfaisantes. | À étudier en premier ; rejeter si contournement, MFA ou retrait essentiels non corrigibles. | Coûts et licences existants, remédiation, support et migration à inventorier. |
| B. Solution dédiée avec composants standard | Contrôle potentiel sur service et intégration. | BFF, IdP standard et OIDC ne sont que candidats ; rejeter si intégration, sécurité ou reprise non démontrées. | Serveurs, licences éventuelles, personnel, sécurité, restauration et sortie à financer. |
| C. SaaS / hybride | Certaines tâches confiées au fournisseur. | Rejeter si dépendance, protection, transferts, droits ou réversibilité ne répondent pas au cas. | Abonnements, réseau, quotas, sous-traitance, tests et sortie à comparer. |
| D. Passerelle devant application ancienne | Éviter certains changements applicatifs si compatible. | Rejeter si route directe ou API contournable ; autorisations métier restent à la ressource. | Adaptation réseau, audit de routes et maintenance nécessaires. |
| E. Statu quo ou accompagnement sans nouveau produit | Évite construction si l’existant répond déjà au besoin. | Évaluer risque résiduel et valeur réellement ajoutée avant décision. | Comparer coûts complets réellement évitables, sans compter à tort des dépenses historiques. |

Aucun gagnant certain sans inventaire client, critères et preuve ; [comparaisons détaillées](../03-TECHNOLOGY-RESEARCH/IAM_COMPARISON.md) et [TCO](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md). Aucun prix, durée ou budget réel n’est déterminé.

## 3. Résultats indispensables du MVP proposé
M01–M13 couvrent application et voies d’accès, cycle d’identité, MFA proportionnée et résistante au phishing pour privilèges, récupération indépendante, retrait confirmé par cible, droits métier, intégration, sessions, audit, données, exploitation, accessibilité et réversibilité. Une procédure manuelle n’est admise que si mandatée, sûre, mesurée et capable de satisfaire le cas ; elle ne dispense pas des contrôles critiques. Automatisation avancée, seconde application ou personnalisation supplémentaire sont conditionnelles à la capacité de respecter ces résultats.

## 4. Responsabilités, argent et risques
Le propriétaire métier définit qui a accès et les autorisations de l’application. L’opérateur et le suppléant, support, hébergeur, fournisseur d’identité, gestion des clés et restauration sont à contractualiser. Le directeur prévoit de gérer l’hébergement et son coût ; fournisseur, budget, titulaire technique et exploitation quotidienne ne sont pas connus. Traitement de données : responsabilités juridiques, formalités, lieux et accès distants à qualifier avec conseil local et autorité compétente.

Le coût complet doit couvrir mise en place et intégration, logiciels/licences, appareils ou clés si requis, hébergement, personnel, support, supervision, sauvegarde et exercices, sécurité, conformité, changement et sortie. Les valeurs publiques P11 ne sont pas des devis pour EM. Définir horizon et exigences de service identiques pour comparer ; si un coût significatif est inconnu, ne pas présenter de total complet.

## 5. Points à décider / chemins
1. **Cas prioritaire et valeur :** conserver le scénario B2B proposé ou orienter un autre segment/application ; autoriser recherche avec propriétaires concernés.
2. **Mode de service :** comparer l’existant puis dédié, SaaS/hybride et passerelle sous critères ; choisir seulement après preuves, contrats et coûts.
3. **Ressources et budget :** désigner responsable de cadrage, enveloppe ou mécanisme de devis, équipe et opérateur ; aucun engagement chiffré implicite.
4. **Cadre de sécurité et service :** confirmer que MFA privilégiée résistante au phishing, récupération sûre, autorisation métier, retrait vérifié, protection des données et reprise restent indispensables ; fixer seuils après analyse et observations.
5. **Mandats :** accès, dépenses, tests, données et fournisseurs nécessitent autorisations particulières ; identifier qui les accorde.

**Si poursuivre :** réaliser séquence B00–B04 du [backlog](IMPLEMENTATION_BACKLOG.md), puis choisir le cas et qualifier la construction ; ne pas démarrer produit cible ou pilote réel avant portes du [rapport](MVP_READINESS_REPORT.md). **Si réorienter :** réviser exigences, modèle de risque et comparatifs sans prétendre que travaux précédents sont validés. **Si interrompre :** conserver recherches et obligations de confidentialité, sans frais ou engagement supposés.

## 6. Questions de décision en suspens
Quelle organisation et application, quels propriétaires, quels équipements et moyens accessibles ? Qui donne les accès et gère l’intégration ? Quel budget et service cible ? Quels pays et sous-traitants traitent les données ? Qui assume support, incidents, sauvegardes et sortie ? L’ordre du jour comporte ces questions pour la revue globale, pas des demandes d’approbation à chaque phase.

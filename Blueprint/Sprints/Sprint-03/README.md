# Sprint 03 — Banc synthétique et fondations de vérification

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 02](../Sprint-02/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> **Objet de cette livraison :** rédiger le sprint 3, ses sous-sprints et leurs prompts. Aucun banc, test produit, dépôt, compte, installation ou déploiement n'est créé par cette rédaction. Les fiches décrivent des travaux **futurs**, conditionnés aux autorisations et aux moyens nécessaires.

## 1. Objectif et valeur

Préparer puis, après autorisation, établir un **banc de laboratoire synthétique, isolé et réversible** pour la pile de travail recommandée : composants d'identité et de stockage réels, données fictives, bases de tests et chaîne de vérification adaptée à l'environnement disponible. Prouver seulement les propriétés effectivement testées : démarrage, cloisonnement des données, conditions de sécurité du banc et traçabilité des versions.

Le sprint prépare S04 : il ne livre pas une intégration OIDC complète, ne remplace pas les tests de récupération, de révocation ou de restauration prévus plus tard, et ne produit ni pilote ni service exploitable. Les composants éventuellement exécutés en laboratoire ne sont pas une mise en production ni une preuve de sécurité globale.

## 2. État de départ et portes

| Élément | État connu | Conséquence |
|---|---|---|
| Roadmap | Validée par l'utilisateur ; S03 prévoit versions/digests, montage local et CI autorisée sur données fictives. | Base de planification ; pas d'autorisation générale d'exécution. |
| S01 et S02 | Dossiers détaillés rédigés ; exécution et clôture non attestées. | Utiliser leurs sources ; relever les résultats et inconnues réellement disponibles, sans fabriquer de bilans. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise ; non réputée approuvée. | Les exigences et seuils restent candidats selon leur statut. |
| G1 | Cadre produit, ressources et version de stack à approuver **avant construction cible**. | Une PoC fictive ne vaut pas construction cible ; G1 reste distincte et ne doit pas être déclarée acquise. |
| G2 | Autorisation distincte de la PoC synthétique. | **Avant toute installation, exécution, création de dépôt/compte ou configuration** : obtenir un mandat couvrant machine, environnement, opérateur, données fictives, réseau, limites et arrêt. Si absent, travaux documentaires uniquement. |
| Ressources | Poste utilisateur, Docker/Podman, mémoire, réseau, permissions, forge et budget non établis. | Contrôler sur le poste autorisé ; la sandbox agent n'est pas le poste de l'étudiant. |

Un éventuel mandat doit préciser aussi les téléchargements de composants et leurs licences, les droits sur les données, la conservation des preuves, les ressources allouées et un plafond de dépense. Dépense, service externe, compte ou accès tiers nécessitent une autorisation spécifique ; utiliser le local synthétique lorsque c'est faisable. La construction cible, le pilote et l'exploitation conservent leurs propres portes.

## 3. Périmètre

**Dans S03, sous mandat :** validation des préconditions de l'environnement ; sélection de versions corrigées et de leurs empreintes ; conception puis écriture des tests exécutables avant les configurations ou fonctions visées ; mise en place d'un banc local isolé avec **Keycloak et PostgreSQL réels** et seulement les autres composants indispensables au démarrage et à la vérification ; jeux fictifs ; CI privée ou procédure de vérification locale documentée selon accès réellement disponibles ; preuves et arrêt propre du laboratoire.

**Hors S03 :** intégration OIDC/BFF fonctionnelle complète de S04, MFA et récupération complètes de S05, révocation multi-cibles de S06, déploiement cible, comptes utilisateurs ou client, service exposé publiquement, SAML, données réelles, achat, souscription implicite, revue juridique définitive, promesse de performance ou de disponibilité. N'introduire ni serveur d'authentification maison ni secret réel.

## 4. Sous-sprints et dépendances

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Précondition |
|---|---|---|---:|---:|---|
| 03.1 | [Mandat et faisabilité](SS-03-1-MANDAT-FAISABILITE.md) | Périmètre d'autorisation, ressources et décision de faisabilité ; inconnues identifiées. | 3 h | 1 h | Sources disponibles ; G2 avant actions techniques. |
| 03.2 | [Versions et chaîne logicielle](SS-03-2-VERSIONS-DEPENDANCES.md) | Matrice de compatibilité, licences, avis et empreintes vérifiées au moment de l'exécution. | 4 h | 2 h | 03.1 ; accès aux sources et téléchargements autorisés. |
| 03.3 | [Tests d'abord et CI](SS-03-3-TEST-FIRST-CI.md) | Tests exécutables et reproductibles avant configuration/fonction cible ; choix de vérification locale ou CI autorisée. | 4 h | 2 h | 03.1–03.2 ; mandat couvrant écriture/exécution. |
| 03.4 | [Banc local synthétique](SS-03-4-BANC-SYNTHETIQUE.md) | Composants réels de laboratoire, données fictives, isolation et contrôles avec preuves ; arrêt documenté. | 4 h | 2 h | G2, moyens autorisés, versions et tests prêts. |
| 03.5 | [Bilan et relais S04](SS-03-5-BILAN-TRANSITION.md) | Résultats réels, limites, écarts et prérequis d'intégration OIDC ; transfert sans lancement automatique. | 3 h | 1 h | Synthèse des sorties disponibles de 03.1–03.4. |
| **Total** | | **Sprint complet planifié** | **18 h** | **8 h** | **26 h**, soit **6,5 jours d'effort théorique à 4 h/jour**. |

Ces charges ventilent la prévision S03 de la roadmap ; elles ne sont ni des heures constatées, ni un devis. Les sous-sprints sont séquentiels pour les portes et les preuves ; revenir en arrière si un contrôle échoue. Une analyse purement documentaire de 03.1–03.2 peut avancer sans G2 ; la réalisation technique ne commence qu'avec les autorisations correspondantes.

## 5. Ressources, calendrier et coûts

- **Durée :** 2 à 3 semaines calendaires indicatives après disponibilité et autorisations, hors attente longue. La charge de 26 h totalise travail agent et humain ; elle n'impose pas 26 h d'activité humaine.
- **Étudiant :** référence 8–12 h actives/semaine à confirmer, avec cours généralement 7–13 h, certains jours seulement 2 h, samedi variable et dimanche libre par défaut. Préserver repos et périodes d'examens.
- **Matériel :** mesurer le poste réellement autorisé : OS, CPU, RAM disponible, disque, virtualisation/conteneurs et réseau. La sandbox précédemment observée (environ 1,9 Gio RAM et Docker absent) n'est pas une mesure du poste étudiant. La documentation Keycloak recommande une limite de 2 Go pour de petits déploiements conteneurisés, non une taille totale garantie du banc ; mesurer aussi base, navigateur, OS et outils.
- **Frais directs :** aucune nouvelle dépense envisagée si poste, logiciels et accès autorisés suffisent. Internet, électricité, matériel et coûts éventuels de l'agent sont inconnus ; un compte ou une offre payante ne sont pas supposés disponibles. Tout service payant ou hébergement doit faire l'objet d'une autorisation séparée.
- **Valorisation :** `18 h agent × tarif applicable + 8 h humain × taux retenu + dépenses expressément autorisées + quote-part des charges`, selon heures effectivement constatées et sans double comptage. Aucun taux, prix global ou facture n'est établi.

## 6. Méthode test-first : différence entre rouge produit et erreur de banc

Pour chaque comportement développé ou configuration de S03 après mandat :

1. Définir préconditions, assertions, composants et preuve, puis **écrire un test réellement exécutable**.
2. Exécuter ce test dans un environnement valide et constater l'**échec attendu dû au comportement ou à la configuration encore absents** ; sauvegarder l'observation. Si le runtime, la base, les droits ou le réseau de test manquent, classer l'exécution **BLOQUÉE / INCONNU**, pas rouge fonctionnel.
3. Réaliser le minimum autorisé, puis rejouer les **mêmes assertions**, y compris les cas négatifs. Documenter les versions et résultats. Ne pas retirer ou affaiblir une assertion pour obtenir PASS.
4. Distinguer tests unitaires à doubles, tests sur composants réels et tests de vérification de l'environnement. Un test de disponibilité des composants est une **précondition**, pas nécessairement un test rouge du produit. Les tests réels Keycloak/PostgreSQL ne peuvent être exécutés avant leur disponibilité ; leur absence ne prouve pas l'échec d'un comportement.
5. Un test manifestement inapplicable exige justification et contrôle équivalent ; un faux positif ou une erreur d'infrastructure exige correction et nouvelle exécution. Aucune preuve ne contient de secrets.

## 7. Contrôles attendus du banc

| Domaine | Contrôle à préparer et exécuter uniquement sous mandat | Preuve / limite |
|---|---|---|
| Préconditions | Versions, licences, empreintes, capacité, données fictives et droits autorisés. | Inventaire daté ; absence d'un élément critique = BLOCKED. |
| Composants réels | Démarrer puis arrêter Keycloak et PostgreSQL de test ; vérifier connectivité et séparation des données du laboratoire. | Logs expurgés et versions ; démarrage ne prouve pas authentification sûre. |
| Données et réseau | Vérifier que données de test ne sont pas des données client et que interfaces et volumes restent dans le périmètre autorisé. | Inspection et tests appropriés ; pas d'exposition publique implicite. |
| Secrets | Utiliser uniquement identifiants de test, hors dépôt et hors preuves ; éliminer/renouveler après essai selon mandat. | Contrôle de fuite et inventaire ; un secret de test n'est pas un secret de production. |
| Tests et CI | Tests avant changement ; résultats rouges/verts ; reproductibilité locale ou CI si autorisée. | Commandes, statuts, journaux, versions et distinction entre doubles et composants réels. |
| Arrêt et réversibilité | Arrêter composants et vérifier ressources de test selon politique de conservation autorisée. | État observé ; toute suppression de données ou de volumes exige périmètre et autorisation explicites. |

## 8. Définition de terminé

1. Mandat G2 et droits associés documentés pour chaque action technique ; contraintes, périmètre synthétique et opérateur identifiés. Sans mandat : dossier limité à la préparation, sprint technique **BLOCKED**.
2. Choix exacts, versions, correctifs, compatibilité, licences et empreintes documentés ; avis de sécurité revérifiés avant téléchargement/exécution. Aucune version « latest » flottante en preuve reproductible.
3. Tests exécutables écrits avant leur comportement/configuration cible et échec attendu observé lorsque applicable ; même jeu exécuté ensuite, sans modification des assertions pour forcer PASS. Préconditions et pannes d'infrastructure classées séparément.
4. Laboratoire autorisé avec Keycloak et PostgreSQL **réels**, données fictives et contrôle de son périmètre ; résultats consignés sans secrets. Toute fonctionnalité non couverte est NON EXÉCUTÉE, non présumée acquise.
5. Vérifications locales exécutées et reproductibles ; CI seulement si dépôt, accès et protections sont autorisés et disponibles. Si une CI privée n'est pas réalisable, le repli local documenté suffit à **livrer l'étude de faisabilité**, mais la CI reste **NON EXÉCUTÉE / BLOQUÉE** : ne pas déclarer cet objectif technique complet ni une sécurité équivalente.
6. Bilan S03 : versions, environnement, autorisations, tests réellement effectués, résultats, écarts, ressources conservées ou arrêtées, risques et prérequis de S04. Revue humaine consignée si obtenue. Passage vers S04 soumis à son mandat et aux écarts critiques résolus.

## 9. Risques et réponses

| Risque | Réponse | Conséquence |
|---|---|---|
| Pas d'autorisation G2, machine ou ressources | Documenter les besoins, ne pas installer ni lancer. | S03 technique BLOCKED. |
| Versions vulnérables ou incompatibles | Examiner versions supportées, dépendances, avis et digests ; revalider au moment du travail. | Pas de démarrage ou d'utilisation d'un composant au risque inacceptable. |
| Fuite d'un secret ou donnée réelle | Données fictives, secrets de test isolés, inspection des journaux et dépôts. | Arrêt et gestion de l'incident selon mandat ; ne pas republier le secret. |
| Banc exposé par erreur | Lier aux interfaces locales ou réseau explicitement autorisé ; contrôler les ports effectifs. | Suspendre le banc et corriger l'exposition. |
| Rouge obtenu par panne | Vérifier préconditions et conserver observations distinctes. | BLOCKED/INCONNU, pas rouge fonctionnel attendu. |
| Protections CI supposées sur un plan indisponible | Vérifier les conditions exactes du dépôt/plan et l'existence d'un réviseur indépendant. | CI ou protection NON EXÉCUTÉE ; aucun équivalent de sécurité implicite. |
| Suppression accidentelle de données | Désigner volumes et durée de conservation ; arrêt non destructif par défaut. | Aucune suppression sans autorisation spécifique. |

## 10. Prompts et restitution

Les cinq fiches détaillent les travaux futurs, contrôles, risques et sorties. Les [prompts prêts à l'emploi](PROMPTS-SOUS-SPRINTS.md) ne créent pas de droits supplémentaires. À chaque étape : documenter mandat, version, ressources, tests réellement effectués, preuves expurgées, écarts et limites ; conserver les sources existantes et ne pas lancer automatiquement S04.

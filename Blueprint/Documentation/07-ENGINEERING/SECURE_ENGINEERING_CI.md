# P16 — Conventions d’ingénierie et chaîne CI/CD sécurisée
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Stratégie de test](TEST_STRATEGY.md) · [Portes](RELEASE_EVIDENCE_AND_GATES.md) · [TCO P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md). Aucun dépôt, runner, outil ou workflow n’a été créé ou exécuté ; aucun fournisseur retenu.

## 1. Conventions de travail
- Lier tout changement à besoin/exigence, scénario de menace, test positif et négatif, documentation et preuve ; petite modification lisible, révision par personne compétente distincte de l’auteur pour code ou configuration critique et règles de protection de branche ; accès administrateur strictement limité, MFA et journaux. Réviseur ou équipe non désignés.
- Définir avant code les limites, formats de contrat, modèles d’erreur sans fuite, politiques de session, dépendances et versions supportées ; validation des entrées et autorisation serveur par fonction, objet, propriété et contexte ; refus par défaut. Ne pas inventer crypto ou protocole ; bibliothèques et IdP maintenus, vérifiés dans contexte réel.
- Secrets absents du dépôt, images, fixtures, journaux et captures ; paramètres d’environnement séparés des secrets, coffre ou mécanisme qualifié ; droits minimaux, rotation, révocation et exercice de fuite. Construire données synthétiques, jamais copier un dump de production sans autorisation et analyse P03.
- Dépendances et outils identifiés, provenance, licence et version supportée ; lockfile ou équivalent avec intégrité si disponible, revue des changements et alertes. Épingler actions ou dépendances CI à référence immuable vérifiée quand la plateforme le permet et mettre à jour régulièrement : un hash ne prouve pas l’innocuité.
- Scripts de migration versionnés, appliqués et inversés si possible ; tester concurrence, compatibilité ascendante, intégrité et restauration ; migrations irréversibles exigent plan de reprise et sauvegarde/requalification appropriés, pas de promesse de rollback magique.

## 2. Chaîne logique et séparations
```text
Changement non fiable → runner isolé sans secrets ni accès prod
    → contrôles statiques, unités et artefacts NON FIABLES
Revue + fusion autorisée → construction depuis source officielle protégée
    → artefact immuable identifié par digest + SBOM/provenance
    → tests composant/intégration + sécurité dans environnement isolé
    → revue des preuves et intégrité → approbation déploiement mandatée
    → promotion du MÊME artefact → vérification et supervision
```
Tout artefact ou cache produit par code non fiable doit rester non fiable : **ne pas** exécuter comme étape privilégiée, ne pas faire confiance à sa provenance, ne pas injecter ses données dans un shell sans contrôle ; reconstruire dans une chaîne de confiance. `pull_request_target` et `workflow_run` GitHub sont seulement des exemples de mécanismes à risque si un contexte privilégié exécute du code ou des artefacts non fiables : éviter ce mélange, même si une protection par défaut existe. Pas de secrets de production dans PR ou tests ; identités de pipeline minimales et distinctes par environnement, droits de registre et déploiement séparés. Aucun accès direct au runner de production aux contributeurs ; isoler réseaux et permissions, runners jetables quand faisable, caches cloisonnés et sans secrets [P16-S02/S05].

L’identité fédérée courte durée de CI est une option, pas une garantie : contraindre émetteur, audience, dépôt, workflow, branche et environnement lorsque le fournisseur le permet ; restreindre rôle, expiration, permissions et séparation ; tester rejets d’émetteur/branche et révocation. Si cette option indisponible, secrets gérés/rotation avec contrôles compensatoires ; ne pas retirer séparation par commodité.

## 3. Contrôles et modes d’échec
| Étape | Objectif / preuve candidate | Si indisponible ou en échec |
|---|---|---|
| Revue protégée | Diff, auteur/relecteur, approbation et règles démontrées. | Bloquer promotion ; exception de processus documentée ne remplace pas revue critique. |
| Compilation, unités, contrats | Rapport de cas et digest de source, assertions nominales et négatives. | Échec ou absence de test critique = blocage ; désactivation d’un test n’est pas PASS. |
| Secrets | Scanner, historique et sortie expurgée ; incident et rotation si confirmé. | Ne jamais imprimer valeur ; accès ou exfiltration suspecte = incident. |
| SAST / dépendances / licences | Version du scanner, règles, inventaire/version, avis connus et analyse des faux positifs. | Blocage selon criticité et risque ; scanner indisponible = contrôle INCONNU. Aucun outil ne détecte tout. |
| Images et IaC si retenues | Analyse de configuration, privilèges, exposition, images par digest et vulnérabilités connues. | Preuves manquantes = INCONNU ; « non applicable » seulement si composant réellement absent. |
| Intégration et security dynamique | IdP/RP/API réels autorisés, protocoles, permissions, scénarios négatifs et effets par cible. | Simulateur = test de contrat utile mais pas interop réelle ; test non autorisé non lancé. |
| Artefact / SBOM / provenance | Source, build, dépendances, digest, outil et contexte ; intégrité et origine vérifiables, décision de confiance. | Digest différent, source non attendue ou provenance requise non vérifiable = blocage. |
| Promotion et exploitation | Examen humain, même digest, configuration contrôlée, suivi et réversion/réconciliation si nécessaire. | Aucun déploiement automatique non autorisé ; retour arrière testé, pas de restauration de droits révoqués. |

Un SBOM est un inventaire imparfait dépendant de sa génération, pas preuve d’absence de vulnérabilités ni conformité légale [P16-S07]. SLSA peut cadrer la provenance : Build L1 documente mais peut être falsifié ; L2/L3 exigent des propriétés et une plateforme appropriées, non déduites d’une signature isolée. Vérifier identité du builder, signature ou mécanisme d’authenticité, digest du sujet, source et paramètres attendus ; aucun niveau SLSA revendiqué [P16-S03].

## 4. Comparaison des options d’outillage
| Option | Avantages / risques | Coûts et invalidation |
|---|---|---|
| Plateforme CI existante du client | Peut capitaliser les compétences et réduire migration ; droits, runners et administration à auditer. | Exploitation et correctifs, licences, isolation ; invalide si absence de séparation ou absence de preuve. |
| CI SaaS (ex. GitHub Actions ou GitLab SaaS), exemples non choisis | Provisionnement délégué, configurations et plan dépendent du fournisseur. | Quotas, minutes, stockage, résidence, réseau et licences, support et sortie ; tester fonctions réellement accessibles. |
| CI auto-hébergée | Contrôle de l’infrastructure et personnalisation. | Serveurs, sauvegarde, disponibilité, patchs, administrateurs, gestion du runner et compromissions ; invalide sans compétence et capacité durables. |
| Pipeline minimal et contrôles manuels indépendants | Convient à faible volume si vérifications répétables et journalisées. | Main-d’œuvre, risque d’oubli et revue ; pas de dispense des contrôles critiques, ni de sécurité automatiquement comparable à CI. |

Comparer sur même périmètre, sécurité, compétences, coûts initiaux/récurrents, support, maintenance, disponibilité, réversibilité et preuves. Utiliser C01–C17 P11, sans inventer prix ou gratuité ; charge de tri des alertes, pentest, appareils et audits doit être comptée sans double compte. Choix final après inventaire et arbitrage global.

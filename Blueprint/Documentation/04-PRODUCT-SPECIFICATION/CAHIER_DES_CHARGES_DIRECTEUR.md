# Cahier des charges directeur — EM AUTH
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[PRD](PRD.md) · [FRD](FRD.md) · [Exigences](REQUIREMENTS.md) · [Périmètre MVP](MVP_SCOPE.md) · [Bilan P13](../00-GOVERNANCE/P13_PHASE_REPORT.md).

## 1. Objet et décision à préparer
EM AUTH est envisagé comme un service d’authentification et de gestion des accès, accompagné d’intégration et d’assistance. Son premier scénario de travail est **une organisation et une application web interne intégrable**, non choisies. L’objectif est d’aider l’organisation à gérer les accès, l’authentification renforcée, les changements et le retrait, avec une exploitation proportionnée et traçable. Ce besoin et la volonté d’achat restent **non observés**. Les orientations du directeur couvrent aussi d’autres secteurs, usages et une ambition régionale ; ce scénario ne réduit pas cette vision.

Le directeur pourra, en fin de programme, approuver ou réorienter le périmètre complet, les moyens et le budget. Aucune approbation n’est prétendue aujourd’hui et la recherche P14–P18 peut continuer sous hypothèses. L’accès à un environnement, les dépenses, les contrats et les données réelles exigent les autorisations appropriées.

## 2. Résultats attendus et limites
Le client doit pouvoir, dans le périmètre convenu : identifier l’application et ses voies d’accès ; approuver les personnes ; enrôler un moyen adapté ; accéder à la seule fonction permise ; obtenir une aide sécurisée en cas de perte ; retirer et constater le refus des accès ; retrouver des traces nécessaires ; bénéficier d’une exploitation et d’une reprise convenues. La possibilité d’utiliser une solution existante plutôt qu’un nouvel IdP est ouverte.

**Non promis :** arrêt instantané de tous les accès, connexion hors ligne, disponibilité ou délai de support chiffré, conformité réglementaire automatique, protection complète des postes, fichiers et applications hors périmètre, DLP, sauvegarde ou chiffrement des données métier. Les permissions métier restent sous responsabilité du propriétaire de l’application. Une couche d’identité ne sécurise pas un accès qui la contourne.

## 3. Options à arbitrer
| Option | Valeur possible | Limite / coût / condition de rejet |
|---|---|---|
| Renforcer l’existant | Moins de nouvelles briques si fonctions et licences déjà disponibles. | Lacunes et dépenses d’adaptation inconnues ; refuser si sécurité, retrait ou intégration non satisfaits. |
| Service dédié pour le cas | Plus de contrôle potentiel et intégration ciblée. | Infrastructure, personnel, reprise et dépendances à financer ; refuser sans exploitant, tests et contrats. |
| SaaS ou hybride | Certaines tâches externalisées ou réemploi source client. | Tarifs, lieux, réseau, sous-traitance et sortie à vérifier ; refuser transfert ou retrait non maîtrisés. |
| Passerelle pour application ancienne | Adaptation possible si application modifiable limitée. | Refuser si l’application ou son API reste contournable. |
| Ne rien ajouter / autre cas | Évite coût si l’existant couvre déjà le besoin. | Risques du statu quo à documenter ; choix légitime si valeur non démontrée. |

Coûts complets, compétences et budget inconnus : utiliser [TCO P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md), et prévoir les coûts d’intégration, exploitation, support, sauvegarde, conformité et sortie. Aucun devis ou délai n’est fourni.

## 4. Périmètre et exigences indispensables
Le MVP proposé comprend les capacités M01–M13 de [P12](MVP_SCOPE.md) : accès et responsabilité identifiés ; cycle d’identité ; MFA proportionnée et résistante au phishing pour privilèges ; récupération sûre ; suspension et vérification des refus RP/API ; autorisations ; intégration sûre ; sessions ; audit ; protection des données ; exploitation/reprise ; accessibilité et aide ; réversibilité et coût. Une mise en œuvre manuelle est recevable si elle est sûre, mandatée, vérifiable et respecte les seuils convenus. Aucun contrôle critique ne peut être reporté sous prétexte de MVP.

La hiérarchie MUST/SHOULD/COULD/LATER et les exclusions sont décrites en P12. Si la criticité réelle d’une banque, administration ou autre organisation impose davantage, ces contrôles deviennent nécessaires pour ce cas ou celui-ci est écarté ; aucune conformité sectorielle n’est supposée.

## 5. Responsabilités à contractualiser
| Domaine | Responsabilité de principe, à attribuer contractuellement |
|---|---|
| Qui a accès et quels droits métier ? | Client / propriétaire métier et applicatif ; EM exécute seulement si mandatée. |
| Identités, accès privilégiés et assistance | Opérateur désigné et suppléant, procédures et couverture négociées. |
| Hébergement et coûts | Le directeur prévoit les gérer ; titulaire, fournisseur et exploitation quotidienne restent inconnus. |
| Traitements de données | Qualification juridique selon les faits, contrats et sous-traitants ; P03, sans avis juridique définitif. |
| Sauvegarde, incidents, reprise et sortie | Responsables par couche et contrat P10 ; l’application conserve ses propres obligations. |

## 6. Recette et conditions de non-lancement
Avant engagement et pilote réel : approbation globale du directeur sur le cadre et le budget ; consentements/mandats d’accès appropriés et accord client ; application, accès et responsabilités qualifiés ; risques et formalités P03 examinés ; critères et seuils convenus ; essais de sécurité, intégration, retrait, récupération et reprise exécutés avec preuves ; capacités de support et sortie contractualisées ; revue de sécurité indépendante selon l’organisation retenue. Tant qu’une preuve critique est absente, la conclusion de recette correspondante est INCONNUE, pas favorable.

**Arrêter ou changer de cas si :** application contournable, MFA privilégiée ou secours non sûrs, retrait non maîtrisé sur cibles promises, traitement non autorisé, opérateur absent, sauvegarde non restaurable, coût non soutenable ou sortie impossible. Une approbation métier ne remplace pas la revue de sécurité et inversement.

## 7. Mesure et questions pour la revue finale
À définir : segment et application ; responsabilités ; qualité et propriétaire des identités ; appareils ; objectifs par parcours ; limites de retrait et disponibilité ; budget et payeurs ; modalités de support et réversibilité. [Métriques P12](PRODUCT_EVIDENCE_AND_METRICS.md) proposent définitions sans résultats ni seuils. Toute décision restera traçable jusqu’aux exigences, risques, composants et tests dans [la matrice](REQUIREMENTS_TRACEABILITY.md).

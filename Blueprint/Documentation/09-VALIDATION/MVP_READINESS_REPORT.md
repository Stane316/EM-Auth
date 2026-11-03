# P18 — Rapport de préparation du MVP EM AUTH
**Version :** 1.0 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Paquet pour le directeur](DIRECTOR_DECISION_BRIEF.md) · [Audit de cohérence](COHERENCE_AUDIT.md) · [Backlog de construction](IMPLEMENTATION_BACKLOG.md) · [Cahier des charges](../04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md) · [Bilan P18](../00-GOVERNANCE/P18_PHASE_REPORT.md) · [État historique](MVP_READINESS_HISTORIQUE.md).

## 1. Verdict et portée
# **BLOCKED — implémentation cible et pilote réel**

Le dossier est **préparé pour une revue documentaire globale**, non pour construire immédiatement un produit cible sur des hypothèses non arbitrées, ni pour un pilote réel ou une production. Les lacunes ne sont pas de simples points mineurs : cas et application réels non identifiés, périmètre et financement non approuvés, intégration et sécurité non démontrées, responsables d’exploitation non désignés, et obligations de traitement non qualifiées. Aucun entretien, test utilisateur, PoC, essai d’interopérabilité, revue de sécurité indépendante, restauration, mesure réelle ou avis juridique n’a été réalisé.

**Distinction importante :** BLOCKED vise l’implémentation cible et le pilote, pas la recherche ni la préparation technique. Des recherches complémentaires, ateliers, devis et, sous autorisations appropriées et sans données réelles, PoC isolées et réversibles peuvent être menés. La production impose en plus les contrôles et exercices P17 réellement passés. Une décision du directeur est maintenant sollicitée **sur le cadre global**, conformément au mandat ; elle ne remplace pas les autorisations des propriétaires, les tests, les contrats ni les obligations légales.

## 2. Pourquoi pas les autres statuts ?
| Statut | Condition de principe | Situation |
|---|---|---|
| READY_FOR_IMPLEMENTATION | Cas, responsabilités, décisions critiques, ressources et preuves suffisants pour démarrer le périmètre cible avec contrôle des risques. | Non : cas réel, budget, équipe et architecture non établis. |
| READY_WITH_LIMITED_OPEN_ITEMS | Restent seulement des points limités, non critiques et sans risque pour construction initiale. | Non : inconnues structurantes, sécurité et responsabilités encore essentielles. |
| **BLOCKED** | Points critiques non résolus empêchant une décision sûre sur le MVP cible. | Oui : qualification réelle, approbations globales et preuves manquent. |
| REQUIRES_REFRAMING | Éléments démontrent que le problème ou la solution doit être entièrement repensé. | Non démontré : aucune recherche terrain ou contrainte réelle ne permet de conclure à l’invalidité de la proposition ; à réexaminer si valeur, coût ou intégration échouent. |

## 3. Résultats documentaires et lacunes
| Domaine | Livrable établi | Réalité et conséquence |
|---|---|---|
| Produit | M01–M13, PRD/FRD, cahier directeur et 36 exigences candidates. | Aucun besoin ou premier client observé ; périmètre directeur non approuvé. |
| Sécurité/IAM | Menaces, MFA, reprise, sessions, alternatives IdP et protocoles. | Tests non exécutés ; ni résistance effective au phishing, ni retrait effectif ou interop vérifiés. |
| UX/accessibilité | 13 écrans textuels et parcours P14 ; cible WCAG 2.2 AA candidate. | Aucun appareil, utilisateur ou audit de conformité ; pages IdP/OS tierces non qualifiées. |
| Architecture/API/données | Flux, responsabilités, modèles et contrats sémantiques P15. | Pas d’API implémentée, OpenAPI reporté après choix ; aucune technologie ou hébergement choisis. |
| Ingénierie | Stratégie P16, 36 T13 et preuves attendues, CI proposée. | Tests et pipeline inexistants ; un test documenté ne prouve pas un contrôle. |
| Exploitation/coûts | Runbooks, 16 exercices OP17 et TCO paramétré. | Aucune restauration, procédure ou coût réel ; horaires, SLO/RTO/RPO et personnel inconnus. |
| Conformité | Sources béninoises et registre de traitements exploratoire. | Version consolidée applicable, rôles, formalités, transferts et notification à vérifier par conseil/APDP ; aucune conformité ou dispense. |

## 4. Portes de levée par étape
**A — décision globale et cadrage du cas avant construction cible :** directeur examine proposition, alternatives, exclusions et budget, approuve ou réoriente ; identifier application et propriétaire, besoin réel, acteurs, mandat, ressource/équipe, périmètre, méthode et capacité de financement. Requalifier architecture et stack par critères P08–P11/P15 et fournir profil d’intégration réel. Aucun choix automatique ni invention de décision.

**B — qualification avant pilote réel :** autorisations de client/propriétaires et fournisseurs, preuves d’interop positives et négatives, revue de sécurité et accès directs contrôlés ; MFA privilégiée résistante au phishing et récupération contrôlée, autorisation par ressource, sessions et retrait **mesuré par cible** selon seuil fixé ; tests UX et appareils autorisés, méthode de support et responsabilités. Renseigner risques résiduels et conditions contractuelles. Une PoC synthétique ne suffit pas à démontrer la compatibilité réelle.

**C — données réelles et service :** qualifier les traitements, rôles, pays et accès support/sauvegarde, version applicable des textes et formalités ; obtenir les autorisations pertinentes avant traitement/transfert. Contracter exploitation, niveaux, support, sortie et coûts ; exécuter et revoir sauvegarde/restauration avec réconciliation des droits et exercice incident. Établir objectifs de service motivés et mesures ; aucun 200, copie ou capture d’écran ne prouve reprise ou révocation globale. Les portes sont cumulatives pour production.

## 5. Déclencheurs de réorientation
Si l’application ne peut pas fermer ses accès directs, si le contrôle MFA/récupération ou le retrait exigé ne peut pas être démontré, si une voie accessible et sûre est impossible, si traitement/transfert ne peut pas être autorisé, si pas d’opérateur/reprise, ou si coût complet est insoutenable, corriger le périmètre, choisir une autre alternative ou ne pas lancer. Si étude terrain n’établit pas de valeur par rapport à l’existant, envisager statu quo ou service d’accompagnement plutôt qu’un nouveau produit. Pas de mécanisme « MVP » pour repousser une sécurité essentielle.

## 6. Décision proposée et résultats de l’audit
**DEC-22 RECOMMANDÉ :** présenter au directeur le [paquet global](DIRECTOR_DECISION_BRIEF.md), adopter comme scénario de travail un service B2B pour une organisation et une application interne intégrable **à vérifier**, comparer l’existant en premier, engager ensuite seulement les travaux autorisés du [backlog](IMPLEMENTATION_BACKLOG.md). Les propositions ne sont pas des décisions approuvées.

L’[audit P18](COHERENCE_AUDIT.md) a identifié et corrigé plusieurs renvois sémantiques incorrects aux risques dans les matrices P13/P16 et tests P14/P15 ; les exigences et tests n’ont pas changé et restent non exécutés. Audit automatisé des liens internes et complétude d’identifiants réalisé ; la vérification documentaire n’est ni un test produit ni une preuve de sécurité. Des documents historiques peuvent décrire les étapes de recherche telles qu’elles existaient au moment de leur rédaction.

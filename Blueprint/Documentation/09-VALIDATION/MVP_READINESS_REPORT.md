# P18 — Rapport de préparation du MVP EM AUTH
**Version :** 1.0 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Paquet pour le directeur](DIRECTOR_DECISION_BRIEF.md) · [Audit de cohérence](COHERENCE_AUDIT.md) · [Backlog de construction](IMPLEMENTATION_BACKLOG.md) · [Cahier des charges](../04-PRODUCT-SPECIFICATION/CAHIER_DES_CHARGES_DIRECTEUR.md) · [Bilan P18](../00-GOVERNANCE/P18_PHASE_REPORT.md) · [État historique](MVP_READINESS_HISTORIQUE.md).

## 1. Verdict et portée
# **NON PRÊT POUR CIBLE CLIENT, PILOTE OU PRODUCTION — construction progressive autorisée**

**Mise à jour de portée et de photographie (2026-11-03) :** ce rapport a été rédigé le 28-10 et certaines lignes décrivant l’absence de code/CI sont une photographie alors datée, désormais dépassée. L’audit du dépôt [Phase A](../../Audit-reprise/06-AUDIT-PHASE-A-RECONSTITUTION.md) décrit le prototype, les suites et les résultats locaux observés. Le porteur autorise une construction progressive selon la roadmap, sprint par sprint (S06 à achever avant S07). Ce feu vert au travail par incréments remplace l’ancienne réserve qui suspendait toute implémentation, mais ne transforme pas l’état du présent rapport en validation du cas réel. Le dossier reste non prêt pour une cible client, un pilote ou la production : cas/application réels, ressources et opérateur, intégration, sécurité, budget et obligations demeurent à prouver/qualifier. Aucun entretien, test utilisateur ou avis juridique n’a été réalisé dans cette mise à jour.

**Distinction importante :** les sprints de construction planifiés sont autorisés de manière progressive et peuvent travailler sur les limites indiquées par leur mandat; les tests live, accès client/tiers, dépenses et données réelles nécessitent des autorisations précises. L’autorisation de construire n’est pas un feu vert de pilote ou de production. Pour la production, il faut en plus satisfaire les contrôles/exercices P17, prouver la capacité d’exploitation, clarifier les traitements/contrats, vérifier les risques et obtenir les accords applicables. La Phase 3 poursuit la qualification du problème et du profil cible.

## 2. Pourquoi pas les autres statuts ?
| Statut | Condition de principe | Situation |
|---|---|---|
| READY_FOR_IMPLEMENTATION | Cas, responsabilités, décisions critiques, ressources et preuves suffisants pour démarrer le périmètre cible avec contrôle des risques. | Non : cas réel, budget, équipe et architecture non établis. |
| READY_WITH_LIMITED_OPEN_ITEMS | Restent seulement des points limités, non critiques et sans risque pour construction initiale. | Non : inconnues structurantes, sécurité et responsabilités encore essentielles. |
| **BLOCKED pour cible réelle/pilote/production** | Points critiques non résolus pour une cible client ou un service réel. | Oui : qualification réelle, intégration, exploitation et preuves manquent; les incréments de construction selon la roadmap sont autorisés séparément. |
| REQUIRES_REFRAMING | Éléments démontrent que le problème ou la solution doit être entièrement repensé. | Non démontré : aucune recherche terrain ou contrainte réelle ne permet de conclure à l’invalidité de la proposition ; à réexaminer si valeur, coût ou intégration échouent. |

## 3. Résultats documentaires et lacunes
| Domaine | Livrable établi | Réalité et conséquence |
|---|---|---|
| Produit | M01–M13, PRD/FRD, cahier directeur et 36 exigences candidates; prototype synthétique observé dans le code. | Aucun besoin ou premier client observé ; la cible réelle et le périmètre de marché restent à déterminer. |
| Sécurité/IAM | Menaces, MFA, reprise, sessions, alternatives IdP, protocoles et suites de tests dans le dépôt. | Les suites ne prouvent ni résistance effective au phishing, ni retrait sur application réelle, ni interop client; voir audit Phase A et niveaux de test qualifiés. |
| UX/accessibilité | 13 écrans textuels et parcours P14 ; cible WCAG 2.2 AA candidate. | Aucun appareil, utilisateur ou audit de conformité ; pages IdP/OS tierces non qualifiées. |
| Architecture/API/données | BFF Express/OIDC, ressource synthétique, modules MFA/récupération et banc IdP/base existent dans le dépôt; docs P15 décrivent le cadre. | Pas d’API/intégration client qualifiée; pile courante de laboratoire existe mais n’est pas retenue comme stack de production; hébergement réel inconnu. |
| Ingénierie | Suites de tests, configurations et workflow CI présents selon l’audit du dépôt; 36 T13 restent des scénarios distincts. | Résultats du rejeu local et limites sont dans [audit Phase A](../../Audit-reprise/06-AUDIT-PHASE-A-RECONSTITUTION.md); la présence d’une CI ne prouve pas une exécution CI verte, un test navigateur ou une preuve de production. |
| Exploitation/coûts | Runbooks, 16 exercices OP17 et TCO paramétré. | Aucune restauration, procédure ou coût réel ; horaires, SLO/RTO/RPO et personnel inconnus. |
| Conformité | Sources béninoises et registre de traitements exploratoire. | Version consolidée applicable, rôles, formalités, transferts et notification à vérifier par conseil/APDP ; aucune conformité ou dispense. |

## 4. Portes de levée par étape
**A — décision globale et cadrage du cas avant construction cible :** directeur examine proposition, alternatives, exclusions et budget, approuve ou réoriente ; identifier application et propriétaire, besoin réel, acteurs, mandat, ressource/équipe, périmètre, méthode et capacité de financement. Requalifier architecture et stack par critères P08–P11/P15 et fournir profil d’intégration réel. Aucun choix automatique ni invention de décision.

**B — qualification avant pilote réel :** autorisations de client/propriétaires et fournisseurs, preuves d’interop positives et négatives, revue de sécurité et accès directs contrôlés ; MFA privilégiée résistante au phishing et récupération contrôlée, autorisation par ressource, sessions et retrait **mesuré par cible** selon seuil fixé ; tests UX et appareils autorisés, méthode de support et responsabilités. Renseigner risques résiduels et conditions contractuelles. Une PoC synthétique ne suffit pas à démontrer la compatibilité réelle.

**C — données réelles et service :** qualifier les traitements, rôles, pays et accès support/sauvegarde, version applicable des textes et formalités ; obtenir les autorisations pertinentes avant traitement/transfert. Contracter exploitation, niveaux, support, sortie et coûts ; exécuter et revoir sauvegarde/restauration avec réconciliation des droits et exercice incident. Établir objectifs de service motivés et mesures ; aucun 200, copie ou capture d’écran ne prouve reprise ou révocation globale. Les portes sont cumulatives pour production.

## 5. Déclencheurs de réorientation
Si l’application ne peut pas fermer ses accès directs, si le contrôle MFA/récupération ou le retrait exigé ne peut pas être démontré, si une voie accessible et sûre est impossible, si traitement/transfert ne peut pas être autorisé, si pas d’opérateur/reprise, ou si coût complet est insoutenable, corriger le périmètre, choisir une autre alternative ou ne pas lancer. Si étude terrain n’établit pas de valeur par rapport à l’existant, envisager statu quo ou service d’accompagnement plutôt qu’un nouveau produit. Pas de mécanisme « MVP » pour repousser une sécurité essentielle.

## 6. Décision proposée et résultats de l’audit
**Orientation mise à jour :** l’utilisateur autorise le travail par sprints; le profil et la valeur visés restent à établir. Voir [Phase 3 — analyse stratégique](../01-DISCOVERY/PHASE-3-ANALYSE-STRATEGIQUE.md). Une revue globale demeure nécessaire avant cible réelle/pilote/production; la recommandation d’un segment n’est pas une approbation de marché.

L’[audit P18](COHERENCE_AUDIT.md) a identifié et corrigé plusieurs renvois sémantiques incorrects aux risques dans les matrices P13/P16 et tests P14/P15 ; les exigences et tests n’ont pas changé et restent non exécutés. Audit automatisé des liens internes et complétude d’identifiants réalisé ; la vérification documentaire n’est ni un test produit ni une preuve de sécurité. Des documents historiques peuvent décrire les étapes de recherche telles qu’elles existaient au moment de leur rédaction.

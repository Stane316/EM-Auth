# P18 — Backlog de préparation et construction
**Version :** 1.0 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Rapport](MVP_READINESS_REPORT.md) · [Exigences](../04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) · [Preuves](../07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md) · [Architecture](../06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md) · [Runbooks](../08-OPERATIONS/INCIDENT_AND_RECOVERY_RUNBOOKS.md). Aucun ticket n’est autorisé, attribué ou exécuté ; ordre logique et effort relatif ne sont ni calendrier ni engagement financier.

## Convention de passage
Priorités : **P0** indispensable avant le périmètre concerné ; **P1** utile mais différable seulement si les résultats P0 sont obtenus autrement ; **P2** ultérieur. Les tâches P0 peuvent être conduites en parallèle sous mandats et avec données synthétiques. Dépendances et livrables doivent être remplis, vérifiés par rôles compétents et liés aux tests avant de changer le statut ; aucun contrôle sécurité ne devient facultatif du seul fait de l’ordonnancement. N/A exige décision justifiée et contrôle équivalent.

| ID / priorité | Travail et dépendances | Responsable candidat à désigner | Livrable / critère de sortie et preuve |
|---|---|---|---|
| B00 P0 | Revue globale directeur : options, périmètre, contraintes et limites. | Directeur / porteur | Décision documentée d’orientation, sans confondre approbation et preuve technique. |
| B01 P0 | Recherche terrain et comparaison existant ; dépend B00 pour engagement réel. | Produit / propriétaire client | Besoin et application/alternatives documentés ; scénario à poursuivre ou abandon justifié, P02. |
| B02 P0 | Obtenir autorisation écrite d’accès et tests, inventaire routes/versions et propriétaires. | Propriétaire application / sécurité | Profil P09 rempli, inventaire de cibles et mandat ; T13-01/02. |
| B03 P0 | Qualifier traitements, acteurs, pays, formalités, transferts et incidents, conseil/APDP si requis. | Responsable de traitement à qualifier / conseil | Registre P03, avis et autorisations applicables avant données réelles ; T13-24/25/35. |
| B04 P0 | Comparer faisabilité et coût total, équipe, support, RTO/RPO et réversibilité. | Directeur / finance / opérateur | P11 rempli avec devis et inconnus, périmètres comparables ; T13-28/29/32/33. |
| B05 P0 | Qualifier source identité, cycle, preuve et récupération ; B01/B02. | Autorité identité / sécurité | Procédure d’identification, perte et double contrôle ; T13-03/04/08/09/10. |
| B06 P0 | Évaluer IdP, protocoles et architectures contre portes P08/P09, y compris existant ; B02/B04. | Architecte / client / sécurité | Choix motivé, versions et essais INT09 réels autorisés, scénarios négatifs ; T13-16/17/36. |
| B07 P0 | Établir MFA forte et accessible pour privilèges, politique pour autres et anti-abus ; B05/B06. | Sécurité / opérateur | Tests forts et rejets OTP seul, enrôlement, aide et parc ; T13-05/06/07/20 et UXT14. |
| B08 P0 | Concevoir contrôle serveur, session et accès directs, protection des jetons ; B06. | Propriétaire RP/API / architecte | Contrats réels et, si API HTTP retenue, OpenAPI versionné, revus ; T13-14/15/18/19/36. |
| B09 P0 | Implémenter ou qualifier suspension et retrait sur chaque cible incluse ; B02/B05/B08. | Opérateur / propriétaires RP/API | Inventaire et seuils par cible, test refus réel et suivi INCONNU, T13-11/12/13 ; aucune voie manuelle hors seuil. |
| B10 P0 | Définir CI séparant code non fiable, revue et preuves ; B04/B06. | Équipe ingénierie / sécurité | CI réellement configurée/testée selon P16, source et artefact reliés, droits et secrets protégés ; T13-34. |
| B11 P0 | Établir journal, supervision, support, sauvegarde, clés, reprise et exercice incidents ; B03/B04/B06. | Opérateur / client / sécurité | Retests et preuves expurgées T13-21–29/35 et OP17 ; restauration et réconciliation réelles avant production. |
| B12 P0 | Évaluer parcours complets avec utilisateurs/appareils autorisés et technologies d’assistance ; B07/B08. | UX / client / sécurité | UXT14 exécutés, obstacles corrigés, portée WCAG auditée si revendiquée ; T13-30/31. |
| B13 P0 | Revue de sécurité et interop indépendantes et recette ; B02–B12. | Relecteur sécurité compétent / décideur métier | P04–P17 applicables exécutés, anomalies bloquantes fermées, résidus et acceptation documentés ; pas de recette sur documents seuls. |
| B14 P0 | Pilote réel puis préparation production uniquement après portes du rapport et autorisations ; B13. | Client / opérateur / directeur selon mandat | Consentements et droits requis, exploitation contractée, preuve de seuils et de reprise avant ouverture ; suivi post-pilote. |
| B15 P1 | Automatisation SCIM, console ou surveillance avancée si rentables. | Produit / ingénierie | Méthode manuelle antérieure doit satisfaire tous les P0 ; sinon automatisation ou autre solution devient P0. |
| B16 P2 | Deuxième application, mutualisation, langues et expansion régionale. | Produit / direction | Besoin démontré, isolation, analyse locale et TCO, nouvelle revue de risque ; pas de promesse de conformité régionale. |

La priorité d’un livrable automatisé peut évoluer selon volume ou criticité ; les exigences de sécurité sous-jacentes restent indispensables. Une PoC en amont peut s’appuyer sur données fictives et autorisations, mais ne prouve pas le comportement d’une application réelle ; ne pas confondre préparation de PoC et implémentation approuvée.

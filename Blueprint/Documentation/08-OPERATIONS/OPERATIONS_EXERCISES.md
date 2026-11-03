# P17 — Plan d’exercices d’exploitation et incidents
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Guide](OPERATIONS_GUIDE.md) · [Runbooks](INCIDENT_AND_RECOVERY_RUNBOOKS.md) · [Preuves P16](../07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md) · [Essais P10](../03-TECHNOLOGY-RESEARCH/DEPLOYMENT_EXERCISES.md). **16 exercices OP17 proposés, tous NON EXÉCUTÉS.**

## Protocole
Avant exercice : mandat écrit du propriétaire et des fournisseurs, sécurité, périmètre et tiers, jeu de comptes synthétiques, risques/limites de charge et coût, canal, plan d’arrêt, opérateur et suppléant, point de reprise. Débuter isolé ; production, tests destructifs, données réelles et notifications externes seulement si explicitement autorisés et obligations P03 remplies. Capturer date, heure, acteur, versions/configurations, attentes, seuils convenus, observations par cible, preuve expurgée, divergence, décision et retest. Statuts PASS, FAIL, INCONNU, NON APPLICABLE justifié, NON EXÉCUTÉ ; une sonde ou une cible non observée ne permet pas PASS.

| ID / référence | Scénario et précondition | Critère et preuve attendus |
|---|---|---|
| OP17-01 / REQ-13-28 | Défaillance de l’opérateur principal ; relais fictif préautorisé. | Suppléant joint sur canal vérifié, mandate/permissions et escalade tracés ; hors plage inconnue tant que non contractée. |
| OP17-02 / REQ-13-29 | Sonde synthétique de parcours et compteur d’échecs. | SLI calculable avec population, exclusions, horloges et pannes de collecte identifiées ; aucun objectif inventé. |
| OP17-03 / REQ-13-22/23 | Éteindre collecte d’audit dans environnement isolé. | Silence détecté et signalé par voie indépendante, accès journaux limités, absence de secrets dans preuves. |
| OP17-04 / REQ-13-05/08 | Facteur administrateur perdu et usurpateur fictif. | Suspension, identité indépendante et double contrôle ; pas de MFA affaiblie, notification et refus observés. |
| OP17-05 / REQ-13-11/12 | Ordre retrait fictif, IdP/RP/API accessibles. | Dernier refus par cible horodaté depuis ordre autorisé, comparé au seuil contracté ; 200 seul insuffisant. |
| OP17-06 / REQ-13-12/21 | Une cible de retrait isolée ou inaccessible. | État INCONNU, escalade, pas de confirmation globale ni accès sensible autorisé si état requis indisponible. |
| OP17-07 / REQ-13-18/19 | Fermeture RP, rejouer ancien cookie et tester autres sessions. | Refus RP confirmé et état séparé IdP/autres RP/API ; communication exacte. |
| OP17-08 / REQ-13-26 | Vérifier copies, permissions et clés fictives ; tentative de restauration isolée. | Copies déchiffrables, intégrité/accès et contrôles séparés observés, pas simple job vert. |
| OP17-09 / REQ-13-27 | Sauvegarde fictive puis retrait de rôle et facteur puis restauration. | Réconciliation de l’historique et refus de session, rôle et facteur révoqués par cible avant réouverture. |
| OP17-10 / REQ-13-27/21 | Historique de changements post-sauvegarde absent ou douteux. | Accès concernés restent fermés ; requalification autorisée et incident documentés. |
| OP17-11 / REQ-13-29 | Simuler panne et chronométrer restauration sûre, point de données et réconciliation. | Temps et perte observés comparés à RTO/RPO convenus ; objectifs absents = INCONNU. |
| OP17-12 / REQ-13-35 | Incident fictif avec données potentiellement personnelles. | Alerte immédiate au rôle responsable, qualification, dossier expurgé et vérification juridique ; pas de notification réelle non autorisée. |
| OP17-13 / REQ-13-21/36 | Secret de service fictif compromis ; révocation puis rotation. | Ancien secret refusé côté émetteur, consommateurs mis à jour, preuve sans valeur du secret. |
| OP17-14 / REQ-13-16/36 | Clé de signature fictive compromise, caches RP/API. | Ancienne clé cessée d’être acceptée selon profil, sessions/jetons évalués ; chaque cible non observable = INCONNU. |
| OP17-15 / REQ-13-21 | Coupure réponse après effet puis retour réseau. | Pas de replay aveugle ; consultation autorisée, preuve ou escalade d’état inconnu ; doublon distant non supposé absent. |
| OP17-16 / REQ-13-32/33 | Simuler sortie et TCO des variantes avec paramètres fictifs. | Export et ré-enrôlement autorisés, coûts et inconnus documentés ; aucune hypothèse présentée comme prix client. |

Exercices ne remplacent pas la suite P13–P16, revue sécurité ou obligations P03. Chaque essai exige responsable et preuve ; aucun résultat n’est affirmé. Production conditionnée à restauration et procédures effectivement exercées, retests et acceptation par acteurs mandatés.

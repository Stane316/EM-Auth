# P10 — Plan d'exercices déploiement et exploitation
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Modèles P10](DEPLOYMENT_MODELS.md) · [Fiche de service](SERVICE_MODEL_WORKSHEET.md) · [Tests révocation P07](../02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md) · [Tests interop P09](INTEGRATION_INTEROP_TESTS.md). **Les 12 exercices sont NON EXÉCUTÉS.**

## Cadre et preuve
Accès écrit, propriétaire, systèmes et limites, fenêtre, méthode et arrêt convenus avant tout environnement tiers ; essais uniquement en environnement isolé fictif au départ et sans données réelles ni dépenses ou comptes externes non autorisés. Les exercices destructifs, DNS, bascule ou coupures ne se font jamais sur production sans mandat exprès, procédure et retour arrière. Les données synthétiques n'éliminent pas automatiquement toute donnée personnelle de télémétrie d'opérateur : P03 s'applique à l'analyse. Le laboratoire ne prouve pas le fonctionnement du service réel.

Enregistrer date et environnement exact, version, acteurs et mandats, périmètre/ressources, préconditions, étapes approuvées, attendu, observé, heures et incertitudes, journal expurgé, résultat PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ, responsable, anomalies et retest. Ne conserver ni tokens, mots de passe, secrets, clés ou données personnelles inutiles ; toute cible non observée = INCONNU.

| Essai | Scénario et prérequis | Critère à observer |
|---|---|---|
| DPT10-01 → DEP-01 | Simulation d'alerte puis relais entre client, opérateur et fournisseur fictifs ; vérifier mandat et coordonnées. | Une personne responsable par tâche critique, relais joignable pendant couverture contractée ; absence de responsable = échec. |
| DPT10-02 → DEP-02 | Cartographier flux de test et comparer pays/tiers/support/sauvegarde au contrat et registre P03. | Toutes destinations et accès identifiés et autorisés ; données et finalités minimisées ; inconnu signalé avant réel. |
| DPT10-03 → DEP-03 | Interrompre réseau entre app et IdP uniquement en laboratoire, avec sessions existantes et API. | Nouvelle authentification et actions sensibles se comportent selon P07 ; pas de mode hors ligne promis, temps de détection et effets mesurés. |
| DPT10-04 → DEP-03 | Indisponibilité contrôlée IdP et service de MFA fictifs ; exercer accès d'urgence administratif. | Aucune désactivation générale du MFA ; accès d'urgence indépendant de la dépendance testée et journalisé ; échecs et couverture enregistrés. |
| DPT10-05 → DEP-04 | Restaurer en environnement isolé base, config, versions et clés fictives depuis copie hors ligne/isolée. | Contrôle intégrité et parcours IAM→RP→API valides ; chronométrer et comparer aux objectifs futurs ; l'absence d'objectif ne signifie pas PASS métier. |
| DPT10-06 → DEP-04 | Après point de sauvegarde fictif, désactiver utilisateur et retirer droit puis restaurer à ce point. | Avant réouverture, réconciliation prouve que compte et droit restent refusés ; sinon pas de mise en service. |
| DPT10-07 → DEP-05 | Couper collecte de logs ou sonde de parcours et déclencher une anomalie fictive. | Perte de visibilité détectée et escaladée selon couverture ; sonde absente marquée données manquantes, pas succès ; aucun secret exposé. |
| DPT10-08 → DEP-05 | Exercice de compromission de clé fictive et incident de données, sans notification réelle. | Isolation, rotation/confiance, preuve expurgée et rôles de notification P03 identifiés ; aucune conformité juridique présumée. |
| DPT10-09 → DEP-06 | Mise à jour de test puis rollback, avec changement de rôle entre versions. | Compatibilité et accès métier contrôlés ; droits retirés non rétablis, temps et écritures perdues documentés. |
| DPT10-10 → DEP-06 | Export et migration fictive vers second environnement ; ré-enrôlement et sortie fournisseur simulés. | Mapping et droits rapprochés, facteurs non portables repris selon P06 ; coût/délai et limites de contrat renseignés. |
| DPT10-11 → DEP-07 | Définir SLI d'authentification sur jeu synthétique incluant identifiants faux, panne et sonde absente. | Numérateur, dénominateur, exclusions et données manquantes corrects ; aucun chiffre n'est un SLA réel. |
| DPT10-12 → DEP-07 | Compléter modèle TCO avec devis autorisés ou données fictives explicitement marquées, tester croissance et HA. | Postes, responsabilités, coûts de sortie et inconnus identifiés ; pas de TCO total prétendu complet si poste critique inconnu. |

Un PASS d'exercice ne vaut que pour son environnement et scénario. Avant pilote et exploitation, répéter ce qui est applicable sur une application et infrastructure véritables **autorisées**, définir seuils et procédures et consigner décision. Aucun exercice n'est réputé réussi ici.

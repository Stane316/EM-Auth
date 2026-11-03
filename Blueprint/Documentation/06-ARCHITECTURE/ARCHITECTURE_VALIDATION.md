# P15 — Revue d’architecture, interopérabilité et tests
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Architecture](SYSTEM_ARCHITECTURE.md) · [API](API_CONTRACTS.md) · [P09 essais](../03-TECHNOLOGY-RESEARCH/INTEGRATION_INTEROP_TESTS.md) · [P13 traçabilité](../04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md). Les 20 essais suivants sont **NON EXÉCUTÉS** ; les tests n’ont pas été simulés ni réalisés.

Avant essais : autorisation du propriétaire et des tiers, environnement isolé et données fictives, mandat et coût, fenêtre, opérateur, plan d’arrêt et absence de secrets dans preuves ; production et données réelles seulement après autorisations et portes P03. Relever variante/version/configuration, responsabilité, préconditions, mesures, trace expurgée, résultat attendu/observé, statut PASS / FAIL / INCONNU / NON APPLICABLE justifié / NON EXÉCUTÉ et retest. Fixer seuils et périmètre de service avant mesure ; aucun PASS si cible non observée.

| Test | Référence exigence et risque | Scénario / critère attendu |
|---|---|---|
| AT15-01 | REQ-13-01/17 ; R52/R73 | Cartographier routes et essayer accès direct et identité forgée ; toute route du périmètre est contrôlée, accès direct non autorisé refusé. |
| AT15-02 | REQ-13-03/04 ; R30/R31 | Source fictive, deux sujets même e-mail, invitation expirée ; aucune fusion/activation automatique, escalade. |
| AT15-03 | REQ-13-05/20 ; R19/R28/R55 | Action sensible avec OTP seul, preuve fraîche absente ou ancienne ; refus sans baisse de MFA. |
| AT15-04 | REQ-13-08 ; R30/R35 | Reprise sensible sans preuve indépendante ou même approbateur ; refus, aucun facteur activé. |
| AT15-05 | REQ-13-16 ; R49 | Si OIDC, parcours nominal Code+PKCE et validation issuer/audience/signature/nonce/expiration selon profil. |
| AT15-06 | REQ-13-16 ; R49 | Si OIDC, mauvais état, verifier, issuer, redirect ou replay ; aucune session. |
| AT15-07 | REQ-13-36 ; R40/R50 | Envoyer ID token ou access token mauvaise audience/émetteur/expiration à API ; refus. |
| AT15-08 | REQ-13-14 ; R23 | Changer ID objet, rôle ou organisation ; refus côté ressource y compris API directe. |
| AT15-09 | REQ-13-14/15 ; R23/R81 | Modifier propriété interdite et accéder fonction admin sans rôle ; refus, pas de mass assignment. |
| AT15-10 | REQ-13-18/19/31 ; R36/R39/R66 | Fixation, CSRF, fin RP et rejeu cookie ; refus après fin serveur et aucune promesse globale. |
| AT15-11 | REQ-13-11/12 ; R37 | Ordre autorisé et mesure jusqu’au refus réel par IdP, RP et API avec seuils convenus ; une cible inobservée = INCONNU. |
| AT15-12 | REQ-13-12/21 ; R58 | Cible indisponible après ordre ; statut non confirmé, action sensible non accordée, escalade. |
| AT15-13 | REQ-13-12 ; R87 | Coupure après effet distant avant accusé ; statut inconnu, lecture et réconciliation ; aucun doublon présumé absent. |
| AT15-14 | REQ-13-12/21 ; R87 | Deux requêtes simultanées même clé puis contenu différent ; une opération locale, conflit pour changement, aucune divulgation inter-acteur. |
| AT15-15 | REQ-13-21/27 ; R87/R59 | Crash avant émission, après effet et perte / expiration registre déduplication ; ne pas réexécuter sans preuve, escalader. |
| AT15-16 | REQ-13-22/23 ; R60/R69 | Examiner journaux de callback, proxy, erreurs et support ; aucun secret ni code, accès non autorisé refusé, perte signalée. |
| AT15-17 | REQ-13-26/27 ; R59 | Restaurer sauvegarde antérieure à retrait ; réconciliation avant réouverture, aucune résurrection ; état inconnu = fermé. |
| AT15-18 | REQ-13-24/25 ; R57 | Vérifier flux fictifs, champs, durées, destinataires et contrats ; inconnues déclarées, aucun traitement réel non autorisé. |
| AT15-19 | REQ-13-30/31 ; R82/R84 | UI et composants tiers sur appareils/utilisateurs autorisés ; chemin accessible et sûr ou cas invalide. |
| AT15-20 | REQ-13-01/34 ; R88 | Configuration endpoint non approuvée, IP interne, redirections et API tierce malveillante ; SSRF et accès non mandatés refusés, inventaire tenu. |

## Revue de sécurité et interopérabilité
Revue par acteurs sécurité, propriétaire application, opérateur, responsable identité et données, avec limites, menace, privilèges, isolation, clés, flux et gestion de pannes. Vérifier preuves des tests P04–P10 et P13–P14 ; démonstration positive et négative avec versions et configurations réelles dans environnement autorisé, y compris tâches déconnexion et retrait effectif. Évaluer résidus et propriétaire du risque. Si protocole non applicable, consigner justification et contrôle équivalent, jamais marquer PASS. Cohérence d’architecture et contrats ne démontre pas interopérabilité ; P15 est clôturée sur le plan documentaire seulement.

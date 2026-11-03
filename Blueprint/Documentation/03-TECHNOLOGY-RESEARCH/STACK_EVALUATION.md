# P11 — Plan d'évaluation des ensembles techniques et coûts
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Étude](STACK_AND_COST.md) · [Modèle TCO](TCO_MODEL.md) · [Essais P08](IAM_POC_PLAN.md) · [P09](INTEGRATION_INTEROP_TESTS.md) · [P10](DEPLOYMENT_EXERCISES.md). **12 essais proposés, tous NON EXÉCUTÉS.**

Avant tout essai : autorisation de l'environnement et des comptes, limites de dépense, jeux synthétiques, périmètre et fenêtre ; tests invasifs ou production exigent mandat exprès. Aucune donnée réelle ou accès client sans autorisation et portes P03. Noter responsable, date, scénario, code/version/digest, hypothèses, étapes, résultat observé, mesure, seuil arrêté, preuves expurgées, PASS/FAIL/INCONNU/NON APPLICABLE justifié ou NON EXÉCUTÉ, anomalie et retest. Un laboratoire ne prouve pas la faisabilité en production.

| ID / exigence | Essai et prérequis | Critère / traitement |
|---|---|---|
| STE11-01 / STK-01 | Décrire A–D à fonctionnalité, sécurité, support et période comparables. | Identifier écarts et inconnus ; aucune option n'est qualifiée si contrôle essentiel omis. |
| STE11-02 / STK-02 | Inventaire de versions/licences directes et transitives sur artefact fictif, horizon de support. | Identifier dépendances, obligations et EOL ; droits incompatibles ou support absent bloquent. |
| STE11-03 / STK-03 | Sessions BFF fictives, vérifier cookies, absence de jetons en navigateur/log et CSRF sur actions d'état. | Requête forgée refusée ; session et rotation contrôlées, aucun secret dans preuve. |
| STE11-04 / STK-03 | Essayer XSS et ressources dangereuses sur UI fictive, en incluant logs et CSP. | Payloads testés neutralisés et session non exposée directement ; pas de conclusion sécurité absolue. |
| STE11-05 / STK-04 | Appliquer tests P08/P09 puis retrait P07 sur IdP, RP et API fictifs. | Confirmer chaque cible et mesurer délai ; INCONNU pour cible non observée. |
| STE11-06 / STK-05 | Restaurer base et configuration fictives isolées, après retrait d'un rôle. | Rapprocher droits depuis source fiable avant réouverture ; RTO/RPO mesurés comparés seulement aux seuils convenus. |
| STE11-07 / STK-06 | Rotation d'un secret fictif, permission et panne de service de secrets. | Ancien secret refusé après délai observé ; aucun secret dans artefacts/log ; procédure secours validée dans le périmètre. |
| STE11-08 / STK-06 | Simulation de PR non fiable et pipeline à permissions minimales ; éventuelle fédération OIDC. | PR ne peut accéder aux secrets ni rôle prod ; claims et droits bornés ; aucun accès réel. |
| STE11-09 / STK-07 | Appliquer analyse de vulnérabilité sur inventaire fictif avec avis de test et évaluer licence/support. | Anomalie détectée, justifiée et tracée, faux positifs et éléments inconnus explicités. |
| STE11-10 / STK-08 | Contrôler formules avec exemple fictif et arrondis/quotas de contrat simulé. | Exemple A = B = 480 ; pas de double compte ou coût manquant assimilé à zéro. |
| STE11-11 / STK-08 | Fournir trois ensembles d'hypothèses simulées, inclure personnel, sortie et évolutions. | Recalcul reproductible avec sources/conditions, sensibilité et inconnus ; pas de validation budget automatique. |
| STE11-12 / STK-09 | Exporter comptes fictifs et migrer une intégration entre environnements de test. | Correspondance droits, preuves de ré-enrôlement et sortie ; facteurs non présumés transférables. |

Toute conclusion ne vaut que pour versions, configuration et données testées. Les critères et seuils métier manquants restent inconnus ; aucune exécution, licence ou CVE d'un composant réel n'a été vérifiée ici.

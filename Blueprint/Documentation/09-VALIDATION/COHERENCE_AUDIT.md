# P18 — Audit documentaire de cohérence et traçabilité
**Version :** 1.0 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Rapport final](MVP_READINESS_REPORT.md) · [Matrice P13](../04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) · [Matrice des preuves P16](../07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md) · [Registre des risques](../00-GOVERNANCE/RISK_REGISTER.md).

## 1. Périmètre et méthode réellement effectuée
Audit local du dossier Markdown : inventaire, analyse des chemins et ancres Markdown relatives via extraction des liens et comparaison aux titres, dénombrement des 36 identifiants REQ-13 et T13 dans P13/P16, lecture de cohérence ciblée du registre des risques et des matrices P13, P14 et P15 ; correction des incohérences identifiées. Comptage, liens et intégrité de l’archive ne constituent ni analyse exhaustive sémantique, ni validation externe des sources, du produit ou de l’accessibilité. Pas d’essai de système réel, de PoC, de traitement réel, de revue de sécurité indépendante, ni de confirmation des prix ou du droit courant.

## 2. Constat significatif corrigé
Certaines lignes des matrices P13/P16 utilisaient des **risques existants mais de signification différente** : par exemple R21 décrit la révocation après désactivation et non le contrôle d’objet métier ; R40 concerne type/émetteur de jeton, non fraîcheur d’authentification ; R33 concerne le secours privilégié, pas l’usurpation de récupération. La seule existence d’un ID n’établit pas la cohérence de son sens.

Correction : matrice P13 et recopie P16 ajustées pour les 36 exigences selon le registre ; références de risques erronées repérées dans tableaux P14 et P15 rectifiées. Aucun identifiant de risque redéfini, aucune exigence ni aucun critère de test modifié. Les contrôles restent NON EXÉCUTÉS. La revue est ciblée : d’autres associations dans les documents historiques peuvent encore nécessiter une vérification au cas concret ; prendre le registre comme source du sens des risques. Aucune correction ne prouve la pertinence complète du modèle face au cas réel.

## 3. Traçabilité et limites
- Les 36 REQ-13 correspondent aux T13-01–36 dans les deux matrices, avec besoin M01–M13, composant/parcours, risque, essai et preuve attendue. Cette couverture est une **complétude d’étiquetage**, non la preuve que tous les scénarios utiles ou tous les systèmes tiers sont couverts.
- Les exigences conditionnelles de fédération/passerelle/jetons restent soumises à l’applicabilité et à un contrôle équivalent justifié, non supprimées. Réévaluer par variante et version réelle.
- P14 = 13 écrans et 18 essais UXT14 ; P15 = 20 AT15 ; P17 = 16 OP17 ; identifiants proposés, non exécution. M01–M13 et toutes les exigences sont des recommandations candidates, aucune approbation directeur implicite.
- Toutes les sources ont des limites de date, d’accès et de portée dans le registre. Le PDF APDP P17 non accessible en lecture directe n’a été consulté que par extrait ; notification, articles et version consolidée nécessitent expertise locale. Aucune législation sectorielle automatiquement applicable.

## 4. Cohérence des orientations
L’existant est baseline, solution dédiée option de travail, SaaS/hybride et passerelle restent alternatives conditionnelles ; OIDC Code + PKCE et BFF ne sont pas retenus comme obligatoires pour toutes applications. L’instruction du directeur sur domaine/hébergement/coût ne fixe ni opérateur, ni budget, ni infrastructure. Pas de promesse d’authentification hors ligne, retrait immédiat ou conformité. La preuve de retrait est exigée par cible ; 200 d’une révocation, un affichage ou une signature seule ne prouvent pas sécurité globale. Le statut **BLOCKED** se rapporte au MVP cible et aux portes réelles, pas aux recherches, cadrage ou PoC autorisées.

## 5. Résultat de vérification technique
Voir [résultats de contrôle](LINK_AND_TRACE_AUDIT.md), générés après ajout des livrables P18. Le contrôle des ancres repose sur un calcul local de titres Markdown, pas sur le moteur de chaque plateforme ; ne vérifie ni URLs externes, ni qualité des contenus ou dates des sources. Voir aussi [bilan P18](../00-GOVERNANCE/P18_PHASE_REPORT.md).

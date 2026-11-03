# Sous-sprint 07.3 — Tests d'abord et conception de CI sûre

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Après mandat, écrire avant les contrôles à créer les tests exécutables des politiques de sécurité et concevoir une chaîne de vérification isolée. Distinguer preuves locales, outils, forge et revue humaine.

## Entrées
[07.1](SS-07-1-MANDAT-ETAT.md), [07.2](SS-07-2-DEPENDANCES-DURCISSEMENT.md), [stratégie de tests](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md), [chaîne CI P16](../../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md), [portes de preuves](../../../EM-AUTH/07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md).

## Activités
1. Définir les préconditions : droits, environnement valide, outils, version, périmètre et jeux fictifs ; définir chaque assertion avant la règle ou configuration correspondante.
2. Après autorisation d'écriture et d'exécution, écrire les tests de contrôle manquant, exécuter au moins le nominal pertinent sur environnement valide et consigner l'échec attendu ; runtime, outil ou forge inaccessible = BLOCKED/INCONNU, pas rouge fonctionnel.
3. Préparer des tests négatifs : marqueur de secret synthétique non fonctionnel, permissions excessives, contribution non fiable avec tentative d'accès privilégié, branche non revue, dépendance vulnérable fictive, artefact/digest non correspondant et défaut de journalisation. Un refus sûr déjà PASS doit être conservé, non affaibli pour fabriquer un rouge.
4. Définir isolation des runners, permissions minimales, séparation de l'exécution de contributions non fiables et des étapes privilégiées, caches et artefacts non fiables ; aucun secret de production. Prévoir provenance et SBOM selon disponibilité, sans revendiquer un niveau SLSA.
5. Examiner la forge et le plan effectivement disponibles ; établir qui peut modifier les règles, contourner, approuver et fusionner. Un auteur unique ou une règle non disponible ne prouve pas une revue indépendante techniquement imposée.
6. Si CI non autorisée ou indisponible, décrire tests locaux possibles et marquer CI et branche BLOCKED/NON EXÉCUTÉES. Ne pas créer de compte ou sélectionner un plan payant sans accord.
7. Rejouer les mêmes assertions après changement ; ne pas supprimer ou affaiblir un test pour obtenir PASS. Toute correction légitime doit être documentée et retestée.

## Fiche de preuve type

| Champ | Exemple documentaire |
|---|---|
| Scénario | S07-T03 — détecter un marqueur synthétique non fonctionnel. |
| Préconditions | Outil et fixture autorisés, règle de test dédiée si le scanner ne reconnaît pas le marqueur. |
| Assertion | Contrôle observé détectant/bloquant la fixture sans divulgation de vrai secret. |
| Avant/après | Résultats réellement observés ; un contrôle déjà actif peut passer initialement ; panne d'outil = BLOCKED. |
| Limite | Le test ne démontre pas la détection universelle de toutes les fuites. |

## Critères et sorties
Tests exécutables et résultat initial pertinent établis avant 07.4 ; préconditions, scénarios et catégories de preuve identifiés. Livrables futurs : catalogue de tests, architecture CI candidate, preuves initiales et lacunes ; transmettre à [07.4](SS-07-4-CONTROLES-FORGE.md).

## Risques
Vrai secret dans une fixture, outil absent déclaré PASS, artefact de PR non fiable exécuté en contexte privilégié, contrôle manuel présenté comme protection technique. Chaque écart interdit la conclusion correspondante.

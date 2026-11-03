# P16 — Portes et dossier de preuves de livraison
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Stratégie](TEST_STRATEGY.md) · [Matrice 36 exigences](REQUIREMENT_TEST_EVIDENCE.md) · [Plan P15](../06-ARCHITECTURE/ARCHITECTURE_VALIDATION.md). Ceci est un modèle, pas une recette ou livraison effectuée.

## 1. Portes candidates
| Porte | Entrée et preuves indispensables | Décision si absent |
|---|---|---|
| G16-0 — préparation | Mandats, périmètre, architecture/protocoles candidats, environnements, données fictives, capacité et budget ; critères et responsable du risque. | Recherche peut continuer ; pas de tests réels sans autorisation. |
| G16-1 — fusion | Revue distincte, code/config protégés, contrôles pertinents, tests des risques touchés, écarts traités. | Fusion bloquée si contrôle requis absent, FAIL ou inconnu. |
| G16-2 — candidat | Source/révision, artefact et digest, provenance et SBOM selon politique ; scans, tests composant/intégration et preuve d’intégrité. | Promotion bloquée si preuve essentielle absente ou digest non concordant. |
| G16-3 — sécurité / interop | P04–P10/P13–P15 applicables exécutés sur composants et configurations réels autorisés ; risques et failles traités, revue indépendante compétente. | Aucune validation pilote si contrôle essentiel échoue ou preuve indisponible. |
| G16-4 — recette et exploitation | 36 exigences candidates examinées, T13 et preuves ; P14, sauvegarde/restauration, support, droits/traitements, coûts et seuils ; recette et risques résiduels par acteurs mandatés. | Non-livraison de service réel tant que portes de sécurité et d’autorisation non remplies. |
| G16-5 — promotion | Accord du propriétaire de l’environnement, même artefact testé et vérifié, configuration cible revue, surveillance et plan de retour. | Pas de déploiement automatique par défaut ; incident et requalification si écart. |

Un besoin non applicable ne s’efface pas : analyse de variante, approbation, test ou contrôle équivalent, justification et lien exigés ; un risque critique non couvert n’est jamais fermé par N/A. Une revue indépendante signifie séparation effective de l’auteur et compétence ; prestataire externe non exigé par défaut, mais budget et disponibilité non présumés. Détails contractuels et pouvoir de décision sont à attribuer avant livraison, sans interrompre P17–P18.

## 2. Modèle de fiche d’exécution à dupliquer
```text
ID / exigence / version du test :
Scénario et périmètre / type de preuve :
Mandat, autorité du propriétaire, fenêtre et limites :
Candidat : commit, digest de l’artefact, versions IdP/RP/API, configuration :
Environnement et jeux de données synthétiques :
Préconditions et étapes (incluant négatifs) :
Critère attendu et seuil convenu, si applicable :
Observation, date et horodatage, cibles réellement observées :
Verdict : PASS / FAIL / INCONNU / NON APPLICABLE justifié / NON EXÉCUTÉ :
Preuves expurgées, emplacement et intégrité / accès / durée :
Écart, propriétaire, correction, retest et décision :
```
Ne pas remplir observation ou verdict PASS avant exécution. Candidats, environnements et preuves avec identifiants de secrets doivent être expurgés ; le digest identifie un artefact mais ne prouve pas que le résultat du test lui correspond sans chaîne de traçabilité.

## 3. Composition du dossier de release
1. Portée, version et responsabilités (source, binaire/image par digest, IdP/RP/API et configuration, limites des tiers et accès) ; mandat et exceptions signées.
2. Matrice des 36 exigences P13, cas P04–P15 applicables, preuve expurgée, date, verdict, retests et anomalies ; pour chaque cible de retrait seuil et moment depuis ordre autorisé jusqu’au dernier refus, ou INCONNU.
3. Revue sécurité, menace et accès directs ; résultats d’outils avec versions/règles et limites ; inventaire dépendances et licences, SBOM et provenance cohérents avec artefact ; versions de tiers et avis pertinents.
4. Interop réelle et compatibilité des profils, parcours UX et aide humaine, audit d’accessibilité annoncé avec portée et limite, tests autorisés ; aucune conformité déduite d’outils seuls.
5. Essais sauvegarde et restauration avec réconciliation des retraits, opérateur et relève, contacts, escalade, objectifs de service mesurés et convenus ; procédures incident et requalification.
6. Registre traitement, contrats de responsabilité, données et transferts selon P03, budget/TCO P11, décision de recette et risques résiduels, procédure de sortie et preuve de migration.

## 4. Traiter l’absence ou le changement
Un résultat sur simulateur, autre version, autre configuration ou autre cible ne valide pas automatiquement la version livrée. Changement critique de code, configuration, IdP, source, politique, clé ou chemin impose analyse d’impact, réexécution ciblée et si besoin revue complète. Test flaky : enquêter, isoler le problème et conserver l’incertitude ; ne pas répéter jusqu’au vert sans justification. Une dérogation non bloquante expirée ou sans propriétaire vaut anomalie ouverte. Aucune validation juridique, sécurité ou utilisateur n’est établie par ce modèle.

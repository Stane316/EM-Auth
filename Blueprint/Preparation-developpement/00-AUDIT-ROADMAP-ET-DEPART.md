# Audit de la roadmap et point de départ de l'implémentation

**Date : 4 novembre 2026. Verdict : NOT READY pour commencer la réalisation technique.** Périmètre : EM AUTH, pas EM MLOps. Cahier officiel [V3, p. 5–13](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf), approuvé selon l'utilisateur ; SHA-256 attendu `25c1e0513c80461e5855ae50c7dd08733ce45bcb684604bd39b9fc8eb931f1cf` ; [roadmap historique](../../EM-AUTH/10-ROADMAP/ROADMAP.md), [sprints](../Sprints/) et [consolidation](../Consolidation-Partie-I/00-REFERENCE-GLOBALE-EM-AUTH.md). Analyse des 58 fiches, de leurs 12 README et prompts : [registre d'examen](01-EXAMEN-PHASES-SOUS-SPRINTS.md). La lecture automatisée des textes ne constitue pas une validation sémantique exhaustive de tous les documents ni une inspection du dépôt GitHub réel.

## 1. Où commence le développement ? Réponse à trois niveaux

1. **Première écriture de code exécutable de préparation : S03.3**, après mandat d'écriture/exécution : créer les premiers tests du banc avant les configurations visées, puis observer un rouge fonctionnel valide ; un runtime absent ou une panne est BLOCKED. C'est du code de test et d'infrastructure, **pas encore une fonctionnalité EM Auth**. [Fiche 03.3](../Sprints/Sprint-03/SS-03-3-TEST-FIRST-CI.md).
2. **Première mise en place technique réelle : S03.4**, configuration du banc Keycloak/PostgreSQL réel avec identités fictives et réseau isolé ; livrable : environnement et configuration reproductibles + preuves. Ce n'est pas encore le BFF ni une intégration fonctionnelle. [Fiche 03.4](../Sprints/Sprint-03/SS-03-4-BANC-SYNTHETIQUE.md).
3. **Premier comportement d'application EM Auth explicitement prévu : S04.4**, après contrat OIDC S04.2, tests exécutables et rouge valide S04.3, banc S03 et mandat couvrant S04. Le premier incrément fonctionnel synthétique comprend **BFF Node/TypeScript/Express avec `openid-client`**, client OIDC Code+PKCE S256 pour Keycloak, session serveur, cookie/CSRF et ressource fictive qui refuse un accès non autorisé. Il est défini comme un paquet dans la fiche ; l'ordre interne des fichiers ou de la première fonction n'est pas fixé dans les sources et ne doit pas être inventé. [Fiche 04.4](../Sprints/Sprint-04/SS-04-4-INTEGRATION-BFF.md).

Le BFF S04 est un **prototype de laboratoire**, non l'implémentation du produit cible autorisée pour un client. La gouvernance distingue G1 pour la construction cible et G2 pour le laboratoire. L'emplacement exact de la première ligne de code *promue produit cible*, ultérieure à G1 et aux décisions de périmètre, n'est pas spécifié. Un projet existant découvert dans le vrai dépôt pourrait modifier la photographie réelle sans réécrire l'histoire de ce plan.

**Critères pour affirmer que l'implémentation a réellement commencé :** mandat explicite couvrant le sous-sprint, environnement et sources réels vérifiés, tests avant changement exécutés dans un environnement valide (refus préexistants maintenus), puis modification effective et identifiable d'un composant de l'application et preuve d'exécution associée. Pour annoncer la première fonctionnalité démontrée, il faut aussi rejouer les mêmes assertions avec succès, qualifier tests réels/doubles et obtenir validation humaine ; un plan, commit, simple installation ou test rédigé n'y suffit pas.

## 2. Cartographie par sprint

S01–S12 sont des dossiers de **plans non exécutés comme sprints**, non des résultats. Les recherches P01–P18 sont des travaux documentaires historiques. Les statuts suivants reposent sur les preuves de cet espace, non sur un dépôt tiers non consulté. Sous-sprints, objectifs, livrables, dépendances et critères individuels : [annexe](01-EXAMEN-PHASES-SOUS-SPRINTS.md).

| Niveau | Nature / problème | Livrable futur et dépendance principale | Développement effectif ? |
|---|---|---|---|
| P01–P18 | Recherche, spécification, évaluation, architecture, risques, coûts | Rapports et scénarios documentaires existants ; validation réelle non démontrée | Non |
| S01 | Cadrer et réconcilier décisions et cahier | État et matrice ; V3 déjà approuvée selon utilisateur, ne pas recréer le cahier | Non |
| S02 | Contraintes, données, frontières, risques | Dossier de risques et mandat G1/G2 ; besoin machine/acteurs | Non |
| S03.1–.2 | Mandat, capacité, versions/licences/digests | Fiche d'autorisation et matrice précise ; choix des patches non validés | Non |
| S03.3 | Tests-first et CI | Premiers tests exécutables du banc sous mandat | Code de test, pas fonctionnalité produit |
| S03.4–.5 | Banc et bilan | Keycloak/PostgreSQL réels, fictifs et preuves après G2 et tests | Infrastructure réelle de laboratoire, non BFF |
| S04.1–.3 | Autorisation, contrat OIDC et tests | Contrat, essais nominal/négatifs, rouge valide ; résultats S03 requis | Code de test, non comportement métier |
| S04.4–.5 | BFF, connexion, session, ressource et bilan | Première fonction applicative synthétique testée ; G2 couvrant S04 | **Oui, prototype**, pas produit cible |
| S05 | MFA et récupération | Tests puis configuration/comportements fictifs WebAuthn et double contrôle ; S04 | Oui, laboratoire |
| S06 | Cycle de vie / retrait | Refus mesuré par cible ; S05 et prérequis | Oui, laboratoire |
| S07 | Durcissement et CI | Contrôles de dépendances et forge ; S06, mandat | Oui, contrôles d'ingénierie |
| S08 | Sauvegarde et reprise | Restauration isolée réconciliée ; S07 | Exercices et composants contrôlés |
| S09 | MVP fictif, UX, intégration | Parcours intégrés et preuve E2E ; S08 | Oui, synthétique, pas pilote |
| S10 | Pilote autorisé | Bilan d'application réelle après conditions G3 et mandats | Intégration réelle distinctement autorisée |
| S11 | Exploitation | Dossier d'exploitation, exercice et décision G4 | Après autorisations appropriées |
| S12 | Économie, contrats, sortie | TCO, réversibilité, proposition d'offre et dossier G5 | Pas de commercialisation automatique |

## 3. Suffisance de la préparation

| Domaine | Existant et niveau | Lacune / conséquence |
|---|---|---|
| Vision, périmètre, stack | V3 approuvée selon utilisateur ; 13 modules et 36 exigences ; architecture et T13 documentés | Documentation n'est pas exécution ; plans et anciens registres parfois antérieurs à V3. |
| Architecture, flux, erreurs, sécurité | P04, P07, P09, P15–P17, consolidation et plans S02/S04/S06/S08 | Contrats par endpoint, magasin de session, configurations exactes, TLS local, opérations et preuve sur dépôt réel à arrêter avant code correspondant. Scalabilité/HA non promises. |
| Stack | Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS/TS/Express 5/`openid-client` 6, React 19/Vite, Vitest/Playwright retenus par V3 | Correctifs, digests, support, compatibilité et licences transitives à vérifier au démarrage de chaque incrément ; pas d'installation observée. |
| Jeux de données | Scénarios T13 et identités fictives prévus ; voir stratégie dédiée | Fixtures exactes, schémas, générateur/version, isolation et couverture non établis ; ML et entraînement non requis par V3. |
| Références existantes | P08, P09, P11, P13 et `SOURCE_REGISTER` ; analyse Cloud Secure déjà produite | Comparaison ciblée de code, licences et composants d'intégration incomplète ; [recherche complémentaire](02-RECHERCHE-TECHNIQUE.md). |
| Poste, services, CI | Exigences de préparation bien décrites | Poste, RAM/disque, moteur conteneur, accès, versions, réseau, secret, dépôt, capacité et politique sans PR **INCONNUS** ; pas de supposition à partir de l'ancienne sandbox. |
| Test-first et sécurité | Critères, scénarios négatifs et refus sûrs documentés | Tests exécutables du produit, rouge valide et preuve d'intégration réelle non attestés. |
| Validation et décisions | PDF et roadmap approuvés ; détails G1/G2 et étapes explicites dans gouvernance | Mandat S03, poste et autorisation G2 non établis ; G1, S04, GitHub, financement, support/pilote non établis. |

## 4. Divergences connues et traitement

Les README et plusieurs fiches S01–S12 parlent encore du cahier soumis/non approuvé et d'une stack uniquement recommandée. Les 12 prompts révisés donnent priorité au PDF V3 ; l'approbation rapportée ne rend pas les anciennes fiches exactes. Exemple S01.2 historique propose une version à soumettre, alors que son prompt révisé demande une revue du PDF sans nouveau cahier. Il faut lire ces fiches sous la notice V3 et signaler les contradictions, pas les appliquer aveuglément.

G0 documentaire rapportée comme satisfaite dans la consolidation ne signifie pas G1/G2. La documentation actuelle des 58 sous-sprints reste suffisamment structurée pour conserver la **numérotation officielle** ; des compléments ciblés sont proposés [ici](07-COMPLEMENT-ROADMAP.md), sans modifier le PDF ni réviser unilatéralement la roadmap validée.

## 5. Lacunes bloquantes

1. Dépôt réel, branche, travail non committé, droit d'accès et politiques GitHub inconnus ; pas de PR autorisée.
2. Préparation et arbitrages S01/S02 non clôturés avec preuves ; pas de preuve de G2 et de mandat S03.3–03.4.
3. Machine, isolation, runtime, stockage, réseau, conservation, opérateur et capacité non vérifiés ; aucune garantie de banc reproductible.
4. Versions exactes, licences, chaîne de dépendances, digest et avis récents à fixer à l'exécution ; accès aux sources et compatibilité sur la machine à vérifier.
5. Scénarios de données synthétiques, tests exécutables et dispositif de preuve encore à spécifier au niveau exécutable ; aucun rouge/vert de produit.
6. Contrat d'intégration, session, droits ressource et preuves réelles S03/S04 restent à finaliser ; pour S04, il faudra une autorisation couvrant ce sous-sprint et des tests réellement exécutés.

**Conclusion : NOT READY maintenant.** Les documents S01–S02 constituent un cadre de préparation pertinent, mais leur simple rédaction ne satisfait ni les portes ni les preuves techniques. Actions documentaires à engager sans développement : [readiness](08-READINESS.md) et [compléments ciblés](07-COMPLEMENT-ROADMAP.md). Aucun accord n'est présumé pour le prochain sous-sprint.

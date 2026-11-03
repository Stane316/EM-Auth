# Référence globale EM AUTH — consolidation documentaire, partie I

**Date :** 3 novembre 2026 · **Statut :** consolidation de travail, non autorisation d'implémentation · **Périmètre :** partie I uniquement.

## 0. Lecture, provenance et mode d'emploi

1. Lire la [notice officielle](../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md), puis le [cahier des charges officiel approuvé v3.0](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf), pages physiques 1–14. L'approbation est rapportée par l'utilisateur ; aucun procès-verbal distinct n'a été fourni. En cas de divergence, le cahier prévaut ; ne pas le modifier sans nouvelle validation.
2. Lire cette synthèse, puis l'[inventaire et les 18 phases](01-SOURCES-ET-PHASES.md), la [matrice des exigences](02-EXIGENCES-ET-INDICATEURS.md), la [stack et les flux](03-ARCHITECTURE-ET-FLUX.md), l'[étude des ressources externes](04-RESSOURCES-COMPLEMENTAIRES.md), les [décisions, divergences et risques](05-DECISIONS-ET-RISQUES.md), et le [guide Git et configurations](06-GIT-ET-CONFIGURATIONS.md).
3. Les sources hors Blueprint sont liées par chemins relatifs vérifiés **dans ce workspace**, mais ces liens risquent de casser si seul Blueprint est copié vers GitHub. Conserver ou rétablir ces sources explicitement avant export ; aucune copie massive n'a été faite. La source prioritaire PDF et les présentes fiches sont déjà sous Blueprint.
4. `VALIDÉ` signifie confirmé par le cahier approuvé ou par l'utilisateur pour l'objet précis ; `PROVISOIRE` = proposition, `À DÉCIDER` = arbitrage absent, `À VÉRIFIER` = preuve manquante, `REMPLACÉ` = affirmation antérieure supplantée. Rien de cela ne prouve une implémentation.

## 1. Vision, finalité et contexte

Le cahier officiel p. 2–4 définit EM AUTH comme une **plateforme d'authentification et de gestion des accès**, assortie d'intégration et d'assistance, portée par EM Consulting Bénin. Le problème est de sécuriser l'accès à des applications de criticités variables sans rendre impraticables l'enrôlement, la récupération, le retrait, l'exploitation et les coûts. Il ne s'agit pas d'inférer ces besoins du nom : ils sont explicitement formulés dans le PDF.

- **Court terme :** qualifier, concevoir et démontrer sur données fictives un parcours complet pour une organisation et une application web interne intégrable ; disposer de tests et de preuves reproductibles.
- **Moyen terme :** pilote uniquement après autorisations, intégration et contrôles requis ; support, reprise et exploitation vérifiables.
- **Long terme :** offre de confiance numérique conçue au Bénin et extensible progressivement ; toute extension exige études, moyens et décisions appropriés.
- **Acteurs documentés ou à identifier :** direction, porteur et équipe projet, propriétaire et administrateur de l'application, utilisateurs ordinaires et privilégiés, opérateurs et approbateurs distincts, responsables du traitement, prestataires et conseil. Les personnes, mandats et disponibilités hors rédacteur/destinataire ne sont pas établis.
- **Résultats attendus, non réalisés :** plateforme intégrée, suite de tests, sauvegardes restaurées, dossiers d'intégration et d'exploitation, bilan de pilote et coûts ([PDF p. 4, 11–13](../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf)).
- **Hors première tranche :** SAML, SCIM, facturation automatisée, multi-organisation/SaaS multitenant, haute disponibilité et fonctionnement hors ligne. EM AUTH ne remplace ni annuaire, ni autorisations métier, sauvegardes applicatives, chiffrement des données métier ou DLP. Aucune protection totale n'est garantie (PDF p. 3, 5–6).
- **Contraintes :** appareils et compétences variés, appareils partagés possibles, connectivité variable, français et accessibilité, budget et capacité d'exploitation à établir. N'en déduire ni incident interne ni client existant.

## 2. État réel et environnement observé

Audit du 3 novembre : répertoire courant `/home/user` ; `git rev-parse`, `git branch` et `git status` y renvoient « not a git repository ». Aucun dossier `.git` trouvé sous le workspace par recherche ; dépôt ouvert, branche, état Git et remote **non établis**. Ce constat ne prouve pas qu'aucun dépôt n'existe sur l'ordinateur de l'utilisateur ou sur GitHub.

Dans `/home/user/EM-AUTH` et `/home/user/Blueprint` inspectés, le corpus existant est constitué de Markdown, PDF et DOCX ; aucun code applicatif ou configuration de déploiement n'y a été identifié. Les dossiers S01–S12 existent **comme plans documentaires**, pas comme preuve d'implémentation ou de validation. Recherche P01–P18 : rapports documentaires présents ; scénarios et tests produits précédemment ne sont pas démontrés exécutés. Aucun client, pilote, revue indépendante, budget, hébergement ou contrat n'est attesté.

Le fichier officiel est une copie SHA-256 identique au PDF fourni ; le lecteur PDF a extrait **14 pages**, cohérentes avec la pagination interne (la détection générique `file` avait annoncé 49 pages : ce nombre n'est pas retenu). Les figures ne sont pas analysées visuellement dans ce travail ; leurs descriptions textuelles p. 4 et 9 ont été exploitées.

## 3. Recherche et résultats

Dix-huit rapports P01–P18 sont réellement présents : cadrage ; marché ; juridique ; menaces ; méthodes d'authentification ; identités/récupération ; sessions ; IAM ; protocoles ; déploiement ; stack/coûts ; MVP ; exigences ; UX ; architecture ; ingénierie ; opérations ; préparation finale. La synthèse, les références de phase, les limites et transmissions sont dans [01](01-SOURCES-ET-PHASES.md). P18 est **historiquement BLOCKED** pour construction cible/pilote ; son ancien constat sur l'absence d'approbation du cahier est dépassé, mais ses autres conditions ne sont pas automatiquement levées.

Les décisions de la recherche d'octobre étaient proposées ; le cahier v3 approuvé apporte maintenant un statut différent au périmètre, aux composants et aux 36 exigences qu'il énonce. Cela ne valide ni les alternatives, ni chaque détail historique des PRD/FRD ou des plans, ni des paramètres non inscrits au cahier.

## 4. Besoins fonctionnels et preuves

La [matrice détaillée](02-EXIGENCES-ET-INDICATEURS.md) répertorie les 36 REQ-13, modules, comportements négatifs, tests candidats T13, sprints indicatifs et statut. Le cahier p. 5–8 les établit comme exigences de référence ; les descriptions détaillées P13 servent de complément **sous réserve de concordance avec le PDF**. Sprints de rattachement indicatifs : S02 qualification, S03 banc, S04 OIDC/sessions, S05 facteurs, S06 retrait, S07 sécurité CI, S08 reprise, S09 intégration/UX, S10 pilote, S11 exploitation, S12 réversibilité/coût.

Les critères du PDF p. 12–13 sont **prévisionnels**, non résultats observés : 36 exigences avec test et résultat, zéro échec critique non traité, 100 % des cas OIDC négatifs refusés, absence d'accès direct non maîtrisé, 100 % des privilégiés munis de MFA résistante avant pilote, retrait par cible dans délai convenu, 100 % des récupérations sensibles insuffisamment justifiées refusées, aucun secret dans les journaux. Le seuil de réussite de connexion, SLO, RTO/RPO, délai par cible et fraîcheur restent à fixer selon mesures et responsable. Une cible non observée = INCONNU. Voir [indicateurs](02-EXIGENCES-ET-INDICATEURS.md#3-indicateurs-du-cahier).

## 5. Architecture, stack et flux

La stack retenue par le PDF p. 8–9 est Keycloak 26.x, PostgreSQL 18.x, Node.js 24 LTS, TypeScript, Express 5, openid-client 6, React 19/Vite, Debian supportée, OCI/Docker Compose, Nginx/HTTPS, Vitest et Playwright. Des versions **corrigées et digests exacts** restent à vérifier et fixer à l'implémentation. C'est une architecture cible validée, non une preuve qu'elle est installée. Une machine et une base sont un point de panne unique assumé, non une HA.

```mermaid
flowchart LR
 U[Utilisateur / navigateur] -->|HTTPS| N[Proxy Nginx prévu]
 N --> UI[Interface React/Vite prévue]
 UI --> B[BFF Node/TypeScript/Express prévu]
 B <-->|OIDC Code + PKCE| K[Keycloak 26.x prévu]
 B --> A[Application intégrable et API cible à qualifier]
 A -->|Contrôle des droits par ressource| R[Ressource métier]
 K --> P[(PostgreSQL : séparation logique prévue)]
 B --> P
 P --> S[Sauvegardes chiffrées / isolées prévues]
```

Le diagramme schématise des responsabilités, pas une topologie réseau vérifiée. L'application doit valider ce qui la concerne et décider ses propres autorisations ; le BFF conserve les jetons côté serveur. [03](03-ARCHITECTURE-ET-FLUX.md) détaille composants, alternatives, tests, flux, données, erreurs et outils.

## 6. Roadmap conservée

[Roadmap originale](../../EM-AUTH/10-ROADMAP/ROADMAP.md) validée par l'utilisateur, à lire en tenant compte du PDF p. 10–11. Douze sprints, **2–3 semaines chacun**, 24–36 semaines hors attentes ; 194 h agent + 92 h humaines = 286 h, soit 71,5 jours théoriques de 4 h. Les heures sont des estimations et non des travaux effectués ou une promesse de délai. Une estimation suppose la capacité effective et la disponibilité des outils ; elle ne vaut pas budget. 0 local = pas de nouvelle dépense prévue seulement si moyens déjà disponibles/autorisés, non un TCO nul.

| Sprint | Objectif et livrable de la roadmap | Agent / humain | Dépendance / porte principale |
|---|---|---:|---|
| [S01](../Sprints/Sprint-01/README.md) | Validation/cadrage ; cahier de référence | 10 h / 4 h | G0 documentaire satisfait ; cahier v3 désormais approuvé. |
| [S02](../Sprints/Sprint-02/README.md) | Contraintes et risques ; critères | 10 / 4 | G1 avant cible, ressources et autorisations. |
| [S03](../Sprints/Sprint-03/README.md) | Banc synthétique ; environnement reproductible | 18 / 8 | G2 et mandat synthétique. |
| [S04](../Sprints/Sprint-04/README.md) | OIDC, sessions ; intégration testée | 16 / 8 | S03 et composants autorisés. |
| [S05](../Sprints/Sprint-05/README.md) | MFA, enrôlement/récupération | 18 / 8 | Facteurs et opérateurs pour essais. |
| [S06](../Sprints/Sprint-06/README.md) | Cycle de vie et retrait mesuré | 20 / 10 | Cibles et seuils par cible. |
| [S07](../Sprints/Sprint-07/README.md) | Durcissement et livraison CI | 18 / 8 | Forge et protections réellement accessibles. |
| [S08](../Sprints/Sprint-08/README.md) | Sauvegardes et reprise éprouvée | 18 / 8 | Environnement, sauvegarde et cible isolée. |
| [S09](../Sprints/Sprint-09/README.md) | MVP synthétique, UX et intégration | 16 / 8 | J2 ; aucun pilote implicite. |
| [S10](../Sprints/Sprint-10/README.md) | Pilote autorisé, bilan | 20 / 10 | G3, organisation/application, revues et mandats. |
| [S11](../Sprints/Sprint-11/README.md) | Exploitation et exercices | 16 / 8 | G4 et preuves pour service réel. |
| [S12](../Sprints/Sprint-12/README.md) | Coûts, réversibilité et offre | 14 / 8 | G5 distincte, accords et moyens. |

**Jalons :** J1 PoC synthétique (S03–S06) ; J2 MVP synthétique (S09) ; J3 pilote avec autorisations et revues (S10) ; J4 exploitation avec reprise, support et objectifs (S11) ; J5 offre évaluée et approuvée (S12). J0 historique de roadmap inclut droits et périmètre : G0 documentaire est satisfait, mais J0 dans sa totalité ne doit pas être présumé. La séquence, les charges et les critères ne sont pas modifiés dans cette partie I.

## 7. Principes d'exécution future

- Les tests exécutables sont écrits avant changement ; rouge fonctionnel attendu du nominal manquant seulement en environnement valide. Un refus déjà passant reste intact ; une panne est BLOCKED/INCONNU. Tests d'authentification, intégration, navigation et restauration sur composants réels autorisés, doubles identifiés.
- Une demande future d'implémentation d'un sprint lance uniquement le premier sous-sprint autorisé : lecture, audit dépôt, prérequis, plan, test-first, changement, tests, diagnostic, rapport, **arrêt et autorisation** avant le suivant. Une validation documentaire ne vaut pas mandat d'implémentation.
- Aucun PR, ni déclenchement indirect. Branche dédiée après autorisation ; pas de push sur branche protégée, merge, rebase, reset destructif ou écrasement sans accord explicite. Procédure et limites : [06](06-GIT-ET-CONFIGURATIONS.md).
- Données fictives et droits limités ; pas de secret dans dépôt/rapport. Accès client, production, frais, traitement et notifications nécessitent leur propre mandat. Le consentement n'est pas automatiquement la base légale, notamment dans l'emploi.

## 8. Décisions, risques et outils

Le [registre consolidé](05-DECISIONS-ET-RISQUES.md) sépare validation du cahier et de la roadmap, stack retenue, paramètres à arbitrer, contradictions et risques. L'[inventaire des outils et configurations](03-ARCHITECTURE-ET-FLUX.md#4-outils-et-services) et le [guide Git](06-GIT-ET-CONFIGURATIONS.md) ne constituent pas l'audit de capacité de la partie III : connexions GitHub, MCP, VS Code, machine personnelle et permissions restent non vérifiées.

La [recherche EM-Cloud Secure](04-RESSOURCES-COMPLEMENTAIRES.md) a été lue comme référence externe de **l'autre projet**. Elle peut suggérer des outils ou contrôles à évaluer, mais ne crée pas de DLP, agent Windows, application Android, multi-tenant ou migration Fastify/Better Auth pour EM AUTH.

## 9. Limites et décisions à demander

- Réconcilier les anciens plans S01–S12 avec le cahier officiel, sans présumer leur validation documentaire pour cette nouvelle mission ; cela relève de la **partie II, seulement après accord**, un sprint à la fois.
- Confirmer à terme dépôt GitHub, machine locale, environnement de test, responsabilités, matériel WebAuthn, accès, budget et autorisations ; aucune information de secret ne doit être demandée en clair.
- Qualifier cas pilote, application, données, juridiction, contrat, support et revue indépendante avant toute utilisation réelle ; SLO/RTO/RPO et seuils sont encore à établir.
- Les prix, versions et sécurité mentionnés par les recherches sont datés et exigent revalidation avant choix ou achat ; pas d'audit exhaustif des API publiques ni de l'environnement agentique avant la partie III.
- Aucun changement de roadmap ni développement applicatif n'a été effectué durant la présente partie I.

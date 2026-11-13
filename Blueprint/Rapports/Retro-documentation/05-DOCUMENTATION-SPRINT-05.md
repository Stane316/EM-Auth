# 05 — Sprint 05 : MFA, WebAuthn et récupération

## Synthèse

S05 développe des parcours de laboratoire pour l’enrôlement par invitation, la vérification de preuve forte lors d’une action sensible, la récupération sous contrôle séparé et le retrait d’un facteur. Il combine tests à doubles, essais HTTP et une cérémonie WebAuthn en navigateur avec authentificateur virtuel. Les différents niveaux ne prouvent pas la même chose : la capture d’enrôlement réussie est circonscrite ; l’action sensible positive et le refus OTP seul en navigateur restent à capturer, et la séparation de deux personnes reste simulée.

## Composants et parcours

Le code se trouve dans [`app/lib/mfa/`](../../../app/lib/mfa/) et les routes d’exercice dans [`app/lab/s05-lab.mjs`](../../../app/lab/s05-lab.mjs). Le serveur utilise `@simplewebauthn/server` et sert le client navigateur nécessaire à la cérémonie. L’invitation de laboratoire est à usage unique, temporaire et liée à un compte synthétique.

- **Enrôlement :** invitation et identité fictive, génération puis vérification de la cérémonie WebAuthn, avec vérification utilisateur (UV) exigée dans le scénario.
- **Action sensible :** politique de preuve fraîche ; un OTP seul est refusé par la règle testée.
- **Récupération :** preuves et étapes de support, ouverture de dossier, examen d’une preuve indépendante et approbation distincte, notification/escalade.
- **Retrait :** retrait logique de facteur dans le labo. Cela n’équivaut pas à une révocation globale de toutes les sessions, copies ou jetons — cette portée est hors S05 et préparée en S06.

Le choix de rôle support dans l’interface de labo est simulé. Même si les tests empêchent une auto-approbation logique, les pièces n’établissent pas que deux personnes physiques distinctes ont effectué l’opération.

## Résultats de tests et HTTP

La suite S05 comporte **51 tests : 45 PASS, 0 FAIL, 6 SKIP** dans les pièces ; le rejeu effectué dans la sandbox donne aussi 45 réussis, aucun échec, six ignorés. Les six cas ignorés sont des niveaux de preuve non exécutés dans l’environnement correspondant (navigateur/virtuel, matériel, deux humains, IdP WebAuthn réel, révocation globale, selon le catalogue). Les essais HTTP de récupération sont rapportés **10/10 conformes** ; un défaut d’ordre de contrôle a été identifié puis corrigé, avec assertions rejouées.

Les résultats de doubles sont des validations de logique, pas des validations d’identité réelle ou d’infrastructure tierce. Les preuves de poste et de sandbox restent étiquetées séparément dans [le rapport d’essais](../../Sprints/Sprint-05/Livrables/S05-4-RAPPORT-ESSAIS.md).

## Parcours navigateur : chronologie documentaire des preuves

1. Une validation opérateur initiale a déclaré des étapes navigateur conformes, sans capture automatisée.
2. Des captures reçues ont ensuite contredit une partie de la déclaration : l’enrôlement B0ter a été classé `BLOCKED` (`NotAllowedError`), tandis que des étapes de récupération B2/B6 étaient visibles/capturées. La rectification est consignée dans [S05.7](../../Sprints/Sprint-05/Livrables/S05-7-RECTIFICATION-PREUVE-NAVIGATEUR.md).
3. Une capture ultérieure de laboratoire/DevTools montre `ENROL_OK`, `UV obtenue : true` et l’authentificateur virtuel configuré ; le bilan S05.8 classe alors l’enrôlement comme conforme et capturé. Voir [S05.8](../../Sprints/Sprint-05/Livrables/S05-8-LEVEE-BLOCAGE-ENROLEMENT.md) et la [capture](../../Sprints/Sprint-05/Livrables/S05-8-CAPTURE-B0TER-ENROL-OK.png).

Cette séquence permet de parler d’un enrôlement de labo capturé après diagnostic ; elle ne justifie pas de réécrire les premières preuves comme si elles avaient déjà été concluantes. Les documents sont datés des 8–9 novembre, après la date de référence de cette session (3 novembre). Le statut de calendrier reste à réconcilier ; voir [00 §3](00-GUIDE-GENERAL-ET-FONDATIONS.md#3-chronologie--reserve-majeure-de-provenance).

## Portée exacte des preuves

**Établi dans le scénario de labo :** une cérémonie d’enrôlement WebAuthn avec authentificateur virtuel, `RP ID localhost`, origine HTTP locale, UV requise, `ENROL_OK` et UV retournée à vrai. Des étapes de récupération sont également rapportées comme capturées. Les tests et essais HTTP vérifient d’autres règles logiques.

**Non établi :** action sensible positive en navigateur, refus OTP seul en navigateur, authentificateur physique, couverture des appareils, résistance générale à l’hameçonnage, conformité/certification ou séparation humaine effective. L’évaluation S05.8 réserve explicitement ces limites.

## Bilan S05

S05 a avancé l’authentification forte et la récupération dans un laboratoire fictif, avec des tests et une preuve navigateur ciblée. Le statut approprié est « parcours de labo implémenté et testé ; enrôlement capturé ; autres limites explicitement ouvertes », et non « MFA universellement validé ».

Sources : [mandat](../../Sprints/Sprint-05/Livrables/S05-1-FICHE-MANDAT-PREREQUIS.md), [politique/parcours](../../Sprints/Sprint-05/Livrables/S05-2-POLITIQUE-ET-PARCOURS.md), [catalogue de tests](../../Sprints/Sprint-05/Livrables/S05-3-CATALOGUE-TESTS.md), [bilan de relais S06](../../Sprints/Sprint-05/Livrables/S05-5-BILAN-RELAIS-S06.md) et [guide de séparation humaine](../../Sprints/Sprint-05/Livrables/S05-GUIDE-SEPARATION-HUMAINE.md).

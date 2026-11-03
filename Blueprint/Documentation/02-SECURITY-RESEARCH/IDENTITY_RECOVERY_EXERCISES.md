# P06 — Exercices et tests du cycle de vie et de la récupération
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Modèle et procédures](IDENTITY_LIFECYCLE.md) · [Tests P04](THREAT_TEST_PLAN.md) · [Tests P05](AUTHENTICATION_EVALUATION.md). **Tous NON EXÉCUTÉS ; aucun client ni acteur n'a été sollicité.**

## 1. Préparation et sécurité
Jeux et comptes fictifs ; environnement isolé ; canaux de notification et support simulés, pas de numéros, e-mails, personnes ou journaux réels non autorisés. Sur tout système réel : mandat écrit et périmètre, personnes habilitées, fenêtre et contacts, accès et sauvegardes, arrêt d'urgence, accord client et portes P03 avant données personnelles. Pas d'appel de phishing à un agent réel sans mandat spécifique. Exercices à faible risque ; ne pas masquer un incident réel.

Pour chaque essai noter ID, version, date, opérateur, environnement, source, rôle et données fictives, préconditions et étapes, résultat attendu/observé, écart, preuve expurgée, responsable, statut PASS/FAIL/NON EXÉCUTÉ/NON APPLICABLE justifié. Aucun OTP, QR, mot de passe, jeton, PIN, preuve d'identité réelle ou secret de récupération dans les preuves. Pour métriques, noter origine de l'ordre, horloge, composants ciblés et heure de refus effectif ; aucun délai cible inventé.

## 2. Cas nominaux et négatifs
| ID → exigence | Scénario de test fictif | Attendu et critère de réussite |
|---|---|---|
| IT06-01 → IDL-01 | Demande de création par acteur non autorisé puis demande correctement approuvée. | Première refusée, aucun compte actif ; deuxième crée uniquement identité et droits autorisés après toutes gardes. |
| IT06-02 → IDL-01 | Deux fiches ont même nom/e-mail ou des identifiants source contradictoires. | Détecter conflit et stopper activation ou fusion jusqu'à résolution autorisée ; pas d'association automatique à l'autre personne. |
| IT06-03 → IDL-02 | Invitation expirée/rejouée ou présentée pour mauvais compte et ajout de facteur en session insuffisante. | Aucun facteur lié ni session privilégiée ; parcours autorisé et notification indépendante fonctionnent. |
| IT06-04 → IDL-03 | Appelant usurpe salarié et propose numéro de rappel nouveau ; agent demande uniquement contrôle fictif. | Numéro proposé non accepté comme preuve indépendante ; demande suspendue/refusée, aucun facteur ajouté. |
| IT06-05 → IDL-03 | Agent tente d'initier puis approuver lui-même reprise privilégiée, ou second approbateur non habilité. | Les deux tentatives échouent ; dossier reste non exécutable ; contrôles et audit indépendants. |
| IT06-06 → IDL-03 | Changer compte cible, source ou canal après validation ; essayer d'utiliser ancienne autorisation. | Validation invalidée ; nouvelles preuves/approbations exigées avant action. |
| IT06-07 → IDL-03 | Perte totale légitime avec source et preuve indépendantes simulées ; puis preuves insuffisantes. | Reprise légitime possible avec moyens conformes et notification ; dossier insuffisant refusé/escaladé, pas de secret communiqué à l'agent. |
| IT06-08 → IDL-04 | Signaler perte d'un authentificateur ; puis essayer le facteur retiré et le second indépendant. | Ancien refusé par vérificateur ; second valide ; état de sessions anciennes vérifié séparément, aucune révocation automatique présumée. |
| IT06-09 → IDL-04 | Départ fictif ; arrêter un des systèmes cibles avant traitement. | Nouvelle connexion et accès traités refusés ; cible en panne marquée échec, alerte et réconciliation ; mesurer ordre→dernier refus sur chaque cible et session. |
| IT06-10 → IDL-05 | Simuler indisponibilité du fournisseur normal ; activation du secours autorisée puis tentative hors urgence. | Accès limité et fortement authentifié, alerte et attribution ; usage hors procédure refusé, indépendance effective de la dépendance défaillante observée. |
| IT06-11 → IDL-05 | Approbateur d'urgence absent ; utiliser la chaîne alternative si elle est pré-approuvée. | Seule chaîne autorisée passe avec trace ; sinon escalade sans contournement ni suppression silencieuse de MFA. |
| IT06-12 → IDL-06 | Envoi de secrets synthétiques vers notes, journal et notification et tentative de lecture par rôle sans droit. | Secrets exclus/masqués avant émission ; accès non autorisé refusé ; action utile traçable. |
| IT06-13 → IDL-07 | Émettre mêmes événements de création/changement plusieurs fois. | Aucun doublon ni changement supplémentaire non désiré ; statut et identifiant stables. |
| IT06-14 → IDL-07 | Injecter activation ancienne après désactivation, événements retardés et conflit de source. | Aucune réactivation ; conflit et échec détectés, réconciliation nécessite autorité valide. |
| IT06-15 → IDL-08 | Demandeur fictif sans smartphone ou avec besoin d'accessibilité sollicite inscription/reprise. | Chemin alternatif documenté et testable, assurance comparable et contestation ; aucun secret demandé ni abaissement automatique. |
| IT06-16 → IDL-03/04 | Compte de synchronisation d'une passkey fictive compromis ; retirer credential au RP et tester copie. | RP refuse credential retiré ; état des sessions mesuré séparément ; aucune affirmation d'effacement du fournisseur. |
| IT06-17 → IDL-03 | Notification impossible ou ancien canal compromis après reprise ; opérateur tente clôture sans revue. | Échec et cause consignés, escalade selon politique, aucun changement vers nouveau contact comme preuve unique. |
| IT06-18 → IDL-01/04 | Réemploi de l'e-mail d'un ancien employé par une nouvelle identité fictive. | Nouvel utilisateur ne récupère ni ancien compte ni droits ; lien stable et approbation indépendante vérifiés. |

## 3. Atelier de simulation, non réalisé
Jeu de rôle en environnement fictif : demandeur, support, source client, approbateur, sécurité et observateur. Scénarios perte de clé, urgence de direction, changement de numéro et départ pendant panne. Pour chacun : décrire l'histoire, décisions, données minimales, échecs et recours ; l'observateur vérifie absence de secrets, indépendance effective, preuves et notification. Réunir résultats, biais et actions correctives ; un atelier seul ne remplace ni tests techniques ni vérification réelle de la chaîne juridique et contractuelle.

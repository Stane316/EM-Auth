# 09 — Guide de démonstration et présentation

## But et cadre

Cette trame sert à expliquer le prototype sans le faire passer pour un produit fini. La démonstration recommandée est **strictement locale, synthétique et non destructive**. Ce document est un scénario de communication ; il n’autorise ni démarrage de service, ni création/modification de compte, ni essai sur une cible réelle. Pour une exécution pratique, confirmer au préalable l’environnement et le mandat.

## Message d’ouverture (30 secondes)

> « EM AUTH vise à centraliser et sécuriser l’authentification et la gestion des accès. À ce stade, nous avons un laboratoire technique sur données fictives : un BFF qui délègue la connexion à Keycloak, des règles de session/CSRF/autorisation et des parcours MFA/récupération. Ce n’est pas encore un produit déployable ni un pilote. Certaines preuves sont des tests à doubles, d’autres sont des essais de poste ou une capture navigateur circonscrite. La révocation multi-cibles S06 n’a pas encore de mesure réelle. »

## Déroulé conseillé

| Étape | Montrer / expliquer | Formulation précise | Éviter de prétendre |
|---|---|---|---|
| 1. Besoin et périmètre | Cahier v3, schéma du guide 00 | « Le cahier définit une cible et 36 exigences; les sprints documentaires ont structuré la preuve. » | « Les 36 exigences sont validées » ou « le produit est fini ». |
| 2. Architecture | Navigateur → BFF → Keycloak → API fictive | « Le BFF garde les jetons côté serveur; l’API de notes est synthétique. » | « Intégration client/production ». |
| 3. OIDC | Si environnement local autorisé et fonctionnel, expliquer la preuve de connexion au Keycloak du banc. | « Une connexion réelle a été rapportée et archivée sur le poste; la suite logique a été rejouée séparément. » | Présenter un test à double comme connexion réelle ou promettre une disponibilité. |
| 4. Session/CSRF/rôle | Décrire le cookie opaque et tests logiques; expliquer la session en mémoire. | « Prototype local; le rôle de session n’est pas rechargé depuis l’IdP à chaque requête. » | « Révocation instantanée partout ». |
| 5. MFA et récupération | Montrer les captures archivées plutôt que recommencer une cérémonie sans environnement vérifié. | « L’enrôlement virtuel avec UV true est capturé; des étapes navigateur restent à capturer. » | « Résistant à toutes les attaques », « certifié » ou « double contrôle humain prouvé ». |
| 6. Tests | Présenter PASS, FAIL, SKIP et l’environnement pour chaque suite. | « S06 a un test-first rouge attendu; les opérations réelles sont BLOCKED. » | Additionner les suites en taux de réalisation. |
| 7. Roadmap | Présenter les portes et dépendances | « La suite dépend des autorisations, de l’environnement, de mesures et d’une application cible. » | Promettre des dates non approuvées. |

## À préparer avant toute démonstration live

1. Obtenir l’autorisation de lancer les conteneurs et vérifier les versions prévues, le réseau loopback, les comptes fictifs et le volume persistant.
2. Vérifier que les services et l’API sont ceux du banc, que rien n’écoute publiquement et que les secrets sont des valeurs de labo.
3. Prévoir un parcours de retour arrière non destructif; ne pas supprimer de volume, de compte, de jeton ou de session sans instruction spécifique.
4. Vérifier l’état de la CI et les dépendances plutôt que supposer une installation prête. L’environnement d’audit n’avait pas `app/node_modules` et pas Docker.
5. Conserver un scénario de repli composé des captures et des résultats de tests déjà archivés, clairement identifiés par provenance.
6. Ne pas conduire l’essai S06 tant que le code, le banc, l’autorisation de la cible dédiée et le protocole de mesure ne sont pas effectivement disponibles.

## Questions probables et réponses honnêtes

**Est-ce utilisable par un client aujourd’hui ?** Non. Le code audité est un prototype de labo synthétique; l’UI cible, l’intégration client, l’exploitation, la résilience et les validations nécessaires ne sont pas établies.

**La connexion OIDC a-t-elle fonctionné ?** Les pièces S04 rapportent une connexion réelle au Keycloak local sur le poste. Le rejeu courant de 20 tests couvre la logique, pas cette intégration réelle; les deux preuves ne sont pas confondues.

**Le MFA est-il prouvé ?** Le code et les tests existent; une capture montre un enrôlement WebAuthn de laboratoire avec authentificateur virtuel et UV. L’action sensible positive et le refus OTP seul en navigateur restent à capturer; aucun authentificateur physique ni séparation humaine n’est démontré.

**Les accès sont-ils révoqués partout ?** Non établi. S06 n’a pas de mesure réelle; les modules lifecycle sont absents du code observé et l’exécution est BLOCKED.

**Pourquoi des tests S06 échouent-ils ?** Le test-first vérifie des comportements attendus qui ne sont pas implémentés. Les échecs sont fonctionnels et attendus dans cette phase; ils ne sont ni un incident client ni une panne d’IdP observée.

**Pourquoi la CI ne tourne-t-elle pas à chaque changement ?** Le workflow lu est configuré en manuel seulement; les sources rapportent un blocage de facturation antérieur. Le statut distant n’a pas été vérifié dans cette passe.

## Conclusion proposée

> « Le projet a dépassé le stade du cadrage : il possède un laboratoire OIDC et des règles MFA/récupération avec des niveaux de preuve distincts. La prochaine étape n’est pas de revendiquer la production, mais de consolider les preuves, lever les blocages autorisés, implémenter et mesurer S06, puis traiter CI, résilience et interface cible avant tout pilote. »

Références : guide [00](00-GUIDE-GENERAL-ET-FONDATIONS.md), état/roadmap [08](08-ETAT-ACTUEL-ET-ROADMAP-FUTURE.md), et fiches [S04](04-DOCUMENTATION-SPRINT-04.md), [S05](05-DOCUMENTATION-SPRINT-05.md), [S06](06-DOCUMENTATION-SPRINT-06.md).

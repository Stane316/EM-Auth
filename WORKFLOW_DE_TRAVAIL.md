# Workflow de travail — recherche, implémentation et bilans

**Directive permanente du propriétaire du dépôt.** Ce fichier s’applique à chaque recherche, modification, vérification ou implémentation effectuée pour ce dépôt, dès maintenant.

## Règle obligatoire avant tout bilan dans le chat

1. Terminer le travail demandé et produire/mettre à jour les livrables pertinents dans le dépôt.
2. Contrôler les fichiers concernés : statut Git, différences, liens, tests/contrôles adaptés et absence de secrets accidentels.
3. Ajouter uniquement les fichiers relevant de ce travail. Préserver les modifications préexistantes et ne pas embarquer des changements sans rapport.
4. Créer un commit sur **la branche courante de la session**.
5. Pousser ce commit sur `origin/<branche courante>`.
6. Vérifier que `HEAD` correspond au commit distant (par exemple `git rev-parse HEAD` et `git rev-parse origin/<branche courante>`) et que les livrables concernés ne restent pas modifiés/non suivis.
7. **Seulement après ces étapes**, envoyer le bilan dans le chat en indiquant le commit et le résultat du push.

Aucun bilan d’avancement ou bilan final présentant le travail comme terminé ne doit précéder le commit et le push. Les appels d’outils nécessaires à l’exécution ne remplacent pas cette règle. Si la commande de commit, l’authentification ou le push échoue, ne pas prétendre que les livrables sont synchronisés : résoudre le blocage lorsque c’est sûr; sinon, signaler explicitement l’échec et l’état exact.

## Protection du dépôt et de la branche

- Travailler uniquement sur la branche courante fournie par Arena. Ne pas la renommer, ne pas basculer vers une autre branche et ne pas créer/pousser une branche de remplacement.
- Ne jamais forcer un push pour contourner un rejet. Si la branche distante a avancé, récupérer et intégrer son travail sans écraser les commits distants ni les changements locaux; vérifier les conflits et préserver le workspace.
- Ne pas inclure dans le commit des changements préexistants ou sans rapport simplement pour obtenir un arbre propre. Les nommer comme non commités dans le bilan si cela aide à clarifier le périmètre.
- Préserver les répertoires de reconstruction, documents historiques, preuves et autres travaux non visés. Ne supprimer ni déplacer ces éléments sans demande explicite.
- Ne jamais commiter de secrets, identifiants, jetons ou données personnelles sensibles.

## Recherches et vérifications

- Toute recherche menée pour le projet doit laisser ses conclusions et sources utiles dans un livrable du dépôt (ou actualiser le livrable de recherche approprié), puis suivre intégralement la séquence commit → push → vérification avant le bilan.
- Distinguer faits observés, résultats exécutés, preuves historiques déclarées, hypothèses et inconnues. Ne pas transformer une référence, un test non exécuté ou une proximité thématique en preuve ou acceptation.
- Lancer les contrôles adaptés au périmètre et consigner leurs limites; ne pas faire de revendication plus large que les résultats.

## Autorisation de phase

Les commits et pushes de documentation ou d’implémentation ne constituent pas un feu vert pour la phase suivante. Respecter les portes de validation et attendre toute autorisation explicite déjà demandée. Une roadmap validée autorise sa planification, pas l’exécution automatique de ses sprints, dépenses, accès externes, traitement de données ou phase suivante.

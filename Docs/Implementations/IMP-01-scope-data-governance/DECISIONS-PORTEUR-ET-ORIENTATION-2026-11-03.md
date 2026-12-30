# Décisions explicites du propriétaire et orientation IMP-01 / R07

**Date de consignation :** 2026-11-03 UTC
**Source :** instruction explicite du porteur dans la conversation de travail du 2026-11-03.
**Portée :** gouvernance du projet EM AUTH, décisions de produit/technique et travail de laboratoire synthétique. Cette note ne modifie pas les AC ni leurs registres canoniques.

## 1. Décision de gouvernance du projet

Le porteur affirme être **l’unique propriétaire et décideur du projet EM AUTH**, y compris ses décisions de produit, métier et technique, et la personne qui mène le projet à terme sur le plan technique. Aucun autre intervenant opérationnel de projet n’est désigné.

Le directeur :

- intervient dans le circuit du projet pour les **décisions monétaires/budgétaires** lorsqu’un service ou un besoin exige une dépense, sur la demande motivée du porteur;
- effectue une **revue-cadrage finale** à la fin ou à une étape avancée, pour vérifier la correspondance avec les exigences et relever les améliorations/revisions;
- n’est pas un approbateur courant des choix de produit ou techniques et ne partage pas le rôle d’owner opérationnel, selon la directive du porteur.

Les choix techniques ordinaires, locaux, réversibles et sans coût externe peuvent être pris et documentés dans le mandat du projet. Aucune dépense, souscription, contrat, déploiement, contact externe ou action réelle n’est incluse implicitement.

**Frontière à ne pas confondre :** cette attribution détermine la gouvernance interne du projet EM AUTH. Elle ne transforme pas le porteur en autorité juridique d’une entreprise cliente ou d’un tiers, ne supprime pas les obligations applicables et ne donne pas accès à une cible externe. Une application/organisation cliente, un service réel ou une obligation qui requiert une autorité distincte reste hors de portée jusqu’à preuve et mandat spécifiques. Cette réserve ne réintroduit pas le directeur comme approbateur projet de routine.

## 2. Décisions de route acceptées

Le porteur confirme les recommandations antérieures :

### Voie A — priorité actuelle

Continuer immédiatement EM AUTH en local, isolé et synthétique, en réutilisant le laboratoire et ses fixtures. Concevoir les parcours visuels et le produit de façon itérative avec les contrôles serveur, plutôt que d’attendre une application cliente réelle ou de finir le backend sans UI.

### Voie B — piste réelle distincte, plus tard

Préparer une éventuelle application cliente réelle uniquement après qu’une cible précise, son environnement et son mandat d’accès sont établis. Refaire alors l’inventaire, les flux, les preuves et les contrôles pour cette cible. Aucun artefact ni test du laboratoire ne devient une preuve client par extrapolation.

La voie B est une orientation approuvée, **pas une autorisation actuelle d’accès, de contact, de scan, de traitement de données réelles, de déploiement ni de dépense**.

## 3. Décision R07-A pour le seul scénario synthétique

Le porteur accepte la recommandation de mini-allowlist pour la démonstration fictive :

| Champ/scénario | Décision du porteur |
|---|---|
| `subject` synthétique | Inclus dans la réponse fictive de démonstration. |
| `email` synthétique du domaine réservé `example.com`/`example.org` | Inclus dans la réponse fictive de démonstration. Les fixtures actuelles sont fictives; aucun courriel réel n’est utilisé. |
| `roles` | Exclu de la réponse de démonstration. Un rôle d’autorisation interne ne devient pas un champ restituable par défaut. |
| Mot de passe, OTP, cookie/session, jetons, secret client, assertions/challenges, clés privées et journal complet | Exclus du jeu de preuve et de la réponse; ne pas les demander, capturer ou afficher. |
| Données, réponses ou transferts de clients réels | Non autorisés par cette décision; aucun allowlist réel n’est approuvé. |

Cette mini-allowlist est une **décision fonctionnelle de laboratoire**, pas une conclusion légale, une politique client, une API existante ou l’acceptation d’AC-US024-01. La présence actuelle du mot `email` et du `subject` dans les fixtures ne prouve pas qu’un parcours de demande produit existe.

## 4. Décision R07-B et état de préparation

Le porteur confirme que l’exercice synthétique/tabletop proposé peut utiliser le porteur lui-même comme **destinataire logique de routage** en sa qualité d’unique owner du projet EM AUTH.

Règles pour l’exercice :

1. l’identité et le rôle de la personne fictive ne sont pas présentés comme vérifiés par un système réel;
2. en cas d’identité non vérifiée, de rôle non compétent ou de demande hors mini-allowlist, ne retourner aucun contenu de profil, champ demandé ni indice sur l’existence d’un dossier;
3. marquer le cas comme `À_REVOIR_PAR_OWNER` dans la simulation et le diriger vers le rôle logique `OWNER_PROJET_EM_AUTH` (porteur);
4. cette « transmission » est une **transition documentaire/tabletop seulement** : aucune notification, courriel, message, dossier réel, canal ou accès externe n’est créé ou envoyé;
5. ne pas traiter les rôles `reader`/`writer` de fixtures ou le sélecteur de rôle du labo comme une vérification d’identité humaine.

**Feu vert obtenu :** R07-B peut démarrer et être exercée sur des cas synthétiques/documentaires sous ces contraintes.
**Limite :** il n’existe pas de formulaire ou workflow de demande produit à l’écran; le parcours, la transmission et l’AC-US024-02 ne sont donc pas encore testés dans une interface/implémentation. Le rapport tabletop doit garder distincts son résultat procédural et les statuts canoniques de l’AC, qui restent non commencée/non exécuté/non acceptée.

## 5. Pourquoi le banc synthétique a précédé la maquette

Le banc synthétique n’est pas une alternative à Figma ni à une interface. Son rôle est de faire éprouver les frontières techniques et de sécurité sans utilisateur/donnée réelle : flux OIDC, cookies et sessions, CSRF, autorisation par rôle, refus, WebAuthn, récupération simulée, séparation entre la réponse prévue et les secrets, et comportement de l’IdP de laboratoire. Des identités fictives rendent les cas reproductibles et empêchent de faire dépendre ces premiers tests d’un client.

Une maquette Figma aurait, elle, montré les écrans, le vocabulaire, l’ordre des actions, les erreurs et l’expérience clavier/mobile avant ou pendant le code. Elle n’aurait pas démontré les contrôles côté serveur, la validation d’un jeton, l’autorisation, l’idempotence ou l’absence de fuite dans une réponse/API. **La décision de départ a donc privilégié la preuve backend, mais ne signifie pas qu’il fallait retarder l’UX jusqu’à la fin.**

### Bénéfices et limites constatés pour ce projet

| Banc synthétique : bénéfices | Banc synthétique : coûts/risques |
|---|---|
| Aucun compte/client/donnée réelle nécessaire; tests locaux répétables et sans transfert. | L’interface existante est rudimentaire, générée dans le serveur; pas de maquette Figma ni de vraie UI de demande R07. |
| Permet de développer et de vérifier tôt protocole, session, contrôle d’accès et chemins de refus. | Un résultat de test vert peut être pris à tort pour une intégration réelle, alors que Docker/Keycloak et les navigateurs/authentificateurs n’ont pas tous été exercés ici. |
| Permet d’éprouver les réponses minimales, champs exclus et non-mutations avec des fixtures contrôlées. | Les comptes/rôles synthétiques ne prouvent ni identité humaine, ni séparation entre personnes, ni routage vers une équipe/client réel. |
| Rend possible la progression du produit avant la sélection d’une application cliente. | Une séquence centrée backend sans prototype visuel reporte les retours sur clarté, navigation, accessibilité et apparence, et peut créer du rework UX. |

### Ajustement adopté maintenant

À partir de cette décision, ne plus opposer « banc » et « Figma » :

1. conserver le banc synthétique comme **harnais de test**, sans en faire l’interface produit;
2. conduire les parcours visibles en parallèle — maquette/prototype, revue du porteur, puis UI codée;
3. lier chaque écran à ses états serveur (attente, succès minimal, refus générique, owner absent/indisponible), aux rôles et aux champs autorisés;
4. réaliser des captures visuelles de l’interface réellement disponible et des tests UX/accessibilité dès qu’une UI existe;
5. ne revendiquer aucune capture de parcours R07 de produit avant création du formulaire correspondant.

## 6. Pourquoi aucune capture réelle n’est jointe dans cette livraison

Inspection du dépôt et de l’environnement sandbox le 2026-11-03 : `app/server.mjs` produit des fragments HTML directement côté serveur et aucun fichier CSS/HTML de produit n’est présent; l’accueil actuel est une page technique minimale. Le login OIDC utilisable exige le Keycloak local, un secret de laboratoire et le navigateur. Docker, Docker Compose et un moteur de navigateur exploitable pour réaliser une capture n’étaient pas disponibles dans le sandbox. Les dépendances verrouillées ont été installées et `npm run test:stable` a été rejoué, mais ces tests automatisés ne produisent pas de preuve visuelle.

Aucune image statique, capture simulée ou maquette inventée n’est présentée comme l’application réelle. Pour obtenir des captures authentiques sur le poste du porteur, suivre le guide reproductible [`R07/DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md`](R07/DEMO-GUIDE-LOCAL-ET-CAPTURES-2026-11-03.md). Il couvre seulement les écrans déjà présents; une page de demande R07 n’existe pas encore.

## 7. Registres et statut

Cette directive et les recommandations acceptées sont consignées dans les livrables IMP-01/R07. Elles n’acceptent pas les AC, ne démarrent pas de traitement réel et ne changent pas les registres canoniques sans preuve/mandat correspondant. R07-B documentaire/tabletop est faisable; l’implémentation UI, l’exécution navigateur réelle et l’AC restent à vérifier à leur portée propre.

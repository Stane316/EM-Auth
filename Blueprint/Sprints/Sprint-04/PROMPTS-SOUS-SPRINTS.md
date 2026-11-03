# Prompts d'exécution encadrés — Sprint 04

> **Mise à jour documentaire du 3 novembre 2026 — priorité obligatoire.** Avant ce sprint, consulte la [notice officielle](../../Documentation/00-REFERENCE-OFFICIELLE-CAHIER-DES-CHARGES.md) et le [cahier des charges officiel v3 approuvé](../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf). En cas de divergence avec le README ou une fiche historique, le cahier officiel prévaut ; signale la divergence sans modifier silencieusement les sources. Les familles de stack explicitement retenues dans le cahier sont validées ; leurs correctifs, les ressources, les autres portes et autorisations restent à vérifier. Ne considère aucun sprint exécuté sans preuve. L'approbation du cahier ne vaut pas autorisation de développement ou de traitement. **Ne crée jamais de pull request**, ne pousse pas vers une branche protégée et n'effectue pas de fusion, rebase ou action destructive sans autorisation. Sur instruction distincte de réalisation, exécute uniquement le sous-sprint autorisé, rends compte et arrête-toi pour attendre l'autorisation avant le suivant.


[Retour au sprint](README.md) · **Statut :** prompts proposés, non exécutés. Chaque action exige le mandat correspondant ; ces prompts n'accordent ni G2, ni droits sur un poste, une configuration, un dépôt, un réseau, une dépense ou des données réelles.

## Tronc commun

> Tu interviens sur EM AUTH. Lis `Blueprint/Sprints/Sprint-04/README.md`, puis la fiche du sous-sprint. Préserve les documents existants : ne les modifie, déplace ni supprime. Écris les nouveaux livrables documentaires, si demandés, dans un dossier distinct sous `Blueprint/Sprints/Sprint-04/` ; signale les liens hors `Blueprint` avant export. Roadmap validée ; cahier officiel v3 approuvé selon confirmation de l’utilisateur ; S01–S03 non réputés exécutés. G1 concerne la construction cible ; vérifie une autorisation G2 dont la portée couvre explicitement le travail synthétique S04 avant écriture/exécution de code ou configuration. Sans mandat, prépare uniquement les documents et marque l'exécution BLOCKED. Utilise des données et comptes fictifs ; aucun service, identité ou application réels sans autorisation séparée. Aucun achat, compte externe ou exposition publique implicite. Ne supprime aucun volume ou fichier hors mandat. Distingue faits, hypothèses, décisions, tests réels, doubles et preuves ; n'invente aucune version, résultat ou approbation. Termine par fichiers, commandes et contrôles réellement exécutés, limites, risques et transmission.

## Prompt 04.1 — Mandat et prérequis

> En appliquant le tronc commun, suis `SS-04-1-MANDAT-PREREQUIS.md`. Cherche les décisions G2 et preuves S03 réellement disponibles ; vérifie si le mandat couvre S04, machine, opérateur, code, réseau, données fictives, conservation et arrêt. Ne présume pas qu'un plan ou une autorisation S03 suffisent. Documente les préconditions et questions ; sans droits et banc validés, n'exécute rien et marque BLOCKED. Transmets à 04.2.

## Prompt 04.2 — Contrat OIDC

> En appliquant le tronc commun, suis `SS-04-2-CONTRAT-OIDC.md`. Documente le flux navigateur–BFF–Keycloak réel de test, Code + PKCE S256, validation issuer/audience/signature/temps, state et nonce, redirection, session, CSRF et autorisation côté ressource. Cartographie les menaces, frontières et responsabilités sans inventer de système réel. Établis critères et scénarios négatifs et transmets à 04.3 ; pas de développement lors de cette analyse documentaire.

## Prompt 04.3 — Tests d'abord

> En appliquant le tronc commun, suis `SS-04-3-TEST-FIRST.md`. Après autorisation et vérification des préconditions, écris les tests exécutables avant le comportement à réaliser : flux nominal, state/nonce, issuer/audience/signature/expiration, redirect/PKCE, cookie/CSRF, droits et panne. Conserve l'échec attendu du parcours manquant dans un environnement valide ; une panne d'infrastructure est BLOCKED. Un test négatif déjà PASS par refus sûr reste valable : ne diminue aucune assertion pour provoquer un rouge. Identifie intégration réelle et doubles contrôlés ; transmets tests et résultats à 04.4.

## Prompt 04.4 — Intégration synthétique

> En appliquant le tronc commun, suis `SS-04-4-INTEGRATION-BFF.md`. Ne réalise le BFF et client fictifs qu'après mandat, banc et tests préalables. Utilise une bibliothèque OIDC maintenue, Code + PKCE, validation des réponses, session serveur et contrôle des droits de la ressource ; ne développe pas d'IdP maison. Rejoue les mêmes assertions et documente les résultats réels/doubles ; pas de secrets dans navigateur, dépôt ou preuves. Décris limites et état d'arrêt sans supprimer de ressource hors mandat. N'annonce ni pilote ni sécurité globale.

## Prompt 04.5 — Bilan et relais

> En appliquant le tronc commun, suis `SS-04-5-BILAN-TRANSITION.md`. Rassemble uniquement les mandats, tests et résultats effectifs ; qualifie chaque scénario, distingues IdP réel, double et précondition bloquée, puis présente écarts et réserves. Prépare les besoins futurs de S05 sur WebAuthn et récupération sans prétendre qu'ils sont réalisés. Ne lance pas S05 ni ne crée son dossier détaillé ; conserve EN ATTENTE toute approbation non documentée.

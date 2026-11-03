# Sous-sprint 06.4 — Essais synthétiques de retrait et révocation

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Sous mandat et après tests-first, réaliser le minimum nécessaire pour évaluer la suspension de comptes fictifs, le retrait des droits, les sessions et jetons sur des composants réels de laboratoire. Ce document n'exécute aucune opération.

## Préconditions cumulatives
- G2 couvre explicitement S06, écriture/exécution, comptes et rôles fictifs, cibles, API de test, rejeu, panne, réseau, opérateur, limites, conservation et arrêt ; aucun accès client ou achat implicite.
- Banc et prérequis des étapes précédentes effectivement documentés, IdP, BFF/application, API de test et base requis disponibles et autorisés ; au moins deux contextes fictifs si testés.
- Contrat [06.2](SS-06-2-CONTRAT-MESURE.md), tests [06.3](SS-06-3-TEST-FIRST.md), horloges, cadence, périmètre de mesure et seuil de laboratoire définis. Si seuil métier absent, conclusion métier reste INCONNUE.
- Premier test du comportement nominal manquant exécuté en environnement valide et échec attendu documenté ; pas de secret ou donnée réelle.

## Activités futures
1. Relire mandat, cibles, chemins et tests ; s'assurer qu'aucune opération ne touche de comptes, sessions, jetons ou systèmes réels. Vérifier état du banc et protections réseau, puis arrêter si hors périmètre.
2. Créer ou utiliser des identités et rôles fictifs autorisés ; exécuter un ordre de suspension ou de retrait et vérifier les nouvelles connexions, les sessions IdP et BFF/RP et les droits de la ressource, chacun séparément.
3. Tester avec sessions et jetons fictifs déjà émis : rejeu du cookie, access token encore valide, renouvellement si applicable et changement de rôle. Utiliser l'API de laboratoire réellement exécutée et noter les contrôles/caches/expiration effectifs.
4. Mesurer t0–t4 et dernière acceptation/premier refus stable par cible ; noter cadence, horloges, nœuds et incertitude. Si la cible est indisponible ou non observée : INCONNU, alerte et réconciliation ; aucune déclaration de succès global.
5. Sous autorisation spécifique, simuler panne/état indisponible, événement retardé ou action en cours ; qualifier les doubles. Vérifier le refus sûr des actions sensibles et le comportement de la politique documentée.
6. Tester poste partagé : déconnexion locale, retour navigateur, cache, expiration/inactivité et changement d'utilisateur fictif ; ne pas déduire la fermeture des autres sessions sans observation séparée.
7. Exécuter la non-régression des droits sur l'API réelle de test, y compris cas autorisé et non autorisé, et rejouer les mêmes assertions. Ne pas affaiblir les tests pour obtenir PASS ; documenter toute correction légitime et le retest.
8. Expurger les preuves de cookies, codes, jetons, mots de passe et secrets ; relever versions et résultats. Arrêter ou conserver les ressources selon le mandat, sans suppression ou désactivation de ressources hors périmètre.

## Critères de sortie
Observations par cible, fenêtre et dispositif effectivement testés ; seuil de laboratoire et statut métier distincts. Pas de PASS global si une cible est inconnue ; un jeton encore accepté est un résultat à mesurer, non à masquer. Le repli à doubles seul ne satisfait pas le test sur API réelle de laboratoire.

## Sorties si exécuté
Configuration et tests autorisés, résultats et chronologie expurgés, mesures par cible, état des ressources et écarts ; transmettre à [06.5](SS-06-5-BILAN-TRANSITION.md). Aucune opération de retrait n'est effectuée par cette rédaction.

## Risques
Jeton autonome encore accepté, état de cache obsolète, horloges divergentes, action en cours, réactivation retardée ou accès réel accidentel. Suspendre l'essai hors mandat et ne pas conclure au-delà de la preuve.

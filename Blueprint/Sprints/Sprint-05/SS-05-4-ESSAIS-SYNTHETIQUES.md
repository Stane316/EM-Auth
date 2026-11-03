# Sous-sprint 05.4 — Essais synthétiques d'enrôlement, MFA et reprise

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 5 h, humain actif 2 h ; total 7 h, soit 1,75 journée théorique de 4 h.

## Objectif
Sous mandat, réaliser le minimum de configuration ou de comportement nécessaire pour éprouver les parcours WebAuthn et de récupération fictifs, puis rejouer les tests préparés. Ce document n'exécute aucun essai.

## Préconditions cumulatives
- G2 couvre explicitement S05, l'écriture/exécution, la configuration des facteurs, appareils, opérateurs, données fictives, réseau, stockage et arrêt ; aucun achat ni accès client implicite.
- Les prérequis S04 sont prouvés pour l'environnement utilisé ; compte et application de test fictifs, navigateur et IdP disponibles et autorisés.
- Politique candidate et tests [05.3](SS-05-3-TEST-FIRST.md) établis ; premier échec attendu du comportement nominal manquant constaté dans un environnement valide.
- Authentificateurs virtuels ou physiques et scénarios humains identifiés ; pas de donnée ou preuve d'identité réelle.

## Activités futures
1. Relire mandat, configuration, versions, tests et périmètre ; identifier les authentificateurs et canaux fictifs. Ne pas modifier un compte réel ni créer d'accès public.
2. Configurer sous mandat les parcours d'enrôlement et d'authentification WebAuthn nécessaires, selon la politique candidate. Vérifier origine/RP ID, challenge et UV lorsqu'exigée ; qualifier les facteurs réellement utilisés plutôt que revendiquer un AAL.
3. Rejouer les tests S05-T01–T05 : parcours autorisé, invitations invalides, faux domaine/RP ID sur environnement fictif contrôlé, action sensible et facteur incompatible ; consigner navigateur et authentificateur réels ou virtuels.
4. Exécuter les simulations de perte, usurpation et double contrôle S05-T06–T08 avec rôles fictifs. Vérifier qu'un même initiateur ne peut approuver, qu'un nouveau contact n'est pas preuve unique et que l'échec de notification provoque trace et escalade. Une simulation par une personne n'établit pas l'existence d'une équipe réelle.
5. Vérifier le refus du credential retiré dans le service de test et distinguer explicitement sessions persistantes et copies synchronisées ; le test ne prouve ni effacement d'un fournisseur ni révocation globale, sujets à qualifier dans S06.
6. Tester sous autorisation les parcours clavier/lecteur, poste partagé et interruption de connexion ; noter les appareils, versions, barrières et contrôles préservés. Ne pas déclarer WCAG conforme à partir de quelques tests.
7. Rejouer les mêmes assertions, y compris les cas négatifs et sûrs déjà passants. Ne pas affaiblir un test ; motiver toute correction et retester. Expurger logs et rapports ; aucune donnée biométrique, OTP, PIN, QR, mot de passe, jeton ou justificatif réel.
8. Arrêter ou conserver comptes, facteurs et ressources synthétiques selon le mandat ; ne pas supprimer de ressources ou volumes non couverts. En cas d'exposition, de panne ou de secret réel détecté, suspendre et escalader.

## Critères de sortie
Chaque scénario visé dispose d'une preuve datée, de la catégorie de test et de ses limites ; les contrôles ou dispositifs indisponibles sont NON EXÉCUTÉS/BLOCKED/INCONNUS selon les faits. Une preuve virtuelle, une simulation de deux rôles ou le refus d'un credential ne valent pas respectivement compatibilité matérielle générale, séparation humaine réelle ou révocation globale.

## Sorties si exécuté
Configurations et tests synthétiques dans l'emplacement autorisé, rapport de scénarios et appareils/opérateurs, écarts, preuves expurgées et inventaire de ressources/arrêt ; transmettre à [05.5](SS-05-5-BILAN-TRANSITION.md).

## Risques
Récupération moins sûre que l'enrôlement, perte de facteur sans solution de reprise, confusion entre UV et assurance, exposition d'un secret, attestation abusive de conformité. Tout point critique non prouvé bloque la conclusion correspondante.

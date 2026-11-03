# Sous-sprint 03.2 — Versions, dépendances et chaîne logicielle

[Retour au sprint](README.md) · **Statut :** plan proposé · **Estimation :** agent 4 h, humain actif 2 h ; total 6 h, soit 1,5 journée théorique de 4 h.

## Objectif
Préparer une sélection reproductible et réversible des composants du banc fictif, vérifier leur compatibilité et leurs avis de sécurité, puis consigner les références exactes avant utilisation. Aucune installation n'est effectuée pendant la rédaction du présent plan.

## Entrées
Mandat et ressources réellement établis en [03.1](SS-03-1-MANDAT-FAISABILITE.md) ; [stack recommandée](../../../EM-AUTH/10-ROADMAP/STACK_ARCHITECTURE.md) ; [sources et limites](../../../EM-AUTH/10-ROADMAP/SOURCES.md) ; [stratégie CI sécurisée](../../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md).

## Activités
1. Établir la matrice minimale : composant, rôle dans S03, version exacte proposée, source officielle, support, licence, compatibilité, dépendances, empreinte ou digest, avis de sécurité, date, décision et contrôle. Ne pas imposer dès S03 une bibliothèque utile seulement à une étape ultérieure.
2. Vérifier la compatibilité Keycloak stable/PostgreSQL, l'image officielle et le runtime Java qu'elle embarque ; vérifier aussi la famille Node et les outils de tests si requis. Les familles de la roadmap sont des recommandations, pas une garantie pour un patch particulier.
3. Consulter les avis officiels au moment de l'exécution ; documenter les vulnérabilités applicables et leur traitement. La recherche précédente mentionnait notamment l'avis body-parser du 28 octobre 2026 : si Express/body-parser est utilisé, vérifier la version réellement résolue et le correctif ; ne pas déclarer vulnérable un composant non installé.
4. Contrôler les licences et les conditions de téléchargement, puis, si mandatées, récupérer les références exactes et enregistrer digest/empreinte et provenance. Un digest identifie des octets ; il ne prouve ni sécurité ni droits.
5. Définir mises à jour, exceptions et retour arrière pour le laboratoire. Pas de tag flottant `latest` dans une preuve reproductible ; pas de secret ou licence confidentielle dans le dépôt.
6. Signaler tout composant non supporté, incompatible ou à risque inacceptable ; interrompre son utilisation jusqu'à correction ou décision habilitée. Ne pas supposer qu'une exception suffit à autoriser un risque critique.

## Critères de contrôle
Avant sélection : exigences de compatibilité et champs requis définis. Après revue : références exactes et sources vérifiables pour les composants prévus ; avis et limites datés ; absence de version ou digest inventés. Si vérification externe impossible, classer INCONNU et ne pas prétendre avoir vérifié.

## Sorties si exécuté
Matrice de versions et licences, inventaire des composants/empreintes, registre des avis et points bloquants, recommandation de versions pour décision. Transmettre à [03.3](SS-03-3-TEST-FIRST-CI.md).

## Risques
Documentation « latest » changeante, digest non vérifié, dépendance transitive affectée, licence ignorée. La reproductibilité n'est pas une certification de sécurité.

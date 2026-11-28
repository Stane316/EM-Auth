# Bilan P02 — Marché et cas d’usage

**Identifiant :** GOV-P02-BILAN | **Version :** 1.0 | **Statut :** PROPOSED | **Date :** 2026-10-28  
**Objet :** synthèse des recherches documentaires et passage aux phases suivantes. **Dépendances :** [étude P02](../01-DISCOVERY/MARKET_AND_USE_CASES.md), [protocole](../01-DISCOVERY/P02_DISCOVERY_AND_PILOT.md), [sources](SOURCE_REGISTER.md#sources-de-recherche-p02). **Décision :** DEC-06.

## Résultat

**Phase P02 — recherche documentaire et recommandation de travail réalisées ; validation terrain et sélection d’un pilote réel non effectuées.** Hypothèse recommandée : PME structurée ou entreprise intermédiaire au Bénin, une application web métier interne intégrable, accès collaborateurs et privilégiés, accompagnement et exploitation définis. Aucun client, achat ni application réelle n’est identifié. Sélection définitive du segment et du pilote à présenter au directeur lors de la revue finale ; pas de sollicitation intermédiaire nécessaire pour continuer la recherche.

## Recherches et sources

Ont été consultés des extraits pertinents : politique PME du ministère, observatoire Internet ARCEP au 30 septembre 2025, communiqué Banque mondiale 2026, pages Microsoft, Keycloak et Grafana, offres déclarées par deux prestataires locaux et index des lois du gouvernement. Le texte ASIN n’a pas été récupéré au-delà d’un extrait de moteur. Voir [registre](SOURCE_REGISTER.md#sources-de-recherche-p02) pour méthode de lecture, dates et limites. Les chiffres ARCEP sont des abonnements, non des personnes ou une taille de marché IAM.

## Recommandation et limites

Six scénarios ont été comparés qualitativement ; les solutions et licences existantes peuvent rendre l’ajout d’un IdP inutile. La recommandation comporte une baseline « configuration de l’existant », des scénarios de révision et cinq hypothèses réfutables. P02 ne choisit pas de stack, ne prétend pas démontrer une conformité juridique ni établir de tarifs et n’est pas une étude terrain.

**Aucun entretien, inventaire réel, test d’intégration, PoC, devis, mesure client ou validation du directeur n’a été effectué.** Les guides d’entretien et d’essai sont préparés mais non exécutés. Les sources publiques n’établissent ni la fréquence du problème dans les PME ciblées, ni leur volonté de payer, ni l’existence d’une application compatible.

## Critères d’acceptation

| Critère | Résultat | Limite |
|---|---|---|
| Comparaison des scénarios | Réalisée, six scénarios et analyse de sensibilité | Jugements exploratoires, aucun classement quantitatif observé. |
| Hypothèses et critères pilote | Réalisé : MH-01–05, conditions d’éligibilité et critères d’arrêt | Non testés sur une organisation. |
| Sources et traçabilité | Registre daté, distinguant page lue et extrait de recherche | Pas de lecture exhaustive de toutes les sources ; informations évolutives à revérifier. |
| Sélection du segment/pilote par le directeur | Non effectuée, prévue à la revue finale | La recommandation n’est pas une décision validée ; les recherches continuent. |
| Entretiens, inventaire et tests | Préparés, non exécutés | Dépendront de volontaires, d’autorisations et d’un environnement. |

## Transmission

P03 : données d’identité, hébergement, transferts, qualification des acteurs ; P04 : comptes compromis, bypass, récupération et sessions ; P05–P07 : méthodes, cycle de vie et révocation ; P08–P11 : comparaison des fournisseurs, licences, exploitation et coûts. Prochaine phase logique : **P03 — Conformité et données**.


## Addendum — recherche stratégique Phase 3 (2026-11-03)

La recherche Phase 3 [Analyse stratégique](../01-DISCOVERY/PHASE-3-ANALYSE-STRATEGIQUE.md) complète la recommandation P02 par une lecture plus précise des preuves locales et des capacités du dépôt. La consultation a inclus le rapport ASIN annuel sur institutions étatiques/OIIC et les métadonnées de la WBES 2024, contrairement à l'étude initiale où le document ASIN n'était accessible que par extrait. Le périmètre ASIN n'établit pas une prévalence privée; la WBES n'est pas une étude IAM et le fichier de microdonnées n'a pas été analysé.

**Orientation mise à jour :** priorité de découverte à un profil d'organisation privée formelle ayant une application web intégrable, un responsable et un écart d'accès mesurable; comparer d'abord le renforcement de l'IdP existant. Ce n'est ni un choix de client ni une conclusion de demande payante. L'éducation est une cible secondaire d'étude; finance, administration/OIIC et santé sont différées comme premiers pilotes en raison des exigences et risques à qualifier. Aucun entretien, devis, test client ou benchmark effectué. Voir registre des sources, section Phase 3.

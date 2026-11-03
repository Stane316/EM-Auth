# PRD — définition produit EM AUTH
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Cahier directeur](CAHIER_DES_CHARGES_DIRECTEUR.md) · [P12](MVP_SCOPE.md) · [FRD](FRD.md) · [Exigences](REQUIREMENTS.md) · [Métriques](PRODUCT_EVIDENCE_AND_METRICS.md).

## 1. Problème et hypothèses
Une organisation pourrait manquer de contrôle cohérent sur l’authentification, l’attribution et le retrait d’accès à une application interne. Les capacités existantes, difficultés, coût et volonté d’achat sont inconnus ; aucune observation ou client réel ne soutient encore cette hypothèse. Hypothèses H12-01–08 et protocole de validation figurent en P12.

## 2. Utilisateurs et résultats
| ID | Besoin formulé comme hypothèse à vérifier | Exigences liées |
|---|---|---|
| US-01 | Comme responsable métier, je veux approuver une identité et son accès pour que seules les personnes habilitées entrent. | REQ-13-01–04, 14–15 |
| US-02 | Comme utilisateur, je veux me connecter et obtenir une aide accessible pour effectuer mon travail sans partager mes identifiants. | REQ-13-05–07, 18, 30–31 |
| US-03 | Comme utilisateur ayant perdu mon facteur, je veux récupérer mon compte sans permettre une usurpation. | REQ-13-08–10 |
| US-04 | Comme responsable, je veux retirer l’accès d’une personne et connaître le résultat par application/API. | REQ-13-11–13, 19, 36 |
| US-05 | Comme opérateur mandaté, je veux détecter et traiter incident ou panne sans exposer de secrets et restaurer sans réactiver des droits retirés. | REQ-13-21–23, 26–29, 34–35 |
| US-06 | Comme décideur, je veux comparer coût, alternatives, traitement de données et sortie avant engagement. | REQ-13-24–25, 32–33 |

## 3. Proposition et frontières
Une organisation, une application web et les voies/API de son périmètre ; identité existante ou IdP candidate selon P08–P11 ; assistance et exploitation contractées. L’utilisateur ne doit pas comprendre l’architecture interne. Les permissions métier restent à l’application ; MFA privilégiée, retrait et reprise ne sont pas des options facturables permettant une version non sécurisée. Le support, le facteur et la sécurité de l’utilisateur ordinaire dépendent du cas, sans prétendre que tous les risques disparaissent.

Priorisation : MUST M01–M13 ; SHOULD, COULD, LATER comme [P12](MVP_SCOPE.md). Pas de promesse de connexion hors ligne, multi-client à grande échelle, conformité sectorielle, SLA ou synchronisation automatique. Si un résultat critique nécessite une automatisation, celle-ci devient MUST pour ce cas.

## 4. Parcours et exceptions
Qualification → arrivée/enrôlement → connexion → accès métier → modification/retrait → récupération ou incident → sortie. Succès et refus sont décrits dans [FRD](FRD.md), et chaque exigence critique associe une erreur et un test. Un canal humain existe par contrat ; disponibilité et coordonnées restent à établir.

## 5. Mesures et décisions
Mesures candidates MET12-01–08 : réussite de parcours, enrôlement, temps de retrait par cible, récupération sûre, adoption, assistance, coûts et incidents. Définitions, populations, exclusions et données manquantes dans [P12](PRODUCT_EVIDENCE_AND_METRICS.md) ; aucune mesure ni cible constatée. Comparer à une baseline sur périmètre équivalent, sans interpréter usage élevé comme sécurité prouvée.

## 6. Contraintes et prérequis
Conformité P03, MFA/récupération P05–P06, sessions P07, produit et licences P08, intégration P09, service/reprise P10 et budget P11 ; choix et données à vérifier. Le dossier proposé est destiné à la revue globale du directeur, puis à la revue de sécurité, avant engagement/pilote ; il ne crée aucun accord.

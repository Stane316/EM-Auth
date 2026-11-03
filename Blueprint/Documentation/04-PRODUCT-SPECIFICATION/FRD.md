# FRD — comportements fonctionnels candidats
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Cahier directeur](CAHIER_DES_CHARGES_DIRECTEUR.md) · [PRD](PRD.md) · [Registre des exigences et tests](REQUIREMENTS.md) · [Traçabilité](REQUIREMENTS_TRACEABILITY.md). Aucun comportement n’est implémenté ou testé. Les noms de composants sont logiques et ne décrivent pas une API déjà conçue.

## 1. Acteurs et responsabilités provisoires
Demandeur et approbateur métier ; utilisateur ; administrateur identifié ; support/opérateur autorisé ; propriétaire RP/API ; responsable de traitement à qualifier ; fournisseur tiers selon contrat. Le client décide des droits métier ; EM ne prend ni mandat d’exploitation ni responsabilité juridique implicite. Comptes normaux et privilégiés distincts selon modèle de risque ; canal d’urgence indépendant de la panne visée.

## 2. États, règles et conflits
**Identité** : DEMANDÉE → APPROUVÉE → ENRÔLÉE → ACTIVE → SUSPENDUE → RÉACTIVÉE sous approbation ou TERMINÉE. Une transition n’est pas nécessairement automatique ; retenir l’historique minimal et le responsable. L’identité n’est pas une permission métier. Un compte SUSPENDU ne peut redevenir actif par restauration ancienne ni par nouveau lien sans décision autorisée.

**Récupération** : OUVERTE → PREUVES_VÉRIFIÉES → APPROUVÉE → FACTEUR_REMPLACÉ → NOTIFIÉE/CLÔTURÉE ; PREUVES_INSUFFISANTES → REFUSÉE ou ESCALADÉE. Preuve indépendante et double contrôle sensible ; ne pas transmettre facteur ou code dans preuve. Échec d’une notification est tracé et escaladé, pas masqué.

**Retrait** : ORDRE_AUTORISÉ → EN_COURS → CONFIRMÉ sur chaque cible ; sinon ÉCHEC/INCONNU et escalade. Le statut global est CONFIRMÉ uniquement si chaque cible prévue est confirmée dans les limites convenues ; aucune cible non observée ne vaut succès. L’horloge démarre à l’ordre autorisé, jusqu’au dernier refus mesuré par cible. Un logout volontaire n’est pas un départ ni une suspension.

## 3. Cas d’usage et erreurs
| Cas | Précondition → action → résultat | Erreur / exigence et test |
|---|---|---|
| UC-01 Cadrer | Mandat → inventorier RP, API, chemins, propriétaire et contrôle → périmètre signé ultérieurement. | Chemin inconnu ou bypass : ne pas déclarer protégé ; REQ-13-01/17, T13-01/17. |
| UC-02 Accorder | Approbateur vérifié → identité rapprochée et enrôlée → droit minimum côté application. | Ambiguïté, invitation expirée ou approbation absente : refus ou escalade ; REQ-13-02–04/14, T13 correspondants. |
| UC-03 Connexion | Utilisateur actif → authentification adaptée et transaction vérifiée → session RP et ressource autorisée. | MFA absente, message d’erreur générique, preuve/redirect invalide : refus ; REQ-13-05–07/16/18, T13 correspondants. |
| UC-04 Action sensible | Session active → preuve fraîche et autorisation → action tracée. | Assertion silencieuse ou trop ancienne : pas d’action ; REQ-13-15/20/22, T13 correspondants. |
| UC-05 Récupérer | Perte déclarée → preuve indépendante, double contrôle sensible, désactivation facteur, notification → reprise. | Preuve insuffisante, notification impossible : refus ou escalade selon étape ; REQ-13-08–10, T13 correspondants. |
| UC-06 Déconnexion | Utilisateur → invalidation session RP locale → message sur portée IdP/autres RP. | Autres cibles non confirmées restent inconnues ; REQ-13-19, T13-19. |
| UC-07 Départ ou retrait | Autorité → désactivation, retrait par cible → mesure et confirmation. | RP/API indisponible, cache ou token encore accepté : échec/inconnu et escalade ; REQ-13-11–13/36, T13 correspondants. |
| UC-08 Panne/reprise | Panne → refuser action sensible non vérifiable, alerter → restauration isolée et réconciliation avant ouverture. | Historique absent : comptes concernés restent fermés ; REQ-13-21/26–29, T13 correspondants. |
| UC-09 Incident | Opérateur → qualification et préservation expurgée → escalade à responsable compétent. | Aucun acteur ou droit certain : escalade juridique, pas d’annonce de conformité ; REQ-13-22–25/35, T13 correspondants. |
| UC-10 Sortie | Mandat → exporter données autorisées et rapprocher → transfert et ré-enrôlement des facteurs nécessaires. | Mapping incomplet : ne pas déclarer réussite ; REQ-13-32/33, T13 correspondants. |

## 4. Interfaces et données — niveau conceptuel
Les éléments minimaux à qualifier comprennent identité stable, statut, autorité, rôles/attributions, authentificateurs (métadonnées nécessaires seulement), événements et résultats par cible. Protéger secrets, minimiser attributs et logs ; définir rétention et droits P03. Les messages d’erreur externes n’exposent pas secrets ni existence d’un compte ; l’opérateur voit une trace utile sous contrôle. Des APIs ou champs exacts seront définis en P15 après qualification ; aucune route, protocole ou schéma inventé.

**Branche OIDC conditionnelle :** si choisie, Code + PKCE S256 candidat, vérifier transaction, `issuer`, audience, signature, nonce/état selon profil et fraîcheur si pertinente ; aucun ID token utilisé comme access token API. **SAML** : appliquer les contrôles propres au profil P09. Sans accès direct maîtrisé, une passerelle seule ne prouve pas protection.

## 5. Exigences non fonctionnelles
Sécurité et confidentialité REQ-13-05–36 ; accessibilité REQ-13-30 ; équipements partagés REQ-13-31 ; disponibilité/reprise et exploitation REQ-13-26–29 ; audit REQ-13-22–23 ; réversibilité et coût REQ-13-32–33. Aucun objectif numérique de disponibilité, latence, RTO/RPO, rétention ou support n’est décidé. Les tester aux seuils réellement convenus ; le manque de seuil interdit d’affirmer leur atteinte.

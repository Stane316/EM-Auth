# P09 — Fiche d'inventaire et de qualification d'une application
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
Modèle vierge, non profil constaté. [Étude P09](INTEGRATION_PROTOCOLS.md) · [Essais INT09](INTEGRATION_INTEROP_TESTS.md) · [P03](../01-DISCOVERY/LEGAL_ASSESSMENT.md). Ne pas y inscrire de secret, de jeton, de certificat privé ou de donnée personnelle non nécessaire.

**Règle de preuve :** marquer chaque champ INCONNU, DÉCLARÉ, DOCUMENTÉ VERSIONNÉ, OBSERVÉ ou TESTÉ ; préciser source, date, version, environnement, responsable et preuve expurgée. « Testé » n'équivaut pas à « validé » ; une attestation seule ne prouve pas le bon comportement d'une configuration.

| Catégorie | Informations à relever | État actuel |
|---|---|---|
| Client et responsabilité | Responsable métier, propriétaire applicatif et sécurité, mandats d'EM ; interlocuteur éditeur et exploitation | INCONNU |
| Produit | Nom, éditeur, build exact, édition, modules de SSO, environnement, modèle support/correctifs et licence des fonctions | INCONNU |
| Parcours | Web/SPA/BFF/mobile/service, rôle RP/SP/IdP/AS/RS/SCIM client/serveur, flux et protocoles dans **chaque sens** | INCONNU |
| Baseline et chemins | IdP/annuaire/source existants, domaines et routes, accès direct, API, mobilité, comptes locaux/admin et secours | INCONNU |
| OIDC/OAuth si documenté | Version/profil, discovery/issuer, client public ou confidentiel, callback exact, PKCE, méthode d'authentification, support mix-up, algorithmes, audience, scopes, `auth_time`, logout | INCONNU |
| SAML si documenté | Version/profil, IdP/SP et bindings, `entityID`, ACS, metadata, clés et signature sur assertion/response, NameID, `InResponseTo`, SLO et horloges | INCONNU |
| LDAP/SCIM/autre si documenté | Fournisseur/consommateur, version, direction, endpoints et schémas, opérations/attributs/groupes, pagination et reprise, droits service, TLS | INCONNU |
| Identité et autorisations | Source de vérité, ID immuable, mapping `(iss, sub)` ou identifiant SAML, correspondance comptes, rôles métier, traitement doublons et comptes désactivés | INCONNU |
| Sessions et retrait | Session RP/IdP, logout et API, caches/TTL, bornes acceptables par ressource, mécanisme de désactivation et réconciliation, mesures P07 | INCONNU |
| Appareils et connectivité | Types et versions réels, matériel partagé, navigateur, accès réseau, contraintes de bande passante et latence | INCONNU |
| Opération et contraintes | Certificats, clés, sécurité, audit, alertes, support, modification, plan de retour et coûts existants/nouveaux | INCONNU |
| Essai autorisé | Propriétaire, mandat écrit, périmètre, fenêtre, comptes fictifs, niveaux de risque, ressources et procédure d'arrêt ; contacts | INCONNU |
| Confidentialité | Données, finalité, lieux/tiers, durée, preuves et conformité P03 ; ne pas demander secrets | INCONNU |

## Contrat et décision
- Source officielle du produit **et version exacte** : INCONNUE ; date de consultation et limite d'accès : INCONNUES.
- Contrat d'intégration par lien : paramètres, contrôles, responsabilités et erreurs décrits dans [P09 §5](INTEGRATION_PROTOCOLS.md), valeurs réelles INCONNUES.
- Option retenue, justification, conditions d'invalidation et seuils : À VALIDER ; aucun protocole arrêté.
- Résultats INT09 et P07 : NON EXÉCUTÉS ; écarts, retests, décision humaine et date : INCONNUS.

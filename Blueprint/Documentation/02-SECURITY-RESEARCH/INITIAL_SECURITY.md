# Recherche de sécurité initiale — limites et hypothèses
**Version :** 0.1 | **Statut :** RESEARCH | **Mise à jour :** 2026-10-28

Objectif : identifier les contrôles structurants ; périmètre : scénario web hypothétique ; références et limites [S01–S04](../00-GOVERNANCE/SOURCE_REGISTER.md). Aucun contrôle n’est implémenté ou vérifié. Décisions DEC-02/03.

## Méthodes et limites
| Méthode | Phishing / rejeu | Réseau et limites | Utilisation envisagée |
|---|---|---|---|
| Mot de passe | Hameçonnable ; compromis réutilisable | Serveur requis ; stockage et limitation de tentatives critiques | Seulement avec protections complémentaires si retenu. |
| TOTP | Code relayable en temps réel ; contrer rejeu côté serveur | Génération locale possible, mais authentification à un service distant nécessite réseau ; synchronisation horaire | Option sous analyse de risque, pas équivalent anti-phishing. |
| SMS OTP | Relayable ; risques opérateur et détournement numéro | Distribution réseau, coût et dépendance opérateur | Ne pas présumer universel ni substitut à méthode résistante. |
| Push | Approvals sollicitables et fatigue MFA | Réseau et application ; sécurisation de l’enrôlement | À comparer, non retenu par défaut. |
| WebAuthn/passkey | Résistance au phishing par liaison à l’origine/RP si correctement configuré ; ne prévient pas vol de session | Compatibilité, récupération, synchronisation et postes partagés à tester | Priorité d’expérimentation pour privilégiés. |
| Clé matérielle FIDO2 | Protection anti-phishing possible ; perte et vol restent possibles | Achat, remplacement et logistique | Tester clé principale et secours pour privilégiés. |
| Certificats/machine | Dépend des clés et du protocole ; gestion PKI | Délivrance et rotation coûteuses | Hors scénario initial, à étudier si service ou infrastructure pertinent. |
| Authentification adaptative | Ne remplace pas un facteur résistant ; signaux fraudables | Données et fonctionnement sensibles au contexte | Pas de moteur initial supposé. |

NIST AAL2 et AAL3 sont des ensembles complets de conditions, pas des synonymes de « MFA » : ne pas revendiquer de niveau sans évaluation exhaustive. Des passkeys synchronisées ne prouvent pas automatiquement les exigences de clé non exportable AAL3.

## Menaces, mesures et essais prévus
| Scénario | Précondition / actif | Prévention et détection proposées | Essai et résiduel |
|---|---|---|---|
| Phishing et AitM | Faux site et victime ; identifiants/session | WebAuthn lié au RP, alertes anomalies ; ne pas abaisser le parcours alternatif | Faux domaine et tentative de relais ; session existante toujours exposée. |
| Vol de session/jeton | Terminal ou navigateur compromis | Cookies Secure/HttpOnly et SameSite compatible, TLS, limitation des durées selon risque, limitation des fuites ; détection de sessions anormales | Rejouer après déconnexion et désactivation ; jetons déjà émis et sessions RP peuvent survivre. |
| Force brute/stuffing | Identifiants connus/estimés | Limitation progressive et surveillance, messages non énumérants | Tentatives distribuées, disponibilité et fausses alertes ; verrouillage peut servir au déni de service. |
| Récupération frauduleuse | Attaquant imite salarié ; compte et facteurs | Vérification par canal indépendant, contrôle séparé privilégiés, notifications et journal | Exercice d’ingénierie sociale et contournement ; indisponibilité support possible. |
| Mauvaise configuration OIDC | URI, client ou issuer mal configurés | Authorization Code + PKCE S256 envisagé ; URI exactes ; valider signature, issuer, audience, nonce et expiration du ID token selon profil ; protéger state/CSRF | URI pirate, mauvais issuer/audience, code injecté, absence PKCE ; mécanismes applicatifs séparés. |
| Compte admin compromis | Facteur volé, opérateur malveillant | Moindre privilège, MFA résistant, journal et séparation des tâches | Élévation, révocation et abus support ; risque interne résiduel. |
| Défaut isolation | Service partagé et erreur d’autorisation | Tenant déterminé côté serveur, accès par périmètre et tests négatifs | A lit/modifie/exporte objets et logs de B ; uniquement si multi-tenant retenu. |
| Dépendances, secrets ou fournisseur | Dépendance vulnérable ou panne | Versions suivies, scans, secrets hors journaux, sauvegarde et plan d’incident | Injection secret dans logs, restauration isolée, panne ; efficacité non démontrée. |

Les chemins d’urgence ne doivent pas constituer un accès permanent plus faible. Aucun objectif de durée d’expiration, reprise ou disponibilité n’est fixé ; définir après évaluation d’impact. La révocation de l’IdP ne garantit pas celle des sessions applicatives ni des JWT déjà délivrés : documenter et tester chaque intégration.

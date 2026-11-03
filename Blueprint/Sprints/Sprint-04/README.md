# Sprint 04 — Intégration OIDC et BFF en environnement synthétique

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 03](../Sprint-03/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Cette livraison est une **rédaction du sprint et de ses sous-sprints**, non une exécution. Aucun code, test, compte, service, banc ou déploiement n'est créé dans cette mission. La roadmap est validée ; le cahier et les choix de mise en œuvre ne sont pas réputés approuvés.

## 1. Objectif

Après autorisations et prérequis, démontrer **en laboratoire synthétique** la connexion d'une application web fictive à un fournisseur d'identité Keycloak réel par un BFF (*Backend for Frontend*) et OpenID Connect (OIDC), avec **Authorization Code + PKCE S256**, une session côté serveur et un exemple de contrôle d'accès côté ressource.

La preuve cherchée porte uniquement sur les scénarios exécutés, avec des identités fictives. Elle ne constitue ni pilote, ni produit cible autorisé, ni conformité, ni preuve globale de sécurité. Le retrait complet multi-cibles, le parcours MFA et la récupération sont traités respectivement dans les sprints suivants et ne sont pas déclarés complets ici.

## 2. État de départ et décisions

| Élément | État connu | Traitement pour S04 |
|---|---|---|
| Roadmap | Validée par l'utilisateur ; S04 prévoit PoC BFF, application fictive et Keycloak. | Référence de planification, sans mandat général d'exécution. |
| S01–S03 | Dossiers de sprint rédigés ; exécution et clôture non attestées. | Rechercher un bilan et des preuves effectives ; ne pas supposer qu'un banc S03 existe. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) produite, non réputée approuvée. | Exigences candidates à relier aux scénarios ; aucune approbation fictive. |
| G1 | Cadre produit, ressources et stack à approuver avant **construction cible**. | Ne pas assimiler ce sprint de laboratoire à l'implémentation cible ; G1 demeure distincte. |
| G2 | Autorisation spécifique d'une PoC synthétique. | Vérifier qu'elle couvre réellement **S04**, la machine, les données, les composants, les tests, le réseau et l'opérateur. Sinon, demander une extension avant exécution. |
| Environnement | Client et application réels, poste utilisateur, banc, domaine, budget et accès inconnus. | Utiliser seulement des ressources fictives et autorisées ; aucun accès tiers ni achat implicite. |

Les registres P18 et de gouvernance sont historiques sur les décisions antérieures ; la validation de la roadmap ne démontre pas que les autres lacunes ont été levées. Une autorisation de S03, si elle existe, ne couvre S04 que si sa portée le prévoit.

## 3. Périmètre

**Inclus après mandat :** configuration d'un client OIDC fictif, BFF et application de test, fournisseur Keycloak réel, données synthétiques, connexion Code + PKCE S256, validation des réponses, session serveur, protection CSRF et exemple de contrôle d'autorisation sur une ressource fictive ; tests positifs/négatifs et preuves expurgées.

**Exclus :** identité ou application client réelles ; données personnelles réelles ; exposition publique non autorisée ; serveur d'identité développé maison ; SAML/SCIM ; récupération et MFA complètes ; révocation multi-cibles garantie ; service de production, achat, compte externe, pilote ou engagement de disponibilité. Aucun composant tiers n'est supposé autorisé sans mandat.

## 4. Découpage et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 04.1 | [Mandat et prérequis](SS-04-1-MANDAT-PREREQUIS.md) | Vérifier la portée de G2, les preuves S03 et le périmètre fictif. | 3 h | 1 h | Sources et autorisations effectivement disponibles. |
| 04.2 | [Contrat OIDC et modèle de menace](SS-04-2-CONTRAT-OIDC.md) | Définir flux, frontières, paramètres, menaces et responsabilités applicatives. | 3 h | 2 h | 04.1 ; étude documentaire possible sans exécution. |
| 04.3 | [Tests d'abord et scénarios négatifs](SS-04-3-TEST-FIRST.md) | Après mandat, écrire les tests exécutables avant le code et établir l'échec attendu applicable. | 4 h | 2 h | Banc et composants autorisés ; contrat de 04.2. |
| 04.4 | [Intégration BFF et session](SS-04-4-INTEGRATION-BFF.md) | Après autorisation, réaliser le minimum synthétique et rejouer les mêmes tests. | 4 h | 2 h | Préconditions et tests établis, échec attendu documenté. |
| 04.5 | [Bilan et relais S05](SS-04-5-BILAN-TRANSITION.md) | Rassembler preuves, écarts et limites ; préparer la suite sans la lancer. | 2 h | 1 h | Résultats de 04.1–04.4 effectivement disponibles. |
| **Total** | | **Sprint complet planifié** | **16 h** | **8 h** | **24 h**, soit **6 jours d'effort théorique de 4 h**. |

Ventilation de la prévision S04, non relevé réel ni devis. **Durée calendaire : 2 à 3 semaines indicatives**, hors attentes longues. Les étapes peuvent être reprises après un échec ; une étude documentaire n'exige pas G2, mais écriture/exécution de code, configuration et accès au banc exigent un mandat couvrant l'action.

## 5. Ressources et coûts

- Poste, capacité, droits, runtime, moteur de conteneurs, réseau et banc doivent être vérifiés sur l'environnement réellement autorisé. Les caractéristiques de la sandbox ne sont pas celles du poste de l'étudiant.
- Hypothèse étudiante : 8–12 h actives/semaine à confirmer ; cours généralement 7–13 h, certains jours seulement 2 h, samedi variable et dimanche non présumé travaillé. Les heures agent et humaines sont des charges distinctes ; l'agent dépend de sessions et de droits disponibles.
- **Aucune nouvelle dépense directe envisagée** en local avec ressources déjà disponibles et autorisées. Cela n'établit pas un coût total nul : énergie, connexion, matériel, temps humain et éventuel tarif agent sont inconnus.
- Formule : `16 h agent × tarif applicable + 8 h humain × taux retenu + dépenses expressément autorisées + quote-part des charges`, à recalculer avec heures réellement constatées et sans double comptage. Pas d'achat, hébergement, domaine ou compte externe implicite.

## 6. Architecture et règles de référence

**Flux de laboratoire envisagé :** navigateur fictif → application/BFF → redirection vers Keycloak réel de test → retour au BFF avec code d'autorisation → échange côté serveur avec vérificateur PKCE → validation des réponses et création d'une session serveur → contrôle de l'accès à une ressource fictive. PostgreSQL réel peut soutenir le banc et la session selon la configuration autorisée de S03.

- Client confidentiel côté BFF ; bibliothèque OIDC maintenue et versions/digests fixés après revue. **Ne pas implémenter soi-même le protocole ou la cryptographie.**
- `state`, nonce et `code_verifier` imprévisibles, liés à la transaction et utilisés une seule fois ; PKCE S256 ; redirect URI préenregistrée et exacte. Vérifier émetteur, signature/clé, algorithme autorisé, audience, expiration et autres contrôles applicables ; ne pas accepter de valeur invalide.
- Session opaque côté serveur ; cookie `HttpOnly`, `Secure` et `SameSite` selon le profil, identifiant renouvelé à l'authentification ; protections CSRF adaptées aux requêtes modifiant l'état. Aucun jeton ou secret en URL, logs, navigateur ou `localStorage`.
- La ressource fictive vérifie elle-même les droits sur chaque requête : une authentification réussie n'octroie pas automatiquement une autorisation métier. Un exemple local ne prouve pas les droits d'une application réelle.
- Choisir un **contexte sécurisé** pour les essais navigateur et cookies ; documenter séparément tout mécanisme local de confiance et ne pas exporter un assouplissement de laboratoire vers production. Aucun certificat ou nom de domaine réel n'est supposé disponible.

## 7. Tests-first et interprétation

Après mandat : écrire des tests exécutables avant le comportement à construire ; exécuter un test du parcours manquant dans un environnement de test valide et consigner l'échec attendu, puis implémenter et rejouer les **mêmes assertions**. Une erreur de démarrage de Keycloak, de réseau, de certificat ou de base est une précondition **BLOQUÉE / INCONNUE**, pas un rouge fonctionnel.

Les tests négatifs sont écrits avant le code également. Certains peuvent déjà passer parce que l'application refuse tout par défaut : conserver ce résultat valide, ne pas affaiblir la sécurité pour provoquer un rouge. Ne jamais supprimer ou diminuer les assertions pour obtenir PASS ; documenter toute correction légitime de test et son retest.

Tester le flux nominal avec **Keycloak réel et navigateur/BFF de test**, et PostgreSQL réel si le scénario l'utilise. Certains jetons mal signés ou émetteurs frauduleux peuvent nécessiter un **double ou un dispositif de test contrôlé** : identifier cette preuve séparément et ne pas la déclarer comme une réponse négative de Keycloak réel. Un double ne remplace pas l'intégration réelle.

## 8. Matrice minimale des scénarios S04

| ID | Scénario candidat | Critère attendu / preuve |
|---|---|---|
| S04-T01 | Connexion nominale Code + PKCE S256 | Session fictive créée après validation, sur Keycloak réel ; aucune preuve de sécurité globale. |
| S04-T02 | `state` absent, erroné ou rejoué | Transaction refusée ; aucune session authentifiée issue du retour. |
| S04-T03 | Nonce absent ou erroné dans la réponse applicable | Réponse refusée ; aucune session authentifiée. |
| S04-T04 | Mauvais émetteur, audience, signature ou jeton expiré | Validation refusée ; préciser si chaque cas utilise IdP réel, jeton modifié ou double contrôlé. |
| S04-T05 | Redirect URI non enregistrée ; mauvais `code_verifier` | Autorisation/échange refusé ; ne pas contourner la configuration de l'IdP. |
| S04-T06 | Cookie, fixation et CSRF | Attributs et rotation vérifiés ; requête modifiant l'état sans protection refusée. |
| S04-T07 | Ressource fictive sans droit ou demande forgée | Contrôle côté serveur refuse l'accès malgré une authentification valide. |
| S04-T08 | Indisponibilité Keycloak/base | Échec contrôlé ; ne pas attribuer une identité ni désactiver les vérifications. |
| S04-T09 | Journaux et arrêt | Aucun secret/jeton dans preuves ; état des composants et conservation respectent le mandat. |

Correspondances candidates : REQ-13-14/T13-14 (droits côté ressource), 16/T13-16 (fédération), 18/T13-18 (session/CSRF), 21/T13-21 (panne) et 36/T13-36 (jetons API selon profil). Consulter les [exigences](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) et la [traçabilité](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) avant de conclure : ces scénarios S04 ne couvrent pas nécessairement tous les aspects de chaque exigence. **Tous sont NON EXÉCUTÉS à ce stade.**

## 9. Définition de terminé

1. Portée G2 et autorisations S04 vérifiées ; banc de test réel prêt ou S04 technique marqué BLOCKED. S03 non attesté n'est pas supposé réalisé.
2. Contrat et menaces documentés ; versions, composants, jeux fictifs, chemins, réseau, rôles et limites connus et autorisés.
3. Tests exécutables créés avant le comportement concerné ; échec du parcours manquant observé en environnement valide ; mêmes assertions et cas négatifs rejoués. Un échec d'infrastructure n'est pas un rouge fonctionnel.
4. Scénarios nominal et négatifs exécutés selon leur profil de preuve ; résultats, versions, dépendances et recours éventuel à un double clairement consignés. Aucun résultat ne passe automatiquement de NON EXÉCUTÉ à PASS.
5. Session, CSRF et contrôle d'accès côté ressource vérifiés pour la démonstration ; absence de secrets dans les preuves, état de conservation et d'arrêt documenté.
6. Bilan de sprint et relais S05 préparés, avec écarts, preuves et questions ; revue humaine et autorisation suivante consignées uniquement si effectivement reçues. Une limitation critique bloque la clôture technique ou le scénario concerné.

## 10. Risques et réponses

| Risque | Réponse / conséquence |
|---|---|
| S03 ou G2 non établis | Préparation documentaire possible ; aucune exécution S04, statut BLOCKED. |
| Faux jeton ou attaque AiTM | Validation des assertions par bibliothèque et tests négatifs ; si preuve partielle, ne pas conclure globalement. |
| Session ou CSRF compromis | Cookies protégés, rotation, contrôles côté serveur et cas négatifs ; pas de jetons dans le navigateur. |
| Authentification confondue avec droits métier | Ressource de test décide et refuse les opérations non autorisées. |
| Mauvais certificat/HTTPS local | Définir contexte de test sûr ; tout relâchement local identifié, jamais promu en production. |
| Données ou service réels touchés | Refuser accès non autorisé ; données fictives, réseau/ports et conservation limités au mandat. |
| Fausse preuve due à un double ou une panne | Distinguer catégories d'essais et préconditions ; ne pas assimiler un mock à l'intégration réelle. |

## 11. Documents et restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Pour chaque étape : sources, version, mandat, tests et contrôles réellement effectués, résultats, preuves expurgées, limites, décisions et transfert. Aucune transition automatique vers S05.

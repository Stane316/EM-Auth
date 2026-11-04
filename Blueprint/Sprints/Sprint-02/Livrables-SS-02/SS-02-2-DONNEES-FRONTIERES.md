# SS-02.2 — Données, flux et frontières de responsabilité (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 02.2 — Données et frontières
**Rédaction :** agent Arena (exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** cartographie logique conditionnelle exécutée ; aucune donnée réelle, aucune conclusion juridique, aucun rôle juridique attribué sans fait.
**Mandat :** prompt 02.2 + [fiche SS-02-2](../SS-02-2-DONNEES-FRONTIERES.md) ; contraintes de [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md).
**Sources :** [DATA_MODEL (P15)](../../../Documentation/06-ARCHITECTURE/DATA_MODEL.md) · [PROCESSING_REGISTER (P03)](../../../Documentation/01-DISCOVERY/PROCESSING_REGISTER.md) · [LEGAL_ASSESSMENT (P03)](../../../Documentation/01-DISCOVERY/LEGAL_ASSESSMENT.md) · [STACK_ARCHITECTURE](../../../Documentation/10-ROADMAP/STACK_ARCHITECTURE.md) · [PDF v3 §4/§7/§9](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf).

> La représentation reste **logique et conditionnelle** tant qu'aucun cas réel n'est qualifié (02.1 : cas INCONNU). Le contrôle d'identité ne remplace pas l'autorisation métier côté ressource. Aucune donnée réelle ni secret collecté pour rédiger ce plan.

---

## 1. Critères de complétude fixés AVANT revue

| ID | Critère |
|---|---|
| DC1 | Chaque flux : origine, destination, finalité, données minimales, canal, accès, lieu, statut de connaissance |
| DC2 | Chaque acteur : responsabilité candidate + statut ; aucune nomination ni attribution juridique sans fait |
| DC3 | Catégories de données minimisées ; aucun secret, justificatif réel ou biométrie centrale collecté |
| DC4 | Frontières de confiance identifiées ; responsabilités IdP / BFF / application séparées |
| DC5 | Chaque traitement : finalité, base, rôles, rétention, régions, transferts, sous-traitants = établis ou inconnus |
| DC6 | Aucune obligation, dispense, délai ou conformité juridique inventé ; source exploratoire ≠ avis |
| DC7 | Sources préservées ; aucune donnée réelle traitée |

## 2. Acteurs logiques et responsabilités candidates

| Acteur | Responsabilité candidate | Statut |
|---|---|---|
| Utilisateur | S'authentifier, protéger son facteur, signaler perte | Logique ; aucun utilisateur réel |
| Organisation (client) | Déterminer finalités des identités et attribution des droits ; possiblement responsable de traitement | **À qualifier** (non attribué) |
| Application / API métier | Décider les droits à chaque requête côté ressource ; valider jetons | Confirmé comme principe (PDF §4.1) ; app réelle INCONNUE |
| Fournisseur d'identité (IdP / Keycloak) | Authentification, facteurs, sessions IdP, journal | Composant candidat ; instance INCONNUE |
| BFF / interface | Session côté serveur, conservation des jetons, conduite des parcours | Architecture proposée ; non implémenté |
| Administrateur | Gestion mandatée, rôles limités, approbation sensible | Rôle à désigner |
| Support / opérateur | Assistance, récupération (preuve indépendante + double contrôle) | **INCONNU** (personnes non désignées) |
| Responsable de traitement / conseil | Qualification juridique, formalités, droits des personnes | **INCONNU** ; à confirmer avec conseil local |
| Prestataires (hébergement, notification, sauvegarde, supervision) | Sous-traitants ultérieurs possibles | **INCONNUS** (pays, contrats) |

**Aucune coresponsabilité présumée** ; si plusieurs acteurs déterminent ensemble finalités et moyens, elle sera examinée selon les faits (LEGAL_ASSESSMENT §4).

## 3. Catégories de données minimales (logiques)

| Catégorie | Champs logiques minimaux | Protection / cycle | Source |
|---|---|---|---|
| Identifiants / attributs | id opaque (non dérivé d'e-mail), source_id, identifiant source stable, statut, version | Données personnelles ; minimisation, conservation/suppression selon P03 | DATA_MODEL §2 |
| Liaison externe | identity_id, issuer, subject, état | Pseudonyme réidentifiable, confidentiel ; unicité (issuer, subject) | DATA_MODEL §1/§2 |
| Métadonnées d'authentification / facteurs | référence + état strictement nécessaires | Pas de mot de passe, code, clé privée ni biométrie en base métier ; IdP source technique | DATA_MODEL §2 |
| Sessions / jetons | référence opaque, identité, RP, état, dernière activité, auth_time, limites | Stockage serveur ; cookie secret non journalisé ; jetons côté BFF | DATA_MODEL §2 ; STACK_ARCHITECTURE |
| Événements d'audit | id, moment UTC, acteur/pseudonyme, action, cible, résultat, corrélation | Aucun secret ; accès/suppression contrôlés ; durées à définir | DATA_MODEL §2 ; PROCESSING T03 |
| Données de support | référence demande, résultat contrôle, approbations, ticket | Éviter justificatifs sensibles inutiles ; aucun secret par défaut | PROCESSING T04 ; DATA_MODEL |
| Sauvegardes | copies des données nécessaires (T01–T04) | Chiffrées, isolées, clés séparées, accès limité | PROCESSING T05 ; PDF §7 |

**Un identifiant pseudonyme, une trace ou un horodatage peut rester une donnée personnelle** (DATA_MODEL §4 ; LEGAL_ASSESSMENT §1). Aucune collecte centrale de biométrie impliquée.

## 4. Flux synthétiques et frontières

| Flux | Origine → destination | Finalité / données minimales | Canal / accès | Lieu | Responsabilité pressentie / état |
|---|---|---|---|---|---|
| F01 Provisioning | Annuaire/admin client → IdP | Attributs minimaux T01 (identifiant, nom pro, email, statut, appartenance) | À qualifier ; interconnexion art. 407 à examiner | INCONNU | Client/EM sur instructions ; à qualifier |
| F02 Connexion | Navigateur → proxy → UI/BFF → IdP → app | Requête auth + code OIDC + assertion/jeton ; session opaque | HTTPS ; cookie HttpOnly/Secure/SameSite ; PKCE S256 | INCONNU | IdP authentifie ; BFF garde jetons serveur ; app décide droits ; protocole/app à confirmer |
| F03 Notification | Service → fournisseur email/SMS | Coordonnées + message minimal (pas de secret) | Contrat/pays inconnus | INCONNU | Sous-traitant ultérieur ; transfert à qualifier |
| F04 Journaux | Service → supervision/stockage logs | Événements T03 minimisés, sans secret | Accès contrôlé | INCONNU | Opérateur ; champs/durées à définir |
| F05 Sauvegarde/restauration | Système → sauvegarde → restauration | Copies T05 chiffrées/isolées | Clés séparées, accès limité | INCONNU | Exploitant ; région/clés/conservation INCONNUS |
| F06 Support distant | Support → environnement/tickets | Données visibles/exportées selon habilitation | Accès temporaire, traçabilité | INCONNU (pays personnel) | Qualifier si transfert ; autorisations |
| F07 Sortie/export | Client/EM → app ou prestataire ultérieur | Attributs/ticket selon usage ; mapping identité | Sous mandat | INCONNU | Destinataires/instructions/pays à qualifier |
| Récupération sensible | Demandeur → support → IdP | Référence demande, preuve indépendante, 2 approbations distinctes | Aucun secret dans traces | INCONNU | Vérification indépendante + double contrôle requis ; opérateurs INCONNUS |
| Désactivation/révocation | Autorité → IdP/BFF → app/API | Annuler sessions, empêcher renouvellement, vérifier refus par cible | Mesure par cible ; JWT résiduel possible | INCONNU | IdP/BFF/app ; seuil par cible à convenir |

**Frontières de confiance :** navigateur/poste partagé (non fiable ; pas de sensible en localStorage) → proxy/BFF (HTTPS, session serveur) → IdP (admin console privée) → application/API (droits métier par ressource) → stockage (bases logiquement séparées, comptes distincts, TLS) → outils de support (accès temporaires) → prestataires (sous-traitants, pays inconnus). **Le login seul n'autorise rien** ; l'application décide les droits à chaque ressource.

## 5. Qualification des traitements (établi vs inconnu)

| Traitement (P03) | Finalité | Base / rôle | Rétention / région / transfert | Statut |
|---|---|---|---|---|
| T01 Provisioning | Provisionner/modifier/désactiver comptes | À qualifier ; client possiblement responsable, EM sur instructions | À définir ; INCONNU | Hypothèse |
| T02 Authentification/MFA | Authentifier, vérifier facteur | À qualifier ; biométrie seulement si réellement traitée, non présumée | À définir ; INCONNU | Hypothèse |
| T03 Audit | Sécurité, traçabilité | À qualifier ; durée/accès stricts | À définir ; INCONNU | Hypothèse |
| T04 Support/récupération | Assistance, vérification identité | À qualifier ; éviter justificatifs sensibles | À définir ; INCONNU | Hypothèse |
| T05 Sauvegarde | Reprise | À qualifier ; lieu/durée distincts | À définir ; INCONNU | Hypothèse |
| T06 Notification | Informer | À qualifier ; pays/sous-traitants/transfert | À définir ; INCONNU | Hypothèse |
| T07 Relation commerciale EM | Contacts, contrat, facturation | À qualifier séparément (finalités propres EM) | Durées propres ; INCONNU | Hypothèse |

**Aucune base légale, durée, région ou autorisation n'est établie.** Le consentement n'est pas présumé (notamment en contexte d'emploi). Le registre P03 est un modèle de travail, non un registre légal complété ni une déclaration APDP.

## 6. Contrôle documentaire (écarts et résultats vs critères)

| Critère | Résultat | Écart / réserve |
|---|---|---|
| DC1 | Satisfait | 9 flux documentés avec origine/destination/finalité/données/canal/lieu/état ; lieux tous INCONNUS (normal, cas non qualifié) |
| DC2 | Satisfait | 9 acteurs avec responsabilité candidate + statut ; aucune attribution juridique |
| DC3 | Satisfait | Catégories minimisées ; aucun secret/justificatif/biométrie centrale collecté |
| DC4 | Satisfait | Frontières identifiées ; IdP/BFF/app séparés ; droits métier côté ressource |
| DC5 | Satisfait (avec inconnues) | 7 traitements : finalités candidates ; base/rôle/rétention/région/transfert tous À QUALIFIER/INCONNU |
| DC6 | Satisfait | Aucune obligation/délai/conformité inventé ; art. 427 = « sans délai », pas 72 h générique |
| DC7 | Satisfait | Sources préservées ; aucune donnée réelle |

**Écart principal :** toutes les qualifications juridiques et localisations sont INCONNUES — ce n'est pas un défaut de la cartographie mais l'état réel du cas non qualifié ; affecté à la porte « données réelles » (G3 + qualification juridique).

## 7. Questions juridiques préparées (pour organisation + conseil, sans recueil tiers)

1. Rôles : client responsable ? EM sous-traitant sur instructions ? coresponsabilité selon faits ? (art. 386–388 à contrôler avec contrat)
2. Base par traitement ; consentement requis ou pertinent ? (non présumé en emploi)
3. Formalités : déclaration/registre (art. 405) ; autorisation (art. 407 : biométrie, identifiant national, interconnexion, transfert État tiers) ? Une intégration IAM est-elle une « interconnexion » au sens légal ?
4. Transferts : chaque destination et accès distant (art. 391, autorisation préalable) ; portée d'« État tiers » ?
5. Rétention par finalité ; purge sauvegardes/journaux ; exceptions légales ?
6. Rupture de sécurité : procédure art. 427 (« sans délai »), exceptions, décideur ; aucun délai générique inventé.
7. AIPD si risque élevé (art. 428) ; délégué ; rapport annuel (art. 387) ?
8. Version consolidée applicable du Code du numérique ; loi 2020-35 (modifie 121/125/464, non consolidante) ; textes cryptologie 2025 non trouvés → vérifier avec conseil/APDP.

**Aucune réponse obtenue ; aucune conclusion juridique.** Ces questions seront instruites par les acteurs compétents avant tout traitement réel.

## 8. Contrôles réellement réalisés et réserves

**Contrôles :** critères DC1–DC7 fixés avant analyse ; lecture intégrale DATA_MODEL, PROCESSING_REGISTER, LEGAL_ASSESSMENT, STACK_ARCHITECTURE, PDF §4/§7/§9 ; cartographie construite à partir des sources ; aucun secret ni donnée réelle collecté ; sources non modifiées.

**Réserves :** cas réel INCONNU → cartographie conditionnelle ; tous lieux/base/rétention/transfert INCONNUS ; rôles juridiques non attribués ; opérateurs/support INCONNUS ; version consolidée du droit non vérifiée.

**Transmission à [02.3](SS-02-3-RISQUES-PREUVES.md) :** frontières de confiance (§4), catégories de données (§3), traitements à qualifier (§5), questions juridiques (§7). Les risques seront rattachés à ces frontières ; aucune preuve de sécurité présumée.

**Bilan 02.2 :** cartographie logique des acteurs/données/flux/frontières produite et contrôlée contre 7 critères ; qualifications juridiques et localisations explicitement INCONNUES ; questions préparées sans recueil tiers. Livrable soumis pour revue humaine.

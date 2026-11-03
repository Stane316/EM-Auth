# P13 — Matrice de traçabilité et essais
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Exigences et critères](REQUIREMENTS.md) · [FRD](FRD.md) · [Plan P16 futur](../00-GOVERNANCE/RESEARCH_MASTER_PLAN.md). **Tous les T13 sont NON EXÉCUTÉS** ; pas de produit ni preuve existante à en déduire.

| Besoin P12 | Exigence MUST | Risque | Acteur / composant ou parcours | Test / critère attendu | État |
|---|---|---|---|---|---|
| M01 — Qualification du périmètre | REQ-13-01 | R73 | Propriétaire applicatif / RP-API | T13-01 : Comparer inventaire, routes et essais de contournement avec le périmètre autorisé. | NON EXÉCUTÉ |
| M01 — Mandat et approbation | REQ-13-02 | R81 | Client / opérateur | T13-02 : Soumettre demandes valides, absentes et hors rôle ; seules les demandes autorisées aboutissent. | NON EXÉCUTÉ |
| M02 — Identité non ambiguë | REQ-13-03 | R31 | Source autoritative / IdP | T13-03 : Créer deux identités fictives partageant une adresse ; aucune fusion automatique. | NON EXÉCUTÉ |
| M02 — Enrôlement contrôlé | REQ-13-04 | R30 | Utilisateur / IdP | T13-04 : Essayer invitation valide, expirée, rejouée et destinataire erroné. | NON EXÉCUTÉ |
| M03 — Privilèges protégés | REQ-13-05 | R19/R28 | Admin / IdP | T13-05 : Tester preuve forte valide puis OTP seul et contournement ; aucune promotion non autorisée. | NON EXÉCUTÉ |
| M03 — Authentification ordinaire proportionnée | REQ-13-06 | R27 | Utilisateur / IdP | T13-06 : Tester profils, refus et preuves disponibles ; politique non définie = INCONNU. | NON EXÉCUTÉ |
| M03 — Protection contre essais massifs | REQ-13-07 | R22 | IdP / authentification | T13-07 : Simuler essais répartis sur données fictives et vérifier limite, alerte et messages. | NON EXÉCUTÉ |
| M04 — Récupération vérifiée | REQ-13-08 | R30/R35 | Support / autorité client | T13-08 : Simuler perte légitime, usurpation et double contrôle manquant ; seule reprise autorisée est possible. | NON EXÉCUTÉ |
| M04 — Perte et notification | REQ-13-09 | R27/R32 | IdP / support | T13-09 : Simuler perte, notification échouée et réutilisation du facteur retiré. | NON EXÉCUTÉ |
| M04 — Accès d’urgence | REQ-13-10 | R33 | Opérateur / compte de secours | T13-10 : Simuler panne ciblée, usage d’urgence autorisé et tentative non autorisée ; contrôler journal. | NON EXÉCUTÉ |
| M05 — Suspension des nouvelles connexions | REQ-13-11 | R32 | Autorité / IdP | T13-11 : Désactiver compte fictif et retenter depuis navigateur neuf ; aucune connexion autorisée. | NON EXÉCUTÉ |
| M05 — Retrait effectif multi-cibles | REQ-13-12 | R37/R39 | IdP / RP / API | T13-12 : Mesurer de l’ordre autorisé au dernier refus par RP et API ; seuil par cible à convenir. | NON EXÉCUTÉ |
| M05 — Changement de droits | REQ-13-13 | R32/R37 | Client / RP / API | T13-13 : Retirer rôle fictif et tenter l’opération ancienne avec session et jeton existants. | NON EXÉCUTÉ |
| M06 — Contrôle côté serveur | REQ-13-14 | R23 | RP / API | T13-14 : Tester accès direct API, changement d’identifiant et privilèges manquants. | NON EXÉCUTÉ |
| M06 — Administration et séparation | REQ-13-15 | R23/R81 | Admin / service | T13-15 : Essayer création, élévation et exécution avec rôles insuffisants et approbation absente. | NON EXÉCUTÉ |
| M07 — Fédération selon protocole choisi | REQ-13-16 | R49 | IdP / RP | T13-16 : Jeu INT09 positif et négatif ; en OIDC Code + PKCE S256, vérifier code et verifier liés. | NON EXÉCUTÉ |
| M07 — Contournement et en-têtes | REQ-13-17 | R52 | Passerelle / RP | T13-17 : Essayer chemins directs, API et en-têtes falsifiés depuis réseau non fiable. | NON EXÉCUTÉ |
| M08 — Session locale | REQ-13-18 | R36/R66 | RP / navigateur | T13-18 : Tester fixation, cookies, expiration, vol/rejeu après fermeture et protections CSRF. | NON EXÉCUTÉ |
| M08 — Déconnexion précise | REQ-13-19 | R36/R39 | RP / IdP | T13-19 : Fermer session RP ; rejouer cookie ; vérifier séparément IdP, autres RP et API. | NON EXÉCUTÉ |
| M08 — Fraîcheur pour action sensible | REQ-13-20 | R55 | RP / IdP | T13-20 : Tester assertion ancienne, absence de preuve et authentification fraîche selon profil retenu. | NON EXÉCUTÉ |
| M08 — Panne et action sensible | REQ-13-21 | R58 | RP / API | T13-21 : Couper l’état ou réseau en laboratoire et tenter action sensible et ordinaire selon politique. | NON EXÉCUTÉ |
| M09 — Journal d’audit minimal | REQ-13-22 | R60 | IdP / RP / opérateur | T13-22 : Produire événements fictifs, examiner champs et déclencher perte de collecte. | NON EXÉCUTÉ |
| M09 — Accès et intégrité des journaux | REQ-13-23 | R60 | Opérateur / stockage | T13-23 : Tenter lecture/suppression avec rôles insuffisants et vérifier détection. | NON EXÉCUTÉ |
| M10 — Traitement et transferts | REQ-13-24 | R16 | Responsable traitement / EM / tiers | T13-24 : Revoir registre P03 et contrat pour flux fictif puis réel uniquement autorisé. | NON EXÉCUTÉ |
| M10 — Droits et minimisation | REQ-13-25 | R17/R34 | Client / support | T13-25 : Vérifier inventaire de champs, demandes fictives et procédure de transmission. | NON EXÉCUTÉ |
| M11 — Sauvegardes protégées | REQ-13-26 | R45 | Opérateur / base | T13-26 : Contrôler accès de sauvegarde et restaurer une copie dans environnement isolé. | NON EXÉCUTÉ |
| M11 — Restauration sans résurrection | REQ-13-27 | R59 | Opérateur / source / RP | T13-27 : Retirer rôle après sauvegarde, restaurer, vérifier refus avant réouverture. | NON EXÉCUTÉ |
| M11 — Support, incident et couverture | REQ-13-28 | R56 | Opérateur / client / tiers | T13-28 : Exercice de relais et incident fictif sur plage convenue ; confirmer contact et trace. | NON EXÉCUTÉ |
| M11 — Objectifs mesurables de service | REQ-13-29 | R63 | Client / opérateur | T13-29 : Revoir définitions puis simuler mesure et reprise ; comparer aux seuils effectivement convenus. | NON EXÉCUTÉ |
| M12 — Accessibilité et assistance | REQ-13-30 | R74 | Utilisateur / support | T13-30 : Tester clavier, lecteur, collage/gestionnaire et récupération sur profils autorisés ; WCAG 3.3.8 ciblé. | NON EXÉCUTÉ |
| M12 — Équipements partagés | REQ-13-31 | R66/R84 | Utilisateur / navigateur | T13-31 : Deux utilisateurs fictifs consécutifs, historique/cache et reprise après inactivité. | NON EXÉCUTÉ |
| M13 — Sortie et portabilité | REQ-13-32 | R62 | Client / opérateur | T13-32 : Migrer comptes fictifs vers cible de test et vérifier droits, facteurs et coût de sortie. | NON EXÉCUTÉ |
| M13 — Budget et TCO | REQ-13-33 | R64/R71 | Directeur / client | T13-33 : Comparer options sur horizon et service égaux, vérifier formules, devis et postes inconnus. | NON EXÉCUTÉ |
| M11 — Maintenance et chaîne logicielle | REQ-13-34 | R70 | Équipe / CI / opérateur | T13-34 : Examiner inventaire et avis fictif, exiger correctif ou exception autorisée et retest. | NON EXÉCUTÉ |
| M09 — Incident et notification | REQ-13-35 | R17/R101 | Opérateur / responsable légal | T13-35 : Exercice fictif avec preuve minimale et identification du décideur de notification. | NON EXÉCUTÉ |
| M08 — Protection des jetons | REQ-13-36 | R40/R50 | BFF / client / API | T13-36 : Présenter jetons fictifs de mauvaise audience, expirés et de mauvais type à l’API. | NON EXÉCUTÉ |

## Correction de traçabilité P18

La correspondance des risques ci-dessus a été revue et corrigée en P18 à partir du registre de risques : plusieurs identifiants pointaient vers des risques de sens différent. Les exigences et scénarios de test restent inchangés ; les preuves restent NON EXÉCUTÉES. Voir [audit P18](../09-VALIDATION/COHERENCE_AUDIT.md).

## Protocole commun et limites
Avant essais : propriétaire et mandat écrits, périmètre, méthode, plafond de dépenses et fenêtre ; commencer en environnement isolé à comptes/données fictifs. Essais destructifs, accès tiers ou données réelles uniquement avec autorisation expresse et portes P03 ; pas de secrets dans les preuves. Enregistrer version/digest/configuration, scénario, préconditions, étapes, heure et horloges, résultat observé, cible, preuves expurgées, écarts et retest. Statuts : PASS, FAIL, INCONNU, NON APPLICABLE avec justification et contrôle équivalent, NON EXÉCUTÉ.

La validation d’un résultat de sécurité ne découle pas d’un test nominal seul : les étapes négatives dans le registre sont obligatoires, ainsi que les essais P04–P10 applicables. Pour T13-12, fixer seuil par RP/API, chronométrer depuis l’ordre autorisé et observer chaque cible ; aucun refus observé pour une cible = INCONNU, pas PASS. Pour T13-29, un test de méthode peut PASS en laboratoire, mais l’acceptation métier du niveau de service est INCONNUE sans seuil contracté et mesure réelle. Un succès du laboratoire ne prouve pas la sécurité du futur déploiement.

La matrice rattache les exigences à des composants **logiques** : aucune API, architecture, implémentation ni produit n’est validé. Définition des contrats techniques et des tests de détail lors des phases suivantes.

# SS-02.4 — Paquet d'arbitrage, bilan S02 et transmission S03 (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 02.4 — Arbitrage et transition
**Rédaction :** agent Arena (exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** paquet d'arbitrage préparé ; **G1 NON FRANCHIE, G2 NON FRANCHIE ; toutes les décisions ci-dessous EN ATTENTE faute de preuve d'accord**. Aucune implémentation cible ni PoC lancée ; aucun dossier S03 créé.
**Mandat :** prompt 02.4 + [fiche SS-02-4](../SS-02-4-ARBITRAGE-TRANSITION.md).
**Entrées effectivement produites :** [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md) · [02.2](SS-02-2-DONNEES-FRONTIERES.md) · [02.3](SS-02-3-RISQUES-PREUVES.md) · [ROADMAP](../../../Documentation/10-ROADMAP/ROADMAP.md) · [GOUVERNANCE](../../../Documentation/10-ROADMAP/GOUVERNANCE.md) · [livrables S01](../../Sprint-01/Livrables-SS-01/00-INDEX.md).

> **Rappel des portes (GOUVERNANCE) :** G0 roadmap approuvée + modèle fourni ; **G1 cadre produit, ressources et version de stack approuvés** (avant implémentation cible) ; **G2 PoC synthétique autorisée** (autorisation distincte) ; G3 pilote réel ; G4 exploitation ; G5 commercialisation. G0 ne vaut pas autorisation des portes suivantes. Remettre ce paquet **ne lève aucune porte**.

---

## 1. Décision attestée du sprint (portée limitée)

**S02-REV-01** — Auteur : utilisateur de la session · Date : 04-11-2026 · Preuve : message « tu as ma validation » + tronc commun S02 et prompts 02.1→02.4 · Portée : validation du paquet documentaire S01 et exécution documentaire S02 · Réserves : le tronc commun précise que « le Sprint 01 détaillé n'est pas réputé exécuté » ; **aucune autorisation technique, achat, accès tiers, donnée réelle, G1 ou G2** n'en découle. Rappel des décisions antérieures : S01-REV-01→06 (roadmap, modèle, cahier v3, familles de stack, directive commit/push, exécution documentaire S01).

## 2. Constats consolidés (contraintes ouvertes)

| Constat | Source / date | Confiance | Impact / porte | Action → décideur pressenti |
|---|---|---|---|---|
| Cas réel, application, propriétaire non identifiés (cadre B = travail) | 02.1 §2 ; PDF v3 §5.1 | Cadre confirmé, cas INCONNU | G1, G3 | Qualifier le cas → directeur + organisation |
| Poste utilisateur INCONNU ; sandbox agent ≠ poste réel (Docker/Java absents ici) | 02.1 §2–3 (04-11) | Observation sandbox confirmée | G2, faisabilité | Mesures autorisées sur machine désignée → étudiant/directeur |
| Disponibilité réelle non relevée (hypothèse 8–12 h/sem) | 02.1 §5 ; ROADMAP | À vérifier | Calendrier | Recueil créneaux → étudiant |
| Budget, domaine, hébergement, fournisseurs INCONNUS ; repères ≠ devis | 02.1 §7 ; COUTS_FAISABILITE (28-10) | Repères datés, non devis | Dépense, G3 | Enveloppe + devis → directeur |
| Opérateur, suppléant, double contrôle, responsable traitement non désignés | 02.1 §2 ; 02.2 §2 | INCONNU | G2 (exécution), G3 (support) | Désignations écrites → directeur + organisation |
| Stack : familles validées ; versions exactes/correctifs/digestes à revalider (body-parser ≥ 2.4.0) | 02.1 §2 ; PDF v3 §6.1 | Familles confirmées | G1 | Revalidation datée → directeur/équipe |
| Qualifications juridiques, bases, rétention, transferts tous À QUALIFIER | 02.2 §5, §7 ; P03 | Recherche, non avis | Données réelles | Instruction juridique → responsable traitement + conseil |
| Tous scénarios de sécurité NON EXÉCUTÉS ; seuils (retrait/cible, MFA, RTO/RPO, SLO) non définis | 02.3 §2, §5 | Vérifié contre sources | Validation opérationnelle, G3/G4 | Définir seuils + exécuter tests autorisés → directeur + organisation |
| Liens sémantiques P18 revérifiés ; TH06/TH16 à confirmer ; compléments registre hors matrice signalés | 02.3 §3 | Contrôle ciblé, non exhaustif | Traçabilité | Revue au cas réel → équipe |

## 3. Registre des décisions EN ATTENTE (aucun accord présumé)

| ID | Question | Options possibles | Conséquences | Habilité (à confirmer) | Preuve attendue | Étape bloquée | État |
|---|---|---|---|---|---|---|---|
| ARB-S02-01 | Premier cas + application + propriétaire | Confirmer scénario B sur app désignée ; réorienter ; différer | Sans cas : pas de construction cible qualifiée ni pilote ; études non bloquées continuent | Directeur + organisation | Accord écrit daté nommant cas/app/propriétaire | G1, G3 | **EN ATTENTE** |
| ARB-S02-02 | Qui autorise, opère, double contrôle | Désigner opérateur + suppléant + 2 approbateurs distincts ; tiers indépendant mandaté ; réviser le modèle | Sans double contrôle : récupération sensible non opérable (R35) | Directeur + organisation | Désignations écrites + habilitations | G2 (exécution), G3 | **EN ATTENTE** |
| ARB-S02-03 | Poste / environnement synthétique | Poste utilisateur mesuré ; serveur de test autorisé ; autre | Sandbox agent non autorisée comme banc et incomplète (Docker/Java absents) | Directeur (autorisation) + étudiant (mesures) | Fiche machine + mesures + accord G2 | G2 / S03 | **EN ATTENTE** |
| ARB-S02-04 | Versions exactes de stack + compétences | Valider versions corrigées datées (Keycloak 26.x, PostgreSQL 18.x, Node 24 LTS, correctifs) ; ajuster familles (nouvelle validation) | Familles validées ≠ versions approuvées ; CVE à recontrôler | Directeur / équipe | Liste versions + digests + avis correctifs daté | G1 | **EN ATTENTE** |
| ARB-S02-05 | Budget, domaine, fournisseurs, lieux | Enveloppe 0 (poursuite documentaire) ; enveloppe chiffrée avec devis ; différer | Aucun achat ni exposition sans décision ; S01–S06 prévus sans achat | Directeur | Budget écrit + mode d'approbation dépenses | Dépense, G3 | **EN ATTENTE** |
| ARB-S02-06 | Politique MFA / récupération par rôle | WebAuthn privilégiés + secours proportionné ; alternative accessible équivalente ; exclure le cas si infaisable | OTP seul non résistant AiTM ; voie faible annule l'objectif (R28) | Directeur + organisation | Politique par rôle approuvée + appareils inventoriés | G3, validation opérationnelle | **EN ATTENTE** |
| ARB-S02-07 | Seuils retrait par cible, RTO/RPO, SLO, conservation | Fixer après mesures autorisées ; critères provisoires explicites | Sans seuils : réception ambiguë (R79) ; aucun chiffre inventé | Directeur + organisation | Seuils écrits par cible + méthode de mesure | Réception, G4 | **EN ATTENTE** |
| ARB-S02-08 | Conseil juridique / qualification traitements | Mandater conseil local ; instruction interne puis revue ; différer données réelles | 6 portes P03 avant données réelles ; art. 391/407/427 à instruire | Responsable traitement (à désigner) + conseil | Mandat + avis daté + formalités | Données réelles, G3 | **EN ATTENTE** |
| ARB-S02-09 | Autorisation PoC synthétique (G2) | Autoriser périmètre §5 ci-dessous ; autoriser périmètre réduit ; refuser/différer | Sans G2 : S03 documentaire seulement, aucun banc exécuté | Directeur | Autorisation écrite distincte, portée limitée au banc | G2 / S03 | **EN ATTENTE** |

**L'agent ne signe pas à la place de la direction.** Une question pilote (G3) ne bloque pas les études documentaires non bloquées ; inversement, aucune étude ne vaut autorisation.

## 4. Revue de la porte G1 (avant implémentation cible)

| Élément G1 | Établi | Manquant | État |
|---|---|---|---|
| Cadre produit | Cahier v3 approuvé (SHA vérifié S01) ; scénario B cadre de travail ; 36 REQ/T13 tracés | Cas réel + application + propriétaire (ARB-01) ; périmètre MVP exact | Partiel |
| Ressources | Charges roadmap 286 h ; capacité hypothétique 8–12 h/sem | Budget (ARB-05), rôles/opérateurs (ARB-02), compétences (ARB-04), temps réel (02.1 §4) | Partiel |
| Version de stack | Familles validées (S01-REV-04) | Versions exactes + correctifs + digests datés (ARB-04) | Partiel |

**Verdict : G1 NON FRANCHIE.** Aucune auto-approbation ; les éléments partiels sont des faits documentaires, pas des accords. La préparation G1 peut continuer sans G2.

## 5. Préparation de la porte G2 (PoC synthétique — à valider AVANT S03, rien exécuté)

| Élément du futur banc | Proposition à valider | État |
|---|---|---|
| Périmètre | Keycloak + PostgreSQL + application RP minimale (BFF) sur machine unique isolée ; scénario B synthétique ; pas de multi-tenant, pas de SAML sauf demande | À valider |
| Données | 100 % fictives générées ; contrôle opérateurs/IP/télémétrie (R18) ; aucune donnée réelle, aucun secret réutilisé | À valider |
| Machine | Machine désignée par ARB-03 avec mesures (OS, RAM ≥ repère Keycloak 2 Go + marge OS/DB/build, stockage, virtualisation) ; **sandbox agent ni autorisée ni équipée** | À valider |
| Opérateur | Personne désignée (ARB-02) ; double contrôle pour opérations sensibles simulées | À valider |
| Commandes | Liste limitative soumise avant exécution (installation conteneurs, génération données fictives, lancement services, tests) ; aucune commande hors liste | À valider |
| Réseau | Local/isolé ; pas d'exposition publique, pas d'accès tiers, pas de domaine réel sans décision distincte | À valider |
| Limites | Durée et ressources bornées ; aucun achat ; arrêt sur donnée réelle détectée | À valider |
| Coûts | Cible 0 € (outils gratuits, machine existante) ; toute dépense = décision séparée (ARB-05) | À valider |
| Conditions d'arrêt | Donnée réelle ou secret détecté ; dérive de périmètre ; incident ; dépassement temps/ressources ; retrait d'autorisation | À valider |
| Preuves attendues | Journal des commandes, versions/digests, résultats par test avec statut réel, nettoyage | À valider |

**Verdict : G2 NON FRANCHIE — EN ATTENTE (ARB-S02-09).** Rien n'est installé, exécuté ni acheté dans S02. S03 ne démarrera son banc qu'après autorisation écrite distincte ; à défaut, S03 reste documentaire.

## 6. Bilan Sprint-02

| Catégorie | Réalisé (preuves) | Non réalisé / non autorisé |
|---|---|---|
| Revue documentaire | 02.1 inventaire sourcé + questionnaire ; 02.2 cartographie 9 flux/7 traitements + 7 critères ; 02.3 analyse 21 entrées + liens vérifiés matrice P13 ; 02.4 paquet 9 décisions + G1/G2 | Qualification juridique, recueil questionnaire, désignations |
| Tests décrits | Critères négatifs 02.3 §4 ; 36 T13 + VT/IT06/AMT/STT/INT09/DPT10 référencés | — |
| Tests exécutés | **AUCUN (0)** ; seuls contrôles documentaires et git réels | Tous scénarios produit NON EXÉCUTÉS |
| Autorisations | S02-REV-01 (documentaire S02, portée limitée) | G1, G2, achat, accès tiers, données réelles : aucune |
| Charges | Estimation théorique 14 h (10 A + 4 H) ; **temps réel non mesuré** | Relevé de temps, capacité réelle |
| Dépôts | 4 livrables + index commités/poussés sur `arena/b6e9d1a0-em-auth`, local==distant vérifié à chaque push | Toute modification de document préexistant (hors journal des directives) |

**Clôture : revue documentaire S02 terminée avec points bloquants explicites** (cas, machine, rôles, budget, versions, seuils, juridique). Conforme au README : une clôture avec blocages est valide ; aucun blocage transformé en PASS.

## 7. Fiche de transmission S03 (sans créer de dossier S03)

- **Contraintes connues :** cadre B ; familles de stack validées ; charges 286 h ; sandbox agent inadaptée comme banc ; Keycloak ≥ 2 Go (repère, pas dimensionnement).
- **Inconnues :** poste réel, temps réel, cas/app/propriétaire, opérateurs/double contrôle, budget/domaine/hébergement, compétences, appareils, qualifications juridiques, seuils.
- **Hypothèses de travail (réfutables) :** capacité 8–12 h/sem ; scénario B ; 0 € jusqu'à décision ; données 100 % fictives au banc.
- **Risques prioritaires transmis :** R30/R35 (récupération/double contrôle), R37/R39 (révocation), R59/R98 (restauration), R19/R28 (MFA), R16/R17 (données), R101 (notification), R103 (dossier ≠ sécurité prouvée).
- **Tests à écrire (si G2 accordée) :** déclinaison des critères négatifs 02.3 §4 en protocoles exécutables avec seuils approuvés ; distinguer scénario/test/statut ; aucun PASS sans preuve.
- **Preuves disponibles :** 4 livrables S02 + 5 S01 commités ; matrice 36 REQ↔T13 ; registre R01–R104 ; PDF v3 (SHA vérifié).
- **Prérequis S03 :** ARB-S02-09 (G2) + ARB-S02-02/03 (opérateur/machine) pour tout banc ; sans eux, S03 limité au documentaire.
- **Décisions en attente :** ARB-S02-01→09 (§3). **Aucun dossier détaillé S03 créé ; S03 non lancé.**

## 8. Liens externes au dossier Blueprint (avant export futur)

Les 5 livrables S02 n'utilisent que des liens **internes à `Blueprint/`** (vérifié). Les fiches de sprint préexistantes référencent `../../../EM-AUTH/...` : chemins structurellement cassés, **absences volontaires signalées sans correction** (560 liens au total dans le dépôt, consigne permanente). Les sources réelles sont sous `Blueprint/Documentation/`.

## 9. Contrôles réellement réalisés et réserves

**Contrôles :** relecture fiche SS-02-4 ; définitions G0–G5 relues dans GOUVERNANCE ; consolidation uniquement à partir des livrables 02.1–02.3 effectivement produits ; chaque décision sans preuve d'accord marquée EN ATTENTE ; vérification git local==distant à chaque push ; aucun fichier préexistant modifié hors journal des directives.

**Réserves :** paquet remis avec blocages (normal à ce stade) ; décideurs « pressentis » non confirmés ; temps réel non mesuré ; revue sémantique P18 non exhaustive ; G1/G2 non franchies ; toute reprise technique exige les autorisations distinctes.

**Bilan 02.4 :** paquet d'arbitrage complet (9 décisions EN ATTENTE), revue G1 élément par élément, préparation G2 sans exécution, bilan S02 honnête, transmission S03 sans lancement. **Sprint-02 documentaire : TERMINÉ AVEC POINTS BLOQUANTS, soumis pour revue humaine.**

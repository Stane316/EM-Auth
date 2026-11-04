# SS-02.3 — Risques, exigences et preuves (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 02.3 — Risques et preuves
**Rédaction :** agent Arena (exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** analyse documentaire exécutée ; **aucun test produit exécuté ; aucun score, probabilité ou risque résiduel accepté inventé**.
**Mandat :** prompt 02.3 + [fiche SS-02-3](../SS-02-3-RISQUES-PREUVES.md) ; frontières de [02.2](SS-02-2-DONNEES-FRONTIERES.md), contraintes de [02.1](SS-02-1-CONTRAINTES-RESSOURCES.md).
**Sources :** [THREAT_MODEL (P04)](../../../Documentation/02-SECURITY-RESEARCH/THREAT_MODEL.md) · [IDENTITY_LIFECYCLE (P06)](../../../Documentation/02-SECURITY-RESEARCH/IDENTITY_LIFECYCLE.md) · [SESSIONS_AND_TOKENS (P07)](../../../Documentation/02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md) · [RISK_REGISTER](../../../Documentation/00-GOVERNANCE/RISK_REGISTER.md) · [REQUIREMENTS](../../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) · [TRACEABILITY](../../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) · [COHERENCE_AUDIT (P18)](../../../Documentation/09-VALIDATION/COHERENCE_AUDIT.md).

---

## 1. Structure d'analyse fixée AVANT examen

Chaque entrée : **menace (TH) → actif/frontière (A/B) → risque registre (R) → exigence/scénario (REQ/T13) → critère négatif → seuil → preuve → propriétaire à désigner → décision liée**. Vraisemblance/impact : **non évalué** (aucune statistique locale) ; priorité qualitative P0/P1 issue de P04, ni CVSS ni probabilité mesurée. Aucun risque résiduel « accepté » sans décision documentée.

## 2. Analyse de risques — menaces ↔ frontières ↔ exigences ↔ preuves

> Preuve : **tous les scénarios ci-dessous sont NON EXÉCUTÉS** (VT, IT06, AMT, STT, INT09, DPT10, T13). « Lien » = justification sémantique avec le registre et les corrections P18.

| Menace (P04) | Actif / frontière | Risque : matrice P13 (+ complément registre) | REQ / T13 | Critère négatif (non observé) | Lien |
|---|---|---|---|---|---|
| TH01 Phishing/AiTM | A02–03 / B01 | R19/R28 | 05 / T13-05 | Faux domaine + OTP seul relayé → refus action sensible ; WebAuthn lié origine/RP ID | Justifié (matrice : R19 AiTM, R28 dégradation silencieuse) |
| TH02 Récupération frauduleuse | A02/A04 / B04 | R30/R35 (+ R2/R20 registre) | 08 / T13-08 | Preuve insuffisante ou même approbateur → refus/escalade ; 2 personnes distinctes | Justifié (matrice R30/R35 ; R2/R20 même sens au registre) |
| TH03 Vol session/jeton | A03 / B01–B02 | R36/R66 (REQ-18) ; R40/R50 (REQ-36) (+ R3 registre) | 18, 36 / T13-18, 36 | Rejeu cookie/jeton après sortie/désactivation → refus ; pas de secret en journal | Justifié (matrice ; R3 = vol session après connexion forte, même sens) |
| TH04 Contournement application | A04/A05 / B02 | R73 (REQ-01) ; R52 (REQ-17) (+ R14 registre) | 01, 17 / T13-01, 17 | URL directe, API, compte local, en-tête forgé → ne contournent pas la politique | Justifié (matrice R73/R52 ; R14 proxy/compte local, même sens) |
| TH05 OIDC invalide | A03/A04 / B02 | R49 (REQ-16) ; R40/R50 (REQ-36) | 16, 36 / T13-16, 36 | issuer/audience/signature/state/nonce/redirect invalide → refus ; Code+PKCE S256 | Justifié (matrice) |
| TH07 Privilège compromis | A04/A05 / B04 | R19/R28 (REQ-05) ; R23/R81 (REQ-15) | 05, 15 / T13-05, 15 | Compte ordinaire ne peut s'élever ; action sensible génère preuve ; admin nominatif | Justifié (matrice) |
| TH09 Révocation incomplète | A01/A05 / B02/B05 | R32 (REQ-11/13) ; R37/R39 (REQ-12) (+ R21 registre) | 11, 12, 13 / T13-11→13 | Désactivation : refus par cible ; cible non observée = INCONNU ; pas de succès global | Justifié (matrice ; R21 = désactivation ≠ invalidation jetons, même sens) |
| TH10 Panne / saturation | A07 / B01/B06/B08 | R58 (+ R4 registre ; R22 couvert via REQ-07/TH11) | 21 / T13-21 | État indisponible → refus action sensible ; MFA jamais désactivée globalement | Justifié (matrice R58 ; R4 indisponibilité, même sens) |
| TH12 Fuite secrets/clés | A02/A04 / B03/B07 | R60 (REQ-22/23) ; R70 (REQ-34) (+ R24/R69 registre) | 22, 23, 34 / T13-22, 23, 34 | Secret synthétique non exposé ; accès non autorisé refusé ; rotation | Justifié pour R60/R70 ; **rattachement REQ de R24/R69 à confirmer** (absents de la matrice) |
| TH13 Journaux altérés/fuite | A06 / B06 | R60 | 22, 23 / T13-22, 23 | Aucun secret dans journaux ; lecture/suppression hors rôle refusée ; perte de collecte signalée | Justifié (matrice) |
| TH14 Poste partagé | A03/A05 / B01 | R66/R84 | 31 / T13-31 | Utilisateur suivant n'hérite pas session/info ; expiration/fermeture serveur | Justifié (matrice ; R84 passkey poste partagé) |
| TH15 Sauvegarde/restauration | A07/A02 / B06 | R45 (REQ-26) ; R59 (REQ-27) (+ R98 registre) | 26, 27 / T13-26, 27 | Restauration : réconcilier retraits post-snapshot ; pas de résurrection de droits | Justifié (matrice ; R98 même sens, ops P17) |
| TH17 Chaîne logicielle | A02/A04/A08 / B07 | R70 | 34 / T13-34 | Composant EOL/vulnérabilité non traitée → bloquer ; artefact altéré non déployé | Justifié (matrice) |
| TH18 Support/prestataire abusif | A01/A02 / B04/B06 | R30/R35 (REQ-08) ; R56 (REQ-28) (+ R20 registre) | 08, 28 / T13-08, 28 | Accès expiré/hors périmètre refusé et tracé ; double contrôle ; relais joignable | Justifié (matrice ; R20 support→facteur→élévation, même sens) |
| TH19 Autorisation métier | A05 / B02/B03 | R23 (REQ-14) ; R50 via REQ-36 | 14 / T13-14 | Compte valide non autorisé → refus lecture/modification API et interface | Justifié (identité ≠ permission) |
| TH11 Verrouillage / énumération | A01/A07 / B01 | R22 | 07 / T13-07 | Pas d'énumération de comptes ; limitation proportionnée ; pas de seuil inventé | Justifié (matrice) |
| TH16 Domaine/DNS/certificat | A08/A02 / B08 | R24 (registre seul) | 34 proposé / T13-34 | Changement DNS/certificat expiré détecté ; certificat d'un faux domaine ≠ légitimité | **À confirmer** : R24 justifié au sens ; aucun rattachement REQ explicite dans la matrice P13 ; REQ-13-34 (maintenance/certificats) proposé, à valider en revue |
| Données/transferts (P03) | A01 / B06 | R16 (REQ-24) ; R17/R34 (REQ-25) | 24, 25 / T13-24, 25 | Destination/régime non autorisé → pas de traitement réel ; minimisation | Justifié (matrice) |
| Notification incident (P17) | A06 / B06 | R17/R101 | 35 / T13-35 | Acteur/délai applicable inconnu → escalade juridique ; aucun délai inventé | Justifié (matrice ; R101 ne pas déduire 72 h) |
| TH08 Isolation multi-org | A01/A05/A06 / B09 | R5/R89 (registre) | — | Accès croisé A→B refusé | **NON APPLICABLE justifié** : 1 organisation première tranche (PDF §5.1) ; à réactiver si mutualisation |
| TH06 SAML | A03/A04 / B02 | R51 (registre) | 16 (profil SAML) | Assertion altérée/rejouée/mal destinée refusée | **À confirmer** : SAML hors première tranche (PDF §4.4) ; conditionnel si application l'impose |

## 3. Vérification des liens sémantiques (corrections P18)

[COHERENCE_AUDIT](../../../Documentation/09-VALIDATION/COHERENCE_AUDIT.md) a corrigé des renvois de risques de sens différent. Contrôle focal sur le registre :
- **R21** = « désactivation IdP n'invalide pas sessions/jetons » → Correctement rattaché à la révocation (TH09) ; la matrice P13 utilise R37/R39 pour REQ-13-12 (pas R21 pour le contrôle d'objet). Cohérent.
- **R40** = « jeton d'autre type/émetteur ou clé altérée accepté » → Rattaché à REQ-13-36 (protection jetons) ; la fraîcheur REQ-13-20 utilise R55, pas R40. Cohérent.
- **R33** = « défaillance/abus de secours privilégié » → Rattaché à REQ-13-10 (accès d'urgence) ; l'usurpation de récupération REQ-13-08 utilise R30/R35, pas R33. Cohérent.
- **R30/R35** (récupération), **R19/R28** (privilèges), **R49/R50** (OIDC), **R37/R39** (révocation), **R59/R98** (restauration), **R16/R17** (données) : sens relu dans le registre, tous cohérents avec les exigences rattachées.

**Réserve P18 conservée :** la revue est ciblée, non exhaustive ; d'autres associations historiques peuvent nécessiter une revérification au cas concret. Le registre reste la source du sens des risques. Aucun lien n'est maintenu par seul identifiant valide sans justification ; TH06 (SAML) et TH16 (domaine) sont marqués « à confirmer », TH08 (multi-org) « non applicable justifié ».

**Compléments registre hors matrice :** R2, R3, R4, R14, R20, R21, R24, R69, R98 figurent au registre avec un sens cohérent mais sans rattachement REQ direct dans la matrice P13 (vérifié par recherche texte) ; ils sont cités comme compléments sémantiques, pas comme liens matriciels, et seront requalifiés au cas réel.

## 4. Critères négatifs testables (futurs, aucun exécuté ici)

| Scénario négatif | Critère attendu | Seuil | État |
|---|---|---|---|
| Faux domaine / AiTM | WebAuthn refuse l'origine frauduleuse ; OTP seul refusé pour privilège/sensible | Politique MFA à définir | NON EXÉCUTÉ |
| Récupération usurpée | Preuve indépendante + 2 approbateurs distincts ; sinon REFUS/SUSPENSION | Double contrôle à désigner | NON EXÉCUTÉ |
| Retrait avec session/jeton existant | Refus durable observé par RP/API ; mesurer t3−t0 ; cible injoignable = INCONNU | Seuil par cible à convenir | NON EXÉCUTÉ |
| Autorisation manquante | Accès direct/API sans droit refusé côté ressource | Règles métier à qualifier | NON EXÉCUTÉ |
| Restauration antérieure à un retrait | Réconciliation des retraits post-snapshot ; accès concernés fermés si trace absente | RPO/RTO à définir | NON EXÉCUTÉ |
| Panne état/introspection | Action sensible refusée ; pas de cache périmé renouvelé silencieusement | Politique de panne à approuver | NON EXÉCUTÉ |
| Rejeu refresh / course | Aucun nouveau jeton après révocation selon politique ; rotation/liaison | Politique refresh à définir | NON EXÉCUTÉ |

## 5. Paramètres et preuves manquants (à définir / à désigner)

| Paramètre / preuve | État | Porte impactée |
|---|---|---|
| Personnes pour double contrôle (2 distinctes) + suppléants | INCONNU (R35) | G2/G3 |
| Politique MFA par rôle + appareils compatibles WebAuthn | À DÉFINIR (H04) | G1/G3 |
| Seuil de retrait par cible (RP/API) | À DÉFINIR (R79) | Validation opérationnelle |
| Durées session / fraîcheur / access token / refresh | Exemples de labo P07 non validés (30 min/8 h ; 15 min/4 h ; 5 min ; refresh désactivé) | G1/G3 |
| RTO/RPO, SLO, conservation, niveaux de support | À DÉFINIR | G4 |
| Configuration réelle, versions, digests | INCONNUE | G1/S03 |
| Résultats de test (VT/IT06/AMT/STT/INT09/DPT10/T13) | NON EXÉCUTÉS | Toutes portes techniques |
| Qualification juridique / délai notification applicable | INCONNUE (R101) | Données réelles |

**Aucune valeur de seuil n'est choisie arbitrairement.** Les durées P07 sont des valeurs d'expérimentation, pas des objectifs approuvés.

## 6. Réponse et décideur pressenti (à confirmer)

| Risque | Réponse candidate | Décideur pressenti | Étape bloquée |
|---|---|---|---|
| Récupération frauduleuse | Preuve indépendante + double contrôle + notification | Directeur + organisation | Pilote (G3) |
| Révocation résiduelle | Mesure par cible + borne + contrôle d'état | Directeur + organisation | Validation service |
| Restauration / résurrection | Réconciliation avant réouverture + test isolé | Exploitant + directeur | G4 |
| Panne / contournement | Défaut sécurisé + secours fort indépendant | Directeur | G3/G4 |
| Données / transferts | Qualification juridique + formalités APDP | Responsable traitement + conseil | Données réelles |

**Aucun « risque résiduel accepté » sans décision documentée de la personne habilitée.** Propriétaires des risques : à désigner par les organisations réelles (P04 §4).

## 7. Contrôles réellement réalisés

1. Structure d'analyse fixée avant examen (§1).
2. Lecture intégrale THREAT_MODEL, IDENTITY_LIFECYCLE, SESSIONS_AND_TOKENS, RISK_REGISTER (R01–R104), REQUIREMENTS, TRACEABILITY, COHERENCE_AUDIT.
3. Correspondances menaces→risques→exigences vérifiées sémantiquement ; **36 intitulés REQ relus dans REQUIREMENTS.md et paires R↔REQ contrôlées ligne à ligne dans la matrice P13** (grep) ; liens matriciels distingués des compléments registre ; TH06/TH16 « à confirmer », TH08 non applicable justifié.
4. Critères négatifs, seuils et preuves manquants dressés ; scénarios distingués des tests exécutés (tous NON EXÉCUTÉS).
5. Aucun test produit exécuté ; aucun score inventé ; sources non modifiées.

## 8. Réserves et transmission à 02.4

**Réserves :** vraisemblance/impact non évalués (pas de statistiques) ; tous scénarios NON EXÉCUTÉS ; seuils critiques non définis ; opérateurs/double contrôle INCONNUS ; revue sémantique ciblée non exhaustive ; SAML/multi-org conditionnels.

**Transmis à [02.4](SS-02-4-ARBITRAGE-TRANSITION.md) :** analyse de risques datée et sourcée (§2), liens justifiés (§3), critères négatifs (§4), paramètres/preuves manquants (§5), décideurs pressentis (§6). Ces éléments alimenteront le paquet d'arbitrage G1/G2 ; aucune porte n'est levée.

**Bilan 02.3 :** risques reliés aux frontières, exigences, scénarios et registre avec sens vérifié ; critères négatifs et preuves manquantes explicites ; aucun test exécuté ni score inventé. Livrable soumis pour revue humaine.

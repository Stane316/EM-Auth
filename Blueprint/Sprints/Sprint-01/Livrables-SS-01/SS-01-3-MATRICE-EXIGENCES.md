# SS-01.3 — Matrice exigences ↔ scénarios et critères de validation (livrable exécuté)

**Version :** 1.0 · **Date d'exécution :** 4 novembre 2026 · **Sous-sprint :** 01.3 — Exigences et stratégie de validation
**Rédaction :** agent Arena (exécution documentaire déléguée) · **Responsable projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.
**Statut :** revue documentaire exécutée ; **les 36 scénarios T13 restent NON EXÉCUTÉS** ; aucun test produit développé ni lancé.
**Mandat :** prompt 01.3 révisé + [fiche SS-01-3](../SS-01-3-EXIGENCES-ET-VALIDATION.md) ; version et écarts transmis par [01.2](SS-01-2-CAHIER-ECARTS.md).
**Références :** [PDF v3 §5.2/§11](../../../Documentation/CAHIER_DES_CHARGES_OFFICIEL_EM_Auth_DEPLOY.pdf) · [REQUIREMENTS.md (P13)](../../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) · [REQUIREMENTS_TRACEABILITY.md (P13)](../../../Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md) · [COHERENCE_AUDIT.md (P18)](../../../Documentation/09-VALIDATION/COHERENCE_AUDIT.md) · [RISK_REGISTER.md](../../../Documentation/00-GOVERNANCE/RISK_REGISTER.md).

---

## 1. Critères de correspondance fixés AVANT vérification

| ID | Critère | Règle |
|---|---|---|
| K1 | Identifiants | 36 REQ-13-01→36 uniques ; 36 T13-01→36 uniques ; correspondance 1:1 REQ-13-xx ↔ T13-xx |
| K2 | Besoin | Chaque REQ rattachée à un besoin M01–M13 (origine P12, non besoin client observé) |
| K3 | Comportement négatif | Chaque scénario inclut au moins un cas de refus attendu ; un refus sûr déjà actif peut être PASS initial, sans affaiblissement |
| K4 | Préconditions | Environnement autorisé, données fictives, opérateur/cibles mandatés ; sinon NON EXÉCUTÉ/BLOCKED |
| K5 | Seuil | Aucun seuil arbitraire ; paramètre non défini = À DÉFINIR ; acceptation métier INCONNUE sans seuil convenu |
| K6 | Preuve | Attendue : date, versions, cible, mesures, logs expurgés, résultat, décision ; un test décrit ≠ test exécuté |
| K7 | État | PASS/FAIL/INCONNU/NON APPLICABLE justifié/NON EXÉCUTÉ selon preuve ; ici tout est NON EXÉCUTÉ |
| K8 | Sémantique | Sens de la REQ aligné sur le PDF v3 ; sens du risque pris dans RISK_REGISTER (source du sens), pas seulement l'ID |
| K9 | Applicabilité | REQ conditionnelles (fédération/passerelle/jetons) : NON APPLICABLE seulement motivé + contrôle équivalent, jamais suppression de la protection |

## 2. Vérification des identifiants (contrôle programmatique)

- `REQUIREMENTS.md` : **36 REQ-13 uniques**, 01→36 complets, aucun doublon manquant.
- `REQUIREMENTS_TRACEABILITY.md` : **36 T13 uniques** complets + **36 REQ** complets ; correspondance 1:1 vérifiée.
- PDF v3 : **36 identifiants REQ-13** relevés (formes groupées `xx/yy` incluses), aucun manquant sur 01→36.
- **K1 satisfait.** Complétude d'étiquetage = 36/36 ; cela ne prouve pas la couverture de tous les systèmes tiers ni l'exécution (P18 §3).

## 3. Matrice de traçabilité datée (36 exigences)

> Préconditions communes (K4) : environnement de test autorisé + données fictives + opérateur/cibles mandatés. Preuve commune (K6) : version/digest, scénario, préconditions, étapes, horodatage, résultat observé par cible, logs expurgés, écart, décision. **État de toutes les lignes : NON EXÉCUTÉ.** « Paramètre » = seuil/réglage À DÉFINIR avant service réel. « Alignement » = cohérence sémantique avec le PDF v3 et risque(s) P13 corrigés en P18.

| REQ | M | T13 | Comportement négatif clé | Paramètre À DÉFINIR | Alignement PDF / risque |
|---|---|---|---|---|---|
| 01 | M01 | T13-01 | Chemin direct non maîtrisé → ne pas déclarer la cible protégée | Périmètre/chemins | p.6 / R73 |
| 02 | M01 | T13-02 | Demande sans mandat ou hors rôle → refus/attente | Rôles mandatés | p.6 / R81 |
| 03 | M02 | T13-03 | Correspondance ambiguë ou e-mail seul → suspendre/escalader | Procédure de preuve | p.6 / R31 |
| 04 | M02 | T13-04 | Invitation expirée/rejouée/mauvais destinataire → aucune activation | TTL invitation | p.6 / R30 |
| 05 | M03 | T13-05 | OTP seul/facteur absent/contournement → refus action sensible | Politique MFA par rôle | p.6 / R19, R28 |
| 06 | M03 | T13-06 | Politique inconnue → pas d'accès au-delà du vérifié | Politique ordinaire | p.6 / R27 |
| 07 | M03 | T13-07 | Ne pas révéler l'existence d'un compte ; limiter/surveiller | Seuil tentatives | p.6 / R22 |
| 08 | M04 | T13-08 | Preuve insuffisante/même approbateur → refus/escalade | Double contrôle | p.6 / R30, R35 |
| 09 | M04 | T13-09 | Notification impossible → tracer/escalader ; facteur retiré refusé | Canal notification | p.6 / R27, R32 |
| 10 | M04 | T13-10 | Indépendance non démontrée → pas de secours non contrôlé | Accès d'urgence | p.6 / R33 |
| 11 | M05 | T13-11 | Nouvelle authentification du compte suspendu → refus | — | p.7 / R32 |
| 12 | M05 | T13-12 | Cible non observée → INCONNU, pas de succès global | **Seuil retrait par cible** | p.7 / R37, R39 |
| 13 | M05 | T13-13 | Ancien rôle/cache accepté au-delà du seuil → échec | Seuil réévaluation | p.7 / R32, R37 |
| 14 | M06 | T13-14 | Rôle absent/décision impossible → refus ressource | — | p.7 / R23 |
| 15 | M06 | T13-15 | Compte partagé/élévation hors mandat → refus/tracer | Rôles admin | p.7 / R23, R81 |
| 16 | M07 | T13-16 | issuer/audience/signature/state/nonce/redirect invalide → refus | Profil OIDC (Code+PKCE S256) | p.7 / R49 |
| 17 | M07 | T13-17 | En-tête forgé/accès direct réussi → échec éliminatoire | Applicabilité passerelle | p.7 / R52 |
| 18 | M08 | T13-18 | Session fixée/expirée/révoquée → refus ; CSRF ; pas de secret en URL/journal | Durée session | p.7 / R36, R66 |
| 19 | M08 | T13-19 | Déconnexion IdP/200 seule → pas de fin globale annoncée | — | p.7 / R36, R39 |
| 20 | M08 | T13-20 | Assertion ancienne/rafraîchissement silencieux → refus | Fraîcheur réauth | p.7 / R55 |
| 21 | M08 | T13-21 | État indisponible → refus action sensible ; MFA jamais désactivée globalement | — | p.7 / R58 |
| 22 | M09 | T13-22 | Aucun secret dans les journaux ; collecte absente → visibilité réduite | Champs journal | p.7 (22/23) / R60 |
| 23 | M09 | T13-23 | Lecture/suppression hors rôle → refus/tracer | Rétention journaux | p.7 (22/23) / R60 |
| 24 | M10 | T13-24 | Destination/régime non autorisé → ne pas traiter données réelles | Qualification juridique | p.7 (24/25) / R16 |
| 25 | M10 | T13-25 | Demande hors rôle/identité non vérifiée → suspendre/transmettre | Canal droits | p.7 (24/25) / R17, R34 |
| 26 | M11 | T13-26 | Sauvegarde absente/non cohérente/non contrôlée → escalader | Fréquence/rétention | p.7 (26/27) / R45 |
| 27 | M11 | T13-27 | Historique insuffisant → accès fermés, requalification ; pas de résurrection | Trace réconciliation | p.7 (26/27) / R59 |
| 28 | M11 | T13-28 | Pas de relais compétent/mandaté → pas de pilote réel | Plages support | p.8 (28/29) / R56 |
| 29 | M11 | T13-29 | Seuil/base manquant → résultat métier INCONNU | SLI/SLO/SLA, RTO/RPO | p.8 (28/29) / R63 |
| 30 | M12 | T13-30 | Utilisateur bloqué → assistance sûre ; pas de désactivation MFA ; WCAG 3.3.8 | Profils appareils | p.8 (30/31) / R74 |
| 31 | M12 | T13-31 | Session/info résiduelle sur poste partagé → échec | — | p.8 (30/31) / R66, R84 |
| 32 | M13 | T13-32 | Export/rapprochement incomplet → pas de sortie réussie | Mapping identité | p.8 (32/33) / R62 |
| 33 | M13 | T13-33 | Coût significatif inconnu → total incomplet, décision non validée | Horizon/TCO | p.8 (32/33) / R64, R71 |
| 34 | M11 | T13-34 | Composant EOL/vulnérabilité non traitée → bloquer | Inventaire deps | p.8 / R70 |
| 35 | M09 | T13-35 | Acteur/délai applicable inconnu → escalade juridique, pas de délai inventé | Délai applicable | p.7 / R17, R101 |
| 36 | M08 | T13-36 | ID token comme access token/mauvaise audience/expiré → refus | — | p.7 / R40, R50 |

**K2, K3, K7 satisfaits** : 36 besoins rattachés, 36 comportements négatifs présents, 36 états NON EXÉCUTÉ.

## 4. Contrôle sémantique focal (PDF v3 ↔ P13 ↔ risques)

Vérification ciblée demandée par le prompt 01.3 ; sens des risques relu dans [RISK_REGISTER.md](../../../Documentation/00-GOVERNANCE/RISK_REGISTER.md) :

| Domaine | REQ | Constat |
|---|---|---|
| Récupération | 08/09 | Preuve indépendante + double contrôle (PDF p.5 §4.3, p.6) = P13 ; R30 « usurpation → réenrôlement malveillant », R35 « contrôle à deux indisponible » : sens cohérent |
| Privilèges | 05 | MFA résistante au phishing (WebAuthn), pas de dégradation OTP/SMS (PDF §4.3) ; R19 AiTM, R28 dégradation silencieuse : cohérent |
| OIDC | 16 | Code+PKCE S256, issuer/audience/signature/state/nonce/redirect (PDF §6.2, p.7) ; R49 confusion émetteur/callback/code : cohérent |
| Révocation par cible | 11–13 | Refus observé par cible, cible non observée = INCONNU (PDF §4.3, p.7, §11.2) ; R37 jeton/cache résiduel, R39 logout ≠ retrait global : cohérent |
| Restauration | 26/27 | Copies chiffrées/isolées + réconciliation avant réouverture (PDF p.5, p.7, §11.3) ; R59 « restauration périmée ressuscite comptes/rôles » : cohérent |
| Protection des données | 24/25 | Finalités/rôles/transferts qualifiés avant données réelles, minimisation (PDF §9.2, p.7) ; R16 transfert non qualifié, R17 atteinte aux droits : cohérent |
| Jetons | 36 | Bonne audience, conservés côté serveur, mauvais type/audience refusé (PDF p.7) ; R40 type/émetteur, R50 ID token/audience : cohérent |

**Réconciliation P18 :** [COHERENCE_AUDIT](../../../Documentation/09-VALIDATION/COHERENCE_AUDIT.md) a corrigé des renvois de risques de sens différent (ex. R21 = révocation, pas contrôle d'objet ; R40 = type de jeton, pas fraîcheur ; R33 = secours privilégié, pas usurpation de récupération). La matrice P13 actuelle reflète ces corrections : REQ-13-12 utilise R37/R39 (pas R21), REQ-13-20 utilise R55 (pas R40), REQ-13-10 utilise R33 (secours). **K8 satisfait** sur les points focaux. Réserve P18 conservée : d'autres associations historiques peuvent nécessiter une revérification au cas concret ; le registre reste la source du sens.

## 5. Écarts avant/après et critères à définir

**Avant/après :** aucune correction apportée aux sources (préservation). Les écarts constatés sont documentaires, non des tests logiciels rouges :
- Complétude d'étiquetage 36/36 confirmée (aucun identifiant manquant ni doublon).
- Présentation groupée dans le PDF (22/23, 24/25, 26/27, 28/29, 30/31, 32/33) vs 36 lignes individuelles P13 : cohérent, le PDF « reprenant l'essentiel ».
- Aucun écart de sens bloquant sur les points focaux ; aucune assertion supprimée ; aucun test simulé substitué à une preuve réelle.

**Registre des critères/seuils À DÉFINIR (non valeurs défaut) :**

| Paramètre | REQ concernées | Moment de définition |
|---|---|---|
| Politique MFA par rôle / profils | 05, 06 | Avant service réel (G1/G3) |
| Seuil de retrait **par cible** (RP/API) | 12, 13 | Avant validation opérationnelle ; premières mesures banc |
| Durée session / fraîcheur réauth | 18, 20 | Politique à fixer |
| TTL invitation / canal notification | 04, 09 | Avant enrôlement réel |
| Rétention journaux / champs | 22, 23 | Politique documentée |
| RTO/RPO, SLI/SLO/SLA | 29, 26 | Par fonction, avant service réel |
| Plages support / suppléant | 28 | Avant pilote |
| Qualification juridique / délai notification applicable | 24, 25, 35 | Conseil local / APDP ; aucun délai inventé |
| Horizon TCO / postes de coût | 33 | Avant engagement budgétaire |
| Inventaire dépendances / correctifs | 34 | À l'implémentation (avis body-parser) |

## 6. Règles test-first pour les travaux futurs (sans exécution ici)

1. Avant tout code autorisé : écrire les tests exécutables T13 correspondants + fixtures fictives ; observer l'**échec attendu du comportement manquant** en environnement valide (distinct d'une panne d'infrastructure = BLOCKED).
2. Implémenter uniquement après autorisation (G2 pour le synthétique) ; rejouer les **mêmes assertions** ; ne jamais supprimer/affaiblir une assertion pour obtenir PASS.
3. Un refus sûr déjà actif peut être PASS initial : le conserver, ne pas affaiblir la protection pour fabriquer un rouge.
4. Distinguer tests à doubles (unitaires) et intégration sur composants réels autorisés (Keycloak/PostgreSQL/navigateurs) ; OIDC, sécurité, restauration, intégration exigent des composants réels.
5. Consigner version/digest, préconditions, résultat observé par cible, preuves expurgées, écart, décision ; cible non observée = INCONNU.
6. Accès, données réelles et infrastructure réservés à leurs autorisations propres ; aucun test produit dans S01.

## 7. Contrôles réellement réalisés

1. Critères K1–K9 fixés avant vérification (§1).
2. Décompte programmatique des identifiants (36 REQ, 36 T13, 1:1) dans les deux matrices et le PDF.
3. Construction de la matrice 36 lignes à partir de REQUIREMENTS.md + TRACEABILITY.md + PDF v3.
4. Relecture du sens des risques focaux dans RISK_REGISTER.md ; réconciliation avec les corrections P18.
5. Aucun test produit développé ni exécuté ; aucun fichier préexistant modifié.

## 8. Réserves et transmission à 01.4

**Réserves :**
- Tous les scénarios NON EXÉCUTÉS ; aucune preuve de sécurité, aucun PASS.
- Seuils critiques (retrait par cible, RTO/RPO, fraîcheur, SLO) non définis : acceptation métier INCONNUE.
- Applicabilité conditionnelle (passerelle REQ-13-17, jetons) à confirmer au profil réel ; NON APPLICABLE seulement motivé + contrôle équivalent.
- Responsables/environnement/preuves non désignés : à arbitrer.

**Transmis à [01.4](SS-01-4-PAQUET-DECISION-BILAN.md) :**
1. Matrice 36/36 datée, états NON EXÉCUTÉ, comportements négatifs et paramètres À DÉFINIR.
2. Points focaux sémantiquement cohérents ; réserve P18 de revérification au cas concret.
3. Questions d'arbitrage : seuils par cible, politique MFA, RTO/RPO/SLO, support/double contrôle, qualification juridique, TCO.
4. Règles test-first prêtes pour les travaux futurs autorisés.

**Bilan 01.3 :** traçabilité 36/36 vérifiée et datée ; sémantique focale cohérente avec le PDF v3 et le registre des risques ; seuils ouverts explicités ; règles test-first préparées sans exécution. Livrable soumis pour revue humaine.

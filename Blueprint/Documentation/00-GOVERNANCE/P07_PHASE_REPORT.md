# Bilan P07 — Sessions, jetons et fédération
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Étude](../02-SECURITY-RESEARCH/SESSIONS_AND_TOKENS.md) · [Tests et mesure](../02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md) · [Sources](SOURCE_REGISTER.md#sources-de-recherche-p07) · [Décisions](DECISION_REGISTER.md) · [Risques](RISK_REGISTER.md).

| Critère | Résultat / limite |
|---|---|
| Sémantique | Distinction sessions IdP/RP, assertion, ID/access/refresh tokens, logout local/global, suspension et expiration ; fonctionnement réel inconnu. |
| Durées justifiées | Référence NIST et profils chiffrés d'expérimentation clairement non contractuels ; pas d'objectifs approuvés ni délais mesurés. |
| Choix et invalidation | État serveur, introspection, JWT autonomes, liaison et BFF comparés ; DEC-11 conditionnelle, aucune technologie sélectionnée. |
| Tests | 16 tests STT couvrent renouvellement, sortie, révocation, JWT, panne, logout et fédération ; tous NON EXÉCUTÉS, aucune garantie sur RP réel. |
| Sources et registres | RFC, OIDC, NIST et OASIS tracés ; registres, plan et index complétés. |

**Clôture :** documentaire sous hypothèses, aucun test ou pilote réalisé. Avant pilote : propriétaire fixe exigences et limites, autorisations et P03 acquises, tests sur véritable application et analyse du délai de refus sur tous chemins. Aucun délai, conformité AAL ou logout global n'est promis. P08 peut étudier architecture et options sans approbation intermédiaire ; transmettre résultats à P14/P18. Effort relatif M, durée réelle inconnue.

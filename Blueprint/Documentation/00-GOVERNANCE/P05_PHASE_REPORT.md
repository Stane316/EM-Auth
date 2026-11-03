# Bilan P05 — Méthodes d’authentification
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Étude et matrice](../02-SECURITY-RESEARCH/AUTHENTICATION_METHODS.md) · [Inventaire et essais](../02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md) · [Sources](SOURCE_REGISTER.md#sources-de-recherche-p05) · [Décisions](DECISION_REGISTER.md) · [Risques](RISK_REGISTER.md).

| Critère | Résultat / limites |
|---|---|
| Comparaison | Mot de passe, TOTP logiciel/matériel, push simple/number matching, SMS/voix, passkeys sync, authentificateurs liés, clés et PKI : phishing, récupération, réseau, matériels et coûts qualitatifs. |
| Recommandation | DEC-09 retient MFA anti-phishing à étudier pour privilèges, WebAuthn avec UV prioritaire si faisable ; TOTP transitoire conditionnel pour ordinaires et non équivalent. Baseline existante préservée. Aucun choix validé. |
| Sécurité et cycle de vie | Risques de secours faible, synchronisation, postes partagés et session ; exigences AUTH-01–06 associées aux menaces P04 et essais AMT. |
| Faisabilité et preuves | Protocole de 14 essais, aucun exécuté ; pas d'inventaire, d'interopérabilité mesurée, de devis, de conformité AAL ni d'avis juridique. |
| Sources et registres | NIST, W3C, FIDO, RFC et OWASP tracés ; index, risques, décisions et questions mis à jour. Sources internationales non lois béninoises. |

**Clôture documentaire sous hypothèses** : l'acceptation terrain reste ouverte jusqu'au test des équipements et procédures réels, avec autorisations et portes P03. Aucun code, test, pilote ou arbitrage d'approbation effectué. Recherche P06 peut approfondir récupération et cycle de vie, puis P07 sessions, sans attendre validation intermédiaire. Revoir choix à la découverte des appareils, des exigences de risque ou des coûts ; effort M est relatif, durée réelle inconnue.

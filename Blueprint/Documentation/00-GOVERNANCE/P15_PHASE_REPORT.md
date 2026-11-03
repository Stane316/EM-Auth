# Bilan P15 — Architecture, données et API
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Architecture](../06-ARCHITECTURE/SYSTEM_ARCHITECTURE.md) · [Modèle de données](../06-ARCHITECTURE/DATA_MODEL.md) · [Contrats](../06-ARCHITECTURE/API_CONTRACTS.md) · [ADR](../06-ARCHITECTURE/ARCHITECTURE_DECISIONS.md) · [Essais](../06-ARCHITECTURE/ARCHITECTURE_VALIDATION.md).

| Résultat documentaire | Limite |
|---|---|
| Architecture logique, frontières, 5 flux, alternatives et responsabilités candidates. | Aucun client, intégration, protocole, infrastructure ou opérateur validé. |
| Dictionnaire, états, permissions par opération, erreurs et panne réseau. | Ni schéma physique, code, endpoint réel ni durée de conservation fixés. |
| 8 ADR ; DEC-19 recommandé, pas décision approuvée. | Baseline existante à qualifier ; BFF/OIDC conditionnels. |
| 20 essais AT15 liés aux exigences et risques. | Tous NON EXÉCUTÉS ; aucun PoC, interop ou revue de sécurité réelle. |
| OpenAPI différé et justifié, contrats sémantiques rédigés. | À produire et valider après sélection des interfaces ; ne décrit pas une API en service. |

**Clôture documentaire sous hypothèses seulement.** Validation réelle par revue de sécurité, preuves d’interopérabilité et essais sur environnement autorisé. P16–P18 peuvent avancer sous hypothèses. Effort relatif L, ni durée ni devis.

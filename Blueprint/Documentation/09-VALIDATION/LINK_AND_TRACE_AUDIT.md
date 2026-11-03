# P18 — Contrôle local des liens et de la traçabilité
**Version :** 1.0 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Audit de cohérence](COHERENCE_AUDIT.md) · [Rapport de maturité](MVP_READINESS_REPORT.md).

Contrôle local effectué par script Python : fichiers Markdown, liens relatifs et ancres vers titres Markdown, ensembles d’identifiants dans les trois matrices P13/P16. Les URL externes et la validité sémantique exhaustive ne sont pas vérifiées par ce script ; le calcul d’ancres est une approximation des conventions Markdown. Les résultats n’attestent ni test produit ni conformité.

## Résultats après génération et mise à jour

```text
markdown 82 liens locaux 604 fichiers absents 0 ancres non trouvées 0
04-PRODUCT-SPECIFICATION/REQUIREMENTS.md 36 36
04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md 36 36
07-ENGINEERING/REQUIREMENT_TEST_EVIDENCE.md 36 36
```

Les 36 IDs REQ-13 et T13 sont distincts dans chaque fichier examiné ; l’égalité d’identifiants ne prouve pas la pertinence de tous les scénarios ni leur exécution. Les associations sémantiques ciblées ont été corrigées dans l’audit P18. Tous les tests de produit restent non exécutés.

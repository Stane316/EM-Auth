# Bilan P04 — Menaces et frontières
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Modèle](../02-SECURITY-RESEARCH/THREAT_MODEL.md) · [Plan de tests](../02-SECURITY-RESEARCH/THREAT_TEST_PLAN.md) · [Sources](SOURCE_REGISTER.md#sources-de-recherche-p04) · [Décisions](DECISION_REGISTER.md) · [Risques](RISK_REGISTER.md).

| Critère demandé | Résultat et limites |
|---|---|
| Actifs et frontières | 8 catégories d'actifs, 9 frontières dont une conditionnelle, DFD avec 12 flux conceptuels ; architecture réelle inconnue. |
| STRIDE et scénarios | 20 menaces TH01–TH20 avec chemins, contrôles, essais et risques résiduels ; AiTM, support, session, disponibilité, intégration et postes partagés couverts. |
| Contrôles et essais | 8 exigences candidates et 20 cas VT01–VT20 ; préconditions et critères définis ; aucun contrôle ni essai exécuté, aucune sécurité prouvée. |
| Comparaison et décision | DEC-08 recommande approche par parcours complet, MFA résistante au phishing pour privilèges, récupération et révocation ; compare options et limites sans choisir technologie ou fournisseur. |
| Sources | NIST, IETF, W3C, CISA et OWASP avec dates, passages et limites ; bonnes pratiques non assimilées à loi béninoise. |
| Registres et suite | Risques/questions/sources/index/plan actualisés. Revue, propriétaires, configuration réelle et critères chiffrés non établis. |

**Clôture :** P04 est clôturée **documentairement sous hypothèses**, pas validation de sécurité. Les résultats d'essais sont tous NON EXÉCUTÉ. Aucune expérimentation, enquête terrain ou accès n'a eu lieu ; pas de risque accepté ni de service validé. P03 reste applicable aux données réelles. Recherche P05–P07 poursuit MFA, récupération et sessions sans attendre approbation intermédiaire ; P08+ affinent architecture et preuves. Nouvelle revue dès architecture, client, menaces, incidents ou changements connus. Effort relatif L ; pas d'effort réel ni de durée mesurés.

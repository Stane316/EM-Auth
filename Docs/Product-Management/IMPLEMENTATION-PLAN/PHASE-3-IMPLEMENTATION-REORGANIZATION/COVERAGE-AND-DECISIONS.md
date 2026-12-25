# Couverture des stories et décisions de découpage

## Couverture exhaustive

| IMP | Epics | User stories (IDs et titres canoniques dans `IMPLEMENTATION-CATALOG.csv`) | AC | Capacité Phase 2 |
|---|---|---|---|---|
| IMP-01 | EPIC-01, EPIC-07 | US-001, US-023, US-024 | AC-US001-01..02; AC-US023-01..02; AC-US024-01..02 (**6**) | CF-01, CF-18, CF-19 |
| IMP-02 | EPIC-06 | US-029 | AC-US029-01..02 (**2**) | CF-24 |
| IMP-03 | EPIC-01, EPIC-06 | US-002, US-003, US-016, US-017 | AC-US002-01..02; AC-US003-01..02; AC-US016-01..02; AC-US017-01..02 (**8**) | CF-02, CF-03, CF-04 |
| IMP-04 | EPIC-02, EPIC-03 | US-004, US-006, US-007, US-008 | AC-US004-01..02; AC-US006-01..03; AC-US007-01..03; AC-US008-01..03 (**11**) | CF-05, CF-06, CF-07 |
| IMP-05 | EPIC-02, EPIC-04 | US-005, US-009, US-010, US-011, US-012 | AC-US005-01..03; AC-US009-01..02; AC-US010-01..03; AC-US011-01..02; AC-US012-01..02 (**12; US-012 conditionnelle**) | CF-08, CF-09, CF-10 |
| IMP-06 | EPIC-05, EPIC-06 | US-013, US-014, US-015, US-019 | AC-US013-01..03; AC-US014-01..03; AC-US015-01..03; AC-US019-01..02 (**11**) | CF-11, CF-12, CF-13 |
| IMP-07 | EPIC-07 | US-025, US-026 | AC-US025-01..02; AC-US026-01..02 (**4**) | CF-20, CF-21 |
| IMP-08 | EPIC-06 | US-018, US-021 | AC-US018-01..02; AC-US021-01..02 (**4**) | CF-14, CF-16 |
| IMP-09 | EPIC-06 | US-020, US-022 | AC-US020-01..02; AC-US022-01..02 (**4**) | CF-15, CF-17 |
| IMP-10 | EPIC-08 | US-027, US-028 | AC-US027-01..02; AC-US028-01..02 (**4**) | CF-22, CF-23 |

**Total par epic :** EPIC-01 6 AC; EPIC-02 11; EPIC-03 5; EPIC-04 7; EPIC-05 11; EPIC-06 14; EPIC-07 8; EPIC-08 4 = **66 AC**. Chaque AC, y compris les deux critères conditionnels US-012, a une seule affectation dans `AC-IMPLEMENTATION-CROSSWALK.csv`.

## Justification des regroupements

- **IMP-01 — CF-01/18/19 :** séquence de gouvernance du périmètre et des données : savoir quelle application/route existe, qualifier ce qui peut être traité, puis concevoir l’acheminement minimal des demandes. Les acteurs diffèrent entre propriétaire, conformité et personne concernée; les portes et démos restent séparées par story. R01 couvre cadrage; R07 termine le parcours de demandes après décisions de rôle/canal.
- **IMP-02 — CF-24 :** unique story mainteneur, mais cycle récurrent et transverse à toute livraison. L’isoler donne un propriétaire et des contrôles build/version/licence/advisory explicites; ce n’est pas un item technique ponctuel à clore après une seule exécution. Les résultats de contrôles traversent tous les IMP.
- **IMP-03 — CF-02/03/04 :** ordre, sujet, rôles et trace forment la gouvernance complète d’une opération de cycle de vie. Les tests d’ordre/approbation, collision/invitation et journal protégé restent quatre stories/8 AC distincts. L’événement R03 minimal n’est pas le contrôle d’audit R12 complet.
- **IMP-04 — CF-05/06/07 :** un parcours d’accès utile se termine à la ressource et au logout local, pas à l’écran IdP. L’authentification et l’autorisation restent des frontières de confiance indépendantes; sessions/logout gardent leurs AC propres.
- **IMP-05 — CF-08/09/10 :** force/fraîcheur et reprise traitent les voies d’accès sensibles. La récupération et la perte de facteur sont deux résultats et deux sous-parcours; l’accès d’urgence est une décision conditionnelle séparée, incluse pour qu’il ne soit pas perdu.
- **IMP-06 — CF-11/12/13 :** mutation de suspension, observation de chaque cible et comportement fail-closed forment la capacité à retirer un accès sans surdéclarer la propagation. Tests et conclusions ne fusionnent pas : la mesure peut révéler un accès résiduel, et l’INCONNU ne vaut pas PASS.
- **IMP-07 — CF-20/21 :** la facilité d’utilisation sûre et la protection dans le contexte d’un terminal partagé sont des conditions d’usage inclusif. Les résultats demeurent complémentaires : accessibilité par dispositif/parcours et confidentialité entre deux sujets. L’accessibilité commence avant cet incrément.
- **IMP-08 — CF-14/16 :** qualifier un incident et fournir le relais habilité partagent les canaux, owners, expurgation et exercices humains. Un système de ticket n’est pas prescrit; le tabletop est recevable si documenté et si le workflow logiciel manque.
- **IMP-09 — CF-15/17 :** restauration réconciliée et objectifs de service déterminent si le service peut reprendre et être évalué. Les owners et AC sont distincts; la même porte de readiness ne les confond pas.
- **IMP-10 — CF-22/23 :** sortie et coût éclairent le choix/engagement fournisseur. Les exercices d’export/mapping et l’analyse budgétaire ont des preuves distinctes; une feuille TCO ne fait pas une migration et un export n’approuve pas un budget.

## Arbitrages conservés ouverts

1. **Profil/cible OIDC :** un contrat de profil minimal doit précéder l’intégration; pas de cycle IMP-04→IMP-04. Le choix par application et le propriétaire des routes restent à confirmer.
2. **US-012 urgence :** l’intégration IMP-05 ne signifie pas que le mécanisme est requis. Décision motivée avant design; N/A n’est possible que par autorité compétente.
3. **IMP-06 seuils :** le protocole d’observation peut être vérifié sans inventer un seuil métier. En l’absence de seuil ou de cible, état `INCONNU/BLOCKED`, pas capacité globalement clôturée.
4. **IMP-07 UI et portée d’accessibilité :** la présence de la cible UI, navigateurs/AT et participants conditionne la démo; aucun claim WCAG global fondé sur le prototype.
5. **IMP-08 personnes/canaux :** aucune rotation, astreinte, destinataire ou délai légal n’est fabriqué. Le résultat « relais indisponible » demeure valide comme état signalé, mais bloque une promesse de service réel.
6. **IMP-09 architecture et niveaux :** persistance, trace indépendante, BIA et owner nécessaires; les seuils RTO/RPO/SLA ne sont pas proposés en chiffres.
7. **IMP-10 fournisseur/coût :** devis, volume, horizon, format d’export et mandat sont des entrées; l’incertitude financière n’est pas un coût égal à zéro.
8. **Qualification des AC :** si la cible réelle n’existe pas encore, une démo synthétique ne ferme que le modèle dans cette portée. Le verdict de produit reste BLOCKED/INCONNU jusqu’à une preuve ciblée et une décision d’acceptation autorisée.

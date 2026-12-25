# Ordre de réalisation proposé et dépendances

## Décision de découpage

La proposition contient **10 implémentations fonctionnelles IMP-01 à IMP-10**. Ce nombre résulte des frontières et des preuves de sortie, non d’un quota. Chaque IMP produit une capacité exploitable et démontrable; les lots Rxx existants restent des incréments de planification et peuvent contribuer à plusieurs IMP.

| Ordre | Implémentation | Capacités principales | Stories / AC | Incréments proposés | Relation de séquence |
|---:|---|---|---:|---|---|
| 1 | **IMP-01 — Périmètre et gouvernance des données** | CF-01, CF-18, CF-19 | US-001, US-023, US-024 / **6 AC** | R01, R07 | R01 prépare cible/flux; R07 termine le parcours de demande une fois canal/rôles définis. Porte amont aux données/réalités. |
| 2 | **IMP-02 — Chaîne logicielle et livraison** | CF-24 | US-029 / **2 AC** | R02, puis contrôle transversal à chaque incrément | Travaille en parallèle d’IMP-01 pour établir baseline et règles de livraison. Pas « terminé une fois » : la vérification accompagne chaque build/update. |
| 3 | **IMP-03 — Identités, opérations et audit** | CF-02, CF-03, CF-04 | US-002, US-003, US-016, US-017 / **8 AC** | R03 puis R12 (portion administration/audit) | Dépend de cible/source d’identité/autorités d’IMP-01; l’ordre minimal de R03 précède l’audit protégé R12. |
| 4 | **IMP-04 — Connexion, ressources et session** | CF-05, CF-06, CF-07 | US-004, US-006, US-007, US-008 / **11 AC** | R04 puis R05 | Dépend du sujet/mandat d’IMP-03 et des routes d’IMP-01. Le contrat de profil précède OIDC; les routes ressources sont qualifiées avant claim de couverture. |
| 5 | **IMP-05 — Privilèges, preuve fraîche et récupération** | CF-08, CF-09, CF-10 | US-005, US-009, US-010, US-011, US-012 / **12 AC (2 conditionnels)** | R06, R08; décision US-012 dans R12 | Dépend identité/session et profils d’IMP-03/04. US-012 exige décision d’applicabilité compétente, pas une mise en œuvre automatique. |
| 6 | **IMP-06 — Suspension, retrait et fail-closed** | CF-11, CF-12, CF-13 | US-013, US-014, US-015, US-019 / **11 AC** | R10 puis R11 | Dépend des rôles d’IMP-03, surfaces/session d’IMP-04, comptes/cibles et protocole de mesure. Les sondes US-015 précèdent l’agrégation US-014. |
| 7 | **IMP-07 — Parcours inclusifs et poste partagé** | CF-20, CF-21 | US-025, US-026 / **4 AC** | R09 | Conception accessibilité commence avec IMP-04/05; démonstration finale dépend d’une UI/parcours et appareils réels, et du logout d’IMP-04. |
| 8 | **IMP-08 — Réponse à incident et relais support** | CF-14, CF-16 | US-018, US-021 / **4 AC** | Partie de R13 | Dépend des responsables, canaux et des traces/flux d’IMP-01/03; tabletop avant service réel. |
| 9 | **IMP-09 — Continuité et objectifs de service** | CF-15, CF-17 | US-020, US-022 / **4 AC** | Partie de R13 | Dépend de l’architecture de persistance, des retraits/mesures d’IMP-06, d’une source indépendante et du BIA/owner. Sortie séparée d’IMP-08 malgré le même incrément R13. |
| 10 | **IMP-10 — Sortie et décision économique** | CF-22, CF-23 | US-027, US-028 / **4 AC** | R14 | Le pré-screen économique peut démarrer tôt après le choix des options; export/TCO complets dépendent de l’inventaire d’IMP-01, identité d’IMP-03, support d’IMP-08 et capacité/service d’IMP-09. À clore avant engagement réel. |

**Contrôle du total :** 6 + 2 + 8 + 11 + 12 + 11 + 4 + 4 + 4 + 4 = **66 AC**.

## Graphe de dépendance (proposé)

```text
                 ┌──────────────────────────────┐
                 │ IMP-01 Périmètre / données  │
                 └──────────────┬───────────────┘
                                │ scope, owners, data roles
┌─────────────────────────────┐ │
│ IMP-02 Chaîne de livraison  │─┼──── contrôles DoD sur toutes les IMP
└─────────────────────────────┘ │
                                ▼
                   ┌──────────────────────────┐
                   │ IMP-03 Identités/admin  │
                   │ ordre, sujet, rôles, log│
                   └────────────┬─────────────┘
                                ▼
                   ┌──────────────────────────┐
                   │ IMP-04 Login / ressource │◄── routes et owners IMP-01
                   │ session RP              │
                   └───────┬─────────┬────────┘
                           ▼         ▼
                ┌────────────────┐  ┌────────────────┐
                │ IMP-05 MFA &   │  │ IMP-06 retrait │
                │ récupération   │  │ & fail-closed  │
                └───────┬────────┘  └──────┬─────────┘
                        │ UI/assistance    │ mesures/source indépendante
                        ▼                  ▼
                ┌────────────────┐  ┌────────────────┐
                │ IMP-07 inclusif│  │ IMP-09 continuité│
                │ poste partagé  │  │ & objectifs      │
                └────────────────┘  └───────┬────────┘
                                            │
                                     ┌──────▼──────┐
                                     │ IMP-10 sortie│
                                     │ & économie   │
                                     └─────────────┘
               IMP-08 incident/support : après rôle, flux et traces IMP-01/03;
               soutient récupération IMP-05 et readiness d’exploitation IMP-09/10.
```

Ce graphe est volontairement un DAG de dépendances fonctionnelles, pas une séquence de sprint rigide. IMP-07 design, IMP-08 préparation des responsables et le pré-screen d’IMP-10 peuvent commencer en parallèle avec leurs prérequis documentaires. La clôture dépend cependant des surfaces et acteurs effectifs.

## Justification de l’ordre

1. **Réduire d’abord le risque de mauvais périmètre**, pas choisir le ticket le plus facile. IMP-01 explicite routes, responsables et limites; il empêche d’interpréter une démo `/api/notes` comme couverture client ou de démarrer un flux de données inconnu.
2. **Installer tôt une qualité de livraison répétable.** IMP-02 est petit en AC mais large en cycle de vie : versions/licences/advisories/build et tests à chaque update. Il est séparé car le mainteneur, les preuves CI et l’owner d’exception sont distincts des capacités de connexion. Son action commence en parallèle; il ne bloque pas les études documentaires.
3. **Établir l’identité et l’autorité avant l’accès.** IMP-03 apporte les sujets, mandats, rôles et traces que les parcours authentifiés et privilégiés supposent. Les modèles S05/S06 ne suffisent pas à cette porte.
4. **Livrer ensuite la valeur centrale d’usage.** IMP-04 tire parti du BFF/OIDC/session existant, mais doit être adapté à une cible et des routes qualifiées, avec architecture de session et profil décidés. Il débloque authentification renforcée, inclusion et poste partagé.
5. **Protéger les actions puis le retrait.** IMP-05 couvre preuve forte/fraîche et les voies de reprise vulnérables. IMP-06 mesure l’effet de suspension/révocation par cible, plutôt que d’inférer une sortie de session globale.
6. **Intégrer inclusion tôt, démontrer sur la vraie surface plus tard.** IMP-07 ne peut être relégué après l’acceptation d’une UI; conception/écriture sont des critères d’IMP-04/05, l’implémentation et les essais matériels nécessitent interface existante.
7. **Ne pas appeler « service » un prototype sans opérations.** IMP-08 et IMP-09 sont séparés parce que les premiers dépendent de responsables/canaux humains, et les seconds de persistance, état indépendant, BIA et mesures. Tous deux sont des gates avant service réel, pas des optimisations ultérieures.
8. **Sécuriser sortie et décision économique avant engagement.** IMP-10 peut démarrer une analyse d’options tôt; on ne peut conclure sans formats, mapping, devis, capacités et hypothèses équivalentes. Son ordre n’implique pas que la réversibilité soit conçue tard.

## Prérequis architecturels / réutilisation connus

| Domaine | État exploitable | Condition de réutilisation / écart restant |
|---|---|---|
| BFF / connexion OIDC | `app/server.mjs`, `app/lib/oidc.mjs`, `openid-client`, `app/tests/`; callback, session locale et API fictive. | Conserver le modèle BFF si retenu après revue; l’IdP de démo et `/api/notes` ne sont pas l’application cible. Sessions en mémoire ne valent pas stockage de service multi-instance. |
| Autorisation / ressources | `app/lib/authz.mjs`; contrôle par requête sur ressource synthétique. | Inventorier et tester chaque route/API de la cible; ne pas généraliser aux accès directs non recensés. |
| WebAuthn / MFA / récupération | `app/lib/mfa`, `app/lab`, tests S05. Cérémonies navigateur WebAuthn présentes dans le labo; sélection de rôle/récupération simulées. | Décisions de facteurs/profils et preuves humaines/canaux réels manquent; distinguer test double, navigateur et vraie identité opérateur. |
| Suspend/revoke/measure | `app/lib/lifecycle`, suites S06. | Modèles/logique sans appels réels IdP/RP ni mesures de délai par cible. Définir adapter cible et protocole, mandat, rollback et seuil. |
| Persistance/reprise | `bench/compose.yaml`, documentation et volume de labo; architecture de persistance de service non décidée. | Un volume PostgreSQL Docker n’est pas une stratégie de sauvegarde produit; IMP-09 exige source indépendante et restore isolé. |
| Interface utilisateur | HTML minimal du BFF/lab; aucun client UI de production identifié. | Pas de preuve de parcours produit final, français/accessibilité globale, responsive ou compatibilité utilisateur réelle. |
| Build/dépendances | lockfiles, workflows et docs engineering disponibles comme base d’inspection. | Rejouer baseline et inventorier source/trigger/tags; aucun avis/scan actuel ne prouve une veille continue. |
| Exploitation, coût, sortie | Guides, modèles TCO, registres et procédures existent comme documents. | Personnes, objectifs, canal, devis, formats et décisions ne sont pas qualifiés par leur simple présence. |

## Règle d’ajustement de l’ordre

À l’ouverture future de chaque IMP, réévaluer l’état au commit/versions et à la cible réels. Si une dépendance est absente, préparer le contrat ou classer le parcours BLOCKED; ne pas compenser en supprimant des AC, en élargissant le périmètre d’une autre démo, ni en transformant l’inconnu en preuve. Les capacités de même Rxx peuvent être travaillées dans le même calendrier seulement si leurs propriétaires et critères de clôture restent séparables.

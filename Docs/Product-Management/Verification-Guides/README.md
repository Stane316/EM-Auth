# Index des guides opérationnels par user story

**Identifiant stable :** `US-001` à `US-029`; chaque fichier porte l’ID de la story.
**Source des procédures :** [playbook Phase 3](../PHASE_3_VERIFICATION_PLAYBOOK.md).
**Avertissement :** planifier et exécuter sous mandats/prérequis; un guide ne vaut ni preuve ni acceptation.

## EPIC-01 — Qualification, mandat et identité

- [`US-001` — Qualifier une application et son périmètre](./US-001.md) — 2 AC.
- [`US-002` — Faire approuver une opération de gestion d'accès](./US-002.md) — 2 AC.
- [`US-003` — Lier une identité individuelle et enrôler un compte](./US-003.md) — 2 AC.

## EPIC-02 — Authentification et accès aux ressources

- [`US-004` — Authentifier un utilisateur ordinaire selon le risque](./US-004.md) — 2 AC.
- [`US-005` — Protéger privilèges et actions sensibles par MFA résistante au phishing](./US-005.md) — 3 AC.
- [`US-006` — Se connecter à un IdP par un flux OIDC lié à la transaction](./US-006.md) — 3 AC.
- [`US-007` — Autoriser chaque requête côté ressource et bloquer les contournements](./US-007.md) — 3 AC.

## EPIC-03 — Sessions et preuve fraîche

- [`US-008` — Contrôler sa session locale et se déconnecter sans prétendre fermer toutes les sessions](./US-008.md) — 3 AC.
- [`US-009` — Exiger une preuve fraîche pour une action sensible](./US-009.md) — 2 AC.

## EPIC-04 — Récupération et accès d'urgence

- [`US-010` — Récupérer un compte avec preuve indépendante et double contrôle](./US-010.md) — 3 AC.
- [`US-011` — Retirer un facteur perdu et notifier l'utilisateur](./US-011.md) — 2 AC.
- [`US-012` — Utiliser un accès d'urgence séparé et contrôlé](./US-012.md) — 2 AC.

## EPIC-05 — Suspension, retrait, droits et administration

- [`US-013` — Suspendre un compte fictif afin de bloquer les nouvelles connexions](./US-013.md) — 3 AC.
- [`US-014` — Mesurer le retrait d'accès séparément par cible](./US-014.md) — 3 AC.
- [`US-015` — Réévaluer les droits après retrait d'un rôle](./US-015.md) — 3 AC.
- [`US-016` — Administrer des comptes individuels et des rôles limités](./US-016.md) — 2 AC.

## EPIC-06 — Journaux, incidents, panne et exploitation

- [`US-017` — Consulter une trace d'audit minimale et protégée](./US-017.md) — 2 AC.
- [`US-018` — Qualifier et escalader un incident](./US-018.md) — 2 AC.
- [`US-019` — Refuser une action sensible lorsque son état ne peut être vérifié](./US-019.md) — 2 AC.
- [`US-020` — Sauvegarder et restaurer sans réactiver un accès retiré](./US-020.md) — 2 AC.
- [`US-021` — Obtenir un relais de support et d'escalade](./US-021.md) — 2 AC.
- [`US-022` — Mesurer et convenir des objectifs de service](./US-022.md) — 2 AC.
- [`US-029` — Maintenir les dépendances et la chaîne logicielle](./US-029.md) — 2 AC.

## EPIC-07 — Données, minimisation et inclusion

- [`US-023` — Qualifier les finalités et transferts avant les données réelles](./US-023.md) — 2 AC.
- [`US-024` — Traiter les demandes et minimiser les données](./US-024.md) — 2 AC.
- [`US-025` — Utiliser des parcours en français et accessibles](./US-025.md) — 2 AC.
- [`US-026` — Protéger les données sur un poste partagé](./US-026.md) — 2 AC.

## EPIC-08 — Sortie et économie

- [`US-027` — Exporter et quitter sous mandat](./US-027.md) — 2 AC.
- [`US-028` — Comparer le coût total de possession](./US-028.md) — 2 AC.

## Fiche de preuve et suivi

- [Registre d’acceptation](../ACCEPTANCE_REGISTER.md)
- [Registre courant par AC](../STORY_STATUS_REGISTER.csv)
- [Modèle de vérification AC](../AC_VERIFICATION_RECORD_TEMPLATE.md)
- [Workflow de suivi Phase 6](../PHASE_6_STORY_TRACKING_WORKFLOW.md)

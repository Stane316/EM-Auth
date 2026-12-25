# Décisions et contrôle de couverture Phase 4

## Répartition

La matrice `HISTORICAL-TO-IMP-CROSSWALK.csv` contient exactement les **64 IDs** de `HISTORICAL-RECONCILIATION.csv` : 58 sous-phases planifiées (S01–S12) et 6 compléments (S02.5, S05.6–S05.8, S06.8, S06-POINT-AVANCEMENT). Les décisions primaires totalisent 64 :

- **Conserver — 12 :** S01.1–01.4, S02.5, S03.1, S03.4, S05.6–05.8, S06.8 et S06-POINT-AVANCEMENT. Conserver comme source, correction ou snapshot; aucun de ces éléments n’accorde une acceptation produit. S06-POINT-AVANCEMENT, daté après la date de référence et contradictoire, reste expressément hors chronologie jusqu’à réconciliation.
- **Réaffecter — 17 :** S03.2–03.3, S04.1–04.4, S05.3, S06.2, S07.1–07.3, S08.1–08.4, S11.1 et S12.4. Seuls les éléments utiles changent de propriétaire; les bilans sont classés séparément en fusion. Les lignes nomment destination IMP/Rxx exacte.
- **Fusionner — 8 :** S03.5, S04.5, S05.5, S06.5, S07.5, S08.5, S09.5 et S10.5 dans la clôture IMP ou le point J2/G3 correspondant. Le code/AC n’est pas fusionné; seule l’activité de transmission/rapport l’est.
- **Scinder — 16 :** préparations ou plans multithèmes S05.1–05.2/05.4, S06.1/06.3–06.4, S09.2–09.4, S10.2, S11.2–11.4 et S12.1–12.3 en blocs de capacités ayant leurs propres preuves.
- **Réviser — 10 :** sources contextuelles S02, règle de Forge S07.4 et portes de décision/préparation S10–S12. Garder les questions; requalifier les autorités/dates/gates avant toute exécution.
- **Remplacer — 1 :** le S09 « MVP intégré » n’est plus l’enveloppe primaire; ses cas E2E utiles deviennent des tests par IMP et une revue J2 après implémentations. Son historique demeure consultable.

Aucun item n’est classé **Déjà satisfait** : le registre de référence ne déclare aucune des 29 US acceptée et les anciens résultats sont parfois doubles, simulations, plans ou rapports non rejoués. Cela n’efface pas les implémentations partielles présentes. Aucun item n’est **Abandonné** : aucun besoin canonique n’a été retiré et les sujets non exécutables aujourd’hui (G3/G4/G5) restent des décisions conditionnelles, non des travaux sans justification.

## Couvre-t-on chaque champ demandé ?

Pour chaque ligne, la matrice fournit :

1. Ancien sprint et titre exact de la phase/sous-phase/événement.
2. Fonctionnalité/objectif ancien : extrait de l’objectif de sa fiche source si structuré; sinon renvoi explicite à l’objectif/activités archivés.
3. Travail ou état observé avec classe de preuve, livrables cités et sources historiques.
4. Capacités CF correspondantes (ou « aucune capacité directe » pour les gates/documentation).
5. US exactes, titres canoniques, et AC IDs exacts liés à la portée, avec mention claire que ce mapping n’est pas acceptation.
6. IMP de rattachement et éventuels Rxx/J2/G3/G4/G5 futurs; les gates ne sont pas maquillés en sprints.
7. Décision unique argumentée, réutilisable/partie manquante, corrections, besoin de reprise ou validation suffisante et tests à rejouer/ajouter.

Les tests peuvent être multiples : replay des tests unitaires/modèles, service HTTP, IdP/RP réel, navigateur/facteur, rôle humain, restauration et CI ne prouvent pas le même niveau. La matrice cite les références de test historiques pour les AC liés; elle ne transforme pas un seul test par ancien sprint en test universel.

## Couverture backlog par nouvelle implémentation

| IMP | Stories et nombre d’AC | Rxx proposés | Limite de clôture |
|---|---:|---|---|
| IMP-01 | US-001, US-023, US-024 — 6 | R01, R07 | Autorité/champs/canal et UI cible à définir pour la partie demandes. |
| IMP-02 | US-029 — 2 | R02 + garde de fini transverse | Politique/cadence/exception de dépendances encore à approuver. |
| IMP-03 | US-002, US-003, US-016, US-017 — 8 | R03, partie R12 | Source d’identité, rôles, approbation distincte, journal protégé. |
| IMP-04 | US-004, US-006, US-007, US-008 — 11 | R04, R05 | Profil/IdP/routes cible, intégration et état session. |
| IMP-05 | US-005, US-009, US-010, US-011, US-012 — 12 | R06, R08, partie R12 | US-012 conditionnelle; preuve humaine et canal non simulés pour une conclusion réelle. |
| IMP-06 | US-013, US-014, US-015, US-019 — 11 | R10, R11 | Cibles, probes, seuil et rollback qualifiés. |
| IMP-07 | US-025, US-026 — 4 | R09 | Interface/appareils/AT réels disponibles et portée établie. |
| IMP-08 | US-018, US-021 — 4 | partie R13 | Owners, canaux, couverture et rôles désignés. |
| IMP-09 | US-020, US-022 — 4 | partie R13 | Persistance, trace indépendante, BIA et objectifs décidés. |
| IMP-10 | US-027, US-028 — 4 | R14 | Mandat/format, mapping, devis et périmètres comparables. |

**Total : 66 AC.** La matrice AC Phase 3 confirme le rattachement unique. Les anciens éléments peuvent se relier à plusieurs IMP, car un plan historique large peut couvrir plusieurs capacités; cela ne réaffecte aucun AC à plusieurs propriétaires.

## Continuité de documentation

- Aucun fichier de `Blueprint/Sprints/Sprint-01` à `Sprint-12` n’a été déplacé, renommé ou supprimé.
- [`HISTORICAL-SOURCES-INDEX.md`](HISTORICAL-SOURCES-INDEX.md) relie README, prompt, fiche et livrables d’origine quand ils existent.
- La colonne `Sources_historiques_a_consulter` donne les chemins utilisés pour chaque ligne; la nouvelle matrice n’écrase pas `HISTORICAL-RECONCILIATION.csv`.
- Les corrections de preuve S05 restent des événements distincts; les états S06 contradictoires restent tous deux visibles jusqu’à preuve de provenance plus forte.
- Les conclusions et statuts d’acceptation se mettent à jour dans les registres canoniques uniquement lors d’une vérification réellement exécutée et décidée par l’autorité appropriée, pas lors de cette phase documentaire.

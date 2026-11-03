# P11 — Modèle paramétré de coût complet (TCO)
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Étude P11](STACK_AND_COST.md) · [Service P10](SERVICE_MODEL_WORKSHEET.md) · [Plan de vérification](STACK_EVALUATION.md). Ce modèle est un canevas ; **aucune estimation de coût réel ni devis ne découle des exemples.**

## 1. Périmètre et règles
Fixer une option A, B, C ou D, une application/RP, fonctionnalités et sécurité, clients, environnements, localisation, horaires, SLO/SLA, sauvegarde, hypothèses de disponibilité, horizon **H mois**, devise, date de référence et payeurs. Les valeurs sont **INCONNUES** tant qu'elles ne sont pas documentées ; inconnue ≠ zéro. Séparer frais initiaux, récurrents, exceptionnels, sortie et coût d'interruption économique estimé. Une valeur observée doit inclure auteur, URL/devis, date, région, plan, unité, taxes, échéance, quotité et fiabilité. Conversion XOF/USD : taux, frais bancaires, date et nature (réel/forecast) à documenter ; ne pas inventer un taux.

**Responsabilités financières :** directeur prévoit gérer l'hébergement et ses coûts ; distinguer payeur et fournisseur, compte, part éventuellement refacturée et coûts internes supportés par EM ou client ; INCONNUS. À périmètre égal, `TCO(H) = I + Σ(m=1..H) (R_m + P_m) + X + L`, avec I coût initial, R abonnements/consommation récurrents, P personnel/tiers non compté ailleurs, X sortie, L coût d'interruption estimé uniquement si méthode et hypothèses établies. Si un poste significatif manque, afficher **TCO INCOMPLET**, jamais total « complet ». Pour budget de trésorerie, distinguer engagements, périodicité et prépaiements annuels de la répartition analytique ; ne pas compter prépaiement et abonnement mensuel deux fois.

## 2. Paramètres à renseigner
| Variable | Unité / collecte | Valeur actuelle |
|---|---|---|
| H, devise, taux/change et taxes | mois ; ISO devise ; source/date conversion et taxe applicable | INCONNU |
| Nclients, Nutilisateurs provisionnés, MAU, comptes privilégiés et connexions fédérées | entités, personnes et authentifications distinctes selon contrat | INCONNU |
| Req, volume de données, pointe de charge, environnement | requêtes/mois, pics/s, Go-mois, production/test, régions | INCONNU |
| heures et frais par rôle | h/mois, coût complet horaire, astreinte et disponibilité par contrat | INCONNU |
| service/support et continuité | plages, exigences, SLI/SLO, RTO/RPO, copie/rétention et lieu | INCONNU |
| coûts existants | facture, périmètre et **part réellement évitable**, fin de contrat et pénalités | INCONNU |
| licences, quotas, plans et prix | plan exact, unité/éligibilité/renouvellement, remise, source, date, pays | INCONNU |
| sortie, assistance, migration et arrêt | charge, préavis, extraction, archivage, effacement et ré-enrôlement | INCONNU |

## 3. Catalogue de postes et formules
Formules applicables **séparément par option**, avec arrondis, seuils et paliers spécifiques au contrat. Aucun nombre d'unités ou tarif réel ne peut être déduit de cette table.

| ID | Poste | Formule paramétrée | Source / responsable / état |
|---|---|---|---|
| C01 | Conception, intégration et migration initiales | `Σ(heures_rôle × coût_horaire_rôle) + frais_initiaux` | Estimation par équipe ; INCONNU |
| C02 | Formation, enrôlement, reprise MFA | `utilisateurs × coût_enrôlement + matériel + formation` | Devis et P06 ; INCONNU |
| C03 | IAM SaaS, fonctions et connexions | `tarif_contrat(utilisateurs, MAU, organisations, connexions, options, engagements)` | Prix officiel + devis ; l'unité P1 ne se confond pas avec MAU ; INCONNU |
| C04 | Calcul/VM/conteneurs et environnements | `Σ(instances × heures × tarif_zone_type)` | Devis par instance et région ; INCONNU |
| C05 | Base de données, HA et licence | `compute_DB + stockage_DB + I/O + licence_DB + HA` | Configuration exacte et version ; INCONNU |
| C06 | Sauvegarde, restauration, reprise | `Go_mois_copies × tarif + requêtes + transfert + heures_essais` | Rétention et coût de reprise documentés ; INCONNU |
| C07 | Réseau, DNS, domaines, TLS, transfert | `tarif_réseau + GB_sortants × prix + abonnements` | Enlever dépenses déjà incluses uniquement sur preuve ; INCONNU |
| C08 | Gestion secrets, clés, HSM et rotation | `Nsecrets × tarif_secret + appels/10 000 × tarif_appels + KMS + rotation + personnel` | Exemples AWS non universels ; INCONNU |
| C09 | Dépôt, CI/CD et artefacts | `sièges × prix + Σ minutes_arrondies_facturables × tarif_runner + stockage + outils` | Tenir compte des allocations et crédits une seule fois, source plan ; INCONNU |
| C10 | Logs, supervision, alertes et conservation | `Go_ingérés × tarif + Go_mois_stockage × tarif + outils + personnel` | Redaction et rétention P03 ; INCONNU |
| C11 | Sécurité, audit, tests et conformité | `charge interne + contrats + outils + formalités si applicables` | P03 et plans d'essais ; INCONNU |
| C12 | Exploitation, patchs et astreinte | `Σ heures_rôle × coût_horaire + couverture/contrat` | Éviter double compte C01/C11/C13 ; INCONNU |
| C13 | Support client/fournisseur | `contrats + heures non incluses + communications` | Service, horaires, sévérité, chevauchements ; INCONNU |
| C14 | Taxes, change, assurance et frais de paiement | `base imposable × taux applicable + frais` | Traitement par juridiction à confirmer ; INCONNU |
| C15 | Sortie et réversibilité | `export + temps migration + ré-enrôlement + frais sortie + chevauchement + archivage` | Contrat, P06/P10 ; INCONNU |
| C16 | Perte économique d'indisponibilité | `Σ durée_indisponible_fonction × impact_horaire` | Modèle et double compte pertes à éviter ; INCONNU |
| C17 | Dépendances et changements de version | `heures_upgrade + validation + éventuelles extensions de support` | Versions et EOL ; INCONNU |

## 4. Total complet, incrémental et coût évitable
A = existant ; B = nouvelle solution. Pour comparer à périmètre identique : `ΔTCO_complet = TCO_B_complet − TCO_A_complet` ; conserver tous les coûts communs dans les deux cas, y compris ressources existantes non évitables. Pour l'analyse incrémentale, séparer `TCO_B = K_non_évitable + B_nouveaux` et `TCO_A = K_non_évitable + A_évitables` où K est exactement commun aux deux périmètres : `Δ = B_nouveaux − A_évitables`. Si les coûts existants ne sont pas identifiés comme évitables, **ne pas les retrancher**. Un coût historique déjà engagé n'est pas automatiquement récupérable ; noter remboursements, engagement et sortie. Si K n'est pas identique, ne pas utiliser la simplification : revenir à deux TCO complets.

## 5. Scénarios de sensibilité — paramètres à définir
| Hypothèse | Bas | Central | Haut | Impact à comparer |
|---|---|---|---|---|
| Utilisateurs / MAU / connexions SSO | INCONNU | INCONNU | INCONNU | Paliers SaaS, N MFA, support et taux d'activation. |
| Volume, logs, backups et trafic | INCONNU | INCONNU | INCONNU | Base, rétention, transfert et performance. |
| Criticité / couverture / PRA | INCONNU | INCONNU | INCONNU | Coût astreinte, copies, HA et tests ; aucune disponibilité chiffrée inventée. |
| Heures d'exploitation et coût rôle | INCONNU | INCONNU | INCONNU | Autogéré vs SaaS ; inclure frais du client et EM. |
| Change, taxes et hausse tarifaire | INCONNU | INCONNU | INCONNU | Trésorerie et engagement annuel ; pas de taux fiscal supposé. |
| Sortie et délais / fournisseur | INCONNU | INCONNU | INCONNU | Migration, coexistence et ré-enrôlement. |

Définir hypothèses indépendantes et cohérentes, construire une fiche par scénario, calculer C01–C17 et intervalle si justifié. Comparer les contraintes contractuelles, pas seulement un montant. **Seuil de bascule théorique** : pour deux options avec coût fixe et variable linéaires, `N* = (F_B − F_A)/(v_A − v_B)` si `v_A ≠ v_B` ; ne l'utiliser que dans une plage sans paliers, en mêmes unités et pour coûts et sécurité comparables ; si dénominateur nul ou résultat hors plage, pas de seuil interprétable. Aucun seuil calculable avec données actuelles.

## 6. Contrôle de calcul pédagogique — données entièrement fictives
Sans lien aux tarifs du marché ni à EM. Horizon 12 mois, aucune taxe ni inflation **pour cet exemple seulement** ; capacité, sécurité et service supposés identiques pour illustrer les calculs, non prouvés :

| Poste fictif en USD | A existant | B nouveau |
|---|---:|---:|
| Initial | 100 | 200 |
| Mensuel récurrent intégrant personnel | 30 | 20 |
| Sortie en fin de période | 20 | 40 |
| Résultat `initial + 12 × mensuel + sortie` | 480 | 480 |

Les totaux sont artificiels : **pas une estimation et aucun classement réel**. Les coûts communs hypothétiques de l'exemple sont déjà inclus dans chaque colonne ; aucune économie ou budget n'est inféré. Pour tout calcul réel, remplir les postes manquants, inclure impôts et dépendances applicables, et vérifier devis.

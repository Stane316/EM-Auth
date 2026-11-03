# P10 — Fiche de modèle de service et hypothèses de coûts
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Comparaison](DEPLOYMENT_MODELS.md) · [Essais](DEPLOYMENT_EXERCISES.md) · [P03](../01-DISCOVERY/LEGAL_ASSESSMENT.md). Modèle non rempli ; ne pas enregistrer de secrets ou données personnelles inutiles. Les hypothèses **ne sont pas des engagements**.

## 1. Fiche contractuelle par périmètre
| Champ | Valeur actuelle / preuve à obtenir |
|---|---|
| Client / application, version, services inclus | INCONNU ; décrire RP, API, IdP, réseau, environnement et dépendances. |
| Modèle D0–D4, lieu par composant et sauvegarde | INCONNU ; schéma et sous-traitants, pays d'accès de support/télémétrie. |
| Titulaire domaine/tenant/contrat/facture | Directeur prévoit gérer hébergement et coûts ; titulaire concret, allocation par projet et droits de gestion INCONNUS. |
| Responsables et suppléants par couche | INCONNU ; matrice RACI par système et accès autorisés, avec niveau de compétence et preuve. |
| Couverture, canaux, langues, heures, fuseau, sévérités | INCONNU ; affectation des astreintes et escalades, contrat et exclusion. |
| Détection et sécurité | INCONNU ; sondes de parcours, journalisation sans secrets, accès d'urgence, alertes et procédures incident P03. |
| BIA et criticité par parcours | INCONNU ; impacts et périodes, service minimum et dépendances. |
| SLI/SLO/SLA | INCONNU ; définition du numérateur/dénominateur, cadence, fenêtre, sources, objectifs, exclusions et engagements contractuels. |
| RTO/RPO / fréquence et conservation des sauvegardes | INCONNU ; scénarios et périmètres, seuils, preuves de restauration et arbitrage juridique. |
| Révocation par ressource | INCONNU ; limites acceptables, essais STT P07, fenêtre et réconciliation. |
| Réversibilité / droit d'export / sortie / suppression | INCONNU ; format, coûts, durée, assistance, facteurs, snapshots et délais de suppression. |
| Mandats, formalités et validation | INCONNU ; responsable, instructions, contrats et P03 avant réel ; arbitrage humain avant architecture figée. |

## 2. Canevas chiffrable sans chiffres inventés
Choisir horizon H, devise et hypothèses. Pour chaque poste : source/devis, date, unité, quantité, prix unitaire, fréquence, payeur, coût de mise en place, récurrence, limites et incertitude ; ne pas publier données commerciales confidentielles sans autorisation.

| Poste | Unité / formule indicative | D0 / D1 / D2 / D3 / D4 |
|---|---|---|
| Cadrage, installation, intégration et migration | heures estimées × tarif contracté + dépenses | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Licences et abonnements | unités facturées × prix du plan, minimums et options | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Calcul, base, stockage primaire et haute disponibilité | quantité × prix période × H, pics et ressources doublées si retenues | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Copies et restauration | volume et durée × tarif + transfert, stockage isolé et essais | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Réseau, connectivité, trafic sortant, DNS et certificats | factures et usage × H | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Logs, alertes, supervision et retention | volume × durée + outil + personne | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Exploitation / support / astreinte | heures par rôle × taux + contrat fournisseur | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Formation, MFA et récupération | matériel, enrôlement, remplacement, interventions | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Sécurité, audit, juriste et conformité | charge et frais selon service/contrat | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Taxes, change et variation | selon juridiction, devis et facturation | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Sortie, reprise et ré-enrôlement | migration + extraction + préavis + maintien transitoire | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |
| Coût d'interruption | durée × impact par fonction, méthode métier | INCONNU / INCONNU / INCONNU / INCONNU / INCONNU |

Calculer TCO total, coût récurrent et coût marginal vs baseline : retrancher **uniquement** coûts existants prouvés réellement évités, sans supposer qu'une licence incluse est gratuite ou qu'une personne peut opérer gratuitement. Tester trois scénarios d'hypothèses : faible volume, croissance des utilisateurs/événements et criticité accrue entraînant plus de redondance/support ; paramètres numériques et devis restent à recueillir. Ne pas sommer une valeur INCONNUE comme zéro ; TCO complet reste INCONNU tant qu'un poste significatif ne peut être estimé.

## 3. Dossier d'acceptation avant service réel
Contrat et instructions sur données, opérateurs, horaires et SLA réellement convenus ; traitement P03 et localisation par flux ; preuve de contrôles et vulnérabilités ; essai d'intégration P09 et révocation P07 ; BIA/SLI et seuils définis ; sauvegardes et restauration/reconciliation testées ; incident, accès secours, migration et arrêt ; acceptation des risques résiduels. Recherche sous données fictives peut continuer indépendamment, sous autorisations d'environnement nécessaires.

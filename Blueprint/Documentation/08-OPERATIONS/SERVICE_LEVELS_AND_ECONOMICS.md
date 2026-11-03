# P17 — Niveaux de service et économie d’exploitation
**Version :** 0.1 | **Statut :** PROPOSED | **Date :** 28-10-2026  
[Guide](OPERATIONS_GUIDE.md) · [Exercices](OPERATIONS_EXERCISES.md) · [TCO détaillé P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md) · [Fiche P10](../03-TECHNOLOGY-RESEARCH/SERVICE_MODEL_WORKSHEET.md). Aucune valeur ci-dessous n’est une mesure, un devis, un engagement ou un SLA.

## 1. Service, mesure et décisions
Un **SLI** définit une mesure et sa population ; **SLO** = cible interne d’un SLI pour une période et un périmètre ; **SLA** = engagement contractuel éventuel et conséquences. RTO = objectif de temps de reprise ; RPO = point de données à récupérer après perturbation, usuellement exprimé comme perte temporelle admissible. Définir début et fin mesurés, périmètre et exceptions explicitement [P17-S03/S04]. Un SLO ou un seuil de révocation proposé doit être motivé par criticité, tolérance métier, baseline observée, coût, compétences et dépendances, puis convenu ; aucun chiffre n’est établi ici.

| Fonction | SLI et méthode candidates | Seuil / périmètre à convenir | Fausses preuves à exclure |
|---|---|---|---|
| Connexion ordinaire | Nombre de parcours éligibles complétés avec succès / nombre de parcours éligibles, sur période et point de mesure déterminés. | Inclure ou exclure explicitement annulations, facteurs invalides, pannes client, maintenance et trafic synthétique ; capture des dépendances. | Simple réponse HTTP 200 ou page IdP ouverte ne prouve pas accès final ni droits corrects. |
| Latence | Distribution de durée, depuis action définie jusqu’au retour utile confirmé, par profil et réseau. | Percentile, seuil, plage et population réels à établir ; garder échecs séparés. | Calculer seulement les réussites en masquant erreurs, ou comparer utilisateurs et sondes sans distinction. |
| Retrait | Temps entre ordre autorisé et dernier refus observé, par cible et action testable ; nombre de cibles confirmées / cibles inventoriées. | Seuil par IdP/RP/API ; fixer autorité, provenance du temps, cache et méthode de refus. | HTTP 200 d’une révocation ou cible non observée = INCONNU, pas 0 délai ni succès global. |
| Reprise | Durée de l’événement jusqu’à disponibilité **sûre et validée**, et perte mesurée entre moment de panne et point réconcilié. | RTO/RPO par fonction et jeu de données ; inclure réconciliation des droits et temps de décision. | Temps de copie seulement ; réussite de sauvegarde sans restauration ni vérification. |
| Support | Accusés et résolutions par gravité et plage contractée, identité et relais vérifiés. | Horaires, hors-plage, déclencheur, exception et escalade à définir. | Promesse 24/7 ou délai non financé ; absence de réponse attribuée au client sans preuve. |
| Audit / alerte | Fraction des événements et alertes critiques vérifiés de bout en bout / attendus. | Définir couverture et détection des données absentes ; alarmes de panne de collecte. | Absence d’alerte = bon fonctionnement ; canal d’alerte indisponible. |

### Fiche objectif vierge
`Fonction / propriétaire / acteurs : À DÉFINIR`  
`Fenêtre et unité : À DÉFINIR`  
`SLI (numérateur, dénominateur, exclusions) : À DÉFINIR`  
`Cible SLO et justification métier : À DÉFINIR`  
`SLA, conséquences et dépendances : NON CONTRACTÉS`  
`Source, horloge, méthode et contrôle de données manquantes : À DÉFINIR`  
`RTO / RPO / seuil de retrait et début-fin : À DÉFINIR`  
`Mesure observée / preuve / décision : NON MESURÉ`.

## 2. Comparaison économique en coût complet
Utiliser les 17 postes C01–C17 et hypothèses de [P11](../03-TECHNOLOGY-RESEARCH/TCO_MODEL.md) ; la présente fiche ajoute des inducteurs opérationnels, sans créer un devis. Comparer modèles D0–D4 sur même horizon H, périmètre, volume, objectifs, couverture et localisation autorisée. Si des objectifs diffèrent, comparer variantes pour ramener la couverture au niveau commun ou indiquer qu’elles ne sont pas comparables. D0 inclut coûts existants qui restent ; ne pas déduire comme économie un coût historique non évitable.

`TCO_H = investissements initiaux + Σ dépenses récurrentes_H + coûts de sortie + risques quantifiés documentés` ; additionner coûts communs une seule fois. `Δ(option − D0) = TCO_H(option) − TCO_H(D0)` seulement si deux totaux complets et périmètres égaux. Risque non quantifié et poste manquant restent séparés ; pas de total réputé complet. Coût financier, coût de personnel et support externe doivent être reconciliés pour éviter double comptage ; taux, devise, taxes, change, devis et période de validité à vérifier. Aucune simulation numérique n’est interprétée comme budget EM.

| Poste / inducteur | Quantité × unité à renseigner | Hypothèses et dépendances |
|---|---|---|
| Mise en place et qualification | heures par rôle × tarif + licences/outils ponctuels | Inventaire source et RP, intégration, tests, audit et accompagnement. |
| Infrastructure primaire et secours | instances/mois, stockage, réseau et données sortantes | Disponibilité, énergie/connectivité, régions, environnement, localisation et taxes inconnus. |
| IdP, MFA et matériels | utilisateurs actifs/provisionnés, fonctions, périphériques et remplacement | Modèle réel de licence, facteurs accessibles, perte, supports et frais ; pas de supposition de smartphone. |
| Personnel et couverture | heures de routine, tri, traitement incidents et astreinte × coût complet | Suppléance, formation et congés ; financement et charge réels inconnus. |
| Sauvegardes, clés, PRA | volume/copies/retention, accès et heures d’exercice | Isolation, transfert, restauration, gestion des clés et requalification des droits. |
| Surveillance, sécurité et validation | événements, conservation, outils, intervention, essais et audit | Collecte, licence, tri, pentest autorisé, retest et appareils d’accessibilité. |
| Conformité, support et fournisseurs | conseil, contrats, canaux, tickets, notifications et sous-traitants | Obligations et conditions actuelles à confirmer ; ne pas inventer frais ou formalités. |
| Croissance et sortie | volume, migration, export, ré-enrôlement et fermeture | Facteurs non portables, coûts de transfert et durée de transition ; exclure doublons. |

**Sensibilité à renseigner** bas/central/haut, hypothèses sourcées : trafic et nombre d’identités, durée et niveau de couverture, part d’incidents, volume de journaux/sauvegardes, durée de conservation, nombre d’applications et cibles, prix, réseau, risque fournisseur et sortie. Les coûts de risque ne s’ajoutent qu’en distinguant sinistre, fréquence, part assurée et doublons ; aucune probabilité inventée. Prix publics isolés P11 sont datés, pas une offre locale ; reconfirmer conditions et devis avant engagement.

## 3. Critères d’invalidation
Pas de service réel si pas d’opérateur et relais mandatés, sécurité essentielle absente, source/révocation incontrôlables, reprise non exercée, méthode d’accès illégale ou couverture nécessaire non financée. Un objectif élevé sans budget ou moyens démontrés est **inconnu/infaisable à ce stade**, pas promesse ; choisir et financer un niveau acceptable ou changer le périmètre. Une garantie fournisseur ne prouve ni réseau du client, ni parcours applicatif, ni reprise des autorisations.

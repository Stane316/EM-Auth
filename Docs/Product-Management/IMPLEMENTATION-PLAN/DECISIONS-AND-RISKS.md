# Décisions de planification, inconnues et risques

**Statut :** recommandations pour validation; aucune décision stratégique, légale, budgétaire, de production ou de risque résiduel n’est prise par le présent document.
**Date de référence :** 2026-11-03 UTC.

## A. Choix de conception du plan

| ID | Choix recommandé | Base et alternatives considérées | Effet / état |
|---|---|---|---|
| PL-01 | Retenir l’option C : implémentations par domaine fonctionnel clôturées sur capacités utilisateur opérationnelles et démontrables. | Correspond à la demande; alternative de simple regroupement des anciens sprints conserverait l’ordre historique mais ne représenterait pas une livraison fonctionnelle complète. | Recommandation structurante à valider avec le plan. Aucun code n’est lancé. |
| PL-02 | Garder R01–R14 comme unités de planification de référence et les regrouper en E00 + I01–I07. | `SPRINT_ROADMAP.md` est déjà validée comme orientation indicative; réécrire en 14 nouveaux sprints multiplierait les doublons. | Allocation existante conservée, détail par AC dans CSV; pas de calendrier. |
| PL-03 | Distinguer E00 (portée/données/chaîne de livraison) des capacités I01–I07. | R01/R02 sont habilitants et ne livrent pas un parcours de login; les appeler « implémentation fonctionnelle » surestimerait le résultat. | E00 est nécessaire et traçable, mais ne vaut pas achèvement d’une capacité produit. |
| PL-04 | Garder backlog/AC et leurs décisions canoniques dans les registres actuels; le plan ajoute uniquement des mappings. | Évite la réécriture silencieuse, protège les identifiants et le workflow d’acceptation. | Aucun fichier source du backlog modifié par cette mission. |
| PL-05 | Préserver S01–S12 et les preuves; réconciliation en registre parallèle. | Des suppressions/restructurations effaceraient l’origine et les divergences. | Aucun historique déplacé ou supprimé. |
| PL-06 | Préparer le registre des prompts, différer la bibliothèque définitive. | Les prompts historiques comportent états et portes éventuellement obsolètes; rédaction exécutable avant validation de l’architecture future créerait du travail à jeter/risque d’action involontaire. | Les 56 PP génériques restent conservées comme trace historique; Phase 5 les remplace pour le découpage courant par 43 fiches spécifiques. Aucun prompt final ni mandat d'exécution n'est émis. |
| PL-07 | Garder J3/pilote, G4 et G5 conditionnels, hors de la séquence automatique. | Absence d’application/client/mandats/équipe et décisions de portes attestés; les anciens S10–S12 sont des plans. | Pas de dates, sollicitation, dépense, lancement ni prétention de readiness. |
| PL-08 | Réutiliser BFF/OIDC, laboratoire MFA, modèles S06 et banc seulement après contrôle de versions/écarts. | Réduit duplication; le code actuel est de portée prototype/modèle et Phase 7 a apporté des corrections. | Reuse ciblé, jamais acceptation par présence de code. |

## B. Décisions produit, techniques ou externes à obtenir au bon moment

Les décisions suivantes ne sont pas nécessaires pour valider la structure documentaire du plan. Elles constituent des **dépendances** avant les incréments correspondants; personne ni valeur n’est inventée ici.

| Sujet | Quand nécessaire | Ce qu’il faut décider/obtenir | Si non disponible |
|---|---|---|---|
| Application et propriétaire; routes/APIs et chemins directs | E00/R01, I02 | Nom, mandat, autorité, inventaire et critères d’exclusion; pas de promesse de protection globale sans preuve. | Démo synthétique seulement; AC de cible réelle BLOCKED/INCONNU. |
| Source d’identité, subject, collision et invitation | I01/R03 | Autorité d’identité, identifiants stables, acteurs/approbateurs et cas ambigus. | Aucun rapprochement automatique réel ni compte actif revendiqué. |
| Profil et risque d’authentification, facteurs, fraîcheur | I02/I03 | Méthode et niveaux par profil/action, appareils supportés, solution de secours autorisée. | Geler les cas concernés; pas de MFA/phishing-resistance affirmée par défaut. |
| Ressources/permissions et IdP | I02/R04–R05 | Contrats d’intégration, routes, rôles métier, clients et environnement de test. | Tests à doubles/local seulement; intégration réelle BLOCKED. |
| Preuve indépendante, séparation humaine, notification et urgence | I03/R08/R12 | Personnes habilitées, mécanismes, canal, applicabilité d’US-012 et preuve d’indépendance. | Pas de contournement/auto-approbation; US-012 reste ouverte si aucune décision. |
| Cibles et mesure de retrait | I04/R10–R11 | Liste RP/API/IdP, compte dédié, mandats, fenêtre, seuils et procédure de restauration. | Cible non observable INCONNU/BLOCKED; pas de résultat de retrait global. |
| Traitement/données et droits | E00/I05 | Responsables, finalités, catégories, conservation, canal et conseil compétent si nécessaire. | Données réelles interdites dans le périmètre non qualifié; simulations fictives seulement. |
| Stockage, sauvegarde, incident, support et SLO/RTO/RPO | I06/R13 | Architecture cible, source indépendante, responsables, moyens, objectifs et financement. | Aucun service readiness/G4/continuité revendiqué. |
| Sortie, contrats, tarifs et TCO | I07/R14 | Formats, exporteurs, fournisseurs, devis datés, mêmes hypothèses/horizon, conseil et mandat. | Sous-total incomplet/inconnu, pas de prix, offre, budget ou G5. |
| Dépendances/CI | E00/R02 | Workflow courant, contrôles souhaités, accès/plan de forge si pertinent, règles de facturation. | Réutiliser tests locaux et documenter la limite; aucun achat/réactivation automatique. |

## C. Registre des risques

| ID / priorité indicative | Risque et cause observée | Conséquence possible | Réponse recommandée / déclencheur |
|---|---|---|---|
| K01 — Élevée | Promesse « produit sécurisé » sur prototype `/api/notes`, IdP de labo ou modèle S06. | Faux sentiment de couverture; cible ou session non protégée. | Maintenir étiquettes synthétique/labo; gate US-001 et liste routes avant intégration; aucune claim globale sans observation. |
| K02 — Élevée | Confusion entre code présent, test vert, sprint clos, acceptation et fonctionnement réel. | AC peut être réputé fait à tort, risques de sécurité/réglementaires. | Champs distincts et niveaux T0–T7; conserver verdicts et décisions séparés. |
| K03 — Élevée | Récupération/approbation simulée présentée comme contrôle humain indépendant. | Contournement d’identité ou facteur par un acteur unique. | Tester rôles humains requis avec personnes indépendantes; doubles restent niveau simulé. |
| K04 — Élevée | Suspension/retrait mesuré sur une cible extrapolé à toutes les RP/sessions/API. | Droit persistant ou accès réactivé non détecté. | Mesure et résultat par cible; absence de réponse = INCONNU; thresholds métier avant critère de succès. |
| K05 — Élevée avant réel | Sessions/transitions mémoire et architecture de labo considérées production. | Non-durabilité/multi-instance et perte d’état. | I06 dépend du choix d’architecture; aucun pilote/service tant que persistance et opérations ne sont pas validées. |
| K06 — Moyenne | Matrice de plan et registres se désynchronisent des sources canoniques. | Couverture AC incohérente ou plan devenu obsolète. | CSV généré/contrôlé contre le registre 66 AC; revoir lors de tout changement backlog; conserver les IDs stables. |
| K07 — Moyenne | Reprise S08/S11 duplique exercice et coûts; S09 couvre tout en fin de projet. | Charges gonflées et lacunes masquées dans un sprint fourre-tout. | Regroupement R13, test par implémentation et checkpoint J2, pas sprint MVP unique. |
| K08 — Moyenne | Dates/commits historiques contradictoires et dépôt shallow. | Fausse chronologie, attribution ou preuve d’exécution. | Conserver date source; ne pas réauthentifier SHA absents; vérifier `git show` lors d’une reprise. Dépôt courant shallow même si 91 commits atteignables. |
| K09 — Moyenne | Dépendance/service/browser indisponible pris comme échec ou réussite. | Mauvais diagnostic fonctionnel. | États BLOCKED / INCONNU / NON EXÉCUTÉ; alternative locale/simulation avec niveau explicitement inférieur. |
| K10 — Faible à moyenne | Génération anticipée d’une bibliothèque de prompts lourde, obsolète ou dangereuse. | Travail jeté ou exécution trop large/non autorisée. | Fiches de préparation seulement; générer prompt par Rxx après validation et préconditions. |
| K11 — Élevée avant G3–G5 | Contrat, base légale, coûts, support ou audit supposés résolus par les documents. | Engagement externe, coût imprévu ou non-conformité. | Conseil/autorité compétente et mandat; aucun contact, dépense, offre ou décision au nom du projet ici. |
| K12 — Moyenne | Scénario accessible uniquement via UI textuelle ou capture. | Exclusion utilisateur et divulgation sur appareil partagé. | Périmètre appareils/personas; essais réels clavier/assistive, partage et récupération, sans prétention universelle. |

Les niveaux de priorité sont des **indications de séquencement** de ce plan, non une estimation de probabilité, gravité métier ou acceptation de risque. Une analyse de risques validée est requise pour ces décisions.

## D. Architecture documentaire cible proposée

### Emplacement durable

Conserver le dossier directeur sous `Docs/Product-Management/IMPLEMENTATION-PLAN/` et le backlog/registre courant à leurs emplacements. Les références par incrément et les futurs prompts/test evidence doivent pointer vers ces sources canoniques, ne pas copier les 66 AC dans plusieurs documents maîtres.

```text
Docs/Product-Management/
├── PRODUCT_BACKLOG.md                       # besoins/AC canoniques, ne pas dupliquer
├── STORY_STATUS_REGISTER.csv                 # verdicts/acceptation courants par AC
├── SPRINT_ROADMAP.md                         # R01–R14 indicatifs existants
├── IMPLEMENTATION_TRACEABILITY.md            # historique de traçabilité existant
└── IMPLEMENTATION-PLAN/
    ├── README.md                              # index et règles du plan
    ├── HISTORICAL-SPRINT-AUDIT.md
    ├── FUNCTIONAL-CAPABILITY-MAP.md
    ├── USER-JOURNEY-MAP.md
    ├── IMPLEMENTATION-ROADMAP.md
    ├── AC-IMPLEMENTATION-CROSSWALK.csv
    ├── HISTORICAL-RECONCILIATION.csv
    ├── SPRINT-ORGANIZATION.md
    ├── PROMPT-REUSE-REGISTER.md / .csv
    ├── TEST-AND-DEMONSTRATION-STRATEGY.md
    ├── DECISIONS-AND-RISKS.md
    └── [fiches Ixx/Rxx/PPxx, ajoutées uniquement après validation]

Blueprint/Sprints/Sprint-01…12/                # archives historiques immuables
app/, bench/, scripts/                          # implémentation/tests, hors portée de ce plan
```

### Gouvernance documentaire future

- Ajouter une fiche Ixx pour objectif, parcours, stories/AC référencés, dépendances, critères de démo et acceptation attendue.
- Ajouter une fiche Rxx pour séquence/sous-phases, mandat, test-plan, preuves, risques et sortie; ne pas répéter les stories intégrales.
- Chaque unité PPxx aura sa préparation, son prompt validé, son journal de résultat et ses preuves/lien; les documents de plan restent marqués « plan » jusqu’à exécution.
- Les preuves volumineuses/captures ou rapports restent selon les conventions actuelles `Blueprint/Sprints`/`app`; le registre produit référence les chemins et versions, pas des copies binaires.
- `README` et index sont mis à jour avec le travail réellement présent uniquement. Aucun dossier vide, déplacement ou réécriture historique.

## E. Validation du plan à demander au responsable

Les arbitrages de validation souhaités, avant tout travail ultérieur :

1. confirmer l’usage de l’option C et le regroupement E00 + I01–I07;
2. confirmer que R01–R14 restent les incréments de référence et que la matrice 66 AC est le mapping de plan, sans changement d’AC;
3. confirmer le traitement de S01–S12 (archives gardées, unités réaffectées/scindées et prompts finaux différés);
4. confirmer que l’architecture documentaire cible reste dans `Docs/Product-Management/IMPLEMENTATION-PLAN/`.

Cette validation est une décision de structure/documentation seulement; elle ne lance aucun sprint ou test produit et ne franchit aucune porte G1–G5.

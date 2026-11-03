# Sprint 07 — Durcissement, dépendances et chaîne CI sécurisée

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 06](../Sprint-06/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier décrit le sprint et ses sous-sprints ; il ne crée ni dépôt, pipeline, compte, politique, scan, code ou déploiement. La validation de la roadmap ne vaut ni approbation du cahier ni mandat général d'exécution.

## 1. Objectif

Après autorisation et qualification des prérequis, renforcer la chaîne d'ingénierie synthétique : configuration minimale, gestion des secrets, inventaire des dépendances et avis de sécurité, contrôles de revue, tests et vérification continue. Démontrer les contrôles effectivement disponibles, notamment les règles de branche privée si une forge autorisée les propose.

S07 ne constitue pas un audit de sécurité complet, une certification ni une autorisation de production. Une analyse locale n'est pas automatiquement équivalente à une protection de branche ou à une revue indépendante. Un correctif n'est pas considéré appliqué à une chaîne inexistante ou non observée.

## 2. État initial et portes

| Élément | État connu | Conséquence |
|---|---|---|
| Roadmap | Validée ; S07 porte sur durcissement, dépendances, secrets, revues et CI. | Référence de planification ; les achats et opérations restent soumis à mandat. |
| S01–S06 | Dossiers rédigés ; exécution et clôture non attestées. | Chercher les preuves effectivement disponibles ; ne pas supposer un code, banc ou dépôt existant. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences candidates à vérifier, aucune approbation inventée. |
| G1 | Cadre produit, ressources et stack à approuver avant construction cible. | Distinct des travaux synthétiques et non implicitement franchi. |
| G2 et portée S07 | Autorisation distincte de PoC synthétique et actions prévues. | Vérifier couverture de S07 : code/fixtures, scans, dépôt, branche, CI, réseau et personnes ; sinon demander extension avant action. |
| Forge et moyens | Dépôt privé, plan, protection de branche, réviseur indépendant, quota et budget inconnus. | Aucun compte, droit ou disponibilité de fonctionnalité ne doit être présumé. |

P18 et les anciens registres sont historiques. La validation ultérieure de la roadmap ne démontre pas la levée des autres lacunes. Un mandat antérieur ne couvre S07 que si sa portée le prévoit ; toute opération sur un service tiers, tout compte ou toute dépense nécessite également l'accord approprié.

## 3. Périmètre et exclusions

**Inclus après mandat :** inventaire et durcissement du laboratoire fictif ; versions et licences ; dépendances transitives et avis ; secrets de test ; protections de dépôt et revue distincte ; tests-first des politiques ; scans et CI autorisés ; SBOM/provenance si faisables ; preuves et traitement des écarts.

**Exclus :** achat/souscription, compte ou dépôt tiers sans accord, secrets ou données réels, injection de secrets dans un dépôt, attaques ou scans de systèmes tiers, tests de charge non autorisés, déploiement/production, conformité certifiée et acceptation implicite d'une faille. Les travaux de sauvegarde, reprise et exploitation de S08 sont préparés mais ne sont pas exécutés en S07 par défaut.

## 4. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 07.1 | [Mandat et état initial](SS-07-1-MANDAT-ETAT.md) | Qualifier droits, ressources, sources et preuves S06 ; identifier la forge. | 3 h | 1 h | Sources disponibles ; mandat avant action technique. |
| 07.2 | [Dépendances et durcissement](SS-07-2-DEPENDANCES-DURCISSEMENT.md) | Inventaire, avis, patch et règles de configuration/provenance. | 4 h | 2 h | 07.1 ; accès aux sources et configuration autorisés. |
| 07.3 | [Tests d'abord et sécurité CI](SS-07-3-TEST-FIRST-CI.md) | Tests exécutables avant contrôles, cas négatifs et conception de chaîne isolée. | 4 h | 2 h | Mandat, politique et environnement de test valides. |
| 07.4 | [Contrôles et protection de branche](SS-07-4-CONTROLES-FORGE.md) | Après autorisation, exécuter les scans/tests et vérifier les règles réellement disponibles. | 4 h | 2 h | Tests, dépôt/plan/permissions et réviseur le cas échéant. |
| 07.5 | [Bilan et relais S08](SS-07-5-BILAN-TRANSITION.md) | Preuves, vulnérabilités, écarts et besoins de reprise/exploitation. | 3 h | 1 h | Résultats effectifs de 07.1–07.4. |
| **Total** | | **Sprint complet planifié** | **18 h** | **8 h** | **26 h**, soit **6,5 jours d'effort théorique à 4 h/jour**. |

Ventilation de la prévision S07, non relevé d'heures ni devis. **Durée calendaire indicative : 2 à 3 semaines**, hors attentes de mandat, de devis ou de réviseur. L'étude documentaire peut avancer sans G2 ; installation, code, tests, dépôt, configuration de CI ou accès tiers exigent les autorisations correspondant à chaque action.

## 5. Ressources et coûts

- Vérifier le poste et les moyens réellement autorisés : OS, accès au dépôt, plan de forge, runner, espace, réseau, outils et compétences. Ne pas assimiler la sandbox de l'agent au poste étudiant.
- Référence étudiante à confirmer : 8–12 h actives/semaine, cours généralement 7–13 h, certains jours 2 h, samedi variable et dimanche libre par défaut. Les 18 h agent et 8 h humaines sont des charges distinctes ; l'agent dépend des sessions et droits effectivement disponibles.
- **Dépenses directes : devis requis** si plan payant, forge, runner, stockage ou outil externe est nécessaire. Le local avec ressources déjà disponibles n'implique pas de nouvelle dépense, mais matériel, énergie, connexion, revue humaine et tarif éventuel de l'agent restent inconnus.
- Formule : `18 h agent × tarif applicable + 8 h humain × taux retenu + dépenses autorisées + quote-part des charges`, selon heures constatées et sans double comptage. Aucun achat ou abonnement n'est engagé par ce dossier.

## 6. Architecture de confiance candidate

Changement non fiable → runner isolé **sans secrets ni accès de production** → tests et scans sur données fictives → revue distincte et règles de branche réellement établies → construction depuis une source autorisée → identification de l'artefact et, si applicable, SBOM/provenance → examen des preuves. Aucun déploiement automatique n'est inclus.

Ne pas exécuter du code ou des artefacts issus d'une contribution non fiable dans un contexte privilégié ; isoler permissions, caches et identités de runner. Pour une plateforme comme GitHub, examiner les risques de `pull_request_target` et `workflow_run` si code ou artefacts non fiables rencontrent des privilèges. Un digest identifie des octets mais ne prouve pas leur sécurité, leur provenance ou leur autorisation. Un SBOM est un inventaire imparfait, pas une preuve d'absence de vulnérabilité.

GitHub Free pour dépôt privé ne fournit pas la protection **classique** de branche selon la documentation consultée ; les fonctionnalités exactes, le plan et les protections de déploiement privées doivent être revérifiés au moment du choix. Aucun GitHub Team, quota, réviseur ou coût effectif n'est supposé disponible. Sans revue indépendante ou protection technique requise, la porte correspondante reste bloquée ; un repli local peut fournir des résultats techniques mais n'est pas équivalent.

## 7. Tests-first et gestion des preuves

Après mandat, définir et écrire les tests exécutables des règles de sécurité avant les changements concernés. Sur environnement valide, consigner l'échec attendu du comportement de contrôle manquant, puis rejouer les **mêmes assertions** après réalisation. Une panne de runner, d'outil, de réseau ou de dépôt est BLOCKED/INCONNUE, pas un rouge fonctionnel.

Écrire les cas négatifs en amont : certaines interdictions peuvent déjà passer grâce au refus par défaut ; conserver ce résultat sans affaiblir une règle pour fabriquer un rouge. Toute correction légitime d'un test est motivée, versionnée et suivie d'un retest. Aucun secret réel ne doit être créé, imprimé ou injecté dans une fixture : utiliser un **marqueur synthétique non fonctionnel** et, si un scanner ne le reconnaît pas, une règle de test dédiée, non une vraie clé.

Séparer preuves locales, doubles, scans automatiques et essais effectifs de plateforme/règles. `PASS` exige scénario et observation ; outil indisponible = **INCONNU/NON EXÉCUTÉ**, et une règle privée non démontrée ne peut pas passer. Aucun outil ne détecte toutes les vulnérabilités.

## 8. Scénarios candidats S07

| ID | Scénario | Résultat attendu / limite |
|---|---|---|
| S07-T01 | Dépendances et licences | Inventaire des versions directes/transitives effectivement résolues et sources ; lacune = INCONNU. |
| S07-T02 | Avis body-parser/Express | Si utilisé, identifier la version réellement résolue, comparer aux avis actuels et corriger ou bloquer selon risque ; absence du composant = N/A motivé. |
| S07-T03 | Marqueur synthétique de secret | La règle de test détecte ou bloque la fixture non fonctionnelle sans afficher une valeur sensible ; ne pas utiliser une vraie clé. |
| S07-T04 | Contribution non fiable | Runner et workflow sans secrets ni accès privilégiés ; tenter une violation dans le laboratoire autorisé et observer le refus. |
| S07-T05 | Branche et revue | Vérifier sur le dépôt privé réellement autorisé que les règles requises bloquent contournement et fusion sans revue distincte ; si fonction/personne absente = BLOCKED. |
| S07-T06 | Analyse statique et dépendances | Outils et règles identifiés, sortie expurgée, écart traité ou classé ; scanner absent = NON EXÉCUTÉ. |
| S07-T07 | Image / configuration | Si conteneurs retenus : version/digest, permissions et exposition examinés ; justificatif N/A si réellement absent. |
| S07-T08 | Artefact, SBOM et provenance | Inventaire, digest et provenance reliés à la source/build observés ; limites et vérification indiquées. |
| S07-T09 | Régression sécurité | Rejouer les tests pertinents réellement disponibles, notamment OIDC et sessions ; ne pas présumer les résultats de S04–S06. |
| S07-T10 | Écart et exception | Faille critique non traitée bloque la promotion concernée ; exception motivée par responsable habilité et limitée, sans supprimer un contrôle indispensable. |

Correspondances candidates : REQ-13-22/23 (journaux), REQ-13-34/T13-34 (maintenance et chaîne logicielle), REQ-13-36/T13-36 (jetons selon profil), [stratégie P16](../../../EM-AUTH/07-ENGINEERING/TEST_STRATEGY.md), [CI P16](../../../EM-AUTH/07-ENGINEERING/SECURE_ENGINEERING_CI.md) et [preuves P16](../../../EM-AUTH/07-ENGINEERING/RELEASE_EVIDENCE_AND_GATES.md). Vérifier la portée de chaque lien ; **tous les scénarios S07 sont NON EXÉCUTÉS** à ce stade.

## 9. Définition de terminé

1. Mandat couvrant chaque action technique et état des prérequis S06 documentés ; sinon action concernée BLOCKED.
2. Inventaire versions, sources, licences, dépendances et avis à jour ; body-parser traité **si réellement présent**, version résolue et correctif vérifiés ; composants absents justifiés N/A.
3. Tests exécutables écrits avant contrôles visés, échec attendu du comportement manquant observé en environnement valide, mêmes assertions rejouées ; cas négatifs et pannes classés correctement.
4. Scans et vérifications menés uniquement dans le périmètre autorisé ; preuves expurgées, écarts et limites consignés. Un résultat positif n'est pas une garantie de sécurité générale.
5. Protection technique de branche privée, revue indépendante et CI démontrées sur les moyens effectivement autorisés si ces objectifs sont applicables ; absence de plan, droits ou réviseur = BLOCKED/NON EXÉCUTÉ. Un repli local peut être remis comme résultat partiel, sans déclarer l'objectif complet.
6. Bilan et relais S08 documentent versions, résultats, écarts, coûts inconnus, autorisations et besoins de sauvegarde/reprise ; décision humaine enregistrée seulement si réellement obtenue.

## 10. Risques et réponses

| Risque | Réponse | Si non résolu |
|---|---|---|
| Aucun mandat ou résultat S06 | Préparation documentaire et demande des droits propres à S07. | Action technique BLOCKED. |
| Dépendance vulnérable ou obsolète | Identifier version transitive, avis, impact, correctif et retest. | Blocage ou décision habilitée selon criticité ; contrôle critique non supprimé. |
| Vrai secret dans fixture/log | Marqueur non fonctionnel, sortie expurgée, procédure d'incident si fuite réelle. | Suspendre et traiter, ne pas reproduire la valeur. |
| Code non fiable dans runner privilégié | Séparer identité, caches, secrets et artefacts ; permissions minimales. | Pas de promotion depuis chaîne non fiable. |
| Plan privé ou réviseur absent | Vérifier offre, droits et personne ; ne pas simuler une protection technique. | Porte de revue/branche BLOCKED. |
| Faux sentiment de sécurité | Indiquer couverture, versions, limites et tests réellement exécutés. | Aucune certification ni preuve globale. |

## 11. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Chaque restitution indique mandat, ressources et versions, scénarios, résultats, preuves expurgées, écarts, coûts et décisions. Ne pas lancer S08 automatiquement.

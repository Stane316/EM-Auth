# Sprint 06 — Cycle de vie, sessions et révocation des accès

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 05](../Sprint-05/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Ce dossier rédige le sprint, ses sous-sprints et leurs prompts. Il n'exécute ni code, désactivation, révocation, test, déploiement ou opération sur un système. La validation de la roadmap ne vaut ni approbation du cahier ni mandat général d'exécution.

## 1. Objectif

Après autorisation et établissement des prérequis, évaluer en **laboratoire synthétique** la création et la suspension d'identités fictives, le retrait de droits, la fin des sessions et le comportement des jetons sur les cibles de test. Mesurer le temps entre un ordre autorisé et le refus observé sur chaque cible, sans supposer une révocation instantanée ou globale.

Le sprint comprend également le rejeu de sessions/jetons fictifs, les scénarios de cache, panne et poste partagé, et une non-régression sur une **API de test réelle** utilisée dans le laboratoire autorisé. « Réelle » signifie composant effectivement exécuté en laboratoire : elle n'est pas une API cliente ou de production. La preuve porte seulement sur les cibles, sessions, répliques et fenêtres réellement observées ; elle ne démontre ni pilote ni conformité.

## 2. État initial et portes

| Élément | État connu | Traitement pour S06 |
|---|---|---|
| Roadmap | Validée ; S06 prévoit cycle synthétique, retrait et tests de rejeu. | Référence de planification, non mandat général. |
| S01–S05 | Dossiers détaillés rédigés ; exécution et clôture non attestées. | Chercher des résultats et preuves effectifs ; ne pas supposer qu'un banc, une intégration OIDC ou des tests MFA existent. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences candidates et critères à confirmer. |
| G1 | Cadre produit, ressources et stack avant construction cible. | Distinct du laboratoire fictif ; aucune levée implicite. |
| G2 | Autorisation de PoC synthétique. | Vérifier qu'elle couvre explicitement S06 : désactivation, rejeu de jetons fictifs, tests de panne, API, machine et opérateur. Sinon, demander extension avant action. |
| Cibles et moyens | Application cliente, API réelle de client, équipes, seuils, poste et budget non établis. | Ne travailler que sur cibles de laboratoire autorisées et jeux fictifs ; seuils réels à définir. |

Les conclusions P18 sont historiques ; l'approbation ultérieure de la roadmap ne démontre pas que les lacunes techniques et opérationnelles ont été levées. Un mandat S05 ne couvre S06 que si sa portée le prévoit.

## 3. Périmètre et exclusions

**Inclus après mandat :** création/désactivation de comptes fictifs, retrait de droits fictifs, observation de nouvelles connexions, sessions IdP/BFF/application, jetons d'accès et de renouvellement selon le profil ; vérification d'une API de test réellement exécutée ; mesures par cible, rejeu contrôlé, cache, panne et poste partagé ; essais test-first et preuves expurgées.

**Exclus :** désactivation d'un compte réel, accès ou attaque de système tiers, données personnelles réelles, tests de charge ou perturbations non autorisés, révocation garantie de toutes applications, accès hors ligne, pilote, production, achat, compte externe ou service public. L'enrôlement MFA et la récupération sont prévus en S05 ; S06 ne les déclare pas validés.

## 4. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 06.1 | [Mandat et prérequis](SS-06-1-MANDAT-PREREQUIS.md) | Portée G2, banc, cibles, droits et preuves antérieures à qualifier. | 4 h | 2 h | Sources accessibles ; mandat avant exécution. |
| 06.2 | [Contrat de retrait et mesure](SS-06-2-CONTRAT-MESURE.md) | Modèle identité/droits/sessions/jetons, cibles, seuils et protocole de mesure. | 4 h | 2 h | 06.1 ; analyse documentaire possible sans exécution. |
| 06.3 | [Tests d'abord et rejeu](SS-06-3-TEST-FIRST.md) | Tests exécutables avant comportement, résultats initiaux et distinction panne/refus. | 4 h | 2 h | Mandat, contrat et environnement valides. |
| 06.4 | [Essais synthétiques de révocation](SS-06-4-ESSAIS-SYNTHETIQUES.md) | Après autorisation, mettre en œuvre et mesurer sur IdP, BFF/application et API de test réels. | 4 h | 2 h | Préconditions, seuils de laboratoire et tests prêts. |
| 06.5 | [Bilan et relais S07](SS-06-5-BILAN-TRANSITION.md) | Preuves, écarts, limites et travaux de durcissement/CI à transmettre. | 4 h | 2 h | Résultats effectivement disponibles de 06.1–06.4. |
| **Total** | | **Sprint complet planifié** | **20 h** | **10 h** | **30 h**, soit **7,5 jours théoriques de 4 h**. |

Ventilation de la prévision S06 de la roadmap, non relevé d'heures ni devis. **Durée indicative : 2 à 3 semaines calendaires**, hors attentes, examens et indisponibilités. Revenir à un sous-sprint précédent lorsqu'une preuve ou un contrôle échoue. L'analyse documentaire peut avancer sans G2 ; écriture de code/tests, modification d'accès et exécution exigent le mandat couvrant chaque action.

## 5. Ressources et coûts

- Vérifier avec le propriétaire : poste, capacité, navigateurs, IdP, BFF/application, API de test, base, versions, stockage et réseau autorisés. La sandbox agent n'est pas le poste de l'étudiant.
- Prévoir au moins deux sessions ou contextes fictifs si le scénario l'exige, et l'ensemble des cibles/répliques incluses dans le test ; leur disponibilité ne doit pas être inventée. Un simulateur peut aider à reproduire une panne mais ne prouve pas le comportement d'une API réelle de test.
- Hypothèse de travail étudiant : 8–12 h actives/semaine à confirmer ; cours généralement 7–13 h, certains jours 2 h, samedi variable et dimanche libre par défaut. Les 20 h agent et 10 h humaines sont des charges distinctes estimées ; disponibilité et autonomie de l'agent ne sont pas garanties.
- **Aucune nouvelle dépense directe envisagée** si ressources locales existantes et autorisées. Matériel, énergie, connexion, temps humain et tarif éventuel de l'agent restent inconnus ; aucun achat ou compte externe implicite.
- Coût à évaluer : `20 h agent × tarif applicable + 10 h humain × taux retenu + dépenses autorisées + quote-part de charges`, selon heures effectivement constatées et sans double comptage.

## 6. Règles de cycle de vie et frontières

1. Une création, suspension ou modification de droits n'est prise en compte qu'après un ordre fictif autorisé, identifié et horodaté. La source de vérité, l'identité stable, le périmètre et le responsable restent à définir.
2. À la suspension : empêcher les nouvelles authentifications, traiter les sessions IdP et celles du BFF/application, empêcher les renouvellements concernés et vérifier chaque API ou ressource incluse. Une réponse HTTP positive ou une déconnexion IdP seule ne prouve pas la révocation globale.
3. Un jeton d'accès JWT autonome peut rester accepté par une API jusqu'à expiration ou jusqu'à application d'un contrôle d'état effectif. Définir le mécanisme choisi par cible (durée, introspection ou autre contrôle documenté), ses caches et sa borne d'exposition ; pas de promesse de révocation immédiate sans preuve.
4. Un retrait de rôle doit être évalué côté ressource avec session et jeton existants ; si l'autorisation ne peut être déterminée pour une action sensible, refuser et signaler. Les autorisations métier restent sous la responsabilité de l'application ou API.
5. Sur panne ou cible non observée, marquer **INCONNU**, alerter et réconcilier ; ne jamais déclarer une révocation globale. Les états des répliques, caches et sessions sont observés séparément lorsque ces composants existent dans le périmètre.
6. Sur poste partagé : fermer la session locale, protéger cache et données visibles, tester retour navigateur, inactivité et changement d'utilisateur ; ne pas annoncer que les autres sessions ou applications sont closes sans observation.

## 7. Protocole de mesure par cible

Définir à l'avance l'ordre de retrait autorisé **t0**, les cibles et sessions couvertes, les horloges, la cadence de tentatives et les seuils de laboratoire. Relever si observable : traitement source **t1**, effet IdP **t2**, dernière acceptation observée et premier refus stable **t3**, confirmation **t4**. Décrire la méthode de stabilité et la marge d'échantillonnage ; absence d'une dernière acceptation observée ne prouve pas son heure exacte.

Chaque cible incluse est testée séparément avec sessions et jetons fictifs appropriés. Documenter nœuds/répliques réellement disponibles, état du cache, `exp` et vérifications de l'API, ainsi que l'incertitude des horloges et du polling. Une cible indisponible ou non observée est **INCONNUE**. Le temps mesuré vaut uniquement pour la configuration et la fenêtre testées ; il ne garantit ni effet permanent ni comportement d'une autre réplique.

Les seuils de laboratoire servent au test si définis et autorisés ; ils ne constituent pas un SLO ou contrat réel. Seuil client ou métier inconnu : décision d'acceptation métier **INCONNUE**, même si le test de laboratoire passe. Ne pas inventer une durée maximale.

## 8. Test-first et preuves

Après mandat : définir puis écrire des tests exécutables avant le comportement ou la configuration à réaliser. Dans un environnement valide, constater et enregistrer au moins l'échec attendu du comportement nominal manquant, puis rejouer les **mêmes assertions** après réalisation. Une panne d'IdP, d'API, de base, de réseau ou d'horloge est une précondition **BLOCKED/INCONNUE**, non un rouge fonctionnel.

Écrire aussi les cas négatifs avant réalisation : certains refus sûrs peuvent déjà passer ; ne pas affaiblir le contrôle pour provoquer un rouge artificiel. Ne pas supprimer ou diminuer les assertions pour forcer PASS ; motiver et retracer toute correction légitime de test puis refaire la preuve. Distinguer test à double, simulation de panne et essai sur composants réellement exécutés ; le double ne remplace pas l'API réelle de test.

## 9. Scénarios candidats S06

| ID | Scénario | Critère attendu / limite |
|---|---|---|
| S06-T01 | Création et suspension d'un compte fictif mandatées | Seules les demandes autorisées sont traitées ; état de chaque opération tracé. |
| S06-T02 | Nouvelle connexion après suspension | Connexion refusée sur l'IdP de test après effet observé ; ne prouve pas fermeture des sessions existantes. |
| S06-T03 | Deux sessions et cibles après retrait | Rejeu contrôlé ; refus observé par session et cible ; tout élément non observé = INCONNU. |
| S06-T04 | Jeton d'accès encore valide, rôle retiré | Tester API réelle de laboratoire et caches ; mesurer la fenêtre résiduelle ; comparer au seul seuil préalablement défini. |
| S06-T05 | Jeton de renouvellement après suspension/retrait | Tester selon profil retenu ; refus ou autre résultat observé et documenté, sans extrapolation aux autres fournisseurs. |
| S06-T06 | Cible ou contrôle d'état indisponible | Action sensible refusée si l'état nécessaire est invérifiable ; cible non joignable = INCONNU, alerte et réconciliation. |
| S06-T07 | Déconnexion et poste partagé | Cookie rejoué refusé après fermeture locale ; retour navigateur et cache vérifiés ; les autres sessions sont examinées séparément. |
| S06-T08 | Réplicas, cache et événement retardé | Lorsque présents et autorisés, vérifier les cibles réellement disponibles ; conflit, réactivation ou retard tracé. |
| S06-T09 | Retrait pendant une action en cours | Observer le comportement avant/après l'ordre et selon la politique définie ; mesurer sans supposer une interruption instantanée. |
| S06-T10 | Non-régression API, logs et arrêt | Rejouer cas autorisé/non autorisé sur API réelle de laboratoire ; aucune valeur de cookie, code, jeton ou secret dans les preuves. |

Correspondances candidates : REQ-13-11/T13-11, 12/12, 13/13, 14/14, 18/18, 19/19, 21/21, 31/31 et 36/36 ; scénarios [STT P07](../../../EM-AUTH/02-SECURITY-RESEARCH/SESSION_REVOCATION_TESTS.md), [exigences P13](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md) et [traçabilité](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md). Vérifier chaque correspondance et sa portée ; un test S06 ne satisfait pas automatiquement toute une exigence. **Tous les scénarios de ce plan sont NON EXÉCUTÉS.**

## 10. Définition de terminé

1. G2 et autorisations S06 attestées pour chaque opération ; prérequis et cibles de laboratoire documentés, ou exécution technique BLOCKED.
2. Contrat de retrait, périmètre, état source, composants, cibles, politique de refus, horaires et seuils de laboratoire définis ; inconnues métier explicites.
3. Tests exécutables écrits avant le comportement concerné, échec attendu du nominal observé en environnement valide, puis mêmes assertions rejouées. Pannes et cas négatifs déjà passants classés correctement.
4. Rejeu, retrait, sessions, jetons et droits vérifiés sur les composants réels de laboratoire et leurs cibles observables ; cas à doubles et indisponibilités qualifiés séparément.
5. Mesures rapportées par cible avec cadence, horloge, limite d'observation et seuil associé ; aucune conclusion globale pour une cible inconnue et aucun SLO fictif.
6. Preuves expurgées, état de conservation/arrêt et écarts documentés ; bilan et relais S07 préparés. Une revue ou une autorisation n'est enregistrée que si réellement obtenue ; limitation critique = BLOCKED pour le résultat concerné.

## 11. Risques et réponses

| Risque | Réponse | Si non résolu |
|---|---|---|
| Mandat ou banc antérieur absent | Préparation documentaire, puis demander G2 pour S06. | Exécution technique BLOCKED. |
| Jeton autonome encore accepté | Mesurer fenêtre et contrôle par API ; définir seuil et stratégie par cible. | Pas de promesse de retrait immédiat. |
| Cible ou réplique non observable | Marquer INCONNU, alerter et prévoir réconciliation. | Pas de succès global. |
| Erreur d'horloge ou cadence trop lente | Consigner synchronisation, cadence et marge ; répéter sous mandat. | Mesure incertaine, pas PASS métier. |
| Confusion IdP/BFF/API | Vérifier séparément chaque session et chaque ressource. | Revocation non démontrée. |
| Atteinte à un système réel / fuite de jeton | Données fictives, limites réseau, preuves expurgées ; test/panne limité au mandat. | Arrêt et escalade ; aucune continuation non autorisée. |
| Réactivation ou cache obsolète | Tester événement retardé, retrait de rôle et répliques lorsqu'ils existent. | Risque résiduel documenté et correction avant conclusion. |

## 12. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. Toute restitution distingue mandat, périmètre, scénarios, versions, mesures, cibles non observées, résultats réels ou simulés, écarts et décisions. Ne pas lancer S07 automatiquement.

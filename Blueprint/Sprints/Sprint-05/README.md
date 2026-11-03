# Sprint 05 — MFA résistante au phishing, enrôlement et récupération

**Version :** 1.0 · **Statut :** plan détaillé proposé, non exécuté comme sprint · **Date :** 28 octobre 2026  
**Rédacteur du projet :** ANIAMBOSSOU Stane · **Destinataire :** M. EDOH Agnitè Maxim W. S.  
**Références :** [roadmap validée](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) · [Sprint 04](../Sprint-04/README.md) · [cahier proposé](../../Cahier-des-charges-modele.docx)

> Cette livraison décrit le sprint, ses sous-sprints et leurs prompts. Elle ne crée aucun code, compte, facteur, test, service ou banc. Une roadmap validée n'est ni une autorisation générale d'exécution ni une approbation du cahier.

## 1. Objectif

Après autorisation et vérification des prérequis, évaluer en **environnement synthétique** l'enrôlement d'un facteur WebAuthn, une authentification résistante au phishing adaptée aux privilèges et actions sensibles, l'expérience des utilisateurs et une récupération après perte fondée sur preuve indépendante et double contrôle.

Le sprint doit démontrer seulement les scénarios effectivement réalisés et leurs limites, sur identités et données fictives. Il ne constitue ni pilote, ni conformité, ni sécurité globale prouvée. S05 peut vérifier le refus d'un facteur retiré dans son périmètre de test ; le retrait des sessions et jetons sur toutes les cibles reste distinct et fait l'objet de S06.

## 2. État initial et portes

| Élément | État connu | Conséquence |
|---|---|---|
| Roadmap | Validée ; S05 concerne enrôlement, WebAuthn, double contrôle, UX et authentificateurs de test. | Référence de planification, pas mandat général. |
| S01–S04 | Dossiers rédigés ; exécution, preuves et clôtures non attestées. | Examiner les résultats réellement disponibles sans supposer qu'un banc, BFF ou test OIDC existe. |
| Cahier | [Version adaptée](../../Cahier-des-charges-modele.docx) soumise, non réputée approuvée. | Exigences et tests restent candidats. |
| G1 | Cadre produit, ressources et stack à approuver avant construction cible. | Distinct de l'étude et du laboratoire fictif ; pas de levée implicite. |
| G2 | Autorisation distincte de PoC synthétique. | Vérifier qu'elle couvre explicitement **S05**, les équipements, navigateurs, identités fictives, tests, opérateurs et actions de récupération ; sinon demander extension avant exécution. |
| Moyens | Appareils, authentificateurs, opérateurs, support et budget non confirmés. | Les recenser avec accord ; aucun achat, client, service externe ni deuxième opérateur réel présumé. |

La validation de la roadmap postérieure à P18 résout une condition documentaire ; elle ne démontre pas que les autres blocages historiques ont été levés. Une autorisation S03 ou S04 ne couvre S05 que si sa portée le prévoit.

## 3. Périmètre et exclusions

**Inclus après mandat :** politique de test pour privilèges/actions sensibles, enrôlement et vérification WebAuthn synthétiques, contrôle de l'origine et du RP ID, parcours de perte/récupération simulé avec rôles distincts, notification fictive, contrôle d'un facteur retiré et tests UX/accessibilité ciblés. Comparer appareils et authentificateurs disponibles sans les présumer possédés.

**Exclus :** utilisateurs ou données personnelles réels, phishing sur personnes réelles, achat d'authentificateur, service public, pilote, accès à des comptes clients, récupération opérationnelle réelle, révocation globale des sessions et jetons, certification NIST/WCAG ou conformité juridique, promesse d'accès hors ligne. Aucun affaiblissement silencieux de MFA ni secours non contrôlé.

## 4. Sous-sprints et charges

| Ordre | Sous-sprint | Résultat prévu | Agent estimé | Humain actif estimé | Dépendance |
|---|---|---|---:|---:|---|
| 05.1 | [Mandat et prérequis](SS-05-1-MANDAT-PREREQUIS.md) | Portée de G2, état S04, équipements et rôles fictifs à établir. | 3 h | 1 h | Sources disponibles ; mandat avant toute exécution. |
| 05.2 | [Politique MFA et récupération](SS-05-2-POLITIQUE-PARCOURS.md) | Parcours, assurance, vérifications, rôles et recours sans dégradation. | 3 h | 2 h | 05.1 ; analyse documentaire possible sans exécution. |
| 05.3 | [Tests d'abord et couverture](SS-05-3-TEST-FIRST.md) | Tests exécutables avant comportement/configuration, scénarios positifs et négatifs, preuve réel/virtuel. | 4 h | 2 h | Mandat, contrat et environnement de test valides. |
| 05.4 | [Essais synthétiques MFA et reprise](SS-05-4-ESSAIS-SYNTHETIQUES.md) | Après autorisation, configuration et essais WebAuthn, support et UX en laboratoire. | 5 h | 2 h | Tests de 05.3, appareils et opérateurs de test autorisés. |
| 05.5 | [Bilan et relais S06](SS-05-5-BILAN-TRANSITION.md) | Preuves, limites, écarts et conditions du retrait multi-cibles. | 3 h | 1 h | Résultats effectivement disponibles de 05.1–05.4. |
| **Total** | | **Sprint complet planifié** | **18 h** | **8 h** | **26 h**, soit **6,5 jours d'effort théorique à 4 h/jour**. |

Ventilation de la prévision S05 de la roadmap, non relevé d'heures ni devis. **Durée calendaire indicative : 2 à 3 semaines**, hors attente de matériel, de mandat ou de décision. Une étude documentaire peut commencer sans G2 ; toute configuration, écriture/exécution de code ou test exige les droits couvrant l'action.

## 5. Ressources, capacité et coûts

- Vérifier auprès du propriétaire, avant utilisation, poste, navigateurs, connectivité, environnement sécurisé, authentificateurs et droits. Un authentificateur logiciel/virtuel peut faciliter des scénarios automatisés, mais ne démontre pas à lui seul la compatibilité d'une clé physique ou d'un téléphone réel.
- Tester des équipements physiques **uniquement s'ils existent, sont disponibles et autorisés** ; leur absence est une limite documentée, non une preuve de compatibilité. Pas d'achat ou d'abonnement implicite.
- La séparation effective de deux opérateurs pour un processus de récupération réel doit être vérifiée avant pilote. Une simulation de rôles par un seul opérateur peut exercer une règle technique, mais ne démontre pas cette séparation humaine.
- Hypothèse étudiant : 8–12 h actives/semaine à confirmer, cours généralement 7–13 h, certains jours 2 h, samedi variable et dimanche non présumé travaillé. Les 18 h agent et 8 h humaines sont des catégories distinctes estimées ; l'agent dépend de sessions et de droits disponibles.
- **Aucune nouvelle dépense directe envisagée** si ressources existantes et autorisées. Coût du matériel, énergie, connexion, temps humain et tarif éventuel de l'agent inconnus. `18 h agent × tarif applicable + 8 h humain × taux retenu + dépenses autorisées + charges` doit être recalculé selon les heures constatées et sans double comptage.

## 6. Principes de sécurité et de récupération

- Pour privilèges et actions sensibles, exiger une authentification multifacteur résistante au phishing conforme à la politique qui sera approuvée. WebAuthn est la voie recommandée, sous réserve de vérifier **origine, RP ID, challenge et vérification utilisateur (UV) selon la politique et la configuration réelle**. Le simple nom « passkey » ou une authentification WebAuthn ne suffit pas à attester automatiquement un niveau d'assurance ; qualifier la méthode et les facteurs effectivement vérifiés.
- Une invitation, une liaison ou un ajout de facteur exige mandat, destinataire vérifié et session appropriée. Lien expiré/rejoué, identité ambiguë ou mauvaise personne : refus et escalade.
- Pour une récupération sensible, preuve indépendante et **deux personnes habilitées distinctes** ; un nouveau numéro ou canal proposé par le demandeur ne constitue pas, à lui seul, une preuve indépendante. Changement de cible/canal ou preuve insuffisante invalide ou suspend la demande.
- Retirer ou suspendre le facteur perdu selon la procédure, tracer et notifier par un canal adapté ; si notification impossible ou canal compromis, enregistrer et escalader. Vérifier séparément les sessions : retirer un facteur ne prouve pas la révocation de toutes les sessions ou copies d'une passkey synchronisée.
- Si l'utilisateur n'a pas de facteur compatible, si un opérateur ou une preuve manque, **refuser l'action sensible et proposer une assistance sûre** ; pas de bascule silencieuse vers OTP/SMS, désactivation générale de MFA ou contournement non approuvé. Un accès d'urgence, s'il existe, doit être distinct, fortement authentifié, surveillé et faire l'objet de sa propre procédure approuvée.
- Minimiser les journaux : aucun mot de passe, OTP, PIN, QR, jeton, secret de récupération, biométrie ou justificatif réel dans les preuves. L'accessibilité et l'aide humaine sont testées sans abaisser les contrôles critiques.

## 7. Test-first et niveaux de preuve

Après mandat : écrire des tests exécutables **avant le comportement ou la configuration** à réaliser. Dans un environnement valide, observer et documenter un échec attendu attribuable au comportement nominal manquant, puis rejouer les **mêmes assertions** après réalisation. Une panne de navigateur, d'authentificateur, de réseau ou d'IdP est une précondition BLOCKED/INCONNUE, pas un rouge fonctionnel.

Écrire également les cas négatifs en amont. Un refus sûr déjà en place peut les faire passer dès le début : ne pas affaiblir la protection ni une assertion pour créer artificiellement un rouge. Identifier séparément : test unitaire/double, navigateur réel avec authentificateur virtuel, navigateur avec **authentificateur physique réel autorisé**, et simulation de procédure humaine. Une simulation ou un authentificateur virtuel ne prouve pas la compatibilité de tous les appareils ni l'indépendance réelle d'opérateurs.

## 8. Scénarios candidats S05

| ID | Scénario | Résultat attendu / limite |
|---|---|---|
| S05-T01 | Enrôlement fictif autorisé | Facteur lié seulement au bon compte après vérifications ; preuve du navigateur et de l'authentificateur utilisés. |
| S05-T02 | Invitation expirée/rejouée ou mauvais destinataire | Aucun facteur lié ; refus tracé sans secret. |
| S05-T03 | WebAuthn et privilège/action sensible | Vérification conforme à la politique, y compris UV lorsque requise ; preuve résistante au phishing à qualifier, pas d'équivalence automatique. |
| S05-T04 | Origine/RP ID non conformes | Refus sur environnement fictif contrôlé ; caractériser navigateur, IdP et authentificateur réellement employés. |
| S05-T05 | Facteur absent ou incompatible | Action sensible refusée ; assistance/alternative forte approuvée, sans bascule silencieuse vers OTP. |
| S05-T06 | Usurpation et preuve dépendant d'un nouveau contact | Récupération refusée ou suspendue ; aucune liaison de facteur. |
| S05-T07 | Initiateur et approbateur identiques ou non habilités | Reprise sensible refusée ; simulation de rôles distincte de preuve humaine réelle. |
| S05-T08 | Perte légitime et notification impossible | Reprise uniquement après preuve et double contrôle ; échec de notification tracé et escaladé. |
| S05-T09 | Facteur retiré, passkey synchronisée ou second facteur | Credential retiré refusé par le service de test ; sessions existantes et copies chez un fournisseur restent à vérifier séparément. |
| S05-T10 | Poste partagé, clavier/lecteur ou connexion perturbée | Observer parcours et erreurs sans secret exposé ni suppression MFA ; accessibilité et seuils restent à qualifier. |

Traces candidates : REQ-13-04/T13-04, 05/05, 08/08, 09/09, 10/10, 20/20, 30/30 et 31/31 ; exercices [P06](../../../EM-AUTH/02-SECURITY-RESEARCH/IDENTITY_RECOVERY_EXERCISES.md), [évaluation P05](../../../EM-AUTH/02-SECURITY-RESEARCH/AUTHENTICATION_EVALUATION.md) et [exigences](../../../EM-AUTH/04-PRODUCT-SPECIFICATION/REQUIREMENTS.md). Vérifier la portée exacte : un scénario S05 ne suffit pas nécessairement à satisfaire toute une exigence. **Tous les scénarios de ce plan sont NON EXÉCUTÉS.**

## 9. Définition de terminé

1. Mandat G2 couvrant S05 et autorisations d'équipement, opérateur et tests documentés ; preuves S04 disponibles ou objectif technique BLOCKED.
2. Politique et parcours fictifs définis, avec UV et assurance selon profil, rôles distincts, récupération et notifications sans dégradation ; paramètres ouverts clairement indiqués.
3. Tests écrits avant code/configuration ; échec attendu du comportement nominal manquant observé en environnement valide puis mêmes assertions rejouées. Cas négatifs et pannes classés correctement.
4. Scénarios exécutés et qualifiés par type de preuve : vrai navigateur, authentificateur virtuel ou physique, IdP réel, double ou simulation humaine. Appareils ou opérateurs indisponibles = preuve non exécutée/limitation, pas PASS extrapolé.
5. Aucun secret, biométrie ni donnée réelle dans les preuves ; arrêt et conservation respectent le mandat. Cas critique non vérifié ou échoué = BLOCKED pour la conclusion concernée.
6. Bilan et relais S06 consignent les preuves, écarts, décisions et limites ; suppression d'un facteur ne vaut pas révocation de toutes les sessions. Validation humaine et autorisation ultérieure seulement si effectivement documentées.

## 10. Risques et décisions

| Risque | Réponse | Si non résolu |
|---|---|---|
| G2 ou prérequis S04 absents | Préparation documentaire seulement ; demander mandat spécifique. | Exécution S05 BLOCKED. |
| Faux sentiment de résistance au phishing | Vérifier origine/RP ID, UV et parcours réel avec preuve appropriée. | Aucun niveau d'assurance déclaré. |
| Fraude à la récupération | Preuve indépendante, rôles séparés et approbation. | Refus et escalade ; pas de reprise sensible. |
| Un seul opérateur disponible | Simulation de rôles pour test limitée ; prévoir deux personnes habilitées avant pilote. | Séparation humaine non démontrée, pilote bloqué sur ce point. |
| Pas de clé ou d'appareil physique | Virtualiser des tests autorisés et consigner les limites ; achat uniquement sous autorisation distincte. | Compatibilité physique NON EXÉCUTÉE. |
| Perte de facteur / copie synchronisée | Retrait côté service ; sessions et copies évaluées séparément. | Aucune affirmation de révocation globale ni d'effacement du fournisseur. |
| Assistance inaccessible ou réseau instable | Tester parcours et alternatives sans abaisser la sécurité. | Réserve UX et opérationnelle ; aucun accès hors ligne promis. |

## 11. Restitution

Les cinq fiches et les [prompts](PROMPTS-SOUS-SPRINTS.md) décrivent des travaux futurs. À chaque étape : version, mandat, scénarios, appareils/opérateurs réellement utilisés, preuves expurgées, écarts, limites, décisions et transfert. Ne pas lancer S06 automatiquement.

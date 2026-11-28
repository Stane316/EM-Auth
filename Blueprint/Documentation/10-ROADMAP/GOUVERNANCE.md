# Registres et portes de décision
[Accueil](README.md) · la roadmap est approuvée comme guide indicatif; cela n'approuve pas automatiquement les hypothèses ni les décisions D01–D10 ci-dessous. Statuts courants des portes consignés à la fin du document.

## Hypothèses distinctes des faits
| ID | Hypothèse à vérifier | Conséquence si fausse |
|---|---|---|
| H01 | Une organisation et une application web compatibles OIDC pourront être identifiées | Intégration et durée à réviser ; aucune organisation supposée existante. |
| H02 | Disponibilité projet compatible 8–12 h actives étudiant/semaine, variable | Calendrier glisse, pauses et périodes d'examens à ajouter. |
| H03 | Un deuxième opérateur indépendant est disponible pour récupération et revue | Pilotage réel interdit tant que la procédure n'est pas réaliste et sûre. |
| H04 | Passkeys/WebAuthn utilisables par groupes cibles | Essais de compatibilité nécessaires ; secours sûr à arbitrer, ne pas dégrader. |
| H05 | Hébergement et région autorisés après analyse | Autre topologie/coût/délais. |
| H06 | Agent et outils peuvent exécuter travail synthétique après autorisation | Heures reportées sur personne, rythme à recalculer ; agent non autonome entre sessions. |

## Décisions proposées et questions bloquantes
| ID | Proposition ou question | Décideur / moment | Statut |
|---|---|---|---|
| D01 | Périmètre B : une organisation, une application, fictive avant pilote | Directeur avant sprint cible | PROPOSÉ |
| D02 | Stack Keycloak + PostgreSQL + Node/Express + React | Directeur/équipe, avant implémentation ; versions validées juste avant usage | PROPOSÉ |
| D03 | Modèle éditorial reçu (preuve historique S01-REV-02); roadmap approuvée comme guide indicatif par confirmation du responsable. Toute révision du cahier reste distincte. | Responsable de projet; approbation de la roadmap déjà confirmée, date d'origine inconnue | **RÉSOLU pour G0 documentaire**; ne vaut pas approbation P12/P13 ou autorisation de construction |
| D04 | Client pilote, application, responsable et autorisation écrite ? | Directeur et organisation | BLOQUANT pour données réelles et pilote ; aucune hypothèse |
| D05 | Domaines, hébergement, région, budget, exploitation et contrats ? | Directeur | BLOQUANT pour dépenses et exposition |
| D06 | Propriétaire des données, finalités, durées, destinataires, transferts et obligations sectorielles ? | Responsable traitement + conseil local / APDP si nécessaire | BLOQUANT avant traitement réel |
| D07 | Qui assure support, double contrôle, incidents, reprise et revue indépendante ? | Directeur | BLOQUANT avant pilote |
| D08 | Quel niveau d'assurance, seuil d'acceptation, RPO/RTO/SLO, appareils supportés et exigences accessibilité ? | Directeur + organisation | Non chiffré ; nécessaire avant validation opérationnelle |
| D09 | Quelles heures disponibles et matériel utilisateur ? | Étudiant | Réviser faisabilité et planning |
| D10 | Politique de sauvegarde, restauration et export, prix fournisseur, facturation et seuils ? | Exploitant + directeur | Avant exploitation/commercialisation |

## Principaux risques et réponses
| ID | Risque / vraisemblance-impact non quantifiés | Réponse / condition de sortie |
|---|---|---|
| R01 | Confondre roadmap et autorisation | Validation explicite ; gel du code, comptes, contrats et dépenses. |
| R02 | Enrôlement ou récupération frauduleux | Authentifier hors bande, double contrôle, tests attaques, support réel. |
| R03 | Phishing / AiTM | WebAuthn pour privilégiés et sensible, pas de contournement automatique. |
| R04 | Tokens et autorisations conservés après désactivation | Tests sur API et application, limite d'exposition mesurée, runbook. |
| R05 | Perte DB ou clés, indisponibilité | Copies hors machine chiffrées, restauration isolée et RPO/RTO prouvés. |
| R06 | Budget ou transfert international non validé | Devis total, revue juridique locale et décision avant traitement. |
| R07 | Vieillissement ou CVE supply chain | Épingler et surveiller, traiter body-parser et avis Keycloak, contrôles CI. |
| R08 | Appareils partagés, perte de réseau, accessibilité | Tester les parcours, messages et reprise ; aucune garantie offline. |
| R09 | Charge étudiant, examens, unique opérateur | 2–3 semaines/sprint, pauses, pas de disponibilité 24/7 implicite, équipe à confirmer. |
| R10 | Faux sentiment de sécurité ou de conformité | État « non testé » jusqu'aux preuves, audit externe, avis juridique et décisions. |
| R11 | Documentation contradictoire ou supprimée | Audit et conservation stricte ; revalider signification des identifiants. |
| R12 | Extension multi-client prématurée | Isolation et analyse juridique, tests négatifs et design distinct avant ajout. |

## Portes transversales
G0 roadmap approuvée + modèle du futur cahier fourni ; G1 cadre produit, ressources et version de stack approuvés ; G2 PoC synthétique autorisée ; G3 pilote : client et finalités réels autorisés, sécurité testée et gouvernance prête ; G4 exploitation : restauration, support et engagements mesurés validés ; G5 commercialisation : offre, prix, contrat, assurance/support et règles locales revus. G0 ne vaut pas autorisation générale des portes suivantes. Une phase documentaire peut avancer sans client, mais un obstacle n'est jamais transformé en « PASS ».

## État des portes — rapprochement Phase B

| Porte | Statut courant | Portée et preuve retenues | Ce qui reste hors de cette porte |
|---|---|---|---|
| **G0 — condition documentaire** | **SATISFAITE pour la portée documentaire** | Roadmap approuvée comme guide indicatif par confirmation du responsable de projet dans la mission courante; modèle éditorial indiqué comme reçu dans S01-REV-02 et SS-01.1. La copie du modèle lui-même n'est pas dans le dépôt. | J0 (« feu vert » de démarrage) n'est pas automatiquement obtenu; G1–G5, P12/P13, budget et réalisation ne sont pas approuvés par implication. |
| **G1 — cadre produit, ressources, stack** | **NON FRANCHIE pour la construction cible** | S02.4 laisse en attente le cas réel/application/propriétaire, les ressources, la version exacte de la stack et plusieurs choix. Le scénario B est un cadre de travail synthétique, pas un cas client qualifié. | Ne bloque pas la documentation, la recherche ou les travaux locaux de laboratoire explicitement autorisés; bloque la construction de la cible réelle tant que les conditions manquent. |
| **G2 — PoC synthétique** | **FRANCHIE pour le périmètre du banc S03** | DEC-07 (décision du 04-11-2026, consignée dans `Blueprint/Audit-reprise/04-DOSSIER-DECISIONS-RECOMMANDATIONS.md`) rapporte le feu vert explicite pour Keycloak/PostgreSQL fictifs, isolés, à 0 €; S03.4 rapporte démarrage, vérifications et arrêt non destructif; la mission courante confirme que le banc a fonctionné sur poste. | N'autorise ni pilote, ni données réelles, ni dépense, ni exposition publique, ni panne provoquée; ne constitue pas un mandat global pour les actions suspendre/révoquer/rejouer de S06. Toute extension hors PoC locale nécessite son propre périmètre et son autorisation. |
| **G3–G5** | **NON FRANCHIES / NON ÉTABLIES** | Aucun client/pilote, exploitation ou offre commerciale n'est établi par les preuves consultées. | Aucun usage réel, exploitation ou commercialisation n'en découle. |

**Règle de lecture :** les mentions S02 « G1/G2 non franchies » décrivent l'état à la clôture de S02. G2 a ensuite été acquise pour le banc S03; G1 demeure distincte et ouverte pour la construction cible. Les rapports historiques conservent leur état à la date/étape qu'ils décrivent.


### Instruction de progression (2026-11-03)

Le porteur approuve la roadmap comme guide indicatif et autorise l'avancement de construction par sprint, en commençant par achever S06 puis S07 selon sa déclaration. Cette autorisation de progression ne change pas le statut **G1 non franchie pour la cible réelle** : le profil de client/application, les ressources/opérateur et l'adéquation de la pile de production restent à étudier en Phase 3 et dans les points des sprints. Elle n'autorise pas pilote, traitement réel, accès externe ou déploiement en production. La recherche des points ouverts doit continuer au lieu d'arrêter le travail.

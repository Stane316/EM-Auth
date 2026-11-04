# S04.1 — Fiche de mandat et de préconditions (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-04-1-MANDAT-PREREQUIS](../SS-04-1-MANDAT-PREREQUIS.md) · **Sprint :** [Sprint-04](../README.md)
**Statut : DOCUMENTAIRE RENDU — exécution technique S04 marquée BLOCKED** (portée du mandat à confirmer explicitement ; CI à activer sous autorisation). Aucun code, configuration, conteneur ou workflow CI n'est créé/exécuté par ce livrable.

> **Méthode (fiche 04.1) :** vérifier l'autorisation S04 et les preuves effectives du banc, **sans supposer** que S03 est exécuté ni que G1/G2 couvrent S04. Une autorisation S03 ne couvre S04 que si sa portée le prévoit. Chaque condition est justifiée ou marquée **INCONNUE/BLOCKED** ; aucune preuve ni autorisation inventée.

---

## 1. Activité 1 — Décisions G2 documentées et portée pour S04

**Décision G2 trouvée (source effective) :** [Dossier de décisions](../../../Audit-reprise/04-DOSSIER-DECISIONS-RECOMMANDATIONS.md), **DEC-07 / G2**, datée du **04-11-2026**, auteur habilité **ANIAMBOSSOU Stane** :
> « je t'autorise le banc synthétique pour la porte G2… feu vert pour lancer Keycloak, Postgres fictif une fois la machine prête » → **G2 FRANCHIE**, portée = **« Banc synthétique borné (fictif, isolé, 0 €) »**.

**Analyse de portée :** cette autorisation couvre explicitement le **banc** (Keycloak + PostgreSQL fictifs) = périmètre **S03**. Elle **ne mentionne pas explicitement** le développement applicatif S04 (BFF, application fictive, client OIDC, code). Le README Sprint-04 le rappelle : *« Une autorisation de S03, si elle existe, ne couvre S04 que si sa portée le prévoit. »*

**Nouvelle instruction utilisateur (ce jour, 04-11) :** « mettons en place la CI, tu as mon feu vert pour passer au sprint 4 » + Prompt 04.1. C'est un **signal d'autorisation nouveau pour S04**, enregistré comme décision candidate (auteur ANIAMBOSSOU Stane, 04-11, source : message chat). **Mais** le Prompt 04.1 exige de vérifier que la portée couvre **explicitement** S04 (machine, opérateur, code, réseau, données fictives, conservation, arrêt) — un « feu vert » général ne vaut pas présomption.

**Conclusion activité 1 :** G2 banc = **acquise (S03)**. Portée S04 = **à confirmer explicitement** (voir questions bloquantes §7). **Exécution technique S04 : BLOCKED** tant que la portée n'est pas confirmée.

## 2. Activité 2 — Preuves effectives de S03 (vérifiées, pas supposées)

Le plan S04 (rédigé le **28 oct.**) présumait S03 non exécuté. **Des preuves effectives existent depuis** (produites le 04-11, postérieures au plan) :

| Preuve S03 | État effectif | Référence |
|---|---|---|
| Versions + avis | KC 26.8.1 · PG 18.6 · Node 24.22.2, digests confirmés 2× | [Matrice S03.2](../../Sprint-03/Livrables/S03-2-MATRICE-VERSIONS-DEPENDANCES.md) |
| IdP + base réels | Banc démarré sur le poste : PG `healthy`, KC `started`, ~2 h stables | [Preuve démarrage poste](../../Sprint-03/Livrables/S03-4-PREUVE-DEMARRAGE-POSTE.txt) |
| Préconditions / tests | 17 tests test-first (16 V / 1 B sandbox ; T-10 vert déclaré poste) | [Bilan S03.4](../../Sprint-03/Livrables/S03-4-BILAN-BANC-SYNTHETIQUE.md) |
| Contrôle réseau | Exposition `127.0.0.1` constatée (colonne PORTS), pas de public | idem |
| Données fictives | Fixtures `synthetic:true`, domaines réservés, 0 secret réel | idem |
| Conservation / arrêt | Volume `emauth_bench_pgdata` conservé ; `down` non destructif vérifié | idem |
| Bilan S03 | Rendu, décision de clôture avec réserves présentée | [Bilan S03.5](../../Sprint-03/Livrables/S03-5-BILAN-SPRINT-03.md) |

**Réserves S03 reportées :** CI **NON EXÉCUTÉE/BLOQUÉE**, protections **INCONNU** (403) ; capture T-10 **à archiver** (déclaration utilisateur) ; occupation RAM/CPU précise non mesurée. **S01/S02 : exécution non attestée** (dossiers rédigés, pas de preuve d'exécution) — ne pas les réputer exécutés.

**Conclusion activité 2 :** le banc S03 est **effectivement documenté et opérationnel** (preuves ci-dessus). Il peut servir de socle à S04 **sous réserve du mandat S04**. L'absence de capture T-10 n'est pas un échec produit mais une preuve partielle à compléter.

## 3. Activité 3 — Machine, contexte navigateur, réseau, client et comptes fictifs

| Élément | État | Détail / inconnue |
|---|---|---|
| Machine | **Qualifiée (S03)** | Poste utilisateur : Docker 29.8.0 + Compose v2, Node 24, RAM 6,76 GiB libres, disque 18,24 Go (PROC-111352) |
| Contexte sécurisé navigateur | **INCONNU (à définir)** | OIDC + cookies `Secure` exigent un contexte sécurisé ; `http://localhost` est traité comme sécurisé par les navigateurs, mais le profil exact (localhost vs HTTPS local) est à décider en 04.2 |
| Connectivité locale / ports | **Partiellement connu** | KC `127.0.0.1:8080`, PG banc `127.0.0.1:5433` ; le port du BFF/app fictive est **à définir** (04.2) |
| Client + application fictifs | **À créer (sous mandat)** | BFF Node/Express + app synthétique ; aucun client/application réel |
| Comptes + secrets de test | **Fictifs, hors dépôt** | `bench/.env` (KC admin, PG) ; comptes OIDC fictifs à créer dans Keycloak (04.4) |
| Service externe / achat | **Aucun (interdit sans mandat)** | 0 €, pas de compte externe, pas d'exposition publique |

## 4. Activité 4 — Portée de chaque permission (à confirmer pour S04)

| Permission | Couverte par G2 banc (S03) ? | Requise pour S04 | Statut |
|---|---|---|---|
| Écriture/exécution code + tests applicatifs (BFF/app) | Non explicite | Oui | **À confirmer** |
| Configuration client OIDC fictif dans Keycloak | Non explicite | Oui | **À confirmer** |
| Installation dépendances (Express, jose, connect-pg-simple) | Non explicite | Oui | **À confirmer** |
| Réseau local (ports BFF/app) | Banc oui ; app à définir | Oui | **À confirmer (port)** |
| Journalisation + preuves expurgées | Oui (cadre S03) | Oui | Cadre acquis |
| Conservation + arrêt non destructif | Oui (cadre S03) | Oui | Cadre acquis |
| Création/activation workflow CI | Non | Oui (directive utilisateur) | **À confirmer + vérifier Actions** |
| Suppression données/volume | **Non (hors mandat)** | Non | Interdit sauf autorisation explicite |

## 5. Activité 5 — G1 vs G2 + questions bloquantes

- **G2 (laboratoire synthétique) :** acquise pour le banc ; **extension S04 à confirmer**. S04 reste un **laboratoire synthétique**, pas la construction cible.
- **G1 (construction cible) :** **distincte, non requise** pour le labo S04 ; ne pas assimiler S04 à l'implémentation cible. Statut G1 séparé.
- **Conception documentaire (04.2 contrat OIDC + menaces) :** possible **sans exécution** (étude documentaire n'exige pas G2). Je peux la préparer dès maintenant si demandé.

## 6. Prérequis CI (directive utilisateur « mettons en place la CI »)

- **État actuel :** CI **NON EXÉCUTÉE/BLOQUÉE** (aucun workflow ; permissions/protections **INCONNUES**, 403 intégration en S03.3).
- **Faisabilité recherchée :** GitHub Actions Free plan, dépôt privé = **2 000 min Linux/mois + 500 Mo** (0 € dans le quota) ; runners Linux avec Docker préinstallé. Largement suffisant pour la suite de tests du banc.
- **Étude + projet de workflow + guide d'activation :** livrable dédié [S04-1-CI-ETUDE-PROJET.md](S04-1-CI-ETUDE-PROJET.md). **Activation BLOCKED** : nécessite (a) vérification par l'utilisateur que Actions est disponible/activé sur le dépôt, (b) autorisation de créer le workflow.

## 7. Questions bloquantes (avec ma recommandation — directive n°4)

**Q1 — Portée du mandat S04 (BLOQUANT pour l'exécution technique).** Le « feu vert sprint 4 » couvre-t-il explicitement : écriture/exécution du code BFF + app fictive, configuration du client OIDC fictif, installation des dépendances (Express/jose/connect-pg-simple), réseau local (port du BFF), le tout **100 % fictif, isolé, 0 €, arrêt non destructif** ?
> **Ma recommandation : OUI, approuver cette portée synthétique S04** (cohérente avec le cadre du labo, sans donnée ni service réel). Répondez « je confirme la portée S04 synthétique » (ou ajustez). Tant que ce n'est pas confirmé, **exécution BLOCKED**.

**Q2 — CI (BLOQUANT pour l'activation).** Confirmez-vous la création du workflow CI (projet fourni) et pouvez-vous vérifier que **GitHub Actions est activé** sur le dépôt (Settings → Actions → General) ? Le plan Free privé inclut 2 000 min/mois (0 €).
> **Ma recommandation : activer la CI Phase 1** (tests de config/logique, sans secret ni Docker, valeur immédiate), puis Phase 2 optionnelle (banc réel + secrets de test). Guide pas-à-pas dans le livrable CI.

**Q3 — Contexte sécurisé navigateur (à traiter en 04.2, non bloquant pour la conception).** `http://localhost` (contexte sécurisé navigateur) vs HTTPS local avec certificat de test ?
> **Ma recommandation : `http://localhost`** pour le labo (simple, contexte sécurisé reconnu par les navigateurs, pas de certificat à gérer) ; documenter que ce choix est labo uniquement.

**Q4 — Capture T-10 (preuve partielle S03, non bloquant S04).** Pouvez-vous archiver la capture T-10 verte (commande fournie au bilan S03.4) ?
> **Ma recommandation : oui**, pour compléter la preuve de disponibilité (déjà déclarée verte).

## 8. Synthèse des préconditions (justifiée / INCONNUE / BLOCKED)

| Précondition | Statut |
|---|---|
| Banc synthétique réel opérationnel (S03) | ✅ Justifié (preuves effectives) |
| Versions validées + digests | ✅ Justifié |
| Données fictives + secrets hors dépôt | ✅ Justifié (cadre) |
| Machine qualifiée | ✅ Justifié (PROC-111352) |
| **Portée mandat S04 (code/config/app)** | ⛔ **BLOCKED — à confirmer (Q1)** |
| **CI disponible/activée + autorisation workflow** | ⛔ **BLOCKED — à vérifier/confirmer (Q2)** |
| Contexte sécurisé navigateur | ❓ INCONNU — à définir (04.2, Q3) |
| Port du BFF/app fictive | ❓ INCONNU — à définir (04.2) |
| Capture T-10 archivée | ❓ Preuve partielle (Q4) |
| G1 construction cible | Non requise pour le labo ; statut séparé |

## 9. Contrôles réellement exécutés, limites, risques

**Contrôles exécutés (ce livrable) :** lecture README Sprint-04 + fiche SS-04-1 ; recherche des décisions G2 documentées (DEC-07) ; vérification des preuves S03 effectives (Livrables S03) ; rejeu suite sandbox (**17 tests, 16 V / 0 R / 1 B**) ; recherche faits CI (Free plan). **Aucun code/config/conteneur/workflow créé ou exécuté.**

**Limites :** sandbox ≠ poste (Node 22 vs 24, Docker absent) ; portée S04 non confirmée ; CI/protections INCONNUES (403) ; capture T-10 non archivée ; contexte navigateur/port BFF à définir.

**Risques :** assimiler le « feu vert » général à une portée explicite (réponse : Q1, BLOCKED) ; activer la CI sans vérifier Actions (réponse : Q2, guide) ; exporter un assouplissement labo vers la production (réponse : documenter labo uniquement) ; toucher données/service réels (réponse : fictif strict, interdit).

## 10. Transmission à 04.2

Relais vers [SS-04-2-CONTRAT-OIDC](../SS-04-2-CONTRAT-OIDC.md) : **étude documentaire possible sans exécution** (contrat OIDC, frontières, paramètres, menaces, responsabilités). Je peux la préparer sur demande, indépendamment de la levée du BLOCKED technique. Les éléments techniques (code, config, CI) restent BLOCKED jusqu'aux confirmations Q1/Q2.

---

## Addendum — Confirmations Q1–Q4 (04-11-2026, utilisateur)

> L'analyse d'origine ci-dessus est préservée. Cet addendum acte les confirmations reçues de l'utilisateur (message du 04-11 : « je confirme le Q1, le Q2 ainsi que le Q3 et le Q4 »).

| Question | Confirmation | Effet |
|---|---|---|
| **Q1 — Portée S04 synthétique** | **CONFIRMÉE** | Écriture/exécution code BFF + app fictive, client OIDC fictif, installation Express/jose/connect-pg-simple, réseau local — 100 % fictif, isolé, 0 €, arrêt non destructif. **Le BLOCKED « portée » est levé.** |
| **Q2 — CI** | **CONFIRMÉE** | Création du workflow CI Phase 1 autorisée → `.github/workflows/ci.yml` créé (voir journal S04). Vérification Actions activation à la charge de l'utilisateur (guide fourni). |
| **Q3 — Contexte navigateur** | **CONFIRMÉ** | `http://localhost` (contexte sécurisé labo) retenu pour le contrat OIDC (04.2). |
| **Q4 — Capture T-10** | **CONFIRMÉE** | L'utilisateur archivera la capture T-10 verte (fichier à transmettre pour preuve complète). |

**Conséquence :** la portée S04 synthétique est **autorisée**. Les unités techniques (04.3 tests-first, 04.4 intégration) peuvent être engagées **sur feu vert distinct par unité** (checkpoint). 04.2 (documentaire) rendu dans la foulée. **Aucune extension hors périmètre synthétique** ; G1 construction cible toujours distincte.

## Checkpoint

**04.1 documentaire rendu + confirmations Q1–Q4 actées.** Portée S04 synthétique autorisée ; CI Phase 1 créée. **Arrêt après chaque unité** ; les unités techniques suivantes attendent un feu vert distinct.

## Note export — liens hors `Blueprint`

Ce livrable référence le harness `bench/` (racine, hors `Blueprint`) et la [roadmap](../../../EM-AUTH/10-ROADMAP/ROADMAP.md) / [gouvernance](../../../EM-AUTH/10-ROADMAP/GOUVERNANCE.md) (`EM-AUTH/10-ROADMAP/`, **hors `Blueprint`, absences volontaires signalées**, non corrigées). Liens internes (fiches Sprint-03/04, livrables, preuves) dans `Blueprint`, relatifs. Aucun identifiant ni secret publié.

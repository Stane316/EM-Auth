# S03.2 — Matrice des versions, dépendances, licences et avis de sécurité (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Sous-sprint :** [SS-03-2-VERSIONS-DEPENDANCES](../SS-03-2-VERSIONS-DEPENDANCES.md) · **Sprint :** [Sprint-03](../README.md) · **Amont :** [fiche de mandat S03.1](S03-1-FICHE-MANDAT-FAISABILITE.md)
**Statut :** préparation documentaire soumise au checkpoint. **Aucune installation, aucun téléchargement, aucun pull d'image exécuté.** Les documents existants sont préservés ; ce livrable est dans `Livrables/`.

> **Mandat reçu pour ce sous-sprint (message utilisateur du 04-11) :** « feu vert pour S03.2 (versions exactes + digests + licences + avis de sécurité, **documentaire, sans rien télécharger**) ». Périmètre technique S03.1 validé (port PostgreSQL du banc **5433**, arrêt **non destructif**).
> **Conséquence :** les versions, licences, compatibilités et avis sont recherchés et consignés depuis les sources officielles ; les **digests d'images ne sont PAS résolus ici** (cela exige un accès registre = téléchargement, réservé à l'exécution S03.4). Ils sont marqués **INCONNU** avec la procédure exacte.

---

## 1. Matrice des composants strictement requis pour le banc S03

Périmètre : Keycloak + PostgreSQL **réels** en conteneurs, orchestration Compose, et le harness de vérification minimal. Conformément à la fiche, **aucune bibliothèque utile seulement à une étape ultérieure n'est imposée dès S03** (Express/body-parser, Testcontainers, Faker… sont différés, voir §6).

| Composant | Rôle dans S03 | Version exacte proposée | Source officielle | Support | Licence | Digest / empreinte | Avis de sécurité | Décision |
|---|---|---|---|---|---|---|---|---|
| **Keycloak** | Composant d'identité réel (conteneur) | **26.8.1** | [keycloak.org/downloads](https://www.keycloak.org/downloads) · image `quay.io/keycloak/keycloak:26.8.1` | 26.8.x = seule ligne recevant encore des correctifs | **Apache 2.0** | **INCONNU** → à résoudre à l'exécution (§5) | 26.8.1 = patch de sécurité du 13-10-2026 (§3) | **Recommandé** (famille attestée DEC-02) |
| **PostgreSQL** | Composant de stockage réel (conteneur) | **18.6** | [postgresql.org](https://www.postgresql.org/about/news/postgresql-186-1711-1615-1519-1424-and-19-beta-3-released-3365/) · image `postgres:18.6` | 18.x supporté jusqu'à ~11-2030 | **PostgreSQL License** (permissive, gratuit) | **INCONNU** → à résoudre à l'exécution (§5) | 18.6 = dernière mineure (13-08-2026), corrective (§3) | **Recommandé** (famille 18.x attestée DEC-02) |
| **Docker Engine + Compose** | Orchestration du banc | Engine **29.8.0** / Compose **v2** (déjà mesurés sur le poste) | [docker.com](https://www.docker.com/) | — | Engine **Apache 2.0** ; Desktop **gratuit usage personnel/éducation** (§4) | n/a (déjà installé) | — | **Acquis** (rapport ENV-CHECK 10:56) |
| **Node.js** | Harness de tests / vérification (S03.3) | **24.22.2** recommandé (poste actuel : 24.14.0) | [nodejs.org](https://nodejs.org/) | 24 = Maintenance LTS jusqu'au 30-04-2028 | **MIT** | n/a (binaire, pas image) | Brotli CVE-2026-111497 → dernier patch (§3) | **Recommandé** (upgrade patch non bloquant) |
| **Test runner** | Exécution des tests S03.3 | **`node:test`** (intégré à Node 24) | [nodejs.org/api/test.html](https://nodejs.org/api/test.html) | inclus dans Node 24 | **MIT** | n/a | — | **Recommandé** (zéro dépendance ajoutée) |

**Choix du test runner :** `node:test` (module de test intégré à Node) est proposé pour S03 car il n'ajoute **aucune dépendance** au banc — il respecte la règle « ne pas imposer dès S03 une bibliothèque utile seulement plus tard ». Un framework tiers (Jest, Vitest…) serait une dépendance supplémentaire non nécessaire à ce stade.

---

## 2. Compatibilité vérifiée (Keycloak / PostgreSQL / Java / Node)

- **Keycloak 26.8.1 ↔ PostgreSQL 18.x : COMPATIBLE, officiellement supporté.** La page [Supported Configurations](https://www.keycloak.org/server/supported-configurations) liste PostgreSQL **18.x, 17.x, 16.x, 15.x, 14.x** ; la page [Configuring the database](https://www.keycloak.org/server/db) indique PostgreSQL **18 comme version testée**. Le choix 18.6 est donc dans la fenêtre supportée.
- **Java embarqué dans l'image Keycloak : OpenJDK 21.** La page officielle précise : « Keycloak provides official container image that is using **OpenJDK 21** ». Les JDK supportés sont 17/21/25, mais **l'image conteneur embarque OpenJDK 21**. **Conséquence : aucune installation Java sur le poste n'est requise pour le banc conteneurisé** ; le Temurin 25 déjà présent sur le poste est sans effet sur le conteneur (il embarque son propre runtime).
- **Image officielle Keycloak :** `quay.io/keycloak/keycloak`. Le guide officiel [Docker](https://www.keycloak.org/getting-started/getting-started-docker) montre le démarrage local `docker run -p 127.0.0.1:8080:8080 … quay.io/keycloak/keycloak:26.8.1 start-dev` — **conforme au périmètre validé** (liaison locale `127.0.0.1`, port 8080).
- **Node 24 :** famille LTS attestée (DEC-02). Le poste a 24.14.0 ; le dernier patch 24.x est **24.22.2** (27-10-2026). Rester sur 24.x (la V3 spécifie Node 24 ; Node 26 est Active LTS mais hors périmètre V3). Upgrade 24.14.0 → 24.22.2 = même famille, non bloquant, recommandé pour les correctifs.

---

## 3. Registre des avis de sécurité (au 04-11-2026)

| Avis | Composant | Sévérité | Versions affectées / corrigées | Applicabilité au banc S03 | Traitement |
|---|---|---|---|---|---|
| **Keycloak 26.8.1** (13-10-2026) | Keycloak | Patch de sécurité | 26.8.1 corrige des CVE (analyse : ~19, majoritairement medium/low dans Keycloak + 1 high dans une dépendance jackson-databind) ; 26.8.x = seule ligne supportée | **Applicable** : on épingle précisément 26.8.1 (la version corrigée) | Pin 26.8.1 ; revalider l'avis au pull (S03.4) |
| **PostgreSQL 18.6** (13-08-2026) | PostgreSQL | Mineure corrective | Dernière mineure 18.x ; les mineures 2026 ont corrigé des CVE sur les lignes supportées | **Applicable** : on épingle 18.6 (dernière corrective) | Pin 18.6 ; revalider au pull |
| **CVE-2026-111181 / GHSA-27r3-jxmh-p828** (28-10-2026) | **body-parser** | **High (CVSS 7.5)** — DoS par une seule requête compressée | Affectés : `< 1.20.9` et `>= 2.0.0 < 2.4.0` ; corrigés : **1.20.9** (Express 4) / **2.4.0** (Express 5) | **NON applicable en S03** : body-parser n'est pas un composant du banc (couche applicative S04+). **Aucun composant installé n'est déclaré vulnérable.** | Consigné pour S04 : si Express/body-parser est introduit, exiger ≥ 1.20.9 / ≥ 2.4.0 ; Express 4.16–4.21.2 épinglent un ancien body-parser → viser Express ≥ 4.22.3 |
| **CVE-2026-113872** (10-2026) | multer | High | Voir avis Express | **NON applicable** : multer non requis au banc | Consigné, non utilisé |
| **CVE-2026-111497** (Brotli, Node.js) | Node.js (déchiffreur Brotli intégré) | — | Corrigé dans les releases Node récentes | **Potentiellement applicable** au harness Node si corps Brotli acceptés | Recommandation : Node **24.22.2** (dernier patch 24.x) ; le banc local n'accepte pas de corps compressés externes |

**Règle respectée :** ne pas déclarer vulnérable un composant non installé. body-parser/multer ne font pas partie du banc S03 ; leurs avis sont consignés comme **points de vigilance pour S04**, pas comme des vulnérabilités du banc.

---

## 4. Licences et conditions de téléchargement

| Composant | Licence | Coût / condition pour le banc | Source |
|---|---|---|---|
| Keycloak | **Apache 2.0** | Gratuit ; pas de redevance | [github.com/keycloak/keycloak](https://github.com/keycloak/keycloak) (licence Apache-2.0) |
| PostgreSQL | **PostgreSQL License** (libérale, type BSD/MIT) | Gratuit pour tout usage, y compris commercial ; pas de seuil | [postgresql.org/about/license](https://www.postgresql.org/about/license) |
| Node.js | **MIT** | Gratuit | [github.com/nodejs/node](https://github.com/nodejs/node) |
| Docker Engine | **Apache 2.0** | Gratuit, tout usage | [docker.com](https://www.docker.com/) |
| **Docker Desktop** | Docker Subscription Service Agreement | **Gratuit pour usage personnel, éducation, open source non commercial, et petites entreprises (< 250 employés ET < 10 M$ CA)**. **Votre cas = étudiant / labo personnel → gratuit, 0 €** | [docs.docker.com/subscription/desktop-license](https://docs.docker.com/subscription/desktop-license/) |

**Conclusion licences :** tous les composants du banc sont gratuits et compatibles avec un usage laboratoire synthétique. **Aucune dépense** (plafond 0 € respecté). Le pull des images officielles (Keycloak sur quay.io, PostgreSQL sur Docker Hub) est soumis aux conditions d'utilisation des registres ; un compte Docker Hub n'est **pas** requis pour tirer des images publiques (les limites de pull anonymes existent mais sont sans enjeu pour quelques images). **Aucun compte externe n'est créé.**

---

## 5. Digests / empreintes — INCONNU, procédure à l'exécution

**Statut : INCONNU pour les deux images.** Un digest identifie des octets précis ; il ne se résout qu'en interrogeant le registre (= accès réseau/registre), ce qui est **hors du mandat documentaire S03.2** (« sans rien télécharger »). Il sera résolu et vérifié **à l'exécution (S03.4)**, au moment du pull autorisé.

**Règle :** pas de tag flottant `latest` dans une preuve reproductible. On épingle le tag exact (`26.8.1`, `18.6`) **puis** on fige le digest résolu au pull.

**Procédure exacte à l'exécution (S03.4, sur le poste, avec mandat) :**
```powershell
# Résoudre le digest sans tirer les couches (inspection du manifeste) :
docker buildx imagetools inspect quay.io/keycloak/keycloak:26.8.1
docker buildx imagetools inspect postgres:18.6
# OU après pull autorisé :
docker pull quay.io/keycloak/keycloak:26.8.1
docker image inspect quay.io/keycloak/keycloak:26.8.1 --format "{{index .RepoDigests 0}}"
```
Un script préparé est fourni : **`scripts/resoudre-digests.ps1`** (lecture du manifeste, produit un `.txt`). **Il ne doit être exécuté qu'avec le mandat S03.4** ; il n'est pas lancé en S03.2. Le digest résolu sera consigné dans la preuve reproductible (image + tag + digest + date + provenance).

---

## 6. Composants différés (NON imposés dès S03)

| Composant | Pourquoi différé | Sprint cible | Vigilance consignée |
|---|---|---|---|
| **Express / body-parser** | Couche applicative, pas le banc d'identité | S04+ | CVE-2026-111181 → ≥ 1.20.9 / ≥ 2.4.0 ; Express ≥ 4.22.3 |
| **Testcontainers** | Compose retenu pour le banc (DEC-08) | Différé | — |
| **Faker** | Données manuelles D1 (DEC-14) | Différé | — |
| **connect-pg-simple** | Sessions serveur | S04 (DEC-09) | — |
| **jose** | Vérification de jetons | S04.4 (DEC-10) | — |
| **multer** | Upload de fichiers, non requis | — | CVE-2026-113872 consigné |

---

## 7. Recommandation de versions pour décision

**✅ MA RECOMMANDATION (à valider au checkpoint) :**
- **Keycloak `26.8.1`** (image `quay.io/keycloak/keycloak:26.8.1`, OpenJDK 21 embarqué) — version corrigée, seule ligne supportée.
- **PostgreSQL `18.6`** (image `postgres:18.6`) — dernière mineure 18.x, compatible Keycloak officiellement.
- **Node `24.22.2`** (upgrade patch depuis 24.14.0, même famille 24 LTS) + **`node:test`** comme runner (zéro dépendance).
- **Docker Engine 29.8.0 / Compose v2** déjà présents ; Docker Desktop gratuit (usage étudiant).
- **Digests** : à figer à l'exécution S03.4 (INCONNU à ce stade).

Ces versions prolongent les familles attestées (DEC-02) avec les patchs exacts vérifiés ce jour. **Aucune version ou digest n'est inventé** ; les digests restent INCONNU tant que le registre n'est pas interrogé.

---

## 8. Inconnues / points bloquants

| # | Inconnue | Statut | Levée |
|---|---|---|---|
| I-01 | Digests exacts des 2 images | **INCONNU** | S03.4 (pull autorisé) via `resoudre-digests.ps1` |
| I-07 | Avis de sécurité au moment du pull | À revalider | S03.4 (les avis peuvent évoluer entre rédaction et exécution) |
| I-09 | Une mineure PostgreSQL plus récente que 18.6 pourrait paraître avant l'exécution (release trimestrielle ~nov.) | À revalider | Revalider la dernière mineure au pull |
| I-10 | Version Node exacte résolue sur le poste après upgrade | À mesurer | `node --version` au pré-flight |

**Aucun point bloquant rédhibitoire à ce stade** : les composants sont compatibles, licenciés gratuitement, et dans des versions corrigées. Le seul « INCONNU » structurel est le digest, qui exige l'exécution.

---

## 9. Transmission à 03.3

Références contrôlées transmises à [SS-03-3-TEST-FIRST-CI](../SS-03-3-TEST-FIRST-CI.md) : Keycloak 26.8.1 / PostgreSQL 18.6 / Node 24.22.2 + `node:test`, compatibilité et Java embarqué vérifiés, licences gratuites, avis consignés, digests INCONNU (à figer S03.4). S03.3 pourra définir les préconditions testables (versions, ports 8080/5433, données fictives) et le catalogue de tests, **sous mandat d'écriture/exécution**.

---

## 10. Contrôles réellement exécutés, limites, risques

**Contrôles exécutés (documentaires) :** recherches datées du 04-11 sur sources officielles (keycloak.org, postgresql.org, nodejs.org, expressjs.com, docker.com, GitHub) ; vérification compatibilité Keycloak/PostgreSQL, Java embarqué, licences, avis. **Aucun pull, aucune installation, aucun test exécuté ; aucun digest résolu.**

**Limites :** digests INCONNU (registre non interrogé) ; avis à revalider au pull ; versions = proposition soumise à décision. **Risques :** tag flottant (réponse : pin tag + digest), dépendance transitive (réponse : matrice + revalidation), licence ignorée (réponse : §4). La reproductibilité n'est pas une certification de sécurité.

---

## Note export — liens hors `Blueprint`

Ce livrable cite des **sources externes** (keycloak.org, postgresql.org, nodejs.org, expressjs.com, docker.com, github.com) — elles sont hors dépôt, à conserver comme références pour l'export. Les liens internes (fiches Sprint-03, fiche mandat S03.1) sont dans `Blueprint` et relatifs. Les entrées de la fiche S03.2 pointant vers `EM-AUTH/10-ROADMAP/` (STACK_ARCHITECTURE, SOURCES) sont des **absences volontaires** hors `Blueprint`, signalées pour le futur export.
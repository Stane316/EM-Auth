# S04.1 — CI : étude factuelle, projet de workflow et guide d'activation (LIVRABLE)

**Version :** 1.0 · **Date :** 4 novembre 2026 · **Auteur :** agent Arena · **Destinataire / autorité :** ANIAMBOSSOU Stane
**Directive utilisateur :** « mettons en place la CI » (04-11).
**Statut : PROJET DOCUMENTAIRE — activation BLOCKED** (vérification Actions + autorisation requises). Aucun workflow n'est créé dans `.github/` par ce livrable ; le modèle ci-dessous est un **projet non activé**.

---

## 1. État actuel et faisabilité (faits recherchés, pas inventés)

**État S03.3 :** CI **NON EXÉCUTÉE/BLOQUÉE** — aucun workflow `.github/` ; protections de branche et permissions Actions **INCONNUES** (403 « Resource not accessible by integration ») ; rulesets `[]`. Le jeton d'intégration ne peut pas lire ces réglages ; **cela ne prouve pas qu'Actions est désactivé**.

**Faisabilité recherchée (sources datées, secondaires — à confirmer sur le dépôt) :**
- GitHub Actions est **gratuit et illimité sur dépôts publics** ; sur **dépôt privé**, le plan **Free** inclut **2 000 minutes Linux/mois + 500 Mo de stockage d'artefacts** [1](https://cicdcalculator.com/github-actions-free-tier) [2](https://cicdcalculator.com/github-actions).
- Au-delà du quota : **0,006 $/minute Linux 2-core** (tarif réduit jan. 2026) ; multiplicateurs OS Linux 1×, Windows 2×, macOS 10× [2](https://cicdcalculator.com/github-actions) [3](https://cicdpipelinecost.com/github-actions-pricing).
- Les runners **self-hosted restent gratuits** ; 10 Go de cache Actions par dépôt [3](https://cicdpipelinecost.com/github-actions-pricing).

**Conclusion :** le dépôt `Stane316/EM-Auth` étant **privé**, la CI tient **largement dans le quota Free (0 €)** pour la suite de tests du banc. **INCONNU restant :** le plan réel du compte et l'activation d'Actions sur ce dépôt — **à vérifier par l'utilisateur** (seul lui peut lire ces réglages ; le jeton agent a reçu 403). Les sources ci-dessus sont secondaires ; la référence officielle est `docs.github.com` (Billing/Actions).

## 2. Conception : deux phases incrémentales

**Phase 1 — tests de configuration + logique (recommandée d'abord).** Sans secret, sans démarrage de banc. Exécute les 16 tests statiques/logique (T-01→T-09, T-11, T-12) ; T-10 se marque BLOQUÉ (banc non démarré sur le runner). **Valeur immédiate :** détecte toute régression de config/fixtures/logique à chaque push. ~1 min/job.

**Phase 2 — banc réel + disponibilité (optionnelle).** Démarre Keycloak + PostgreSQL sur le runner (Docker préinstallé), avec **secrets de test fictifs** (GitHub Actions Secrets), attend la disponibilité, exécute les 17 tests dont **T-10 réel**, puis `down` non destructif. ~3–4 min/job. **Preuve d'intégration réelle en CI.**

**Estimation quota (0 €) :** même 50 push/mois × 4 min (Phase 2) = 200 min ≪ 2 000 min Free. Aucune dépense prévue.

## 3. PROJET de workflow — Phase 1 (non activé, à copier dans `.github/workflows/ci.yml`)

```yaml
# PROJET S04.1 - NON ACTIVE. Copier dans .github/workflows/ci.yml apres autorisation.
name: CI banc synthetique

on:
  push:
    branches: [develop, "arena/b6e9d1a0-em-auth"]
  pull_request:
    branches: [develop]

permissions:
  contents: read   # moindre privilege : lecture seule

jobs:
  tests-config-logique:
    runs-on: ubuntu-latest
    steps:
      - name: Recuperer le code
        uses: actions/checkout@v4
      - name: Installer Node 24
        uses: actions/setup-node@v4
        with:
          node-version: "24.22.2"
      - name: Tests configuration + logique (T-10 bloque si banc absent)
        working-directory: bench
        run: node --test --test-reporter=spec
```

**Attendu :** 16 verts, 0 rouge, 1 bloqué (T-10). Exit 0 → CI verte.

## 4. PROJET d'extension — Phase 2 (optionnelle, secrets de test requis)

Ajouter ce job au même fichier (nécessite 2 secrets fictifs, voir guide §5) :

```yaml
  tests-banc-reel:
    runs-on: ubuntu-latest
    steps:
      - name: Recuperer le code
        uses: actions/checkout@v4
      - name: Installer Node 24
        uses: actions/setup-node@v4
        with:
          node-version: "24.22.2"
      - name: Creer le .env de test (valeurs fictives via secrets)
        working-directory: bench
        run: |
          {
            echo "POSTGRES_PASSWORD=${{ secrets.BENCH_POSTGRES_PASSWORD }}"
            echo "KC_ADMIN_PASSWORD=${{ secrets.BENCH_KC_ADMIN_PASSWORD }}"
          } > .env
      - name: Demarrer le banc
        working-directory: bench
        run: docker compose up -d
      - name: Attendre Keycloak HTTP (max 180 s)
        run: |
          for i in $(seq 1 60); do
            if curl -sf http://127.0.0.1:8080/realms/master > /dev/null; then
              echo "Keycloak pret"; exit 0
            fi
            sleep 3
          done
          echo "Keycloak non pret apres 180 s"; exit 1
      - name: Tests complets (dont disponibilite reelle T-10)
        working-directory: bench
        run: node --test --test-reporter=spec
      - name: Arret non destructif (toujours)
        if: always()
        working-directory: bench
        run: docker compose down
```

**Attendu :** 17 verts, 0 rouge, 0 bloqué (T-10 réel vert). `down` sans `-v` (volume du runner éphémère, aucune donnée persistante touchée).

## 5. Guide d'activation pas-à-pas (hors terminal → guide ; directive n°6)

**Étape A — Vérifier qu'Actions est disponible (vous seul pouvez lire ce réglage) :**
1. Ouvrir `https://github.com/Stane316/EM-Auth/settings/actions`.
2. Vérifier que **Actions permissions** autorise les workflows (au moins « Allow all actions and reusable workflows » ou une politique équivalente).
3. Vérifier le plan du compte (Free suffit : 2 000 min/mois privé). Si la page est inaccessible ou Actions désactivé, me le signaler.

**Étape B — Activer la Phase 1 (après votre autorisation) :**
- Soit je crée `.github/workflows/ci.yml` (contenu §3) sur `arena` et vous le mergez vers `develop` ;
- Soit vous copiez le §3 dans `.github/workflows/ci.yml`, committez, poussez.
- Vérifier : onglet **Actions** du dépôt → le workflow « CI banc synthetique » apparaît et passe vert au push suivant.

**Étape C — Phase 2 optionnelle (secrets de test fictifs) :**
1. `https://github.com/Stane316/EM-Auth/settings/secrets/actions` → **New repository secret**.
2. Créer `BENCH_POSTGRES_PASSWORD` et `BENCH_KC_ADMIN_PASSWORD` avec des **valeurs de TEST fictives** (jamais un secret réel).
3. Ajouter le job §4 au workflow, push, vérifier le job « tests-banc-reel » vert.

**Commandes de vérification locale (avant CI, sur votre poste) :**
```powershell
cd bench
node --test --test-reporter=spec   # BUT : reproduire ce que la CI executera. ATTENDU : 16 V / 0 R / 1 B (banc arrete).
```

## 6. Ce qui reste BLOCKED et ma recommandation

| Point | Statut | Action |
|---|---|---|
| Activation Actions sur le dépôt | **INCONNU** (403 agent) | Vous vérifiez (étape A) |
| Autorisation de créer le workflow | **À confirmer** | Votre accord (directive « mettons en place la CI » enregistrée ; je demande confirmation de création) |
| Secrets de test Phase 2 | **À créer (fictifs)** | Vous créez (étape C), optionnel |

> **Ma recommandation (directive n°4) : activer la Phase 1 d'abord** (valeur immédiate, 0 secret, 0 €, ~1 min/push), puis la Phase 2 quand vous voulez la preuve d'intégration réelle en CI. **Je ne crée pas le workflow tant que vous n'avez pas confirmé** (04.1 documentaire + Actions INCONNU). Dès votre « go CI », je crée `.github/workflows/ci.yml` (Phase 1) sur `arena`, vous le mergez vers `develop`, et la CI s'exécute.

## 7. Limites et risques

- **Sources CI secondaires** (cicdcalculator, etc.) : cohérentes entre elles mais à confirmer sur `docs.github.com` / le plan réel du compte. Aucune dépense engagée.
- **403 agent ≠ Actions désactivé** : ne pas conclure ; vérification utilisateur requise.
- **Secrets Phase 2 = fictifs** : jamais de secret réel dans GitHub Secrets ni les logs ; `permissions: contents: read` (moindre privilège).
- **CI ≠ branche protégée** : une CI verte ne ferme pas une branche privée ; les protections restent un sujet distinct (INCONNU, 403).
- **Runner éphémère** : le volume PostgreSQL du runner est détruit avec le job (sans impact sur le volume du poste, distinct).

## Note export — liens hors `Blueprint`

Le workflow cible `bench/` (racine, hors `Blueprint`) et `.github/workflows/` (racine). Les sources CI sont des URLs externes (citées). Aucun identifiant ni secret publié.

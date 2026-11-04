// ============================================================================
// S03.3 — Tests « configuration du banc » (TEST-FIRST).
// ----------------------------------------------------------------------------
// Ces tests sont écrits AVANT la configuration du banc (compose.yaml), qui sera
// produite en S03.4. Attendu en S03.3 : ROUGE fonctionnel (configuration absente),
// dans un environnement valide (runtime Node présent). Ce n'est PAS une panne
// d'infrastructure. Les mêmes assertions seront rejouées en S03.4 (vert attendu).
// Runner : node:test (intégré Node, zéro dépendance ajoutée).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const composePath = fileURLToPath(new URL('../compose.yaml', import.meta.url));
const readCompose = () => (existsSync(composePath) ? readFileSync(composePath, 'utf8') : null);

test('T-01 — le manifeste Compose du banc existe', () => {
  assert.ok(
    existsSync(composePath),
    'bench/compose.yaml absent : la configuration du banc n est pas encore produite (attendu en S03.3, sera fournie en S03.4)'
  );
});

test('T-02 — service keycloak avec image epinglee 26.8.1', () => {
  const c = readCompose();
  assert.ok(c !== null, 'compose.yaml manquant');
  assert.match(c, /keycloak/i, 'service keycloak attendu');
  assert.match(c, /quay\.io\/keycloak\/keycloak:26\.8\.1/, 'image quay.io/keycloak/keycloak:26.8.1 attendue');
});

test('T-03 — service postgres avec image epinglee 18.6', () => {
  const c = readCompose();
  assert.ok(c !== null, 'compose.yaml manquant');
  assert.match(c, /postgres/i, 'service postgres attendu');
  assert.match(c, /postgres:18\.6/, 'image postgres:18.6 attendue');
});

test('T-04 — PostgreSQL du banc publie sur 5433 (pas 5432, conflit natif)', () => {
  const c = readCompose();
  assert.ok(c !== null, 'compose.yaml manquant');
  assert.match(c, /5433:5432/, 'mapping 5433:5432 attendu (eviter le PostgreSQL natif sur 5432)');
  assert.doesNotMatch(c, /5432:5432/, 'le port hote 5432 ne doit pas etre publie (conflit natif)');
});

test('T-05 — liaison locale uniquement (127.0.0.1), pas d exposition publique', () => {
  const c = readCompose();
  assert.ok(c !== null, 'compose.yaml manquant');
  assert.match(c, /127\.0\.0\.1/, 'liaison 127.0.0.1 attendue');
  assert.doesNotMatch(c, /0\.0\.0\.0/, 'aucune liaison 0.0.0.0 (exposition) attendue');
});

test('T-06 — aucun tag flottant latest', () => {
  const c = readCompose();
  assert.ok(c !== null, 'compose.yaml manquant');
  assert.doesNotMatch(c, /:latest\b/, 'aucun tag :latest flottant attendu (reproductibilite)');
});

// T-11 — ajoute en S03.4 apres incident reel : postgres:18 refuse le montage
// /var/lib/postgresql/data (convention <=17). Depuis PostgreSQL 18 (PR docker-library
// #1259), le volume doit etre monte sur /var/lib/postgresql ; l'image stocke dans
// /var/lib/postgresql/18/docker. Test ecrit AVANT le correctif (rouge attendu).
test('T-11 — volume PostgreSQL monte sur /var/lib/postgresql (convention PG18+)', () => {
  const c = readCompose();
  assert.ok(c !== null, 'compose.yaml manquant');
  // Correction legitime du test (documentee) : ignorer les lignes de commentaire,
  // car un commentaire expliquant l'ancien chemin ne doit pas declencher le controle.
  // Seul le montage reel (hors commentaires) est verifie.
  const config = c.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
  assert.match(
    config,
    /emauth_bench_pgdata:\/var\/lib\/postgresql\s*$/m,
    'le volume doit etre monte sur /var/lib/postgresql (PostgreSQL 18+ stocke dans 18/docker)'
  );
  assert.doesNotMatch(
    config,
    /\/var\/lib\/postgresql\/data/,
    'ancien montage /var/lib/postgresql/data refuse par postgres:18+ (meme volume vide)'
  );
});

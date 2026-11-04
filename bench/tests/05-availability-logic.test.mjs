// ============================================================================
// S03.4 — T-12 : logique de decision de disponibilite (DOUBLES, pas de Docker).
// ----------------------------------------------------------------------------
// Contexte : le 04-11 sur le poste, le banc tournait depuis 2 h (docker compose ps
// = Up) mais T-10 declarait "BLOQUE : banc non demarre". Cause : stub S03.3 qui ne
// consultait jamais l'etat reel du banc. Ces tests utilisent des ENTREES
// SYNTHETIQUES (doubles) pour verrouiller la decision, sans prouver la
// disponibilite reelle (qui reste mesuree par T-10 sur le poste avec Docker).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseServices, evaluateAvailability } from '../lib/bench-status.mjs';

// Faits synthetiques d'un banc demarre et joignable (double).
const benchUp = {
  dockerOk: true,
  services: ['postgres', 'keycloak'],
  postgresHealth: 'healthy',
  keycloakHttpOk: true,
  pgTcpOk: true,
};

test('T-12 — banc demarre et composants joignables => PASS (regression 04-11)', () => {
  const r = evaluateAvailability(benchUp);
  assert.equal(
    r.state,
    'pass',
    `attendu pass, obtenu ${r.state} (${r.reason}) — le 04-11 le banc tournait depuis 2 h mais T-10 bloquait a tort`
  );
});

test('T-12neg — banc demarre mais Keycloak injoignable => rouge fonctionnel (pas bloque)', () => {
  const r = evaluateAvailability({ ...benchUp, keycloakHttpOk: false });
  assert.equal(r.state, 'fail', 'banc demarre mais composant injoignable = rouge, pas bloque');
  assert.match(r.reason, /Keycloak/);
});

test('T-12b — preconditions absentes => BLOQUE (Docker absent, ou banc arrete)', () => {
  assert.equal(evaluateAvailability({ ...benchUp, dockerOk: false }).state, 'blocked');
  assert.equal(evaluateAvailability({ ...benchUp, services: [] }).state, 'blocked');
  assert.equal(evaluateAvailability({ ...benchUp, services: ['postgres'] }).state, 'blocked');
});

test('T-12c — parsing Windows CRLF de docker compose ps --services', () => {
  assert.deepEqual(parseServices('postgres\r\nkeycloak\r\n'), ['postgres', 'keycloak']);
  assert.deepEqual(parseServices('  postgres \n\n keycloak \r\n'), ['postgres', 'keycloak']);
  assert.deepEqual(parseServices(''), []);
});

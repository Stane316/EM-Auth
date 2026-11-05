// ============================================================================
// EM AUTH - S05.3 - REFUS SURS DEJA EFFECTIFS (herites de S04).
// ----------------------------------------------------------------------------
// Regle du sous-sprint : un refus sur deja en place peut PASSer des le depart.
// On le CONSERVE comme PASS ; on ne l'affaiblit JAMAIS pour fabriquer un rouge.
// Ces modules S04 existent reellement (app/lib/authz.mjs, csrf.mjs, session.mjs).
// S'ils cessent de passer, c'est une REGRESSION, pas un rouge attendu.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadS04 } from './load-s05.mjs';

test('S05-HERIT-01 — S04 authz : authentifie ne veut pas dire autorise (refus sur conserve en PASS)', async () => {
  const authz = await loadS04('authz');
  assert.ok(authz, 'REGRESSION : le module S04 authz doit exister');
  assert.equal(authz.canAccess(null, '/api/notes', 'read').allowed, false, 'sans session : refus');
  assert.equal(authz.canAccess({ authenticated: false, roles: ['reader'] }, '/api/notes', 'read').allowed, false,
    'session non authentifiee : refus');
  assert.equal(authz.canAccess({ authenticated: true, roles: [] }, '/api/notes', 'read').allowed, false,
    'authentifie sans role : refus');
  assert.equal(authz.canAccess({ authenticated: true, roles: ['reader'] }, '/api/notes', 'write').allowed, false,
    'role insuffisant pour l action : refus');
  assert.equal(authz.canAccess({ authenticated: true, roles: ['reader'] }, '/api/inconnue', 'read').allowed, false,
    'ressource inconnue : refus');
  assert.equal(authz.canAccess({ authenticated: true, roles: ['reader'] }, '/api/notes', 'read').allowed, true,
    'le seul cas legitime reste autorise (le refus n a pas ete durci a l aveugle)');
});

test('S05-HERIT-02 — S04 CSRF : jeton absent, vide ou errone = refus (conserve en PASS)', async () => {
  const csrf = await loadS04('csrf');
  assert.ok(csrf, 'REGRESSION : le module S04 csrf doit exister');
  const session = {};
  const token = csrf.issueCsrfToken(session);
  assert.equal(typeof token, 'string');
  assert.ok(token.length >= 32, 'jeton imprevisible et suffisamment long');
  assert.equal(csrf.checkCsrfToken(session, undefined), false, 'jeton absent : refus');
  assert.equal(csrf.checkCsrfToken(session, ''), false, 'jeton vide : refus');
  assert.equal(csrf.checkCsrfToken(session, 'x'.repeat(token.length)), false, 'jeton errone : refus');
  assert.equal(csrf.checkCsrfToken(null, token), false, 'session absente : refus');
  assert.equal(csrf.checkCsrfToken(session, token), true, 'jeton valide accepte');
});

test('S05-HERIT-03 — S04 session : cookie opaque HttpOnly/SameSite et rotation anti-fixation (conserve en PASS)', async () => {
  const session = await loadS04('session');
  assert.ok(session, 'REGRESSION : le module S04 session doit exister');
  const s = session.newSession('alice.lab');
  assert.equal(s.authenticated, false, 'une nouvelle session n est pas authentifiee');
  assert.ok(s.id.length >= 32, 'identifiant opaque imprevisible');
  const rotated = session.rotateSessionId(s);
  assert.notEqual(rotated.id, s.id, 'rotation anti-fixation');
  const lab = session.sessionCookieOptions('labo-localhost');
  assert.equal(lab.httpOnly, true);
  assert.equal(lab.sameSite, 'lax');
  const prod = session.sessionCookieOptions('production');
  assert.equal(prod.secure, true, 'le profil production reste Secure');
});

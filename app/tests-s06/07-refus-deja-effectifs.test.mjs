// ============================================================================
// EM AUTH - S06.3 - Refus surs DEJA effectifs : ils doivent RESTER PASS.
// ----------------------------------------------------------------------------
// Regle du plan (README section 8) : un cas negatif peut deja passer avant
// realisation. Il est CONSERVE tel quel. Interdiction de desactiver une securite
// ou d'affaiblir une assertion pour fabriquer un rouge artificiel.
// ----------------------------------------------------------------------------
// Ces tests portent sur du code S04 PRESENT dans le depot. Un echec ici serait
// une REGRESSION, pas un rouge attendu de 06.3.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadS04, fakeSession } from './load-s06.mjs';

test('S06-NEG-01 — session absente : acces refuse (refus sur deja effectif)', async () => {
  const authz = await loadS04('authz');
  assert.ok(authz, 'regression : authz.mjs doit rester present');
  assert.equal(authz.canAccess(null, '/api/notes', 'read').allowed, false,
    'une session absente doit etre refusee');
});

test('S06-NEG-02 — session non authentifiee : acces refuse (refus sur deja effectif)', async () => {
  const authz = await loadS04('authz');
  assert.ok(authz, 'regression : authz.mjs doit rester present');
  assert.equal(authz.canAccess(fakeSession({ authenticated: false }), '/api/notes', 'read').allowed, false,
    'une session non authentifiee doit etre refusee');
});

test('S06-NEG-03 — role requis absent : acces refuse (refus sur deja effectif)', async () => {
  const authz = await loadS04('authz');
  assert.ok(authz, 'regression : authz.mjs doit rester present');
  assert.equal(authz.canAccess(fakeSession({ roles: ['reader'] }), '/api/notes', 'write').allowed, false,
    'le role writer manquant doit entrainer un refus');
});

test('S06-NEG-04 — ressource et action inconnues : refus par defaut (deja effectif)', async () => {
  const authz = await loadS04('authz');
  assert.ok(authz, 'regression : authz.mjs doit rester present');
  assert.equal(authz.canAccess(fakeSession(), '/api/inconnue', 'read').allowed, false,
    'une ressource inconnue doit etre refusee');
  assert.equal(authz.canAccess(fakeSession(), '/api/notes', 'delete').allowed, false,
    'une action inconnue doit etre refusee');
});

test('S06-NEG-05 — jeton CSRF absent ou errone : refus (refus sur deja effectif)', async () => {
  const csrf = await loadS04('csrf');
  assert.ok(csrf, 'regression : csrf.mjs doit rester present');
  const s = fakeSession();
  csrf.issueCsrfToken(s);
  assert.equal(csrf.checkCsrfToken(s, undefined), false, 'un jeton CSRF absent doit etre refuse');
  assert.equal(csrf.checkCsrfToken(s, 'valeur-fictive-erronee'), false, 'un jeton CSRF errone doit etre refuse');
  assert.equal(csrf.checkCsrfToken(null, 'valeur-fictive'), false, 'sans session, le controle doit refuser');
});

test('S06-NEG-06 — cookie : HttpOnly et SameSite actifs, Secure exige en production (deja effectif)', async () => {
  const sess = await loadS04('session');
  assert.ok(sess, 'regression : session.mjs doit rester present');
  for (const profil of ['labo-localhost', 'production']) {
    const o = sess.sessionCookieOptions(profil);
    assert.equal(o.httpOnly, true, `HttpOnly doit rester actif en ${profil}`);
    assert.equal(o.sameSite, 'lax', `SameSite doit rester actif en ${profil}`);
  }
  assert.equal(sess.sessionCookieOptions('production').secure, true, 'Secure doit etre exige en production');
});

test('S06-NEG-07 — identifiant de session imprevisible et renouvele (deja effectif)', async () => {
  const sess = await loadS04('session');
  assert.ok(sess, 'regression : session.mjs doit rester present');
  const a = sess.newSession('revoke-target.lab');
  assert.ok(a.id.length >= 32, 'l identifiant de session doit etre long et imprevisible');
  assert.equal(a.authenticated, false, 'une nouvelle session ne doit pas etre authentifiee d office');
  const b = sess.newSession('revoke-target.lab');
  assert.notEqual(a.id, b.id, 'deux sessions ne doivent pas partager d identifiant');
});

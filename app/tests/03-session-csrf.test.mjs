// ============================================================================
// EM AUTH - S04.3 - Tests-first : session serveur, cookies, fixation, CSRF.
// ----------------------------------------------------------------------------
// Scenario S04-T06. NIVEAU : DOUBLES (logique pure session/CSRF du BFF,
// app/lib/session.mjs + app/lib/csrf.mjs, a implementer en 04.4).
// Le cookie est opaque (HttpOnly) ; l'ID de session est renouvele a
// l'authentification (anti-fixation) ; les mutations exigent un jeton CSRF.
// Memes assertions rejouees en 04.4. Rouge fonctionnel tant que le BFF est absent.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBff } from './load-bff.mjs';

test('S04-T06a — cookie de session : HttpOnly, SameSite, et Secure en profil production', async () => {
  const session = await loadBff('session');
  assert.ok(session, 'comportement BFF session manquant (a implementer en 04.4)');
  const prod = session.sessionCookieOptions('production');
  assert.equal(prod.httpOnly, true, 'cookie HttpOnly (inaccessible JavaScript)');
  assert.ok(['lax', 'strict'].includes(String(prod.sameSite).toLowerCase()), 'SameSite lax ou strict');
  assert.equal(prod.secure, true, 'cookie Secure en profil production');
  // Profil labo localhost : l'option secure doit etre explicite (pas omise par accident).
  const labo = session.sessionCookieOptions('labo-localhost');
  assert.equal(labo.httpOnly, true, 'HttpOnly maintenu meme au labo');
  assert.ok(typeof labo.secure === 'boolean', 'secure explicitement defini au labo (documente, pas exporte en production)');
});

test('S04-T06b — fixation de session : ID renouvelé à l authentification, imprévisible et différent', async () => {
  const session = await loadBff('session');
  assert.ok(session, 'comportement BFF session manquant (a implementer en 04.4)');
  const before = session.newSession('lab-user-alice');
  assert.ok(before.id && before.id.length >= 32, 'ID de session imprévisible');
  const after = session.rotateSessionId(before);
  assert.notEqual(after.id, before.id, 'ID renouvelé (anti-fixation)');
  assert.ok(after.id && after.id.length >= 32, 'nouvel ID imprévisible');
  assert.equal(after.subject, before.subject, 'sujet conservé lors de la rotation');
});

test('S04-T06c — CSRF : jeton exigé pour une mutation ; absent/erroné refusé, valide accepté', async () => {
  const csrf = await loadBff('csrf');
  const session = await loadBff('session');
  assert.ok(csrf, 'comportement BFF csrf manquant (a implementer en 04.4)');
  assert.ok(session, 'comportement BFF session manquant (a implementer en 04.4)');
  const s = session.newSession('lab-user-alice');
  const token = csrf.issueCsrfToken(s);
  assert.ok(token && token.length >= 32, 'jeton CSRF imprévisible');
  assert.equal(csrf.checkCsrfToken(s, token), true, 'jeton valide accepté');
  assert.equal(csrf.checkCsrfToken(s, 'jeton-attaquant'), false, 'jeton erroné refusé');
  assert.equal(csrf.checkCsrfToken(s, undefined), false, 'jeton absent refusé');
  assert.equal(csrf.checkCsrfToken(s, ''), false, 'jeton vide refusé');
});

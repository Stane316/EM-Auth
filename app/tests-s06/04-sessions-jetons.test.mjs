// ============================================================================
// EM AUTH - S06.3 - Sessions, jetons et déconnexion (T05, T07).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. Aucun jeton reel n'est manipule : les jetons fictifs sont des
// DESCRIPTEURS (kind, exp, fictif). Aucune valeur de cookie, code ou jeton n'est
// fabriquee, journalisee ni assertee.
// ROUGE ATTENDU : app/lib/lifecycle/revocation.mjs sera ecrit en 06.4.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  loadLifecycle, loadS04, missing, fakeOrder, fakeSession, fakeTokenDescriptor,
} from './load-s06.mjs';

test('S06-T05a — Q3 : le refresh token est revoque et la session BFF supprimee', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  assert.equal(typeof rev.revoke, 'function', 'revoke doit exposer la portee decidee en Q3');
  const r = rev.revoke({
    order: fakeOrder({ t0: 1000 }), session: fakeSession(),
    refreshToken: fakeTokenDescriptor('refresh'), accessToken: fakeTokenDescriptor('access', 300000, 0),
  });
  assert.equal(r.ok, true, 'la revocation dans la portee Q3 doit aboutir');
  assert.equal(r.code, 'REFRESH_REVOKED', 'le refresh doit etre declare revoque');
  assert.equal(r.sessionBffDeleted, true, 'la session BFF doit etre supprimee');
});

test('S06-T05b — apres revocation, une tentative de renouvellement est refusee', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  assert.equal(typeof rev.attemptRefresh, 'function', 'la tentative de renouvellement doit etre evaluable');
  const r = rev.attemptRefresh({ refreshToken: fakeTokenDescriptor('refresh', 300000, 0) , revoked: true });
  assert.equal(r.ok, false, 'un refresh revoque doit etre refuse');
  assert.equal(r.code, 'REFRESH_REFUSED', 'le refus doit etre nomme');
});

test('S06-T05c — le jeton d acces deja emis reste valide jusqu a exp : fenetre a MESURER', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  assert.equal(typeof rev.evaluateAccessToken, 'function', 'l evaluation du jeton d acces doit exister');
  const token = fakeTokenDescriptor('access', 300000, 0); // exp = 300000
  const avant = rev.evaluateAccessToken({ token, now: 1000 });
  assert.equal(avant.ok, true, 'avant exp, un jeton autonome reste accepte : ecart a mesurer');
  assert.equal(avant.code, 'ACCESS_TOKEN_STILL_VALID', 'la fenetre residuelle doit etre nommee');
  assert.equal(avant.residualWindowMs, 299000, 'la fenetre residuelle doit etre calculee, pas estimee');

  const apres = rev.evaluateAccessToken({ token, now: 300001 });
  assert.equal(apres.ok, false, 'apres exp, le jeton doit etre refuse');
  assert.equal(apres.code, 'RESOURCE_ACCESS_REFUSED', 'le refus apres expiration doit etre nomme');
});

test('S06-T05d — aucune revocation globale n est declaree sans observation par cible', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  const r = rev.revoke({
    order: fakeOrder(), session: fakeSession(),
    refreshToken: fakeTokenDescriptor('refresh'), accessToken: fakeTokenDescriptor('access'),
  });
  assert.equal(r.globalRevocationProven, false,
    'une reponse positive ne prouve pas la revocation globale (README section 6.2)');
  assert.equal(r.idpSessionClosed ?? false, false,
    'la session IdP ne doit pas etre declaree close sans observation distincte');
});

test('S06-T07a — la déconnexion locale ne revoque rien cote IdP : ecart attendu', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  assert.equal(typeof rev.localLogout, 'function', 'localLogout doit distinguer local et IdP');
  const r = rev.localLogout({ session: fakeSession() });
  assert.equal(r.sessionBffDeleted, true, 'la session locale doit etre supprimee');
  assert.equal(r.code, 'SESSION_BFF_REVOKED', 'l effet local doit etre nomme');
  assert.equal(r.idpSessionClosed, false,
    'ECART ATTENDU : /auth/logout ne revoque rien cote IdP (app/server.mjs:153-162)');
});

test('S06-T07b — le cookie rejoue apres fermeture locale est refuse', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  assert.equal(typeof rev.replaySession, 'function', 'le rejeu controle doit etre evaluable');
  const r = rev.replaySession({ session: null, afterLogout: true });
  assert.equal(r.ok, false, 'un rejeu sans session valide doit etre refuse');
  assert.equal(r.code, 'COOKIE_REPLAY_REFUSED', 'le refus de rejeu doit etre nomme');
});

test('S06-T07c — aucune valeur de cookie ou de jeton ne doit etre exposee par les decisions', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  const r = rev.localLogout({ session: fakeSession() });
  const cles = Object.keys(r).map((k) => k.toLowerCase());
  // `code` est le nom du statut enumere (verifie ci-dessous), pas un code
  // d'autorisation OIDC. La protection porte sur les valeurs/champs sensibles.
  for (const interdit of ['cookie', 'set-cookie', 'authorization', 'access_token', 'id_token', 'refresh_token', 'authorization_code']) {
    assert.equal(cles.includes(interdit), false, `une decision ne doit pas exposer de champ ${interdit}`);
  }
  assert.equal(r.code, 'SESSION_BFF_REVOKED', 'le code de decision doit rester un statut enumere, sans valeur secrete');
});

test('S06-T07reg — profil de cookie et rotation anti-fixation de S04 restent effectifs', async () => {
  const sess = await loadS04('session');
  assert.ok(sess, 'regression : app/lib/session.mjs doit rester present');
  const labo = sess.sessionCookieOptions('labo-localhost');
  assert.equal(labo.httpOnly, true, 'HttpOnly doit rester actif');
  assert.equal(labo.sameSite, 'lax', 'SameSite doit rester actif');
  const prod = sess.sessionCookieOptions('production');
  assert.equal(prod.secure, true, 'le profil production doit exigir Secure');
  const a = sess.newSession('revoke-target.lab');
  const b = sess.rotateSessionId(a);
  assert.notEqual(b.id, a.id, 'l identifiant de session doit etre renouvele (anti-fixation)');
  assert.equal(b.subject, a.subject, 'le sujet doit etre conserve lors de la rotation');
});

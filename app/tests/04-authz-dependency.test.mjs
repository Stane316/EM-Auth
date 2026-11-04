// ============================================================================
// EM AUTH - S04.3 - Tests-first : autorisation cote ressource + panne dependance.
// ----------------------------------------------------------------------------
// Scenarios S04-T07 (droits) et S04-T08 (panne). NIVEAU : DOUBLES.
// S04-T07 : la ressource fictive decide a chaque requete (identite != droits).
// S04-T08 : un transport en echec (double simulant un IdP injoignable) doit
// produire un echec controle, sans attribuer d'identite ni desactiver les
// verifications. Ce n'est PAS un test de panne reelle (elle serait BLOCKED) ;
// c'est la reaction du BFF a un echec injecte. Memes assertions rejouees en 04.4.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBff, loadFixture } from './load-bff.mjs';

const cfg = loadFixture('lab-config.json');
const users = loadFixture('users.json');

test('S04-T07 — ressource fictive : refus sans droit / sans session ; accès avec le rôle requis uniquement', async () => {
  const authz = await loadBff('authz');
  const session = await loadBff('session');
  assert.ok(authz, 'comportement BFF authz manquant (a implementer en 04.4)');
  assert.ok(session, 'comportement BFF session manquant (a implementer en 04.4)');
  const alice = users.users.find((u) => u.subject === 'lab-user-alice'); // roles: reader
  const bob = users.users.find((u) => u.subject === 'lab-user-bob'); // roles: []
  const aliceSession = { ...session.newSession(alice.subject), authenticated: true, roles: alice.roles };
  const bobSession = { ...session.newSession(bob.subject), authenticated: true, roles: bob.roles };
  // alice (reader) : lecture autorisée, écriture refusée
  assert.equal(authz.canAccess(aliceSession, '/api/notes', 'read').allowed, true, 'reader peut lire');
  assert.equal(authz.canAccess(aliceSession, '/api/notes', 'write').allowed, false, 'reader ne peut pas écrire');
  // bob (aucun rôle) : refusé même authentifié
  assert.equal(authz.canAccess(bobSession, '/api/notes', 'read').allowed, false, 'sans rôle refusé (authentifié ≠ autorisé)');
  // pas de session / session non authentifiée : refus sûr
  assert.equal(authz.canAccess(null, '/api/notes', 'read').allowed, false, 'absence de session refusée');
  assert.equal(authz.canAccess({ authenticated: false, roles: ['reader'] }, '/api/notes', 'read').allowed, false, 'session non authentifiée refusée');
});

test('S04-T08 — IdP indisponible (échec injecté) : échec contrôlé, aucune session/identité attribuée', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  assert.equal(typeof oidc.exchangeCode, 'function', 'exchangeCode attendu');
  // Double contrôlé : transport simulant un IdP injoignable (pas une panne réelle).
  const failingTransport = async () => {
    throw new Error('ECONNREFUSED (IdP indisponible — double contrôlé)');
  };
  const r = await oidc.exchangeCode({
    code: 'code-fictif',
    codeVerifier: 'v'.repeat(64),
    redirectUri: cfg.redirectUri,
    transport: failingTransport,
  });
  assert.equal(r.ok, false, 'échange de code échoue de façon contrôlée');
  assert.equal(r.session ?? null, null, 'aucune session ni identité attribuée sur échec');
});

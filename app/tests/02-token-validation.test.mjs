// ============================================================================
// EM AUTH - S04.3 - Tests-first : validation des jetons (nonce, iss, aud, exp, signature).
// ----------------------------------------------------------------------------
// Scenarios S04-T03 (nonce), S04-T04 (issuer/audience/signature/expiration).
// NIVEAU : DOUBLES CONTROLES. La validation des CLAIMS est une logique pure du
// BFF (app/lib/oidc.mjs, a implementer en 04.4). La SIGNATURE est deleguee a une
// bibliotheque OIDC maintenue ; ici on injecte le resultat de verification
// (signatureValid) comme double controle, pour tester la reaction du BFF a une
// signature invalide SANS reinventer la cryptographie. Ceci N'EST PAS une reponse
// de Keycloak reel ; l'integration reelle est couverte separement (06, 04.4).
// Memes assertions rejouees en 04.4. Rouge fonctionnel tant que le BFF est absent.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBff, loadFixture } from './load-bff.mjs';

const cfg = loadFixture('lab-config.json');
const NOW = 1800000000; // epoch fixe pour determinisme
const NONCE = 'n'.repeat(40);
const expected = {
  issuer: cfg.issuer,
  audience: cfg.clientId,
  nonce: NONCE,
  now: NOW,
  clockToleranceSeconds: cfg.clockToleranceSeconds,
};
const validClaims = {
  iss: cfg.issuer,
  aud: cfg.clientId,
  nonce: NONCE,
  sub: 'lab-user-alice',
  exp: NOW + 3600,
  iat: NOW - 10,
};

test('S04-T04e — jeton valide (claims conformes + signature valide) accepté', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const r = oidc.validateIdToken({ header: { alg: 'RS256' }, payload: validClaims }, { ...expected, signatureValid: true });
  assert.equal(r.valid, true, `jeton valide accepte (${r.reason || 'ok'})`);
});

test('S04-T03 — nonce absent ou erroné refusé', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const noNonce = { ...validClaims };
  delete noNonce.nonce;
  assert.equal(oidc.validateIdToken({ payload: noNonce }, { ...expected, signatureValid: true }).valid, false, 'nonce absent refusé');
  assert.equal(oidc.validateIdToken({ payload: { ...validClaims, nonce: 'autre-nonce' } }, { ...expected, signatureValid: true }).valid, false, 'nonce erroné refusé');
});

test('S04-T04a — mauvais issuer (iss) refusé', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const r = oidc.validateIdToken({ payload: { ...validClaims, iss: 'http://evil.example/realms/fake' } }, { ...expected, signatureValid: true });
  assert.equal(r.valid, false, 'mauvais issuer refusé');
});

test('S04-T04b — mauvaise audience (aud) refusée', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const r = oidc.validateIdToken({ payload: { ...validClaims, aud: 'autre-client' } }, { ...expected, signatureValid: true });
  assert.equal(r.valid, false, 'mauvaise audience refusée');
});

test('S04-T04c — jeton expiré (exp) refusé ; pas encore valide (nbf) refusé', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const expired = { ...validClaims, exp: NOW - 3600, iat: NOW - 7200 };
  assert.equal(oidc.validateIdToken({ payload: expired }, { ...expected, signatureValid: true }).valid, false, 'jeton expiré refusé');
  const notYet = { ...validClaims, nbf: NOW + 3600 };
  assert.equal(oidc.validateIdToken({ payload: notYet }, { ...expected, signatureValid: true }).valid, false, 'jeton pas encore valide refusé');
});

test('S04-T04d — signature invalide refusée (double contrôlé, pas Keycloak réel)', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  // signatureValid=false simule l'echec de verification par la bibliotheque OIDC.
  const r = oidc.validateIdToken({ payload: validClaims }, { ...expected, signatureValid: false });
  assert.equal(r.valid, false, 'signature invalide refusée même si les claims sont bons');
});

test('S04-T04f — algorithme non autorisé (ex. none/HS256) refusé', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const r = oidc.validateIdToken({ header: { alg: 'none' }, payload: validClaims }, { ...expected, signatureValid: true, allowedAlgorithms: cfg.allowedAlgorithms });
  assert.equal(r.valid, false, 'algorithme none refusé');
});

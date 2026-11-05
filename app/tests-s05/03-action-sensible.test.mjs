// ============================================================================
// EM AUTH - S05.3 - Tests-first ACTION SENSIBLE (S05-T03/T04/T05 + fraicheur).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. Ecrit AVANT app/lib/mfa/sensitive-action.mjs (05.4).
// ROUGE ATTENDU en 05.3. Memes assertions rejouees en 05.4, sans affaiblissement.
// Politique appliquee : D2 (fraicheur 5 min + reauth critique), D3 (UV required),
// D4 (challenge), Q4 (origine/RP ID), REQ-13-05 (OTP seul refuse), REQ-13-20.
// AUCUNE degradation silencieuse vers OTP/SMS n'est toleree par ces assertions.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMfa, missing, policy, msg, fakeSession } from './load-s05.mjs';

const p = policy();

function proof(overrides = {}) {
  return {
    kind: 'webauthn',
    origin: p.webauthn.origin,
    rpId: p.webauthn.rpId,
    challengeId: 'defi-fictif-action-1',
    challengeValid: true,
    uv: true,
    up: true,
    credentialId: 'cred-fictive-admin-1',
    credentialRetired: false,
    authenticatorKind: 'virtuel',
    authenticatedAt: Date.now(),
    operation: 'data.export',
    ...overrides,
  };
}

test('S05-T03 — NOMINAL : action sensible autorisee avec preuve forte, UV et fraiche', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  assert.equal(typeof mod.authorizeSensitiveAction, 'function');
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'),
    action: 'data.export',
    proof: proof(),
    now: Date.now(),
  });
  assert.equal(r.ok, true);
  assert.equal(r.code, 'ACTION_ALLOWED');
  assert.equal(r.message, msg('ACTION_ALLOWED'));
  assert.equal(r.aal ?? null, null, 'aucun AAL ne doit etre attribue automatiquement');
});

test('S05-T04a — REFUS : origine non conforme', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'data.export',
    proof: proof({ origin: 'http://localhost-fictif-autre:3000' }), now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'ORIGIN_MISMATCH');
  assert.equal(r.message, msg('ORIGIN_MISMATCH'));
});

test('S05-T04b — REFUS : RP ID non conforme', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'data.export',
    proof: proof({ rpId: 'autre-domaine-fictif' }), now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'RPID_MISMATCH');
  assert.equal(r.message, msg('RPID_MISMATCH'));
});

test('S05-T04c — REFUS : challenge invalide, expire ou rejoue (D4)', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'data.export',
    proof: proof({ challengeValid: false }), now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'CHALLENGE_INVALID');
  assert.equal(r.message, msg('CHALLENGE_INVALID'));
});

test('S05-T03b — REFUS : UV absente pour une action sensible (D3 = required)', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'data.export',
    proof: proof({ uv: false }), now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'UV_REQUIRED');
  assert.equal(r.message, msg('UV_REQUIRED'));
});

test('S05-T03c — REFUS (REQ-13-20) : preuve trop ancienne ; un refresh silencieux n est pas une preuve', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const now = Date.now();
  const stale = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'data.export',
    proof: proof({ authenticatedAt: now - (p.freshness.windowMs + 1_000) }), now,
  });
  assert.equal(stale.ok, false, 'au-dela de 5 minutes : refus');
  assert.equal(stale.code, 'PROOF_STALE');
  assert.equal(stale.message, msg('PROOF_STALE'));

  const refreshed = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab', { silentlyRefreshedAt: now }), action: 'data.export',
    proof: proof({ authenticatedAt: now - (p.freshness.windowMs + 1_000) }), now,
  });
  assert.equal(refreshed.ok, false, 'un rafraichissement silencieux ne remplace pas une nouvelle preuve');
  assert.equal(refreshed.code, 'PROOF_STALE');
});

test('S05-T03d — REFUS (D2) : operation critique exige une preuve produite pour cette operation', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('support-appro.lab'), action: 'recovery.approve',
    proof: proof({ operation: 'data.export' }), now: Date.now(),
  });
  assert.equal(r.ok, false, 'preuve recente mais destinee a une autre operation : refus');
  assert.equal(r.code, 'PROOF_STALE');
});

test('S05-T05a — REFUS : facteur absent ou incompatible => assistance sure, aucune bascule OTP/SMS', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'data.export', proof: null, now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'FACTOR_MISSING');
  assert.equal(r.message, msg('FACTOR_MISSING'));
  assert.equal(r.downgradedTo ?? null, null, 'aucune degradation proposee');
  assert.equal(r.assistance, msg('ASSISTANCE_SAFE'), 'assistance sure attendue, MFA maintenue');
});

test('S05-T05b — REFUS (REQ-13-05) : OTP seul ne satisfait jamais une action sensible', async () => {
  const mod = await loadMfa('sensitive-action');
  assert.ok(mod, missing('sensitive-action'));
  const r = mod.authorizeSensitiveAction({
    session: fakeSession('admin.lab'), action: 'privilege.elevate',
    proof: { kind: 'otp', otpValid: true, authenticatedAt: Date.now() }, now: Date.now(),
  });
  assert.equal(r.ok, false, 'OTP seul = refus, meme valide');
  assert.equal(r.code, 'OTP_INSUFFICIENT');
  assert.equal(r.message, msg('OTP_INSUFFICIENT'));
});

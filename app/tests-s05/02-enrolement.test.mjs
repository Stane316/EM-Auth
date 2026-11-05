// ============================================================================
// EM AUTH - S05.3 - Tests-first ENROLEMENT (S05-T01 nominal, S05-T02 refus).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES / logique pure. Aucun navigateur, aucun authentificateur.
// Ecrit AVANT le comportement : app/lib/mfa/enrolment.mjs n'existe pas encore.
// ROUGE ATTENDU en 05.3 (comportement nominal manquant). Ces memes assertions
// seront rejouees SANS AFFAIBLISSEMENT en 05.4 apres realisation.
// Contrat de sortie attendu : { ok, code, message, credential? }
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMfa, missing, policy, msg, fakeSession } from './load-s05.mjs';

const p = policy();

function validAssertion(overrides = {}) {
  return {
    origin: p.webauthn.origin,
    rpId: p.webauthn.rpId,
    challengeId: 'defi-fictif-enrol-1',
    challengeValid: true,
    uv: true,
    up: true,
    credentialId: 'cred-fictive-alice-1',
    authenticatorKind: 'virtuel',
    ...overrides,
  };
}

function invitation(overrides = {}) {
  return { id: 'inv-fictive-1', recipient: 'alice.lab', expiresAt: Date.now() + 60_000, used: false, ...overrides };
}

test('S05-T01 — NOMINAL : enrolement fictif autorise, facteur lie au seul bon compte, UV obtenue', async () => {
  const enrol = await loadMfa('enrolment');
  assert.ok(enrol, missing('enrolment'));
  assert.equal(typeof enrol.enrolFactor, 'function', 'enrolFactor attendu');

  const r = enrol.enrolFactor({
    invitation: invitation(),
    session: fakeSession('alice.lab'),
    assertion: validAssertion(),
    now: Date.now(),
  });
  assert.equal(r.ok, true, 'enrolement valide attendu');
  assert.equal(r.code, 'ENROL_OK');
  assert.equal(r.message, msg('ENROL_OK'), 'message exact attendu par le guide');
  assert.equal(r.credential.boundTo, 'alice.lab', 'facteur lie au destinataire uniquement');
  assert.equal(r.authenticatorKind ?? r.credential.authenticatorKind, 'virtuel',
    'le type d authentificateur doit etre trace (virtuel, pas physique)');
});

test('S05-T02a — REFUS : invitation expiree => aucun facteur lie', async () => {
  const enrol = await loadMfa('enrolment');
  assert.ok(enrol, missing('enrolment'));
  const r = enrol.enrolFactor({
    invitation: invitation({ expiresAt: Date.now() - 1_000 }),
    session: fakeSession('alice.lab'),
    assertion: validAssertion(),
    now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'INVITE_EXPIRED');
  assert.equal(r.message, msg('INVITE_EXPIRED'));
  assert.equal(r.credential ?? null, null, 'aucun facteur ne doit etre lie');
});

test('S05-T02b — REFUS : invitation rejouee (deja utilisee) => aucun facteur lie', async () => {
  const enrol = await loadMfa('enrolment');
  assert.ok(enrol, missing('enrolment'));
  const r = enrol.enrolFactor({
    invitation: invitation({ used: true }),
    session: fakeSession('alice.lab'),
    assertion: validAssertion(),
    now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'INVITE_REPLAYED');
  assert.equal(r.message, msg('INVITE_REPLAYED'));
  assert.equal(r.credential ?? null, null);
});

test('S05-T02c — REFUS : mauvais destinataire (session != destinataire de l invitation)', async () => {
  const enrol = await loadMfa('enrolment');
  assert.ok(enrol, missing('enrolment'));
  const r = enrol.enrolFactor({
    invitation: invitation({ recipient: 'alice.lab' }),
    session: fakeSession('mallory.lab'),
    assertion: validAssertion(),
    now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'INVITE_WRONG_RECIPIENT');
  assert.equal(r.message, msg('INVITE_WRONG_RECIPIENT'));
  assert.equal(r.credential ?? null, null, 'aucune liaison sur un autre compte');
});

test('S05-T02d — REFUS : UV non obtenue a l enrolement (D3 = required)', async () => {
  const enrol = await loadMfa('enrolment');
  assert.ok(enrol, missing('enrolment'));
  const r = enrol.enrolFactor({
    invitation: invitation(),
    session: fakeSession('alice.lab'),
    assertion: validAssertion({ uv: false }),
    now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'ENROL_UV_REQUIRED');
  assert.equal(r.message, msg('ENROL_UV_REQUIRED'));
  assert.equal(r.credential ?? null, null);
});

test('S05-T02e — REFUS : session absente ou non authentifiee => aucun enrolement', async () => {
  const enrol = await loadMfa('enrolment');
  assert.ok(enrol, missing('enrolment'));
  for (const session of [null, fakeSession('alice.lab', { authenticated: false })]) {
    const r = enrol.enrolFactor({ invitation: invitation(), session, assertion: validAssertion(), now: Date.now() });
    assert.equal(r.ok, false, 'session invalide = refus');
    assert.equal(r.credential ?? null, null);
  }
});

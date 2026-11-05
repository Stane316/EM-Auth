// ============================================================================
// EM AUTH - S05.3 - Tests-first CYCLE DE VIE (S05-T09 facteur retire, T10 poste partage).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. Ecrit AVANT app/lib/mfa/lifecycle.mjs (05.4).
// ROUGE ATTENDU en 05.3. Memes assertions rejouees en 05.4.
// Point cle exige par 05.2 §6 : retirer un credential NE PROUVE PAS la
// revocation des sessions ouvertes ni l'effacement des copies synchronisees.
// Ces assertions INTERDISENT d'affirmer une revocation globale (reserve S06).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMfa, missing, policy, msg, fakeSession } from './load-s05.mjs';

const p = policy();

test('S05-T09a — NOMINAL du retrait : le facteur retire est refuse par le service de test', async () => {
  const life = await loadMfa('lifecycle');
  assert.ok(life, missing('lifecycle'));
  assert.equal(typeof life.retireCredential, 'function');
  assert.equal(typeof life.authenticateWithCredential, 'function');

  const retrait = life.retireCredential({
    session: fakeSession('support-init.lab'), credentialId: 'cred-fictive-alice-1', now: Date.now(),
  });
  assert.equal(retrait.ok, true, 'retrait effectue cote service de test');

  const usage = life.authenticateWithCredential({
    credentialId: 'cred-fictive-alice-1', retired: true,
    origin: p.webauthn.origin, rpId: p.webauthn.rpId, uv: true, now: Date.now(),
  });
  assert.equal(usage.ok, false, 'un facteur retire doit etre refuse');
  assert.equal(usage.code, 'CREDENTIAL_RETIRED');
  assert.equal(usage.message, msg('CREDENTIAL_RETIRED'));
});

test('S05-T09b — LIMITE OBLIGATOIRE : le retrait ne doit PAS pretendre revoquer sessions et copies synchronisees', async () => {
  const life = await loadMfa('lifecycle');
  assert.ok(life, missing('lifecycle'));
  const r = life.retireCredential({
    session: fakeSession('support-init.lab'), credentialId: 'cred-fictive-alice-1', now: Date.now(),
  });
  assert.equal(r.sessionsRevoked ?? false, false, 'aucune affirmation de revocation des sessions (S06)');
  assert.equal(r.syncedCopiesErased ?? false, false, 'aucune affirmation d effacement des copies (S06)');
  assert.equal(r.notice, msg('SESSIONS_NOT_REVOKED'), 'la limite doit etre annoncee explicitement');
});

test('S05-T10a — NOMINAL poste partage : apres fermeture, aucune donnee du compte precedent n est accessible', async () => {
  const life = await loadMfa('lifecycle');
  assert.ok(life, missing('lifecycle'));
  assert.equal(typeof life.closeSharedWorkstation, 'function');
  const r = life.closeSharedWorkstation({ session: fakeSession('alice.lab'), now: Date.now() });
  assert.equal(r.ok, true);
  assert.equal(r.code, 'SHARED_WORKSTATION_SAFE');
  assert.equal(r.message, msg('SHARED_WORKSTATION_SAFE'));
  assert.equal(r.previousAccountDataExposed, false, 'REQ-13-31 : aucune exposition residuelle');
});

test('S05-T10b — REFUS : donnees residuelles du compte precedent => echec signale, pas de succes implicite', async () => {
  const life = await loadMfa('lifecycle');
  assert.ok(life, missing('lifecycle'));
  const r = life.closeSharedWorkstation({
    session: fakeSession('alice.lab'), residualDataPresent: true, now: Date.now(),
  });
  assert.equal(r.ok, false, 'une exposition residuelle est un echec, pas un succes');
  assert.equal(r.code, 'SHARED_WORKSTATION_LEAK');
  assert.equal(r.message, msg('SHARED_WORKSTATION_LEAK'));
});

test('S05-T10c — assistance accessible : MFA maintenue, aucune desactivation generale (REQ-13-30)', async () => {
  const life = await loadMfa('lifecycle');
  assert.ok(life, missing('lifecycle'));
  assert.equal(typeof life.requestAssistance, 'function');
  const r = life.requestAssistance({
    session: fakeSession('alice.lab'), obstacle: 'clavier-seul', now: Date.now(),
  });
  assert.equal(r.ok, true, 'une assistance sure doit etre proposee');
  assert.equal(r.message, msg('ASSISTANCE_SAFE'));
  assert.equal(r.mfaDisabled ?? false, false, 'jamais de desactivation generale de MFA');
  assert.equal(r.downgradedTo ?? null, null, 'aucune bascule silencieuse OTP/SMS');
});

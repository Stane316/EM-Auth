// ============================================================================
// EM AUTH - S05.3 - Assertions du CONTRAT (donnees), pas du comportement.
// ----------------------------------------------------------------------------
// Ces tests verifient que le contrat encode fidelement vos decisions validees
// (D1-D4, Q1-Q4, R1-R5). Ils sont PASS des 05.3 : c'est normal et ce n'est PAS
// une preuve de securite. Ils gardent le contrat aligne sur la decision humaine.
// Le comportement, lui, est teste dans 02..05 et reste ROUGE tant que 05.4
// n'a pas realise les modules app/lib/mfa/*.mjs.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { policy, accounts, routes, loadFixture } from './load-s05.mjs';

test('S05-CTR-01 — D1 : categories P1/P2/P3 et liste d actions sensibles validees en l etat', () => {
  const p = policy();
  assert.deepEqual(Object.keys(p.profiles).sort(), ['P1', 'P2', 'P3']);
  for (const a of ['factor.enrol', 'factor.retire', 'contact.change', 'privilege.elevate',
    'habilitation.change', 'recovery.approve', 'data.export', 'admin.operation']) {
    assert.ok(p.sensitiveActions.includes(a), `action sensible attendue au contrat : ${a}`);
  }
});

test('S05-CTR-02 — D2 : fraicheur 5 min, reauthentification a chaque operation critique, refresh silencieux refuse', () => {
  const p = policy();
  assert.equal(p.freshness.windowMs, 300000, 'D2 : fenetre de 5 minutes');
  assert.equal(p.freshness.silentRefreshIsProof, false, 'un refresh silencieux n est jamais une preuve');
  assert.ok(p.criticalAlwaysReauth.includes('recovery.approve'), 'approbation = operation critique');
  assert.ok(p.criticalAlwaysReauth.includes('habilitation.change'), 'changement d habilitation = critique');
});

test('S05-CTR-03 — D3 : UV required pour enrolement/P2/action sensible, preferred en P1', () => {
  const uv = policy().webauthn.userVerification;
  assert.equal(uv.enrolment, 'required');
  assert.equal(uv.profileP2, 'required');
  assert.equal(uv.sensitiveAction, 'required');
  assert.equal(uv.recoveryOperator, 'required');
  assert.equal(uv.profileP1, 'preferred');
});

test('S05-CTR-04 — D4 : challenge >= 32 octets, usage unique, TTL 2 min, attestation none', () => {
  const w = policy().webauthn;
  assert.ok(w.challengeBytes >= 32, 'D4 : au moins 32 octets');
  assert.equal(w.challengeSingleUse, true, 'usage unique obligatoire');
  assert.equal(w.challengeTtlMs, 120000, 'D4 : TTL 2 minutes');
  assert.equal(w.attestation, 'none', 'D4 : attestation none en labo (aucune affirmation de certification)');
});

test('S05-CTR-05 — Q4 : origine http://localhost:3000 et RP ID localhost (sans schema ni port)', () => {
  const w = policy().webauthn;
  assert.equal(w.origin, 'http://localhost:3000');
  assert.equal(w.rpId, 'localhost');
  assert.equal(w.rpId.includes(':'), false, 'un RP ID ne contient pas de port');
  assert.equal(w.rpId.includes('://'), false, 'un RP ID ne contient pas de schema');
});

test('S05-CTR-06 — R1 : 5 comptes fictifs, habilitations initiateur et approbateur mutuellement exclusives', () => {
  const a = accounts();
  assert.deepEqual(a.map((x) => x.id).sort(),
    ['admin.lab', 'alice.lab', 'mallory.lab', 'support-appro.lab', 'support-init.lab']);
  const init = a.find((x) => x.id === 'support-init.lab');
  const appro = a.find((x) => x.id === 'support-appro.lab');
  assert.equal(init.canInitiateRecovery, true);
  assert.equal(init.canApproveRecovery, false, 'l initiateur ne peut pas approuver');
  assert.equal(appro.canApproveRecovery, true);
  assert.equal(appro.canInitiateRecovery, false, 'l approbateur n initie pas');
  for (const x of a) {
    assert.equal(x.canInitiateRecovery && x.canApproveRecovery, false,
      `aucun compte ne cumule les deux habilitations : ${x.id}`);
  }
});

test('S05-CTR-07 — garde-fous : aucun AAL automatique, aucune degradation OTP, R5 deux sessions du meme compte', () => {
  const p = policy();
  assert.equal(p.grantAalAutomatically, false, 'aucun AAL accorde automatiquement');
  assert.equal(p.forbidSilentDowngrade, true, 'aucune degradation silencieuse');
  assert.equal(p.otpAloneSufficientForSensitive, false, 'OTP seul ne satisfait pas une action sensible');
  assert.equal(p.recovery.rejectInitiatorEqualsApprover, true);
  assert.equal(p.recovery.rejectSameAccountAcrossSessions, true, 'R5 : refus aussi entre deux sessions du meme compte');
  assert.equal(p.recovery.requesterSuppliedContactIsIndependentProof, false, 'nouveau contact != preuve independante');
  assert.equal(p.recovery.distinctAuthorizedHumansRequired, true);
  assert.equal(p.recovery.invalidateOnTargetOrChannelChange, true);
});

test('S05-CTR-08 — R2/R4 : preuve simulee par fiche fictive et notification en journal local, sans canal reel', () => {
  const r = policy().recovery;
  assert.equal(r.independentProofRequired, true);
  assert.equal(r.notificationChannel, 'journal-local-fictif', 'R4 : journal local, aucun e-mail/SMS reel');
  assert.equal(r.escalateOnNotificationFailure, true);
});

test('S05-CTR-09 — perimetre : sessions globales, copies synchronisees et acces d urgence explicitement hors S05', () => {
  const out = policy().outOfScope;
  for (const k of ['revocation.globale.sessions', 'copies.passkey.synchronisees', 'acces.urgence', 'pilote.reel']) {
    assert.ok(out.includes(k), `hors perimetre attendu au contrat : ${k}`);
  }
});

test('S05-CTR-10 — guide pas-a-pas : chaque ecran a une route et chaque message du catalogue est non vide', () => {
  const r = routes();
  assert.equal(r.baseUrl, 'http://localhost:3000');
  const keys = r.screens.map((s) => s.key);
  for (const k of ['index', 'enrolment', 'sensitive', 'recoveryOpen', 'recoveryApprove', 'journal', 'logout']) {
    assert.ok(keys.includes(k), `ecran attendu pour le guide : ${k}`);
  }
  for (const s of r.screens) {
    assert.ok(s.path.startsWith('/lab'), `route labo attendue : ${s.path}`);
    assert.ok(s.title.length > 0, `titre d ecran attendu : ${s.key}`);
  }
  const cat = loadFixture('s05-messages.json').messages;
  assert.ok(Object.keys(cat).length >= 25, 'catalogue de messages complet attendu');
  for (const [code, text] of Object.entries(cat)) {
    assert.ok(typeof text === 'string' && text.length > 10, `message exploitable attendu pour ${code}`);
  }
});

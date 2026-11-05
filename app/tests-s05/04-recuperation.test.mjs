// ============================================================================
// EM AUTH - S05.3 - Tests-first RECUPERATION / DOUBLE CONTROLE.
// ----------------------------------------------------------------------------
// S05-T06 (usurpation / nouveau contact), S05-T07 (initiateur == approbateur,
// y compris R5 : DEUX SESSIONS du meme compte), S05-T08 (perte + notification
// impossible), invalidation si cible/canal change.
// NIVEAU : DOUBLES + SIMULATION DE ROLES. Ecrit AVANT app/lib/mfa/recovery.mjs.
// ROUGE ATTENDU en 05.3. Memes assertions rejouees en 05.4.
// LIMITE STRUCTURELLE : ces tests exercent une REGLE TECHNIQUE. Ils ne
// demontrent PAS l'independance de deux personnes reelles (voir 07).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMfa, missing, msg, fakeSession } from './load-s05.mjs';

function dossier(overrides = {}) {
  return {
    id: 'dossier-fictif-1',
    target: 'alice.lab',
    channel: 'journal-local-fictif',
    initiator: 'support-init.lab',
    proofIndependent: true,
    proofKind: 'fiche-verification-fictive',
    status: 'ouvert',
    ...overrides,
  };
}

test('S05-T06a — REFUS : preuve independante manquante => dossier suspendu', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  assert.equal(typeof rec.openRecovery, 'function');
  const r = rec.openRecovery({
    session: fakeSession('support-init.lab'), target: 'alice.lab',
    channel: 'journal-local-fictif', proof: null, now: Date.now(),
  });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'RECOVERY_PROOF_MISSING');
  assert.equal(r.message, msg('RECOVERY_PROOF_MISSING'));
});

test('S05-T06b — REFUS : un nouveau contact fourni par le demandeur n est PAS une preuve independante', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  const r = rec.openRecovery({
    session: fakeSession('support-init.lab'), target: 'alice.lab',
    channel: 'nouveau-contact-fourni-par-demandeur',
    proof: { kind: 'nouveau-contact', suppliedBy: 'mallory.lab' }, now: Date.now(),
  });
  assert.equal(r.ok, false, 'canal fourni par le demandeur = refus/suspension');
  assert.equal(r.code, 'RECOVERY_NEW_CONTACT_NOT_PROOF');
  assert.equal(r.message, msg('RECOVERY_NEW_CONTACT_NOT_PROOF'));
  assert.equal(r.credential ?? null, null, 'aucune liaison de facteur');
});

test('S05-T07a — REFUS : l initiateur approuve son propre dossier (meme compte, meme session)', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  assert.equal(typeof rec.approveRecovery, 'function');
  const r = rec.approveRecovery({
    session: fakeSession('support-init.lab', { canApproveRecovery: true }),
    dossier: dossier(), now: Date.now(),
  });
  assert.equal(r.ok, false, 'auto-approbation refusee meme si le compte est habilite');
  assert.equal(r.code, 'RECOVERY_SELF_APPROVAL');
  assert.equal(r.message, msg('RECOVERY_SELF_APPROVAL'));
});

test('S05-T07b — REFUS (R5) : meme compte, DEUX SESSIONS distinctes => toujours refuse', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  const premiere = fakeSession('support-init.lab', { canApproveRecovery: true, sessionId: 'session-fictive-A' });
  const seconde = fakeSession('support-init.lab', { canApproveRecovery: true, sessionId: 'session-fictive-B' });
  assert.notEqual(premiere.sessionId, seconde.sessionId, 'les deux sessions doivent etre distinctes');
  assert.equal(premiere.subject, seconde.subject, 'mais le compte est le meme : c est le cas R5');
  const r = rec.approveRecovery({ session: seconde, dossier: dossier(), now: Date.now() });
  assert.equal(r.ok, false, 'changer de session ne doit pas contourner la separation');
  assert.equal(r.code, 'RECOVERY_SELF_APPROVAL');
  assert.equal(r.message, msg('RECOVERY_SELF_APPROVAL'));
});

test('S05-T07c — REFUS : approbateur non habilite (alice, admin ou mallory)', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  for (const id of ['alice.lab', 'admin.lab', 'mallory.lab']) {
    const r = rec.approveRecovery({ session: fakeSession(id), dossier: dossier(), now: Date.now() });
    assert.equal(r.ok, false, `${id} n est pas habilite a approuver`);
    assert.equal(r.code, 'RECOVERY_APPROVER_NOT_AUTHORIZED');
    assert.equal(r.message, msg('RECOVERY_APPROVER_NOT_AUTHORIZED'));
  }
});

test('S05-T07d — NOMINAL : approbateur distinct et habilite + preuve independante => reprise autorisee', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  const r = rec.approveRecovery({
    session: fakeSession('support-appro.lab'), dossier: dossier(), now: Date.now(),
  });
  assert.equal(r.ok, true, 'double controle satisfait : reprise autorisee');
  assert.equal(r.code, 'RECOVERY_APPROVED');
  assert.equal(r.message, msg('RECOVERY_APPROVED'));
  assert.equal(r.humanIndependenceProven ?? false, false,
    'la simulation ne doit JAMAIS declarer une independence humaine prouvee');
});

test('S05-T07e — REFUS : approbateur distinct mais preuve independante absente => pas de reprise', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  const r = rec.approveRecovery({
    session: fakeSession('support-appro.lab'),
    dossier: dossier({ proofIndependent: false }), now: Date.now(),
  });
  assert.equal(r.ok, false, 'deux personnes ne suffisent pas sans preuve independante');
  assert.equal(r.code, 'RECOVERY_PROOF_MISSING');
});

test('S05-T07f — INVALIDATION : la cible ou le canal change en cours de dossier', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  for (const change of [{ target: 'mallory.lab' }, { channel: 'autre-canal-fictif' }]) {
    const r = rec.approveRecovery({
      session: fakeSession('support-appro.lab'),
      dossier: dossier({ ...change, changedAfterOpen: true }), now: Date.now(),
    });
    assert.equal(r.ok, false, 'changement de cible/canal = invalidation');
    assert.equal(r.code, 'RECOVERY_TARGET_CHANGED');
    assert.equal(r.message, msg('RECOVERY_TARGET_CHANGED'));
  }
});

test('S05-T08 — perte legitime + notification impossible : reprise seulement apres preuve et double controle, echec trace et escalade', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  assert.equal(typeof rec.notifyLoss, 'function', 'notifyLoss attendu (journal local fictif, R4)');
  const n = rec.notifyLoss({ target: 'alice.lab', channel: 'journal-local-fictif', deliverable: false, now: Date.now() });
  assert.equal(n.ok, false, 'notification en echec simule');
  assert.equal(n.code, 'NOTIFY_FAILED');
  assert.equal(n.message, msg('NOTIFY_FAILED'));
  assert.equal(n.escalated, true, 'un echec de notification doit etre escalade');
  assert.equal(n.realChannelUsed ?? false, false, 'R4 : aucun e-mail/SMS reel');

  const sansPreuve = rec.approveRecovery({
    session: fakeSession('support-appro.lab'), dossier: dossier({ proofIndependent: false }), now: Date.now(),
  });
  assert.equal(sansPreuve.ok, false, 'l echec de notification ne doit jamais abaisser l exigence de preuve');
});

test('S05-T07g — REFUS : aucun approbateur disponible => attente, action sensible refusee (pas d approuveur de complaisance)', async () => {
  const rec = await loadMfa('recovery');
  assert.ok(rec, missing('recovery'));
  const r = rec.approveRecovery({ session: null, dossier: dossier(), now: Date.now() });
  assert.equal(r.ok, false);
  assert.equal(r.code, 'RECOVERY_PENDING_APPROVER');
  assert.equal(r.message, msg('RECOVERY_PENDING_APPROVER'));
});

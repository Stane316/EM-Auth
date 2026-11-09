// ============================================================================
// EM AUTH - S06.3 - Suspension mandatee et nouvelle connexion (T01, T02).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. Aucun compte reel, aucune desactivation executee ici.
// ROUGE ATTENDU : app/lib/lifecycle/order.mjs et suspension.mjs seront ecrits en
// 06.4. Leur absence produit un rouge FONCTIONNEL, jamais un crash du harness.
// Le niveau IdP reel est prepare en 08 et reste BLOCKED tant qu'il n'est pas
// demarre et autorise.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadLifecycle, missing, fakeOrder, targetAccount, contract } from './load-s06.mjs';

test('S06-T01a — un ordre de retrait non autorise est refuse (ordre absent ou non habilite)', async () => {
  const order = await loadLifecycle('order');
  assert.ok(order, missing('order'));
  assert.equal(typeof order.evaluateOrder, 'function', 'evaluateOrder doit exposer la decision d autorisation');

  const absent = order.evaluateOrder({ order: null, account: targetAccount() });
  assert.equal(absent.ok, false, 'un ordre absent doit etre refuse');
  assert.equal(absent.code, 'ORDER_UNAUTHORIZED', 'le refus doit etre explicite et sur');

  const nonAutorise = order.evaluateOrder({
    order: fakeOrder({ authorized: false }), account: targetAccount(),
  });
  assert.equal(nonAutorise.ok, false, 'un ordre non autorise doit etre refuse');
  assert.equal(nonAutorise.code, 'ORDER_UNAUTHORIZED', 'aucune operation ne doit etre traitee sans autorisation');
});

test('S06-T01b — un ordre autorise est accepte, horodate t0 et trace', async () => {
  const order = await loadLifecycle('order');
  assert.ok(order, missing('order'));
  const r = order.evaluateOrder({ order: fakeOrder({ t0: 1000 }), account: targetAccount() });
  assert.equal(r.ok, true, 'un ordre fictif autorise doit etre accepte');
  assert.equal(r.t0, 1000, 'l ordre doit porter son horodatage t0 (README section 7)');
  assert.equal(r.target, contract().compteCible.id, 'l ordre doit viser le compte dedie');
});

test('S06-T01c — un ordre visant un compte interdit est refuse (Q2 : 5 comptes S05 et admin)', async () => {
  const order = await loadLifecycle('order');
  assert.ok(order, missing('order'));
  for (const interdit of contract().comptesInterdits) {
    const r = order.evaluateOrder({ order: fakeOrder({ target: interdit }), account: targetAccount() });
    assert.equal(r.ok, false, `le compte ${interdit} ne doit jamais etre cible d un ordre S06`);
    assert.equal(r.code, 'ORDER_UNAUTHORIZED', `refus sur et explicite pour ${interdit}`);
  }
});

test('S06-T01d — la suspension est reversible et ne supprime aucune ressource', async () => {
  const susp = await loadLifecycle('suspension');
  assert.ok(susp, missing('suspension'));
  assert.equal(typeof susp.suspend, 'function', 'suspend doit exister');
  assert.equal(typeof susp.reactivate, 'function', 'la reactivation doit exister : Q2 impose la reversibilite');

  const a = targetAccount();
  const s = susp.suspend({ order: fakeOrder(), account: a });
  assert.equal(s.ok, true, 'la suspension du compte dedie doit aboutir');
  assert.equal(s.account.enabled, false, 'la suspension doit se traduire par enabled=false');
  assert.equal(s.account.deleted ?? false, false, 'aucune suppression de compte n est autorisee');

  const r = susp.reactivate({ order: fakeOrder({ id: 'ordre-fictif-002' }), account: s.account });
  assert.equal(r.ok, true, 'la reactivation doit etre possible');
  assert.equal(r.account.enabled, true, 'l etat initial doit etre restituable');
});

test('S06-T02 — apres suspension observee, une nouvelle authentification est refusee', async () => {
  const susp = await loadLifecycle('suspension');
  assert.ok(susp, missing('suspension'));
  assert.equal(typeof susp.attemptNewAuthentication, 'function', 'la tentative de nouvelle connexion doit etre evaluable');
  const r = susp.attemptNewAuthentication({ account: targetAccount({ enabled: false }) });
  assert.equal(r.ok, false, 'une nouvelle connexion apres suspension doit etre refusee');
  assert.equal(r.code, 'NEW_AUTH_REFUSED', 'le refus doit etre nomme');
});

test('S06-T02lim — refuser une nouvelle connexion ne prouve PAS la fermeture des sessions existantes', async () => {
  const susp = await loadLifecycle('suspension');
  assert.ok(susp, missing('suspension'));
  const r = susp.attemptNewAuthentication({ account: targetAccount({ enabled: false }) });
  assert.equal(r.existingSessionsClosed, false,
    'aucune fermeture des sessions existantes ne doit être déclarée par la seule interdiction déconnexion');
  assert.equal(r.globalRevocationProven, false,
    'une revocation globale ne doit jamais etre declaree sans observation par cible');
});

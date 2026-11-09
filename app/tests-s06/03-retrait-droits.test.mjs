// ============================================================================
// EM AUTH - S06.3 - Retrait de droits avec jeton encore valide (T04, T09).
// ----------------------------------------------------------------------------
// SCENARIO CENTRAL. Le resultat attendu est un ECART ARCHITECTURAL A PUBLIER,
// pas une reussite a obtenir : app/lib/authz.mjs decide sur session.roles, un
// instantane capte a la connexion. Un retrait cote source ne se propage donc pas
// tant que la session BFF vit. Ces tests VERROUILLENT cet ecart comme attendu ;
// le "corriger" pendant la mesure detruirait la preuve.
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. L'API reellement executee est traitee en 08 (BLOCKED ici).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  loadLifecycle, loadS04, missing, fakeOrder, fakeSession, targetAccount, fakeTokenDescriptor,
} from './load-s06.mjs';

test('S06-T04a — le retrait est effectif a la source et horodate', async () => {
  const w = await loadLifecycle('withdrawal');
  assert.ok(w, missing('withdrawal'));
  assert.equal(typeof w.withdrawRole, 'function', 'withdrawRole doit exposer le retrait a la source');
  const r = w.withdrawRole({ order: fakeOrder({ t0: 1000 }), account: targetAccount(), role: 'writer' });
  assert.equal(r.ok, true, 'le retrait d un role fictif autorise doit aboutir a la source');
  assert.equal(r.code, 'ROLE_WITHDRAWN_AT_SOURCE', 'l effet doit etre localise a la source, pas presume global');
  assert.equal(r.account.roles.includes('writer'), false, 'le role doit etre retire de la source de verite');
  assert.equal(r.t1 >= r.t0, true, 'le traitement source t1 ne peut preceder l ordre t0');
});

test('S06-T04b — ECART ATTENDU : avec session vivante et jeton valide, l acces RESTE autorise', async () => {
  const w = await loadLifecycle('withdrawal');
  assert.ok(w, missing('withdrawal'));
  assert.equal(typeof w.evaluateResourceAccess, 'function', 'l evaluation cote ressource doit exister');

  const source = targetAccount({ roles: ['reader'] });      // writer retire a la source
  const session = fakeSession({ roles: ['reader', 'writer'] }); // instantane NON relu
  const r = w.evaluateResourceAccess({
    account: source, session, token: fakeTokenDescriptor('access', 300000, 0), now: 1000, action: 'write',
  });
  assert.equal(r.ok, true,
    'ECART ATTENDU et a publier : l instantane de roles n est pas relu, l acces persiste');
  assert.equal(r.code, 'RESOURCE_ACCESS_STILL_GRANTED', 'l ecart doit etre nomme, pas masque');
  assert.equal(r.propagated, false, 'la propagation a la ressource ne doit pas etre declaree');
});

test('S06-T04c — la fenetre residuelle doit etre declaree INCONNUE tant qu aucun refus stable n est observe', async () => {
  const w = await loadLifecycle('withdrawal');
  assert.ok(w, missing('withdrawal'));
  const r = w.evaluateResourceAccess({
    account: targetAccount({ roles: ['reader'] }),
    session: fakeSession({ roles: ['reader', 'writer'] }),
    token: fakeTokenDescriptor('access', 300000, 0), now: 1000, action: 'write',
  });
  assert.equal(r.withdrawalDelay, 'INCONNU',
    'Q5 : aucun refus stable observe => delai INCONNU, jamais 0 et jamais une valeur inventee');
  assert.equal(r.businessAcceptance, 'INCONNU',
    'Q4 : aucun seuil metier convenu => acceptation metier INCONNUE meme si le laboratoire repond');
});

test('S06-T04d — apres suppression de la session, la ressource refuse : C4 depend de C1', async () => {
  const w = await loadLifecycle('withdrawal');
  assert.ok(w, missing('withdrawal'));
  const r = w.evaluateResourceAccess({
    account: targetAccount({ roles: ['reader'] }), session: null,
    token: fakeTokenDescriptor('access', 300000, 0), now: 1000, action: 'write',
  });
  assert.equal(r.ok, false, 'sans session BFF, la ressource doit refuser');
  assert.equal(r.code, 'RESOURCE_ACCESS_REFUSED', 'le refus doit etre nomme');
  assert.equal(r.dependsOn, 'C1', 'C4 doit rester rattachee a C1, jamais cible independante (Q1)');
});

test('S06-T09 — retrait pendant une action en cours : aucune interruption instantanee presumee', async () => {
  const w = await loadLifecycle('withdrawal');
  assert.ok(w, missing('withdrawal'));
  assert.equal(typeof w.withdrawDuringAction, 'function', 'le cas de l action en cours doit exister');
  const r = w.withdrawDuringAction({
    order: fakeOrder({ t0: 1000 }), account: targetAccount(), session: fakeSession(),
    actionStartedAt: 500, role: 'writer', now: 1200,
  });
  assert.equal(r.interruptedInstantly, false,
    'aucune interruption instantanee ne doit etre presumee sans observation');
  assert.ok(['completed', 'refused', 'INCONNU'].includes(r.outcome),
    'l issue doit etre observee ou declaree INCONNUE, jamais inventee');
});

test('S06-T04reg — le refus par defaut de S04 reste effectif et n est pas affaibli', async () => {
  const authz = await loadS04('authz');
  assert.ok(authz, 'regression : app/lib/authz.mjs doit rester present');
  const sansRole = authz.canAccess(fakeSession({ roles: [] }), '/api/notes', 'write');
  assert.equal(sansRole.allowed, false, 'une session sans le role requis doit etre refusee');
  const nonAuth = authz.canAccess(fakeSession({ authenticated: false }), '/api/notes', 'read');
  assert.equal(nonAuth.allowed, false, 'une session non authentifiee doit etre refusee');
  const inconnue = authz.canAccess(fakeSession(), '/api/inconnue', 'read');
  assert.equal(inconnue.allowed, false, 'une ressource inconnue doit etre refusee');
});

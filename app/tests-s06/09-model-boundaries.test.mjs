// S06.4 partiel — garde-fous des modèles purs : aucune opération réelle n'est émise.
// Ces tests ne prouvent ni Keycloak, ni une suppression de session BFF en production.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateOrder } from '../lib/lifecycle/order.mjs';
import { suspend } from '../lib/lifecycle/suspension.mjs';
import { withdrawRole } from '../lib/lifecycle/withdrawal.mjs';
import { revoke } from '../lib/lifecycle/revocation.mjs';
import { observeTargets, redact } from '../lib/lifecycle/measure.mjs';
import { fakeOrder, fakeSession, targetAccount, fakeTokenDescriptor, fakeTarget } from './load-s06.mjs';

test('S06-IMPL-01 — la suspension et le retrait restent des transformations fictives immuables', () => {
  const account = targetAccount();
  const originalRoles = [...account.roles];
  const suspended = suspend({ order: fakeOrder(), account });
  assert.equal(suspended.modeledOnly, true);
  assert.equal(suspended.idpRequestPerformed, false);
  assert.equal(suspended.account.enabled, false);
  assert.equal(account.enabled, true, 'le compte source ne doit pas être muté');

  const withdrawn = withdrawRole({ order: fakeOrder(), account, role: 'writer', now: 10 });
  assert.equal(withdrawn.modeledOnly, true);
  assert.equal(withdrawn.resourceObserved, false);
  assert.equal(withdrawn.account.roles.includes('writer'), false);
  assert.deepEqual(account.roles, originalRoles, 'les rôles de la fixture d entrée restent inchangés');
});

test('S06-IMPL-02 — un ordre interdit ne produit aucune transition et ne touche aucun compte', () => {
  const account = targetAccount();
  const result = evaluateOrder({ order: fakeOrder({ target: 'alice.lab' }), account });
  assert.equal(result.ok, false);
  assert.equal(result.code, 'ORDER_UNAUTHORIZED');
  assert.equal(suspend({ order: fakeOrder({ target: 'alice.lab' }), account }).ok, false);
  assert.equal(account.enabled, true);
});

test('S06-IMPL-03 — révocation et mesures ne prétendent jamais appeler ou couvrir un service réel', () => {
  const session = fakeSession();
  const before = structuredClone(session);
  const result = revoke({
    order: fakeOrder(),
    session,
    refreshToken: fakeTokenDescriptor('refresh'),
    accessToken: fakeTokenDescriptor('access'),
  });
  assert.equal(result.modeledOnly, true);
  assert.equal(result.idpRequestPerformed, false);
  assert.equal(result.globalRevocationProven, false);
  assert.deepEqual(session, before, 'aucune session réelle ou fixture partagée n est modifiée');

  const observation = observeTargets({ targets: [fakeTarget('C1')] });
  assert.equal(observation.modeledOnly, true);
  assert.equal(observation.globalRevocationProven, false);
  assert.equal(observation.results[0].verdict, 'INCONNU', 'un simple indicateur observed ne fournit pas un résultat ni un seuil');
});

test('S06-IMPL-04 — expurgation récursive retire les champs sensibles sans muter la source', () => {
  const input = { target: 'C1', nested: { access_token: 'factice', cookie: 'factice' }, delayMs: 12 };
  const output = redact(input);
  assert.deepEqual(output, { target: 'C1', nested: {}, delayMs: 12 });
  assert.equal(input.nested.access_token, 'factice');
  assert.equal(input.nested.cookie, 'factice');
});

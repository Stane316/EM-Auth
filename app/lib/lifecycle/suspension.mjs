// Transitions synthétiques et réversibles. Ne désactive aucun compte Keycloak.
import { evaluateOrder } from './order.mjs';

function rejected(account) {
  return { ok: false, code: 'ORDER_UNAUTHORIZED', account: account ?? null, modeledOnly: true };
}

export function suspend({ order, account } = {}) {
  const decision = evaluateOrder({ order, account });
  if (!decision.ok || !account || account.deleted === true) return rejected(account);
  return {
    ok: true,
    code: 'SUSPENSION_ACCEPTED',
    account: { ...account, roles: Array.isArray(account.roles) ? [...account.roles] : [], enabled: false, deleted: false },
    t0: decision.t0,
    modeledOnly: true,
    idpRequestPerformed: false,
  };
}

export function reactivate({ order, account } = {}) {
  const decision = evaluateOrder({ order, account });
  if (!decision.ok || !account || account.deleted === true) return rejected(account);
  return {
    ok: true,
    code: 'ACCOUNT_REACTIVATED',
    account: { ...account, roles: Array.isArray(account.roles) ? [...account.roles] : [], enabled: true, deleted: false },
    t0: decision.t0,
    modeledOnly: true,
    idpRequestPerformed: false,
  };
}

export function attemptNewAuthentication({ account } = {}) {
  if (!account || account.fictif !== true || typeof account.enabled !== 'boolean') {
    return { ok: false, code: 'AUTH_STATE_UNKNOWN', existingSessionsClosed: false, globalRevocationProven: false, modeledOnly: true };
  }
  if (!account.enabled) {
    return { ok: false, code: 'NEW_AUTH_REFUSED', existingSessionsClosed: false, globalRevocationProven: false, modeledOnly: true };
  }
  return { ok: true, code: 'NEW_AUTH_ALLOWED', existingSessionsClosed: false, globalRevocationProven: false, modeledOnly: true };
}

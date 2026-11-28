// Modèle S06 du retrait de droits. Il préserve intentionnellement l'instantané S04
// de la session : aucune propagation vers une ressource réelle n'est simulée ici.
import { canAccess } from '../authz.mjs';
import { evaluateOrder } from './order.mjs';

export function withdrawRole({ order, account, role, now = Date.now() } = {}) {
  const decision = evaluateOrder({ order, account });
  if (!decision.ok || !Array.isArray(account?.roles) || typeof role !== 'string' || !role || !account.roles.includes(role)) {
    return { ok: false, code: 'ORDER_UNAUTHORIZED', account: account ?? null, modeledOnly: true };
  }
  const t1 = Math.max(Number.isFinite(now) ? now : Date.now(), decision.t0);
  return {
    ok: true,
    code: 'ROLE_WITHDRAWN_AT_SOURCE',
    account: { ...account, roles: account.roles.filter((item) => item !== role) },
    role,
    t0: decision.t0,
    t1,
    modeledOnly: true,
    resourceObserved: false,
  };
}

function validSyntheticAccessToken(token, now) {
  return token?.fictif === true && token.kind === 'access'
    && Number.isFinite(token.exp) && Number.isFinite(now) && token.exp > now;
}

export function evaluateResourceAccess({ account, session, token, now = Date.now(), action } = {}) {
  const tokenValid = validSyntheticAccessToken(token, now);
  const resourceDecision = canAccess(session, '/api/notes', action);
  if (!session || !tokenValid || !resourceDecision.allowed) {
    return {
      ok: false,
      code: 'RESOURCE_ACCESS_REFUSED',
      dependsOn: 'C1',
      propagated: false,
      withdrawalDelay: 'INCONNU',
      businessAcceptance: 'INCONNU',
      modeledOnly: true,
    };
  }

  const requiredRole = action === 'write' ? 'writer' : 'reader';
  const sourceRoles = Array.isArray(account?.roles) ? account.roles : [];
  const roleStillAtSource = sourceRoles.includes(requiredRole);
  return {
    ok: true,
    code: roleStillAtSource ? 'RESOURCE_ACCESS_GRANTED' : 'RESOURCE_ACCESS_STILL_GRANTED',
    dependsOn: 'C1',
    propagated: roleStillAtSource,
    withdrawalDelay: 'INCONNU',
    businessAcceptance: 'INCONNU',
    tokenValidUntil: token.exp,
    modeledOnly: true,
  };
}

export function withdrawDuringAction({ order, account, session, actionStartedAt, role, now = Date.now() } = {}) {
  const decision = evaluateOrder({ order, account });
  if (!decision.ok || !session || !Number.isFinite(actionStartedAt) || !Number.isFinite(now) || typeof role !== 'string') {
    return { ok: false, code: 'ACTION_OUTCOME_UNKNOWN', interruptedInstantly: false, outcome: 'INCONNU', modeledOnly: true };
  }
  return {
    ok: true,
    code: 'ACTION_OUTCOME_UNOBSERVED',
    interruptedInstantly: false,
    outcome: 'INCONNU',
    actionStartedAt,
    t0: decision.t0,
    modeledOnly: true,
    realActionObserved: false,
  };
}

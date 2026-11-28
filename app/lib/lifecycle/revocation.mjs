// Modèle synthétique des frontières de session/jeton. Aucune requête n'est envoyée
// à Keycloak; les booléens décrivent uniquement un état fictif en mémoire.
import { getS06Contract, validateSyntheticOrder } from './_contract.mjs';

const targetAccount = { id: getS06Contract().compteCible.id, fictif: true };

function validDescriptor(token, kind, now = -Infinity) {
  return token?.fictif === true && token.kind === kind && Number.isFinite(token.exp) && token.exp > now;
}

export function revoke({ order, session, refreshToken, accessToken } = {}) {
  const accepted = validateSyntheticOrder(order, targetAccount);
  if (!accepted || !session || session.fictif !== true || !validDescriptor(refreshToken, 'refresh')) {
    return {
      ok: false,
      code: 'ORDER_UNAUTHORIZED',
      sessionBffDeleted: false,
      globalRevocationProven: false,
      idpRequestPerformed: false,
      modeledOnly: true,
    };
  }
  return {
    ok: true,
    code: 'REFRESH_REVOKED',
    sessionBffDeleted: true,
    refreshTokenState: 'MODELED_REVOKED',
    accessTokenState: validDescriptor(accessToken, 'access') ? 'REMAINS_VALID_UNTIL_EXP' : 'UNKNOWN',
    idpSessionClosed: false,
    idpRequestPerformed: false,
    globalRevocationProven: false,
    modeledOnly: true,
  };
}

export function attemptRefresh({ refreshToken, revoked = false, now = Date.now() } = {}) {
  if (revoked || !validDescriptor(refreshToken, 'refresh', now)) {
    return { ok: false, code: 'REFRESH_REFUSED', modeledOnly: true };
  }
  return { ok: true, code: 'REFRESH_STILL_VALID', modeledOnly: true, refreshRequestPerformed: false };
}

export function evaluateAccessToken({ token, now = Date.now() } = {}) {
  if (validDescriptor(token, 'access', now)) {
    return {
      ok: true,
      code: 'ACCESS_TOKEN_STILL_VALID',
      residualWindowMs: token.exp - now,
      modeledOnly: true,
      resourceRequestPerformed: false,
    };
  }
  return { ok: false, code: 'RESOURCE_ACCESS_REFUSED', modeledOnly: true, resourceRequestPerformed: false };
}

export function evaluateSessions({ sessions = [], revokedIds = [] } = {}) {
  const revoked = new Set(revokedIds.filter((id) => typeof id === 'string'));
  const results = sessions.map((session) => {
    const id = typeof session?.id === 'string' ? session.id : null;
    const isRevoked = id !== null && revoked.has(id);
    return {
      sessionId: id,
      code: isRevoked ? 'SESSION_BFF_REVOKED' : 'SESSION_BFF_ACTIVE',
      active: !isRevoked,
      modeledOnly: true,
    };
  });
  return { results, globalRevocationProven: false, modeledOnly: true };
}

export function localLogout({ session } = {}) {
  const valid = session?.fictif === true && typeof session.id === 'string';
  return {
    ok: valid,
    code: valid ? 'SESSION_BFF_REVOKED' : 'SESSION_BFF_UNKNOWN',
    sessionBffDeleted: valid,
    idpSessionClosed: false,
    globalRevocationProven: false,
    modeledOnly: true,
  };
}

export function replaySession({ session, afterLogout = false } = {}) {
  if (!session || afterLogout || session.authenticated !== true || session.fictif !== true) {
    return { ok: false, code: 'COOKIE_REPLAY_REFUSED', modeledOnly: true };
  }
  return { ok: true, code: 'SESSION_BFF_ACTIVE', modeledOnly: true };
}

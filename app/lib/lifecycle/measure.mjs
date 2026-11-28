// Outils purs de mesure et classement S06. Aucun polling, journal ou appel réseau.
import { getS06Contract } from './_contract.mjs';

const contract = getS06Contract();
const finite = (n) => Number.isFinite(n) && n >= 0;
const measuredIds = new Set(contract.cibles.mesurees.map((target) => target.id));
const consequenceById = new Map(contract.cibles.consequence.map((target) => [target.id, target]));
const absentIds = new Set(contract.cibles.absentes.map((target) => target.id));

export function record({ order, target, t1, t2, lastAcceptance = null, firstStableRefusal = null, t4 = null } = {}) {
  const t0 = order?.t0;
  const ordered = finite(t0) && (t1 == null || (finite(t1) && t1 >= t0))
    && (t2 == null || (finite(t2) && (t1 == null || t2 >= t1)))
    && (lastAcceptance == null || (finite(lastAcceptance) && lastAcceptance >= t0))
    && (t4 == null || finite(t4));
  const targetId = target?.id;
  const consequence = consequenceById.get(targetId);
  const isDeclaredTarget = measuredIds.has(targetId) || Boolean(consequence);
  if (!ordered || !isDeclaredTarget) {
    return { code: 'MEASURE_UNKNOWN', target: typeof targetId === 'string' ? targetId : null, delayMs: 'INCONNU', withdrawnInWindow: false, businessAcceptance: 'INCONNU', labThreshold: null, modeledOnly: true };
  }

  const hasStableRefusal = finite(firstStableRefusal)
    && firstStableRefusal >= t0
    && (lastAcceptance == null || firstStableRefusal >= lastAcceptance)
    && (t4 == null || t4 >= firstStableRefusal);
  if (!hasStableRefusal) {
    return {
      code: 'MEASURE_UNKNOWN', target: targetId, independent: !consequence,
      ...(consequence ? { dependsOn: consequence.dependDe } : {}),
      t0, t1, t2, lastAcceptance, firstStableRefusal: null, t4,
      delayMs: 'INCONNU', withdrawnInWindow: false,
      businessAcceptance: 'INCONNU', labThreshold: null, modeledOnly: true,
    };
  }

  return {
    code: 'MEASURE_RECORDED', target: targetId, independent: !consequence,
    ...(consequence ? { dependsOn: consequence.dependDe } : {}),
    t0, t1, t2, lastAcceptance, firstStableRefusal, t3: firstStableRefusal, t4,
    delayMs: firstStableRefusal - t0,
    withdrawnInWindow: true,
    businessAcceptance: 'INCONNU',
    labThreshold: null,
    modeledOnly: true,
  };
}

export function isStableRefusal({ samples = [], windowEnd } = {}) {
  if (!Array.isArray(samples) || !samples.length || !finite(windowEnd)) return { stable: false };
  const firstRefusal = samples.findIndex((sample) => {
    const status = typeof sample === 'string' ? sample : sample?.status;
    return status === 'refus';
  });
  if (firstRefusal < 0) return { stable: false };
  const laterSuccess = samples.slice(firstRefusal + 1).some((sample) => {
    const status = typeof sample === 'string' ? sample : sample?.status;
    return status === 'succes';
  });
  return { stable: !laterSuccess, firstRefusalIndex: firstRefusal, windowEnd };
}

export function evaluateSensitiveAction({ stateVerifiable, action } = {}) {
  if (stateVerifiable !== true) {
    return { ok: false, code: 'STATE_UNVERIFIABLE_REFUSED', action: typeof action === 'string' ? action : null, modeledOnly: true };
  }
  return { ok: false, code: 'POLICY_UNSPECIFIED_REFUSED', action: typeof action === 'string' ? action : null, modeledOnly: true };
}

export function observeTargets({ targets = [] } = {}) {
  const results = (Array.isArray(targets) ? targets : []).map((target) => {
    const id = typeof target?.id === 'string' ? target.id : 'UNKNOWN';
    const consequence = consequenceById.get(id);
    if (target?.reachable === false) {
      return { target: id, observed: false, verdict: 'BLOCKED', code: 'TARGET_BLOCKED', ok: false,
        ...(consequence ? { independent: false, dependsOn: consequence.dependDe } : {}), modeledOnly: true };
    }
    if (target?.observed !== true || (!measuredIds.has(id) && !consequence && !absentIds.has(id))) {
      return { target: id, observed: false, verdict: 'INCONNU', code: 'TARGET_UNOBSERVED', ok: false,
        ...(consequence ? { independent: false, dependsOn: consequence.dependDe } : {}), modeledOnly: true };
    }
    return {
      target: id,
      observed: true,
      verdict: 'INCONNU',
      code: 'OBSERVATION_WITHOUT_ACCEPTANCE_THRESHOLD',
      ok: false,
      ...(consequence ? { independent: false, dependsOn: consequence.dependDe } : { independent: true }),
      modeledOnly: true,
    };
  });
  return { results, globalRevocationProven: false, modeledOnly: true };
}

const forbiddenNames = new Set(contract.champsInterditsDansPreuves.map((key) => key.toLowerCase().replace(/[^a-z0-9]/g, '')));

export function redact(value) {
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === 'object') {
    const clean = {};
    for (const [key, item] of Object.entries(value)) {
      const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (forbiddenNames.has(normalized)) continue;
      clean[key] = redact(item);
    }
    return clean;
  }
  return value;
}

export function observationPlan({ tokenExp } = {}) {
  const cadenceMs = contract.protocoleMesure.cadenceMs;
  const capMs = contract.protocoleMesure.plafondMs;
  const graceMs = 60000;
  const remainingMs = finite(tokenExp) ? tokenExp : capMs;
  return {
    cadenceMs,
    windowEndMs: Math.min(remainingMs + graceMs, capMs),
    isAcceptanceThreshold: false,
    modeledOnly: true,
  };
}

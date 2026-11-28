// Modèle logique S06 en mémoire uniquement. Aucune autorité réelle ni opération IdP.
import { validateSyntheticOrder } from './_contract.mjs';

export function evaluateOrder({ order, account } = {}) {
  const validated = validateSyntheticOrder(order, account);
  if (!validated) return { ok: false, code: 'ORDER_UNAUTHORIZED' };
  return {
    ok: true,
    code: 'ORDER_ACCEPTED',
    orderId: validated.id,
    target: validated.target,
    t0: validated.t0,
    modeledOnly: true,
  };
}

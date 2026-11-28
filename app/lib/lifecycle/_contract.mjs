// Contrat S06 du laboratoire synthétique. Il n'est pas une configuration de production.
import { readFileSync } from 'node:fs';

const contractUrl = new URL('../../fixtures/s06-contract.json', import.meta.url);
const contract = JSON.parse(readFileSync(contractUrl, 'utf8'));

export function getS06Contract() {
  return contract;
}

export function isSyntheticTargetAccount(account) {
  return Boolean(
    account && account.fictif === true && account.id === contract.compteCible.id
      && !contract.comptesInterdits.includes(account.id),
  );
}

export function validateSyntheticOrder(order, account) {
  if (!order || order.authorized !== true || !isSyntheticTargetAccount(account)) return null;
  if (order.target !== contract.compteCible.id || order.target !== account.id) return null;
  if (contract.comptesInterdits.includes(order.target)) return null;
  if (typeof order.id !== 'string' || order.id.length === 0) return null;
  if (typeof order.authorizedBy !== 'string' || order.authorizedBy.length === 0) return null;
  if (!Number.isFinite(order.t0) || order.t0 < 0) return null;
  return { id: order.id, target: order.target, t0: order.t0 };
}

// ============================================================================
// EM AUTH - S05.3 - Helper de chargement (tests-first).
// ----------------------------------------------------------------------------
// Charge un module de comportement S05 (app/lib/mfa/<nom>.mjs) qui SERA ecrit
// en 05.4. S'il est absent, retourne null : le test echoue alors par une
// assertion "comportement manquant" (ROUGE FONCTIONNEL), jamais par un crash
// du harness ni un MODULE_NOT_FOUND (qui serait une panne, donc BLOCKED).
// Meme principe que app/tests/load-bff.mjs (S04.3), etendu au perimetre S05.
// ----------------------------------------------------------------------------
// NIVEAUX DE PREUVE : ce helper ne sert qu'au niveau DOUBLES / logique pure.
// Un vrai navigateur, un authentificateur virtuel ou physique, un IdP reel ou
// deux humains habilites ne sont PAS charges ici : ils sont declares SKIP avec
// un motif explicite (voir 07-niveaux-preuve.test.mjs), jamais comptes comme PASS.
// ============================================================================
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TESTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const MFA_DIR = path.resolve(TESTS_DIR, '../lib/mfa');
const S04_LIB_DIR = path.resolve(TESTS_DIR, '../lib');
const FIXTURES_DIR = path.resolve(TESTS_DIR, '../fixtures');

/** Comportement S05 attendu en 05.4. null = absent = rouge fonctionnel en aval. */
export async function loadMfa(name) {
  try {
    return await import(pathToFileURL(path.join(MFA_DIR, `${name}.mjs`)).href);
  } catch {
    return null;
  }
}

/** Module S04 deja realise. null ici = regression, pas un rouge attendu. */
export async function loadS04(name) {
  try {
    return await import(pathToFileURL(path.join(S04_LIB_DIR, `${name}.mjs`)).href);
  } catch {
    return null;
  }
}

/** Fixture JSON fictive. Pas d'import attribute : compatible Node 22 et 24. */
export function loadFixture(name) {
  return JSON.parse(readFileSync(path.join(FIXTURES_DIR, name), 'utf8'));
}

export const policy = () => loadFixture('s05-policy.json');
export const accounts = () => loadFixture('s05-accounts.json').accounts;
export const routes = () => loadFixture('s05-routes.json');
export const msg = (code) => {
  const cat = loadFixture('s05-messages.json').messages;
  if (!(code in cat)) throw new Error(`code de message inconnu dans le contrat : ${code}`);
  return cat[code];
};

/** Message d'assertion homogene pour tout comportement S05 non encore ecrit. */
export const missing = (module) =>
  `comportement S05 manquant : app/lib/mfa/${module}.mjs (a implementer en 05.4 ; rouge fonctionnel attendu en 05.3)`;

/** Construit une session fictive d'operateur (aucun secret, aucun compte reel). */
export function fakeSession(accountId, extra = {}) {
  const a = accounts().find((x) => x.id === accountId);
  if (!a) throw new Error(`compte fictif inconnu du contrat : ${accountId}`);
  return {
    subject: accountId,
    profile: a.profile,
    authenticated: true,
    canInitiateRecovery: a.canInitiateRecovery,
    canApproveRecovery: a.canApproveRecovery,
    sessionId: `session-fictive-${accountId}`,
    ...extra,
  };
}

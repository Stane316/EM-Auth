// ============================================================================
// EM AUTH - S06.3 - Helper de chargement (tests-first).
// ----------------------------------------------------------------------------
// Charge un module de comportement S06 (app/lib/lifecycle/<nom>.mjs) qui SERA
// ecrit en 06.4. S'il est absent, retourne null : le test echoue alors par une
// assertion "comportement manquant" (ROUGE FONCTIONNEL), jamais par un crash du
// harness ni un MODULE_NOT_FOUND (qui serait une panne, donc BLOCKED).
// Meme principe que app/tests-s05/load-s05.mjs et app/tests/load-bff.mjs.
// ----------------------------------------------------------------------------
// NIVEAUX DE PREUVE : ce helper ne sert qu'au niveau DOUBLES / logique pure.
// Un IdP reel, une API reellement executee, une replique, un cache ou une horloge
// verifiee ne sont PAS charges ici : ils sont declares SKIP avec un motif
// explicite (08-niveaux-preuve), jamais comptes comme PASS.
// ----------------------------------------------------------------------------
// AUCUN SECRET : les jetons fictifs sont des DESCRIPTEURS (kind, exp, fictif).
// Aucune valeur de jeton, cookie, code ou mot de passe n'est fabriquee ni lue.
// ============================================================================
import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TESTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const LIFECYCLE_DIR = path.resolve(TESTS_DIR, '../lib/lifecycle');
const S04_LIB_DIR = path.resolve(TESTS_DIR, '../lib');
const FIXTURES_DIR = path.resolve(TESTS_DIR, '../fixtures');

/** Comportement S06 attendu en 06.4. null = absent = rouge fonctionnel en aval. */
export async function loadLifecycle(name) {
  try {
    return await import(pathToFileURL(path.join(LIFECYCLE_DIR, `${name}.mjs`)).href);
  } catch {
    return null;
  }
}

/** Module S04 deja present dans le depot. null ici = regression, pas rouge attendu. */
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

export const contract = () => loadFixture('s06-contract.json');
export const scenarios = () => loadFixture('s06-scenarios.json').scenarios;
export const scenario = (id) => {
  const s = scenarios().find((x) => x.id === id);
  if (!s) throw new Error(`scenario inconnu du catalogue S06 : ${id}`);
  return s;
};

/** Message d'assertion homogene pour tout comportement S06 non encore ecrit. */
export const missing = (module) =>
  `comportement S06 manquant : app/lib/lifecycle/${module}.mjs (a implementer en 06.4 ; rouge fonctionnel attendu en 06.3)`;

/** Compte cible dedie, fictif. Les 5 comptes S05 et l'admin sont interdits (Q2). */
export function targetAccount(extra = {}) {
  const c = contract().compteCible;
  return {
    id: c.id,
    fictif: true,
    enabled: true,
    roles: [...c.rolesInitiaux],
    ...extra,
  };
}

/** Session BFF fictive. `roles` est un INSTANTANE, comme dans app/lib/authz.mjs. */
export function fakeSession(extra = {}) {
  const a = targetAccount();
  return {
    id: 'session-fictive-cible',
    subject: a.id,
    fictif: true,
    authenticated: true,
    roles: [...a.roles],
    createdAt: 0,
    ...extra,
  };
}

/**
 * Descripteur de jeton FICTIF : aucune valeur de jeton n'existe ici.
 * Seul `exp` est utile au protocole de mesure. Aucun secret n'est manipule.
 */
export function fakeTokenDescriptor(kind, expOffsetMs = 300000, now = 0) {
  return { kind, fictif: true, exp: now + expOffsetMs, revoked: false };
}

/** Ordre de retrait fictif, autorise et horodate (t0). */
export function fakeOrder(extra = {}) {
  return {
    id: 'ordre-fictif-001',
    authorizedBy: 'autorite-fictive',
    authorized: true,
    target: contract().compteCible.id,
    t0: 0,
    ...extra,
  };
}

/** Cible observable fictive pour le protocole de mesure. */
export function fakeTarget(id) {
  const all = [...contract().cibles.mesurees, ...contract().cibles.consequence];
  const t = all.find((x) => x.id === id);
  if (!t) throw new Error(`cible inconnue du contrat S06 : ${id}`);
  return { ...t, observed: true };
}

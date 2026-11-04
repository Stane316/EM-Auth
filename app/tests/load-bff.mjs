// ============================================================================
// EM AUTH - S04.3 - Helper de chargement du BFF (tests-first).
// ----------------------------------------------------------------------------
// Charge un module du BFF (app/lib/<nom>.mjs) qui SERA implemente en 04.4.
// S'il est absent, retourne null : le test echoue alors par une assertion
// "comportement manquant" (ROUGE fonctionnel), pas par un crash du harness.
// Ceci distingue le rouge fonctionnel (BFF absent) de la panne d'infrastructure.
// ============================================================================
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TESTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const LIB_DIR = path.resolve(TESTS_DIR, '../lib');
const FIXTURES_DIR = path.resolve(TESTS_DIR, '../fixtures');

export async function loadBff(name) {
  try {
    return await import(pathToFileURL(path.join(LIB_DIR, `${name}.mjs`)).href);
  } catch {
    return null; // module absent -> comportement manquant (rouge fonctionnel en aval)
  }
}

// Lecture d'une fixture JSON (fictive). Pas d'import attribute : compatible Node 22/24.
export function loadFixture(name) {
  return JSON.parse(readFileSync(path.join(FIXTURES_DIR, name), 'utf8'));
}

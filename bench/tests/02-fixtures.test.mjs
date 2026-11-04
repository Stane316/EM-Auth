// ============================================================================
// S03.3 — Tests « separation des donnees fictives » (TEST-FIRST).
// ----------------------------------------------------------------------------
// Ecrits AVANT les jeux fictifs (bench/fixtures/), produits en S03.4.
// Attendu en S03.3 : ROUGE fonctionnel (fixtures/controle absents).
// Cas negatif inclus : un domaine non reserve (donnee potentiellement reelle)
// doit etre refuse par le controle. Meme assertion rejouee en S03.4.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const fixturesDir = fileURLToPath(new URL('../fixtures/', import.meta.url));
const listFixtures = () =>
  existsSync(fixturesDir) ? readdirSync(fixturesDir).filter((f) => f.endsWith('.json')) : [];

// Controle de separation : un email de fixture doit utiliser un domaine reserve.
function isReservedDomain(domain) {
  const d = domain.toLowerCase();
  return (
    d === 'example.com' || d === 'example.org' || d === 'example.net' ||
    d.endsWith('.test') || d.endsWith('.example') || d === 'localhost'
  );
}

test('T-07 — le dossier de fixtures synthetiques existe et est non vide', () => {
  assert.ok(
    existsSync(fixturesDir),
    'bench/fixtures/ absent : jeux fictifs non encore produits (attendu en S03.3, seront fournis en S03.4)'
  );
  assert.ok(listFixtures().length > 0, 'au moins une fixture .json attendue');
});

test('T-08 — fixtures marquees synthetiques et domaines reserves uniquement', () => {
  assert.ok(existsSync(fixturesDir), 'bench/fixtures/ manquant');
  const files = listFixtures();
  assert.ok(files.length > 0, 'fixtures manquantes');
  for (const f of files) {
    const content = readFileSync(new URL(`../fixtures/${f}`, import.meta.url), 'utf8');
    assert.match(content, /synthetic|fictif|exemple|example/i, `fixture ${f} : marqueur synthetique attendu`);
    const emails = content.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [];
    for (const e of emails) {
      const domain = e.split('@')[1];
      assert.ok(
        isReservedDomain(domain),
        `fixture ${f} : domaine non reserve detecte (${domain}) — donnee potentiellement reelle, refusee`
      );
    }
  }
});

test('T-08neg — cas negatif : le controle refuse un domaine non reserve', () => {
  // Le controle de separation doit REJETER un domaine reel (pas example.*).
  assert.equal(isReservedDomain('gmail.com'), false, 'gmail.com doit etre refuse');
  assert.equal(isReservedDomain('entreprise.com'), false, 'entreprise.com doit etre refuse');
  // Et ACCEPTER les domaines reserves.
  assert.equal(isReservedDomain('example.com'), true, 'example.com doit etre accepte');
  assert.equal(isReservedDomain('bench.test'), true, 'bench.test doit etre accepte');
});

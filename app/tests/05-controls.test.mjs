// ============================================================================
// EM AUTH - S04.3 - Tests-first : CONTROLES (deja PASS par refus sur, a conserver).
// ----------------------------------------------------------------------------
// Ces tests ne dependent PAS du BFF manquant : ils controlent les fixtures et les
// detecteurs (donnees fictives, secrets). Ils peuvent donc etre VERTS des 04.3.
// Conformement a la fiche : "un refus sur peut deja faire passer un test negatif :
// le conserver, ne pas affaiblir l'assertion pour obtenir artificiellement rouge."
// Les faux secrets sont construits par concatenation (anti push-protection).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadFixture } from './load-bff.mjs';

const RESERVED_DOMAINS = ['example.com', 'example.org', 'example.net', 'example.invalid', 'invalid', 'localhost'];
function isReservedDomain(email) {
  const domain = String(email).split('@')[1] || '';
  return RESERVED_DOMAINS.some((d) => domain === d || domain.endsWith('.' + d));
}
// Detecteur de secrets reels (motifs), applique aux fixtures/config.
// Motifs construits par concatenation (aucune chaine littérale de type secret,
// anti push-protection GitHub), comme en S03.
const SECRET_PATTERNS = [
  new RegExp('-----BEGIN ' + '[A-Z ]*PRIVATE KEY-----'),
  new RegExp('AKIA' + '[0-9A-Z]{16}'),
];
function hasRealSecret(text) {
  return SECRET_PATTERNS.some((p) => p.test(text));
}

test('CONTROLE-01 — fixtures marquées synthétiques et domaines réservés uniquement', () => {
  const cfg = loadFixture('lab-config.json');
  const users = loadFixture('users.json');
  assert.equal(cfg.synthetic, true, 'lab-config marqué synthétique');
  assert.equal(users.synthetic, true, 'users marqué synthétique');
  for (const u of users.users) {
    assert.ok(isReservedDomain(u.email), `domaine réservé requis pour ${u.email}`);
  }
});

test('CONTROLE-02 — aucun secret réel dans les fixtures de laboratoire', () => {
  const cfg = JSON.stringify(loadFixture('lab-config.json'));
  const users = JSON.stringify(loadFixture('users.json'));
  assert.equal(hasRealSecret(cfg), false, 'pas de secret réel dans lab-config');
  assert.equal(hasRealSecret(users), false, 'pas de secret réel dans users');
});

test('CONTROLE-03neg — le détecteur rejette un faux secret synthétique (cas négatif)', () => {
  // Faux secret construit par concatenation (jamais un vrai secret, anti push-protection).
  const fakePem = '-----BEGIN ' + 'PRIVATE KEY-----\n' + 'x'.repeat(48) + '\n-----END ' + 'PRIVATE KEY-----';
  const fakeAws = 'AKIA' + 'A'.repeat(16);
  assert.equal(hasRealSecret(fakePem), true, 'le détecteur détecte le faux PEM');
  assert.equal(hasRealSecret(fakeAws), true, 'le détecteur détecte la fausse clé AWS');
  assert.equal(hasRealSecret('alice@example.com'), false, 'un email fictif n est pas un secret');
});

test('CONTROLE-04neg — le contrôle de domaine refuse un domaine non réservé (cas négatif)', () => {
  assert.equal(isReservedDomain('user@realcorp.com'), false, 'domaine réel refusé');
  assert.equal(isReservedDomain('alice@example.com'), true, 'domaine réservé accepté');
});

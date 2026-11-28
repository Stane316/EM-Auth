// ============================================================================
// EM AUTH - S04.3 - Tests-first : transaction OIDC, state, redirect URI, PKCE.
// ----------------------------------------------------------------------------
// Scenarios S04-T01 (nominal), S04-T02 (state), S04-T05 (redirect/PKCE).
// NIVEAU : DOUBLES (logique pure du BFF, sans Keycloak reel). Le comportement
// (app/lib/oidc.mjs) SERA implemente en 04.4. Tant qu'il est absent, ces tests
// echouent par "comportement manquant" = ROUGE fonctionnel (environnement Node
// valide), PAS une panne d'infrastructure. Memes assertions rejouees en 04.4.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { loadBff, loadFixture } from './load-bff.mjs';

const cfg = loadFixture('lab-config.json');
const txInput = {
  issuer: cfg.issuer,
  clientId: cfg.clientId,
  redirectUri: cfg.redirectUri,
  scope: cfg.scope,
};

test('S04-T01 — transaction nominale Code+PKCE S256 (state/nonce/verifier imprevisibles, challenge et URL conformes)', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  assert.equal(typeof oidc.createLoginTransaction, 'function', 'createLoginTransaction attendu');
  const tx = oidc.createLoginTransaction(txInput);
  // Valeurs imprevisibles et distinctes (RFC 7636 : verifier 43-128 car.)
  assert.ok(tx.state && tx.state.length >= 32, 'state imprevisible (>= 32 caracteres)');
  assert.ok(tx.nonce && tx.nonce.length >= 32, 'nonce imprevisible (>= 32 caracteres)');
  assert.ok(tx.codeVerifier && tx.codeVerifier.length >= 43, 'code_verifier RFC 7636 (>= 43)');
  assert.notEqual(tx.state, tx.nonce, 'state et nonce distincts');
  // PKCE S256 : challenge = BASE64URL(SHA256(verifier))
  const expectedChallenge = createHash('sha256').update(tx.codeVerifier).digest('base64url');
  assert.equal(tx.codeChallenge, expectedChallenge, 'code_challenge = S256(code_verifier)');
  // URL d'autorisation conforme au contrat (Code + PKCE, pas d'implicit)
  const url = new URL(tx.authorizationUrl);
  assert.equal(url.searchParams.get('response_type'), 'code', 'response_type=code (pas token)');
  assert.equal(url.searchParams.get('client_id'), cfg.clientId);
  assert.equal(url.searchParams.get('redirect_uri'), cfg.redirectUri);
  assert.equal(url.searchParams.get('code_challenge_method'), 'S256');
  assert.equal(url.searchParams.get('code_challenge'), tx.codeChallenge);
  assert.equal(url.searchParams.get('state'), tx.state);
  assert.equal(url.searchParams.get('nonce'), tx.nonce);
  assert.ok(url.searchParams.get('scope').includes('openid'), 'scope openid present');
});

test('S04-T02 — state erroné ou absent refusé ; transaction à usage unique (rejeu refusé)', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const tx = oidc.createLoginTransaction(txInput);
  // Comparaison : correct accepte, erroné/absent/vide refusé
  assert.equal(oidc.isStateValid(tx.state, tx.state), true, 'state correct accepte');
  assert.equal(oidc.isStateValid('state-attaquant', tx.state), false, 'state erroné refusé');
  assert.equal(oidc.isStateValid(undefined, tx.state), false, 'state absent refusé');
  assert.equal(oidc.isStateValid('', tx.state), false, 'state vide refusé');
  // Usage unique : la transaction est consommée une seule fois (anti-rejeu)
  const store = oidc.createTransactionStore();
  store.save(tx);
  assert.ok(store.consume(tx.state), 'première consommation retourne la transaction');
  assert.equal(store.consume(tx.state), null, 'rejeu du même state refusé (usage unique)');
  assert.equal(store.consume('state-inconnu'), null, 'state inconnu refusé');
});

test('S04-T05a — redirect URI : correspondance exacte uniquement (pas de préfixe/wildcard/open redirect)', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const registered = cfg.registeredRedirectUris;
  assert.equal(oidc.isRedirectUriAllowed(cfg.redirectUri, registered), true, 'URI exacte enregistrée acceptée');
  assert.equal(oidc.isRedirectUriAllowed(cfg.redirectUri + '/extra', registered), false, 'segment ajouté refusé');
  assert.equal(oidc.isRedirectUriAllowed(cfg.redirectUri + '?x=1', registered), false, 'query ajoutée refusée');
  assert.equal(oidc.isRedirectUriAllowed('http://localhost:3000/evil', registered), false, 'chemin différent refusé');
  assert.equal(oidc.isRedirectUriAllowed('http://evil.example/callback', registered), false, 'domaine attaquant refusé');
});

test('S04-T05b — PKCE S256 : bon code_verifier accepté, mauvais vérificateur refusé', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant (a implementer en 04.4)');
  const verifier = 'v'.repeat(64);
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  assert.equal(oidc.verifyPkceS256(verifier, challenge), true, 'bon vérificateur accepté');
  assert.equal(oidc.verifyPkceS256('w'.repeat(64), challenge), false, 'mauvais vérificateur refusé');
  assert.equal(oidc.verifyPkceS256('', challenge), false, 'vérificateur vide refusé');
});

test('S04-T02b — transaction OIDC liée au navigateur : liaison absente/erronée refusée sans consommation', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant');
  const binding = 'b'.repeat(43);
  const tx = { state: 's'.repeat(43), browserBinding: binding };
  const store = oidc.createTransactionStore();
  store.save(tx);
  assert.equal(store.consume(tx.state), null, 'liaison absente refusée');
  assert.equal(store.consume(tx.state, 'x'.repeat(43)), null, 'liaison autre navigateur refusée');
  assert.equal(store.consume(tx.state, binding), tx, 'navigateur lié accepte une fois');
  assert.equal(store.consume(tx.state, binding), null, 'transaction consommée, aucun rejeu');
});

test('S04-T02c — transaction OIDC expirée refusée', async () => {
  const oidc = await loadBff('oidc');
  assert.ok(oidc, 'comportement BFF oidc manquant');
  let now = 1000;
  const store = oidc.createTransactionStore({ ttlMs: 50, now: () => now });
  const tx = { state: 's'.repeat(43) };
  store.save(tx);
  now = 1050;
  assert.equal(store.consume(tx.state), null, 'à l’expiration, la transaction ne peut plus être consommée');
});

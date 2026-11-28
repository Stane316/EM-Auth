// ============================================================================
// S07 — regressions HTTP autour des entrées non fiables et du retour OIDC.
// NIVEAU : HTTP local en processus réel, avec doubles explicites des appels OIDC.
// Aucune connexion à Keycloak ni preuve d'intégration avec un IdP réel.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createApp } from '../server.mjs';

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(path.join(APP_DIR, 'fixtures/lab-config.json'), 'utf8'));

async function startServer(t, app) {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  return `http://127.0.0.1:${server.address().port}`;
}

test('S07-HTTP-01 — cookie malformé traité comme absent, sans erreur HTTP 500', async (t) => {
  const base = await startServer(t, createApp({ clientSecret: 'test-only' }));
  const response = await fetch(`${base}/api/notes`, {
    headers: { cookie: 'emauth_sid=%E0%A4%A' },
  });
  assert.equal(response.status, 401, 'cookie invalide => session absente, refus 401 normal');
  assert.match(response.headers.get('content-type') || '', /application\/json/);
});

test('S07-HTTP-02 — callback OIDC lié au navigateur, résistant au Host forgé et au rejeu', async (t) => {
  const state = 's'.repeat(43);
  let exchanges = 0;
  let callbackSeen;
  const oidc = {
    async getOidcConfig() { return { synthetic: true }; },
    async buildLoginRedirect() {
      return {
        state,
        nonce: 'n'.repeat(43),
        codeVerifier: 'v'.repeat(64),
        authorizationUrl: 'https://idp.example.invalid/authorize?response_type=code',
      };
    },
    async exchangeAuthorizationCode(_config, callbackUrl, parameters) {
      exchanges += 1;
      callbackSeen = { url: callbackUrl, parameters };
      return {
        tokens: { access_token: 'synthetic-access', id_token: 'synthetic-id', refresh_token: 'synthetic-refresh' },
        claims: { sub: 'alice@example.invalid', realm_access: { roles: ['reader'] } },
      };
    },
    extractLabRoles(claims) { return claims.realm_access.roles; },
  };

  const base = await startServer(t, createApp({ clientSecret: 'test-only', oidc }));
  const login = await fetch(`${base}/auth/login`, { redirect: 'manual' });
  assert.equal(login.status, 302, 'l’initiation redirige vers l’IdP simulé');
  assert.equal(login.headers.get('location'), 'https://idp.example.invalid/authorize?response_type=code');

  const setCookies = login.headers.getSetCookie();
  const bindingCookie = setCookies.find((cookie) => cookie.startsWith(`emauth_oidc_tx_${state}=`));
  assert.ok(bindingCookie, 'cookie de liaison state-spécifique émis');
  assert.match(bindingCookie, /HttpOnly/i);
  assert.match(bindingCookie, /SameSite=Lax/i);
  assert.match(bindingCookie, /Path=\/auth\/callback/i);
  assert.match(bindingCookie, /Max-Age=300/i);
  const cookiePair = bindingCookie.split(';', 1)[0];

  const callback = `${base}/auth/callback?code=synthetic-code&state=${state}`;
  const wrongBrowser = await fetch(callback, {
    redirect: 'manual',
    headers: { cookie: `emauth_oidc_tx_${state}=wrong-binding`, host: 'attacker.invalid' },
  });
  assert.equal(wrongBrowser.status, 400, 'state d’un autre navigateur refusé');
  assert.equal(exchanges, 0, 'aucun échange de code avant la liaison navigateur');

  const validBrowser = await fetch(callback, {
    redirect: 'manual',
    headers: { cookie: cookiePair, host: 'attacker.invalid' },
  });
  assert.equal(validBrowser.status, 302, 'le navigateur lié termine le retour OIDC');
  assert.equal(validBrowser.headers.get('location'), '/');
  assert.equal(exchanges, 1, 'un seul échange autorisé');
  assert.equal(callbackSeen.url.origin, new URL(cfg.redirectUri).origin, 'Host client ne modifie pas l’URI de callback');
  assert.equal(callbackSeen.url.pathname, new URL(cfg.redirectUri).pathname);
  assert.equal(callbackSeen.parameters.expectedState, state);
  assert.equal(callbackSeen.parameters.expectedNonce, 'n'.repeat(43));

  const sessionCookie = validBrowser.headers.getSetCookie().find((cookie) => cookie.startsWith('emauth_sid='));
  assert.ok(sessionCookie, 'cookie de session émis après échange réussi');
  assert.match(sessionCookie, /HttpOnly/i);
  assert.match(sessionCookie, /SameSite=Lax/i);
  assert.ok(validBrowser.headers.getSetCookie().some((cookie) => cookie.startsWith(`emauth_oidc_tx_${state}=`) && /Expires=/i.test(cookie)),
    'cookie de transaction effacé après consommation');

  const replay = await fetch(callback, { redirect: 'manual', headers: { cookie: cookiePair } });
  assert.equal(replay.status, 400, 'transaction déjà consommée refusée');
  assert.equal(exchanges, 1, 'le rejeu ne déclenche aucun nouvel échange');
});

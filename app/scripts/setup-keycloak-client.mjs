// ============================================================================
// EM AUTH - S04.4 - Setup du client/realm labo dans le Keycloak du banc (REEL).
// ----------------------------------------------------------------------------
// A executer SUR LE POSTE, banc demarre (bench/). Cree de facon IDEMPOTENTE :
//   * le realm emauth-lab ;
//   * les roles de realm reader / writer ;
//   * le client confidentiel emauth-bff-lab (redirect URI EXACTE, Code+PKCE S256,
//     pas de ROPC/direct grant, pas d'implicit) ;
//   * un mapper pour inclure les roles de realm dans l'ID token ;
//   * les utilisateurs fictifs alice (reader) et bob (aucun role).
// Genere les mots de passe labo + recupere le client_secret, et ecrit le tout
// dans app/lab-secrets.json (IGNORE par git : aucun secret dans le depot).
//
// Authentification admin : obtenir un jeton via le client admin-cli (grant
// password). C'est de l'automatisation d'admin, PAS le flux utilisateur du BFF
// (le BFF, lui, n'utilise que Code+PKCE, jamais ROPC). Identifiants admin lus
// depuis KC_ADMIN_USER / KC_ADMIN_PASSWORD (env ou bench/.env, hors depot).
// ============================================================================
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(readFileSync(path.join(APP_DIR, 'fixtures/lab-config.json'), 'utf8'));
const usersFixture = JSON.parse(readFileSync(path.join(APP_DIR, 'fixtures/users.json'), 'utf8'));

const KC_BASE = process.env.EMAUTH_KC_BASE || 'http://localhost:8080';
const REALM = cfg.issuer.split('/realms/')[1]; // emauth-lab

function loadBenchEnv() {
  const p = path.resolve(APP_DIR, '../bench/.env');
  const env = {};
  if (existsSync(p)) {
    for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m && !line.trim().startsWith('#')) env[m[1]] = m[2];
    }
  }
  return env;
}
const benchEnv = loadBenchEnv();
const ADMIN_USER = process.env.KC_ADMIN_USER || benchEnv.KC_ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.KC_ADMIN_PASSWORD || benchEnv.KC_ADMIN_PASSWORD;

function randomPassword() {
  return randomBytes(18).toString('base64url'); // fictif, labo uniquement
}

async function kc(pathname, { method = 'GET', token, body, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  let payload;
  if (form) {
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
    payload = new URLSearchParams(form).toString();
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const r = await fetch(KC_BASE + pathname, { method, headers, body: payload });
  return r;
}

async function main() {
  if (!ADMIN_PASSWORD) {
    console.error('[setup] KC_ADMIN_PASSWORD absent (env ou bench/.env). Banc demarre requis.');
    process.exit(1);
  }

  // 1. Jeton admin (admin-cli, grant password — automatisation d'admin uniquement).
  const tokRes = await kc('/realms/master/protocol/openid-connect/token', {
    method: 'POST',
    form: { grant_type: 'password', client_id: 'admin-cli', username: ADMIN_USER, password: ADMIN_PASSWORD },
  });
  if (!tokRes.ok) {
    console.error('[setup] Echec authentification admin (HTTP ' + tokRes.status + '). Verifiez le banc et les identifiants.');
    process.exit(1);
  }
  const adminToken = (await tokRes.json()).access_token;

  // 2. Realm (idempotent).
  let realmExists = (await kc('/admin/realms/' + REALM, { token: adminToken })).ok;
  if (!realmExists) {
    const r = await kc('/admin/realms', { method: 'POST', token: adminToken, body: { realm: REALM, enabled: true } });
    if (!r.ok && r.status !== 409) throw new Error('creation realm: HTTP ' + r.status);
    console.log('[setup] realm cree : ' + REALM);
  } else {
    console.log('[setup] realm deja present : ' + REALM);
  }

  // 3. Roles de realm (idempotent).
  for (const role of ['reader', 'writer']) {
    const r = await kc('/admin/realms/' + REALM + '/roles', { method: 'POST', token: adminToken, body: { name: role } });
    if (!r.ok && r.status !== 409) throw new Error('creation role ' + role + ': HTTP ' + r.status);
  }
  console.log('[setup] roles reader/writer prets.');

  // 4. Client confidentiel (idempotent).
  let clientsRes = await kc('/admin/realms/' + REALM + '/clients?clientId=' + encodeURIComponent(cfg.clientId), { token: adminToken });
  let clients = await clientsRes.json();
  let clientUuid;
  if (clients.length === 0) {
    const createRes = await kc('/admin/realms/' + REALM + '/clients', {
      method: 'POST', token: adminToken,
      body: {
        clientId: cfg.clientId,
        protocol: 'openid-connect',
        enabled: true,
        publicClient: false,              // confidentiel (client_secret cote serveur)
        standardFlowEnabled: true,        // Authorization Code
        implicitFlowEnabled: false,       // pas d'implicit
        directAccessGrantsEnabled: false, // pas de ROPC pour le BFF
        redirectUris: cfg.registeredRedirectUris, // EXACTE
        webOrigins: ['http://localhost:' + cfg.bffPort],
        attributes: { 'pkce.code.challenge.method': 'S256' }, // PKCE S256 impose
      },
    });
    if (!createRes.ok && createRes.status !== 409) throw new Error('creation client: HTTP ' + createRes.status);
    clientsRes = await kc('/admin/realms/' + REALM + '/clients?clientId=' + encodeURIComponent(cfg.clientId), { token: adminToken });
    clients = await clientsRes.json();
    console.log('[setup] client cree : ' + cfg.clientId);
  } else {
    console.log('[setup] client deja present : ' + cfg.clientId);
  }
  clientUuid = clients[0].id;

  // 5. Mapper : roles de realm dans l'ID token (idempotent par nom).
  const mappersRes = await kc('/admin/realms/' + REALM + '/clients/' + clientUuid + '/protocol-mappers/models', { token: adminToken });
  const mappers = await mappersRes.json();
  if (!mappers.some((m) => m.name === 'emauth-realm-roles')) {
    const r = await kc('/admin/realms/' + REALM + '/clients/' + clientUuid + '/protocol-mappers/models', {
      method: 'POST', token: adminToken,
      body: {
        name: 'emauth-realm-roles',
        protocol: 'openid-connect',
        protocolMapper: 'oidc-usermodel-realm-role-mapper',
        config: {
          'claim.name': 'realm_access.roles',
          'jsonType.label': 'String',
          multivalued: 'true',
          'id.token.claim': 'true',
          'access.token.claim': 'true',
          'userinfo.token.claim': 'true',
        },
      },
    });
    if (!r.ok && r.status !== 409) throw new Error('creation mapper: HTTP ' + r.status);
  }
  console.log('[setup] mapper roles -> ID token pret.');

  // 6. Utilisateurs fictifs + mots de passe generes + roles (idempotent).
  const labSecrets = { synthetic: true, note: 'Secrets de LABO fictifs. IGNORE par git. Ne jamais committer ni publier.' };
  for (const u of usersFixture.users) {
    const username = u.email.split('@')[0];
    let searchRes = await kc('/admin/realms/' + REALM + '/users?username=' + encodeURIComponent(username), { token: adminToken });
    let found = await searchRes.json();
    const isNewUser = found.length === 0;
    let userUuid;
    if (isNewUser) {
      const r = await kc('/admin/realms/' + REALM + '/users', {
        method: 'POST', token: adminToken,
        body: { username, email: u.email, enabled: true, emailVerified: true, firstName: username, lastName: 'labo' },
      });
      if (!r.ok && r.status !== 409) throw new Error('creation user ' + username + ': HTTP ' + r.status);
      searchRes = await kc('/admin/realms/' + REALM + '/users?username=' + encodeURIComponent(username), { token: adminToken });
      found = await searchRes.json();
      userUuid = found[0].id;
      // Mot de passe labo genere, non temporaire (pour le test scripte). Stocke
      // uniquement parce que l'utilisateur est NOUVEAU (mot de passe reellement pose).
      const password = randomPassword();
      const pw = await kc('/admin/realms/' + REALM + '/users/' + userUuid + '/reset-password', {
        method: 'PUT', token: adminToken, body: { type: 'password', value: password, temporary: false },
      });
      if (!pw.ok) throw new Error('mot de passe ' + username + ': HTTP ' + pw.status);
      labSecrets[username + 'Password'] = password;
      console.log('[setup] utilisateur cree : ' + username);
    } else {
      userUuid = found[0].id;
      // Utilisateur existant : on ne touche PAS a son mot de passe ; on conservera
      // celui de lab-secrets.json s'il existe (etape 8).
      console.log('[setup] utilisateur deja present : ' + username + ' (mot de passe conserve)');
    }
    // Roles de realm (assignation idempotente).
    if (u.roles.length > 0) {
      const roleObjs = [];
      for (const rn of u.roles) {
        const rr = await kc('/admin/realms/' + REALM + '/roles/' + rn, { token: adminToken });
        if (rr.ok) roleObjs.push(await rr.json());
      }
      if (roleObjs.length) {
        await kc('/admin/realms/' + REALM + '/users/' + userUuid + '/role-mappings/realm', { method: 'POST', token: adminToken, body: roleObjs });
      }
    }
  }

  // 7. Secret client (recupere, pas regenere si deja existant).
  const secretRes = await kc('/admin/realms/' + REALM + '/clients/' + clientUuid + '/client-secret', { token: adminToken });
  if (!secretRes.ok) throw new Error('recuperation client_secret: HTTP ' + secretRes.status);
  labSecrets.clientSecret = (await secretRes.json()).value;

  // 8. Ecriture lab-secrets.json (IGNORE par git). Aucun secret dans le depot.
  const secretsPath = path.join(APP_DIR, 'lab-secrets.json');
  // Conserver les mots de passe existants si l'utilisateur existait deja.
  if (existsSync(secretsPath)) {
    try {
      const prev = JSON.parse(readFileSync(secretsPath, 'utf8'));
      for (const u of usersFixture.users) {
        const username = u.email.split('@')[0];
        const key = username + 'Password';
        if (!labSecrets[key] && prev[key]) labSecrets[key] = prev[key];
      }
    } catch { /* ignore */ }
  }
  writeFileSync(secretsPath, JSON.stringify(labSecrets, null, 2) + '\n', 'utf8');

  console.log('[setup] Termine. lab-secrets.json ecrit (IGNORE par git).');
  console.log('[setup] issuer=' + cfg.issuer + ' client=' + cfg.clientId + ' redirect=' + cfg.redirectUri);
  console.log('[setup] Demarrez le BFF : npm start');
}

main().catch((e) => {
  // Journal sans secret : message d'erreur uniquement, pas de mot de passe/token.
  console.error('[setup] Echec : ' + (e && e.message ? e.message : 'erreur inconnue'));
  process.exit(1);
});

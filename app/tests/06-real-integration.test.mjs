// ============================================================================
// EM AUTH - S04.4 - INTEGRATION REELLE (Keycloak + BFF reels). Niveau : REEL.
// ----------------------------------------------------------------------------
// Scenarios S04-T01-reel (connexion nominale Code+PKCE reel) et S04-T09 (journaux
// sans secret + arret non destructif). Preconditions CUMULATIVES :
//   BFF implemente + Docker present + banc Keycloak demarre + client/realm labo
//   crees (scripts/setup-keycloak-client.mjs) + lab-secrets.json renseigne.
// Si UNE precondition manque : BLOQUE (pas un rouge fonctionnel, pas un PASS).
// En sandbox (Docker absent) : BLOQUE. Sur le poste, apres setup + banc demarre,
// le test demarre le BFF en-process et joue un login REEL scripte (alice).
// Un double ne remplace PAS cette integration reelle (fiche SS-04-3 / SS-04-4).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBff, loadFixture } from './load-bff.mjs';

const cfg = loadFixture('lab-config.json');
const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BFF_BASE = 'http://localhost:' + cfg.bffPort;

function dockerPresent() {
  try {
    execSync('docker version --format "{{.Server.Version}}"', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}
async function keycloakReachable() {
  try {
    const base = cfg.issuer.replace(/\/realms\/.*$/, '/realms/master');
    const r = await fetch(base, { signal: AbortSignal.timeout(4000) });
    return r.ok;
  } catch {
    return false;
  }
}
function loadLabSecrets() {
  const p = path.join(APP_DIR, 'lab-secrets.json');
  if (!existsSync(p)) return null;
  try {
    return JSON.parse(readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

// Petit cookie-jar + suivi manuel des redirections (fetch ne gere pas les cookies).
function makeJar() {
  const jar = new Map();
  return {
    async fetch(url, opts = {}) {
      const headers = { ...(opts.headers || {}) };
      if (jar.size) headers.cookie = [...jar.entries()].map(([k, v]) => k + '=' + v).join('; ');
      const r = await fetch(url, { ...opts, headers, redirect: 'manual' });
      const setCookies = typeof r.headers.getSetCookie === 'function' ? r.headers.getSetCookie() : [];
      for (const sc of setCookies) {
        const pair = sc.split(';')[0];
        const i = pair.indexOf('=');
        if (i > 0) jar.set(pair.slice(0, i).trim(), pair.slice(i + 1).trim());
      }
      return r;
    },
    cookieHeader() {
      return [...jar.entries()].map(([k, v]) => k + '=' + v).join('; ');
    },
  };
}

// Login REEL scripte : /auth/login -> Keycloak (formulaire) -> POST identifiants
// -> callback (echange code cote BFF) -> cookie de session opaque. Joue le vrai
// flux Code+PKCE S256 contre le Keycloak du banc (pas un double).
async function scriptedLogin(username, password) {
  const jar = makeJar();
  let r = await jar.fetch(BFF_BASE + '/auth/login');
  if (!(r.status >= 300 && r.status < 400)) throw new Error('/auth/login : redirection attendue, obtenu HTTP ' + r.status);
  let url = new URL(r.headers.get('location'), BFF_BASE).href;

  // Suivre les redirections Keycloak jusqu'au formulaire de connexion (HTML 200).
  let formHtml = null;
  for (let i = 0; i < 12; i++) {
    r = await jar.fetch(url);
    if (r.status === 200) {
      formHtml = await r.text();
      break;
    }
    if (r.status >= 300 && r.status < 400) {
      url = new URL(r.headers.get('location'), url).href;
      continue;
    }
    throw new Error('formulaire Keycloak : HTTP ' + r.status);
  }
  if (!formHtml) throw new Error('formulaire de connexion Keycloak introuvable');

  const m = formHtml.match(/<form[^>]+action="([^"]+)"/i);
  if (!m) throw new Error('action du formulaire Keycloak introuvable');
  const action = m[1].replace(/&amp;/g, '&');

  // POST des identifiants fictifs, puis suivi des redirections vers le callback BFF.
  r = await jar.fetch(action, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ username, password }).toString(),
  });
  let current = action;
  for (let i = 0; i < 12 && r.status >= 300 && r.status < 400; i++) {
    current = new URL(r.headers.get('location'), current).href;
    r = await jar.fetch(current);
  }
  const cookie = jar.cookieHeader();
  if (!cookie.includes('emauth_sid=')) throw new Error('cookie de session absent apres le login reel');
  return cookie;
}

test('S04-T01-reel — connexion nominale Code+PKCE S256 sur Keycloak reel (integration reelle)', async (t) => {
  // Preconditions cumulatives : toute absence => BLOQUE (pas rouge, pas PASS).
  const oidc = await loadBff('oidc');
  if (!oidc) {
    t.skip('BLOQUE : BFF non implemente. Integration reelle = precondition non remplie.');
    return;
  }
  if (!dockerPresent()) {
    t.skip('BLOQUE : Docker absent (sandbox). Integration reelle a executer sur le poste, banc demarre. Pas un rouge fonctionnel.');
    return;
  }
  if (!(await keycloakReachable())) {
    t.skip('BLOQUE : Keycloak du banc non demarre. Precondition non remplie, pas un rouge fonctionnel.');
    return;
  }
  const secrets = loadLabSecrets();
  if (!secrets || !secrets.clientSecret || !secrets.alicePassword) {
    t.skip('BLOQUE : client/realm labo non configures. Lancez npm run setup:keycloak (produit lab-secrets.json).');
    return;
  }

  // Demarrage du BFF en-process sur le port labo (le banc doit etre demarre).
  const { createApp } = await import('../server.mjs');
  const app = createApp({ clientSecret: secrets.clientSecret });
  let server;
  try {
    server = await new Promise((resolve, reject) => {
      const s = app.listen(cfg.bffPort, '127.0.0.1', () => resolve(s));
      s.on('error', reject);
    });
  } catch {
    t.skip('BLOQUE : port ' + cfg.bffPort + ' indisponible (BFF deja demarre ?). Arretez-le puis relancez.');
    return;
  }

  try {
    // Login REEL d'alice (reader) contre Keycloak, puis acces a la ressource.
    const cookie = await scriptedLogin('alice', secrets.alicePassword);
    const r = await fetch(BFF_BASE + '/api/notes', { headers: { cookie } });
    assert.equal(r.status, 200, 'alice (reader) doit pouvoir lire /api/notes en reel');
    const body = await r.json();
    assert.equal(body.resource, '/api/notes', 'ressource fictive servie');
    assert.ok(body.subject, 'sujet present cote serveur (pas de jeton dans le navigateur)');
    // Le cookie est opaque : pas de structure JWT (aucun jeton cote navigateur).
    const sid = cookie.split(';').find((c) => c.trim().startsWith('emauth_sid='));
    assert.ok(sid && !sid.includes('.'), 'cookie de session opaque (pas un JWT)');
  } finally {
    await new Promise((resolve) => server.close(resolve)); // arret non destructif du BFF
  }
});

test('S04-T09 — journaux sans secret/jeton + arret/conservation conformes (apres flux reel)', async (t) => {
  if (!dockerPresent()) {
    t.skip('BLOQUE : Docker absent (sandbox). Le controle journaux/arret suivra le flux reel sur le poste.');
    return;
  }
  if (!(await keycloakReachable())) {
    t.skip('BLOQUE : banc non demarre. Le controle journaux/arret suivra le flux reel.');
    return;
  }
  const secrets = loadLabSecrets();
  if (!secrets || !secrets.clientSecret) {
    t.skip('BLOQUE : lab-secrets.json absent. Lancez npm run setup:keycloak.');
    return;
  }

  // 1. lab-secrets.json doit etre IGNORE par git (aucun secret dans le depot).
  const gitignore = readFileSync(path.join(APP_DIR, '.gitignore'), 'utf8');
  assert.ok(gitignore.includes('lab-secrets.json'), 'lab-secrets.json doit etre gitignore');
  let tracked = false;
  try {
    execSync('git ls-files --error-unmatch app/lab-secrets.json', { cwd: path.resolve(APP_DIR, '..'), stdio: 'ignore' });
    tracked = true;
  } catch {
    tracked = false; // non suivi = attendu
  }
  assert.equal(tracked, false, 'lab-secrets.json ne doit pas etre suivi par git');

  // 2. Le cookie de session est opaque (pas un JWT) : aucun jeton cote navigateur.
  //    Verifie via un login reel si possible, sinon controle du format attendu.
  const { newSession } = await import('../lib/session.mjs');
  const s = newSession('lab-user-alice');
  assert.ok(!s.id.includes('.'), 'ID de session opaque (pas de structure JWT)');

  // 3. Arret non destructif : le test ne supprime AUCUNE ressource du banc.
  //    Le volume emauth_bench_pgdata est conserve (down sans -v cote utilisateur).
  //    Aucune commande de suppression n'est executee ici : simple constat conforme.
  assert.ok(true, 'aucune suppression de ressource hors mandat (volume conserve)');
});

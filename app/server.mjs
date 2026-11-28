// ============================================================================
// EM AUTH - S04.4 - BFF + application synthetique (serveur REEL, Express 5).
// ----------------------------------------------------------------------------
// Niveau REEL : flux OIDC Code+PKCE S256 via openid-client (lib/keycloak.mjs),
// session serveur opaque (lib/session.mjs), CSRF (lib/csrf.mjs), autorisation
// cote ressource (lib/authz.mjs). Les jetons restent COTE SERVEUR ; le navigateur
// ne recoit qu'un cookie de session opaque (HttpOnly). Aucun jeton en URL/log.
//
// LABORATOIRE isole, fictif, 0 EUR. Liaison locale (127.0.0.1) par defaut : pas
// d'exposition publique. Le secret client vient de lab-secrets.json (IGNORE par
// git) ou de EMAUTH_CLIENT_SECRET ; jamais du depot. Contexte http://localhost
// (Q3) : allowInsecureRequests limite au labo, jamais exporte en production.
//
// Prerequis pour demarrer : banc Keycloak demarre + client/realm labo crees
// (scripts/setup-keycloak-client.mjs) + lab-secrets.json renseigne.
// createApp() est exporte pour le test d'integration reelle (demarrage en-process).
// ============================================================================
import express from 'express';
import { readFileSync, existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { getOidcConfig, buildLoginRedirect, exchangeAuthorizationCode, extractLabRoles } from './lib/keycloak.mjs';
import { newSession, sessionCookieOptions } from './lib/session.mjs';
import { issueCsrfToken, checkCsrfToken } from './lib/csrf.mjs';
import { canAccess } from './lib/authz.mjs';
import { createTransactionStore, OIDC_TRANSACTION_TTL_MS } from './lib/oidc.mjs';
import { createLabRouter } from './lab/s05-lab.mjs'; // S05.4 : ecrans du laboratoire MFA (fictif)

const APP_DIR = path.dirname(fileURLToPath(import.meta.url));
const cfg = JSON.parse(readFileSync(path.join(APP_DIR, 'fixtures/lab-config.json'), 'utf8'));
const COOKIE_NAME = 'emauth_sid';
const OIDC_TRANSACTION_COOKIE_PREFIX = 'emauth_oidc_tx_';
const OIDC_STATE_COOKIE_PATTERN = /^[A-Za-z0-9_-]{16,128}$/;

function oidcTransactionCookieName(state) {
  return typeof state === 'string' && OIDC_STATE_COOKIE_PATTERN.test(state)
    ? OIDC_TRANSACTION_COOKIE_PREFIX + state
    : null;
}

function oidcTransactionCookieOptions(profile) {
  return {
    httpOnly: true,
    sameSite: 'lax', // retour OIDC en navigation GET de premier niveau
    secure: profile === 'production',
    path: '/auth/callback',
  };
}

// Secret client : variable d'environnement prioritaire, sinon lab-secrets.json
// (fichier IGNORE par git, produit par le script de setup). Jamais du depot.
export function loadClientSecret() {
  if (process.env.EMAUTH_CLIENT_SECRET) return process.env.EMAUTH_CLIENT_SECRET;
  const p = path.join(APP_DIR, 'lab-secrets.json');
  if (existsSync(p)) {
    try {
      const s = JSON.parse(readFileSync(p, 'utf8'));
      if (s.clientSecret) return s.clientSecret;
    } catch { /* fichier illisible => secret absent, echec controle plus bas */ }
  }
  return null;
}

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i <= 0) continue;
    const name = part.slice(0, i).trim();
    const value = part.slice(i + 1).trim();
    try {
      out[name] = decodeURIComponent(value);
    } catch {
      // A malformed client cookie is treated as absent, never as a route error.
    }
  }
  return out;
}
function escapeHtml(x) {
  return String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Fabrique l'application BFF. Le secret client est injecte (jamais code en dur).
export function createApp({
  clientSecret,
  cookieProfile = 'labo-localhost',
  oidc = { getOidcConfig, buildLoginRedirect, exchangeAuthorizationCode, extractLabRoles },
}) {
  // Stockage session en memoire (LABO uniquement, mono-processus). En production :
  // stockage partage (ex. PostgreSQL via connect-pg-simple, DEC-09 a qualifier).
  const sessions = new Map();
  // Transactions OIDC a usage unique, temporaires et lies au navigateur.
  const transactions = createTransactionStore();

  const getSession = (req) => {
    const sid = parseCookies(req)[COOKIE_NAME];
    return sid ? sessions.get(sid) || null : null;
  };

  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  // --- S05.4 : laboratoire MFA (identites fictives, deux niveaux de preuve) ----
  // Enrolement et action sensible = VRAIE ceremonie WebAuthn (bibliotheque
  // maintenue). Recuperation = SIMULATION de roles, affichee comme telle.
  // Routes /lab uniquement : aucune modification du flux OIDC S04 existant.
  const lab = createLabRouter();
  app.use(lab.router);

  // --- Page d'accueil : statut de connexion (aucun jeton cote navigateur) ------
  app.get('/', (req, res) => {
    const s = getSession(req);
    if (s && s.authenticated) {
      res.type('html').send(
        `<h1>EM Auth - labo</h1><p>Connecte : <b>${escapeHtml(s.subject)}</b> (roles : ${escapeHtml((s.roles || []).join(', ') || 'aucun')})</p>` +
        `<p><a href="/api/notes">Lire /api/notes</a> (role reader requis)</p>` +
        `<p><a href="/api/csrf">Jeton CSRF</a> puis POST /api/notes (role writer requis)</p>` +
        `<form method="POST" action="/auth/logout"><button>Se deconnecter</button></form>`
      );
    } else {
      res.type('html').send('<h1>EM Auth - labo</h1><p>Non connecte.</p><p><a href="/auth/login">Se connecter (OIDC Code+PKCE)</a></p>');
    }
  });

  // --- Login : transaction Code+PKCE, liee au navigateur et a duree limitee ---
  app.get('/auth/login', async (req, res) => {
    try {
      const config = await oidc.getOidcConfig({ issuer: cfg.issuer, clientId: cfg.clientId, clientSecret });
      const tx = await oidc.buildLoginRedirect(config, { redirectUri: cfg.redirectUri, scope: cfg.scope });
      const cookieName = oidcTransactionCookieName(tx.state);
      if (!cookieName) throw new Error('state OIDC invalide');
      const browserBinding = randomBytes(32).toString('base64url');
      transactions.save({ ...tx, browserBinding });
      res.cookie(cookieName, browserBinding, {
        ...oidcTransactionCookieOptions(cookieProfile),
        maxAge: OIDC_TRANSACTION_TTL_MS,
      });
      res.redirect(tx.authorizationUrl);
    } catch {
      // Echec controle (IdP injoignable, secret absent...) : aucune identite attribuee.
      res.status(503).type('text/plain').send('Connexion indisponible (IdP injoignable ou configuration manquante).');
    }
  });

  // --- Callback : state + liaison au navigateur, code/PKCE et nonce a usage unique ---
  app.get('/auth/callback', async (req, res) => {
    // Construire l URL a partir de la redirect URI configuree : ne pas faire
    // confiance a Host/X-Forwarded-Host transmis par le client.
    const configuredCallback = new URL(cfg.redirectUri);
    const incoming = new URL(req.originalUrl, 'http://callback.invalid');
    if (incoming.pathname !== configuredCallback.pathname) {
      res.status(400).type('text/plain').send('URL de callback invalide.');
      return;
    }
    const currentUrl = new URL(configuredCallback);
    currentUrl.search = incoming.search;
    const state = currentUrl.searchParams.get('state');
    const cookieName = oidcTransactionCookieName(state);
    const browserBinding = cookieName ? parseCookies(req)[cookieName] : null;
    const tx = state ? transactions.consume(state, browserBinding) : null;
    if (!tx) {
      res.status(400).type('text/plain').send('Transaction invalide, expiree ou liee a un autre navigateur.');
      return;
    }
    res.clearCookie(cookieName, oidcTransactionCookieOptions(cookieProfile));
    if (currentUrl.searchParams.get('error')) {
      res.status(400).type('text/plain').send('Autorisation refusee par l IdP.');
      return;
    }
    try {
      const config = await oidc.getOidcConfig({ issuer: cfg.issuer, clientId: cfg.clientId, clientSecret });
      const { tokens, claims } = await oidc.exchangeAuthorizationCode(config, currentUrl, {
        codeVerifier: tx.codeVerifier,
        expectedState: tx.state,
        expectedNonce: tx.nonce,
      });
      if (!claims || !claims.sub) {
        res.status(400).type('text/plain').send('ID token sans sujet.');
        return;
      }
      // Session serveur : nouvel ID imprevisible (anti-fixation), roles depuis Keycloak.
      const session = newSession(claims.sub);
      session.authenticated = true;
      session.roles = oidc.extractLabRoles(claims);
      issueCsrfToken(session);
      // Jetons gardes COTE SERVEUR uniquement (jamais dans le cookie ni le navigateur).
      session.tokens = { accessToken: tokens.access_token, idToken: tokens.id_token, refreshToken: tokens.refresh_token };
      sessions.set(session.id, session);
      res.cookie(COOKIE_NAME, session.id, sessionCookieOptions(cookieProfile));
      res.redirect('/');
    } catch {
      // Echec controle : aucune session/identite attribuee, aucune verification desactivee.
      res.status(400).type('text/plain').send('Echec de l echange OIDC (code/jeton invalide ou IdP indisponible).');
    }
  });

  // --- Logout : invalide la session, efface le cookie (CSRF requis) ------------
  app.post('/auth/logout', (req, res) => {
    const s = getSession(req);
    if (s && !checkCsrfToken(s, req.get('x-csrf-token') || req.body?.csrfToken)) {
      res.status(403).type('text/plain').send('CSRF invalide.');
      return;
    }
    if (s) sessions.delete(s.id);
    res.clearCookie(COOKIE_NAME);
    res.redirect('/');
  });

  // --- Jeton CSRF (pour les mutations), reserve a la session authentifiee ------
  app.get('/api/csrf', (req, res) => {
    const s = getSession(req);
    if (!s || !s.authenticated) {
      res.status(401).json({ error: 'non authentifie' });
      return;
    }
    res.json({ csrfToken: s.csrfToken });
  });

  // --- Ressource fictive /api/notes : autorisation decidee a CHAQUE requete ----
  app.get('/api/notes', (req, res) => {
    const s = getSession(req);
    const decision = canAccess(s, '/api/notes', 'read');
    if (!decision.allowed) {
      res.status(s && s.authenticated ? 403 : 401).json({ error: decision.reason });
      return;
    }
    res.json({ resource: '/api/notes', notes: ['note fictive 1', 'note fictive 2'], subject: s.subject });
  });

  app.post('/api/notes', (req, res) => {
    const s = getSession(req);
    // Mutation : jeton CSRF exigé (en plus de l'autorisation).
    if (!s || !checkCsrfToken(s, req.get('x-csrf-token') || req.body?.csrfToken)) {
      res.status(403).json({ error: 'CSRF invalide ou absent' });
      return;
    }
    const decision = canAccess(s, '/api/notes', 'write');
    if (!decision.allowed) {
      res.status(403).json({ error: decision.reason });
      return;
    }
    res.json({ ok: true, resource: '/api/notes', action: 'write (fictif)' });
  });

  return app;
}

// --- Demarrage direct (node server.mjs) : echec controle si secret absent -----
const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const clientSecret = loadClientSecret();
  if (!clientSecret) {
    console.error('[EM Auth] Secret client absent. Lancez d\'abord : npm run setup:keycloak');
    console.error('[EM Auth] (cree le client/realm labo + lab-secrets.json), ou definissez EMAUTH_CLIENT_SECRET.');
    process.exit(1);
  }
  const HOST = process.env.EMAUTH_HOST || '127.0.0.1'; // labo : liaison locale, pas d'exposition
  const PORT = cfg.bffPort;
  const app = createApp({ clientSecret, cookieProfile: process.env.EMAUTH_PROFILE || 'labo-localhost' });
  app.listen(PORT, HOST, () => {
    // Journal sans secret/jeton : uniquement host/port/issuer (pas de code ni token).
    console.log(`[EM Auth] BFF labo demarre sur http://${HOST}:${PORT} (issuer ${cfg.issuer}).`);
  });
}

// ============================================================================
// EM AUTH - S04.4 - BFF : logique OIDC pure (niveau DOUBLES, teste par 01/02/04).
// ----------------------------------------------------------------------------
// Ce module implemente la logique TESTABLE du BFF : transaction Code+PKCE S256,
// state a usage unique, redirect URI exacte, verification PKCE, validation des
// CLAIMS d'un ID token, et echange de code a transport injectable.
//
// IMPORTANT - separation des niveaux (fiche SS-04-4 / contrat 04.2 §3) :
//   * La SIGNATURE et le protocole reel (decouverte, JWKS, echange back-channel)
//     sont DELEGUES a une bibliotheque OIDC maintenue (openid-client) dans le
//     serveur reel (app/server.mjs + app/lib/keycloak.mjs). On ne reinvente ni
//     le serveur d'identite ni la cryptographie.
//   * validateIdToken recoit `signatureValid` (resultat de verification injecte) :
//     c'est le DOUBLE CONTROLE qui teste la reaction du BFF a une signature
//     invalide SANS refaire la cryptographie. Ce n'est pas une reponse Keycloak.
//   * La generation aleatoire (state/nonce/verifier) utilise node:crypto (CSPRNG).
// Memes assertions qu'en 04.3, rejouees ici (aucune assertion modifiee).
// ============================================================================
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { newSession } from './session.mjs';

// Jeton aleatoire imprevisible (CSPRNG), encode base64url (sans padding).
function randomToken(bytes = 32) {
  return randomBytes(bytes).toString('base64url');
}

// Comparaison a temps constant (anti oracle temporel). Les longueurs sont
// comparees d'abord car timingSafeEqual exige des buffers de meme taille.
function constantTimeEqual(a, b) {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

// --- S04-T01 : transaction nominale Code + PKCE S256 -------------------------
// Genere state / nonce / code_verifier imprevisibles et distincts, le challenge
// S256, et l'URL d'autorisation conforme (response_type=code, pas d'implicit).
// L'endpoint d'autorisation suit la convention Keycloak ; le serveur reel le
// resout par decouverte OIDC (openid-client), pas par cette URL candidate.
export function createLoginTransaction({ issuer, clientId, redirectUri, scope }) {
  const state = randomToken(32);        // 43 caracteres (>= 32)
  const nonce = randomToken(32);        // 43 caracteres (>= 32), distinct du state
  const codeVerifier = randomToken(48); // 64 caracteres (RFC 7636 : 43-128)
  const codeChallenge = createHash('sha256').update(codeVerifier).digest('base64url');

  const url = new URL(issuer + '/protocol/openid-connect/auth');
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('scope', scope);
  url.searchParams.set('state', state);
  url.searchParams.set('nonce', nonce);
  url.searchParams.set('code_challenge', codeChallenge);
  url.searchParams.set('code_challenge_method', 'S256');

  return { state, nonce, codeVerifier, codeChallenge, authorizationUrl: url.toString() };
}

// --- S04-T02 : state correct accepte ; absent / vide / errone refuse ---------
export function isStateValid(provided, expected) {
  if (typeof provided !== 'string' || provided.length === 0) return false;
  if (typeof expected !== 'string' || expected.length === 0) return false;
  return constantTimeEqual(provided, expected);
}

// --- S04-T02 : transaction a usage unique (anti-rejeu) -----------------------
// consume() retourne la transaction une seule fois puis null (le state est
// supprime). Un rejeu du meme state, ou un state inconnu, retourne null.
export const OIDC_TRANSACTION_TTL_MS = 5 * 60 * 1000;

export function createTransactionStore({ ttlMs = OIDC_TRANSACTION_TTL_MS, now = Date.now } = {}) {
  const pending = new Map();

  function purgeExpired() {
    const time = now();
    for (const [state, entry] of pending) {
      if (entry.expiresAt <= time) pending.delete(state);
    }
  }

  return {
    save(tx) {
      purgeExpired();
      pending.set(tx.state, { tx, expiresAt: now() + ttlMs });
    },
    consume(state, browserBinding) {
      const entry = pending.get(state);
      if (!entry) return null;
      if (entry.expiresAt <= now()) {
        pending.delete(state);
        return null;
      }
      // Real BFF transactions are tied to an HttpOnly, state-specific browser
      // cookie. A missing/wrong binding must not consume another browser's flow.
      if (entry.tx.browserBinding) {
        if (typeof browserBinding !== 'string' || !constantTimeEqual(browserBinding, entry.tx.browserBinding)) {
          return null;
        }
      }
      pending.delete(state); // usage unique : anti-rejeu
      return entry.tx;
    },
  };
}

// --- S04-T05a : redirect URI en correspondance EXACTE ------------------------
// Pas de prefixe, pas de wildcard, pas de normalisation : une URI n'est
// acceptee que si elle est strictement egale a une URI enregistree.
export function isRedirectUriAllowed(uri, registered) {
  if (typeof uri !== 'string' || !Array.isArray(registered)) return false;
  return registered.some((r) => r === uri);
}

// --- S04-T05b : PKCE S256, bon verifier accepte / mauvais refuse -------------
export function verifyPkceS256(verifier, challenge) {
  if (typeof verifier !== 'string' || verifier.length === 0) return false;
  if (typeof challenge !== 'string' || challenge.length === 0) return false;
  const computed = createHash('sha256').update(verifier).digest('base64url');
  return constantTimeEqual(computed, challenge);
}

// --- S04-T03 / S04-T04 : validation des CLAIMS d'un ID token -----------------
// Logique pure. La signature est fournie via `signatureValid` (double controle :
// resultat de la bibliotheque OIDC). En reel, openid-client verifie signature +
// JWKS avant d'arriver ici. On refuse par defaut (fail-safe) si un doute.
export function validateIdToken({ header, payload } = {}, opts = {}) {
  const {
    issuer,
    audience,
    nonce,
    now,
    clockToleranceSeconds = 0,
    signatureValid,
    allowedAlgorithms,
  } = opts;
  const fail = (reason) => ({ valid: false, reason });

  if (!payload || typeof payload !== 'object') return fail('payload absent');
  // Signature : doit etre explicitement valide (resultat injecte de la lib OIDC).
  if (signatureValid !== true) return fail('signature invalide ou non verifiee');
  // Liste blanche d'algorithmes ; alg=none toujours interdit.
  if (header && header.alg) {
    if (header.alg === 'none') return fail('algorithme none interdit');
    if (Array.isArray(allowedAlgorithms) && !allowedAlgorithms.includes(header.alg)) {
      return fail('algorithme non autorise : ' + header.alg);
    }
  }
  // Issuer (anti mix-up) : egal a l'issuer attendu.
  if (payload.iss !== issuer) return fail('issuer incorrect');
  // Audience : contient le client_id attendu.
  const audOk = Array.isArray(payload.aud)
    ? payload.aud.includes(audience)
    : payload.aud === audience;
  if (!audOk) return fail('audience incorrecte');
  // Nonce : lie a la transaction, doit correspondre.
  if (!payload.nonce || payload.nonce !== nonce) return fail('nonce absent ou incorrect');
  // Validite temporelle (tolérance bornee).
  const nowSec = typeof now === 'number' ? now : Math.floor(Date.now() / 1000);
  const tol = clockToleranceSeconds;
  if (typeof payload.exp !== 'number' || payload.exp + tol <= nowSec) return fail('jeton expire');
  if (typeof payload.nbf === 'number' && payload.nbf - tol > nowSec) return fail('jeton pas encore valide (nbf)');
  if (typeof payload.iat === 'number' && payload.iat - tol > nowSec) return fail('iat dans le futur');

  return { valid: true, reason: 'ok' };
}

// --- S04-T08 : echange de code a transport injectable ------------------------
// Le transport est injecte : en reel c'est l'echange back-channel openid-client
// (qui valide l'ID token) ; en test c'est un double. Sur echec (IdP injoignable,
// reponse invalide), echec CONTROLE : aucune session ni identite attribuee,
// aucune verification desactivee.
export async function exchangeCode({ code, codeVerifier, redirectUri, transport } = {}) {
  if (typeof transport !== 'function') {
    return { ok: false, session: null, reason: 'transport absent' };
  }
  try {
    const tokens = await transport({ code, codeVerifier, redirectUri });
    if (!tokens || typeof tokens !== 'object') {
      return { ok: false, session: null, reason: 'reponse de jeton vide' };
    }
    const subject = tokens.sub || tokens.subject || null;
    if (!subject) {
      return { ok: false, session: null, reason: 'sujet absent de la reponse' };
    }
    // Le transport reel (openid-client) a deja valide l'ID token avant ce point.
    const session = newSession(subject);
    return { ok: true, session };
  } catch {
    // Echec controle : pas d'identite, pas de session, pas de desactivation.
    return { ok: false, session: null, reason: 'echec de l echange de code (IdP indisponible ou reponse invalide)' };
  }
}

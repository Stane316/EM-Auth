// ============================================================================
// EM AUTH - S04.4 - BFF : jeton anti-CSRF (niveau DOUBLES, teste par 03).
// ----------------------------------------------------------------------------
// Les operations modifiant l'etat exigent un jeton CSRF imprevisible, lie a la
// session (cote serveur), compare a temps constant. Absent / vide / errone =
// refus sur. Le callback OIDC est protege par state + PKCE (pas par ce jeton).
// ============================================================================
import { randomBytes, timingSafeEqual } from 'node:crypto';

// Emet un jeton CSRF imprevisible et le lie a la session (stockage serveur).
export function issueCsrfToken(session) {
  const token = randomBytes(32).toString('base64url'); // 43 caracteres
  session.csrfToken = token;
  return token;
}

// Verifie le jeton fourni contre celui de la session (temps constant).
// Refus sur si session/jeton absent, ou si le fourni est absent/vide/errone.
export function checkCsrfToken(session, provided) {
  if (!session || typeof session.csrfToken !== 'string') return false;
  if (typeof provided !== 'string' || provided.length === 0) return false;
  const expected = Buffer.from(session.csrfToken);
  const got = Buffer.from(provided);
  if (expected.length !== got.length) return false;
  return timingSafeEqual(expected, got);
}

// ============================================================================
// EM AUTH - S04.4 - BFF : session serveur opaque (niveau DOUBLES, teste par 03/04).
// ----------------------------------------------------------------------------
// Session cote serveur : le navigateur ne recoit qu'un cookie opaque (HttpOnly).
// L'ID de session est imprevisible (CSPRNG) et RENOUVELE a l'authentification
// (anti-fixation). Les jetons OIDC restent cote serveur, jamais dans le cookie.
// Profil cookie : production = Secure ; labo-localhost = Secure explicitement
// false (http://localhost est un contexte securise navigateur, mais l'attribut
// Secure bloquerait le cookie en HTTP pur). Cet assouplissement est LABO UNIQUEMENT,
// documente, jamais exporte en production (contrat 04.2 §4 / §8).
// ============================================================================
import { randomBytes } from 'node:crypto';

// Nouvelle session : ID opaque imprevisible (>= 32 caracteres), sujet conserve.
// `authenticated` est false tant que l'authentification OIDC n'a pas abouti.
export function newSession(subject) {
  return {
    id: randomBytes(32).toString('base64url'), // 43 caracteres
    subject,
    authenticated: false,
    createdAt: Date.now(),
  };
}

// Rotation de l'ID de session (anti-fixation) : nouvel ID imprevisible, sujet et
// attributs conserves. A appeler a chaque authentification reussie.
export function rotateSessionId(session) {
  return {
    ...session,
    id: randomBytes(32).toString('base64url'),
    rotatedAt: Date.now(),
  };
}

// Options de cookie selon le profil. HttpOnly + SameSite toujours actifs.
export function sessionCookieOptions(profile) {
  const base = {
    httpOnly: true,          // inaccessible au JavaScript (anti vol via XSS)
    sameSite: 'lax',         // limite le CSRF inter-sites tout en gardant le flux de redirection
    path: '/',
  };
  if (profile === 'production') {
    return { ...base, secure: true }; // HTTPS requis en production
  }
  // labo-localhost : Secure explicitement false (labo uniquement, documente).
  // Ne JAMAIS exporter ce profil en production.
  return { ...base, secure: false };
}

// ============================================================================
// EM AUTH - S04.4 - BFF : integration OIDC REELLE via openid-client (maintenue).
// ----------------------------------------------------------------------------
// Niveau REEL (distinct des doubles de lib/oidc.mjs). Ce module delegue TOUT le
// protocole et la cryptographie a openid-client v6 (jose / oauth4webapi) :
//   * decouverte OIDC (.well-known/openid-configuration) ;
//   * generation state / nonce / code_verifier (CSPRNG de la lib) + challenge S256 ;
//   * URL d'autorisation (Code + PKCE S256, pas d'implicit, pas de ROPC) ;
//   * echange back-channel du code (client confidentiel, client_secret_post) ;
//   * validation de l'ID token par la lib : signature JWKS, iss, aud, exp, nonce.
// On ne reinvente ni le serveur d'identite ni la cryptographie (fiche SS-04-4).
//
// LABO UNIQUEMENT : l'issuer http://localhost exige allowInsecureRequests. Cet
// assouplissement est strictement limite au contexte http de laboratoire et ne
// doit JAMAIS etre exporte en production (https requis).
// ============================================================================
import * as client from 'openid-client';

// Cache de configuration (la decouverte n'est faite qu'une fois par issuer+client).
let cachedConfig = null;
let cachedKey = null;

// Decouvre la configuration OIDC de l'IdP de test. Le secret client est fourni
// par l'appelant (jamais code en dur ; vient de lab-secrets.json / variable env).
export async function getOidcConfig({ issuer, clientId, clientSecret }) {
  const key = issuer + '|' + clientId;
  if (cachedConfig && cachedKey === key) return cachedConfig;

  const issuerUrl = new URL(issuer);
  const isHttpLab = issuerUrl.protocol === 'http:';
  // Pour http (labo localhost), autoriser les requetes non TLS aussi bien pendant
  // la decouverte que pour les echanges suivants. https en production : rien.
  const options = isHttpLab ? { execute: [client.allowInsecureRequests] } : undefined;

  const config = await client.discovery(issuerUrl, clientId, clientSecret, undefined, options);
  cachedConfig = config;
  cachedKey = key;
  return config;
}

// Construit la transaction de connexion (Code + PKCE S256) et l'URL de redirection.
// state / nonce / verifier sont imprevisibles, lies a la transaction, a usage unique
// (le serveur les stocke et les consomme au callback).
export async function buildLoginRedirect(config, { redirectUri, scope }) {
  const codeVerifier = client.randomPKCECodeVerifier();
  const codeChallenge = await client.calculatePKCECodeChallenge(codeVerifier);
  const state = client.randomState();
  const nonce = client.randomNonce();

  const url = client.buildAuthorizationUrl(config, {
    redirect_uri: redirectUri,
    scope,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
    state,
    nonce,
  });

  return { state, nonce, codeVerifier, authorizationUrl: url.href };
}

// Echange back-channel du code contre des jetons. openid-client valide l'ID token
// (signature JWKS, iss, aud, exp, nonce) et renvoie les claims. `currentUrl` est
// l'URL complete du callback (code + state). Echec => exception => echec controle
// cote serveur (aucune session attribuee).
export async function exchangeAuthorizationCode(config, currentUrl, { codeVerifier, expectedState, expectedNonce }) {
  const tokens = await client.authorizationCodeGrant(config, currentUrl, {
    pkceCodeVerifier: codeVerifier,
    expectedState,
    expectedNonce,
    idTokenExpected: true,
  });
  const claims = tokens.claims(); // ID token valide par la lib (signature + claims)
  return { tokens, claims };
}

// Extrait les roles labo depuis les claims Keycloak (realm_access.roles), en ne
// gardant que les roles connus de la ressource fictive. Defaut : aucun role.
export function extractLabRoles(claims, knownRoles = ['reader', 'writer']) {
  const realmRoles = claims?.realm_access?.roles;
  if (!Array.isArray(realmRoles)) return [];
  return realmRoles.filter((r) => knownRoles.includes(r));
}

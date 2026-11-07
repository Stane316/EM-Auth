// ============================================================================
// EM AUTH - S05.4 - CEREMONIE WebAuthn REELLE (bibliotheque maintenue).
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : NAVIGATEUR REEL + AUTHENTIFICATEUR (virtuel ou physique).
// Ce module ne s'execute que sur le poste, dans un vrai navigateur. Il n'est
// pas couvert par les tests DOUBLES de 05.3 : son resultat reste NON EXECUTE
// tant que l'utilisateur ne l'a pas joue et transmis la capture.
// ----------------------------------------------------------------------------
// Aucune cryptographie reinventee : toute la verification (attestation,
// signature, clientDataJSON, origin, RP ID, challenge, compteur) est deleguee a
// @simplewebauthn/server. Ce fichier ne fait qu'appliquer LA POLITIQUE validee
// (D3 UV, D4 challenge usage unique + TTL, Q4 origine/RP ID) et tracer les
// drapeaux reellement obtenus, sans jamais en deduire un AAL.
// ============================================================================
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from '@simplewebauthn/server';
import { POLICY } from './_contrat.mjs';

const RP_NAME = 'EM AUTH - Laboratoire fictif';
const RP_ID = POLICY.webauthn.rpId;
const ORIGIN = POLICY.webauthn.origin;
const TTL = POLICY.webauthn.challengeTtlMs;

/**
 * Fabrique un magasin de ceremonie. L'etat est en memoire (labo, DEC-09) :
 * il disparait a l'arret du serveur. Aucune donnee persistante, aucun secret.
 */
export function createCeremonyStore() {
  const credentials = new Map(); // userId -> [WebAuthnCredential + metadonnees]
  const challenges = new Map();  // `${userId}:${operation}` -> { challenge, expiresAt, used }

  const key = (userId, operation) => `${userId}:${operation}`;

  function remember(userId, operation, challenge, now) {
    challenges.set(key(userId, operation), { challenge, expiresAt: now + TTL, used: false });
  }

  /** Usage unique + TTL (D4). Retourne null si absent, expire ou deja consomme. */
  function consume(userId, operation, now) {
    const rec = challenges.get(key(userId, operation));
    if (!rec) return null;
    if (rec.used === true) return null;
    if (rec.expiresAt <= now) { challenges.delete(key(userId, operation)); return null; }
    rec.used = true; // consomme meme si la verification echoue ensuite
    return rec.challenge;
  }

  return {
    credentials,
    challenges,

    listOf(userId) {
      return credentials.get(userId) ?? [];
    },

    add(userId, credential, meta) {
      const arr = credentials.get(userId) ?? [];
      arr.push({ ...credential, ...meta });
      credentials.set(userId, arr);
    },

    find(credentialId) {
      for (const [userId, arr] of credentials.entries()) {
        const c = arr.find((x) => x.id === credentialId);
        if (c) return { userId, credential: c };
      }
      return null;
    },

    /** Retrait logique cote service (jamais de suppression de volume). */
    retire(credentialId) {
      const found = this.find(credentialId);
      if (!found) return false;
      found.credential.retired = true;
      return true;
    },

    // --- Enrolement -------------------------------------------------------
    async registrationOptions({ userId, now = Date.now() }) {
      const options = await generateRegistrationOptions({
        rpName: RP_NAME,
        rpID: RP_ID,
        userID: new TextEncoder().encode(userId),
        userName: userId,
        attestationType: POLICY.webauthn.attestation, // 'none' (D4)
        excludeCredentials: this.listOf(userId).map((c) => ({ id: c.id, transports: c.transports })),
        authenticatorSelection: {
          residentKey: 'preferred',
          userVerification: POLICY.webauthn.userVerification.enrolment, // 'required' (D3)
        },
      });
      remember(userId, 'enrolment', options.challenge, now);
      return options;
    },

    async verifyRegistration({ userId, response, now = Date.now() }) {
      const expectedChallenge = consume(userId, 'enrolment', now);
      if (!expectedChallenge) return { ok: false, code: 'CHALLENGE_INVALID' };
      try {
        const v = await verifyRegistrationResponse({
          response,
          expectedChallenge,
          expectedOrigin: ORIGIN,
          expectedRPID: RP_ID,
          requireUserVerification: true, // D3
        });
        if (!v.verified || !v.registrationInfo) return { ok: false, code: 'CHALLENGE_INVALID' };
        const info = v.registrationInfo;
        return {
          ok: true,
          credential: info.credential,
          // Drapeaux REELLEMENT observes : ils ne valent ni AAL ni certification.
          flags: {
            userVerified: info.userVerified,
            deviceType: info.credentialDeviceType,
            backedUp: info.credentialBackedUp,
            origin: info.origin,
            rpID: info.rpID,
            aaguid: info.aaguid,
            attestationFormat: info.fmt,
          },
        };
      } catch (e) {
        // Le message d'erreur peut contenir des details techniques : on ne
        // renvoie qu'un code, jamais la pile ni le contenu de l'assertion.
        return { ok: false, code: 'ORIGIN_MISMATCH', detail: String(e?.name ?? 'VerificationError') };
      }
    },

    // --- Authentification -------------------------------------------------
    async authenticationOptions({ userId, now = Date.now() }) {
      const options = await generateAuthenticationOptions({
        rpID: RP_ID,
        allowCredentials: this.listOf(userId).filter((c) => !c.retired).map((c) => ({ id: c.id, transports: c.transports })),
        userVerification: POLICY.webauthn.userVerification.sensitiveAction, // 'required' (D3)
      });
      remember(userId, 'action', options.challenge, now);
      return options;
    },

    async verifyAuthentication({ userId, response, operation, now = Date.now() }) {
      const expectedChallenge = consume(userId, 'action', now);
      if (!expectedChallenge) return { ok: false, code: 'CHALLENGE_INVALID' };
      const found = this.find(response?.id);
      if (!found || found.userId !== userId) return { ok: false, code: 'FACTOR_MISSING' };
      if (found.credential.retired === true) return { ok: false, code: 'CREDENTIAL_RETIRED' };
      try {
        const v = await verifyAuthenticationResponse({
          response,
          expectedChallenge,
          expectedOrigin: ORIGIN,
          expectedRPID: RP_ID,
          credential: {
            id: found.credential.id,
            publicKey: found.credential.publicKey,
            counter: found.credential.counter,
            transports: found.credential.transports,
          },
          requireUserVerification: true, // D3
        });
        if (!v.verified) return { ok: false, code: 'CHALLENGE_INVALID' };
        found.credential.counter = v.authenticationInfo.newCounter;
        return {
          ok: true,
          flags: {
            userVerified: v.authenticationInfo.userVerified,
            origin: v.authenticationInfo.origin,
            rpID: v.authenticationInfo.rpID,
            deviceType: found.credential.deviceType,
            backedUp: found.credential.backedUp,
          },
          authenticatedAt: now,
          operation,
        };
      } catch (e) {
        return { ok: false, code: 'ORIGIN_MISMATCH', detail: String(e?.name ?? 'VerificationError') };
      }
    },
  };
}

// ============================================================================
// EM AUTH - S05.4 - ACTION SENSIBLE : preuve forte, UV et fraicheur.
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : DOUBLES / logique de decision (preuve deja verifiee en
// amont par la couche ceremonie). Aucune cryptographie reinventee ici.
// ----------------------------------------------------------------------------
// Politique appliquee :
//   REQ-13-05 : MFA resistante au phishing ; OTP seul = refus ; pas de bascule.
//   REQ-13-20 : fraicheur exigee ; un refresh silencieux n'est PAS une preuve.
//   D2        : fenetre 5 min + preuve dediee pour chaque operation critique.
//   D3        : UV required pour une action sensible.
//   D4/Q4     : origine, RP ID, challenge conformes.
// ============================================================================
import { POLICY, reply, message, usableSession } from './_contrat.mjs';

const ASSISTANCE = message('ASSISTANCE_SAFE');

/**
 * @param {object} p.session session fictive
 * @param {string} p.action  action demandee (doit figurer parmi les actions sensibles)
 * @param {object} p.proof   preuve produite par la ceremonie (kind, origin, rpId, uv, ...)
 * @param {number} p.now     horodatage injecte
 */
export function authorizeSensitiveAction({ session, action, proof, now = Date.now() } = {}) {
  if (!usableSession(session)) return reply(false, 'FACTOR_MISSING', { assistance: ASSISTANCE, downgradedTo: null });

  // Facteur absent/incompatible : refus + assistance sure, JAMAIS de degradation.
  if (!proof) return reply(false, 'FACTOR_MISSING', { assistance: ASSISTANCE, downgradedTo: null });

  // OTP seul : insuffisant pour une action sensible, meme valide (REQ-13-05).
  if (proof.kind !== 'webauthn') {
    return reply(false, 'OTP_INSUFFICIENT', { assistance: ASSISTANCE, downgradedTo: null });
  }

  // Credential retire : refus (le retrait est gere par lifecycle, refuse ici aussi).
  if (proof.credentialRetired === true) return reply(false, 'CREDENTIAL_RETIRED', { downgradedTo: null });

  // Contexte : origine, RP ID, challenge (D4/Q4). Aucun assouplissement.
  if (proof.origin !== POLICY.webauthn.origin) return reply(false, 'ORIGIN_MISMATCH', { downgradedTo: null });
  if (proof.rpId !== POLICY.webauthn.rpId) return reply(false, 'RPID_MISMATCH', { downgradedTo: null });
  if (proof.challengeValid !== true) return reply(false, 'CHALLENGE_INVALID', { downgradedTo: null });

  // UV exigee pour l'action sensible (D3).
  if (POLICY.webauthn.userVerification.sensitiveAction === 'required' && proof.uv !== true) {
    return reply(false, 'UV_REQUIRED', { downgradedTo: null });
  }

  // Fraicheur (REQ-13-20 / D2). Le champ silentlyRefreshedAt n'est volontairement
  // JAMAIS consulte comme preuve : un refresh ne remplace pas une authentication.
  if (typeof proof.authenticatedAt !== 'number' || now - proof.authenticatedAt > POLICY.freshness.windowMs) {
    return reply(false, 'PROOF_STALE', { downgradedTo: null });
  }

  // Operation critique : la preuve doit avoir ete produite POUR cette operation.
  if (POLICY.criticalAlwaysReauth.includes(action) && proof.operation !== action) {
    return reply(false, 'PROOF_STALE', { downgradedTo: null });
  }

  return reply(true, 'ACTION_ALLOWED', {
    aal: null, // aucune equivalence automatique passkey -> niveau d'assurance
    action,
    uvObtained: true,
    proofAgeMs: now - proof.authenticatedAt,
    downgradedTo: null,
  });
}

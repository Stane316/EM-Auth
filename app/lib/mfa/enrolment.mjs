// ============================================================================
// EM AUTH - S05.4 - ENROLEMENT d'un facteur (S05-T01 nominal, S05-T02 refus).
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : DOUBLES / logique de decision. Ce module decide si un
// enrôlement est autorise a partir d'une assertion DEJA VERIFIEE en amont.
// Il NE vérifie PAS de cryptographie : la verification d'une vraie assertion
// WebAuthn est faite par la bibliotheque maintenue de la couche ceremonie.
// Ne jamais appeler ce module avec une assertion non verifiee en production.
// ----------------------------------------------------------------------------
// Politique appliquee (decisions utilisateur) :
//   REQ-13-04 : invitation valide, bon destinataire, aucune activation sinon.
//   D3        : UV required a l'enrolement.
//   D4/Q4     : origine, RP ID et challenge doivent etre conformes.
// ============================================================================
import { POLICY, reply, usableSession } from './_contrat.mjs';

/**
 * Decide et realise (en memoire de laboratoire) la liaison d'un facteur.
 * @param {object} p.invitation { id, recipient, expiresAt, used }
 * @param {object} p.session    session fictive du destinataire
 * @param {object} p.assertion  { origin, rpId, challengeValid, uv, up, credentialId, authenticatorKind }
 * @param {number} p.now        horodatage injecte (testable, pas d'horloge implicite)
 */
export function enrolFactor({ invitation, session, assertion, now = Date.now() } = {}) {
  // 1. Session : sans session authentifiee, aucun enrôlement (refus sur).
  if (!usableSession(session)) return reply(false, 'ENROL_UV_REQUIRED', { credential: null });

  // 2. Invitation : expiree, rejouee, ou destinee a quelqu'un d'autre.
  if (!invitation || typeof invitation.expiresAt !== 'number' || invitation.expiresAt <= now) {
    return reply(false, 'INVITE_EXPIRED', { credential: null });
  }
  if (invitation.used === true) return reply(false, 'INVITE_REPLAYED', { credential: null });
  if (invitation.recipient !== session.subject) {
    return reply(false, 'INVITE_WRONG_RECIPIENT', { credential: null });
  }

  // 3. Assertion : conformite de contexte avant toute liaison.
  if (!assertion) return reply(false, 'ENROL_UV_REQUIRED', { credential: null });
  if (assertion.origin !== POLICY.webauthn.origin) return reply(false, 'ORIGIN_MISMATCH', { credential: null });
  if (assertion.rpId !== POLICY.webauthn.rpId) return reply(false, 'RPID_MISMATCH', { credential: null });
  if (assertion.challengeValid !== true) return reply(false, 'CHALLENGE_INVALID', { credential: null });

  // 4. UV exigee a l'enrolement (D3). UP sans UV ne suffit pas.
  if (POLICY.webauthn.userVerification.enrolment === 'required' && assertion.uv !== true) {
    return reply(false, 'ENROL_UV_REQUIRED', { credential: null });
  }

  // 5. Liaison au SEUL destinataire. Le type d'authentificateur est trace
  //    (virtuel / physique) : il ne vaut ni certification ni AAL.
  return reply(true, 'ENROL_OK', {
    credential: {
      id: assertion.credentialId,
      boundTo: invitation.recipient,
      authenticatorKind: assertion.authenticatorKind ?? 'inconnu',
      uvObtained: true,
      enrolledAt: now,
    },
    authenticatorKind: assertion.authenticatorKind ?? 'inconnu',
    aal: null, // aucun niveau d'assurance attribue automatiquement
  });
}

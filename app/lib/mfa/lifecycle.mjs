// ============================================================================
// EM AUTH - S05.4 - CYCLE DE VIE : retrait de facteur, poste partage, assistance.
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : DOUBLES / logique de decision.
// ----------------------------------------------------------------------------
// POINT CRITIQUE (05.2 §6, risque majeur SS-05-5) : retirer un credential NE
// PROUVE PAS la revocation des sessions deja ouvertes, NI l'effacement des
// copies d'une passkey synchronisee chez un fournisseur. Ce module renvoie
// donc systematiquement sessionsRevoked = false et syncedCopiesErased = false,
// et annonce la limite. La revocation globale est l'objet de S06, hors perimetre.
// ============================================================================
import { POLICY, reply, message } from './_contrat.mjs';

/** Retire (ou suspend) un facteur cote service de test. Aucune suppression de volume. */
export function retireCredential({ credentialId, now = Date.now() } = {}) {
  return reply(true, 'CREDENTIAL_RETIRED', {
    credentialId,
    retiredAt: now,
    sessionsRevoked: false,      // JAMAIS vrai ici : ce serait une affirmation non demontree
    syncedCopiesErased: false,   // idem : le fournisseur n'est pas sollicite
    notice: message('SESSIONS_NOT_REVOKED'),
  });
}

/** Authentification avec un credential : un facteur retire est refuse. */
export function authenticateWithCredential({ credentialId, retired = false, origin, rpId, uv, now = Date.now() } = {}) {
  if (retired === true) return reply(false, 'CREDENTIAL_RETIRED', { credentialId });
  if (origin !== POLICY.webauthn.origin) return reply(false, 'ORIGIN_MISMATCH');
  if (rpId !== POLICY.webauthn.rpId) return reply(false, 'RPID_MISMATCH');
  if (uv !== true) return reply(false, 'UV_REQUIRED');
  return reply(true, 'ACTION_ALLOWED', { credentialId, authenticatedAt: now, aal: null });
}

/** Fermeture sur poste partage : aucune donnee du compte precedent ne doit subsister. */
export function closeSharedWorkstation({ residualDataPresent = false, now = Date.now() } = {}) {
  if (residualDataPresent === true) {
    return reply(false, 'SHARED_WORKSTATION_LEAK', { previousAccountDataExposed: true, closedAt: now });
  }
  return reply(true, 'SHARED_WORKSTATION_SAFE', {
    previousAccountDataExposed: false,
    closedAt: now,
  });
}

/** Assistance sure : la MFA reste exigee, aucune bascule silencieuse (REQ-13-30). */
export function requestAssistance({ obstacle = 'non precise', now = Date.now() } = {}) {
  return reply(true, 'ASSISTANCE_SAFE', {
    obstacle,
    proposedAt: now,
    mfaDisabled: false,
    downgradedTo: null,
    humanHelpRequired: true,
  });
}

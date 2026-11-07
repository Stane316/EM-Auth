// ============================================================================
// EM AUTH - S05.4 - RECUPERATION : preuve independante + double contrôle.
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : DOUBLES + SIMULATION DE ROLES. Ce module exerce une REGLE
// TECHNIQUE. Il ne demontre JAMAIS l'independance de deux personnes reelles :
// toute reponse porte humanIndependenceProven = false.
// ----------------------------------------------------------------------------
// Politique appliquee :
//   REQ-13-08 : preuve independante + deux habilites distincts avant tout
//               nouvel authentificateur ; sinon refus et escalade.
//   REQ-13-09 : notification par canal adapte ; echec = trace + escalade.
//   R2        : la preuve simulee est une fiche de verification fictive.
//   R4        : notification en journal local fictif, aucun canal reel.
//   R5        : initiateur == approbateur refuse, Y COMPRIS via une 2e session.
// ============================================================================
import { POLICY, reply, usableSession } from './_contrat.mjs';

/** Une preuve n'est independante que si le canal preexiste au demandeur. */
function isIndependent(proof, channel, target) {
  if (!proof) return false;
  if (channel === 'nouveau-contact-fourni-par-demandeur') return false;
  if (proof.kind === 'nouveau-contact') return false;
  if (proof.suppliedBy && proof.suppliedBy === target) return false;
  return proof.kind === 'fiche-verification-fictive';
}

/** Ouvre un dossier. Aucune liaison de facteur a ce stade. */
export function openRecovery({ session, target, channel, proof, now = Date.now() } = {}) {
  if (!usableSession(session) || session.canInitiateRecovery !== true) {
    return reply(false, 'RECOVERY_INITIATOR_NOT_AUTHORIZED', { credential: null });
  }
  if (!proof) return reply(false, 'RECOVERY_PROOF_MISSING', { credential: null });

  // Un contact nouvellement fourni par le demandeur n'est pas une preuve.
  if (channel === 'nouveau-contact-fourni-par-demandeur' || proof.kind === 'nouveau-contact') {
    return reply(false, 'RECOVERY_NEW_CONTACT_NOT_PROOF', { credential: null });
  }
  if (!isIndependent(proof, channel, target)) {
    return reply(false, 'RECOVERY_PROOF_MISSING', { credential: null });
  }

  return reply(true, 'RECOVERY_OPENED', {
    caseId: `DOS-FICTIF-${now}`,
    credential: null, // aucun facteur lie tant que le double contrôle n'est pas fait
    dossier: {
      id: `DOS-FICTIF-${now}`,
      target,
      channel,
      initiator: session.subject,
      proofIndependent: true,
      proofKind: proof.kind,
      status: 'ouvert',
      openedAt: now,
    },
  });
}

/**
 * Approuve un dossier. L'ordre des refus est delibere : habilitation, puis
 * separation, puis stabilite de la cible, puis qualite de la preuve.
 */
export function approveRecovery({ session, dossier, now = Date.now() } = {}) {
  // Aucun approbateur disponible : attente, jamais d'approuveur de complaisance.
  if (!usableSession(session) || !dossier) {
    return reply(false, 'RECOVERY_PENDING_APPROVER', { humanIndependenceProven: false });
  }
  // R5 : comparaison sur le SUJET, jamais sur l'identifiant de session.
  // Changer de session (ou de fenetre privee) ne contourne donc pas la regle.
  // Ce controle passe AVANT l'habilitation : avec des habilitations mutuellement
  // exclusives (R1), l'initiateur n'est de toute facon pas approbateur, et le
  // message « vous avez initie ce dossier » est plus instructif que « non
  // habilite ». Ecart trouve par l'essai HTTP S05.4, corrige sans affaiblir le
  // refus : dans les deux ordres la demande est refusee.
  if (session.subject === dossier.initiator) {
    return reply(false, 'RECOVERY_SELF_APPROVAL', { humanIndependenceProven: false });
  }
  if (session.canApproveRecovery !== true) {
    return reply(false, 'RECOVERY_APPROVER_NOT_AUTHORIZED', { humanIndependenceProven: false });
  }
  // La cible ou le canal a change depuis l'ouverture : invalidation.
  if (dossier.changedAfterOpen === true) {
    return reply(false, 'RECOVERY_TARGET_CHANGED', { humanIndependenceProven: false });
  }
  // Deux personnes ne suffisent pas sans preuve independante.
  if (dossier.proofIndependent !== true) {
    return reply(false, 'RECOVERY_PROOF_MISSING', { humanIndependenceProven: false });
  }

  return reply(true, 'RECOVERY_APPROVED', {
    caseId: dossier.id,
    approvedBy: session.subject,
    initiator: dossier.initiator,
    approvedAt: now,
    // Limite structurelle : une simulation ne prouve pas deux humains distincts.
    humanIndependenceProven: false,
    notice: 'Separation technique exercee en simulation ; separation humaine non demontree.',
  });
}

/** Notification fictive (R4) : journal local uniquement, aucun e-mail/SMS reel. */
export function notifyLoss({ target, channel, deliverable = true, now = Date.now() } = {}) {
  const entry = {
    at: new Date(now).toISOString(),
    target,
    channel: POLICY.recovery.notificationChannel,
    requestedChannel: channel,
    realChannelUsed: false,
  };
  if (deliverable === false) {
    return reply(false, 'NOTIFY_FAILED', { ...entry, escalated: true, journalEntry: { ...entry, event: 'notification-echec-escalade' } });
  }
  return reply(true, 'NOTIFY_SENT', { ...entry, escalated: false, journalEntry: { ...entry, event: 'notification-consignee' } });
}

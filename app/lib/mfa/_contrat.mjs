// ============================================================================
// EM AUTH - S05.4 - Acces au contrat de laboratoire (donnees validees D1-D4/R1-R5).
// ----------------------------------------------------------------------------
// Ce module ne contient AUCUNE logique de securite re-inventee : il lit le
// contrat (fixtures) et fournit les messages EXACTS attendus par les tests 05.3
// et par le guide pas-a-pas. Les decisions viennent de l'utilisateur, pas du code.
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : DOUBLES / logique de decision. Ce fichier ne realise aucune
// ceremonie WebAuthn : la verification cryptographique est deleguee a une
// bibliotheque maintenue dans la couche ceremonie (voir webauthn-ceremony.mjs).
// ============================================================================
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.resolve(DIR, '../../fixtures');

const read = (name) => JSON.parse(readFileSync(path.join(FIXTURES, name), 'utf8'));

export const POLICY = read('s05-policy.json');
export const ACCOUNTS = read('s05-accounts.json').accounts;
export const MESSAGES = read('s05-messages.json').messages;

/** Message exact du catalogue. Une cle inconnue est une erreur de contrat. */
export function message(code) {
  if (!(code in MESSAGES)) throw new Error(`code de message inconnu dans le contrat : ${code}`);
  return MESSAGES[code];
}

/** Reponse homogene : ok + code + message exact (+ champs propres au parcours). */
export function reply(ok, code, extra = {}) {
  return { ok, code, message: message(code), ...extra };
}

/** Session fictive exploitable : authentifiee et sujet connu du contrat. */
export function usableSession(session) {
  return Boolean(session && session.authenticated === true && typeof session.subject === 'string');
}

export function account(id) {
  return ACCOUNTS.find((a) => a.id === id) ?? null;
}

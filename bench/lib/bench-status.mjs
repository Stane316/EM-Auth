// ============================================================================
// EM AUTH - Logique de decision de disponibilite du banc (S03.4).
// ----------------------------------------------------------------------------
// Fonctions PURES (aucun acces Docker/reseau ici) : elles sont testables avec
// des DOUBLES (entrees synthetiques) dans tests/05-availability-logic.test.mjs.
// Les sondes reelles (docker, HTTP, TCP) vivent dans tests/04-availability.test.mjs.
// ============================================================================

/**
 * Parse la sortie de `docker compose ps --services` (une ligne par service).
 * Robuste Windows : les lignes peuvent se terminer par CRLF (\r\n).
 * @param {string} stdout
 * @returns {string[]} noms de services, sans lignes vides ni espaces.
 */
export function parseServices(stdout) {
  return String(stdout)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

/**
 * Decide l'etat de disponibilite a partir de faits collectes.
 * Correctif S03.4 (04-11) : le banc est reellement consulte.
 *  - Docker absent, ou les 2 services non demarres => BLOQUE (precondition).
 *  - Banc demarre mais un composant injoignable => ROUGE fonctionnel (fail).
 *  - Banc demarre et tout joignable => PASS.
 * @param {{dockerOk:boolean, services:string[], postgresHealth:string,
 *          keycloakHttpOk:boolean, pgTcpOk:boolean}} facts
 * @returns {{state:'blocked'|'fail'|'pass', reason:string}}
 */
export function evaluateAvailability(facts) {
  if (!facts.dockerOk) {
    return { state: 'blocked', reason: 'Docker absent dans cet environnement' };
  }
  const up = facts.services.includes('postgres') && facts.services.includes('keycloak');
  if (!up) {
    return { state: 'blocked', reason: 'banc non demarre (lancer : docker compose up -d)' };
  }
  const problems = [];
  if (facts.postgresHealth !== 'healthy') {
    problems.push(`postgres health=${facts.postgresHealth} (attendu healthy)`);
  }
  if (!facts.keycloakHttpOk) {
    problems.push('Keycloak injoignable sur http://127.0.0.1:8080/realms/master');
  }
  if (!facts.pgTcpOk) {
    problems.push('PostgreSQL injoignable en TCP sur 127.0.0.1:5433 depuis l hote');
  }
  if (problems.length > 0) {
    return { state: 'fail', reason: problems.join(' ; ') };
  }
  return {
    state: 'pass',
    reason: 'banc disponible : postgres healthy, Keycloak HTTP 200, PostgreSQL 5433 joignable',
  };
}

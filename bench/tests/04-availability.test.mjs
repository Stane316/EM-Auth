// ============================================================================
// EM AUTH - S03.4 - Test de disponibilite des composants reels (T-10).
// ----------------------------------------------------------------------------
// PRECONDITION, pas un rouge produit : si Docker manque ou si le banc n'est pas
// demarre, le test est BLOQUE (skip). Une fois le banc demarre, il mesure la
// disponibilite REELLE depuis l'hote (boucle locale uniquement) :
//   - docker compose ps  : les 2 services sont demarres ;
//   - docker inspect     : postgres est "healthy" ;
//   - HTTP GET           : Keycloak repond sur http://127.0.0.1:8080/realms/master ;
//   - TCP                : PostgreSQL est joignable sur 127.0.0.1:5433.
// La logique de decision (pure) est dans lib/bench-status.mjs, couverte par des
// tests a doubles (T-12) ; ce fichier-ci collecte les faits REELS puis decide.
// Correctif 04-11 : l'ancien stub S03.3 declarait "banc non demarre" sans jamais
// consulter le banc (faux BLOQUE observe sur le poste, banc Up depuis 2 h).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseServices, evaluateAvailability } from '../lib/bench-status.mjs';

// Dossier du banc (ou vit compose.yaml), independant du cwd de lancement.
const BENCH_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Collecte les faits Docker (sans reseau). Ne jette jamais : un echec = fait faux.
function dockerFacts() {
  const facts = {
    dockerOk: false,
    services: [],
    postgresHealth: 'unknown',
    keycloakHttpOk: false,
    pgTcpOk: false,
  };
  try {
    execSync('docker version --format "{{.Server.Version}}"', { stdio: 'ignore' });
    facts.dockerOk = true;
  } catch {
    return facts; // Docker absent -> BLOQUE en aval.
  }
  try {
    const out = execSync('docker compose ps --status running --services', {
      cwd: BENCH_DIR,
      encoding: 'utf8',
    });
    facts.services = parseServices(out);
  } catch {
    // compose absent / banc non demarre -> services vides -> BLOQUE en aval.
  }
  try {
    facts.postgresHealth = execSync(
      'docker inspect --format "{{.State.Health.Status}}" emauth-bench-postgres',
      { encoding: 'utf8' }
    ).trim();
  } catch {
    // conteneur absent -> health inconnue.
  }
  return facts;
}

// Sonde HTTP reelle : Keycloak doit servir le realm master (200 + JSON realm).
function httpKeycloakOk() {
  return fetch('http://127.0.0.1:8080/realms/master', { signal: AbortSignal.timeout(5000) })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => Boolean(j && j.realm === 'master'))
    .catch(() => false);
}

// Sonde TCP reelle : le port 5433 doit accepter une connexion depuis l'hote.
function pgTcpOk() {
  return new Promise((resolve) => {
    const socket = net.connect({ host: '127.0.0.1', port: 5433 });
    const done = (ok) => {
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(3000);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
  });
}

test('T-10 — disponibilite des composants reels (precondition)', async (t) => {
  const facts = dockerFacts();
  const preliminary = evaluateAvailability(facts);
  if (preliminary.state === 'blocked') {
    t.skip(`BLOQUE : ${preliminary.reason} — precondition, pas un rouge fonctionnel.`);
    return;
  }
  // Banc demarre : sondes reelles depuis l'hote (boucle locale uniquement).
  [facts.keycloakHttpOk, facts.pgTcpOk] = await Promise.all([httpKeycloakOk(), pgTcpOk()]);
  const result = evaluateAvailability(facts);
  assert.equal(result.state, 'pass', result.reason);
});

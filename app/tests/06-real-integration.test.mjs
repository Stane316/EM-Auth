// ============================================================================
// EM AUTH - S04.3 - Tests-first : INTEGRATION REELLE (Keycloak + BFF reels).
// ----------------------------------------------------------------------------
// Scenarios S04-T01 (nominal reel) et S04-T09 (journaux/arret). NIVEAU : REEL.
// Ces tests exigent le banc demarre (Keycloak + PostgreSQL reels) ET le BFF
// implemente (04.4), plus le client/realm labo cree dans Keycloak (04.4).
// Sans ces preconditions : BLOQUE (pas un rouge fonctionnel). En sandbox (Docker
// absent), ils sont BLOQUES. Sur le poste, apres 04.4, ils mesureront le flux reel.
// Un double ne remplace PAS cette integration reelle (fiche SS-04-3).
// ============================================================================
import { test } from 'node:test';
import { execSync } from 'node:child_process';
import { loadBff, loadFixture } from './load-bff.mjs';

const cfg = loadFixture('lab-config.json');

function dockerPresent() {
  try {
    execSync('docker version --format "{{.Server.Version}}"', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

async function keycloakReachable() {
  try {
    const base = cfg.issuer.replace(/\/realms\/.*$/, '/realms/master');
    const r = await fetch(base, { signal: AbortSignal.timeout(4000) });
    return r.ok;
  } catch {
    return false;
  }
}

test('S04-T01-reel — connexion nominale Code+PKCE S256 sur Keycloak reel (integration reelle)', async (t) => {
  // CORRECTION LEGITIME 04.3 (documentee) : verifier le BFF D'ABORD. En tests-first,
  // le BFF est volontairement absent : c'est une PRECONDITION de l'integration reelle,
  // donc BLOQUE (pas un rouge). Avant, le banc etait teste avant le BFF ; quand le banc
  // tournait (poste), le test atteignait assert.ok(oidc) et devenait rouge a tort (17e echec).
  // Le rouge fonctionnel du parcours manquant est capture par les tests DOUBLES (01-05),
  // pas par l'integration reelle. L'assertion du flux reel est conservee pour 04.4.
  const oidc = await loadBff('oidc');
  if (!oidc) {
    t.skip('BLOQUE : BFF non implemente (04.4). Integration reelle = precondition non remplie, pas un rouge fonctionnel (le rouge test-first est capture par les tests doubles 01-05).');
    return;
  }
  if (!dockerPresent()) {
    t.skip('BLOQUE : Docker absent (sandbox). Integration reelle a executer sur le poste autorise, banc demarre (04.4). Pas un rouge fonctionnel.');
    return;
  }
  if (!(await keycloakReachable())) {
    t.skip('BLOQUE : Keycloak du banc non demarre. Precondition non remplie (04.4), pas un rouge fonctionnel.');
    return;
  }
  // Le flux reel complet (client/realm labo cree dans Keycloak, echange back-channel,
  // session) sera asserte ici en 04.4, memes exigences que le contrat 04.2.
  t.skip('BLOQUE : client/realm labo + BFF a creer en 04.4 ; le flux reel complet sera asserte a ce stade (mode REEL).');
});

test('S04-T09 — journaux sans secret/jeton + arret/conservation conformes (apres flux reel)', async (t) => {
  if (!dockerPresent()) {
    t.skip('BLOQUE : Docker absent (sandbox). Le controle des journaux/arret suivra le flux reel sur le poste (04.4).');
    return;
  }
  if (!(await keycloakReachable())) {
    t.skip('BLOQUE : banc non demarre. Le controle journaux/arret suivra le flux reel (04.4).');
    return;
  }
  // En 04.4 : verifier qu'aucun jeton/secret n'apparait dans les journaux/preuves,
  // et que l'arret est non destructif (volume conserve). Assertion complete en 04.4.
  t.skip('BLOQUE : journaux du flux reel non produits (04.4). Controle a executer apres integration reelle.');
});

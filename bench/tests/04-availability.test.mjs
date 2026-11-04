// ============================================================================
// S03.3 — Test « disponibilite des composants » (PRECONDITION, composants reels).
// ----------------------------------------------------------------------------
// Ce test verifie la disponibilite de Docker / Keycloak / PostgreSQL. C'est une
// PRECONDITION, pas un test rouge du produit. Si le runtime/conteneur manque,
// l'execution est BLOQUEE (pas un rouge fonctionnel).
// En S03.3 dans la sandbox : Docker ABSENT -> BLOQUE. Sur le poste autorise (S03.4),
// apres demarrage du banc, ce test verifiera la disponibilite reelle.
// ============================================================================
import { test } from 'node:test';
import { execSync } from 'node:child_process';

test('T-10 — disponibilite des composants reels (precondition)', (t) => {
  let dockerOk = false;
  try {
    execSync('docker version --format "{{.Server.Version}}"', { stdio: 'ignore' });
    dockerOk = true;
  } catch {
    dockerOk = false;
  }
  if (!dockerOk) {
    t.skip('BLOQUE : Docker absent dans cet environnement (sandbox). Preconditions a executer sur le poste autorise avec Docker (S03.4) — pas un rouge fonctionnel.');
    return;
  }
  // Docker present : le banc doit etre demarre pour que les composants soient
  // accessibles. En S03.3 le banc n est pas demarre -> precondition non remplie.
  t.skip('BLOQUE : banc non demarre (la realisation est S03.4). La disponibilite est une precondition, pas un rouge fonctionnel.');
});

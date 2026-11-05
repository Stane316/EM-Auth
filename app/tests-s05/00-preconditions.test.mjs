// ============================================================================
// EM AUTH - S05.3 - Precondition de l'environnement de test (niveau DOUBLES).
// ----------------------------------------------------------------------------
// But : etablir que l'environnement est VALIDE avant d'interpreter un rouge.
// Si cette suite echoue, l'environnement est en cause => BLOCKED, et les rouges
// fonctionnels des fichiers suivants ne doivent PAS etre interpretes.
// Une panne d'IdP, de navigateur ou d'authentificateur est BLOCKED, jamais un
// rouge fonctionnel : ces niveaux ne sont pas requis ici (voir 07).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { policy, accounts, routes, msg } from './load-s05.mjs';

test('S05-PRE-01 — environnement DOUBLES valide : Node present, contrat S05 lisible et fictif', () => {
  assert.ok(process.versions.node, 'Node doit etre disponible');
  const p = policy();
  assert.equal(p.synthetic, true, 'le contrat S05 doit etre marque synthetique');
  assert.equal(accounts().length, 5, 'les 5 comptes fictifs confirmes par R1 doivent etre lisibles');
  assert.ok(routes().screens.length >= 7, 'la carte des ecrans du guide doit etre lisible');
  assert.equal(typeof msg('ENROL_OK'), 'string', 'le catalogue de messages doit etre lisible');
});

test('S05-PRE-02 — aucun secret requis : le contrat ne contient ni mot de passe ni jeton', () => {
  const p = policy();
  const serialized = JSON.stringify(p) + JSON.stringify(accounts());
  for (const forbidden of ['password', 'client_secret', 'otp', 'pin', 'biometric_template']) {
    assert.equal(
      serialized.toLowerCase().includes(`"${forbidden}"`),
      false,
      `le contrat ne doit contenir aucun champ ${forbidden}`,
    );
  }
});

test(
  'S05-PRE-03 — banc reel (Keycloak + PostgreSQL) : niveau INTEGRATION, non requis au niveau DOUBLES',
  { skip: 'Niveau integration execute en 05.4 sur le poste utilisateur. Ici : DOUBLES uniquement. Une panne d IdP reel serait BLOCKED, pas un rouge fonctionnel.' },
  () => {},
);

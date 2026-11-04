// ============================================================================
// S03.3 — Tests « exclusion des secrets » (TEST-FIRST).
// ----------------------------------------------------------------------------
// Ecrits AVANT la configuration du banc. Attendu en S03.3 : ROUGE fonctionnel
// pour le controle sur la configuration (absente). Le cas negatif verifie que le
// detecteur de secrets rejette bien un faux secret synthétique (aucun secret reel
// n'est utilise ni stocke). Memes assertions rejouees en S03.4.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const composePath = fileURLToPath(new URL('../compose.yaml', import.meta.url));

// Motifs de secrets REELS a exclure. Les identifiants de test fictifs du banc
// (mots de passe de laboratoire) ne correspondent pas a ces motifs.
const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bghp_[A-Za-z0-9]{36}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/
];

function containsRealSecret(content) {
  return secretPatterns.some((p) => p.test(content));
}

test('T-09 — aucun secret reel dans la configuration du banc', () => {
  assert.ok(
    existsSync(composePath),
    'compose.yaml manquant : le controle d exclusion des secrets ne peut pas encore s executer (configuration absente, attendu en S03.3)'
  );
  const content = readFileSync(composePath, 'utf8');
  assert.equal(containsRealSecret(content), false, 'secret reel detecte dans compose.yaml — il doit etre retire');
});

test('T-09neg — cas negatif : le detecteur rejette un faux secret synthetique', () => {
  // Faux secrets synthetiques (jamais de vrais secrets), construits par concatenation
  // pour que le motif litteral n apparaisse pas contigu dans la source (evite tout
  // declenchement des protections anti-secrets a la publication).
  const fakePrivateKey = '-----BEGIN ' + 'RSA PRIVATE KEY-----\nFAKE_SYNTHETIC_NOT_A_REAL_KEY\n-----END ' + 'RSA PRIVATE KEY-----';
  const fakeAwsKey = 'AKIA' + 'IOSFODNN7EXAMPLE';
  assert.equal(containsRealSecret(fakePrivateKey), true, 'le detecteur doit reperer une fausse cle privee');
  assert.equal(containsRealSecret(fakeAwsKey), true, 'le detecteur doit reperer un faux jeton type AWS');
  // Cas positif : un mot de passe de laboratoire fictif n est pas un secret reel.
  assert.equal(containsRealSecret('KC_BOOTSTRAP_ADMIN_PASSWORD: bench-test-only'), false, 'un identifiant de test fictif ne doit pas etre flagge');
});

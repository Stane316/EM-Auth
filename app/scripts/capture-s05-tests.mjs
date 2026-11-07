// ============================================================================
// EM AUTH - S05.3 - Capture des resultats de tests vers un fichier TEXTE.
// ----------------------------------------------------------------------------
// But : produire une preuve exploitable (.txt, jamais JSON) contenant
// l'environnement, les compteurs des deux suites, la liste des tests et la
// CLASSIFICATION de chaque echec : rouge fonctionnel attendu (comportement
// 05.4 absent) ou anomalie a investiguer. Portable Windows / Linux (Node seul).
// ----------------------------------------------------------------------------
// Usage :  node scripts/capture-s05-tests.mjs [chemin-sortie.txt]
// Aucun secret n'est ecrit : uniquement des noms de tests et des compteurs.
// ============================================================================
import { spawnSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : path.resolve(APP_DIR, '../Blueprint/Sprints/Sprint-05/Livrables/S05-3-PREUVE-TESTS.txt');

function runSuite(label, glob) {
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', glob], {
    cwd: APP_DIR, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
  });
  const out = (r.stdout || '') + (r.stderr || '');
  const num = (key) => {
    const m = out.match(new RegExp(`^# ${key} (\\d+)$`, 'm'));
    return m ? Number(m[1]) : null;
  };
  const failed = [...out.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1].trim());
  const passed = [...out.matchAll(/^ok \d+ - (.+)$/gm)]
    .map((m) => m[1].trim())
    .filter((t) => !t.includes('# SKIP')); // un SKIP n'est jamais un PASS
  const skipped = [...out.matchAll(/^ok \d+ - (.+) # SKIP/gm)].map((m) => m[1].split('# SKIP')[0].trim());
  const missingBehaviour = (out.match(/comportement S05 manquant/g) || []).length;
  const harness = /MODULE_NOT_FOUND|Cannot find module/.test(out);
  return {
    label, glob, exitCode: r.status, harness,
    tests: num('tests'), pass: num('pass'), fail: num('fail'), skip: num('skipped'),
    durationMs: (out.match(/^# duration_ms ([\d.]+)$/m) || [])[1] ?? '?',
    failed, passed, skipped, missingBehaviour, raw: out,
  };
}

const s04 = runSuite('S04 (BFF/OIDC existant — doit rester vert)', 'tests/*.test.mjs');
const s05 = runSuite('S05 (tests-first — rouge fonctionnel attendu)', 'tests-s05/*.test.mjs');

const L = [];
L.push('===========================================================================');
L.push('EM AUTH - S05.3 - PREUVE DE TESTS (niveau DOUBLES / logique pure)');
L.push('===========================================================================');
L.push(`Date de capture (UTC) : ${new Date().toISOString()}`);
L.push(`Node                  : ${process.version}`);
L.push(`Plateforme            : ${process.platform} ${process.arch}`);
L.push(`Repertoire            : app/`);
L.push(`Niveau de preuve      : DOUBLES uniquement (aucun navigateur, aucun authentificateur, aucun IdP)`);
L.push(`Mandat                : G2 etendue S05 (Q1, 04-11-2026) - synthetique, fictif, 0 EUR`);
L.push('');
L.push('--- RAPPEL DE METHODE -----------------------------------------------------');
L.push('Tests ecrits AVANT le comportement (05.4). Un echec portant le motif');
L.push('"comportement S05 manquant" est le ROUGE FONCTIONNEL ATTENDU : le parcours');
L.push("n'existe pas encore. Les memes assertions seront rejouees en 05.4, sans");
L.push('affaiblissement. Un crash de harness (MODULE_NOT_FOUND) ou une panne d IdP,');
L.push('de navigateur ou d authentificateur serait BLOCKED, pas un rouge.');
L.push('');
L.push('--- SUITE S04 : NON REGRESSION --------------------------------------------');
L.push(`Commande : node --test "tests/*.test.mjs"`);
L.push(`Resultat : tests ${s04.tests} / pass ${s04.pass} / fail ${s04.fail} / skipped ${s04.skip} / duration_ms ${s04.durationMs}`);
L.push(`Crash de harness : ${s04.harness ? 'OUI (BLOQUANT)' : 'non'}`);
L.push(`Verdict  : ${s04.fail === 0 && !s04.harness ? 'VERT - les refus surs S04 ne sont pas affaiblis' : 'ANOMALIE - regression a investiguer'}`);
L.push('');
L.push('--- SUITE S05 : TESTS-FIRST -----------------------------------------------');
L.push(`Commande : node --test "tests-s05/*.test.mjs"`);
L.push(`Resultat : tests ${s05.tests} / pass ${s05.pass} / fail ${s05.fail} / skipped ${s05.skip} / duration_ms ${s05.durationMs}`);
L.push(`Crash de harness : ${s05.harness ? 'OUI => BLOCKED, ne pas interpreter les rouges' : 'non => environnement valide'}`);
L.push(`Echecs portant le motif "comportement S05 manquant" : ${s05.missingBehaviour}`);
let verdictS05;
if (s05.harness) {
  verdictS05 = 'BLOCKED - crash de harness : ne pas interpreter les resultats';
} else if (s05.fail === 0) {
  verdictS05 = 'VERT - comportement realise ; memes assertions rejouees sans affaiblissement (voir git : tests inchanges)';
} else if (s05.missingBehaviour >= s05.fail) {
  verdictS05 = 'ROUGE FONCTIONNEL ATTENDU et correctement attribue (comportement 05.4 absent)';
} else {
  verdictS05 = 'ANOMALIE - au moins un echec n est pas attribuable au comportement manquant';
}
L.push(`Verdict  : ${verdictS05}`);
L.push('');
L.push('--- DETAIL S05 : TESTS PASS (contrat + refus surs herites) ------------------');
for (const t of s05.passed) L.push(`  PASS  ${t}`);
L.push('');
L.push('--- DETAIL S05 : TESTS SKIP (niveaux de preuve NON EXECUTES) ----------------');
for (const t of s05.skipped) L.push(`  SKIP  ${t}`);
L.push('');
L.push('--- DETAIL S05 : TESTS EN ROUGE (comportement a realiser en 05.4) -----------');
for (const t of s05.failed) L.push(`  ROUGE ${t}`);
L.push('');
L.push('--- LIMITES ---------------------------------------------------------------');
L.push('- Aucun navigateur reel, aucun authentificateur virtuel ou physique teste ici.');
L.push('- Aucune separation humaine demontree (simulation de roles seulement).');
L.push('- Aucun IdP reel sollicite : le niveau integration est reserve a 05.4.');
L.push('- Les tests PASS de contrat verifient des DONNEES (decisions D1-D4/R1),');
L.push('  pas un controle de securite en fonctionnement.');
L.push('- Aucun secret, biometrie ni justificatif reel dans cette preuve.');
L.push('===========================================================================');

mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, L.join('\n') + '\n', 'utf8');
console.log(L.slice(0, 40).join('\n'));
console.log(`\nPreuve ecrite : ${OUT}`);
process.exitCode = 0;

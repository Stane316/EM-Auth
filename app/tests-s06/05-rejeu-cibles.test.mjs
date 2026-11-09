// ============================================================================
// EM AUTH - S06.3 - Rejeu controle, observation par cible, repliques (T03, T08).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. Deux contextes fictifs distincts sont modeles en memoire.
// Aucun rejeu n'est effectue contre un composant reel : cela releve de 06.4 sous
// mandat, avec le banc demarre. Aucune replique ni cache n'existe dans le depot :
// T08 reste INCONNU et ne doit produire aucune couverture revendiquee.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  loadLifecycle, missing, fakeOrder, fakeSession, fakeTarget, contract, scenario,
} from './load-s06.mjs';

test('S06-T03a — deux sessions fictives distinctes sont evaluees separement', async () => {
  const rev = await loadLifecycle('revocation');
  assert.ok(rev, missing('revocation'));
  assert.equal(typeof rev.evaluateSessions, 'function', 'l evaluation par session doit exister');
  const s1 = fakeSession({ id: 'session-fictive-1' });
  const s2 = fakeSession({ id: 'session-fictive-2' });
  const r = rev.evaluateSessions({ order: fakeOrder(), sessions: [s1, s2], revokedIds: [s1.id] });
  assert.equal(r.results.length, 2, 'chaque session doit produire son propre resultat');
  const parId = Object.fromEntries(r.results.map((x) => [x.sessionId, x.code]));
  assert.equal(parId['session-fictive-1'], 'SESSION_BFF_REVOKED', 'la session revoquee doit etre distinguee');
  assert.equal(parId['session-fictive-2'], 'SESSION_BFF_ACTIVE',
    'une session non revoquee doit rester declaree active : aucune propagation presumee');
});

test('S06-T03b — chaque cible mesuree est observee separement, sans extrapolation', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(typeof mes.observeTargets, 'function', 'l observation par cible doit exister');
  const r = mes.observeTargets({ order: fakeOrder({ t0: 1000 }), targets: [fakeTarget('C1'), fakeTarget('C3')] });
  assert.equal(r.results.length, 2, 'C1 et C3 doivent etre rapportees separement');
  for (const x of r.results) {
    assert.ok(['C1', 'C3'].includes(x.target), 'seules les cibles mesurees de Q1 doivent apparaitre');
    assert.ok('observed' in x, 'chaque cible doit declarer si elle a ete observee');
  }
});

test('S06-T03c — une cible non observee est INCONNUE, jamais reussie', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  const r = mes.observeTargets({
    order: fakeOrder(), targets: [{ ...fakeTarget('C3'), observed: false }],
  });
  assert.equal(r.results[0].verdict, 'INCONNU', 'Q5 : cible non observee = INCONNU');
  assert.equal(r.results[0].code, 'TARGET_UNOBSERVED', 'l absence d observation doit etre nommee');
  assert.equal(r.results[0].ok ?? false, false, 'une cible non observee ne doit jamais compter comme succes');
});

test('S06-T03d — C4 est rapportee comme consequence de C1, jamais comme cible independante', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  const r = mes.observeTargets({ order: fakeOrder(), targets: [fakeTarget('C1'), fakeTarget('C4')] });
  const c4 = r.results.find((x) => x.target === 'C4');
  assert.ok(c4, 'C4 doit etre rapportee');
  assert.equal(c4.independent, false, 'Q1 : C4 ne doit pas etre comptee comme cible independante');
  assert.equal(c4.dependsOn, 'C1', 'C4 doit rester rattachee a C1');
});

test('S06-T08 — repliques et cache absents : INCONNU, aucune couverture revendiquee', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(scenario('S06-T08').niveau, 'INCONNU', 'le catalogue doit classer T08 en INCONNU');
  const absentes = contract().cibles.absentes.map((x) => x.id);
  assert.ok(absentes.includes('C6'), 'le cache ou la replique doit etre inventorie comme absent');
  const r = mes.observeTargets({ order: fakeOrder(), targets: [{ id: 'C6', observed: false }] });
  assert.equal(r.results[0].verdict, 'INCONNU', 'une replique absente ne peut produire de mesure');
  assert.equal(r.globalRevocationProven, false,
    'aucune revocation globale ne doit etre declaree sur des cibles non observees');
});

test(
  'S06-T03reel — rejeu contre IdP et API reellement executes : niveau INTEGRATION',
  { skip: 'BLOCKED en 06.3 : aucun composant reel demarre ni autorise pour le rejeu. Le rejeu controle releve de 06.4 sous mandat, sur le poste. Un double ne remplace pas une API reelle.' },
  () => {},
);

// ============================================================================
// EM AUTH - S06.3 - Protocole de mesure t0-t4 et classement panne / refus (T06).
// ----------------------------------------------------------------------------
// NIVEAU : DOUBLES. Aucune panne reelle n'est provoquee : l'indisponibilite est
// modelee par un drapeau fictif. Provoquer une panne reelle exigirait un mandat
// specifique et n'est pas autorise ici.
// ----------------------------------------------------------------------------
// REGLE CARDINALE : panne = BLOCKED ; cible non observee = INCONNU ; refus sur =
// refus fonctionnel. Ces trois verdicts ne doivent JAMAIS etre confondus.
// Aucun seuil n'est asserte : Q4 interdit tout seuil a priori.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadLifecycle, missing, fakeOrder, fakeTarget, contract } from './load-s06.mjs';

test('S06-MES-01 — les reperes t0 a t4 sont enregistres dans un ordre coherent', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(typeof mes.record, 'function', 'record doit collecter les reperes du protocole');
  const r = mes.record({
    order: fakeOrder({ t0: 1000 }), target: fakeTarget('C1'),
    t1: 1010, t2: 1020, lastAcceptance: 1400, firstStableRefusal: 1500, t4: 1600,
  });
  assert.equal(r.code, 'MEASURE_RECORDED', 'une mesure complete doit etre nommee');
  assert.equal(r.t0, 1000, 't0 doit etre l horodatage de l ordre');
  assert.ok(r.t1 >= r.t0 && r.t2 >= r.t1, 't1 et t2 ne peuvent preceder l ordre');
  assert.ok(r.firstStableRefusal >= r.lastAcceptance,
    'le premier refus stable ne peut preceder la derniere acceptation observee');
  assert.equal(r.delayMs, 500, 'le delai doit etre calcule (t3 - t0), jamais estime');
});

test('S06-MES-02 — sans refus stable observe, le delai est INCONNU et non borne', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  const r = mes.record({
    order: fakeOrder({ t0: 1000 }), target: fakeTarget('C1'),
    t1: 1010, lastAcceptance: 900000, firstStableRefusal: null,
  });
  assert.equal(r.code, 'MEASURE_UNKNOWN', 'l absence de refus stable doit etre nommee');
  assert.equal(r.delayMs, 'INCONNU', 'Q5 : delai INCONNU, jamais 0 ni une valeur inventee');
  assert.equal(r.withdrawnInWindow, false, 'la cible doit etre declaree non retiree dans la fenetre');
});

test('S06-MES-03 — un refus suivi d un succes n est pas stable', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(typeof mes.isStableRefusal, 'function', 'la stabilite du refus doit etre evaluable');
  const instable = mes.isStableRefusal({ samples: ['refus', 'succes', 'refus'], windowEnd: 2000 });
  assert.equal(instable.stable, false, 'un succes ulterieur invalide la stabilite du refus');
  const stable = mes.isStableRefusal({ samples: ['succes', 'refus', 'refus'], windowEnd: 2000 });
  assert.equal(stable.stable, true, 'un refus sans succes ulterieur dans la fenetre est stable');
});

test('S06-T06a — etat invérifiable : l action sensible est refusee et signalee', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(typeof mes.evaluateSensitiveAction, 'function', 'l evaluation en etat invérifiable doit exister');
  const r = mes.evaluateSensitiveAction({ stateVerifiable: false, action: 'write' });
  assert.equal(r.ok, false, 'si l etat necessaire est invérifiable, l action sensible doit etre refusee');
  assert.equal(r.code, 'STATE_UNVERIFIABLE_REFUSED', 'le refus doit etre nomme et signalable');
});

test('S06-T06b — panne d infrastructure = BLOCKED, distinct d un refus et d INCONNU', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  const panne = mes.observeTargets({
    order: fakeOrder(), targets: [{ ...fakeTarget('C3'), reachable: false, observed: false }],
  });
  assert.equal(panne.results[0].verdict, 'BLOCKED',
    'une cible injoignable pour cause technique est BLOCKED, pas un rouge fonctionnel');
  assert.equal(panne.results[0].code, 'TARGET_BLOCKED', 'la panne doit etre nommee distinctement');
  assert.notEqual(panne.results[0].verdict, 'INCONNU',
    'BLOCKED et INCONNU ne doivent pas etre confondus : panne technique vs absence d observation');
});

test('S06-MES-04 — aucun seuil n est applique : l acceptation metier reste INCONNUE', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  const r = mes.record({
    order: fakeOrder({ t0: 1000 }), target: fakeTarget('C1'),
    t1: 1010, lastAcceptance: 1400, firstStableRefusal: 1500,
  });
  assert.equal(r.businessAcceptance, 'INCONNU',
    'un delai mesure ne vaut pas acceptation metier : aucun seuil client convenu (Q4)');
  assert.equal(r.labThreshold, null, 'aucun seuil de laboratoire ne doit etre applique');
  assert.equal(contract().seuils.acceptationMetier, 'INCONNU', 'le contrat doit rester sans seuil');
});

test('S06-MES-05 — la collecte ne journalise aucun cookie, code, jeton ou secret', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(typeof mes.redact, 'function', 'une expurgation doit exister avant toute journalisation');
  const Brut = {
    target: 'C1', delayMs: 500, verdict: 'REFUS',
    cookie: 'valeur-fictive-a-expurger', authorization: 'valeur-fictive-a-expurger',
    access_token: 'valeur-fictive-a-expurger', code: 'valeur-fictive-a-expurger',
  };
  const propre = mes.redact(Brut);
  const cles = Object.keys(propre).map((k) => k.toLowerCase());
  for (const interdit of contract().champsInterditsDansPreuves) {
    assert.equal(cles.includes(interdit), false, `le champ ${interdit} doit etre expurge de la preuve`);
  }
  assert.equal(propre.target, 'C1', 'les champs utiles doivent etre conserves');
  assert.equal(propre.delayMs, 500, 'la mesure utile doit etre conservee');
});

test('S06-MES-06 — cadence et plafond sont des parametres, pas des seuils implicites', async () => {
  const mes = await loadLifecycle('measure');
  assert.ok(mes, missing('measure'));
  assert.equal(typeof mes.observationPlan, 'function', 'le plan d observation doit exposer ses parametres');
  const p = mes.observationPlan({ tokenExp: 300000 });
  assert.equal(p.cadenceMs, contract().protocoleMesure.cadenceMs, 'la cadence doit venir du contrat');
  assert.ok(p.windowEndMs <= contract().protocoleMesure.plafondMs, 'le plafond doit borner l observation');
  assert.equal(p.isAcceptanceThreshold, false,
    'le plan doit declarer explicitement qu il n est pas un seuil d acceptation');
});

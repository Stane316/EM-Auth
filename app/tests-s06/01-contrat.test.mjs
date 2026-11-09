// ============================================================================
// EM AUTH - S06.3 - Integrite du contrat candidat et du catalogue de scenarios.
// ----------------------------------------------------------------------------
// Ces tests portent sur les FIXTURES (donnees), pas sur un comportement. Ils
// doivent PASSER des 06.3 : ils verrouillent les decisions Q1-Q5 et le protocole
// de mesure pour que 06.4 ne puisse pas les affaiblir silencieusement.
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contract, scenarios, scenario, loadFixture } from './load-s06.mjs';

test('S06-CTR-01 — Q1 : seules C1 et C3 sont des cibles mesurees independantes', () => {
  const c = contract().cibles;
  assert.deepEqual(c.mesurees.map((x) => x.id).sort(), ['C1', 'C3'],
    'Q1 impose exactement la session BFF et l IdP comme cibles mesurees');
  for (const t of c.mesurees) {
    assert.equal(t.independante, true, `la cible ${t.id} doit etre independante`);
    assert.ok(t.source, `la cible ${t.id} doit etre sourcee dans le depot`);
  }
});

test('S06-CTR-02 — Q1 : /api/notes est une consequence de C1, jamais une cible independante', () => {
  const c4 = contract().cibles.consequence.find((x) => x.id === 'C4');
  assert.ok(c4, 'C4 doit etre declaree');
  assert.equal(c4.independante, false, 'C4 ne doit pas etre comptee comme cible independante');
  assert.equal(c4.dependDe, 'C1', 'C4 doit dependre explicitement de la session BFF');
});

test('S06-CTR-03 — cibles absentes declarees INCONNU, non couvertes par defaut', () => {
  const abs = contract().cibles.absentes;
  assert.ok(abs.length >= 3, 'les cibles absentes doivent etre inventoriees');
  for (const a of abs) {
    assert.match(a.traitement, /INCONNU/, `la cible absente ${a.id} doit etre traitee en INCONNU`);
  }
});

test('S06-CTR-04 — Q3 : portee de revocation = refresh + session BFF, fenetre residuelle a mesurer', () => {
  const p = contract().porteeRevocation;
  assert.match(p.refreshToken, /revoquer/, 'le refresh token doit etre revoque');
  assert.match(p.sessionBff, /supprimer/, 'la session BFF doit etre supprimee');
  assert.match(p.accessTokenDejaEmis, /MESURER/, 'la fenetre residuelle du jeton d acces doit etre mesuree');
  assert.equal(p.backChannelLogout, false, 'le back-channel logout est hors perimetre a ce stade');
  assert.equal(p.introspection, false, 'l introspection est hors perimetre a ce stade');
});

test('S06-CTR-05 — Q4 : aucun seuil a priori ; acceptation metier INCONNUE', () => {
  const s = contract().seuils;
  assert.equal(s.seuilLaboratoire, null, 'aucun seuil de laboratoire ne doit etre fixe a priori');
  assert.equal(s.seuilClient, null, 'aucun seuil client ne doit etre invente');
  assert.equal(s.seuilMetier, null, 'aucun seuil metier ne doit etre invente');
  assert.equal(s.acceptationMetier, 'INCONNU', 'l acceptation metier doit rester INCONNUE');
});

test('S06-CTR-06 — Q5 : protocole t0-t4, cible non observee = INCONNU, panne = BLOCKED', () => {
  const p = contract().protocoleMesure;
  assert.deepEqual(p.reperes, ['t0', 't1', 't2', 't3', 't4'],
    'le protocole doit reprendre les reperes t0 a t4 du README section 7');
  assert.equal(p.cibleNonObservee, 'INCONNU', 'une cible non observee doit etre INCONNUE');
  assert.equal(p.panne, 'BLOCKED', 'une panne doit etre BLOCKED, distinct d un refus');
  assert.match(p.stabilite, /aucun succes ulterieur/, 'la stabilite du refus doit etre definie');
  assert.ok(p.cadenceMs > 0, 'une cadence d observation doit etre definie');
  assert.ok(p.plafondMs > 0, 'un plafond d observation doit etre defini');
});

test('S06-CTR-07 — la fenetre d observation n est pas un seuil d acceptation deguise', () => {
  const c = contract();
  assert.match(c.protocoleMesure._note, /PARAMETRES/,
    'la fenetre doit etre explicitement un parametre de protocole');
  assert.equal(c.seuils.seuilLaboratoire, null,
    'le plafond d observation ne doit pas devenir un seuil de laboratoire implicite');
});

test('S06-CTR-08 — catalogue : les 10 scenarios du plan officiel sont presents et non executes', () => {
  const ids = scenarios().map((s) => s.id);
  const attendus = Array.from({ length: 10 }, (_, i) => `S06-T${String(i + 1).padStart(2, '0')}`);
  assert.deepEqual(ids, attendus, 'le catalogue doit suivre S06-T01 a T10 du README, sans le remplacer');
  for (const s of scenarios()) {
    assert.ok(s.niveau, `le scenario ${s.id} doit declarer son niveau de preuve`);
    assert.ok(s.attendu, `le scenario ${s.id} doit declarer son resultat attendu`);
    assert.ok(Array.isArray(s.req) && s.req.length > 0, `le scenario ${s.id} doit etre rattache a une exigence`);
  }
});

test('S06-CTR-09 — S06-T04 est le scenario central et attend un ECART, pas une reussite', () => {
  const t = scenario('S06-T04');
  assert.equal(t.central, true, 'T04 doit etre marque comme central');
  assert.match(t.attendu, /ECART ATTENDU/,
    'T04 attend un ecart architectural a publier ; le corriger pendant la mesure detruirait la preuve');
});

test('S06-CTR-10 — T08 (repliques et cache) reste INCONNU faute de composant', () => {
  assert.equal(scenario('S06-T08').niveau, 'INCONNU',
    'aucune replique ni cache n existe dans le depot : aucune couverture ne doit etre revendiquee');
});

test('S06-CTR-11 — les scenarios M01-M06 de 06.2 sont mappes sur T01-T10, sans les remplacer', () => {
  assert.equal(scenarios().length, 10, 'le catalogue reste celui du plan officiel');
  const inverse = loadFixture('s06-scenarios.json').mappingInverse;
  for (const m of ['M01', 'M02', 'M03', 'M04', 'M05', 'M06']) {
    assert.ok(Array.isArray(inverse[m]) && inverse[m].length > 0, `${m} doit etre mappe sur au moins un scenario T`);
    for (const t of inverse[m]) {
      assert.match(t, /^S06-T\d{2}$/, `${m} doit pointer vers un identifiant du plan officiel`);
    }
  }
});

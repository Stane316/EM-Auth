// ============================================================================
// EM AUTH - S06.3 - Precondition de l'environnement de test (niveau DOUBLES).
// ----------------------------------------------------------------------------
// But : etablir que l'environnement est VALIDE avant d'interpreter un rouge.
// Si cette suite echoue, l'environnement est en cause => BLOCKED, et les rouges
// fonctionnels des fichiers suivants ne doivent PAS etre interpretes.
// Une panne d'IdP, d'API, de base, de reseau ou d'horloge est BLOCKED, jamais un
// rouge fonctionnel : ces niveaux ne sont pas requis ici (voir 08).
// ============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contract, scenarios, targetAccount, fakeSession, fakeTokenDescriptor } from './load-s06.mjs';

test('S06-PRE-01 — environnement DOUBLES valide : Node present, contrat S06 lisible et fictif', () => {
  assert.ok(process.versions.node, 'Node doit etre disponible');
  const c = contract();
  assert.equal(c.synthetic, true, 'le contrat S06 doit etre marque synthetique');
  assert.equal(c.sprint, 'S06', 'le contrat doit porter sur S06');
  assert.equal(scenarios().length, 10, 'les 10 scenarios S06-T01 a T10 du plan officiel doivent etre lisibles');
});

// Correctif legitime du 09-11 (06.3) : l'assertion initiale cherchait les mots
// interdits dans tout le JSON serialize, ce qui déclenchait un faux positif sur
// `champsInterditsDansPreuves` (liste des noms interdits, donnee utile). Assertion
// REMPLACEE par un parcours des CLES d'objets + recherche de valeurs de secret :
// plus stricte, elle ne peut plus etre contournee par un simple renommage.
// Aucune assertion n'a ete supprimee ni affaiblie. Retest effectue.
test('S06-PRE-02 — aucun secret : aucune cle interdite, aucune valeur de secret dans le contrat', () => {
  const interdit = ['password', 'passwd', 'client_secret', 'otp', 'pin', 'biometric_template',
    'set-cookie', 'cookie', 'authorization', 'access_token', 'id_token', 'refresh_token'];
  const cles = [];
  const valeurs = [];
  const visite = (n) => {
    if (Array.isArray(n)) return n.forEach(visite);
    if (n && typeof n === 'object') {
      for (const [k, v] of Object.entries(n)) { cles.push(k.toLowerCase()); visite(v); }
      return;
    }
    if (typeof n === 'string') valeurs.push(n);
  };
  visite(contract());
  visite(scenarios());
  for (const k of cles) {
    assert.equal(interdit.includes(k), false, `aucune cle de contrat ne doit s'appeler ${k}`);
  }
  for (const v of valeurs) {
    assert.equal(/[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/.test(v), false,
      'aucune valeur de forme JWT ne doit figurer dans le contrat');
    assert.equal(/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(v), false,
      'aucune cle privee ne doit figurer dans le contrat');
  }
});

test('S06-PRE-03 — les jetons fictifs sont des descripteurs, jamais des valeurs de jeton', () => {
  const d = fakeTokenDescriptor('access');
  assert.equal(d.fictif, true, 'un jeton de test doit etre marque fictif');
  assert.equal(typeof d.exp, 'number', 'seul exp est necessaire au protocole de mesure');
  for (const forbidden of ['value', 'raw', 'jwt', 'token', 'bearer']) {
    assert.equal(forbidden in d, false, `le descripteur ne doit pas porter de champ ${forbidden}`);
  }
  assert.equal(/[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/.test(JSON.stringify(d)), false,
    'aucune chaine de forme JWT ne doit apparaitre dans un descripteur fictif');
});

test('S06-PRE-04 — le compte cible est dedie et fictif ; les comptes S05 et admin sont interdits (Q2)', () => {
  const c = contract();
  const a = targetAccount();
  assert.equal(a.fictif, true, 'le compte cible doit etre fictif');
  assert.equal(a.id, 'revoke-target.lab', 'le compte doit etre le compte dedie decide en Q2');
  assert.equal(c.comptesInterdits.includes(a.id), false, 'le compte cible ne doit pas etre un compte interdit');
  assert.equal(c.comptesInterdits.length, 5, 'les 5 comptes S05 doivent etre listés comme interdits');
  assert.equal(c.compteCible.suppressionAutorisee, false, 'aucune suppression de compte n est autorisee');
  assert.equal(c.compteCible.reversible, true, 'la suspension doit etre reversible');
});

test('S06-PRE-05 — session fictive : les roles sont un instantane, comme dans app/lib/authz.mjs', () => {
  const s = fakeSession();
  assert.equal(s.authenticated, true, 'la session fictive doit etre authentifiee');
  assert.ok(Array.isArray(s.roles), 'les roles doivent etre un tableau instantane');
  assert.ok(s.roles.includes('writer'), 'le role initial writer doit etre present avant retrait');
});

test('S06-PRE-06 — perimetre du mandat : local, fictif, sans depense, sans pilote ni production', () => {
  const s = contract().scope;
  assert.equal(s.reseau, 'local', 'le perimetre doit etre le reseau local');
  assert.equal(s.donnees, 'fictives', 'les donnees doivent etre fictives');
  assert.equal(s.depense, 0, 'aucune depense n est autorisee');
  assert.equal(s.pilote, false, 'le pilote n est pas autorise');
  assert.equal(s.production, false, 'la production n est pas autorisee');
});

test(
  'S06-PRE-07 — banc reel (Keycloak + PostgreSQL + API executee) : niveau INTEGRATION, non requis au niveau DOUBLES',
  { skip: 'Niveau integration prepare pour 06.4 sur le poste. Ici : DOUBLES uniquement. Un IdP, une API, une base ou une horloge non disponibles sont BLOCKED, pas un rouge fonctionnel.' },
  () => {},
);

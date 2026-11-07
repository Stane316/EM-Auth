// ============================================================================
// EM AUTH - S05.4 - Essais HTTP du laboratoire (niveau SIMULATION DE ROLES).
// ----------------------------------------------------------------------------
// NIVEAU DE PREUVE : requetes HTTP REELLES contre le BFF demarre en processus,
// avec SELECTEUR DE ROLE FICTIF. Ce n'est PAS un navigateur, PAS une ceremonie
// WebAuthn, PAS une authentification reelle des operateurs, et PAS deux humains.
// Ce script couvre donc T06/T07/T08/T10 au niveau "HTTP + roles simules".
// T01..T05 (WebAuthn reel) restent NON EXECUTES ici : ils exigent le poste.
// ----------------------------------------------------------------------------
// Usage : node scripts/essais-s05-http.mjs [sortie.txt]
// Aucun secret produit : uniquement des codes, messages et references fictives.
// ============================================================================
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../server.mjs';

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : path.resolve(APP_DIR, '../Blueprint/Sprints/Sprint-05/Livrables/S05-4-PREUVE-HTTP-SANDBOX.txt');

const results = [];
const record = (id, attendu, observe, conforme, detail = '') =>
  results.push({ id, attendu, observe, conforme, detail });

/** Petit client HTTP avec pot a cookies independant (= une "session navigateur"). */
function client(base) {
  let cookie = '';
  return {
    async get(p) {
      const r = await fetch(base + p, { headers: cookie ? { cookie } : {}, redirect: 'manual' });
      const sc = r.headers.getSetCookie?.() ?? [];
      for (const c of sc) cookie = c.split(';')[0];
      return { status: r.status, text: await r.text() };
    },
    async form(p, fields) {
      const body = new URLSearchParams(fields).toString();
      const r = await fetch(base + p, {
        method: 'POST', redirect: 'manual',
        headers: { 'content-type': 'application/x-www-form-urlencoded', ...(cookie ? { cookie } : {}) },
        body,
      });
      const sc = r.headers.getSetCookie?.() ?? [];
      for (const c of sc) cookie = c.split(';')[0];
      return { status: r.status, text: await r.text() };
    },
    async json(p, obj, csrf) {
      const r = await fetch(base + p, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-csrf-token': csrf, ...(cookie ? { cookie } : {}) },
        body: JSON.stringify(obj),
      });
      return { status: r.status, body: await r.json() };
    },
    csrfFrom(html) {
      const m = html.match(/name="_csrf" value="([^"]+)"/) ?? html.match(/data-csrf="([^"]+)"/);
      return m ? m[1] : '';
    },
  };
}

const app = createApp({ clientSecret: 'secret-fictif-essai-http' });
const server = app.listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}`;

try {
  // --- Ecran d'accueil -----------------------------------------------------
  const anon = client(base);
  const home = await anon.get('/lab');
  record('S05-HTTP-00', '200 + titre du laboratoire', `${home.status}`, home.status === 200 && home.text.includes('Laboratoire MFA'));

  // --- SESSION 1 : initiateur ---------------------------------------------
  const init = client(base);
  await init.form('/lab/session/ouvrir', { account: 'support-init.lab' });
  const openPage = await init.get('/lab/support/ouvrir');
  const csrfInit = init.csrfFrom(openPage.text);
  const opened = await init.form('/lab/support/ouvrir', {
    _csrf: csrfInit, target: 'alice.lab', channel: 'journal-local-fictif', proof: 'oui',
  });
  const ref = (opened.text.match(/DOS-FICTIF-\d+/) ?? [])[0] ?? '';
  record('S05-T07d-1 (ouverture)', 'RECOVERY_OPENED', opened.text.includes('RECOVERY_OPENED') ? 'RECOVERY_OPENED' : 'autre',
    opened.text.includes('RECOVERY_OPENED'), `reference fictive : ${ref}`);

  // --- R5 : meme compte, NOUVELLE session ----------------------------------
  const initBis = client(base); // pot a cookies distinct = autre session
  await initBis.form('/lab/session/ouvrir', { account: 'support-init.lab' });
  const apPageBis = await initBis.get('/lab/support/approuver');
  const selfApproval = await initBis.form('/lab/support/approuver', {
    _csrf: initBis.csrfFrom(apPageBis.text), ref, reviewed: 'oui',
  });
  record('S05-T07b (R5 : 2 sessions, meme compte)', 'RECOVERY_SELF_APPROVAL',
    selfApproval.text.includes('RECOVERY_SELF_APPROVAL') ? 'RECOVERY_SELF_APPROVAL' : 'autre',
    selfApproval.text.includes('RECOVERY_SELF_APPROVAL'));

  // --- Approbateur non habilite -------------------------------------------
  const alice = client(base);
  await alice.form('/lab/session/ouvrir', { account: 'alice.lab' });
  const apAlice = await alice.get('/lab/support/approuver');
  const notAuth = await alice.form('/lab/support/approuver', {
    _csrf: alice.csrfFrom(apAlice.text), ref, reviewed: 'oui',
  });
  record('S05-T07c (approbateur non habilite)', 'RECOVERY_APPROVER_NOT_AUTHORIZED',
    notAuth.text.includes('RECOVERY_APPROVER_NOT_AUTHORIZED') ? 'RECOVERY_APPROVER_NOT_AUTHORIZED' : 'autre',
    notAuth.text.includes('RECOVERY_APPROVER_NOT_AUTHORIZED'));

  // --- SESSION 2 : approbateur distinct ------------------------------------
  const appro = client(base);
  await appro.form('/lab/session/ouvrir', { account: 'support-appro.lab' });
  const apPage = await appro.get('/lab/support/approuver');
  const approved = await appro.form('/lab/support/approuver', {
    _csrf: appro.csrfFrom(apPage.text), ref, reviewed: 'oui',
  });
  record('S05-T07d-2 (approbateur distinct)', 'RECOVERY_APPROVED',
    approved.text.includes('RECOVERY_APPROVED') ? 'RECOVERY_APPROVED' : 'autre',
    approved.text.includes('RECOVERY_APPROVED'), 'bandeau de limite present : ' + approved.text.includes('separation humaine non demontree'));

  // --- Fraude : nouveau contact -------------------------------------------
  const mallory = client(base);
  await mallory.form('/lab/session/ouvrir', { account: 'support-init.lab' }); // seul un initiateur peut ouvrir
  const fraudPage = await mallory.get('/lab/support/ouvrir');
  const fraud = await mallory.form('/lab/support/ouvrir', {
    _csrf: mallory.csrfFrom(fraudPage.text), target: 'alice.lab',
    channel: 'nouveau-contact-fourni-par-demandeur', proof: 'oui',
  });
  record('S05-T06b (nouveau contact != preuve)', 'RECOVERY_NEW_CONTACT_NOT_PROOF',
    fraud.text.includes('RECOVERY_NEW_CONTACT_NOT_PROOF') ? 'RECOVERY_NEW_CONTACT_NOT_PROOF' : 'autre',
    fraud.text.includes('RECOVERY_NEW_CONTACT_NOT_PROOF'));

  // --- Notification impossible --------------------------------------------
  const notifPage = await init.get('/lab/support/ouvrir');
  const notif = await init.form('/lab/support/ouvrir', {
    _csrf: init.csrfFrom(notifPage.text), target: 'alice.lab',
    channel: 'journal-local-fictif', proof: 'oui', failNotify: 'oui',
  });
  record('S05-T08 (notification impossible)', 'NOTIFY_FAILED',
    notif.text.includes('NOTIFY_FAILED') ? 'NOTIFY_FAILED' : 'autre', notif.text.includes('NOTIFY_FAILED'));

  // --- OTP seul refuse (logique, sans navigateur) --------------------------
  const admin = client(base);
  await admin.form('/lab/session/ouvrir', { account: 'admin.lab' });
  const actPage = await admin.get('/lab/action-sensible');
  const otp = await admin.json('/lab/api/action/otp-only', {}, admin.csrfFrom(actPage.text));
  record('S05-T05b (OTP seul)', 'OTP_INSUFFICIENT', otp.body?.code ?? 'autre', otp.body?.code === 'OTP_INSUFFICIENT');

  // --- Poste partage : fermeture ------------------------------------------
  const closePage = await admin.get('/lab');
  const closed = await admin.form('/lab/session/fermer', { _csrf: admin.csrfFrom(closePage.text) });
  record('S05-T10a (fermeture poste partage)', 'SHARED_WORKSTATION_SAFE',
    closed.text.includes('SHARED_WORKSTATION_SAFE') ? 'SHARED_WORKSTATION_SAFE' : 'autre',
    closed.text.includes('SHARED_WORKSTATION_SAFE'));

  // --- Journal sans secret -------------------------------------------------
  const j = await anon.get('/lab/journal');
  const leak = /"password"|"token"|"otp"|"pin"|BEGIN [A-Z ]*PRIVATE KEY/.test(j.text);
  record('S05-HTTP-JOURNAL', 'journal sans secret', leak ? 'SECRET DETECTE' : 'aucun secret', !leak);
} finally {
  server.close();
}

const ok = results.filter((r) => r.conforme).length;
const L = [];
L.push('===========================================================================');
L.push('EM AUTH - S05.4 - PREUVE ESSAIS HTTP (niveau SIMULATION DE ROLES)');
L.push('===========================================================================');
L.push(`Date (UTC)   : ${new Date().toISOString()}`);
L.push(`Node         : ${process.version}`);
L.push(`Plateforme   : ${process.platform} ${process.arch}`);
L.push(`Cible        : BFF demarre en processus, requetes HTTP reelles, pots a cookies distincts`);
L.push('');
L.push('NIVEAU DE PREUVE — A LIRE AVANT TOUTE INTERPRETATION');
L.push("  * Requetes HTTP REELLES contre le serveur, mais AUCUN navigateur.")
L.push("  * Operateurs = SELECTEUR DE ROLE FICTIF : pas une authentification reelle.")
L.push('  * AUCUNE ceremonie WebAuthn jouee ici (T01..T05 = NON EXECUTES, poste requis).')
L.push('  * AUCUNE separation humaine demontree : un seul operateur joue les roles.')
L.push('  * AUCUNE revocation globale de sessions ni effacement de copies synchronisees.')
L.push('');
L.push(`RESULTAT : ${ok}/${results.length} conformes`);
L.push('');
for (const r of results) {
  L.push(`${r.conforme ? 'CONFORME' : 'ECART   '} | ${r.id}`);
  L.push(`         attendu : ${r.attendu}`);
  L.push(`         observe : ${r.observe}`);
  if (r.detail) L.push(`         note    : ${r.detail}`);
}
L.push('');
L.push('LIMITES : ce fichier ne prouve ni la resistance au phishing en navigateur,')
L.push('ni la compatibilite d un authentificateur physique, ni le double controle humain.');
L.push('Aucun secret, biometrie, OTP, PIN, QR ni justificatif reel n y figure.');
L.push('===========================================================================');

mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, L.join('\n') + '\n', 'utf8');
console.log(L.join('\n'));
console.log(`\nPreuve ecrite : ${OUT}`);

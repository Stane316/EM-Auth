// ============================================================================
// EM AUTH - S05.4 - Ecrans du laboratoire MFA (routes /lab).
// ----------------------------------------------------------------------------
// DEUX NIVEAUX DE PREUVE, VOLONTAIREMENT SEPARES ET AFFICHES COMME TELS :
//  (1) ENROLEMENT + ACTION SENSIBLE : VRAIE ceremonie WebAuthn (navigateur reel,
//      authentificateur virtuel ou physique). Verification par @simplewebauthn.
//  (2) RECUPERATION / DOUBLE CONTROLE : SELECTEUR DE ROLE FICTIF. Ce n'est PAS
//      une authentification reelle des operateurs : c'est une SIMULATION destinee
//      a exercer la regle technique initiateur != approbateur. La separation
//      HUMAINE n'est pas demontree et le bandeau le rappelle a chaque ecran.
// ----------------------------------------------------------------------------
// Laboratoire uniquement : identites fictives, aucune donnee reelle, aucun
// canal externe, etat en memoire, journal local. Jamais exposer publiquement.
// ============================================================================
import express from 'express';
import { randomBytes } from 'node:crypto';
import { readFileSync, appendFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { POLICY, ACCOUNTS, message, account } from '../lib/mfa/_contrat.mjs';
import { enrolFactor } from '../lib/mfa/enrolment.mjs';
import { authorizeSensitiveAction } from '../lib/mfa/sensitive-action.mjs';
import { openRecovery, approveRecovery, notifyLoss } from '../lib/mfa/recovery.mjs';
import { retireCredential, closeSharedWorkstation, requestAssistance } from '../lib/mfa/lifecycle.mjs';
import { createCeremonyStore } from '../lib/mfa/webauthn-ceremony.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const APP_DIR = path.resolve(DIR, '..');
const JOURNAL = path.join(APP_DIR, 'lab-journal-s05.log');
const BUNDLE = path.join(APP_DIR, 'node_modules/@simplewebauthn/browser/dist/bundle/index.umd.min.js');

const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createLabRouter() {
  const router = express.Router();
  const sessions = new Map();
  const invitations = new Map();
  const dossiers = new Map();
  const journal = [];
  const ceremony = createCeremonyStore();

  function log(event, fields = {}) {
    const line = JSON.stringify({ at: new Date().toISOString(), event, ...fields });
    journal.push(line);
    try { appendFileSync(JOURNAL, line + '\n', 'utf8'); } catch { /* labo : journal best-effort */ }
  }

  function sid(req) {
    const raw = req.headers.cookie ?? '';
    const m = raw.match(/(?:^|;\s*)emauth_lab_sid=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function sess(req) {
    const id = sid(req);
    return id ? sessions.get(id) ?? null : null;
  }
  function csrfOk(req) {
    const s = sess(req);
    const provided = req.body?._csrf ?? req.headers['x-csrf-token'];
    return Boolean(s && typeof provided === 'string' && provided === s.csrfToken);
  }

  function page({ title, body, session, notice }) {
    const banner = `<p class="lab">LABORATOIRE FICTIF — aucune donnee reelle. Selecteur de role = SIMULATION, pas une authentification reelle.</p>`;
    const who = session
      ? `<p class="who">Compte fictif : <strong>${esc(session.subject)}</strong> — profil ${esc(session.profile)}</p>`
      : `<p class="who">Aucun compte selectionne.</p>`;
    const msgBox = notice
      ? `<div class="msg ${notice.ok ? 'ok' : 'ko'}" role="status"><p><strong>${esc(notice.code)}</strong></p><p>${esc(notice.text)}</p></div>`
      : '';
    return `<!doctype html><html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><style>
body{font-family:system-ui,sans-serif;max-width:52rem;margin:2rem auto;padding:0 1rem;line-height:1.5}
h1{font-size:1.4rem}.lab{background:#fff3cd;border:1px solid #ffe69c;padding:.6rem;border-radius:.3rem}
.who{color:#444}.msg{padding:.8rem;border-radius:.3rem;margin:1rem 0}
.ok{background:#d1e7dd;border:1px solid #a3cfbb}.ko{background:#f8d7da;border:1px solid #f1aeb5}
label{display:block;margin:.6rem 0 .2rem}input,select,button{font:inherit;padding:.4rem}
button{cursor:pointer}nav a{margin-right:1rem}fieldset{margin:1rem 0}
.limit{background:#e2e3e5;border:1px solid #c4c8cb;padding:.6rem;border-radius:.3rem}
code{background:#f6f8fa;padding:.1rem .3rem}pre{background:#f6f8fa;padding:.6rem;overflow:auto}
</style></head><body>
<h1>${esc(title)}</h1>${banner}${who}
<nav><a href="/lab">Accueil</a><a href="/lab/enrolement">Enroler un facteur</a>
<a href="/lab/action-sensible">Action sensible</a><a href="/lab/support/ouvrir">Ouvrir un dossier</a>
<a href="/lab/support/approuver">Approuver un dossier</a><a href="/lab/journal">Journal local</a></nav>
${msgBox}${body}</body></html>`;
  }

  // --- Accueil : selecteur de role fictif ---------------------------------
  router.get('/lab', (req, res) => {
    const s = sess(req);
    const options = ACCOUNTS.map((a) =>
      `<option value="${esc(a.id)}">${esc(a.id)} — ${esc(a.role)} (${esc(a.profile)})</option>`).join('');
    res.send(page({
      title: 'EM AUTH - Laboratoire MFA (fictif)',
      session: s,
      body: `<p>Choisissez un compte fictif pour jouer un role. <strong>Ce selecteur n'authentifie personne</strong> :
il sert a exercer les regles de decision. La vraie preuve WebAuthn se joue dans les ecrans Enroler et Action sensible.</p>
<form method="post" action="/lab/session/ouvrir">
<label for="acct">Compte fictif</label><select id="acct" name="account">${options}</select>
<button type="submit">Selectionner ce role</button></form>
${s ? `<form method="post" action="/lab/session/fermer"><input type="hidden" name="_csrf" value="${esc(s.csrfToken)}">
<button type="submit">Fermer la session</button></form>` : ''}
<h2>Ce qui est reel et ce qui est simule</h2>
<ul><li><strong>Reel</strong> : ceremonie WebAuthn (Enroler, Action sensible) avec votre navigateur et votre authentificateur.</li>
<li><strong>Simule</strong> : roles de support, preuve independante (fiche fictive), notification (journal local).</li>
<li><strong>Non demontre</strong> : separation humaine, compatibilite materielle generale, revocation globale des sessions.</li></ul>`,
    }));
  });

  router.post('/lab/session/ouvrir', (req, res) => {
    const a = account(req.body?.account);
    if (!a) return res.status(400).send('compte fictif inconnu');
    const id = randomBytes(32).toString('base64url');
    const s = {
      id, subject: a.id, profile: a.profile, authenticated: true,
      canInitiateRecovery: a.canInitiateRecovery, canApproveRecovery: a.canApproveRecovery,
      csrfToken: randomBytes(32).toString('base64url'),
      roleSimulation: true, // jamais presente comme une authentification reelle
    };
    sessions.set(id, s);
    log('role-selectionne', { subject: a.id, simulation: true });
    res.cookie('emauth_lab_sid', id, { httpOnly: true, sameSite: 'lax', path: '/' });
    res.redirect('/lab');
  });

  router.post('/lab/session/fermer', (req, res) => {
    if (!csrfOk(req)) return res.status(403).send('jeton CSRF invalide');
    const s = sess(req);
    const r = closeSharedWorkstation({});
    if (s) sessions.delete(s.id);
    log('session-fermee', { code: r.code });
    res.clearCookie('emauth_lab_sid', { path: '/' });
    res.send(page({ title: 'EM AUTH - Laboratoire MFA (fictif)', session: null,
      notice: { ok: r.ok, code: r.code, text: r.message },
      body: `<p>Session fermee. <a href="/lab">Revenir a l'accueil</a> puis selectionnez un autre compte :
aucune donnee du compte precedent ne doit rester visible.</p>` }));
  });

  // --- Enrolement : VRAIE ceremonie WebAuthn -------------------------------
  router.get('/lab/enrolement', (req, res) => {
    const s = sess(req);
    if (!s) return res.send(page({ title: 'Enroler un facteur (fictif)', session: null,
      body: `<p>Selectionnez d'abord un compte fictif sur <a href="/lab">l'accueil</a>.</p>` }));
    // Invitation fictive liee au compte, valable 2 minutes (illustration de REQ-13-04).
    const invId = `inv-${randomBytes(6).toString('hex')}`;
    invitations.set(invId, { id: invId, recipient: s.subject, expiresAt: Date.now() + 120000, used: false });
    res.send(page({
      title: 'Enroler un facteur (fictif)', session: s,
      body: `<p>Cette ceremonie est <strong>reelle</strong> : votre navigateur va creer une credential WebAuthn.
RP ID <code>${esc(POLICY.webauthn.rpId)}</code>, origine <code>${esc(POLICY.webauthn.origin)}</code>,
UV <strong>exigee</strong>, attestation <code>none</code>.</p>
<p>Invitation fictive : <code>${esc(invId)}</code> (2 minutes, usage unique).</p>
<button id="enrol" data-inv="${esc(invId)}" data-csrf="${esc(s.csrfToken)}">Enroler mon facteur</button>
<div id="result" role="status"></div>
<script src="/lab/vendor/simplewebauthn.js"></script><script src="/lab/client.js"></script>`,
    }));
  });

  router.post('/lab/api/enrolment/options', async (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).json({ error: 'session ou CSRF invalide' });
    const options = await ceremony.registrationOptions({ userId: s.subject });
    res.json(options);
  });

  router.post('/lab/api/enrolment/verify', async (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).json({ error: 'session ou CSRF invalide' });
    const now = Date.now();
    const v = await ceremony.verifyRegistration({ userId: s.subject, response: req.body?.response, now });
    if (!v.ok) {
      log('enrolement-refuse', { subject: s.subject, code: v.code });
      return res.json({ ok: false, code: v.code, message: message(v.code) });
    }
    const inv = invitations.get(req.body?.invitationId);
    const r = enrolFactor({
      invitation: inv, session: s, now,
      assertion: {
        origin: v.flags.origin, rpId: v.flags.rpID, challengeValid: true,
        uv: v.flags.userVerified, up: true, credentialId: v.credential.id,
        authenticatorKind: req.body?.authenticatorKind === 'physique' ? 'physique' : 'virtuel',
      },
    });
    if (r.ok) {
      if (inv) inv.used = true;
      ceremony.add(s.subject, v.credential, {
        deviceType: v.flags.deviceType, backedUp: v.flags.backedUp,
        authenticatorKind: r.authenticatorKind, retired: false,
      });
    }
    // Les drapeaux sont traces ; ils ne valent ni AAL ni certification.
    log(r.ok ? 'enrolement-ok' : 'enrolement-refuse', {
      subject: s.subject, code: r.code, uv: v.flags.userVerified,
      deviceType: v.flags.deviceType, backedUp: v.flags.backedUp, kind: r.authenticatorKind,
    });
    res.json({ ...r, flags: v.flags, aal: null });
  });

  // --- Action sensible : VRAIE ceremonie ----------------------------------
  router.get('/lab/action-sensible', (req, res) => {
    const s = sess(req);
    res.send(page({
      title: 'Action sensible (fictif)', session: s,
      body: s ? `<p>Action demandee : <code>data.export</code>. Preuve forte, UV et fraicheur exigees.</p>
<button id="act" data-csrf="${esc(s.csrfToken)}">Executer l'action sensible</button>
<button id="otp" data-csrf="${esc(s.csrfToken)}">Tenter avec un OTP seul (doit etre refuse)</button>
<div id="result" role="status"></div>
<script src="/lab/vendor/simplewebauthn.js"></script><script src="/lab/client.js"></script>`
        : `<p>Selectionnez un compte sur <a href="/lab">l'accueil</a>.</p>`,
    }));
  });

  router.post('/lab/api/action/options', async (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).json({ error: 'session ou CSRF invalide' });
    res.json(await ceremony.authenticationOptions({ userId: s.subject }));
  });

  router.post('/lab/api/action/verify', async (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).json({ error: 'session ou CSRF invalide' });
    const now = Date.now();
    const v = await ceremony.verifyAuthentication({
      userId: s.subject, response: req.body?.response, operation: 'data.export', now,
    });
    if (!v.ok) {
      log('action-refusee', { subject: s.subject, code: v.code });
      return res.json({ ok: false, code: v.code, message: message(v.code), assistance: message('ASSISTANCE_SAFE') });
    }
    const r = authorizeSensitiveAction({
      session: s, action: 'data.export', now,
      proof: {
        kind: 'webauthn', origin: v.flags.origin, rpId: v.flags.rpID, challengeValid: true,
        uv: v.flags.userVerified, up: true, credentialId: req.body?.response?.id,
        authenticatedAt: v.authenticatedAt, operation: 'data.export',
      },
    });
    log(r.ok ? 'action-autorisee' : 'action-refusee', { subject: s.subject, code: r.code, uv: v.flags.userVerified });
    res.json({ ...r, flags: v.flags, aal: null });
  });

  router.post('/lab/api/action/otp-only', (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).json({ error: 'session ou CSRF invalide' });
    const r = authorizeSensitiveAction({
      session: s, action: 'data.export',
      proof: { kind: 'otp', otpValid: true, authenticatedAt: Date.now() }, now: Date.now(),
    });
    log('action-refusee-otp-seul', { subject: s.subject, code: r.code });
    res.json(r);
  });

  // --- Recuperation : SIMULATION de roles ---------------------------------
  router.get('/lab/support/ouvrir', (req, res) => {
    const s = sess(req);
    res.send(page({
      title: 'Ouvrir un dossier de recuperation', session: s,
      body: s ? `<p class="limit">SIMULATION : le selecteur de role n'authentifie pas reellement l'operateur.
La separation humaine n'est pas demontree par cet ecran.</p>
<form method="post" action="/lab/support/ouvrir">
<input type="hidden" name="_csrf" value="${esc(s.csrfToken)}">
<label for="target">Compte cible fictif</label>
<select id="target" name="target">${ACCOUNTS.map((a) => `<option>${esc(a.id)}</option>`).join('')}</select>
<label for="channel">Canal</label>
<select id="channel" name="channel">
<option value="journal-local-fictif">journal-local-fictif (canal preexistant)</option>
<option value="nouveau-contact-fourni-par-demandeur">nouveau contact fourni par le demandeur (doit etre refuse)</option>
</select>
<fieldset><legend>Preuve independante (fiche fictive)</legend>
<label><input type="checkbox" name="proof" value="oui"> Fiche de verification controlee</label></fieldset>
<fieldset><legend>Notification</legend>
<label><input type="checkbox" name="failNotify" value="oui"> Simuler un echec de notification</label></fieldset>
<button type="submit">Ouvrir le dossier</button></form>`
        : `<p>Selectionnez <code>support-init.lab</code> sur <a href="/lab">l'accueil</a>.</p>`,
    }));
  });

  router.post('/lab/support/ouvrir', (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).send('session ou CSRF invalide');
    const target = req.body?.target;
    const channel = req.body?.channel;
    const proof = req.body?.proof === 'oui'
      ? { kind: channel === 'nouveau-contact-fourni-par-demandeur' ? 'nouveau-contact' : 'fiche-verification-fictive' }
      : null;
    const r = openRecovery({ session: s, target, channel, proof, now: Date.now() });
    if (r.ok) dossiers.set(r.dossier.id, r.dossier);
    log(r.ok ? 'dossier-ouvert' : 'dossier-refuse', { initiator: s.subject, target, code: r.code });

    let notif = null;
    if (req.body?.failNotify === 'oui') {
      notif = notifyLoss({ target, channel, deliverable: false });
      log('notification', { code: notif.code, escalated: notif.escalated, realChannelUsed: false });
    }
    res.send(page({
      title: 'Ouvrir un dossier de recuperation', session: s,
      notice: { ok: r.ok, code: r.code, text: r.message },
      body: `${r.ok ? `<p>Reference a noter : <code>${esc(r.caseId)}</code></p>` : ''}
${notif ? `<div class="msg ${notif.ok ? 'ok' : 'ko'}" role="status"><p><strong>${esc(notif.code)}</strong></p><p>${esc(notif.message)}</p></div>` : ''}
<p><a href="/lab/support/approuver">Aller a l'approbation</a> — ouvrez une <strong>fenetre privee</strong> et selectionnez <code>support-appro.lab</code>.</p>`,
    }));
  });

  router.get('/lab/support/approuver', (req, res) => {
    const s = sess(req);
    res.send(page({
      title: 'Approuver un dossier (approbateur distinct)', session: s,
      body: s ? `<p class="limit">SIMULATION — separation technique exercee en simulation ; separation humaine non demontree.</p>
<form method="post" action="/lab/support/approuver">
<input type="hidden" name="_csrf" value="${esc(s.csrfToken)}">
<label for="ref">Reference du dossier</label><input id="ref" name="ref" required placeholder="DOS-FICTIF-...">
<fieldset><legend>Re-contrôle (cadre 2 de la fiche fictive)</legend>
<label><input type="checkbox" name="reviewed" value="oui" required> J'ai relu la fiche, la cible et le canal sont inchanges</label></fieldset>
<button type="submit">Approuver</button></form>
<p>Dossiers ouverts : ${[...dossiers.keys()].map((k) => `<code>${esc(k)}</code>`).join(' ') || '(aucun)'}</p>`
        : `<p>Selectionnez <code>support-appro.lab</code> sur <a href="/lab">l'accueil</a>.</p>`,
    }));
  });

  router.post('/lab/support/approuver', (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).send('session ou CSRF invalide');
    const d = dossiers.get(req.body?.ref) ?? null;
    const r = approveRecovery({ session: s, dossier: d, now: Date.now() });
    log(r.ok ? 'dossier-approuve' : 'approbation-refusee', {
      approver: s.subject, ref: req.body?.ref, code: r.code, humanIndependenceProven: false,
    });
    res.send(page({
      title: 'Approuver un dossier (approbateur distinct)', session: s,
      notice: { ok: r.ok, code: r.code, text: r.message },
      body: `<p class="limit">Separation technique exercee en simulation ; separation humaine non demontree.</p>
<p><a href="/lab/journal">Voir le journal local</a></p>`,
    }));
  });

  // --- Retrait de facteur + assistance ------------------------------------
  router.post('/lab/facteur/retirer', (req, res) => {
    const s = sess(req);
    if (!s || !csrfOk(req)) return res.status(403).send('session ou CSRF invalide');
    const list = ceremony.listOf(s.subject);
    const results = list.map((c) => {
      ceremony.retire(c.id);
      return retireCredential({ credentialId: c.id });
    });
    const r = results[0] ?? retireCredential({ credentialId: 'aucun-facteur' });
    log('facteur-retire', { subject: s.subject, count: results.length, sessionsRevoked: false });
    res.send(page({ title: 'EM AUTH - Laboratoire MFA (fictif)', session: s,
      notice: { ok: true, code: r.code, text: r.message },
      body: `<p class="limit">${esc(r.notice)}</p><p>Retirez puis retentez une action sensible : elle doit etre refusee.</p>` }));
  });

  router.get('/lab/journal', (req, res) => {
    res.send(page({
      title: 'Journal local fictif (notifications et decisions)', session: sess(req),
      body: `<p>Aucun secret, aucune biometrie. Fichier : <code>app/lab-journal-s05.log</code> (non versionne).</p>
<pre>${esc(journal.slice(-60).join('\n') || '(journal vide)')}</pre>`,
    }));
  });

  // --- Ressources navigateur (servies localement, aucun CDN) ---------------
  router.get('/lab/vendor/simplewebauthn.js', (_req, res) => {
    try {
      res.type('application/javascript').send(readFileSync(BUNDLE, 'utf8'));
    } catch {
      res.status(503).type('text/plain').send('Bundle absent : executez npm ci dans app/ (BLOCKED, pas un echec fonctionnel).');
    }
  });

  router.get('/lab/client.js', (_req, res) => {
    res.type('application/javascript').send(CLIENT_JS);
  });

  return { router, ceremony, sessions, dossiers, journal };
}

// Script navigateur minimal : appelle la vraie API WebAuthn via la bibliotheque.
const CLIENT_JS = `
const out = (o) => {
  const el = document.getElementById('result');
  el.innerHTML = '<div class="msg ' + (o.ok ? 'ok' : 'ko') + '" role="status"><p><strong>' +
    (o.code || '') + '</strong></p><p>' + (o.message || o.error || '') + '</p>' +
    (o.flags ? '<p>UV obtenue : ' + o.flags.userVerified + ' — type : ' + o.flags.deviceType +
      ' — sauvegardee : ' + o.flags.backedUp + '</p>' : '') +
    '<p>Aucun AAL n est attribue automatiquement.</p></div>';
};
const post = async (url, body, csrf) => {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-csrf-token': csrf }, body: JSON.stringify(body) });
  return r.json();
};
const enrol = document.getElementById('enrol');
if (enrol) enrol.addEventListener('click', async () => {
  const csrf = enrol.dataset.csrf;
  try {
    const options = await post('/lab/api/enrolment/options', {}, csrf);
    const response = await SimpleWebAuthnBrowser.startRegistration({ optionsJSON: options });
    out(await post('/lab/api/enrolment/verify', { response, invitationId: enrol.dataset.inv, authenticatorKind: 'virtuel' }, csrf));
  } catch (e) { out({ ok: false, code: 'NAVIGATEUR_OU_AUTHENTIFICATEUR', message: 'Ceremonie interrompue : ' + e.name + '. Panne = BLOCKED, pas un refus fonctionnel.' }); }
});
const act = document.getElementById('act');
if (act) act.addEventListener('click', async () => {
  const csrf = act.dataset.csrf;
  try {
    const options = await post('/lab/api/action/options', {}, csrf);
    const response = await SimpleWebAuthnBrowser.startAuthentication({ optionsJSON: options });
    out(await post('/lab/api/action/verify', { response }, csrf));
  } catch (e) { out({ ok: false, code: 'NAVIGATEUR_OU_AUTHENTIFICATEUR', message: 'Ceremonie interrompue : ' + e.name + '. Panne = BLOCKED, pas un refus fonctionnel.' }); }
});
const otp = document.getElementById('otp');
if (otp) otp.addEventListener('click', async () => { out(await post('/lab/api/action/otp-only', {}, otp.dataset.csrf)); });
`;

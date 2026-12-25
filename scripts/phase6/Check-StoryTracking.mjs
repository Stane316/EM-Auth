#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const docs = path.join(root, 'Docs', 'Product-Management');
const backlogPath = path.join(docs, 'PRODUCT_BACKLOG.md');
const registerPath = path.join(docs, 'STORY_STATUS_REGISTER.csv');
const errors = [];

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (ch !== '\r') field += ch;
  }
  if (quoted) errors.push('CSV: guillemet non fermé.');
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const backlog = fs.readFileSync(backlogPath, 'utf8');
const expected = new Map();
let currentStory = '';
for (const line of backlog.split(/\r?\n/)) {
  const story = line.match(/^#### (US-\d{3}) — (.+)$/);
  if (story) currentStory = story[1];
  const ac = line.match(/^\s*- \*\*(AC-US\d{3}-\d{2})\*\* — (.+)$/);
  if (ac) expected.set(ac[1], { story: currentStory, criterion: ac[2] });
}

const parsed = parseCsv(fs.readFileSync(registerPath, 'utf8').replace(/^\uFEFF/, ''));
if (!parsed.length) {
  console.error('ÉCHEC — registre CSV vide.');
  process.exit(1);
}
const headers = parsed[0];
const required = [
  'AC_ID', 'User_Story', 'Acceptance_Criteria', 'Priority', 'Proposed_Sprint',
  'Implementation_Status', 'Implementation_Status_Updated_UTC', 'Implementation_Status_Source',
  'Current_Verification_Verdict', 'Verification_Level',
  'Historical_Evidence_Status', 'Historical_Evidence_Reference', 'Acceptance_Status',
  'Acceptance_Decision_Reference', 'Acceptance_Date',
];
for (const name of required) if (!headers.includes(name)) errors.push(`Colonne obligatoire absente : ${name}`);
const records = parsed.slice(1).filter((r) => r.some((v) => v !== '')).map((cells, index) => {
  if (cells.length !== headers.length) errors.push(`Ligne CSV ${index + 2}: ${cells.length} champs, ${headers.length} attendus.`);
  return Object.fromEntries(headers.map((h, i) => [h, cells[i] ?? '']));
});

if (expected.size !== 66) errors.push(`Le backlog expose ${expected.size} AC au lieu de 66.`);
const seen = new Set();
const byStory = new Map();
const implementationStatuses = new Set([
  'NON COMMENCÉE', 'EN COURS', 'PARTIELLEMENT IMPLÉMENTÉE',
  'IMPLÉMENTÉE — À VÉRIFIER', 'BLOQUÉE', 'REMPLACÉE', 'ABANDONNÉE', 'À REVALIDER',
]);
const verdicts = new Set([
  'NON EXÉCUTÉ', 'BLOCKED', 'INCONNU', 'ÉCHEC', 'À REJOUER',
  'NON APPLICABLE — motivé', 'PASS — niveau D', 'PASS — niveau U',
  'PASS — niveau H', 'PASS — niveau I', 'PASS — niveau B', 'PASS — niveau O',
]);
const acceptances = new Set(['NON ACCEPTÉE', 'CANDIDATE À REVUE', 'ACCEPTÉE']);
for (const [index, row] of records.entries()) {
  const line = index + 2;
  const id = row.AC_ID;
  if (!id || !expected.has(id)) { errors.push(`Ligne ${line}: AC inconnu du backlog (${id || 'vide'}).`); continue; }
  if (seen.has(id)) errors.push(`AC dupliqué : ${id}.`);
  seen.add(id);
  const canonical = expected.get(id);
  if (row.User_Story?.slice(0, 6) !== canonical.story) errors.push(`${id}: story associée incohérente avec le backlog.`);
  if (row.Acceptance_Criteria !== canonical.criterion) errors.push(`${id}: formulation d’AC divergente du backlog; mettre à jour explicitement les deux référentiels.`);
  if (!row.Priority?.trim()) errors.push(`${id}: priorité vide.`);
  if (!row.Proposed_Sprint?.trim()) errors.push(`${id}: affectation proposée ou mention de non-affectation vide.`);
  if (!implementationStatuses.has(row.Implementation_Status)) errors.push(`${id}: statut d’implémentation inconnu (${row.Implementation_Status}).`);
  if (!row.Implementation_Status_Source?.trim()) errors.push(`${id}: source du statut d’implémentation manquante.`);
  if (row.Implementation_Status_Updated_UTC && !/^\d{4}-\d{2}-\d{2}(T.*Z)?$/.test(row.Implementation_Status_Updated_UTC)) errors.push(`${id}: date de statut d’implémentation attendue en UTC ISO-8601 ou vide si inconnue.`);
  if (!verdicts.has(row.Current_Verification_Verdict)) errors.push(`${id}: verdict courant inconnu (${row.Current_Verification_Verdict}).`);
  if (!acceptances.has(row.Acceptance_Status)) errors.push(`${id}: décision d’acceptation inconnue (${row.Acceptance_Status}).`);
  if (row.Current_Verification_Verdict.startsWith('PASS — niveau ')) {
    const level = row.Current_Verification_Verdict.slice('PASS — niveau '.length);
    if (row.Verification_Level !== level) errors.push(`${id}: niveau du PASS et champ Verification_Level différents.`);
    for (const key of ['Last_Verified_UTC', 'Tested_Commit_or_Version', 'Test_Command_or_Scenario', 'Current_Evidence_Link']) {
      if (!row[key]?.trim()) errors.push(`${id}: PASS sans ${key}.`);
    }
    if (row.Last_Verified_UTC && !/^\d{4}-\d{2}-\d{2}(T.*Z)?$/.test(row.Last_Verified_UTC)) errors.push(`${id}: Last_Verified_UTC doit être en UTC ISO-8601.`);
  }
  if (row.Current_Verification_Verdict === 'NON APPLICABLE — motivé' && (!row.Current_Evidence_Link?.trim() || !row.Notes?.trim())) errors.push(`${id}: NON APPLICABLE doit référencer sa motivation et sa décision.`);
  if (row.Acceptance_Status === 'ACCEPTÉE') {
    const refs = ['Acceptance_Decision_Reference', 'Acceptance_Date'];
    for (const key of refs) if (!row[key]?.trim()) errors.push(`${id}: story déclarée acceptée sans ${key}.`);
    if (!row.Current_Evidence_Link?.trim()) errors.push(`${id}: AC sans lien vers preuve courante, incompatible avec ACCEPTÉE.`);
    if (!row.Current_Verification_Verdict.startsWith('PASS — niveau ') && row.Current_Verification_Verdict !== 'NON APPLICABLE — motivé') errors.push(`${id}: AC sans PASS ou non-applicabilité motivée dans une story acceptée.`);
  }
  const us = canonical.story;
  if (!byStory.has(us)) byStory.set(us, []);
  byStory.get(us).push(row);
}
for (const id of expected.keys()) if (!seen.has(id)) errors.push(`AC absent du registre : ${id}.`);
if (byStory.size !== 29) errors.push(`Le registre contient ${byStory.size} stories au lieu de 29.`);
for (const [story, rows] of byStory) {
  const accepted = rows.filter((r) => r.Acceptance_Status === 'ACCEPTÉE');
  if (accepted.length && accepted.length !== rows.length) errors.push(`${story}: acceptation partielle interdite; une story est acceptée globalement ou reste non acceptée.`);
  if (accepted.length && rows.some((r) => !r.Current_Verification_Verdict.startsWith('PASS — niveau ') && r.Current_Verification_Verdict !== 'NON APPLICABLE — motivé')) errors.push(`${story}: au moins un AC non résolu dans une story acceptée.`);
}

if (errors.length) {
  console.error(`ÉCHEC — ${errors.length} problème(s) dans le registre de suivi :`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`PASS statique — ${byStory.size}/29 stories, ${records.length}/66 AC uniques; statuts et décisions structurellement cohérents.`);
console.log('Ce contrôle ne teste pas le produit, ne vérifie pas la qualité des preuves et ne constitue pas une acceptation.');

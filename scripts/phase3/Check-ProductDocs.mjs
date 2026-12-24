// Contrôle structurel des livrables backlog/guide Phase 3. Aucun test produit lancé.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const backlogPath = path.join(root, 'Docs/Product-Management/PRODUCT_BACKLOG.md');
const playbookPath = path.join(root, 'Docs/Product-Management/PHASE_3_VERIFICATION_PLAYBOOK.md');
const backlog = readFileSync(backlogPath, 'utf8');
const playbook = readFileSync(playbookPath, 'utf8');
const failures = [];
const expect = (condition, message) => { if (!condition) failures.push(message); };
const setOf = (text, pattern) => new Set([...text.matchAll(pattern)].map((match) => match[1]));

const stories = /^#### (US-\d{3}) — /gm;
const acs = /(AC-US\d{3}-\d{2})/g;
const backlogStories = setOf(backlog, stories);
const guideStories = setOf(playbook, stories);
const backlogAcs = setOf(backlog, acs);
const guideAcs = setOf(playbook, acs);
const anchors = setOf(playbook, /<a id="(us-\d{3})"><\/a>/g);
const storyLinks = [...backlog.matchAll(/\[procédure (US-\d{3})\]\(PHASE_3_VERIFICATION_PLAYBOOK\.md#(us-\d{3})\)/g)];
const t13Rows = [...playbook.matchAll(/^\| (\d{2}) \| T13-(\d{2}) \|/gm)];

expect(backlogStories.size === 29, `Backlog stories: attendu 29, observé ${backlogStories.size}`);
expect(guideStories.size === 29, `Stories du guide: attendu 29, observé ${guideStories.size}`);
expect([...backlogStories].every((id) => guideStories.has(id)), 'Une ou plusieurs stories du backlog manquent dans le guide.');
expect(backlogAcs.size === 66, `AC du backlog: attendu 66, observé ${backlogAcs.size}`);
expect([...backlogAcs].every((id) => guideAcs.has(id)), 'Un ou plusieurs AC du backlog manquent dans le guide.');
expect(storyLinks.length === 29, `Liens story→guide: attendu 29, observé ${storyLinks.length}`);
expect(storyLinks.every(([, story, anchor]) => story.toLowerCase() === anchor && anchors.has(anchor)), 'Au moins un lien story→ancre est invalide.');
expect(t13Rows.length === 36 && t13Rows.every(([, req, test], index) => req === String(index + 1).padStart(2, '0') && test === req), 'Matrice T13: lignes attendues T13-01 à T13-36 dans l’ordre.');

if (failures.length) {
  console.error('ÉCHEC — contrôle documentaire statique Phase 3');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log('PASS — contrôle documentaire statique Phase 3');
  console.log(`stories ${backlogStories.size}/${guideStories.size}; AC ${backlogAcs.size}; liens ${storyLinks.length}; T13 ${t13Rows.length}`);
  console.log('Aucun test d’application, d’intégration ou d’acceptation produit n’a été exécuté par ce contrôle.');
}

#!/usr/bin/env python3
"""Static quality gate for Phase 7 reference documents, guides and Word editions."""
from __future__ import annotations
import csv
import re
import subprocess
import zipfile
from pathlib import Path
from docx import Document

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / 'Docs' / 'Product-Management'
CORE_STEMS = ['PRODUCT_BASELINE', 'PRODUCT_BACKLOG', 'IMPLEMENTATION_TRACEABILITY', 'SPRINT_ROADMAP', 'ACCEPTANCE_REGISTER']
errors: list[str] = []
checks: list[str] = []


def parse_story_ids(text: str) -> dict[str, list[str]]:
    out: dict[str, list[str]] = {}
    story = None
    for line in text.splitlines():
        m = re.match(r'^#### (US-\d{3}) — ', line)
        if m: story = m.group(1); out.setdefault(story, [])
        a = re.match(r'^\s*- \*\*(AC-US\d{3}-\d{2})\*\* — ', line)
        if a and story: out[story].append(a.group(1))
    return out


def reachable(sha: str) -> bool:
    try:
        subprocess.run(['git', 'merge-base', '--is-ancestor', sha, 'HEAD'], cwd=ROOT, check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return True
    except subprocess.CalledProcessError:
        return False


def anchor_exists(path: Path, anchor: str) -> bool:
    if path.suffix.lower() not in {'.md', '.markdown'}: return True
    text = path.read_text(encoding='utf-8', errors='replace')
    if f'<a id="{anchor}"' in text or f"<a id='{anchor}'" in text: return True
    headings = []
    for line in text.splitlines():
        m = re.match(r'^#{1,6}\s+(.+)', line)
        if m:
            slug = re.sub(r'[^a-z0-9 -]', '', m.group(1).lower()).strip().replace(' ', '-')
            headings.append(slug)
    return anchor.lower() in headings


def check_links(md_path: Path) -> None:
    text = md_path.read_text(encoding='utf-8')
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        if lines[i].strip().startswith('|'):
            block = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                block.append(lines[i]); i += 1
            widths = {len(line.strip().strip('|').split('|')) for line in block}
            if len(widths) > 1: errors.append(f'{md_path.relative_to(ROOT)}: tableau Markdown irrégulier ({sorted(widths)} cellules).')
        else:
            i += 1
    for match in re.finditer(r'\[([^\]]+)\]\(([^)]+)\)', text):
        target = match.group(2)
        if target.startswith(('https://', 'http://', 'mailto:', 'tel:')): continue
        clean = target.split('?', 1)[0]
        rel, _, anchor = clean.partition('#')
        resolved = (md_path.parent / rel).resolve() if rel else md_path
        if not resolved.exists():
            errors.append(f'{md_path.relative_to(ROOT)}: lien introuvable {target}')
        elif anchor and not anchor_exists(resolved, anchor):
            errors.append(f'{md_path.relative_to(ROOT)}: ancre introuvable {target}')


backlog_path = DOCS / 'PRODUCT_BACKLOG.md'
backlog = backlog_path.read_text(encoding='utf-8')
stories = parse_story_ids(backlog)
all_acs = [ac for ids in stories.values() for ac in ids]
if len(stories) != 29: errors.append(f'Backlog contient {len(stories)} stories, attendu 29.')
if len(all_acs) != 66 or len(set(all_acs)) != 66: errors.append(f'Backlog AC: {len(all_acs)} lignes, {len(set(all_acs))} uniques, attendu 66.')
else: checks.append('Backlog canonique : 29 US / 66 AC uniques.')

phase4 = DOCS / 'PHASE_4_ACCEPTANCE_REGISTER.csv'
with phase4.open(encoding='utf-8-sig', newline='') as f: old = list(csv.DictReader(f))
with (DOCS / 'STORY_STATUS_REGISTER.csv').open(encoding='utf-8', newline='') as f: current = list(csv.DictReader(f))
if len(old) != 66 or len(current) != 66: errors.append(f'Registres par AC: Phase4={len(old)}, courant={len(current)}, attendu=66 chacun.')
if {r['AC_ID'] for r in old} != set(all_acs): errors.append('Les IDs du registre historique divergent du backlog.')
if {r['AC_ID'] for r in current} != set(all_acs): errors.append('Les IDs du registre courant divergent du backlog.')
if any(r['Acceptance_Status'] != 'NON ACCEPTÉE' for r in current): errors.append('Un statut d’acceptation courant inattendu a été inventé durant la consolidation.')
if any(r['Current_Verification_Verdict'] != 'NON EXÉCUTÉ' for r in current): errors.append('Un verdict courant a été modifié durant la consolidation.')
if len(old) == len(current) == 66: checks.append('Registres : 66 critères alignés; aucune acceptation ni vérification nouvelle présumée.')

# Core package must be exactly five Markdown sources and five matching DOCX editions.
for stem in CORE_STEMS:
    for suffix in ('.md', '.docx'):
        p = DOCS / f'{stem}{suffix}'
        if not p.is_file(): errors.append(f'Livrable central manquant : {p.relative_to(ROOT)}')
core_md = {f'{stem}.md' for stem in CORE_STEMS}
if len(core_md) != 5: errors.append('Le référentiel central ne comporte pas cinq sources Markdown distinctes.')

# Every story has a stable individual guide and a direct backlog reference.
guides_dir = DOCS / 'Verification-Guides'
for sid, acs in stories.items():
    guide = guides_dir / f'{sid}.md'
    if not guide.is_file(): errors.append(f'Guide absent : {guide.relative_to(ROOT)}'); continue
    body = guide.read_text(encoding='utf-8')
    if not body.startswith(f'# Guide de vérification — {sid}'): errors.append(f'{sid}: en-tête de guide sans ID correspondant.')
    for acid in acs:
        if acid not in body: errors.append(f'{sid}: guide absent de {acid}.')
    if f'Verification-Guides/{sid}.md' not in backlog: errors.append(f'{sid}: lien direct au guide absent du backlog.')
if not (guides_dir / 'README.md').is_file(): errors.append('Index des guides absent.')
else:
    idx = (guides_dir / 'README.md').read_text(encoding='utf-8')
    if len(re.findall(r'\]\(\./US-\d{3}\.md\)', idx)) != 29: errors.append('Index des guides ne liste pas exactement 29 stories.')
    else: checks.append('Guides : 29 fichiers individuels, IDs et liens directs présents.')

# Acceptance Register includes every AC, guide links, observable status and checked artifact paths.
acceptance_path = DOCS / 'ACCEPTANCE_REGISTER.md'
if acceptance_path.exists():
    acceptance = acceptance_path.read_text(encoding='utf-8')
    for acid in all_acs:
        if acid not in acceptance: errors.append(f'Registre d’acceptation absent de {acid}.')
    if acceptance.count('NON EXÉCUTÉ') < 67: errors.append('Le registre ne montre pas le verdict courant au niveau des AC.')
    targets = re.findall(r'\]\((\.\./\.\./(?:app|bench|Blueprint|scripts|Docs)/[^)]+)\)', acceptance)
    missing = [t for t in targets if not (acceptance_path.parent / t).resolve().exists()]
    if missing: errors.append(f'{len(missing)} lien(s) de preuve introuvable(s), ex. {missing[:5]}')
    else: checks.append(f'Acceptance Register : tous les IDs et {len(targets)} chemins d’artefact existent; chemins ne sont pas déclarés preuve d’exécution.')
else: errors.append('ACCEPTANCE_REGISTER.md absent.')

# Internal links in final documents and story guides.
markdown_files = [DOCS / f'{stem}.md' for stem in CORE_STEMS] + [guides_dir / 'README.md'] + list(guides_dir.glob('US-*.md'))
for p in markdown_files:
    if p.exists(): check_links(p)
if not errors: checks.append(f'Liens Markdown : {len(markdown_files)} documents vérifiés sans chemin/ancre cassés.')

# Inspect DOCX ZIP/XML packages, content presence, TOC/page fields and table widths.
for stem in CORE_STEMS + ['PHASE_3_VERIFICATION_PLAYBOOK']:
    p = DOCS / f'{stem}.docx'
    if not p.is_file():
        if stem == 'PHASE_3_VERIFICATION_PLAYBOOK': errors.append('Version Word du playbook volumineux absente.')
        continue
    try:
        with zipfile.ZipFile(p) as z:
            bad = z.testzip()
            if bad: errors.append(f'{p.name}: archive ZIP endommagée ({bad}).')
            xml = z.read('word/document.xml').decode('utf-8')
            layout_xml = ''.join(z.read(name).decode('utf-8') for name in z.namelist() if name.startswith(('word/header', 'word/footer')))
            if 'TOC' not in xml: errors.append(f'{p.name}: champ de sommaire Word absent.')
            if 'PAGE' not in layout_xml: errors.append(f'{p.name}: pagination/champ de page absent.')
        doc = Document(p)
        text = '\n'.join([x.text for x in doc.paragraphs] + [c.text for t in doc.tables for row in t.rows for c in row.cells])
        if len(doc.tables) == 0: errors.append(f'{p.name}: aucune structure de tableau Word trouvée.')
        max_cols = max((len(t.columns) for t in doc.tables), default=0)
        if max_cols > 5: errors.append(f'{p.name}: tableau trop large ({max_cols} colonnes).')
        if stem == 'PRODUCT_BACKLOG':
            for sid, acs in stories.items():
                if sid not in text: errors.append(f'{p.name}: story {sid} absente de la version Word.')
                for acid in acs:
                    if acid not in text: errors.append(f'{p.name}: {acid} absent de la version Word.')
        if stem == 'ACCEPTANCE_REGISTER':
            for acid in all_acs:
                if acid not in text: errors.append(f'{p.name}: {acid} absent de la version Word.')
        checks.append(f'{p.name}: DOCX ouvrable, {len(doc.tables)} tables/cartes, largeur maximale {max_cols} colonnes.')
    except Exception as exc:
        errors.append(f'{p.name}: lecture DOCX échouée : {exc}')

if errors:
    print(f'FAIL — {len(errors)} anomalie(s) Phase 7 :')
    for issue in errors: print(f'- {issue}')
    raise SystemExit(1)
print('PASS — contrôle documentaire statique Phase 7')
for item in checks: print(f'- {item}')
print('Aucun test produit ou acceptation fonctionnelle n’est exécuté par ce contrôle.')

#!/usr/bin/env python3
"""Build Phase 7 story guides and acceptance register from canonical repo sources."""
from __future__ import annotations
import csv
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / 'Docs' / 'Product-Management'
GUIDES = DOCS / 'Verification-Guides'
BACKLOG = DOCS / 'PRODUCT_BACKLOG.md'
PLAYBOOK = DOCS / 'PHASE_3_VERIFICATION_PLAYBOOK.md'
PHASE4 = DOCS / 'PHASE_4_ACCEPTANCE_REGISTER.csv'
CURRENT = DOCS / 'STORY_STATUS_REGISTER.csv'


def git_reachable(rev: str) -> bool:
    try:
        subprocess.run(['git', 'merge-base', '--is-ancestor', rev, 'HEAD'], cwd=ROOT,
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False


def path_references(raw: str) -> list[str]:
    found = []
    # Identify repository-relative paths; expand documented brace shorthand into actual paths.
    tokens = re.findall(r'(?<![\\w.])(?:app|bench|Blueprint|scripts|Docs)/[A-Za-z0-9_./{}*,+-]+', raw or '')
    for item in tokens:
        candidate = item.rstrip('.,;:)')
        alternatives = re.search(r'\{([^}]+)\}', candidate)
        if alternatives:
            prefix, suffix = candidate[:alternatives.start()], candidate[alternatives.end():]
            expanded = [prefix + part + suffix for part in alternatives.group(1).split(',')]
        else:
            expanded = [candidate]
        for path in expanded:
            if path and path not in found:
                found.append(path)
    return found


def parse_stories(text: str) -> dict[str, dict[str, object]]:
    stories = {}
    epic = ''
    lines = text.splitlines()
    current = None
    for line in lines:
        em = re.match(r'^### (EPIC-\d+) — (.+)', line)
        if em:
            epic = em.group(1) + ' — ' + em.group(2)
        sm = re.match(r'^#### (US-\d{3}) — (.+)', line)
        if sm:
            current = sm.group(1)
            stories[current] = {'title': sm.group(2), 'epic': epic, 'acs': []}
        am = re.match(r'^\s*- \*\*(AC-US\d{3}-\d{2})\*\* — (.+)', line)
        if am and current:
            stories[current]['acs'].append((am.group(1), am.group(2)))
    return stories


def make_guides() -> None:
    source = PLAYBOOK.read_text(encoding='utf-8')
    backlog = BACKLOG.read_text(encoding='utf-8')
    stories = parse_stories(backlog)
    # Each playbook unit is bounded by the next US heading or section-4 heading.
    matches = list(re.finditer(r'^#### (US-\d{3}) — (.+)$', source, flags=re.M))
    guide_body = {}
    for i, match in enumerate(matches):
        boundaries = []
        if i + 1 < len(matches):
            boundaries.append(matches[i + 1].start())
        else:
            section_four = source.find('\n## 4.', match.end())
            if section_four >= 0:
                boundaries.append(section_four)
        next_anchor = source.find('\n<a id=\"us-', match.end())
        if next_anchor >= 0:
            boundaries.append(next_anchor)
        stop = min(boundaries) if boundaries else len(source)
        guide_body[match.group(1)] = source[match.start():stop].strip()
    if set(guide_body) != set(stories):
        raise SystemExit(f'Guide/backlog story mismatch: backlog={len(stories)}, playbook={len(guide_body)}')
    GUIDES.mkdir(parents=True, exist_ok=True)
    for sid, story in stories.items():
        body = guide_body[sid]
        body = re.sub(r'^#### (US-\d{3} — .+)$', r'### \1', body, count=1, flags=re.M)
        # The Playbook remains the source for procedures; this file adds stable navigation and per-story identity.
        content = f'''# Guide de vérification — {sid}

**Epic :** {story['epic']}
**User story :** {sid} — {story['title']}
**Critères canoniques :** {', '.join(acid for acid, _ in story['acs'])}

> Guide individuel extrait du playbook Phase 3. Le playbook conserve les principes communs, niveaux de preuve, préconditions générales et commandes. Ce guide n’est ni une preuve d’exécution ni une acceptation.

## Procédure de vérification

{body}

## Références de suivi

- [Backlog et critères canoniques](../PRODUCT_BACKLOG.md)
- [Registre d’acceptation consolidé](../ACCEPTANCE_REGISTER.md)
- [État courant par AC](../STORY_STATUS_REGISTER.csv)
- [Fiche de preuve à remplir pour chaque exécution](../AC_VERIFICATION_RECORD_TEMPLATE.md)
- [Playbook général / principes communs](../PHASE_3_VERIFICATION_PLAYBOOK.md)
'''
        content = '\n'.join(line.rstrip() for line in content.splitlines()) + '\n'
        (GUIDES / f'{sid}.md').write_text(content, encoding='utf-8')
    epic_names = []
    for story in stories.values():
        if story['epic'] not in epic_names:
            epic_names.append(story['epic'])
    index = ['# Index des guides opérationnels par user story', '',
             '**Identifiant stable :** `US-001` à `US-029`; chaque fichier porte l’ID de la story.',
             '**Source des procédures :** [playbook Phase 3](../PHASE_3_VERIFICATION_PLAYBOOK.md).',
             '**Avertissement :** planifier et exécuter sous mandats/prérequis; un guide ne vaut ni preuve ni acceptation.', '']
    for epic in epic_names:
        index += [f'## {epic}', '']
        for sid, story in stories.items():
            if story['epic'] == epic:
                index.append(f'- [`{sid}` — {story["title"]}](./{sid}.md) — {len(story["acs"])} AC.')
        index.append('')
    index += ['## Fiche de preuve et suivi', '',
              '- [Registre d’acceptation](../ACCEPTANCE_REGISTER.md)',
              '- [Registre courant par AC](../STORY_STATUS_REGISTER.csv)',
              '- [Modèle de vérification AC](../AC_VERIFICATION_RECORD_TEMPLATE.md)',
              '- [Workflow de suivi Phase 6](../PHASE_6_STORY_TRACKING_WORKFLOW.md)', '']
    (GUIDES / 'README.md').write_text('\n'.join(line.rstrip() for line in index).rstrip() + '\n', encoding='utf-8')


def make_acceptance_register() -> None:
    backlog = parse_stories(BACKLOG.read_text(encoding='utf-8'))
    with PHASE4.open(encoding='utf-8-sig', newline='') as f:
        historical = {r['AC_ID']: r for r in csv.DictReader(f)}
    with CURRENT.open(encoding='utf-8', newline='') as f:
        current = {r['AC_ID']: r for r in csv.DictReader(f)}
    expected_ids = [acid for s in backlog.values() for acid, _ in s['acs']]
    if set(historical) != set(expected_ids) or set(current) != set(expected_ids):
        raise SystemExit('AC coverage mismatch between backlog, historical CSV, and current register')

    output = [
        '# ACCEPTANCE_REGISTER — registre consolidé des critères et décisions', '',
        '**Version :** 1.0 — consolidation documentaire Phase 7  ',
        '**Source canonique des critères :** [`PRODUCT_BACKLOG.md`](PRODUCT_BACKLOG.md)  ',
        '**Sources des observations historiques :** [`PHASE_4_ACCEPTANCE_REGISTER.csv`](PHASE_4_ACCEPTANCE_REGISTER.csv) et les références listées par AC.  ',
        '**Statut courant :** 66 AC — `NON EXÉCUTÉ` au sens d’une vérification actuelle Phase 6; 66 décisions — `NON ACCEPTÉE`.  ',
        '**Portée :** registre documentaire. Il n’exécute pas de tests, ne transforme pas une référence en preuve et ne prend pas de décision à la place d’un propriétaire habilité.', '',
        '## Règles de lecture', '',
        '- Le critère textuel est copié du backlog; le scénario, attendu et observé reprennent la ligne Phase 4 correspondante.',
        '- `Observé historiquement` décrit le constat transcrit dans le registre Phase 4; une suite ou un chemin de code cité n’est pas considéré comme exécuté par la Phase 7.',
        '- `Verdict courant` vient du registre opérationnel Phase 6. Toute nouvelle exécution doit être consignée avec version, méthode, date et preuve dans ce registre et une fiche AC.',
        '- Une story n’est acceptée que si tous ses critères applicables sont clos selon le workflow, puis acceptés par une autorité habilitée. Un `PASS` de test est distinct.',
        '- Chaque référence de fichier est vérifiée relativement à la racine du dépôt. « Artefact présent » signifie seulement que le fichier existe; pas qu’il prouve le scénario.',
        '- Les SHA historiques sont identifiés comme vérifiés dans le graphe Git courant seulement si l’objet est atteignable depuis `HEAD`; sinon ils restent rapportés/non vérifiés.', '',
        '## Synthèse', '',
        '| Epic | User stories | AC | Acceptées | Verdict courant |',
        '|---|---:|---:|---:|---|',
    ]
    epics = {}
    for sid, story in backlog.items():
        epics.setdefault(story['epic'], {'stories': 0, 'acs': 0})
        epics[story['epic']]['stories'] += 1
        epics[story['epic']]['acs'] += len(story['acs'])
    for epic, stat in epics.items():
        output.append(f'| {epic} | {stat["stories"]} | {stat["acs"]} | 0 | NON EXÉCUTÉ / NON ACCEPTÉE |')
    output += ['', '**Total : 8 epics, 29 stories, 66 AC; 0 stories acceptées.**', '',
               '## Registre détaillé par epic', '']

    for epic, stat in epics.items():
        output += [f'### {epic}', '']
        for sid, story in backlog.items():
            if story['epic'] != epic:
                continue
            output += [f'#### {sid} — {story["title"]}', '',
                       f'**État d’implémentation de baseline :** `{current[story["acs"][0][0]]["Implementation_Status"]}` (baseline documentaire à revalider avant sprint).  ',
                       '**État d’acceptation story :** `NON ACCEPTÉE` — aucune décision formelle d’acceptation n’est enregistrée.', '']
            for acid, criterion in story['acs']:
                h = historical[acid]
                c = current[acid]
                output += [f'##### {acid}', '',
                           f'**Critère canonique :** {criterion}', '',
                           f'**Scénario de vérification (référence Phase 4) :** {h["Scenario"]}', '',
                           f'**Résultat attendu :** {h["Expected_result"]}', '',
                           f'**Résultat observé historiquement :** {h["Observed_result"]}', '',
                           f'**Méthode / niveau historique annoncé :** {h["Verification_method"]}', '',
                           f'**Statut de preuve historique (Phase 4) :** `{h["Evidence_status"]}`.', '',
                           f'**Verdict courant :** `{c["Current_Verification_Verdict"]}`.  ',
                           f'**Décision d’acceptation :** `{c["Acceptance_Status"]}`.  ',
                           f'**Preuve/limites historiques :** {h["Observations"]}', '']
                evidence_raw = ' '.join([h.get('Evidence_paths', ''), h.get('Test_references', '')]).strip()
                refs = path_references(evidence_raw)
                if refs:
                    output.append('**Artefacts référencés (existence contrôlée, pas preuve d’exécution) :**')
                    for ref in refs:
                        exists = (ROOT / ref).exists()
                        label = 'présent dans le checkout' if exists else 'introuvable dans le checkout — référence historique à clarifier'
                        target = '../../' + ref
                        output.append(f'- [{ref}]({target}) — {label}.')
                elif evidence_raw:
                    output += [f'**Références citées :** {evidence_raw}']
                else:
                    output += ['**Preuve :** aucune référence individuelle consignée.']
                commits = h.get('Commit_references_reported_not_verified', '').strip()
                if commits:
                    shas = re.findall(r'\b[0-9a-f]{7,40}\b', commits, flags=re.I)
                    if shas:
                        checks = []
                        for sha in shas:
                            state = 'objet atteignable depuis la branche courante' if git_reachable(sha) else 'référence rapportée, non atteignable/vérifiée ici'
                            checks.append(f'`{sha}` — {state}')
                        output += ['', '**Références de commit historiques :** ' + '; '.join(checks) + '.']
                    else:
                        output += ['', f'**Références de commit historiques :** {commits}']
                else:
                    output += ['', '**Références de commit historiques :** aucune identifiée pour cet AC.']
                output += ['', f'**Sprint historique / provenance :** {h.get("Historical_sprint_mapping", "non renseigné").rstrip(".")}.',
                           f'**Guide opérationnel :** [Guide {sid}](Verification-Guides/{sid}.md).', '']
            output += [f'**Décision story :** `NON ACCEPTÉE`. Tous les AC applicables doivent être vérifiés puis faire l’objet d’une décision attribuée.', '']
    output += [
        '## Références communes et règle d’actualisation', '',
        '- [Backlog central](PRODUCT_BACKLOG.md) — source des identifiants et formulations d’AC.',
        '- [Registre courant opérationnel par AC](STORY_STATUS_REGISTER.csv) — implémentation, verdict et décision courants.',
        '- [Workflow Phase 6](PHASE_6_STORY_TRACKING_WORKFLOW.md) — statuts, définition de terminé, exceptions et arbitrage.',
        '- [Index des guides US](Verification-Guides/README.md) et [playbook général](PHASE_3_VERIFICATION_PLAYBOOK.md).',
        '- [Modèle de preuve AC](AC_VERIFICATION_RECORD_TEMPLATE.md) — à compléter pour chaque exécution réelle.',
        '- [Traçabilité sprint/commit](IMPLEMENTATION_TRACEABILITY.md) — correspondances et limites des anciens artefacts.', '',
        'Toute nouvelle vérification met à jour le registre courant et conserve les résultats précédents. Une donnée manquante reste `INCONNU`, `BLOCKED` ou non exécutée; ne pas inventer de résultat, d’autorité ni d’acceptation.', '',
    ]
    (DOCS / 'ACCEPTANCE_REGISTER.md').write_text('\n'.join(line.rstrip() for line in output).rstrip() + '\n', encoding='utf-8')


if __name__ == '__main__':
    make_guides()
    make_acceptance_register()
    print('Built 29 individual US guides and ACCEPTANCE_REGISTER.md from canonical backlog and historical/current registers.')

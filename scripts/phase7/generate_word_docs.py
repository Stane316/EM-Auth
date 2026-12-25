#!/usr/bin/env python3
"""Generate professionally formatted DOCX reading editions from Phase 7 Markdown sources."""
from __future__ import annotations
import re
import sys
from pathlib import Path
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / 'Docs' / 'Product-Management'
CORE = [
    'PRODUCT_BASELINE.md',
    'PRODUCT_BACKLOG.md',
    'IMPLEMENTATION_TRACEABILITY.md',
    'SPRINT_ROADMAP.md',
    'ACCEPTANCE_REGISTER.md',
]
EXTRA_GUIDE = 'PHASE_3_VERIFICATION_PLAYBOOK.md'
NAVY = '17365D'
BLUE = '2F75B5'
PALE = 'D9EAF7'
LIGHT = 'F3F6FA'
DARK = '243447'


def set_cell_shading(cell, fill: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn('w:shd'))
    if shd is None:
        shd = OxmlElement('w:shd')
        tc_pr.append(shd)
    shd.set(qn('w:fill'), fill)


def set_cell_margins(cell, top=90, start=110, bottom=90, end=110) -> None:
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in('w:tcMar')
    if tc_mar is None:
        tc_mar = OxmlElement('w:tcMar')
        tc_pr.append(tc_mar)
    for m, value in [('top', top), ('start', start), ('bottom', bottom), ('end', end)]:
        node = tc_mar.find(qn(f'w:{m}'))
        if node is None:
            node = OxmlElement(f'w:{m}')
            tc_mar.append(node)
        node.set(qn('w:w'), str(value))
        node.set(qn('w:type'), 'dxa')


def repeat_table_header(row) -> None:
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement('w:tblHeader')
    tbl_header.set(qn('w:val'), 'true')
    tr_pr.append(tbl_header)


def add_page_field(paragraph, field='PAGE') -> None:
    run = paragraph.add_run()
    begin = OxmlElement('w:fldChar'); begin.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText'); instr.set(qn('xml:space'), 'preserve'); instr.text = field
    separate = OxmlElement('w:fldChar'); separate.set(qn('w:fldCharType'), 'separate')
    placeholder = OxmlElement('w:t'); placeholder.text = '1'
    end = OxmlElement('w:fldChar'); end.set(qn('w:fldCharType'), 'end')
    for element in (begin, instr, separate, placeholder, end):
        run._r.append(element)


def add_hyperlink(paragraph, text: str, target: str) -> None:
    part = paragraph.part
    rel_id = part.relate_to(target, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink', is_external=True)
    hyperlink = OxmlElement('w:hyperlink'); hyperlink.set(qn('r:id'), rel_id)
    run = OxmlElement('w:r'); rpr = OxmlElement('w:rPr')
    color = OxmlElement('w:color'); color.set(qn('w:val'), BLUE); rpr.append(color)
    underline = OxmlElement('w:u'); underline.set(qn('w:val'), 'single'); rpr.append(underline)
    run.append(rpr)
    text_node = OxmlElement('w:t'); text_node.text = text
    run.append(text_node); hyperlink.append(run); paragraph._p.append(hyperlink)


def add_inline(paragraph, text: str) -> None:
    # Preserve bold, italics, code and Markdown links without exposing markup.
    token_re = re.compile(r'(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)')
    pos = 0
    for match in token_re.finditer(text):
        if match.start() > pos:
            paragraph.add_run(text[pos:match.start()])
        token = match.group(0)
        if token.startswith('['):
            link = re.match(r'\[([^\]]+)\]\(([^)]+)\)', token)
            add_hyperlink(paragraph, link.group(1), link.group(2))
        elif token.startswith('**'):
            run = paragraph.add_run(token[2:-2]); run.bold = True
        elif token.startswith('`'):
            run = paragraph.add_run(token[1:-1]); run.font.name = 'Consolas'; run.font.size = Pt(8.5)
            run.font.color.rgb = RGBColor.from_string('6A3D9A')
        else:
            run = paragraph.add_run(token[1:-1]); run.italic = True
        pos = match.end()
    if pos < len(text):
        paragraph.add_run(text[pos:])


def split_md_row(line: str) -> list[str]:
    raw = line.strip().strip('|')
    cells, cur, escaped = [], [], False
    for ch in raw:
        if ch == '|' and not escaped:
            cells.append(''.join(cur).strip()); cur = []
        else:
            cur.append(ch)
        escaped = (ch == '\\' and not escaped)
        if ch != '\\': escaped = False
    cells.append(''.join(cur).strip())
    return cells


def is_separator_row(line: str) -> bool:
    return bool(re.fullmatch(r'\|?[\s:|\-]+\|?', line.strip())) and '-' in line


def add_regular_table(doc, rows: list[list[str]], headers: list[str]) -> None:
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True
    try: table.style = 'Light Shading Accent 1'
    except KeyError: table.style = 'Table Grid'
    for idx, title in enumerate(headers):
        cell = table.rows[0].cells[idx]
        set_cell_shading(cell, NAVY); set_cell_margins(cell)
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        p = cell.paragraphs[0]; p.paragraph_format.space_after = Pt(0)
        run = p.add_run(re.sub(r'\*\*|`', '', title)); run.bold = True; run.font.color.rgb = RGBColor(255,255,255); run.font.size = Pt(8)
    repeat_table_header(table.rows[0])
    for row_data in rows:
        cells = table.add_row().cells
        for idx in range(len(headers)):
            cell = cells[idx]; set_cell_margins(cell); cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            p = cell.paragraphs[0]; p.paragraph_format.space_after = Pt(2); p.paragraph_format.line_spacing = 1.0
            add_inline(p, row_data[idx] if idx < len(row_data) else '')
            for run in p.runs: run.font.size = Pt(8)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)


def add_card_table(doc, row_data: list[str], headers: list[str]) -> None:
    # Wide/prose-heavy Markdown tables become readable two-column cards rather than squeezed/truncated columns.
    table = doc.add_table(rows=0, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER; table.autofit = True
    try: table.style = 'Light Shading Accent 1'
    except KeyError: table.style = 'Table Grid'
    key = table.add_row().cells
    key[0].merge(key[1]); set_cell_shading(key[0], NAVY); set_cell_margins(key[0], top=110, bottom=110)
    p = key[0].paragraphs[0]; p.paragraph_format.space_after = Pt(0)
    title = (row_data[0] if row_data else '').strip()
    add_inline(p, title or 'Détail')
    for r in p.runs: r.bold = True; r.font.color.rgb = RGBColor(255,255,255); r.font.size = Pt(9)
    for i in range(1, len(headers)):
        value = row_data[i].strip() if i < len(row_data) else ''
        if not value: continue
        pair = table.add_row().cells
        set_cell_shading(pair[0], PALE); set_cell_margins(pair[0]); set_cell_margins(pair[1])
        pair[0].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
        pair[1].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
        p0 = pair[0].paragraphs[0]; p0.paragraph_format.space_after = Pt(0)
        run = p0.add_run(re.sub(r'\*\*|`', '', headers[i])); run.bold = True; run.font.size = Pt(8)
        p1 = pair[1].paragraphs[0]; p1.paragraph_format.space_after = Pt(1)
        add_inline(p1, value)
        for run in p1.runs: run.font.size = Pt(8.5)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def add_toc(doc) -> None:
    doc.add_heading('Sommaire', level=1)
    p = doc.add_paragraph()
    r = p.add_run()
    begin = OxmlElement('w:fldChar'); begin.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText'); instr.set(qn('xml:space'), 'preserve'); instr.text = ' TOC \\o "1-3" \\h \\z \\u '
    separate = OxmlElement('w:fldChar'); separate.set(qn('w:fldCharType'), 'separate')
    hint = OxmlElement('w:t'); hint.text = 'Ouvrir dans Word et actualiser le champ pour afficher le sommaire.'
    end = OxmlElement('w:fldChar'); end.set(qn('w:fldCharType'), 'end')
    for element in (begin, instr, separate, hint, end): r._r.append(element)
    doc.add_page_break()


def markdown_blocks(lines: list[str]):
    i = 0; fence = None
    while i < len(lines):
        line = lines[i]
        if line.startswith('```'):
            fence = not fence
            if fence:
                code = []; i += 1
                while i < len(lines) and not lines[i].startswith('```'):
                    code.append(lines[i]); i += 1
                yield ('code', '\n'.join(code))
            i += 1; continue
        if not line.strip() or line.strip() == '---' or line.lstrip().startswith('<a id='):
            i += 1; continue
        if line.startswith('|'):
            table_lines = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                if not is_separator_row(lines[i]): table_lines.append(split_md_row(lines[i]))
                i += 1
            if table_lines:
                yield ('table', table_lines)
            continue
        if line.startswith('#'):
            m = re.match(r'^(#{1,6})\s+(.*)', line)
            if m:
                yield ('heading', (len(m.group(1)), m.group(2).strip()))
                i += 1; continue
        if re.match(r'^\s*[-*+]\s+', line):
            yield ('bullet', re.sub(r'^\s*[-*+]\s+', '', line)); i += 1; continue
        if re.match(r'^\s*\d+[.)]\s+', line):
            yield ('number', re.sub(r'^\s*\d+[.)]\s+', '', line)); i += 1; continue
        if line.startswith('>'):
            yield ('quote', line[1:].strip()); i += 1; continue
        yield ('paragraph', line.strip())
        i += 1


def title_and_body(text: str):
    lines = text.splitlines()
    title = next((re.sub(r'^#\s+', '', line).strip() for line in lines if line.startswith('# ')), 'Document produit')
    # Put compact metadata on the cover and retain all other introductory source text in the body.
    first_section = next((i for i, line in enumerate(lines) if line.startswith('## ')), len(lines))
    body = lines[first_section:]
    metadata, preface = [], []
    for line in lines[:first_section]:
        clean = re.sub(r'[*`]', '', line).strip()
        if clean.startswith('**') or re.match(r'^\\*\\*[^*]+\\*\\*', line):
            metadata.append(clean)
        elif clean and not clean.startswith('#'):
            preface.append(line)
    return title, metadata, preface, body


def setup_styles(doc) -> None:
    styles = doc.styles
    normal = styles['Normal']; normal.font.name = 'Aptos'; normal.font.size = Pt(9.5); normal.font.color.rgb = RGBColor.from_string(DARK)
    normal.paragraph_format.space_after = Pt(5); normal.paragraph_format.line_spacing = 1.08
    for name, size, color in [('Title', 29, NAVY), ('Heading 1', 18, NAVY), ('Heading 2', 14, BLUE), ('Heading 3', 11, NAVY), ('Heading 4', 10, BLUE)]:
        st = styles[name]; st.font.name = 'Aptos Display'; st.font.size = Pt(size); st.font.bold = True; st.font.color.rgb = RGBColor.from_string(color)
        st.paragraph_format.keep_with_next = True
        st.paragraph_format.space_before = Pt(12 if name != 'Title' else 0); st.paragraph_format.space_after = Pt(5)
    for name in ['List Bullet', 'List Number']:
        styles[name].font.name = 'Aptos'; styles[name].font.size = Pt(9.5)


def add_header_footer(section, title: str) -> None:
    header = section.header.paragraphs[0]
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r = header.add_run(f'EM AUTH  |  PRODUCT MANAGEMENT  |  {title[:52]}')
    r.font.name = 'Aptos'; r.font.size = Pt(8); r.font.color.rgb = RGBColor.from_string('65758B')
    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = footer.add_run('Référentiel documentaire — source maîtresse : Markdown  •  Page ')
    r.font.size = Pt(8); r.font.color.rgb = RGBColor.from_string('65758B')
    add_page_field(footer)


def set_update_fields(doc) -> None:
    settings = doc.settings._element
    update = OxmlElement('w:updateFields'); update.set(qn('w:val'), 'true'); settings.append(update)


def render_docx(md_path: Path, output: Path, landscape: bool = False) -> dict:
    text = md_path.read_text(encoding='utf-8')
    title, metadata, preface, body = title_and_body(text)
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.7); section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.78); section.right_margin = Inches(0.78)
    if landscape:
        section.orientation = WD_ORIENT.LANDSCAPE
        section.page_width, section.page_height = section.page_height, section.page_width
    setup_styles(doc); add_header_footer(section, title); set_update_fields(doc)

    # Cover page
    p = doc.add_paragraph(); p.paragraph_format.space_before = Pt(92); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run('EM AUTH'); r.bold = True; r.font.name = 'Aptos Display'; r.font.size = Pt(13); r.font.color.rgb = RGBColor.from_string(BLUE)
    p = doc.add_paragraph(style='Title'); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before = Pt(30)
    p.add_run(title)
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before = Pt(10)
    r = p.add_run('Référentiel produit  •  Édition de lecture'); r.font.size = Pt(14); r.font.color.rgb = RGBColor.from_string('52657A')
    p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before = Pt(24)
    for idx, value in enumerate(metadata[:5]):
        r = p.add_run(value + ('\n' if idx < len(metadata[:5])-1 else ''))
        r.font.size = Pt(9); r.font.color.rgb = RGBColor.from_string('52657A')
    doc.add_page_break()
    add_toc(doc)
    for kind, value in markdown_blocks(preface):
        if kind == 'paragraph':
            p = doc.add_paragraph(); add_inline(p, re.sub(r'<[^>]+>', '', value))
        elif kind == 'quote':
            p = doc.add_paragraph(style='Quote'); p.paragraph_format.left_indent = Inches(0.22); add_inline(p, value)
        elif kind in ('bullet', 'number'):
            p = doc.add_paragraph(style='List Bullet' if kind == 'bullet' else 'List Number'); add_inline(p, value)

    counts = {'headings': 0, 'tables': 0, 'wide_tables_as_cards': 0, 'rows': 0}
    for kind, value in markdown_blocks(body):
        if kind == 'heading':
            level, heading = value
            # Story headings (Markdown H4) appear in the TOC; individual ACs (H5+) remain out of it.
            word_level = level if level <= 3 else (3 if level == 4 else 4)
            doc.add_heading(re.sub(r'<[^>]+>', '', heading), level=word_level)
            counts['headings'] += 1
        elif kind == 'paragraph':
            p = doc.add_paragraph(); add_inline(p, re.sub(r'<[^>]+>', '', value))
        elif kind == 'quote':
            p = doc.add_paragraph(style='Quote'); p.paragraph_format.left_indent = Inches(0.22); add_inline(p, value)
        elif kind in ('bullet', 'number'):
            p = doc.add_paragraph(style='List Bullet' if kind == 'bullet' else 'List Number'); add_inline(p, value)
        elif kind == 'code':
            p = doc.add_paragraph(); p.paragraph_format.left_indent = Inches(0.22); p.paragraph_format.right_indent = Inches(0.15)
            p.paragraph_format.space_before = Pt(3); p.paragraph_format.space_after = Pt(7)
            pPr = p._p.get_or_add_pPr(); shd = OxmlElement('w:shd'); shd.set(qn('w:fill'), LIGHT); pPr.append(shd)
            r = p.add_run(value); r.font.name = 'Consolas'; r.font.size = Pt(8)
        elif kind == 'table':
            rows = value
            headers = rows[0]
            data = [row + [''] * max(0, len(headers)-len(row)) for row in rows[1:]]
            data = [row[:len(headers)] for row in data]
            if len(headers) > 4 or (len(headers) >= 3 and any(len(cell) > 130 for row in data for cell in row)):
                for row in data:
                    add_card_table(doc, row, headers); counts['wide_tables_as_cards'] += 1; counts['tables'] += 1; counts['rows'] += 1
            else:
                add_regular_table(doc, data, headers); counts['tables'] += 1; counts['rows'] += len(data)
    output.parent.mkdir(parents=True, exist_ok=True)
    doc.core_properties.title = title
    doc.core_properties.subject = 'Édition Word dérivée du Markdown de référence EM AUTH'
    doc.core_properties.author = 'EM AUTH — documentation produit'
    doc.core_properties.keywords = 'EM AUTH; product management; traceability; acceptance'
    doc.save(output)
    return counts


def main() -> int:
    results = []
    for name in CORE:
        md = DOCS / name
        landscape = name in {'IMPLEMENTATION_TRACEABILITY.md', 'SPRINT_ROADMAP.md'}
        stats = render_docx(md, md.with_suffix('.docx'), landscape)
        results.append((md.with_suffix('.docx').name, stats))
    guide_md = DOCS / EXTRA_GUIDE
    stats = render_docx(guide_md, guide_md.with_suffix('.docx'), landscape=False)
    results.append((guide_md.with_suffix('.docx').name, stats))
    for name, stats in results:
        print(f'{name}: headings={stats["headings"]}, tables/cards={stats["tables"]}, card rows={stats["wide_tables_as_cards"]}')
    print(f'Generated {len(CORE)} core Word editions plus the long operational playbook Word edition.')
    return 0

if __name__ == '__main__':
    sys.exit(main())

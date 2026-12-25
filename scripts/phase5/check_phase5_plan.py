#!/usr/bin/env python3
"""Structural checks for the Phase 5 planning documents; not product tests."""
from __future__ import annotations

import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PLAN = ROOT / "Docs/Product-Management/IMPLEMENTATION-PLAN"
PHASE = PLAN / "PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION"
ERRORS: list[str] = []


def read_csv(path: Path):
    try:
        with path.open(encoding="utf-8-sig", newline="") as f:
            rows = list(csv.DictReader(f))
        if not rows:
            ERRORS.append(f"CSV vide: {path.relative_to(ROOT)}")
        return rows
    except Exception as e:
        ERRORS.append(f"CSV illisible {path.relative_to(ROOT)}: {e}")
        return []


def ids(value: str) -> set[str]:
    return {x.strip() for x in (value or "").split(";") if x.strip()}


def refs(path: Path):
    text = path.read_text(encoding="utf-8")
    for target in re.findall(r"(?<!!)\[[^\]]*\]\(([^)]+)\)", text):
        target = target.split("#", 1)[0]
        if not target or "://" in target or target.startswith(("mailto:", "#")):
            continue
        if not (path.parent / target).resolve().exists():
            ERRORS.append(f"Lien local invalide dans {path.relative_to(ROOT)}: {target}")


def main():
    sprint_rows = read_csv(PHASE / "SPRINT-CATALOG.csv")
    sub_rows = read_csv(PHASE / "SUBPHASE-REGISTER.csv")
    trace_rows = read_csv(PHASE / "AC-TO-SUBPHASE-TRACE.csv")
    crosswalk = read_csv(PLAN / "AC-IMPLEMENTATION-CROSSWALK.csv")
    phase3_crosswalk = read_csv(PLAN / "PHASE-3-IMPLEMENTATION-REORGANIZATION/AC-IMPLEMENTATION-CROSSWALK.csv")
    capability_trace = read_csv(PLAN / "PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv")

    expected_sprints = {f"R{i:02d}" for i in range(1, 15)}
    sprint_by_id = {r.get("Sprint_ID", ""): r for r in sprint_rows}
    if len(sprint_rows) != 14 or set(sprint_by_id) != expected_sprints:
        ERRORS.append(f"Sprints attendus R01–R14 (14), obtenus {len(sprint_rows)}; IDs={sorted(sprint_by_id)}")
    if len({r.get("Subphase_ID") for r in sub_rows}) != len(sub_rows) or len(sub_rows) != 43:
        ERRORS.append(f"Sous-phases attendues: 43 IDs uniques; obtenu {len(sub_rows)}")

    required_sprint = ["Sprint_ID","Sprint_Name","Implementation_ID","Objective","Capabilities","User_Stories","AC_IDs","Prerequisites","Dependencies","Phases_and_Subphases","Expected_Results","Tests_and_Verifications","Closure_Conditions","Transition_to_Next","Planning_Status"]
    required_sub = ["Subphase_ID","Sprint_ID","Title","Objective","Scope","Capabilities","User_Stories","AC_IDs","Primary_AC_IDs","Prerequisites","Required_Documents","Likely_Files_or_Components","Expected_Work","Tests_to_Prepare","Technical_Verifications","Functional_Verifications","Visual_and_UX_Verifications","Proposed_Verification_Commands","Expected_Results","Deliverables","Exit_Conditions","Next_Subphase"]
    for i, r in enumerate(sprint_rows, 2):
        for key in required_sprint:
            if not r.get(key, "").strip(): ERRORS.append(f"SPRINT-CATALOG.csv ligne {i}: {key} vide")
    for i, r in enumerate(sub_rows, 2):
        for key in required_sub:
            if not r.get(key, "").strip(): ERRORS.append(f"SUBPHASE-REGISTER.csv ligne {i}: {key} vide")
        for doc in (r.get("Required_Documents") or "").split("; "):
            if doc and not (ROOT / doc).exists():
                ERRORS.append(f"{r.get('Subphase_ID')}: document requis absent: {doc}")
        if r.get("Sprint_ID") not in expected_sprints:
            ERRORS.append(f"{r.get('Subphase_ID')}: sprint inconnu {r.get('Sprint_ID')}")

    source_by_id = {r["AC_ID"]: r for r in crosswalk}
    phase3_by_id = {r["AC_ID"]: r for r in phase3_crosswalk}
    trace_by_id = {r["AC_ID"]: r for r in capability_trace}
    if len(source_by_id) != 66 or len(phase3_by_id) != 66 or len(trace_by_id) != 66:
        ERRORS.append(f"Sources canoniques attendues à 66 AC; crosswalk={len(source_by_id)}, Phase3={len(phase3_by_id)}, Phase2={len(trace_by_id)}")

    expected_by_sprint: dict[str, set[str]] = {}
    for r in crosswalk:
        sid = r["Proposed_Increment_Rxx"].split()[0]
        expected_by_sprint.setdefault(sid, set()).add(r["AC_ID"])
    actual_by_sprint: dict[str, set[str]] = {}
    sub_by_id = {r["Subphase_ID"]: r for r in sub_rows}
    primary_owner: dict[str, str] = {}
    reference_by_ac: dict[str, list[str]] = {}
    for r in sub_rows:
        sid, pid = r["Sprint_ID"], r["Subphase_ID"]
        ac_set = ids(r["AC_IDs"])
        prim_value = r["Primary_AC_IDs"]
        primary = ids(prim_value) if prim_value not in ("Préparation/vérification transverse; couverture primaire portée par une sous-phase liée", "") else set()
        if not ac_set:
            ERRORS.append(f"{pid}: aucun AC concerné indiqué")
        if not primary <= ac_set:
            ERRORS.append(f"{pid}: AC primaire non compris dans ses AC concernés")
        for ac in ac_set:
            reference_by_ac.setdefault(ac, []).append(pid)
            if ac not in source_by_id:
                ERRORS.append(f"{pid}: AC inconnu {ac}")
            elif source_by_id[ac]["Proposed_Increment_Rxx"].split()[0] != sid:
                ERRORS.append(f"{pid}: {ac} ne relève pas de {sid} dans le crosswalk Phase 3")
        for ac in primary:
            if ac in primary_owner:
                ERRORS.append(f"AC primaire dupliqué {ac}: {primary_owner[ac]} et {pid}")
            primary_owner[ac] = pid
        actual_by_sprint.setdefault(sid, set()).update(ac_set)
        # Check story/capability metadata against the exact Phase 2 trace.
        expected_users = {trace_by_id[a]["User_Story_ID"] for a in ac_set if a in trace_by_id}
        expected_caps = {trace_by_id[a]["Capability_ID"] for a in ac_set if a in trace_by_id}
        if ids(r["User_Stories"]) != expected_users:
            ERRORS.append(f"{pid}: User_Stories diverge de la trace Phase 2")
        if ids(r["Capabilities"]) != expected_caps:
            ERRORS.append(f"{pid}: Capabilities divergent de la trace Phase 2")

    if set(primary_owner) != set(source_by_id):
        ERRORS.append(f"AC primaires non couverts: {sorted(set(source_by_id)-set(primary_owner))}; inconnus: {sorted(set(primary_owner)-set(source_by_id))}")
    if len(trace_rows) != 66 or len({r.get("AC_ID") for r in trace_rows}) != 66:
        ERRORS.append(f"AC-TO-SUBPHASE-TRACE attendu 66 IDs uniques; obtenu {len(trace_rows)}")
    trace_by_ac = {r.get("AC_ID", ""): r for r in trace_rows}
    for ac, source in source_by_id.items():
        if ac not in trace_by_ac:
            ERRORS.append(f"Trace AC absente: {ac}")
            continue
        tr = trace_by_ac[ac]
        pid = primary_owner.get(ac)
        if tr.get("Primary_Subphase_ID") != pid:
            ERRORS.append(f"{ac}: sous-phase primaire incohérente")
        if tr.get("Sprint_ID") != source["Proposed_Increment_Rxx"].split()[0]:
            ERRORS.append(f"{ac}: sprint incohérent avec le crosswalk")
        if tr.get("AC_text_exact") != trace_by_id.get(ac, {}).get("AC_text_exact"):
            ERRORS.append(f"{ac}: texte d'AC diverge de la trace canonique Phase 2")
        expected_support = set(reference_by_ac.get(ac, [])) - ({pid} if pid else set())
        if ids(tr.get("Supporting_Subphase_IDs", "")) != expected_support:
            ERRORS.append(f"{ac}: liste des sous-phases de soutien incohérente")
    for sid in expected_sprints:
        if actual_by_sprint.get(sid, set()) != expected_by_sprint.get(sid, set()):
            ERRORS.append(f"{sid}: couverture AC des sous-phases différente du crosswalk; missing={sorted(expected_by_sprint.get(sid,set())-actual_by_sprint.get(sid,set()))}; extra={sorted(actual_by_sprint.get(sid,set())-expected_by_sprint.get(sid,set()))}")
        row = sprint_by_id.get(sid)
        if row:
            if ids(row.get("AC_IDs", "")) != expected_by_sprint.get(sid, set()):
                ERRORS.append(f"{sid}: AC du catalogue sprint divergent du crosswalk")
            source_ac = [r for r in crosswalk if r["Proposed_Increment_Rxx"].split()[0] == sid]
            expected_users = {trace_by_id[r["AC_ID"]]["User_Story_ID"] for r in source_ac if r["AC_ID"] in trace_by_id}
            expected_caps = {trace_by_id[r["AC_ID"]]["Capability_ID"] for r in source_ac if r["AC_ID"] in trace_by_id}
            expected_imps = {phase3_by_id[r["AC_ID"]]["Implementation_ID"] for r in source_ac if r["AC_ID"] in phase3_by_id}
            if ids(row.get("User_Stories", "")) != expected_users:
                ERRORS.append(f"{sid}: User_Stories du sprint divergent de la trace Phase 2")
            if ids(row.get("Capabilities", "")) != expected_caps:
                ERRORS.append(f"{sid}: capacités du sprint divergentes de la trace Phase 2")
            actual_imps = {x.strip() for x in row.get("Implementation_ID", "").split("/")}
            if actual_imps != expected_imps:
                ERRORS.append(f"{sid}: IMP de rattachement divergent du crosswalk Phase 3")

    primary_refs = {ac: row["Primary_Subphase_ID"] for ac, row in trace_by_ac.items()}
    for path, column in [
        (PLAN / "PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv", "Sprint_subphase_test_preparation"),
        (PLAN / "AC-IMPLEMENTATION-CROSSWALK.csv", "Proposed_Test_Preparation_Record"),
        (PLAN / "PHASE-3-IMPLEMENTATION-REORGANIZATION/AC-IMPLEMENTATION-CROSSWALK.csv", "Preparation_record"),
        (PLAN / "VERIFICATION-AND-DEMONSTRATION-MATRIX.csv", "Preparation_Record"),
    ]:
        rows = read_csv(path)
        for r in rows:
            if column not in r:
                ERRORS.append(f"{path.relative_to(ROOT)}: colonne {column} absente")
            elif r.get(column) != primary_refs.get(r.get("AC_ID")):
                ERRORS.append(f"{path.relative_to(ROOT)}: référence {column} non alignée pour {r.get('AC_ID')}")
    readiness = read_csv(PLAN / "DEPENDENCY-AND-READINESS-MATRIX.csv")
    expected_phase_refs = {sid: {r["Subphase_ID"] for r in sub_rows if r["Sprint_ID"] == sid} for sid in expected_sprints}
    for r in readiness:
        sid = r.get("Increment_ID", "")
        if ids(r.get("Prompt_Preparation_Records", "")) != expected_phase_refs.get(sid, set()):
            ERRORS.append(f"DEPENDENCY-AND-READINESS-MATRIX.csv: sous-phases incohérentes pour {sid}")

    # Every explicit next-subphase pointer must resolve. Terminal transition prose may refer to future sprints.
    for r in sub_rows:
        pointer = r.get("Next_Subphase", "")
        match = re.match(r"^(R\d{2}-[A-Z])$", pointer)
        if match and match.group(1) not in sub_by_id:
            ERRORS.append(f"{r['Subphase_ID']}: sous-phase suivante absente {pointer}")
    subphase_md = PHASE / "SUBPHASE-FICHES.md"
    if subphase_md.exists():
        body = subphase_md.read_text(encoding="utf-8")
        sections = list(re.finditer(r"^## (R\d{2}-[A-Z]) — .+$", body, re.MULTILINE))
        if len(sections) != 43:
            ERRORS.append(f"Fiches Markdown attendues: 43 sections; obtenu {len(sections)}")
        for index, match in enumerate(sections):
            end = sections[index + 1].start() if index + 1 < len(sections) else len(body)
            section = body[match.start():end]
            fields = {int(n) for n in re.findall(r"^\*\*(\d+)\. ", section, re.MULTILINE)}
            if fields != set(range(1, 21)):
                ERRORS.append(f"{match.group(1)}: champs de fiche attendus 1–20; trouvés {sorted(fields)}")
    for md in [*PHASE.glob("*.md"), PLAN / "SPRINT-ORGANIZATION.md", PLAN / "README.md", PLAN / "PROMPT-REUSE-REGISTER.md"]:
        if md.exists(): refs(md)

    if ERRORS:
        print(f"FAIL — {len(ERRORS)} problème(s) dans le plan documentaire Phase 5:")
        for error in ERRORS: print(f"- {error}")
        raise SystemExit(1)
    print(f"PASS statique Phase 5 — {len(sprint_rows)} sprints, {len(sub_rows)} sous-phases, {len(primary_owner)}/66 AC primaires; liens et sources vérifiés.")
    print("Ce contrôle vérifie la structure documentaire uniquement; il ne lance aucun test produit et ne constitue pas une acceptation.")

if __name__ == "__main__":
    main()

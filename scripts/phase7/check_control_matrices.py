#!/usr/bin/env python3
"""Structural checks for the five required implementation-plan control matrices.

This verifies documentary mapping and references only. It does not execute product
checks, establish readiness, or accept an AC.
"""
from __future__ import annotations

import csv
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PLAN = ROOT / "Docs/Product-Management/IMPLEMENTATION-PLAN"

def rows(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))

def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)

# 16.1 — every canonical AC maps exactly once to its epic/story/capability,
# functional implementation, sprint and primary sub-phase.
coverage = rows(PLAN / "BACKLOG-COVERAGE-MATRIX.csv")
capability = rows(PLAN / "PHASE-2-CAPABILITY-AND-JOURNEY-MAP/AC-TO-CAPABILITY-JOURNEY-TRACE.csv")
implementation = rows(PLAN / "AC-IMPLEMENTATION-CROSSWALK.csv")
sprint_trace = rows(PLAN / "PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/AC-TO-SUBPHASE-TRACE.csv")
require(len(coverage) == 66, f"16.1: expected 66 AC rows, got {len(coverage)}")
require(len({r["AC_ID"] for r in coverage}) == 66, "16.1: duplicate/missing AC_ID")
require({r["AC_ID"] for r in coverage} == {r["AC_ID"] for r in capability} == {r["AC_ID"] for r in implementation} == {r["AC_ID"] for r in sprint_trace}, "16.1: source AC sets differ")
require(len({r["User_Story_ID"] for r in coverage}) == 29, "16.1: expected all 29 US")
require(len({r["Epic_ID"] for r in coverage}) == 8, "16.1: expected all 8 epics")
by_cap = {r["AC_ID"]: r for r in capability}
by_impl = {r["AC_ID"]: r for r in implementation}
by_sprint = {r["AC_ID"]: r for r in sprint_trace}
for r in coverage:
    ac = r["AC_ID"]
    require((r["Epic_ID"], r["User_Story_ID"], r["Capability_ID"]) == (by_cap[ac]["Epic_ID"], by_cap[ac]["User_Story_ID"], by_cap[ac]["Capability_ID"]), f"16.1: mismatch in functional mapping for {ac}")
    require(r["Implementation_ID"] == by_impl[ac]["Implementation_ID"], f"16.1: implementation mismatch for {ac}")
    require((r["Sprint_ID"], r["Primary_Subphase_ID"], r["Supporting_Subphase_IDs"]) == (by_sprint[ac]["Sprint_ID"], by_sprint[ac]["Primary_Subphase_ID"], by_sprint[ac]["Supporting_Subphase_IDs"]), f"16.1: sprint/sub-phase mismatch for {ac}")

# 16.2 — keep every reconciliation unit, current evidence state and decision
# traceable to the detailed source; events are retained, not silently dropped.
historical = rows(PLAN / "HISTORICAL-RECONCILIATION-CONTROL-MATRIX.csv")
historical_source = rows(PLAN / "HISTORICAL-RECONCILIATION.csv")
require(len(historical) == len(historical_source) == 64, "16.2: reconciliation row count drift")
require({r["Source_Unit_ID"] for r in historical} == {r["Unit_ID"] for r in historical_source}, "16.2: source units missing/duplicated")
by_hist = {r["Unit_ID"]: r for r in historical_source}
for r in historical:
    src = by_hist[r["Source_Unit_ID"]]
    require(r["Historical_Sprint"] == src["Historical_Sprint"], f"16.2: sprint mismatch {r['Source_Unit_ID']}")
    require(r["Actual_State"] == src["Evidence_Status_At_Plan_Review"], f"16.2: state mismatch {r['Source_Unit_ID']}")
    require(r["Recoverable_Work"] == src["Historical_Evidence_or_Deliverables"], f"16.2: recovery mismatch {r['Source_Unit_ID']}")
    require(r["New_Destination"] == src["Reassignment_or_Target"] and r["Decision"] == src["Proposed_Treatment"], f"16.2: destination/decision mismatch {r['Source_Unit_ID']}")

# 16.3 — all functional implementation nodes are represented; every row has
# a dependency classification, rationale and explicit sequencing consequence.
dependencies = rows(PLAN / "IMPLEMENTATION-DEPENDENCY-CONTROL-MATRIX.csv")
functional_ids = {"E00", *(f"I{i:02d}" for i in range(1, 8))}
require({r["Implementation"] for r in dependencies} == functional_ids, "16.3: E00/I01-I07 coverage mismatch")
require(all(all(r[k].strip() for k in ("Dependency", "Nature", "Justification", "Consequence_on_Order", "Source_Documents")) for r in dependencies), "16.3: incomplete dependency record")
for r in dependencies:
    require(not re.search(rf"(?<![A-Z0-9]){re.escape(r['Implementation'])}(?![A-Z0-9])", r["Dependency"]), f"16.3: self-dependency {r['Implementation']}")
    for source in r["Source_Documents"].split(";"):
        require((PLAN / source.strip()).is_file(), f"16.3: missing source document {source}")

# 16.4 — verification has a row for each AC, with a separate visual field and
# evidence field; planning remains distinct from execution/acceptance.
verification = rows(PLAN / "AC-VERIFICATION-CONTROL-MATRIX.csv")
source_verification = rows(PLAN / "VERIFICATION-AND-DEMONSTRATION-MATRIX.csv")
require(len(verification) == 66 and {r["AC_ID"] for r in verification} == {r["AC_ID"] for r in source_verification}, "16.4: AC coverage mismatch")
require(len({r["AC_ID"] for r in verification}) == 66, "16.4: duplicate AC rows")
for r in verification:
    require(all(r[k].strip() for k in ("User_Story", "User_Story_Title", "Test", "Technical_Verification", "Visual_Verification", "Preconditions", "Expected_Observable_Result", "Evidence", "Execution_Status", "Acceptance_Status", "Source_References")), f"16.4: incomplete verification row {r['AC_ID']}")
    require("NON EXÉCUTÉ" in r["Execution_Status"] and "NON ACCEPTÉE" in r["Acceptance_Status"], f"16.4: status overstated for {r['AC_ID']}")

# 16.5 — every inventoried target prompt is present once, has its parent
# context, required documents, dependencies, AC links, and a non-authorizing status.
prompts = rows(PLAN / "PROMPT-PREPARATION-CONTROL-MATRIX.csv")
registry = [r for r in rows(PLAN / "PROMPT-REUSE-REGISTER.csv") if r["Record_ID"].startswith("TARGET-")]
require(len(prompts) == len(registry) == 91, "16.5: expected all 91 target prompt records")
require(Counter(r["Prompt_Type"] for r in prompts) == Counter({"master implémentation": 10, "lancement implémentation": 10, "master sprint": 14, "lancement sprint": 14, "prompt sous-phase": 43}), "16.5: prompt library category counts drift")
require({r["Prompt_Planned"] for r in prompts} == {r["Prompt_Source"] for r in registry} and {r["Prompt_Record_ID"] for r in prompts} == {r["Record_ID"] for r in registry}, "16.5: target prompt path set mismatch")
for r in prompts:
    require(Path(r["Prompt_Planned"]).is_file(), f"16.5: missing prompt draft {r['Prompt_Planned']}")
    require(r["Prompt_Record_ID"] and r["Implementation_ID"] and r["Prompt_Type"] and r["Required_Documents"] and r["Dependencies"] and r["AC_IDs"], f"16.5: incomplete prompt row {r['Prompt_Planned']}")
    require("NON DÉFINITIF" in r["Readiness_Status"] and "NON APPROUVÉ" in r["Readiness_Status"] and "NON AUTORISÉ" in r["Readiness_Status"], f"16.5: prompt status overstated {r['Prompt_Planned']}")
    for ref in r["Required_Documents"].split(";"):
        ref = ref.strip()
        if ref:
            require(Path(ref).exists(), f"16.5: missing required document {ref} ({r['Prompt_Planned']})")

print("PASS matrices 16.1–16.5 — couverture: 8 epics / 29 US / 66 AC; réconciliation: 64 unités; dépendances: E00 + I01–I07; vérification: 66 AC; prompts: 91/91.")
print("Contrôle documentaire uniquement : aucun test produit, aucune exécution de prompt et aucune acceptation d’AC.")

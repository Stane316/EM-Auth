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

# Mission-level documentary readiness: backlog analysis, implementation catalogue,
# sprint ownership/order, and planned journeys/guides.
epic_text = (PLAN / "PHASE-1-ECOSYSTEM-ANALYSIS/EPIC-ANALYSIS.md").read_text(encoding="utf-8")
phase1_stories = rows(PLAN / "PHASE-1-ECOSYSTEM-ANALYSIS/USER-STORY-ANALYSIS.csv")
phase1_acs = rows(PLAN / "PHASE-1-ECOSYSTEM-ANALYSIS/AC-ANALYSIS.csv")
epic_ids = set(re.findall(r"^## (EPIC-\d{2})\s", epic_text, re.MULTILINE))
require(len(epic_ids) == 8 and epic_ids == {r["Epic_ID"] for r in coverage}, "Mission: expected analysis and traceability of all 8 epics")
require(len(phase1_stories) == 29 and len({r["US_ID"] for r in phase1_stories}) == 29 and {r["US_ID"] for r in phase1_stories} == {r["User_Story_ID"] for r in coverage}, "Mission: story analysis must contain the exact 29 unique US")
require(len(phase1_acs) == 66 and {r["AC_ID"] for r in phase1_acs} == {r["AC_ID"] for r in coverage}, "Mission: AC analysis must cover the exact 66 canonical AC")

implementation_catalog = rows(PLAN / "PHASE-3-IMPLEMENTATION-REORGANIZATION/IMPLEMENTATION-CATALOG.csv")
require(len(implementation_catalog) == 10, "Mission: expected 10 Phase 3 implementation units")
impl_required = ("Objectif_global", "Capacites_livrees", "User_Stories_exactes", "AC_IDs_exacts", "Dependances_et_preconditions", "Demonstration_de_cloture", "Conditions_de_cloture", "Justification_ordre_valeur_risque")
for item in implementation_catalog:
    require(all(item[k].strip() for k in impl_required), f"Mission: incomplete implementation profile {item['Implementation_ID']}")
impl_acs = [ac for item in implementation_catalog for ac in re.findall(r"AC-US\d{3}-\d{2}", item["AC_IDs_exacts"])]
require(len(impl_acs) == 66 and len(set(impl_acs)) == 66 and set(impl_acs) == {r["AC_ID"] for r in coverage}, "Mission: implementation catalog must allocate each AC once")
phase5_sprints = rows(PLAN / "PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SPRINT-CATALOG.csv")
known_impls = {r["Implementation_ID"] for r in implementation_catalog}
require(len(phase5_sprints) == 14, "Mission: expected 14 planned sprints")
for sprint in phase5_sprints:
    owners = {x.strip() for x in sprint["Implementation_ID"].split("/") if x.strip()}
    require(bool(owners) and owners <= known_impls, f"Mission: sprint without valid implementation owner {sprint['Sprint_ID']}")
subphases = rows(PLAN / "PHASE-5-SPRINT-AND-SUBPHASE-ORGANIZATION/SUBPHASE-REGISTER.csv")
require(len(subphases) == 43 and len({r["Subphase_ID"] for r in subphases}) == 43, "Mission: expected 43 unique planned sub-phases")
sub_by_sprint: dict[str, list[dict[str, str]]] = {}
for sub in subphases:
    sub_by_sprint.setdefault(sub["Sprint_ID"], []).append(sub)
for sprint in phase5_sprints:
    ordered = sub_by_sprint.get(sprint["Sprint_ID"], [])
    ids = [r["Subphase_ID"] for r in ordered]
    listed = [sid for sid in ids if sid in sprint["Phases_and_Subphases"]]
    require(listed == ids, f"Mission: sprint sub-phases out of order {sprint['Sprint_ID']}")
    for index, sub in enumerate(ordered[:-1]):
        require(sub["Next_Subphase"] == ordered[index + 1]["Subphase_ID"], f"Mission: broken sub-phase sequence {sub['Subphase_ID']}")
    for field in ("Prerequisites", "Tests_to_Prepare", "Technical_Verifications", "Functional_Verifications", "Visual_and_UX_Verifications", "Proposed_Verification_Commands", "Expected_Results", "Exit_Conditions"):
        require(all(r[field].strip() for r in ordered), f"Mission: empty {field} in {sprint['Sprint_ID']}")
capabilities = rows(PLAN / "PHASE-2-CAPABILITY-AND-JOURNEY-MAP/CAPABILITY-CATALOG.csv")
journeys = rows(PLAN / "PHASE-2-CAPABILITY-AND-JOURNEY-MAP/JOURNEY-CATALOG.csv")
journey_caps = {x.strip() for j in journeys for x in j["Capability_IDs"].split(";") if x.strip()}
journey_stories = {x.strip() for j in journeys for x in j["User_Stories"].split(";") if x.strip()}
require(len(capabilities) == 24 and {r["Capability_ID"] for r in capabilities} <= journey_caps, "Mission: capabilities without a planned journey")
require(len(journeys) == 19 and {r["US_ID"] for r in phase1_stories} <= journey_stories, "Mission: user stories without a planned journey")
for journey in journeys:
    require(all(journey[k].strip() for k in ("Preconditions_et_donnees", "Actions_etapes", "Resultat_observable", "Elements_visuels_a_observer", "Preuves_de_conclusion")), f"Mission: incomplete demonstration journey {journey['Parcours_ID']}")
require(len(list((ROOT / "Docs/Product-Management/Verification-Guides").glob("US-*.md"))) == 29, "Mission: expected 29 per-story verification guides")

# 16.5 — every inventoried target prompt is present once, has its parent
# context, required documents, dependencies, AC links, and a non-authorizing status.
prompts = rows(PLAN / "PROMPT-PREPARATION-CONTROL-MATRIX.csv")
all_prompt_rows = rows(PLAN / "PROMPT-REUSE-REGISTER.csv")
registry = [r for r in all_prompt_rows if r["Record_ID"].startswith("TARGET-")]
legacy = [r for r in all_prompt_rows if r["Record_ID"].startswith("LEGACY-")]
require(len(legacy) == 58 and all(Path(r["Prompt_Source"]).exists() and r["Final_Prompt_Status"].strip() and r["Disposition"].strip() for r in legacy), "Mission: historical prompts not fully inventoried/referenced")
require(len({r["Historical_Sprint"] for r in rows(PLAN / "HISTORICAL-RECONCILIATION-CONTROL-MATRIX.csv")}) == 12, "Mission: historical reconciliation must cover S01–S12")
require(len(prompts) == len(registry) == 91, "16.5: expected all 91 target prompt records")
require(Counter(r["Prompt_Type"] for r in prompts) == Counter({"master implémentation": 10, "lancement implémentation": 10, "master sprint": 14, "lancement sprint": 14, "prompt sous-phase": 43}), "16.5: prompt library category counts drift")
require({r["Prompt_Planned"] for r in prompts} == {r["Prompt_Source"] for r in registry} and {r["Prompt_Record_ID"] for r in prompts} == {r["Record_ID"] for r in registry}, "16.5: target prompt path set mismatch")
reg_by_id = {r["Record_ID"]: r for r in registry}
executable_prompt_count = 0
for r in prompts:
    path = Path(r["Prompt_Planned"])
    require(path.is_file(), f"16.5: missing prompt/master document {path}")
    require(r["Prompt_Record_ID"] and r["Implementation_ID"] and r["Prompt_Type"] and r["Required_Documents"] and r["Dependencies"] and r["AC_IDs"], f"16.5: incomplete prompt row {path}")
    reg = reg_by_id[r["Prompt_Record_ID"]]
    body = path.read_text(encoding="utf-8")
    is_master = r["Prompt_Type"].startswith("master ")
    if is_master:
        require(r["Readiness_Status"].startswith("MASTER DE RÉFÉRENCE") and reg["Final_Prompt_Status"].startswith("SANS OBJET — MASTER"), f"16.5: master misclassified as executable prompt {path}")
        require("non autorisant" in r["Readiness_Status"].lower(), f"16.5: master authority boundary missing {path}")
    else:
        executable_prompt_count += 1
        require(r["Readiness_Status"].startswith("PROMPT FINALISÉ — PRÊT À OUVRIR") and "NON EXÉCUTÉ" in r["Readiness_Status"], f"16.5: prompt not final/ready or execution implied {path}")
        require(reg["Final_Prompt_Status"].startswith("FINALISÉ / PRÊT À OUVRIR") and "NON EXÉCUTÉ" in reg["Final_Prompt_Status"], f"16.5: registry status mismatch {path}")
        require("PROMPT FINALISÉ" in body and "NON EXÉCUTÉ" in body and "mandat" in body.lower() and "BLOCKED" in body, f"16.5: prompt preflight/authority banner missing {path}")
        if r["Prompt_Type"] in {"lancement implémentation", "lancement sprint"}:
            require(re.search(r"^## .*?(?:procédure bornée|preflight et séquence)", body, re.MULTILINE | re.IGNORECASE) and "préflight" in body.lower() and "autorisation" in body.lower(), f"16.5: launch prompt lacks explicit bounded preflight {path}")
        if r["Prompt_Type"] == "prompt sous-phase":
            section_numbers = [int(n) for n in re.findall(r"^##\s+(\d+)\.", body, re.MULTILINE)]
            require(section_numbers == list(range(1, 25)), f"16.5: subphase prompt rubric incomplete/out of order {path}")
    for ref in r["Required_Documents"].split(";"):
        ref = ref.strip()
        if ref:
            require(Path(ref).exists(), f"16.5: missing required document {ref} ({path})")
require(executable_prompt_count == 67, f"16.5: expected 67 final execution prompts, got {executable_prompt_count}")

print("PASS contrôle de complétude — 8 epics / 29 US / 66 AC; 10 IMP, 14 sprints / 43 sous-phases; 24 capacités / 19 parcours / 29 guides; 64 unités historiques / 58 prompts legacy.")
print("PASS matrices 16.1–16.5 — 24 masters de référence + 67 prompts finaux prêts à ouvrir; non exécutés, sans mandat implicite.")
print("Contrôle documentaire uniquement : aucun test produit, aucune exécution de prompt et aucune acceptation d’AC.")

#!/usr/bin/env python3
"""Contrôle documentaire Phase 6; ne lance aucun test produit et n'accepte aucun AC."""
import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "Docs" / "Product-Management"
BACKLOG = DOCS / "PRODUCT_BACKLOG.md"
CROSSWALK = DOCS / "IMPLEMENTATION-PLAN" / "AC-IMPLEMENTATION-CROSSWALK.csv"
MATRIX = DOCS / "IMPLEMENTATION-PLAN" / "VERIFICATION-AND-DEMONSTRATION-MATRIX.csv"
GUIDES = DOCS / "Verification-Guides"
REQUIRED = {
    "Verification_Type_Planned", "Scenario_Procedure_Planned",
    "Exact_Command_or_Manual_Procedure", "Expected_Observable_Result",
    "Evidence_to_Retain", "Execution_Status_Phase6",
    "Coverage_Limit_and_TestFirst_Note",
}
ERRORS = []


def csv_rows(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


backlog = BACKLOG.read_text(encoding="utf-8-sig")
canonical = {}
current_story = ""
for line in backlog.splitlines():
    story = re.match(r"^#### (US-\d{3}) — (.+)$", line)
    if story:
        current_story = story.group(1)
    criterion = re.match(r"^\s*- \*\*(AC-US\d{3}-\d{2})\*\* — (.+)$", line)
    if criterion:
        canonical[criterion.group(1)] = (current_story, criterion.group(2))

crosswalk = {row["AC_ID"]: row for row in csv_rows(CROSSWALK)}
matrix_rows = csv_rows(MATRIX)
if len(canonical) != 66:
    ERRORS.append(f"Le backlog contient {len(canonical)} AC; 66 attendus.")
if len(crosswalk) != 66:
    ERRORS.append(f"Le crosswalk contient {len(crosswalk)} AC uniques; 66 attendus.")
if len(matrix_rows) != 66:
    ERRORS.append(f"La matrice contient {len(matrix_rows)} lignes de données; 66 attendues.")

seen = set()
for row in matrix_rows:
    ac = row.get("AC_ID", "")
    if ac in seen:
        ERRORS.append(f"AC dupliqué dans la matrice : {ac}.")
    seen.add(ac)
    if ac not in canonical:
        ERRORS.append(f"AC absent du backlog : {ac}.")
        continue
    story, text = canonical[ac]
    if row.get("User_Story", "")[:6] != story:
        ERRORS.append(f"{ac}: association story divergente.")
    if row.get("Acceptance_Criteria") != text:
        ERRORS.append(f"{ac}: formulation d'AC divergente du backlog.")
    for column in REQUIRED:
        if not row.get(column, "").strip():
            ERRORS.append(f"{ac}: colonne vide {column}.")
    if row.get("Execution_Status_Phase6") != "PLANIFIÉ — NON EXÉCUTÉ (matrice seulement)":
        ERRORS.append(f"{ac}: statut Phase 6 ne doit pas déclarer une exécution.")
    command = row.get("Exact_Command_or_Manual_Procedure", "")
    test_path = re.search(r"node --test ([A-Za-z0-9_./-]+\.test\.mjs)", command)
    if test_path and not (ROOT / "app" / test_path.group(1)).is_file():
        ERRORS.append(f"{ac}: fichier de test référencé absent ({test_path.group(1)}).")
    npm_script = re.search(r"(?:app|bench)/\s*:\s*npm (test|run test:[A-Za-z0-9:_-]+)", command)
    if npm_script:
        package = ROOT / ("app" if command.startswith("app/") else "bench") / "package.json"
        scripts = __import__("json").loads(package.read_text(encoding="utf-8")).get("scripts", {})
        script = npm_script.group(1).removeprefix("run ")
        if script not in scripts:
            ERRORS.append(f"{ac}: commande npm absente de {package.relative_to(ROOT)} ({script}).")
    if ac in crosswalk:
        for column in ("Current_Verification_Verdict", "Current_Acceptance_Status"):
            # Fields are preserved from the existing matrix; no new execution verdict is inferred.
            if column in row and not row[column].strip():
                ERRORS.append(f"{ac}: champ hérité vide {column}.")

if seen != set(canonical):
    missing = sorted(set(canonical) - seen)
    extra = sorted(seen - set(canonical))
    ERRORS.append(f"Écart de couverture AC. Manquants={missing}; inconnus={extra}.")

expected_stories = {story for story, _ in canonical.values()}
for us in sorted(expected_stories):
    path = GUIDES / f"{us}.md"
    if not path.is_file():
        ERRORS.append(f"Guide manquant : {path.relative_to(ROOT)}.")
        continue
    text = path.read_text(encoding="utf-8-sig")
    if "## Mode opératoire Phase 6 — fiche à utiliser lors de la réalisation de la story" not in text:
        ERRORS.append(f"{us}: section de mode opératoire Phase 6 absente.")
    for token in ("Préparation du tiers opérateur", "Scénario/procédure", "Commande ou procédure", "Clôture de la fiche"):
        if token not in text:
            ERRORS.append(f"{us}: élément opératoire manquant ({token}).")
    for ac in (key for key, (owner, _) in canonical.items() if owner == us):
        if ac not in text:
            ERRORS.append(f"{us}: AC absent du guide ({ac}).")
        elif canonical[ac][1] not in text:
            ERRORS.append(f"{us}: formulation canonique de l’AC absente ({ac}).")

actual_guides = {p.stem for p in GUIDES.glob("US-*.md")}
if actual_guides != expected_stories:
    ERRORS.append(f"Index des guides != backlog; manquants={sorted(expected_stories-actual_guides)}, supplémentaires={sorted(actual_guides-expected_stories)}.")

if ERRORS:
    print(f"ÉCHEC contrôle documentaire Phase 6 — {len(ERRORS)} problème(s)")
    for error in ERRORS:
        print(f"- {error}")
    raise SystemExit(1)

print("PASS contrôle documentaire Phase 6 — 66/66 AC exacts et uniques, 29/29 guides présents et structurés.")
print("Ce contrôle ne lance aucun test produit, ne vérifie pas la couverture réelle des assertions et ne constitue pas une acceptation.")

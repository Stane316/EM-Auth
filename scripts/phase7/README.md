# Phase 7 document build tools

The five `Docs/Product-Management/*.docx` core reading editions are reproducibly generated from their Markdown sources with `generate_word_docs.py`. The long general verification playbook also gets a DOCX edition under `Docs/Product-Management/` as a reading aid; the 29 per-story guides are short Markdown documents linked by stable `US-xxx` IDs.

## Rebuild

From the repository root, create a temporary environment, install the pinned generator dependency, build the individual guides and the acceptance register, then convert the Markdown sources:

```sh
python3 -m venv .venv-phase7
.venv-phase7/bin/pip install -r scripts/phase7/requirements.txt
python3 scripts/phase7/build_reference_docs.py
.venv-phase7/bin/python scripts/phase7/generate_word_docs.py
python3 scripts/phase7/check_phase7_docs.py
python3 scripts/phase7/check_control_matrices.py
```

The control-matrix check validates the documentary joins for coverage, historical reconciliation, implementation dependencies, per-AC verification, and the 91-row prompt-preparation inventory. It does not execute product tests, authorize prompts, or accept ACs.

The generated Word files are derived reading copies. Edit Markdown, rerun the generator and review both formats; never edit a `.docx` as a substitute for changing the Markdown source. The acceptance register and per-story guides derive from the canonical backlog, Phase 4 observation CSV and Phase 6 current status register. Generator output does not prove test execution or acceptance.

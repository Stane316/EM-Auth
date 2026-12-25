#!/usr/bin/env python3
"""Build the Phase 4 AC register from the canonical backlog and curated evidence mapping."""
import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BACKLOG = ROOT / 'Docs/Product-Management/PRODUCT_BACKLOG.md'
OUT = ROOT / 'Docs/Product-Management/PHASE_4_ACCEPTANCE_REGISTER.csv'
MATRIX = ROOT / 'Docs/Product-Management/PHASE_4_TRACEABILITY_MATRIX.md'

# REQ-13 -> (story suffix, AC suffixes), transcribed from the Phase 3 traceability map.
REQ_AC = {
    1:[('001',['01','02'])],2:[('002',['01','02'])],3:[('003',['01'])],4:[('003',['02'])],
    5:[('005',['01','02','03'])],6:[('004',['01','02'])],7:[('004',['02'])],
    8:[('010',['01','02','03'])],9:[('011',['01','02'])],10:[('012',['01','02'])],
    11:[('013',['01','02','03'])],12:[('014',['01','02','03'])],13:[('015',['01','02','03'])],
    14:[('007',['01'])],15:[('016',['01','02']),('002',['02'])],
    16:[('006',['01','02','03'])],17:[('007',['02','03'])],18:[('008',['01'])],
    19:[('008',['02','03'])],20:[('009',['01','02'])],21:[('019',['01','02'])],
    22:[('017',['01'])],23:[('017',['02'])],24:[('023',['01','02'])],
    25:[('024',['01','02'])],26:[('020',['01'])],27:[('020',['02'])],
    28:[('021',['01','02'])],29:[('022',['01','02'])],30:[('025',['01','02'])],
    31:[('026',['01','02'])],32:[('027',['01','02'])],33:[('028',['01','02'])],
    34:[('029',['01','02'])],35:[('018',['01','02'])],36:[('007',['02'])],
}
EPIC_RANGES = [(1,3,'EPIC-01'),(4,7,'EPIC-02'),(8,9,'EPIC-03'),(10,12,'EPIC-04'),
               (13,16,'EPIC-05'),(17,22,'EPIC-06'),(23,26,'EPIC-07'),(27,28,'EPIC-08'),(29,29,'EPIC-06')]

SPRINT = {
'001':'S01–S02 documentation only; no product AC completion identified.',
'002':'S01–S02 documentation; S06 synthetic order model.',
'003':'S01 identity qualification; S05 enrolment logic.', '004':'S04 lab login.',
'005':'S05 MFA/WebAuthn.', '006':'S04 OIDC BFF.', '007':'S04 synthetic resource; S06 regressions.',
'008':'S04 session/CSRF/logout.', '009':'S05 freshness/action logic.', '010':'S05 recovery model/HTTP role simulation.',
'011':'S05 credential retirement/local notification.', '012':'No executed implementation sprint identified.',
'013':'S06 suspension model.', '014':'S06 measurement model.', '015':'S06 role-withdrawal model.',
'016':'S01–S02 governance; S05 synthetic role fixtures.', '017':'S04 T09 was a real-flow check/skip; no product audit-log sprint.',
'018':'S02/S08 planning only; no incident exercise.', '019':'S04 injected IdP failure; S06 fail-closed model.',
'020':'S08 planned; no restore exercise.', '021':'S08/S11 planned; no support exercise.',
'022':'S02/S06 measurement model; no accepted SLO.', '023':'P03 documentary analysis only.',
'024':'S02/S09/S11 planned; no product workflow.', '025':'S05 French lab screens; accessibility work planned for S09.',
'026':'S05 shared-workstation model/tests; browser validation incomplete.',
'027':'S12 planned; no export/migration.', '028':'S11/S12 planned; TCO documents only.',
'029':'S03 bench/lockfiles; S07 planned for continuous maintenance.',
}
COMMITS = {
'001':'S01 refs reported: fe68e31, b0ed4bc, 3f49f9f, 0b5847c; not present as commit objects here.',
'002':'S01 0b5847c; S06 test-first 375e32e (reported, objects absent); current model-code SHA not identified.',
'003':'S01 3f49f9f; S05 2e64343 / 6a9f913 (reported, objects absent).',
'004':'S05 2e64343 / 6a9f913 (reported, objects absent).',
'005':'S05 2e64343 / 6a9f913 (reported, objects absent).',
'006':'S04 9968f3f / e055b02 / 6ba12dd (reported, objects absent).',
'007':'No rate-limit/alert commit identified.', '008':'S05 2e64343 / 6a9f913 (reported, objects absent).',
'009':'S05 2e64343 / 6a9f913 (reported, objects absent).', '010':'No emergency-access implementation commit identified.',
'011':'S06 tests 375e32e (reported); current model-code commit not identifiable in this clone.',
'012':'S06 tests 375e32e (reported); current model-code commit not identifiable in this clone.',
'013':'S06 tests 375e32e (reported); current model-code commit not identifiable in this clone.',
'014':'S04 9968f3f / 6ba12dd (reported, objects absent).',
'015':'S06 tests 375e32e (reported); current model-code commit not identifiable in this clone.',
'016':'S04 9968f3f / e055b02 / 6ba12dd (reported, objects absent).',
'017':'S04 6ba12dd (reported, object absent).', '018':'S04 6ba12dd (reported, object absent).',
'019':'S04 6ba12dd (reported, object absent).', '020':'S05 2e64343 / 6a9f913 (reported, objects absent).',
'021':'S04 6ba12dd; S06 tests 375e32e (reported, objects absent).',
'022':'No product audit-log implementation commit identified.', '023':'No protected audit-log implementation commit identified.',
'024':'P03 docs only; no application commit identified.', '025':'No request-workflow commit identified.',
'026':'No backup/restore exercise commit identified.', '027':'No restore-reconciliation commit identified.',
'028':'No support/exercise commit identified.', '029':'S06 tests 375e32e (reported); model-code SHA unavailable.',
'030':'S05 6a9f913 (reported, object absent).', '031':'S05 2e64343 / 6a9f913 (reported, objects absent).',
'032':'No export/migration commit identified.', '033':'No product TCO commit identified.',
'034':'S03 a67edb8 / 8168e9c / cb58e77 / 4f2783a (reported, objects absent).',
'035':'No incident-exercise commit identified.', '036':'S04 9968f3f / 6ba12dd (reported, objects absent).',
}
TESTS = {
'001':'No application test identified; T13-01 is documentary.', '002':'app/tests-s06/02-suspension.test.mjs (model/doubles).',
'003':'No identity-collision/source-of-truth test identified.', '004':'app/tests-s05/02-enrolement.test.mjs.',
'005':'app/tests-s05/03-action-sensible.test.mjs; 07-niveaux-preuve.test.mjs.',
'006':'app/tests/01-oidc-transaction.test.mjs; 02-token-validation.test.mjs; 06-real-integration.test.mjs.',
'007':'No rate-limit/alert test found; T13-07 is marked NON EXÉCUTÉ.',
'008':'app/tests-s05/04-recuperation.test.mjs; app/scripts/essais-s05-http.mjs.',
'009':'app/tests-s05/05-cycle-vie.test.mjs; HTTP role simulation.', '010':'No emergency-access test identified.',
'011':'app/tests-s06/02-suspension.test.mjs (model).',
'012':'app/tests-s06/03-retrait-droits.test.mjs; 05-rejeu-cibles.test.mjs; 06-mesure.test.mjs.',
'013':'app/tests-s06/03-retrait-droits.test.mjs.', '014':'app/tests/04-authz-dependency.test.mjs.',
'015':'S05 role fixtures/contracts; app/tests-s06/02-suspension.test.mjs.',
'016':'app/tests/01-oidc-transaction.test.mjs; 02-token-validation.test.mjs; 06-real-integration.test.mjs.',
'017':'app/tests/07-http-security-boundaries.test.mjs; current target inventory absent.',
'018':'app/tests/03-session-csrf.test.mjs; 07-http-security-boundaries.test.mjs.',
'019':'app/tests/03-session-csrf.test.mjs; S06 model regressions.',
'020':'app/tests-s06/06-mesure.test.mjs (model); real integration not run.',
'021':'S04 T08 injected failure; app/tests-s06/06-mesure.test.mjs model.',
'022':'S04 T09 in 06-real-integration.test.mjs is real/skip; no audit-trail test.',
'023':'No product audit-log ACL/integrity test identified.', '024':'P03 documents only; no client-data-flow test.',
'025':'No product request-workflow test identified.', '026':'No backup/restore test identified.',
'027':'No post-snapshot reconciliation test identified.', '028':'No support-rota/tabletop test identified.',
'029':'app/tests-s06/06-mesure.test.mjs (synthetic; no accepted threshold).',
'030':'S05 assistance logic; no keyboard/screen-reader audit identified.',
'031':'app/tests-s05/05-cycle-vie.test.mjs; browser/cache check absent.',
'032':'No export/migration test identified.', '033':'No TCO test using approved offers identified.',
'034':'bench/tests/*.test.mjs (infrastructure), not continuous dependency maintenance.',
'035':'No incident/notification exercise test identified.', '036':'app/tests/02-token-validation.test.mjs.',
}
COMPONENT = {
'001':'No qualified target inventory/component observed.', '002':'app/lib/lifecycle/order.mjs; suspension.mjs — synthetic model only.',
'003':'No verified identity-source matching component.', '004':'app/lib/mfa/enrolment.mjs; lab WebAuthn flow.',
'005':'app/lib/mfa/sensitive-action.mjs; webauthn-ceremony.mjs.',
'006':'app/server.mjs; app/lib/keycloak.mjs; app/lib/oidc.mjs.',
'007':'app/lib/authz.mjs; synthetic `/api/notes` route.',
'008':'app/lib/session.mjs; app/lib/csrf.mjs; server-side in-memory session.',
'009':'app/lib/mfa/sensitive-action.mjs; product policy unapproved.',
'010':'app/lib/mfa/recovery.mjs; roles/proof simulation.',
'011':'app/lib/mfa/lifecycle.mjs; factor-local retirement only.',
'012':'No emergency-access product component identified.',
'013':'app/lib/lifecycle/suspension.mjs; no IdP call.', '014':'app/lib/lifecycle/measure.mjs; no live target measurement.',
'015':'app/lib/lifecycle/withdrawal.mjs; no real resource observation.',
'016':'No product admin console/workflow; fixtures do not implement it.',
'017':'No audit-trail product component identified.', '018':'No protected audit-log component identified.',
'019':'Model fail-closed behavior only; no real outage.', '020':'No product backup/restore component/exercise.',
'021':'No support rota/channel implementation.', '022':'No agreed SLO/SLI threshold.',
'023':'P03 legal/processing documents; hypothetical flows only.', '024':'No product request-handling workflow.',
'025':'S05 lab pages have French text; no assistive audit.', '026':'S05 shared-workstation model; browser cache behavior not established.',
'027':'No product export/migration component.', '028':'TCO model documents only; no approved prices.',
'029':'Lockfiles, bench/compose, manual workflow; no continuous monitoring.',
'030':'French lab UI; no accessibility audit artifacts.', '031':'S05 shared-workstation model; browser cache behavior not established.',
'032':'No product export/migration component.', '033':'TCO model documents only; no approved prices.',
'034':'Lockfiles and bench infrastructure; no dependency surveillance workflow.',
'035':'No incident-management or notification component observed.', '036':'app/lib/keycloak.mjs token validation; API client coverage is not established.',
}
OBSERVED = {
'001':'No approved application/route inventory found.',
'002':'An S06 order model exists; test results are reported on doubles. No human approval workflow observed.',
'003':'No same-email/ambiguous-identity collision scenario found.',
'004':'S05 invitation/enrolment logic and one virtual-enrolment capture are reported; no real identity source.',
'005':'S05 logic results are historical reports; browser capture covers enrollment only, not every sensitive action.',
'006':'S04 reports describe a lab OIDC BFF and local/host tests; dates and old commits are not verifiable in this clone.',
'007':'No limit/throttle/alert result; T13-07 is unexecuted and policy parameters are absent.',
'008':'S05 logic/HTTP recovery results are reported; roles and independent proof are simulated.',
'009':'Factor retirement and local journal notification are simulated; no external notification or global revocation.',
'010':'No emergency-access test or implementation observed.',
'011':'Suspension model is present; later 71-test report is date-inconsistent and was not rerun here.',
'012':'Measurement helpers operate in memory; no real IdP/API timing or agreed threshold.',
'013':'Role-withdrawal model is present; no live resource effect measured.',
'014':'Synthetic `/api/notes` and resource guard exist; no client RP qualified.',
'015':'Role fixtures/order models exist; no real admin workflow or two-person approval.',
'016':'S04 OIDC flow and test reports are historical; no test rerun in current checkout.',
'017':'BFF-local route/header tests exist; no complete client route inventory.',
'018':'Local session/CSRF behavior exists; session store is in-memory and lab-scoped.',
'019':'Local logout exists; IdP/other RP sessions are not proven closed.',
'020':'Freshness logic is tested in S05 reports; target policy is not approved.',
'021':'Injected/model failure paths exist; no real outage was caused.',
'022':'S04-T09 is a real-flow test/skip; no product audit trail observed.',
'023':'No audit-log access/integrity mechanism identified.',
'024':'P03 registers/analyzes hypothetical flows; no client flow qualified.',
'025':'No request-management workflow delivered.',
'026':'No backup/restore isolation exercise observed.',
'027':'No post-snapshot revocation reconciliation observed.',
'028':'No support-relay exercise or owner confirmed.',
'029':'Measurement model preserves unknown; no business threshold or SLO agreed.',
'030':'French lab texts exist; keyboard/screen-reader/accessibility tests were not observed.',
'031':'S05 shared-device tests are model/HTTP evidence; browser cache/back navigation and other RP sessions remain unverified.',
'032':'No product export/migration operation observed.',
'033':'TCO model exists but has no approved comparable offers, prices or budget.',
'034':'Lockfiles and pinned bench inputs exist; no current audit or continuous dependency surveillance; CI is manual.',
'035':'No incident exercise or notification workflow observed.',
'036':'Token-validation implementation/tests exist; client API coverage not established.',
}
STATUS = {
'001':'NON VÉRIFIÉE','002':'PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE','003':'NON VÉRIFIÉE',
'004':'PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE','005':'PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE',
'006':'PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE','007':'NON EXÉCUTÉE / INCONNUE',
'008':'PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE','009':'PREUVE HISTORIQUE SIMULÉE — NON ACCEPTÉE',
'010':'NON VÉRIFIÉE','011':'PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE','012':'PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE',
'013':'PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE','014':'PREUVE HISTORIQUE LOCALE — NON ACCEPTÉE',
'015':'PREUVE PARTIELLE — NON ACCEPTÉE','016':'PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE',
'017':'PREUVE HISTORIQUE LOCALE — NON ACCEPTÉE','018':'PREUVE HISTORIQUE PARTIELLE — NON ACCEPTÉE',
'019':'PREUVE PARTIELLE — NON ACCEPTÉE','020':'PREUVE HISTORIQUE MODÈLE — NON ACCEPTÉE',
'021':'PREUVE MODÈLE — NON ACCEPTÉE','022':'TEST RÉEL BLOQUÉ / NON ACCEPTÉE','023':'NON VÉRIFIÉE',
'024':'PREUVE DOCUMENTAIRE — NON ACCEPTÉE','025':'NON VÉRIFIÉE','026':'NON VÉRIFIÉE',
'027':'NON VÉRIFIÉE','028':'NON VÉRIFIÉE','029':'INCONNUE — NON ACCEPTÉE',
'030':'PREUVE PARTIELLE — NON ACCEPTÉE','031':'PREUVE SIMULÉE — NON ACCEPTÉE',
'032':'NON VÉRIFIÉE','033':'PREUVE DOCUMENTAIRE — NON ACCEPTÉE','034':'PREUVE PARTIELLE — NON ACCEPTÉE',
'035':'NON VÉRIFIÉE','036':'PREUVE HISTORIQUE LOCALE — NON ACCEPTÉE',
}

text = BACKLOG.read_text(encoding='utf-8')
headings = list(re.finditer(r'^#### (US-(\d{3})) — (.+)$', text, re.M))
stories = {}
for ix, heading in enumerate(headings):
    end = headings[ix + 1].start() if ix + 1 < len(headings) else text.find('\n## 4.', heading.start())
    section = text[heading.start():end]
    acs = {}
    for match in re.finditer(r'^\s*- \*\*(AC-US\d{3}-\d{2})\*\* — (.+)$', section, re.M):
        acs[match.group(1)] = match.group(2).strip()
    stories[heading.group(1)] = {'name': heading.group(3), 'acs': acs}

ac_reqs = {}
for req, relations in REQ_AC.items():
    for suffix, nums in relations:
        for num in nums:
            ac_reqs.setdefault(f'AC-US{suffix}-{num}', []).append(req)

method = {
'001':'D — revue documentaire/inventaire; aucune cible approuvée.',
'002':'U — modèle d’ordre S06; approbation humaine O non démontrée.',
'003':'U — fixtures/enrôlement; source d’identité et collision non testées.',
'004':'U/H — tests OIDC BFF de labo; politique de profil absente.',
'005':'U/H/B — logique MFA/HTTP; navigateur réel requis pour la cérémonie complète.',
'006':'U/H/I — tests transactionnels; IdP réel historique non rejoué ici.',
'007':'U/H — API synthétique; RP client et routes directes non qualifiés.',
'008':'U/H — session et CSRF locale; pas de stockage partagé.',
'009':'U — modèle de fraîcheur S05; profil métier non approuvé.',
'010':'U/H/O — recovery et HTTP avec rôles fictifs; deux opérateurs non démontrés.',
'011':'U/H — retrait local et notification simulée.',
'012':'D — aucun accès d’urgence ni exercice observé.',
'013':'U/I — modèle S06; IdP réel non testé.',
'014':'U/I — mesure synthétique; aucune cible réelle mesurée.',
'015':'U — modèle de retrait de rôle; API réelle non testée.',
'016':'D/U — fixtures et règles de rôle; administration réelle absente.',
'017':'D — aucune preuve d’audit trail produit; S04-T09 réel est bloqué/skip.',
'018':'D — contrôle de journaux/integrité non livré.',
'019':'U — modèle fail-closed; aucune panne réelle provoquée.',
'020':'D — aucun exercice de sauvegarde/restauration.',
'021':'D/O — relais/table-top non exécuté.',
'022':'D/U — modèle de mesure; seuil métier inconnu.',
'023':'D — analyse documentaire P03; aucun flux client réel.',
'024':'D — workflow de demande absent.',
'025':'D/B — français dans le labo; pas d’audit assistif.',
'026':'U/H/B — modèles/HTTP; navigateur, cache et autres RP non validés.',
'027':'D — export et migration absents.',
'028':'D — TCO documentaire; offres et budget non approuvés.',
'029':'D/U — banc/lockfiles/test infrastructure; pas de veille CI complète.',
}

fields = ['AC_ID','Epic','User_Story','REQ_and_T13','Scenario','Verification_method','Test_references',
          'Expected_result','Observed_result','Implementation_component','Historical_sprint_mapping',
          'Commit_references_reported_not_verified','Branch_date_provenance','Evidence_paths',
          'Verification_date_if_known','Evidence_status','Acceptance_decision','Observations']
rows=[]
for story_id, data in stories.items():
    suffix=story_id[-3:]
    epic=next(name for lo,hi,name in EPIC_RANGES if lo <= int(suffix) <= hi)
    for ac_id, criterion in data['acs'].items():
        reqs=ac_reqs.get(ac_id,[])
        if not reqs:
            raise SystemExit(f'No REQ mapping for {ac_id}')
        req_t13=', '.join(f'REQ-13-{n:02d}/T13-{n:02d}' for n in sorted(set(reqs)))
        commits='; '.join(sorted(set(COMMITS[f'{n:03d}'] for n in reqs)))
        sprint=SPRINT[suffix]
        paths='; '.join(sorted(set(f'Blueprint/Documentation/04-PRODUCT-SPECIFICATION/REQUIREMENTS_TRACEABILITY.md (T13-{n:02d})' for n in reqs)))
        test_ref=TESTS[suffix]
        component='; '.join(sorted(set(COMPONENT[f'{n:03d}'] for n in reqs)))
        obs='; '.join(sorted(set(OBSERVED[f'{n:03d}'] for n in reqs)))
        status='; '.join(sorted(set(STATUS[f'{n:03d}'] for n in reqs)))
        if ac_id == 'AC-US003-01':
            obs='Aucune collision de source d’identité ou cas ambigu identifiés dans les tests S05; ce critère n’a pas de résultat observé.'
            status='NON VÉRIFIÉE'
        if ac_id == 'AC-US003-02':
            obs='Tests d’invitation/enrôlement S05 et capture virtuelle ENROL_OK/UV=true rapportés; pas d’intégration à une source d’identité réelle.'
        if ac_id == 'AC-US005-02':
            obs='La capture browser historique porte sur enrôlement; liaison de la preuve à une action sensible/session en browser n’est pas établie.'
            status='PREUVE BROWSER PARTIELLE / NIVEAU COMPLET BLOQUÉ — NON ACCEPTÉE'
        if ac_id == 'AC-US004-02' and 7 in reqs:
            obs='T13-07 (rate limit/alerte) non exécuté; seuil, fenêtre et résultat observé absents.'
            status='NON EXÉCUTÉE / INCONNUE'
        if ac_id in {'AC-US022-01','AC-US022-02'}:
            obs='Aucun seuil/SLI/SLO métier convenu; le modèle S06 conserve l’état INCONNU sans seuil.'
            status='INCONNUE — NON ACCEPTÉE'
        if ac_id in {'AC-US029-01','AC-US029-02'}:
            obs='Rejeu courant de bench/tests: 16 pass, 0 fail, 1 skip (Docker absent), 2026-11-03; cela ne teste pas le registre/advisory/veille de cette AC. Aucun audit npm exécuté.'
            status='PREUVE INFRASTRUCTURE SEULE — AC NON VÉRIFIÉE'
        rows.append({
            'AC_ID':ac_id,
            'Epic':epic,
            'User_Story':f'{story_id} — {data["name"]}',
            'REQ_and_T13':req_t13,
            'Scenario':criterion,
            'Verification_method':method[suffix],
            'Test_references':test_ref,
            'Expected_result':criterion,
            'Observed_result':obs,
            'Implementation_component':component,
            'Historical_sprint_mapping':sprint,
            'Commit_references_reported_not_verified':commits,
            'Branch_date_provenance':'SHA et dates mentionnés dans les rapports historiques (notamment 04–12 nov. 2026) non authentifiés par objets Git dans ce clone shallow; lien direct au présent AC non démontré.',
            'Evidence_paths':paths+'; '+test_ref+' (références de spécification/source, pas résultats d’exécution)',
            'Verification_date_if_known':'Revue documentaire du 2026-11-03 UTC; aucune vérification nouvelle par AC datée dans ce registre.',
            'Evidence_status':status,
            'Acceptance_decision':'NON ACCEPTÉE — aucune décision formelle individuelle observée.',
            'Observations':'Un test vert, un composant présent ou une preuve historique partielle ne vaut pas acceptation; voir PHASE_4_QUALITY_REVIEW.md.'
        })

expected=set()
for data in stories.values(): expected.update(data['acs'])
actual={row['AC_ID'] for row in rows}
if len(rows)!=66 or actual!=expected:
    raise SystemExit(f'AC mismatch: rows={len(rows)}, expected={len(expected)}, missing={sorted(expected-actual)}, extra={sorted(actual-expected)}')
with OUT.open('w',encoding='utf-8-sig',newline='') as stream:
    writer=csv.DictWriter(stream,fieldnames=fields,lineterminator='\n')
    writer.writeheader()
    writer.writerows(rows)

# Keep the explicit requirement-to-acceptance chain in sync with the AC register.
columns = [
    ('Exigence / T13', 'REQ_and_T13'), ('Epic', 'Epic'),
    ('User story', 'User_Story'), ('AC', 'AC_ID'),
    ('Cas de test / référence', 'Test_references'),
    ('Implémentation observée', 'Implementation_component'),
    ('Commit (référence rapportée, non vérifiée)', 'Commit_references_reported_not_verified'),
    ('Preuve / artefact référencé', 'Evidence_paths'),
    ('Décision d’acceptation', 'Acceptance_decision'),
]
def md_cell(value):
    return str(value).replace('|', r'\|').replace('\n', '<br>')
lines = [
    '# Phase 4 — Matrice de traçabilité exigences → acceptation', '',
    '**Date de revue documentaire :** 2026-11-03 UTC',
    '**Source de vérité des critères :** `PRODUCT_BACKLOG.md` (66 AC dans 29 stories).', '',
    '> Chaque ligne conserve les liens démontrables et expose les absences. Un chemin vers une spécification ou un fichier de test désigne un artefact/référence, pas un résultat d’exécution. Les SHA sont rapportés, non vérifiés dans ce clone shallow. Aucune ligne n’est une décision d’acceptation.', '',
    '| ' + ' | '.join(label for label, _ in columns) + ' |',
    '| ' + ' | '.join('---' for _ in columns) + ' |',
]
for row in rows:
    lines.append('| ' + ' | '.join(md_cell(row[key]) for _, key in columns) + ' |')
lines += ['', '## Lacunes transversales', '',
          '- Les T13 référencent les scénarios spécifiés; les tests source ne prouvent pas qu’ils ont été exécutés.',
          '- Les rapports historiques sont traités comme preuves historiques déclarées, avec leurs limites de datation/provenance; ils ne sont pas des vérifications nouvelles.',
          '- Un composant logique, une proximité thématique de sprint ou un commit ne vaut ni satisfaction de l’AC ni acceptation.',
          '- Les éléments de preuve directs absents, les cibles non qualifiées et les résultats inconnus restent explicitement non établis dans le registre.',
          '- Voir `PHASE_4_SPRINT_STORY_MAP.md` pour les objectifs/réalisations de chaque sprint et `PHASE_4_QUALITY_REVIEW.md` pour les contrôles de cohérence.']
MATRIX.write_text('\n'.join(lines) + '\n', encoding='utf-8')
print(f'Generated {OUT.relative_to(ROOT)}: {len(rows)} AC rows.')
print(f'Generated {MATRIX.relative_to(ROOT)}: {len(rows)} traceability rows.')

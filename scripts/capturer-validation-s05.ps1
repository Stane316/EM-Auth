# ============================================================================
# EM AUTH - Consolidation de la validation navigateur S05 (08-11-2026)
# ----------------------------------------------------------------------------
# Role   : produire UNE preuve .txt versionnable qui consolide la declaration
#          operateur du 08-11 : journal local + rejeu des suites S04/S05.
#          Ne rejoue PAS la ceremonie WebAuthn (navigateur requis).
# Usage  : powershell -ExecutionPolicy Bypass -File .\scripts\capturer-validation-s05.ps1
#          Option : ajouter -AvecHttp pour rejouer aussi les 10 essais HTTP
#          (le BFF doit alors tourner sur http://localhost:3000).
# Effet  : LECTURE SEULE hors execution des tests. Un seul fichier .txt ecrit.
#          Aucune suppression, aucun -v, aucun secret collecte.
# Compat : Windows PowerShell 5.1 et PowerShell 7+. ASCII pur.
# ============================================================================
param([switch]$AvecHttp)

$ErrorActionPreference = 'Continue'
$depot = Split-Path -Parent $PSScriptRoot
$horodatage = (Get-Date).ToUniversalTime().ToString('yyyyMMdd-HHmmss')
$sortie = Join-Path $depot "EM-AUTH-S05-VALIDATION-$horodatage.txt"

function Ecrire([string]$texte) {
    $texte | Out-File -FilePath $sortie -Encoding utf8 -Append
}

function Section([string]$titre) {
    Ecrire ''
    Ecrire ('=== ' + $titre + ' ===')
}

# --- En-tete -----------------------------------------------------------------
"EM AUTH - CONSOLIDATION VALIDATION S05" | Out-File -FilePath $sortie -Encoding utf8
Ecrire ("Date de capture (UTC) : " + (Get-Date).ToUniversalTime().ToString('s') + 'Z')
Ecrire ("Depot                 : " + $depot)
Ecrire ("Objet                 : consolide la declaration operateur du 08-11-2026")
Ecrire ("Niveau                : P1 logique + P2 HTTP archives ; P3 navigateur DECLARE, non rejoue ici")

Section 'ENVIRONNEMENT'
try { Ecrire ("Node       : " + (& node --version 2>&1)) } catch { Ecrire "Node       : ABSENT" }
try { Ecrire ("Plateforme : " + [System.Environment]::OSVersion.VersionString) } catch { Ecrire "Plateforme : inconnue" }
Push-Location $depot
try { Ecrire ("Git HEAD   : " + (& git rev-parse --short HEAD 2>&1)) } catch { Ecrire "Git HEAD   : inconnu" }
try { Ecrire ("Branche    : " + (& git rev-parse --abbrev-ref HEAD 2>&1)) } catch { Ecrire "Branche    : inconnue" }
Pop-Location

# --- Journal local -----------------------------------------------------------
Section 'JOURNAL LOCAL FICTIF (trace objective de la session navigateur)'
$journal = Join-Path $depot 'app\lab-journal-s05.log'
if (Test-Path $journal) {
    $info = Get-Item $journal
    Ecrire ("Fichier        : app/lab-journal-s05.log")
    Ecrire ("Taille         : " + $info.Length + " octets")
    Ecrire ("Derniere ecriture (UTC) : " + $info.LastWriteTimeUtc.ToString('s') + 'Z')
    Ecrire '--- 40 dernieres lignes ---'
    Get-Content $journal -Encoding UTF8 -Tail 40 | ForEach-Object { Ecrire $_ }
    Ecrire '--- fin des lignes ---'
    $lignes = (Get-Content $journal -Encoding UTF8 | Measure-Object -Line).Lines
    Ecrire ("Nombre total de lignes : " + $lignes)
} else {
    Ecrire "ABSENT : aucun journal local. La session navigateur n'a pas laisse de trace sur ce poste."
    Ecrire "Verdict de cette section : INCONNU (ne pas interpreter comme un echec)."
}

# --- Suites de tests ---------------------------------------------------------
$app = Join-Path $depot 'app'
if (-not (Test-Path (Join-Path $app 'node_modules'))) {
    Section 'DEPENDANCES'
    Ecrire "node_modules absent. Executer d'abord : cd app ; npm ci"
    Ecrire "Verdict suites : BLOCKED (environnement incomplet, pas un echec fonctionnel)."
} else {
    foreach ($suite in @(@{ nom = 'S04'; glob = 'tests/*.test.mjs' },
                         @{ nom = 'S05'; glob = 'tests-s05/*.test.mjs' })) {
        Section ('SUITE ' + $suite.nom + ' - rejeu des memes assertions')
        Push-Location $app
        # Le rapport TAP ci-dessous est analyse par les expressions ^# pass/fail/skipped/tests.
        $brut = & node --test --test-reporter=tap $suite.glob 2>&1
        Pop-Location
        $brut | ForEach-Object { Ecrire ([string]$_) }
        $txt = ($brut | Out-String)
        $p = [regex]::Match($txt, '(?m)^# pass (\d+)')
        $f = [regex]::Match($txt, '(?m)^# fail (\d+)')
        $s = [regex]::Match($txt, '(?m)^# skipped (\d+)')
        $t = [regex]::Match($txt, '(?m)^# tests (\d+)')
        if ($t.Success) {
            Ecrire ("COMPTEURS " + $suite.nom + " : tests " + $t.Groups[1].Value +
                    " / pass " + $p.Groups[1].Value +
                    " / fail " + $f.Groups[1].Value +
                    " / skipped " + $s.Groups[1].Value)
            if ([int]$f.Groups[1].Value -eq 0) {
                Ecrire ("VERDICT " + $suite.nom + " : VERT - aucun echec, refus surs non affaiblis")
            } else {
                Ecrire ("VERDICT " + $suite.nom + " : ECHEC(S) PRESENT(S) - transmettre la sortie, ne pas corriger les assertions")
            }
        } else {
            Ecrire ("VERDICT " + $suite.nom + " : BLOCKED - compteurs absents, sortie non exploitable")
        }
        Ecrire "Attendu sur la consolidation actuelle : S04 = 26 tests / 24 pass / 0 fail / 2 skipped (Docker absent)"
        Ecrire "Attendu sur la consolidation actuelle : S05 = 51 tests / 45 pass / 0 fail / 6 skipped (niveaux reels non executes)"
    }
}

# --- Essais HTTP optionnels --------------------------------------------------
Section 'ESSAIS HTTP REELS (optionnel)'
if ($AvecHttp) {
    $script = Join-Path $app 'scripts\essais-s05-http.mjs'
    if (-not (Test-Path $script)) {
        Ecrire "Script absent : BLOCKED."
    } else {
        Push-Location $app
        & node $script 2>&1 | ForEach-Object { Ecrire ([string]$_) }
        Pop-Location
        Ecrire "Attendu : 10/10 conformes. Si le BFF est arrete : BLOCKED, pas un echec."
    }
} else {
    Ecrire "Non demandes (ajouter -AvecHttp avec le BFF demarre). Aucune action effectuee."
}

# --- Controle de secrets -----------------------------------------------------
Section 'CONTROLE DE SECRETS SUR LA PREUVE PRODUITE'
$contenu = Get-Content $sortie -Encoding UTF8 -Raw
$motifs = @('password\s*=', 'passwd\s*=', 'secret\s*=', 'api[_-]?key', 'BEGIN [A-Z ]*PRIVATE KEY',
            'Bearer\s+[A-Za-z0-9\-_\.]{20,}', 'eyJ[A-Za-z0-9\-_]{10,}', '://[^/\s]*:[^/\s]*@')
$trouves = @()
foreach ($m in $motifs) {
    if ($contenu -match $m) { $trouves += $m }
}
if ($trouves.Count -eq 0) {
    Ecrire "AUCUN motif de secret detecte. Preuve transmissible."
} else {
    Ecrire ("ALERTE : motifs suspects -> " + ($trouves -join ', '))
    Ecrire "NE PAS transmettre ce fichier en l'etat. Signaler a l'agent pour expurgation."
}

# --- Synthese ---------------------------------------------------------------
Section 'SYNTHESE'
Ecrire "Cette preuve consolide : journal local + rejeu des suites (et HTTP si demande)."
Ecrire "Elle NE prouve PAS : la ceremonie WebAuthn en navigateur, un authentificateur physique,"
Ecrire "la separation humaine de deux personnes, l'accessibilite, ni aucune conformite."
Ecrire "Les 6 points non renseignes restent a confirmer : voir S05-6 section 4."
Ecrire ("Fichier a transmettre : " + (Split-Path -Leaf $sortie))

Write-Host ''
Write-Host ("Preuve ecrite : " + $sortie)
Write-Host "Ouvrir et transmettre ce fichier .txt."

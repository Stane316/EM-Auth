# ============================================================================
# EM AUTH - Resolution des digests d'images du banc (S03.2 prepare, S03.4 execute)
# ----------------------------------------------------------------------------
# ROLE   : resoudre et consigner le digest (sha256) des images du banc, pour
#          figer une reference reproductible (image + tag + digest + date).
# ATTENTION : ce script interroge le registre (inspection de manifeste).
#          Il NE DOIT ETRE EXECUTE QU'AVEC LE MANDAT S03.4 (autorisation de
#          telechargement/registre). Il n'est PAS lance en S03.2 (documentaire).
#          Par defaut il inspecte le manifeste SANS tirer les couches de l'image.
# USAGE  : powershell -ExecutionPolicy Bypass -File .\scripts\resoudre-digests.ps1
#          -> produit EM-AUTH-DIGESTS-<date>.txt a renvoyer a l'agent.
# COMPAT : Windows PowerShell 5.1 et 7+. ASCII pur. Necessite Docker Desktop demarre.
# ============================================================================
$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = [System.Text.Encoding]::UTF8
$lines = New-Object System.Collections.Generic.List[string]
function Add-Line([string]$s) { $lines.Add($s) }
function Add-Section([string]$t) { Add-Line ''; Add-Line ('='*70); Add-Line $t; Add-Line ('='*70) }

# Images du banc (tags exacts valides en S03.2 ; pas de tag flottant latest).
$images = @(
    'quay.io/keycloak/keycloak:26.8.1',
    'postgres:18.6'
)

$now = Get-Date
Add-Line 'EM AUTH - DIGESTS DES IMAGES DU BANC'
Add-Line ('Genere le : ' + $now.ToString('yyyy-MM-dd HH:mm:ss zzz'))
Add-Line 'Schema    : em-auth-digests-v1'
Add-Line 'RAPPEL    : execution reservee au mandat S03.4 (registre autorise).'

# Verifier que Docker est operationnel
Add-Section 'VERIFICATION DOCKER'
$dockerOk = $false
try {
    $dv = & docker version --format '{{.Server.Version}}' 2>$null
    if ($LASTEXITCODE -eq 0 -and $dv) { Add-Line ('Docker Server : ' + $dv); $dockerOk = $true }
    else { Add-Line 'Docker non operationnel (moteur non demarre ?).' }
} catch { Add-Line ('Docker indisponible : ' + $_.Exception.Message) }

if (-not $dockerOk) {
    Add-Line ''
    Add-Line 'BLOQUE : Docker doit etre demarre pour resoudre les digests.'
    Add-Line 'Aucun digest resolu. Demarrez Docker Desktop puis relancez (avec mandat).'
} else {
    Add-Section 'DIGESTS PAR IMAGE'
    foreach ($img in $images) {
        Add-Line ''
        Add-Line ('Image : ' + $img)
        $digest = $null
        # Methode 1 : buildx imagetools inspect (manifeste, sans tirer les couches)
        try {
            $out = & docker buildx imagetools inspect $img 2>&1 | Out-String
            if ($LASTEXITCODE -eq 0) {
                $m = [regex]::Match($out, 'Digest:\s*(sha256:[0-9a-f]{64})')
                if ($m.Success) { $digest = $m.Groups[1].Value }
            }
        } catch {}
        if ($digest) {
            Add-Line ('Digest  : ' + $digest)
            Add-Line 'Methode : buildx imagetools inspect (manifeste)'
        } else {
            Add-Line 'Digest  : INCONNU (buildx imagetools inspect a echoue)'
            Add-Line 'Note    : reessayer apres pull autorise, ou verifier la connexion registre.'
        }
        Add-Line ('Date    : ' + $now.ToString('yyyy-MM-dd HH:mm:ss'))
    }
}

# Synthese
Add-Section 'SYNTHESE POUR L AGENT'
Add-Line 'Consigner chaque digest resolu dans la preuve reproductible (image+tag+digest+date).'
Add-Line 'Un digest identifie des octets ; il ne prouve ni securite ni droits.'
Add-Line 'Si un digest reste INCONNU, ne pas pretendre une reference figee.'

# Ecriture .txt
$stamp = $now.ToString('yyyyMMdd-HHmmss')
$outPath = Join-Path (Get-Location) ('EM-AUTH-DIGESTS-' + $stamp + '.txt')
try {
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllLines($outPath, $lines, $utf8NoBom)
    Write-Host ''
    Write-Host ('Rapport ecrit : ' + $outPath)
    Write-Host 'Renvoyez ce fichier .txt a l agent pour analyse.'
} catch {
    Write-Host ('ERREUR ecriture : ' + $_.Exception.Message)
    $lines | ForEach-Object { Write-Host $_ }
}

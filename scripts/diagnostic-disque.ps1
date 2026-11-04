# ============================================================================
# EM AUTH - Diagnostic disque et memoire (directive no 5 / directive no 6)
# ----------------------------------------------------------------------------
# Role   : identifier ce qui consomme le disque et la RAM, en LECTURE SEULE.
#          Aucune suppression, aucune installation, aucune modification.
#          Un seul fichier .txt est ecrit.
# Usage  : powershell -ExecutionPolicy Bypass -File .\scripts\diagnostic-disque.ps1
#          Renvoyer a l'agent le fichier EM-AUTH-DISK-CHECK-*.txt produit.
# Compat : Windows PowerShell 5.1 et PowerShell 7+. ASCII pur (sans accent).
# ============================================================================

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = [System.Text.Encoding]::UTF8
$lines = New-Object System.Collections.Generic.List[string]

function Add-Line([string]$s) { $lines.Add($s) }
function Add-Section([string]$t) {
    Add-Line ''
    Add-Line ('=' * 70)
    Add-Line $t
    Add-Line ('=' * 70)
}

# Taille d'un dossier en GiB (lecture seule, tolerant aux erreurs d'acces).
function Get-FolderSizeGiB([string]$path) {
    if (-not (Test-Path $path)) { return $null }
    try {
        $bytes = (Get-ChildItem -LiteralPath $path -Recurse -Force -ErrorAction SilentlyContinue |
                  Measure-Object -Property Length -Sum -ErrorAction SilentlyContinue).Sum
        if ($null -eq $bytes) { return 0 }
        return [math]::Round($bytes / 1GB, 2)
    } catch { return $null }
}

$now = Get-Date
Add-Line 'EM AUTH - DIAGNOSTIC DISQUE ET MEMOIRE (lecture seule)'
Add-Line ('Genere le : ' + $now.ToString('yyyy-MM-dd HH:mm:ss zzz'))
Add-Line 'Schema    : em-auth-disk-check-v1'
Add-Line 'Objet     : localiser ce qui consomme disque/RAM avant de liberer de la place'
Add-Line 'Important : ce script ne SUPPRIME rien et ne MODIFIE rien.'

# --- Espace disque global -------------------------------------------------
Add-Section 'ESPACE DISQUE (tous les lecteurs fixes)'
try {
    $disks = Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"
    foreach ($d in $disks) {
        $totalGiB = [math]::Round($d.Size / 1GB, 2)
        $freeGiB  = [math]::Round($d.FreeSpace / 1GB, 2)
        $usedGiB  = [math]::Round(($d.Size - $d.FreeSpace) / 1GB, 2)
        Add-Line ($d.DeviceID + ' total ' + $totalGiB + ' GiB | utilise ' + $usedGiB + ' GiB | LIBRE ' + $freeGiB + ' GiB (' + $d.FileSystem + ')')
    }
    Add-Line 'Cible recommandee pour le banc : au moins 15 GiB libres sur C:.'
} catch { Add-Line ('ERREUR disque : ' + $_.Exception.Message) }

# --- Disques virtuels Docker / WSL (souvent les plus gros) ---------------
Add-Section 'DISQUES VIRTUELS DOCKER / WSL (.vhdx)'
$vhdxPaths = @(
    (Join-Path $env:LOCALAPPDATA 'Docker\wsl'),
    (Join-Path $env:LOCALAPPDATA 'Packages')
)
foreach ($root in $vhdxPaths) {
    if (Test-Path $root) {
        try {
            $files = Get-ChildItem -LiteralPath $root -Recurse -Force -Filter '*.vhdx' -ErrorAction SilentlyContinue
            foreach ($f in $files) {
                $sizeGiB = [math]::Round($f.Length / 1GB, 2)
                Add-Line ($sizeGiB.ToString() + ' GiB  ' + $f.FullName)
            }
        } catch { Add-Line ('Lecture limitee : ' + $_.Exception.Message) }
    }
}
Add-Line 'Note : ces .vhdx grossissent mais ne retrecissent pas seuls. Le guide explique comment les compacter APRES nettoyage.'

# --- Utilisation Docker (si le moteur tourne) ----------------------------
Add-Section 'UTILISATION DOCKER (si le moteur est demarre)'
$dockerCmd = Get-Command docker -ErrorAction SilentlyContinue
if ($dockerCmd) {
    try {
        $df = & docker system df 2>&1 | Out-String
        if ($LASTEXITCODE -eq 0) { Add-Line $df.Trim() } else { Add-Line 'Moteur Docker non demarre - ouvrir Docker Desktop puis relancer ce script.' }
    } catch { Add-Line 'Moteur Docker non joignable - ouvrir Docker Desktop puis relancer.' }
} else { Add-Line 'Docker CLI absent.' }

# --- Dossiers utilisateur souvent volumineux -----------------------------
Add-Section 'DOSSIERS UTILISATEUR (tailles, lecture seule)'
$folders = @{
    'Telechargements'   = (Join-Path $env:USERPROFILE 'Downloads')
    'Bureau'            = (Join-Path $env:USERPROFILE 'Desktop')
    'Documents'         = (Join-Path $env:USERPROFILE 'Documents')
    'Images'            = (Join-Path $env:USERPROFILE 'Pictures')
    'Videos'            = (Join-Path $env:USERPROFILE 'Videos')
    'Cache npm'         = (Join-Path $env:LOCALAPPDATA 'npm-cache')
    'Docker (local)'    = (Join-Path $env:LOCALAPPDATA 'Docker')
    'Temp utilisateur'  = $env:TEMP
}
foreach ($name in $folders.Keys) {
    $size = Get-FolderSizeGiB $folders[$name]
    if ($null -eq $size) { Add-Line ($name + ' : absent ou inaccessible') }
    else { Add-Line ($name + ' : ' + $size + ' GiB  (' + $folders[$name] + ')') }
}

# --- Corbeille -----------------------------------------------------------
Add-Section 'CORBEILLE'
try {
    $shell = New-Object -ComObject Shell.Application
    $recycle = $shell.NameSpace(0x0a)
    $items = $recycle.Items()
    Add-Line ('Elements dans la corbeille : ' + $items.Count)
    Add-Line 'Vider la corbeille peut liberer de la place (action manuelle, voir guide).'
} catch { Add-Line ('Lecture corbeille limitee : ' + $_.Exception.Message) }

# --- Processus les plus gourmands en RAM ---------------------------------
Add-Section 'PROCESSUS LES PLUS GOURMANDS EN RAM (top 15)'
try {
    $procs = Get-Process | Sort-Object -Property WorkingSet64 -Descending | Select-Object -First 15
    foreach ($p in $procs) {
        $ramMiB = [math]::Round($p.WorkingSet64 / 1MB, 0)
        Add-Line ($ramMiB.ToString() + ' MiB  ' + $p.ProcessName)
    }
    Add-Line 'Fermer les applications gourmandes non necessaires libere de la RAM (voir guide).'
} catch { Add-Line ('ERREUR processus : ' + $_.Exception.Message) }

# --- RAM disponible ------------------------------------------------------
Add-Section 'RAM DISPONIBLE (instantane)'
try {
    $os = Get-CimInstance Win32_OperatingSystem
    $freeGiB = [math]::Round($os.FreePhysicalMemory / 1MB, 2)
    Add-Line ('RAM disponible : ' + $freeGiB + ' GiB')
    Add-Line 'Repere : Keycloak + PostgreSQL demandent ~2 GiB libres + marge OS/build.'
} catch { Add-Line ('ERREUR RAM : ' + $_.Exception.Message) }

# --- Synthese ------------------------------------------------------------
Add-Section 'SYNTHESE POUR L AGENT'
Add-Line 'Comparer l espace libre a la cible de 15 GiB ; identifier les plus gros consommateurs.'
Add-Line 'Aucune suppression effectuee par ce script. Le nettoyage est propose dans le guide, sur accord.'

# --- Ecriture .txt -------------------------------------------------------
$stamp = $now.ToString('yyyyMMdd-HHmmss')
$outPath = Join-Path (Get-Location) ('EM-AUTH-DISK-CHECK-' + $stamp + '.txt')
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

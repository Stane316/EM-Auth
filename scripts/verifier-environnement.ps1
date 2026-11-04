# ============================================================================
# EM AUTH - Verification de l'environnement poste utilisateur (directive no 5)
# ----------------------------------------------------------------------------
# Role   : sonder le poste en LECTURE SEULE et produire un rapport .txt.
#          Aucune installation, aucune modification, aucune elevation,
#          aucun acces reseau applicatif. Un seul fichier .txt est ecrit.
# Usage  : ouvrir PowerShell dans le dossier du depot, puis taper :
#          powershell -ExecutionPolicy Bypass -File .\scripts\verifier-environnement.ps1
#          Renvoyer a l'agent le fichier EM-AUTH-ENV-CHECK-*.txt produit.
# Compat : Windows PowerShell 5.1 (Desktop) et PowerShell 7+.
# Note   : script en ASCII pur (aucun accent / tiret special) pour eviter tout
#          probleme d'encodage entre UTF-8 et Windows-1252 sur PowerShell 5.1.
# ============================================================================

$ErrorActionPreference = 'Continue'
# Ameliore la capture des sorties externes (docker/wsl peuvent emettre en UTF-16).
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = [System.Text.Encoding]::UTF8
$lines = New-Object System.Collections.Generic.List[string]

function Add-Line([string]$s) { $lines.Add($s) }
function Add-Section([string]$title) {
    Add-Line ''
    Add-Line ('=' * 70)
    Add-Line $title
    Add-Line ('=' * 70)
}

# Execute une commande externe si elle existe ; sinon signale ABSENT.
function Probe-Command([string]$label, [string]$exe, [string[]]$cmdArgs) {
    Add-Line ''
    Add-Line ('--- ' + $label + ' ---')
    $cmd = Get-Command $exe -ErrorAction SilentlyContinue
    if (-not $cmd) {
        Add-Line 'STATUT : ABSENT (commande introuvable dans le PATH)'
        return
    }
    Add-Line ('Chemin : ' + $cmd.Source)
    try {
        $out = & $exe @cmdArgs 2>&1 | Out-String
        Add-Line ('Sortie : ' + $out.Trim())
        Add-Line 'STATUT : PRESENT'
    } catch {
        Add-Line ('STATUT : ERREUR a l execution - ' + $_.Exception.Message)
    }
}

$now = Get-Date
Add-Line 'EM AUTH - RAPPORT DE VERIFICATION ENVIRONNEMENT (poste utilisateur)'
Add-Line ('Genere le : ' + $now.ToString('yyyy-MM-dd HH:mm:ss zzz'))
Add-Line 'Schema    : em-auth-env-check-v1 (lecture seule)'
Add-Line 'Objet     : combler les inconnues Docker / Node / Java / virtualisation'
Add-Line 'Confidentialite : aucun nom d utilisateur, serie, secret ou chemin personnel nomme.'

# --- Systeme --------------------------------------------------------------
Add-Section 'SYSTEME'
try {
    $os = Get-CimInstance Win32_OperatingSystem
    Add-Line ('OS        : ' + $os.Caption + ' (build ' + $os.BuildNumber + ')')
    Add-Line ('Architecture : ' + $os.OSArchitecture)
    $cs = Get-CimInstance Win32_ComputerSystem
    Add-Line ('Machine   : ' + $cs.Manufacturer + ' ' + $cs.Model)
    $cpu = Get-CimInstance Win32_Processor | Select-Object -First 1
    Add-Line ('CPU       : ' + $cpu.Name + ' (' + $cpu.NumberOfCores + ' coeurs / ' + $cpu.NumberOfLogicalProcessors + ' threads)')
    Add-Line ('Hyperviseur present (virtualisation active) : ' + $cs.HypervisorPresent)
    Add-Line ('Virtualisation firmware (BIOS) activee      : ' + $cpu.VirtualizationFirmwareEnabled)
} catch { Add-Line ('ERREUR systeme : ' + $_.Exception.Message) }

# --- Memoire --------------------------------------------------------------
Add-Section 'MEMOIRE'
try {
    $os = Get-CimInstance Win32_OperatingSystem
    $totalGiB = [math]::Round($os.TotalVisibleMemorySize / 1MB, 2)
    $freeGiB  = [math]::Round($os.FreePhysicalMemory / 1MB, 2)
    Add-Line ('RAM totale     : ' + $totalGiB + ' GiB')
    Add-Line ('RAM disponible : ' + $freeGiB + ' GiB  (instantane)')
    Add-Line 'Repere banc    : Keycloak + PostgreSQL demandent ~2 GiB libres + marge OS/build.'
} catch { Add-Line ('ERREUR memoire : ' + $_.Exception.Message) }

# --- Disque ---------------------------------------------------------------
Add-Section 'DISQUE'
try {
    $disks = Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"
    foreach ($d in $disks) {
        $totalGiB = [math]::Round($d.Size / 1GB, 2)
        $freeGiB  = [math]::Round($d.FreeSpace / 1GB, 2)
        Add-Line ($d.DeviceID + ' total ' + $totalGiB + ' GiB / libre ' + $freeGiB + ' GiB (' + $d.FileSystem + ')')
    }
} catch { Add-Line ('ERREUR disque : ' + $_.Exception.Message) }

# --- Docker (inconnue decisive) ------------------------------------------
Add-Section 'DOCKER (inconnue decisive pour le banc)'
Probe-Command 'Docker CLI' 'docker' @('--version')
Probe-Command 'Docker Compose v2' 'docker' @('compose','version')
Add-Line ''
Add-Line '--- Docker daemon (moteur) ---'
$dockerCmd = Get-Command docker -ErrorAction SilentlyContinue
if ($dockerCmd) {
    try {
        $srv = & docker version --format '{{.Server.Version}}' 2>&1 | Out-String
        if ($LASTEXITCODE -eq 0 -and $srv.Trim()) {
            Add-Line ('Serveur Docker : ' + $srv.Trim())
            Add-Line 'STATUT : moteur Docker OPERATIONNEL'
        } else {
            Add-Line ('Reponse : ' + $srv.Trim())
            Add-Line 'STATUT : CLI present mais moteur NON demarre (ouvrir Docker Desktop)'
        }
    } catch { Add-Line ('STATUT : moteur NON joignable - ' + $_.Exception.Message) }
} else {
    Add-Line 'STATUT : ABSENT (pas de CLI Docker)'
}

# --- Node.js / npm (inconnue decisive) -----------------------------------
Add-Section 'NODE.JS / NPM (inconnue decisive pour le BFF)'
Probe-Command 'Node.js' 'node' @('--version')
Probe-Command 'npm' 'npm' @('--version')

# --- Java (non requis si Keycloak en conteneur) --------------------------
Add-Section 'JAVA (non requis si Keycloak en conteneur)'
Probe-Command 'Java' 'java' @('-version')

# --- WSL / virtualisation (prerequis Docker Desktop sur Windows) ---------
Add-Section 'WSL / VIRTUALISATION (prerequis Docker Desktop)'
Probe-Command 'WSL statut' 'wsl' @('--status')
Probe-Command 'WSL distributions' 'wsl' @('-l','-v')
Add-Line ''
Add-Line '--- Fonctionnalites Windows (lecture) ---'
try {
    $features = @('Microsoft-Windows-Subsystem-Linux','VirtualMachinePlatform','Microsoft-Hyper-V-All')
    foreach ($f in $features) {
        $st = Get-WindowsOptionalFeature -Online -FeatureName $f -ErrorAction SilentlyContinue
        if ($st) { Add-Line ($f + ' : ' + $st.State) } else { Add-Line ($f + ' : non renseigne (lecture sans elevation peut etre limitee)') }
    }
} catch { Add-Line ('Lecture fonctionnalites limitee (sans elevation) : ' + $_.Exception.Message) }

# --- Outils deja connus (reconfirmation) ---------------------------------
Add-Section 'OUTILS DEJA CONNUS (reconfirmation)'
Probe-Command 'Git' 'git' @('--version')
Probe-Command 'Python (lanceur py)' 'py' @('-0p')
Add-Line ''
Add-Line ('PowerShell : ' + $PSVersionTable.PSVersion.ToString() + ' (' + $PSVersionTable.PSEdition + ')')

# --- Synthese lisible -----------------------------------------------------
Add-Section 'SYNTHESE POUR L AGENT'
Add-Line 'Inconnues a combler en priorite : Docker (CLI+moteur), Node.js, npm, virtualisation/WSL.'
Add-Line 'Java n est pas requis si Keycloak tourne en conteneur (Java embarque dans l image).'
Add-Line 'RAM disponible et disque libre : a comparer aux reperes du banc (~2 GiB RAM + images).'
Add-Line 'Ce rapport est en lecture seule : il n a rien installe ni modifie.'

# --- Ecriture du fichier .txt (UTF-8 propre, sans BOM) --------------------
$stamp = $now.ToString('yyyyMMdd-HHmmss')
$filename = 'EM-AUTH-ENV-CHECK-' + $stamp + '.txt'
$outPath = Join-Path (Get-Location) $filename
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

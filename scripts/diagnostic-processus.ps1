# ============================================================================
# EM AUTH - Diagnostic des processus / RAM (directive no 5 / no 6)
# ----------------------------------------------------------------------------
# Role   : lister les processus avec leur RAM et les classer par categorie :
#            SYSTEME  = processus Windows, NE JAMAIS fermer
#            DEV      = utiles pour le banc (Docker/WSL/Node/VS Code), a garder
#            USER-APP = applications utilisateur, FERMABLES sans risque
#            AUTRE    = a examiner au cas par cas
#          Par defaut : LECTURE SEULE (n ferme rien).
#          Option -CloseUserApps : ferme UNIQUEMENT les USER-APP, apres confirmation.
# Usage  : powershell -ExecutionPolicy Bypass -File .\scripts\diagnostic-processus.ps1
#          (lecture seule) -> renvoyer le fichier EM-AUTH-PROC-CHECK-*.txt
#          powershell ... -File .\scripts\diagnostic-processus.ps1 -CloseUserApps
#          (ferme les apps utilisateur listees, apres confirmation explicite)
# Compat : Windows PowerShell 5.1 et 7+. ASCII pur.
# ============================================================================
param([switch]$CloseUserApps)

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = [System.Text.Encoding]::UTF8
$lines = New-Object System.Collections.Generic.List[string]
function Add-Line([string]$s) { $lines.Add($s) }
function Add-Section([string]$t) { Add-Line ''; Add-Line ('='*70); Add-Line $t; Add-Line ('='*70) }

# Processus SYSTEME a ne JAMAIS fermer (liste de securite).
$systemNames = @('System','Idle','Registry','smss','csrss','wininit','winlogon','services',
 'lsass','svchost','dwm','explorer','conhost','RuntimeBroker','SearchHost','SearchIndexer',
 'StartMenuExperienceHost','ShellExperienceHost','TextInputHost','ctfmon','fontdrvhost',
 'spoolsv','WmiPrvSE','WmiApSrv','dllhost','taskhostw','sihost','SecurityHealthService',
 'SecurityHealthSystray','MsMpEng','NisSrv','audiodg','LsaIso','Memory Compression',
 'SystemSettings','ApplicationFrameHost','WindowsTerminal','ServiceShell','smartscreen')

# Processus DEV a garder pour le banc.
$devNames = @('docker','Docker Desktop','com.docker.backend','com.docker.build','vmmemWSL','vmmem',
 'wslservice','node','Code','git','powershell','pwsh','bash','wsl','dockerd','containerd',
 'com.docker.diagnose','com.docker.dev')

# Applications utilisateur fermables sans risque (liste blanche).
$userAppNames = @('brave','chrome','firefox','msedge','opera','spotify','discord','slack',
 'teams','onedrive','dropbox','skype','whatsapp','telegram','zoom','vlc','winword','excel',
 'powerpnt','outlook','notepad','notepad++','winrar','7zFM','steam','epicgameslauncher')

function Get-Category([string]$name) {
    if ($systemNames -contains $name) { return 'SYSTEME' }
    if ($devNames -contains $name) { return 'DEV' }
    if ($userAppNames -contains $name) { return 'USER-APP' }
    return 'AUTRE'
}

$now = Get-Date
Add-Line 'EM AUTH - DIAGNOSTIC PROCESSUS / RAM'
Add-Line ('Genere le : ' + $now.ToString('yyyy-MM-dd HH:mm:ss zzz'))
Add-Line 'Schema    : em-auth-proc-check-v1'
if ($CloseUserApps) { Add-Line 'MODE      : fermeture des USER-APP (sur confirmation)' } else { Add-Line 'MODE      : LECTURE SEULE (ne ferme rien)' }

# RAM disponible
Add-Section 'RAM DISPONIBLE'
try {
    $os = Get-CimInstance Win32_OperatingSystem
    Add-Line ('RAM disponible : ' + [math]::Round($os.FreePhysicalMemory/1MB,2) + ' GiB')
} catch { Add-Line ('ERREUR : ' + $_.Exception.Message) }

# Liste des processus par categorie
Add-Section 'PROCESSUS PAR CATEGORIE (RAM en MiB)'
$procs = Get-Process | Sort-Object -Property WorkingSet64 -Descending
$byCat = @{ 'SYSTEME'=@(); 'DEV'=@(); 'USER-APP'=@(); 'AUTRE'=@() }
foreach ($p in $procs) {
    $cat = Get-Category $p.ProcessName
    $ram = [math]::Round($p.WorkingSet64/1MB,0)
    $byCat[$cat] += ('{0,6} MiB  {1}' -f $ram, $p.ProcessName)
}
foreach ($cat in @('USER-APP','DEV','SYSTEME','AUTRE')) {
    Add-Line ''
    Add-Line ('--- ' + $cat + ' ---')
    if ($cat -eq 'USER-APP') { Add-Line '(fermables sans risque pour liberer de la RAM)' }
    if ($cat -eq 'DEV') { Add-Line '(a garder pour le banc EM Auth)' }
    if ($cat -eq 'SYSTEME') { Add-Line '(NE JAMAIS FERMER - processus Windows)' }
    if ($cat -eq 'AUTRE') { Add-Line '(a examiner au cas par cas ; ne pas fermer sans avis)' }
    foreach ($entry in $byCat[$cat]) { Add-Line $entry }
}

# Option de fermeture (uniquement USER-APP, sur confirmation)
if ($CloseUserApps) {
    Add-Section 'FERMETURE DES USER-APP (sur confirmation)'
    $targets = $procs | Where-Object { (Get-Category $_.ProcessName) -eq 'USER-APP' }
    if (-not $targets) { Add-Line 'Aucune application utilisateur a fermer.' }
    else {
        Add-Line 'Applications qui vont etre fermees :'
        foreach ($t in $targets) { Add-Line ('  ' + $t.ProcessName) }
        Add-Line ''
        Add-Line 'ATTENTION : fermez d abord vos travaux non sauvegardes dans ces apps.'
        $rep = Read-Host 'Confirmer la fermeture de ces applications ? (oui/NON)'
        if ($rep -eq 'oui') {
            foreach ($t in $targets) {
                try { Stop-Process -Id $t.Id -Force -ErrorAction Stop; Add-Line ('Ferme : ' + $t.ProcessName) }
                catch { Add-Line ('Echec fermeture ' + $t.ProcessName + ' : ' + $_.Exception.Message) }
            }
        } else { Add-Line 'Fermeture annulee (aucune modification).' }
    }
}

# Synthese
Add-Section 'SYNTHESE POUR L AGENT'
Add-Line 'RAM deja suffisante (5,94 Go au round 3) : la fermeture d apps est OPTIONNELLE.'
Add-Line 'Ne jamais fermer les processus SYSTEME. Garder les processus DEV pour le banc.'

# Ecriture .txt
$stamp = $now.ToString('yyyyMMdd-HHmmss')
$outPath = Join-Path (Get-Location) ('EM-AUTH-PROC-CHECK-' + $stamp + '.txt')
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

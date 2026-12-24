[CmdletBinding()]
param(
    [string]$OutputPath
)

# Collecte locale, en lecture seule : aucune installation, aucun setup, aucun service demarre.
# Compatible PowerShell 5.1 / 7. Les suites sont executees sous app/ et les resultats
# sont reduits a un rapport texte; les details de tests ne sont gardes qu'en cas d'echec.
$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$appPath = Join-Path $repoRoot 'app'
$packagePath = Join-Path $appPath 'package.json'
if (-not (Test-Path -LiteralPath $packagePath -PathType Leaf)) {
    throw 'Le fichier app/package.json est absent; collecte annulee sans modification.'
}

if ([string]::IsNullOrWhiteSpace($OutputPath)) {
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $OutputPath = Join-Path $repoRoot "EM-AUTH-PHASE3-LOCAL-TESTS-$stamp.txt"
} else {
    $OutputPath = [System.IO.Path]::GetFullPath($OutputPath)
}
if (Test-Path -LiteralPath $OutputPath) {
    throw 'Le fichier de sortie existe deja; choisir un autre chemin pour ne rien ecraser.'
}

$npmCommand = Get-Command 'npm.cmd' -ErrorAction SilentlyContinue
if ($null -eq $npmCommand) {
    $npmCommand = Get-Command 'npm' -ErrorAction SilentlyContinue
}
$npmExecutable = $null
$npmVersion = 'NOT INSTALLED'
if ($null -ne $npmCommand) {
    $npmExecutable = if (-not [string]::IsNullOrWhiteSpace($npmCommand.Source)) { $npmCommand.Source } else { $npmCommand.Name }
    $npmVersion = (& $npmExecutable --version 2>$null | Select-Object -First 1)
}
$nodeCommand = Get-Command 'node' -ErrorAction SilentlyContinue
$gitCommand = Get-Command 'git' -ErrorAction SilentlyContinue

$report = New-Object 'System.Collections.Generic.List[string]'
$report.Add('EM AUTH - COLLECTE DES SUITES LOCALES PHASE 3')
$report.Add(('Horodatage local ISO-8601: {0}' -f (Get-Date -Format 'o')))
$branchName = 'UNAVAILABLE'
$commitId = 'UNAVAILABLE'
if ($null -ne $gitCommand) {
    $branchName = (& $gitCommand.Source -C $repoRoot branch --show-current 2>$null | Select-Object -First 1)
    $commitId = (& $gitCommand.Source -C $repoRoot rev-parse --short HEAD 2>$null | Select-Object -First 1)
}
$nodeVersion = 'NOT INSTALLED'
if ($null -ne $nodeCommand) { $nodeVersion = (& $nodeCommand.Source --version 2>$null | Select-Object -First 1) }
$report.Add(('Branche: {0}' -f $branchName))
$report.Add(('Commit: {0}' -f $commitId))
$report.Add(('Node: {0}' -f $nodeVersion))
$report.Add(('npm: {0}' -f $npmVersion))
$report.Add(('Dependances deja installees: {0}' -f (Test-Path -LiteralPath (Join-Path $appPath 'node_modules') -PathType Container)))
$report.Add('Portee: tests Node locaux existants seulement; aucun IdP/API client reel, navigateur, Docker, setup ou panne.')
$report.Add('Les skips restent des cas non executes/bloques; aucun resultat n accepte une story automatiquement.')
$report.Add('')

function Protect-OutputText {
    param([string]$Text)
    $safe = $Text
    $safe = [regex]::Replace($safe, '\x1B\[[0-?]*[ -/]*[@-~]', '')
    $safe = [regex]::Replace($safe, '(?i)(authorization\s*:\s*bearer\s+)[^\s,;]+', '$1[EXPURGE]')
    $safe = [regex]::Replace($safe, '(?i)("(?:client_secret|password|refresh_token|access_token|id_token|cookie)"\s*:\s*")[^"]*(")', '$1[EXPURGE]$2')
    $safe = [regex]::Replace($safe, '(?i)(\b(?:client_secret|password|refresh_token|access_token|id_token|cookie)\b\s*[=:]\s*)[^\s,;]+', '$1[EXPURGE]')
    $safe = [regex]::Replace($safe, '\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b', '[JWT EXPURGE]')
    return $safe
}

$failedCommands = 0
$testCommands = @(
    @{ Label = 'S04 / npm test'; Args = @('test') },
    @{ Label = 'S05 / npm run test:s05'; Args = @('run', 'test:s05') },
    @{ Label = 'S06 / npm run test:s06'; Args = @('run', 'test:s06') },
    @{ Label = 'Agrege / npm run test:all'; Args = @('run', 'test:all') }
)

foreach ($test in $testCommands) {
    $report.Add(('===== {0} =====' -f $test.Label))
    $report.Add(('Commande: npm {0}' -f ($test.Args -join ' ')))
    $rawLines = @()
    $exitCode = 9009
    Push-Location $appPath
    try {
        $argumentList = @($test.Args)
        $rawLines = @(& $npmExecutable @argumentList 2>&1 | ForEach-Object { [string]$_ })
        $exitCode = $LASTEXITCODE
    } catch {
        $rawLines = @('Processus impossible a lancer; verifier localement la presence de Node/npm et app/node_modules.')
        $exitCode = 9009
    } finally {
        Pop-Location
    }
    $report.Add(('Code de sortie: {0}' -f $exitCode))
    if ($exitCode -ne 0) { $failedCommands++ }

    $safeLines = @($rawLines | ForEach-Object { Protect-OutputText ([string]$_) })
    if ($exitCode -eq 0) {
        $selected = @($safeLines | Where-Object {
            $_ -match '^\s*(ok|not ok)\s+\d+\b' -or
            $_ -match '^\s*#\s*(tests|pass|fail|cancelled|skipped|todo|duration_ms)\b' -or
            $_ -match '^\s*[^A-Za-z0-9#]*(tests|pass|fail|cancelled|skipped|todo|duration_ms)\b' -or
            $_ -match '#\s*SKIP\b'
        })
        foreach ($line in $selected) { $report.Add($line) }
        if ($selected.Count -eq 0) {
            $report.Add('Aucun resume TAP reconnu; extrait final expurge pour diagnostiquer le format de sortie:')
            $fallback = @($safeLines | Select-Object -Last 40)
            foreach ($line in $fallback) { $report.Add($line) }
        }
    } else {
        $report.Add('Extrait diagnostique final (80 lignes max, valeurs sensibles expurgees):')
        $tail = @($safeLines | Select-Object -Last 80)
        foreach ($line in $tail) { $report.Add($line) }
    }
    $report.Add('')
}

$report.Add(('Commandes en echec ou bloquees au lancement: {0} sur {1}' -f $failedCommands, $testCommands.Count))
$report.Add('Un code de sortie nul signifie seulement que la commande de test s est terminee; verifier les compteurs et les lignes SKIP.')
$report.Add('Ne pas joindre de .env, lab-secrets.json, HAR brut, cookie, jeton, capture admin ou donnee personnelle.')
$report | Out-File -LiteralPath $OutputPath -Encoding UTF8
Write-Host ('Rapport texte cree: {0}' -f $OutputPath)
Write-Host ('Commandes en echec/bloquees au lancement: {0}/{1}' -f $failedCommands, $testCommands.Count)

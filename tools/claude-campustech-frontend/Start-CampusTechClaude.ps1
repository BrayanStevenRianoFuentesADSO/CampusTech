[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'

$pluginRoot = (Resolve-Path -LiteralPath $PSScriptRoot).Path
$projectRoot = (Resolve-Path -LiteralPath (Join-Path $pluginRoot '..\..')).Path
$projectName = (Get-Item -LiteralPath $projectRoot).Name
$manifestPath = Join-Path $pluginRoot '.claude-plugin\plugin.json'

if ($projectName -ne 'CampusTech' -or -not (Test-Path -LiteralPath (Join-Path $projectRoot 'build.gradle')) -or -not (Test-Path -LiteralPath (Join-Path $projectRoot '.git'))) {
    throw 'Este lanzador debe ejecutarse desde el paquete ubicado en la raíz del proyecto CampusTech.'
}

if (-not (Test-Path -LiteralPath $manifestPath)) {
    throw "No se encontró el manifiesto del plugin: $manifestPath"
}

$claudeCandidates = @(Get-Command -Name 'claude' -CommandType Application -All -ErrorAction SilentlyContinue)
if ($claudeCandidates.Count -eq 0) {
    throw 'No se encontró Claude Code CLI. Instálalo e inicia sesión antes de usar este paquete.'
}

$claudePath = $null
foreach ($candidate in $claudeCandidates) {
    if (Test-Path -LiteralPath $candidate.Source -PathType Leaf) {
        $claudePath = $candidate.Source
        break
    }
}

if (-not $claudePath) {
    throw 'Se encontraron referencias a Claude Code, pero ninguna apunta a un archivo ejecutable disponible.'
}
$versionText = (& $claudePath --version | Out-String).Trim()
if ($LASTEXITCODE -ne 0) {
    throw 'No se pudo consultar la versión de Claude Code.'
}

$versionMatch = [regex]::Match($versionText, '(\d+\.\d+\.\d+)')
if (-not $versionMatch.Success) {
    throw "No se pudo interpretar la versión de Claude Code: $versionText"
}

$installedVersion = [version]::Parse($versionMatch.Groups[1].Value)
$requiredVersion = [version]'2.1.314'
if ($installedVersion -lt $requiredVersion) {
    throw "Se requiere Claude Code $requiredVersion o posterior para aplicar los límites de archivos. Versión encontrada: $installedVersion"
}

$sessionSettings = @{
    permissions = @{
        blockReadsOutsideWorkingDirectories = $true
        blockWritesOutsideWorkingDirectories = $true
        deny = @(
            'Edit(/src/**)',
            'Edit(/build.gradle)',
            'Edit(/settings.gradle)',
            'Edit(/gradle/**)',
            'Edit(/gradlew)',
            'Edit(/gradlew.bat)',
            'Edit(/.gitignore)',
            'Edit(/tools/claude-campustech-frontend/**)'
        )
    }
} | ConvertTo-Json -Depth 6 -Compress

Set-Location -LiteralPath $projectRoot
Write-Host 'Iniciando una sesión restringida de Claude Code en CampusTech.'
Write-Host 'Las skills se cargan solo en este chat y deben invocarse manualmente.'
Write-Host 'La terminal, los servidores y MCP están desactivados en esta sesión.'

& $claudePath --restricted --plugin-dir $pluginRoot --strict-mcp-config --settings $sessionSettings
exit $LASTEXITCODE


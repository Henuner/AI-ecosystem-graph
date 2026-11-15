param([int]$Port = 8000)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$pythonExe = Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
if (!(Test-Path -LiteralPath $pythonExe) -or !(Test-Path -LiteralPath 'frontend\dist\index.html')) {
    throw 'Run .\setup.ps1 first.'
}
if (!(Test-Path -LiteralPath 'data\app.db')) {
    & $pythonExe -m backend.aieco.cli init
    if ($LASTEXITCODE -ne 0) { throw 'Snapshot import failed.' }
}
$env:PYTHONUTF8 = '1'
Write-Output "AI ecosystem prototype: http://127.0.0.1:$Port (Ctrl+C to stop)"
& $pythonExe -m uvicorn backend.aieco.app:app --host 127.0.0.1 --port $Port

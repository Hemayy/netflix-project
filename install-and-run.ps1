# Refresh PATH so Node.js is found
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

$npmCmd = Get-Command npm -ErrorAction SilentlyContinue
if (-not $npmCmd) {
    $paths = @("$env:ProgramFiles\nodejs\npm.cmd", "${env:ProgramFiles(x86)}\nodejs\npm.cmd", "$env:APPDATA\npm\npm.cmd")
    foreach ($p in $paths) {
        if ($p -and (Test-Path $p)) { $env:Path = (Split-Path $p) + ";" + $env:Path; break }
    }
}

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "npm install failed. Check that Node.js is installed." -ForegroundColor Red
        exit 1
    }
}

Write-Host "Starting dev server..." -ForegroundColor Green
npm run dev

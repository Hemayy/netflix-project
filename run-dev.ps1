# Refresh PATH so Node.js is found (fixes "npm not recognized" after install)
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

# Try npm from PATH first
$npmCmd = Get-Command npm -ErrorAction SilentlyContinue
if ($npmCmd) {
    npm run dev
    exit $LASTEXITCODE
}

# Fallback: try common Node.js install locations
$nodePaths = @(
    "$env:ProgramFiles\nodejs\npm.cmd",
    "${env:ProgramFiles(x86)}\nodejs\npm.cmd",
    "$env:LOCALAPPDATA\Programs\node\npm.cmd",
    "$env:APPDATA\npm\npm.cmd"
)
foreach ($p in $nodePaths) {
    if ($p -and (Test-Path $p)) {
        & $p run dev
        exit $LASTEXITCODE
    }
}

Write-Host "Node.js not found. Install from https://nodejs.org (LTS), then run this script again." -ForegroundColor Red
exit 1

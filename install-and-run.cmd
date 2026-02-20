@echo off
REM Refresh PATH from registry so Node is found
for /f "tokens=2*" %%a in ('reg query "HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment" /v Path 2^>nul') do set "SYS_PATH=%%b"
for /f "tokens=2*" %%a in ('reg query "HKCU\Environment" /v Path 2^>nul') do set "USER_PATH=%%b"
set "PATH=%SYS_PATH%;%USER_PATH%"

where npm >nul 2>&1
if %ERRORLEVEL% neq 0 (
    set "NODE_PATH=%ProgramFiles%\nodejs"
    if exist "%NODE_PATH%\npm.cmd" set "PATH=%NODE_PATH%;%PATH%"
    if not exist "%ProgramFiles%\nodejs\npm.cmd" set "NODE_PATH=%APPDATA%\npm"
    if exist "%APPDATA%\npm\npm.cmd" set "PATH=%APPDATA%\npm;%PATH%"
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo npm install failed.
        pause
        exit /b 1
    )
)

echo Starting dev server...
call npm run dev
pause

@echo off
cd /d "%~dp0"

REM Refresh PATH so Node is found
for /f "tokens=2*" %%a in ('reg query "HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment" /v Path 2^>nul') do set "SYS_PATH=%%b"
for /f "tokens=2*" %%a in ('reg query "HKCU\Environment" /v Path 2^>nul') do set "USER_PATH=%%b"
set "PATH=%SYS_PATH%;%USER_PATH%"

where npm >nul 2>&1
if %ERRORLEVEL% neq 0 (
    set "PATH=%ProgramFiles%\nodejs;%PATH%"
    set "PATH=%APPDATA%\npm;%PATH%"
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 ( echo Failed. Pause & exit /b 1 )
)

echo.
echo Starting dev server... Open http://localhost:5173 in your browser.
echo.
call npm run dev
pause

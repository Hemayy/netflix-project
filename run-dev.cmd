@echo off
REM Refresh PATH from registry so Node is found after install
for /f "tokens=2*" %%a in ('reg query "HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment" /v Path 2^>nul') do set "SYS_PATH=%%b"
for /f "tokens=2*" %%a in ('reg query "HKCU\Environment" /v Path 2^>nul') do set "USER_PATH=%%b"
set "PATH=%SYS_PATH%;%USER_PATH%"

where npm >nul 2>&1
if %ERRORLEVEL% equ 0 goto run

set "NODE_PATH=%ProgramFiles%\nodejs\npm.cmd"
if exist "%NODE_PATH%" goto runnpm
set "NODE_PATH=%ProgramFiles(x86)%\nodejs\npm.cmd"
if exist "%NODE_PATH%" goto runnpm
set "NODE_PATH=%APPDATA%\npm\npm.cmd"
if exist "%NODE_PATH%" goto runnpm

echo Node.js not found. Install from https://nodejs.org (LTS), then run this again.
exit /b 1

:run
npm run dev
exit /b 0

:runnpm
call "%NODE_PATH%" run dev
exit /b 0

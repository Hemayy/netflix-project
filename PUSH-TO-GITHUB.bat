@echo off
cd /d "%~dp0"

echo ========================================
echo Pushing Netflix Project to GitHub
echo ========================================
echo.

REM Check if git is installed
where git >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: Git is not installed or not in PATH.
    echo Please install Git from https://git-scm.com/download/win
    echo After installing, close and reopen this window, then run this script again.
    pause
    exit /b 1
)

REM Initialize git if not already initialized
if not exist ".git" (
    echo Initializing git repository...
    git init
    echo.
)

REM Add remote (will update if exists)
echo Setting up remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/Hemayy/Netfixxx.git
echo Remote set to: https://github.com/Hemayy/Netfixxx.git
echo.

REM Add all files
echo Adding files...
git add .
echo.

REM Commit
echo Committing changes...
git commit -m "Initial commit: Netflix-style movie app with auth and OMDb integration" 2>nul
if %ERRORLEVEL% neq 0 (
    echo No changes to commit or commit failed.
    echo.
)

REM Check current branch
git branch -M main 2>nul

REM Push to GitHub
echo.
echo Pushing to GitHub...
echo You may be prompted for your GitHub username and password/token.
echo.
git push -u origin main

if %ERRORLEVEL% equ 0 (
    echo.
    echo ========================================
    echo SUCCESS! Code pushed to GitHub!
    echo Repository: https://github.com/Hemayy/Netfixxx
    echo ========================================
) else (
    echo.
    echo ========================================
    echo Push failed. Common issues:
    echo 1. Authentication required - use GitHub Personal Access Token
    echo 2. Repository doesn't exist - create it on GitHub first
    echo 3. Network issues
    echo.
    echo To push manually, run:
    echo   git push -u origin main
    echo ========================================
)

echo.
pause

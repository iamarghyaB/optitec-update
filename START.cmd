@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 (
    echo Node.js is required to serve the offline copy.
    pause
    exit /b 1
)
node.exe "%~dp0serve.cjs" --open
if errorlevel 1 pause

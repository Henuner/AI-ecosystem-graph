@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
    echo Please run setup.ps1 first. See README.md for setup instructions.
    pause
    exit /b 1
)
if not exist "frontend\dist\index.html" (
    echo Frontend has not been built. Please run setup.ps1 first.
    pause
    exit /b 1
)
if not exist "data\app.db" (
    ".venv\Scripts\python.exe" -m backend.aieco.cli init
    if errorlevel 1 exit /b 1
)
set PYTHONUTF8=1
echo AI Ecosystem Prototype
echo Open http://127.0.0.1:8000 in your browser. Press Ctrl+C to stop.
".venv\Scripts\python.exe" -m uvicorn backend.aieco.app:app --host 127.0.0.1 --port 8000
pause

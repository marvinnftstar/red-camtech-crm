@echo off
cd /d "%~dp0"
echo Starting Red Camtech CRM...
echo.
"C:\Program Files\nodejs\npm.cmd" run dev
echo.
echo The dev server stopped. Press any key to close this window.
pause >nul

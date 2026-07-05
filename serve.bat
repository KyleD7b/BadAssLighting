@echo off
REM ===== Local preview server (recommended) =====
REM Serves the site at http://localhost:5500 so fonts/paths behave
REM exactly like a real host. Tries Python, then Node's npx, then
REM falls back to just opening the file.

setlocal
set PORT=5500
cd /d "%~dp0"

where python >nul 2>&1
if %errorlevel%==0 (
  echo Serving on http://localhost:%PORT%  ^(Ctrl+C to stop^)
  start "" "http://localhost:%PORT%"
  python -m http.server %PORT%
  goto :eof
)

where npx >nul 2>&1
if %errorlevel%==0 (
  echo Serving on http://localhost:%PORT%  ^(Ctrl+C to stop^)
  start "" "http://localhost:%PORT%"
  npx --yes serve -l %PORT% .
  goto :eof
)

echo Python and Node were not found. Opening the file directly instead.
start "" "%~dp0index.html"
endlocal

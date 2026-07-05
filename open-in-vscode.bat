@echo off
REM ===== Open the BadAssLighting project folder in VS Code =====
REM Requires the "code" command on PATH (installed with VS Code's
REM "Add to PATH" option). If it fails, open VS Code and use
REM File > Open Folder, then pick this folder.

code "%~dp0"
if errorlevel 1 (
  echo.
  echo Could not find the "code" command.
  echo Open VS Code manually: File ^> Open Folder ^> select this folder.
  echo.
  pause
)

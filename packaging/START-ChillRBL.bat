@echo off
setlocal
cd /d "%~dp0"

set "MISSING="
if not exist "icudtl.dat" set "MISSING=icudtl.dat"
if not exist "resources.pak" set "MISSING=%MISSING% resources.pak"
if not exist "resources\app\dist\index.html" set "MISSING=%MISSING% resources\app\dist\index.html"

if not "%MISSING%"=="" (
  echo.
  echo ChillRBL chua du runtime Electron: %MISSING%
  echo Hay tai file ChillRBL-Windows-Portable.zip va giai nen toan bo thu muc.
  echo Khong chay file ChillRBL.exe don le.
  pause
  exit /b 1
)

start "ChillRBL" "%~dp0ChillRBL.exe"
endlocal

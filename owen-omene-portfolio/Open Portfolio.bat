@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules\vite\bin\vite.js" (
  echo Installing portfolio dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo Installation failed. Check that Node.js and npm are installed, then try again.
    pause
    exit /b 1
  )
)
start "Owen Omene Portfolio Server" cmd /k "npm.cmd run dev -- --host 127.0.0.1"
timeout /t 4 /nobreak >nul
start "" "http://localhost:5173/"

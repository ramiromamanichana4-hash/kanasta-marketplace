@echo off
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  start "Servidor Kanasta" cmd /k node server.js
  timeout /t 2 >nul
  start "" http://localhost:5500
  exit /b
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "Servidor Kanasta" cmd /k python -m http.server 5500
  timeout /t 2 >nul
  start "" http://localhost:5500
  exit /b
)
rem Sin Node ni Python: abre el archivo directamente (funciona igual)
start "" "%~dp0index.html"

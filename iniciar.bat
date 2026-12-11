@echo off
cd /d "%~dp0"
setlocal

where py >nul 2>nul
if %errorlevel%==0 (
  start "Kanasta - servidor" cmd /k py "%~dp0server.py"
  goto abrir
)

where python >nul 2>nul
if %errorlevel%==0 (
  start "Kanasta - servidor" cmd /k python "%~dp0server.py"
  goto abrir
)

echo No se encontro Python. Instala Python y vuelve a ejecutar este archivo.
pause
exit /b 1

:abrir
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:5500/"

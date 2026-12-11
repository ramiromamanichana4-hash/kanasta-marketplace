@echo off
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  start "Servidor Kanasta" cmd /k python server.py
  timeout /t 2 >nul
  start "" http://localhost:5500
  exit /b
)
echo Python no está instalado o no está agregado al PATH.
echo Instala Python y vuelve a ejecutar este archivo.
pause

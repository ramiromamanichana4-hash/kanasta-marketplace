@echo off
cd /d "%~dp0"
setlocal

where py >nul 2>nul
if %errorlevel%==0 (
  start "Kanasta - servidor" cmd /k py -u "%~dp0server.py"
  goto abrir
)

where python >nul 2>nul
if %errorlevel%==0 (
  start "Kanasta - servidor" cmd /k python -u "%~dp0server.py"
  goto abrir
)

echo No se encontro Python. Instala Python y vuelve a ejecutar este archivo.
pause
exit /b 1

:abrir
for /l %%i in (1,1,20) do (
  powershell -NoProfile -Command "try { $r=Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:5500/' -TimeoutSec 1; if ($r.StatusCode -eq 200 -and $r.Content -match '<title>Kanasta Marketplace</title>') { exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>&1
  if not errorlevel 1 goto listo
  timeout /t 1 /nobreak >nul
)
echo No se pudo iniciar Kanasta. Revisa la ventana del servidor para ver el error.
pause
exit /b 1

:listo
start "" "http://127.0.0.1:5500/"

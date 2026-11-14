@echo off
cd /d "%~dp0"
echo Oficina Mecanica 3D - servidor local na porta 8000
start "" http://localhost:8000
py -m http.server 8000
if errorlevel 1 python -m http.server 8000
pause

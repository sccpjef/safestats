@echo off
chcp 65001 >nul
echo Atualizando Tracking Oficial da NBA (SafeStats)...
python "%~dp0atualizar_tracking.py"
echo.
pause

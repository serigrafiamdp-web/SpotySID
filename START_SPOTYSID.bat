@echo off
title SpotySID - RICO LOCAL EDITION
cd /d "%~dp0"

echo ================================
echo    SPOTYSID - LOCAL EDITION
echo         RICO + JAMES
echo ================================

powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0SERVER.ps1"
pause
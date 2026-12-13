@echo off
start "" powershell.exe -NoProfile -WindowStyle Hidden -STA -File "%~dp0server-status.ps1"

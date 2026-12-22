@echo off
setlocal
if not exist "%~dp0START.html" (
  echo START.html ontbreekt. Pak het volledige ZIP-bestand uit.
  pause
  exit /b 1
)
start "" "%~dp0START.html"

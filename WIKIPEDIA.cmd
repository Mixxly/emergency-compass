@echo off
setlocal
set "READER=%~dp0Bibliotheek\Kiwix\kiwix-desktop.exe"
set "ZIM=%~dp0Bibliotheek\Kiwix\data\wikipedia_nl_top_nopic_2026-10.zim"
if not exist "%READER%" goto missing
if not exist "%ZIM%" goto missing
start "" "%READER%" "%ZIM%"
exit /b 0
:missing
echo Wikipedia ontbreekt. Start eerst VOORBEREIDEN.cmd terwijl je internet hebt.
pause
exit /b 1

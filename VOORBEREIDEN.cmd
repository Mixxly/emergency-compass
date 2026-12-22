@echo off
setlocal
echo Noodkompas - optionele offline bronnen voorbereiden
echo Internet nodig, circa 1 GB vrije ruimte. Geen installatie of beheerrechten.
echo Sluit dit venster niet tijdens de download.
choice /C JN /M "Download de extra bronnen nu"
if errorlevel 2 exit /b 0
powershell.exe -NoLogo -NoProfile -File "%~dp0download-assets.ps1"
if errorlevel 1 (
  echo De voorbereiding is gestopt. Bestaande bestanden zijn niet automatisch overschreven.
  echo Als Windows het script blokkeert: wijzig de beveiligingsinstellingen niet.
  echo Gebruik de handmatige links in README.md of START.html.
  pause
  exit /b 1
)
echo Klaar. Test alle extra bestanden zonder internet.
pause

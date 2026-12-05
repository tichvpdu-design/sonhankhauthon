@echo off
chcp 65001 >nul
rem Tao bo cai tren Windows: can Python 3, Node.js LTS, NSIS 3 (nsis.sourceforge.io) va Git for Windows (de co bash).
cd /d "%~dp0.."
python build.py
if errorlevel 1 (echo Loi khi chay build.py & pause & exit /b 1)
cd /d "%~dp0"
if not exist node_modules call npm install
set "PATH=%PATH%;%ProgramFiles(x86)%\NSIS;%ProgramFiles%\NSIS;%ProgramFiles%\Git\bin"
bash scripts/make-setup.sh
if errorlevel 1 (echo Loi khi dong goi & pause & exit /b 1)
start "" "%~dp0release"
pause

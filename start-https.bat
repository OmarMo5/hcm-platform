@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist node_modules (
  echo Installing packages...
  call npm install
)
set HTTPS=true
call npm start
pause

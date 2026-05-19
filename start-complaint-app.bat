@echo off
cd /d "%~dp0"

echo Starting Smart Complaint Management System...

start "Complaint Backend" cmd /k "cd /d %~dp0backend && node server.js"
start "Complaint Frontend" cmd /k "cd /d %~dp0frontend && set REACT_APP_API_URL=http://localhost:5000&& set DISABLE_ESLINT_PLUGIN=true&& set BROWSER=none&& npm.cmd start"

echo Backend and frontend launch commands were started.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000

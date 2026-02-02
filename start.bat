@echo off
echo ========================================
echo Adobe Testing Report Portal
echo ========================================
echo.
echo Starting the application...
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop the servers
echo ========================================
echo.

cd /d "%~dp0"
npm run dev


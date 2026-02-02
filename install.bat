@echo off
echo ========================================
echo Adobe Testing Report Portal
echo Installing Dependencies...
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Installing root dependencies...
call npm install
echo.

echo [2/3] Installing backend dependencies...
cd backend
call npm install
cd ..
echo.

echo [3/3] Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo.

echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo To start the application, run:
echo   start.bat
echo.
echo Or manually:
echo   npm run dev
echo.
pause


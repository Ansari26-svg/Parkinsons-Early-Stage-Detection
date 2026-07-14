@echo off
echo ========================================================
echo   Starting Tremor Vision Engine v4.0 (Full Stack)
echo ========================================================

echo [1/2] Launching Python FastAPI Backend on Port 8000...
start "Tremor Vision Backend (Uvicorn)" /D "%~dp0backend" cmd /k "python -m uvicorn server:app --host 0.0.0.0 --port 8000 --reload"

timeout /t 3 >nul

echo [2/2] Launching React Vite Frontend on Port 5173...
start "Tremor Vision Frontend (Vite)" /D "%~dp0frontend" cmd /k "npm run dev"

echo ========================================================
echo   Both servers launched!
echo   Frontend URL: http://localhost:5173
echo   Backend URL : http://localhost:8000
echo ========================================================

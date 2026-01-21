@echo off
echo ========================================
echo   Aplikasi Absensi QR Code
echo   Starting Local Server...
echo ========================================
echo.
echo Aplikasi akan terbuka di browser...
echo URL: http://localhost:8080
echo.
echo Tekan Ctrl+C untuk menghentikan server
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Menggunakan Python HTTP Server...
    start http://localhost:8080
    python -m http.server 8080
) else (
    echo Python tidak ditemukan!
    echo.
    echo Silakan buka file index.html secara manual di browser.
    echo Lokasi: %~dp0index.html
    echo.
    pause
    start index.html
)

@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PORT=8765
echo ========================================================
echo   诡秘之主 × 宿命之环 · 典藏档案馆（153 幅油画完全体）
echo   正在启动本地服务: http://127.0.0.1:%PORT%/
echo   关闭本窗口或按 Ctrl+C 即可停止服务
echo ========================================================
start "" "http://127.0.0.1:%PORT%/"
where py >nul 2>&1
if %errorlevel%==0 (
  py -m http.server %PORT% --bind 127.0.0.1
) else (
  python -m http.server %PORT% --bind 127.0.0.1
)

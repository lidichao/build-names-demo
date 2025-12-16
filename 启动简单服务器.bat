@echo off
echo ====================================
echo     启动简单服务器
echo ====================================
echo.
cd /d "%~dp0"
echo 当前目录: %CD%
echo.

echo 检查 Node.js...
node --version
if %errorlevel% neq 0 (
    echo.
    echo ❌ Node.js 未安装！
    echo.
    echo 请从以下网站下载安装 Node.js:
    echo https://nodejs.org
    echo.
    echo 下载后重新运行此脚本
    echo.
    pause
    exit
)

echo.
echo ✅ Node.js 已安装
echo.
echo 🚀 正在启动服务器...
echo.
node simple-server.js

pause
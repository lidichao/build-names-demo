@echo off
echo ====================================
echo     检查 Node.js 安装状态
echo ====================================
echo.

node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js 未安装
    echo.
    echo 正在打开 Node.js 官网下载页面...
    echo 请下载并安装 LTS 版本（推荐版本）
    echo.
    start https://nodejs.org
    echo.
    echo 安装完成后，请重新运行此脚本验证
    pause
    exit /b
)

echo ✅ Node.js 已安装！
node --version
echo.

echo 📦 检查 npm...
npm --version
echo.

echo 🎉 Node.js 环境正常！可以进行下一步了
pause
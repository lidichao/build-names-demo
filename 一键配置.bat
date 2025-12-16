@echo off
chcp 65001 >nul
echo ========================================
echo     儿童识字小报生成系统 - 一键配置
echo ========================================
echo.

REM 检查 Node.js
echo [1/4] 检查 Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js 未安装！
    echo.
    echo 正在打开下载页面，请下载并安装 Node.js...
    start https://nodejs.org
    echo.
    echo 安装完成后请重新运行此脚本
    pause
    exit /b
)
echo ✅ Node.js 已安装
echo.

REM 进入项目目录
cd /d "%~dp0"
echo [2/4] 检查项目文件...
if not exist "frontend\index.html" (
    echo ❌ 找不到项目文件！
    echo 请确保在正确的目录运行此脚本
    pause
    exit /b
)
echo ✅ 项目文件正常
echo.

REM 安装依赖
echo [3/4] 安装后端依赖...
cd backend
if not exist "node_modules" (
    echo 正在安装依赖，请稍候...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败！
        pause
        exit /b
    )
    echo ✅ 依赖安装完成
) else (
    echo ✅ 依赖已存在
)
echo.

REM 检查环境配置
echo [4/4] 检查配置文件...
if not exist ".env" (
    echo 📝 首次运行，创建配置文件...
    copy .env.example .env >nul
    echo.
    echo ⚠️  需要配置 API Key！
    echo.
    start notepad .env
    echo.
    echo ✅ 已打开配置文件，请按以下步骤操作：
    echo    1. 找到 "NANO_BANANA_API_KEY=your_api_key_here"
    echo    2. 将 "your_api_key_here" 替换为您的真实 API Key
    echo    3. 保存文件（Ctrl+S）
    echo.
    echo 📖 还没有 API Key？查看"获取API密钥指南.md"
    echo.
    choice /c yn /m "配置完成后是否立即启动服务？"
    if !errorlevel! equ 2 goto end
    goto start
) else (
    echo ✅ 配置文件已存在
    echo.
    choice /c yn /m "是否查看或修改 API Key 配置？"
    if !errorlevel! equ 1 (
        start notepad .env
    )
    goto start
)

:start
echo.
echo ========================================
echo           正在启动服务器
echo ========================================
echo.
echo 🚀 启动中...
node app.js

:end
echo.
pause
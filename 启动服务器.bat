@echo off
echo ====================================
echo   儿童识字小报生成系统 - 启动脚本
echo ====================================
echo.

REM 检查 Node.js 是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到 Node.js！
    echo 请先从 https://nodejs.org 下载并安装 Node.js
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js 已安装
echo.

REM 进入后端目录
cd /d "%~dp0backend"
echo 当前目录: %CD%
echo.

REM 检查依赖是否安装
if not exist node_modules (
    echo 📦 正在安装依赖...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败！
        pause
        exit /b 1
    )
    echo ✅ 依赖安装完成
    echo.
)

REM 检查环境变量
if not exist .env (
    echo ⚠️  未检测到 .env 文件！
    echo 正在创建 .env 文件...
    copy .env.example .env >nul
    echo.
    echo 📝 请编辑 .env 文件，添加您的 API Key：
    echo    1. 用记事本打开 .env 文件
    echo    2. 将 your_api_key_here 替换为真实的 API Key
    echo    3. 保存文件后重新运行此脚本
    echo.
    pause
    exit /b 1
)

echo ✅ 配置文件存在
echo.

REM 启动服务器
echo 🚀 正在启动服务器...
echo.
node app.js

pause
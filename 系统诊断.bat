@echo off
chcp 65001 >nul
cls
echo ========================================
echo           系统环境诊断工具
echo ========================================
echo.

echo [信息] 当前目录: %CD%
echo.

echo [检查1] Node.js 安装状态...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js: 未安装
    echo.
    echo 下载地址: https://nodejs.org
    echo 请下载 LTS 版本并安装
    goto skip_server
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✅ Node.js: %NODE_VERSION%
)
echo.

echo [检查2] npm 状态...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm: 未找到
) else (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo ✅ npm: %NPM_VERSION%
)
echo.

echo [检查3] 项目文件...
if exist "frontend\index.html" (
    echo ✅ 前端文件: 存在
) else (
    echo ❌ 前端文件: 缺失
)
if exist "backend\app.js" (
    echo ✅ 后端文件: 存在
) else (
    echo ❌ 后端文件: 缺失
)
echo.

echo [检查4] 端口占用...
netstat -an | findstr ":3000" >nul
if %errorlevel% equ 0 (
    echo ⚠️  端口 3000: 被占用
) else (
    echo ✅ 端口 3000: 空闲
)
netstat -an | findstr ":3001" >nul
if %errorlevel% equ 0 (
    echo ⚠️  端口 3001: 被占用
) else (
    echo ✅ 端口 3001: 空闲
)
echo.

:skip_server
echo ========================================
echo               诊断完成
echo ========================================
echo.

if not exist "frontend\index.html" (
    echo ❌ 关键问题：找不到项目文件！
    echo.
    echo 请确保：
    echo 1. 您在正确的文件夹运行此脚本
    echo 2. 项目文件已完整下载
    echo.
)

pause
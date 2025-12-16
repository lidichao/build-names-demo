@echo off
chcp 65001 >nul
cls

echo ========================================
echo        最简单的网页启动器
echo ========================================
echo.

REM 检查 Python（Windows 通常自带）
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 使用 Python 启动服务器
    echo.
    echo 📍 服务器地址: http://localhost:8000
    echo 📍 按 Ctrl+C 停止服务器
    echo.
    cd frontend
    python -m http.server 8000
    goto end
)

REM 检查 Node.js
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 使用 Node.js 启动服务器
    echo.
    echo 📍 服务器地址: http://localhost:8080
    echo 📍 按 Ctrl+C 停止服务器
    echo.
    cd frontend
    node -e "
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './demo.html';

  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript'
  };

  const contentType = mimeTypes[extname] || 'text/html';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404);
      res.end('<h1>404 - 文件未找到</h1>');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(8080, () => {
  console.log('服务器运行在 http://localhost:8080');
  console.log('请在浏览器中打开上述地址');
});
"
    goto end
)

REM 都没有
echo ❌ 找不到 Python 或 Node.js
echo.
echo 🔧 解决方案：
echo.
echo 方法1 - 使用 Python（推荐）：
echo   1. Windows 通常自带 Python
echo   2. 如果没有，从 https://python.org 下载
echo.
echo 方法2 - 直接打开文件：
echo   双击 frontend\demo.html
echo.
echo 方法3 - 使用其他浏览器：
echo   用 Chrome/Edge/Firefox 直接打开 demo.html
echo.

:end
pause
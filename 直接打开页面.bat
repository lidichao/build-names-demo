@echo off
echo 正在尝试打开页面...

REM 方法1：使用默认浏览器打开 demo.html
start "" "%~dp0frontend\demo.html"

REM 等待一下
timeout /t 2 >nul

REM 方法2：如果上面失败，尝试用 Chrome
start chrome "%~dp0frontend\demo.html" >nul 2>&1

REM 方法3：如果 Chrome 不在，尝试 Edge
start msedge "%~dp0frontend\demo.html" >nul 2>&1

echo 页面应该在浏览器中打开了
echo 如果没有打开，请手动：
echo 1. 打开文件夹 C:\AIzuopin\qiu\frontend\
echo 2. 双击 demo.html 文件
echo.
pause
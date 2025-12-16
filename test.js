const http = require('http');
const fs = require('fs');
const path = require('path');

// 创建一个简单的测试服务器
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  // 检查前端文件是否存在
  const indexPath = path.join(__dirname, 'frontend', 'index.html');

  if (fs.existsSync(indexPath)) {
    fs.createReadStream(indexPath).pipe(res);
  } else {
    res.end(`
      <h1>测试服务器运行成功！</h1>
      <p>但是前端文件不存在</p>
      <p>当前目录: ${__dirname}</p>
      <p>请确保 frontend/index.html 文件存在</p>
    `);
  }
});

const PORT = 3000;

server.listen(PORT, '0.0.0.0', () => {
  console.log('====================================');
  console.log('🎉 测试服务器启动成功！');
  console.log(`📍 请在浏览器中访问: http://localhost:${PORT}`);
  console.log('====================================');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ 端口 ${PORT} 已被占用！`);
    console.log('请尝试使用其他端口，比如 8080');
  } else {
    console.log('❌ 服务器启动失败:', err);
  }
});
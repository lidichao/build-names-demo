// 简单的静态服务器
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3001; // 使用不同的端口

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif'
};

const server = http.createServer((req, res) => {
  // 解析URL
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;

  // 默认路径
  if (pathname === '/') {
    pathname = '/index.html';
  }

  // 构建文件路径
  const filePath = path.join(__dirname, 'frontend', pathname);

  // 获取文件扩展名
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'text/plain';

  // 读取文件
  fs.readFile(filePath, (err, content) => {
    if (err) {
      // 文件不存在
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
          <h1>404 - 文件未找到</h1>
          <p>请求的文件: ${filePath}</p>
          <p><a href="/">返回首页</a></p>
        `);
      } else {
        // 其他错误
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
          <h1>500 - 服务器错误</h1>
          <p>错误信息: ${err.message}</p>
        `);
      }
    } else {
      // 成功返回文件
      res.writeHead(200, { 'Content-Type': `${contentType}; charset=utf-8` });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log('====================================');
  console.log('🎉 服务器启动成功！');
  console.log(`📍 请在浏览器中访问: http://localhost:${PORT}`);
  console.log('====================================');
});

server.on('error', (err) => {
  console.log('❌ 服务器错误:', err.message);
  if (err.code === 'EADDRINUSE') {
    console.log(`端口 ${PORT} 被占用，尝试使用端口 3002...`);
    server.listen(3002);
  }
});
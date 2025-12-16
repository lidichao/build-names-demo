const express = require('express');
const axios = require('axios');
const path = require('path');
const { generatePrompt } = require('./promptGenerator');
const config = require('./config');
const { addHistory, getHistory, deleteHistory, clearHistory } = require('./storage');

// 创建 Express 应用
const app = express();

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// CORS 支持
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// 获取 API Key
function getApiKey() {
  return process.env.NANO_BANANA_API_KEY;
}

// 创建任务
async function createTask(prompt) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('API Key 未配置');
  }

  try {
    const response = await axios.post(
      `${config.nanoBanana.baseUrl}${config.nanoBanana.createTaskEndpoint}`,
      {
        model: config.nanoBanana.model,
        input: {
          prompt: prompt,
          ...config.apiParams
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data.code === 200) {
      return response.data.data.taskId;
    } else {
      throw new Error(`创建任务失败: ${response.data.msg}`);
    }
  } catch (error) {
    console.error('创建任务错误:', error.message);
    throw error;
  }
}

// 查询任务状态
async function queryTask(taskId) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('API Key 未配置');
  }

  try {
    const response = await axios.get(
      `${config.nanoBanana.baseUrl}${config.nanoBanana.queryTaskEndpoint}`,
      {
        params: { taskId },
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      }
    );

    if (response.data.code === 200) {
      return response.data.data;
    } else {
      throw new Error(`查询任务失败: ${response.data.msg}`);
    }
  } catch (error) {
    console.error('查询任务错误:', error.message);
    throw error;
  }
}

// 轮询任务直到完成
async function pollTask(taskId) {
  let attempts = 0;

  while (attempts < config.polling.maxAttempts) {
    try {
      const result = await queryTask(taskId);

      switch (result.state) {
        case 'success':
          const resultJson = JSON.parse(result.resultJson);
          return {
            success: true,
            imageUrl: resultJson.resultUrls[0],
            costTime: result.costTime
          };

        case 'fail':
          return {
            success: false,
            error: result.failMsg || '任务失败'
          };

        case 'waiting':
          // 继续等待
          console.log(`任务 ${taskId} 等待中... (${attempts + 1}/${config.polling.maxAttempts})`);
          await new Promise(resolve => setTimeout(resolve, config.polling.interval));
          attempts++;
          break;

        default:
          throw new Error(`未知状态: ${result.state}`);
      }
    } catch (error) {
      if (attempts >= config.polling.maxAttempts - 1) {
        throw error;
      }
      console.error(`查询任务失败 (${attempts + 1}/${config.polling.maxAttempts}):`, error.message);
      await new Promise(resolve => setTimeout(resolve, config.polling.interval));
      attempts++;
    }
  }

  throw new Error('任务超时');
}

// API 路由：生成识字小报
app.post('/api/generate', async (req, res) => {
  try {
    const { theme, title } = req.body;

    // 验证输入
    if (!theme || !title) {
      return res.status(400).json({
        success: false,
        error: '主题和标题不能为空'
      });
    }

    // 生成提示词
    const prompt = generatePrompt(theme, title);
    console.log('生成提示词成功，主题:', theme, '标题:', title);

    // 创建任务
    const taskId = await createTask(prompt);
    console.log('创建任务成功，任务ID:', taskId);

    // 立即返回任务ID，让前端可以轮询
    res.json({
      success: true,
      taskId,
      message: '任务已创建，正在生成中...'
    });

  } catch (error) {
    console.error('生成错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '生成失败'
    });
  }
});

// API 路由：查询任务状态
app.get('/api/status/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;

    // 查询任务状态
    const taskInfo = await queryTask(taskId);

    res.json({
      success: true,
      state: taskInfo.state,
      result: taskInfo.resultJson ? JSON.parse(taskInfo.resultJson) : null,
      error: taskInfo.failMsg
    });

  } catch (error) {
    console.error('查询状态错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '查询失败'
    });
  }
});

// API 路由：获取历史记录
app.get('/api/history', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const history = await getHistory(limit);
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('获取历史记录错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '获取历史记录失败'
    });
  }
});

// API 路由：保存历史记录
app.post('/api/history', async (req, res) => {
  try {
    const { theme, title, imageUrl, prompt } = req.body;

    if (!theme || !title || !imageUrl || !prompt) {
      return res.status(400).json({
        success: false,
        error: '参数不完整'
      });
    }

    const record = await addHistory(theme, title, imageUrl, prompt);
    res.json({
      success: true,
      data: record
    });
  } catch (error) {
    console.error('保存历史记录错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '保存历史记录失败'
    });
  }
});

// API 路由：删除历史记录
app.delete('/api/history/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await deleteHistory(id);
    res.json({
      success: true,
      message: '删除成功'
    });
  } catch (error) {
    console.error('删除历史记录错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '删除历史记录失败'
    });
  }
});

// API 路由：清空历史记录
app.delete('/api/history', async (req, res) => {
  try {
    await clearHistory();
    res.json({
      success: true,
      message: '清空成功'
    });
  } catch (error) {
    console.error('清空历史记录错误:', error);
    res.status(500).json({
      success: false,
      error: error.message || '清空历史记录失败'
    });
  }
});

// 静态文件服务 - 首页
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// 启动服务器
app.listen(config.server.port, config.server.host, () => {
  console.log(`服务器运行在 http://${config.server.host}:${config.server.port}`);

  // 检查 API Key
  if (!getApiKey()) {
    console.warn('警告: 未设置 NANO_BANANA_API_KEY 环境变量');
    console.warn('请设置环境变量后重启服务器');
  }
});

module.exports = app;
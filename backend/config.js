// 配置文件
module.exports = {
  // Nano Banana Pro API 配置
  nanoBanana: {
    baseUrl: 'https://api.kie.ai/api/v1',
    createTaskEndpoint: '/jobs/createTask',
    queryTaskEndpoint: '/jobs/recordInfo',
    model: 'nano-banana-pro'
  },

  // API 调用参数
  apiParams: {
    aspect_ratio: '9:16',  // 竖版A4
    resolution: '4K',
    output_format: 'png'
  },

  // 任务轮询配置
  polling: {
    interval: 2000,  // 2秒查询一次
    maxAttempts: 150,  // 最多查询5分钟
    timeout: 300000   // 5分钟超时
  },

  // 服务器配置
  server: {
    port: process.env.PORT || 3000,
    host: '0.0.0.0'
  }
};
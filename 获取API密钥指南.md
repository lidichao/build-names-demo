# 如何获取 Nano Banana Pro API Key

## 📝 步骤说明

### 第一步：访问官网
打开浏览器，访问：https://kie.ai/api-key

### 第二步：注册账号
1. 点击"注册"按钮
2. 填写邮箱和密码
3. 验证邮箱（如果需要）

### 第三步：获取 API Key
1. 登录后进入控制台
2. 找到 "API Keys" 或 "密钥管理" 页面
3. 点击"创建新密钥"
4. 复制生成的 API Key（格式类似：sk-xxxxxxxxxxxxxxxxxx）

### 第四步：配置到项目
1. 找到项目文件夹中的 `backend\.env` 文件
2. 用记事本打开
3. 将 `your_api_key_here` 替换为您的真实 API Key

示例：
```
NANO_BANANA_API_KEY=sk-abcd1234efgh5678ijkl9012mnop3456
PORT=3000
```

## ⚠️ 注意事项

1. **保密**：不要将 API Key 泄露给他人
2. **备份**：建议将 API Key 保存在安全的地方
3. **费用**：API 调用可能产生费用，请查看定价说明

## 🔧 如果无法获取 API Key

1. 检查是否需要实名认证
2. 查看是否需要充值余额
3. 联系客服获取帮助

## 💰 关于费用

- 通常会有免费额度
- 生成一张图片约消耗 X 个额度
- 建议先少量测试
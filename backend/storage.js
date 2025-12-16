const fs = require('fs').promises;
const path = require('path');

// 数据存储路径
const DATA_DIR = path.join(__dirname, '../data');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');

// 确保数据目录存在
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

// 读取历史记录
async function readHistory() {
  try {
    await ensureDataDir();
    const data = await fs.readFile(HISTORY_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// 写入历史记录
async function writeHistory(history) {
  await ensureDataDir();
  await fs.writeFile(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf8');
}

// 添加历史记录
async function addHistory(theme, title, imageUrl, prompt) {
  const history = await readHistory();

  const newRecord = {
    id: Date.now().toString(),
    theme,
    title,
    imageUrl,
    prompt,
    createdAt: new Date().toISOString()
  };

  // 添加到历史记录开头（最新的在前）
  history.unshift(newRecord);

  // 限制历史记录数量（保留最近100条）
  if (history.length > 100) {
    history.length = 100;
  }

  await writeHistory(history);
  return newRecord;
}

// 获取历史记录列表
async function getHistory(limit = 20) {
  const history = await readHistory();
  return history.slice(0, limit);
}

// 删除历史记录
async function deleteHistory(id) {
  const history = await readHistory();
  const filtered = history.filter(item => item.id !== id);
  await writeHistory(filtered);
}

// 清空历史记录
async function clearHistory() {
  await writeHistory([]);
}

module.exports = {
  addHistory,
  getHistory,
  deleteHistory,
  clearHistory
};
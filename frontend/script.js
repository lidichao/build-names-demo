// DOM 元素
const form = document.getElementById('generateForm');
const themeSelect = document.getElementById('themeSelect');
const customThemeGroup = document.getElementById('customThemeGroup');
const customThemeInput = document.getElementById('customTheme');
const titleInput = document.getElementById('title');
const generateBtn = document.getElementById('generateBtn');
const btnText = document.querySelector('.btn-text');
const loadingSpinner = document.querySelector('.loading-spinner');

// 结果区域元素
const resultSection = document.getElementById('resultSection');
const errorSection = document.getElementById('errorSection');
const progressInfo = document.getElementById('progressInfo');
const imageContainer = document.getElementById('imageContainer');
const resultImage = document.getElementById('resultImage');
const imageActions = document.getElementById('imageActions');
const downloadLink = document.getElementById('downloadLink');
const generateAgainBtn = document.getElementById('generateAgainBtn');
const shareBtn = document.getElementById('shareBtn');
const errorMessage = document.getElementById('errorMessage');
const retryBtn = document.getElementById('retryBtn');

// 当前任务相关
let currentTaskId = null;
let pollingInterval = null;
let currentPrompt = null; // 存储当前生成的提示词

// API 基础 URL
const API_BASE = window.location.origin;

// 事件监听器
themeSelect.addEventListener('change', (e) => {
    if (e.target.value === 'custom') {
        customThemeGroup.style.display = 'block';
        customThemeInput.required = true;
    } else {
        customThemeGroup.style.display = 'none';
        customThemeInput.required = false;
        customThemeInput.value = '';
    }
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleGenerate();
});

generateAgainBtn.addEventListener('click', () => {
    resetForm();
    form.scrollIntoView({ behavior: 'smooth' });
});

shareBtn.addEventListener('click', async () => {
    await shareImage();
});

retryBtn.addEventListener('click', () => {
    errorSection.style.display = 'none';
    form.scrollIntoView({ behavior: 'smooth' });
});

// 获取主题
function getTheme() {
    const selectedValue = themeSelect.value;
    if (selectedValue === 'custom') {
        return customThemeInput.value.trim();
    }
    return selectedValue;
}

// 表单验证
function validateForm() {
    const theme = getTheme();
    const title = titleInput.value.trim();

    if (!theme) {
        alert('请选择或输入主题！');
        return false;
    }

    if (!title) {
        alert('请输入小报标题！');
        return false;
    }

    return { theme, title };
}

// 处理生成请求
async function handleGenerate() {
    const formData = validateForm();
    if (!formData) return;

    const { theme, title } = formData;

    // 禁用表单
    setFormState(false);
    hideAllSections();

    try {
        // 发送生成请求
        const response = await fetch(`${API_BASE}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ theme, title })
        });

        const data = await response.json();

        if (data.success) {
            currentTaskId = data.taskId;
            showResultSection();
            startPolling();
        } else {
            throw new Error(data.error || '生成失败');
        }
    } catch (error) {
        console.error('生成错误:', error);
        showError(error.message);
        setFormState(true);
    }
}

// 开始轮询任务状态
function startPolling() {
    pollingInterval = setInterval(async () => {
        try {
            const response = await fetch(`${API_BASE}/api/status/${currentTaskId}`);
            const data = await response.json();

            if (data.success) {
                const { state, result, error } = data;

                switch (state) {
                    case 'success':
                        clearInterval(pollingInterval);
                        if (result && result.resultUrls && result.resultUrls.length > 0) {
                            const imageUrl = result.resultUrls[0];
                            showSuccess(imageUrl);

                            // 保存到历史记录
                            saveToHistory(imageUrl);
                        } else {
                            showError('生成成功但未获取到图片');
                        }
                        break;

                    case 'fail':
                        clearInterval(pollingInterval);
                        showError(error || '生成失败');
                        setFormState(true);
                        break;

                    case 'waiting':
                        // 继续等待
                        updateProgress();
                        break;
                }
            } else {
                throw new Error(data.error);
            }
        } catch (error) {
            clearInterval(pollingInterval);
            console.error('查询错误:', error);
            showError('查询状态失败: ' + error.message);
            setFormState(true);
        }
    }, 2000); // 每2秒查询一次
}

// 显示生成进度
function updateProgress() {
    const dots = progressInfo.textContent.match(/\.+/g)?.[0] || '';
    const dotCount = dots.length % 4;
    progressInfo.innerHTML = `⏱️ 任务已创建，正在生成中，请稍候${'.'.repeat(dotCount + 1)}`;
}

// 显示成功结果
function showSuccess(imageUrl) {
    progressInfo.style.display = 'none';
    resultImage.src = imageUrl;
    resultImage.style.display = 'block';

    // 设置下载链接
    downloadLink.href = imageUrl;
    downloadLink.download = `${titleInput.value.trim()}.png`;

    imageActions.style.display = 'flex';
    setFormState(true);
}

// 显示错误
function showError(message) {
    errorMessage.textContent = message;
    errorSection.style.display = 'block';
}

// 显示结果区域
function showResultSection() {
    resultSection.style.display = 'block';
    progressInfo.style.display = 'block';
    progressInfo.textContent = '⏱️ 任务已创建，正在生成中，请稍候.';
    imageContainer.style.display = 'block';
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// 隐藏所有结果区域
function hideAllSections() {
    resultSection.style.display = 'none';
    errorSection.style.display = 'none';
}

// 设置表单状态
function setFormState(enabled) {
    form.querySelectorAll('input, select, button').forEach(element => {
        element.disabled = !enabled;
    });

    if (enabled) {
        btnText.style.display = 'inline';
        loadingSpinner.style.display = 'none';
    } else {
        btnText.style.display = 'none';
        loadingSpinner.style.display = 'inline-flex';
    }
}

// 重置表单
function resetForm() {
    form.reset();
    customThemeGroup.style.display = 'none';
    hideAllSections();
    setFormState(true);

    // 清除轮询
    if (pollingInterval) {
        clearInterval(pollingInterval);
        pollingInterval = null;
    }

    currentTaskId = null;
}

// 页面加载时聚焦到第一个输入框
window.addEventListener('load', () => {
    titleInput.focus();
});

// 保存到历史记录
async function saveToHistory(imageUrl) {
    try {
        const response = await fetch(`${API_BASE}/api/history`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                theme: getTheme(),
                title: titleInput.value.trim(),
                imageUrl: imageUrl,
                prompt: currentPrompt || ''
            })
        });

        const data = await response.json();
        if (!data.success) {
            console.error('保存历史记录失败:', data.error);
        }
    } catch (error) {
        console.error('保存历史记录错误:', error);
    }
}

// 分享图片
async function shareImage() {
    if (!resultImage.src) {
        alert('图片还未生成完成');
        return;
    }

    try {
        // 检查是否支持 Web Share API
        if (navigator.share && navigator.canShare) {
            // 尝试分享图片文件
            try {
                const response = await fetch(resultImage.src);
                const blob = await response.blob();
                const file = new File([blob], `${titleInput.value.trim()}.png`, { type: 'image/png' });

                if (navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        title: titleInput.value.trim(),
                        text: `快来看看我生成的儿童识字小报《${titleInput.value.trim()}》！`,
                        files: [file]
                    });
                    return;
                }
            } catch (error) {
                console.log('分享文件失败，尝试分享链接');
            }

            // 如果不能分享文件，分享链接
            await navigator.share({
                title: titleInput.value.trim(),
                text: `快来看看我生成的儿童识字小报《${titleInput.value.trim()}》！`,
                url: window.location.href
            });
        } else {
            // 不支持 Web Share API，复制链接到剪贴板
            await copyToClipboard(window.location.href);
            alert('链接已复制到剪贴板，快去分享给朋友吧！');
        }
    } catch (error) {
        if (error.name !== 'AbortError') {
            console.error('分享失败:', error);
            // 作为后备，复制链接
            await copyToClipboard(window.location.href);
            alert('链接已复制到剪贴板，快去分享给朋友吧！');
        }
    }
}

// 复制到剪贴板
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
    } catch (error) {
        // 兼容旧浏览器
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// 页面卸载时清理
window.addEventListener('beforeunload', () => {
    if (pollingInterval) {
        clearInterval(pollingInterval);
    }
});
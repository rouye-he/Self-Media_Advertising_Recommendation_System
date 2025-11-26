/**
 * JavaScript 国际化支持
 * 提供客户端翻译功能
 */

class I18n {
    constructor() {
        this.locale = this.getLocale();
        this.translations = this.getTranslations();
    }

    /**
     * 获取当前语言
     */
    getLocale() {
        // 1. 从 URL参数获取语言
        const urlParams = new URLSearchParams(window.location.search);
        const langFromUrl = urlParams.get('lang');
        if (langFromUrl && ['zh', 'en'].includes(langFromUrl)) {
            this.setLocale(langFromUrl);
            return langFromUrl;
        }
        
        // 2. 从 localStorage获取语言（持久化存储）
        const langFromLocal = localStorage.getItem('app_language');
        if (langFromLocal && ['zh', 'en'].includes(langFromLocal)) {
            return langFromLocal;
        }
        
        // 3. 从 sessionStorage获取语言
        const langFromSession = sessionStorage.getItem('language');
        if (langFromSession && ['zh', 'en'].includes(langFromSession)) {
            return langFromSession;
        }
        
        // 4. 从服务端获取语言（如果有的话）
        const serverLang = document.documentElement.getAttribute('lang');
        if (serverLang && ['zh', 'en'].includes(serverLang)) {
            this.setLocale(serverLang);
            return serverLang;
        }
        
        // 5. 默认中文
        return 'zh';
    }

    /**
     * 获取翻译字典
     */
    getTranslations() {
        return {
            'zh': {
                // 任务详情模态框
                'Task Details': '任务详情',
                'Basic Information': '基本信息',
                'Content Requirements': '内容要求',
                'Close': '关闭',
                'Loading...': '加载中...',
                'Task Title': '任务标题',
                'Task Description': '任务描述',
                'Budget': '预算金额',
                'Deadline': '截止日期',
                'Created At': '创建时间',
                'Status': '当前状态',
                'Target Audience': '目标受众',
                'Platform Requirements': '平台要求',
                'Content Format': '内容格式',
                'Content Style': '内容风格',
                'Detailed Requirements': '详细要求',
                'Not specified': '暂无',
                'No description': '暂无描述',
                'No detailed requirements': '暂无详细要求',
                'Unknown': '未知',
                'Published': '已发布',
                'In Progress': '进行中',
                'Completed': '已完成',
                'Cancelled': '已取消',
                
                // 错误信息
                'Task ID not found': '未找到任务ID',
                'Network response error': '网络响应不正常',
                'Failed to get task details': '获取任务详情失败',
                'Error occurred while getting task details, please try again later': '获取任务详情时发生错误，请稍后再试',
                'No existing modal instance': '无现有模态框实例',
                
                // 通知消息
                'Please fill in complete information': '请填写完整信息',
                'Invitation sent successfully!': '邀请已发送成功！',
                'Invited': '已邀请',
                'Failed to cancel follow, please try again later': '取消关注失败，请稍后重试',
                'Network error, please try again later': '网络错误，请稍后重试',
                'Failed to follow, please try again later': '关注失败，请稍后重试',
                'Send failed': '发送失败',
                'Unknown error': '未知错误'
            },
            'en': {
                // 任务详情模态框
                'Task Details': 'Task Details',
                'Basic Information': 'Basic Information',
                'Content Requirements': 'Content Requirements',
                'Close': 'Close',
                'Loading...': 'Loading...',
                'Task Title': 'Task Title',
                'Task Description': 'Task Description',
                'Budget': 'Budget',
                'Deadline': 'Deadline',
                'Created At': 'Created At',
                'Status': 'Status',
                'Target Audience': 'Target Audience',
                'Platform Requirements': 'Platform Requirements',
                'Content Format': 'Content Format',
                'Content Style': 'Content Style',
                'Detailed Requirements': 'Detailed Requirements',
                'Not specified': 'Not specified',
                'No description': 'No description',
                'No detailed requirements': 'No detailed requirements',
                'Unknown': 'Unknown',
                'Published': 'Published',
                'In Progress': 'In Progress',
                'Completed': 'Completed',
                'Cancelled': 'Cancelled',
                
                // 错误信息
                'Task ID not found': 'Task ID not found',
                'Network response error': 'Network response error',
                'Failed to get task details': 'Failed to get task details',
                'Error occurred while getting task details, please try again later': 'Error occurred while getting task details, please try again later',
                'No existing modal instance': 'No existing modal instance',
                
                // 通知消息
                'Please fill in complete information': 'Please fill in complete information',
                'Invitation sent successfully!': 'Invitation sent successfully!',
                'Invited': 'Invited',
                'Failed to cancel follow, please try again later': 'Failed to cancel follow, please try again later',
                'Network error, please try again later': 'Network error, please try again later',
                'Failed to follow, please try again later': 'Failed to follow, please try again later',
                'Send failed': 'Send failed',
                'Unknown error': 'Unknown error'
            }
        };
    }

    /**
     * 设置语言
     * @param {string} locale - 语言代码
     */
    setLocale(locale) {
        if (['zh', 'en'].includes(locale)) {
            this.locale = locale;
            // 同步到各种存储
            localStorage.setItem('app_language', locale);
            sessionStorage.setItem('language', locale);
            // 设置 HTML 属性
            document.documentElement.setAttribute('lang', locale);
            
            // 触发语言变更事件
            window.dispatchEvent(new CustomEvent('languageChanged', { detail: { locale } }));
        }
    }

    /**
     * 翻译文本
     * @param {string} key - 翻译键
     * @returns {string} 翻译后的文本
     */
    t(key) {
        const localeTranslations = this.translations[this.locale] || this.translations['zh'];
        return localeTranslations[key] || key;
    }

    /**
     * 获取状态文本
     * @param {string} status - 状态代码
     * @returns {string} 状态文本HTML
     */
    getStatusText(status) {
        const statusMap = {
            'published': `<span class="badge bg-info">${this.t('Published')}</span>`,
            'in_progress': `<span class="badge bg-primary">${this.t('In Progress')}</span>`,
            'completed': `<span class="badge bg-success">${this.t('Completed')}</span>`,
            'cancelled': `<span class="badge bg-danger">${this.t('Cancelled')}</span>`
        };
        
        return statusMap[status] || `<span class="badge bg-secondary">${status || this.t('Unknown')}</span>`;
    }
}

// 创建全局翻译实例
window.i18n = new I18n();

// 全局翻译函数
window.t = function(key) {
    return window.i18n.t(key);
};

// 同步语言设置到 Cookie
function syncLanguageToCookie() {
    const currentLang = window.i18n.locale;
    // 设置 Cookie，有效期 30 天
    const expires = new Date();
    expires.setTime(expires.getTime() + (30 * 24 * 60 * 60 * 1000));
    document.cookie = `app_language=${currentLang}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

// 页面加载时同步语言设置
document.addEventListener('DOMContentLoaded', function() {
    syncLanguageToCookie();
    
    // 监听语言切换按钮
    document.querySelectorAll('a[href*="set_language"]').forEach(link => {
        link.addEventListener('click', function() {
            // 提取语言代码
            const href = this.getAttribute('href');
            const langMatch = href.match(/set_language\/(\w+)/);
            if (langMatch) {
                const newLang = langMatch[1];
                window.i18n.setLocale(newLang);
                syncLanguageToCookie();
            }
        });
    });
});

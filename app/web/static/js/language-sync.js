/**
 * 全局语言同步脚本
 * 确保前端和后端语言设置保持一致
 */

(function() {
    'use strict';
    
    /**
     * 从Cookie中获取语言设置
     */
    function getLanguageFromCookie() {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            const [name, value] = cookie.trim().split('=');
            if (name === 'app_language') {
                return value;
            }
        }
        return null;
    }
    
    /**
     * 设置Cookie
     */
    function setLanguageCookie(language) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (30 * 24 * 60 * 60 * 1000)); // 30天
        document.cookie = `app_language=${language}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
    }
    
    /**
     * 同步语言设置
     */
    function syncLanguageSettings() {
        // 获取服务端设置的语言
        const serverLang = document.documentElement.getAttribute('lang');
        
        // 获取前端存储的语言
        const cookieLang = getLanguageFromCookie();
        const localLang = localStorage.getItem('app_language');
        const sessionLang = sessionStorage.getItem('language');
        
        // 确定最终语言
        let finalLang = serverLang || 'zh';
        
        // 如果前端有设置，优先使用前端设置
        if (cookieLang && ['zh', 'en'].includes(cookieLang)) {
            finalLang = cookieLang;
        } else if (localLang && ['zh', 'en'].includes(localLang)) {
            finalLang = localLang;
        } else if (sessionLang && ['zh', 'en'].includes(sessionLang)) {
            finalLang = sessionLang;
        }
        
        // 同步到所有存储
        if (finalLang !== serverLang) {
            // 如果与服务端不一致，需要同步到服务端
            // 这里可以发送AJAX请求或者在下次页面跳转时同步
        }
        
        // 同步到前端存储
        localStorage.setItem('app_language', finalLang);
        sessionStorage.setItem('language', finalLang);
        setLanguageCookie(finalLang);
        
        // 设置HTML属性
        document.documentElement.setAttribute('lang', finalLang);
        
        // 如果有i18n实例，更新它
        if (window.i18n) {
            window.i18n.locale = finalLang;
        }
        
        return finalLang;
    }
    
    /**
     * 监听语言切换
     */
    function setupLanguageSwitcher() {
        document.addEventListener('click', function(e) {
            const link = e.target.closest('a[href*="set_language"]');
            if (link) {
                const href = link.getAttribute('href');
                const langMatch = href.match(/set_language\/(\w+)/);
                if (langMatch) {
                    const newLang = langMatch[1];
                    if (['zh', 'en'].includes(newLang)) {
                        // 立即更新前端设置
                        localStorage.setItem('app_language', newLang);
                        sessionStorage.setItem('language', newLang);
                        setLanguageCookie(newLang);
                        document.documentElement.setAttribute('lang', newLang);
                        
                        // 如果有i18n实例，更新它
                        if (window.i18n) {
                            window.i18n.locale = newLang;
                        }
                    }
                }
            }
        });
    }
    
    /**
     * 初始化
     */
    function init() {
        // 页面加载时同步语言设置
        const currentLang = syncLanguageSettings();
        
        // 设置语言切换监听
        setupLanguageSwitcher();
        
        console.log(`Language sync initialized: ${currentLang}`);
    }
    
    // DOM加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // 导出到全局
    window.LanguageSync = {
        sync: syncLanguageSettings,
        getCookie: getLanguageFromCookie,
        setCookie: setLanguageCookie
    };
    
})();

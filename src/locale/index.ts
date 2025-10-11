import { createI18n } from "vue-i18n";
import enUS from './en-US/index.json';
import zhCN from './zh-CN/index.json';
import thTH from './th-TH/index.json';

// 从本地存储获取用户上次选择的语言，默认中文
const getLocale = () => {
  // 非 UniApp 环境可使用 localStorage
  // return localStorage.getItem('app-locale') || 'zh-CN'
  return uni.getStorageSync('app-locale') || 'zh-CN'
}

const i18n = createI18n({
	legacy: false, // 启用 Vue3 Composition API 模式
    globalInjection: true, // 全局注入 $t 函数
    locale: getLocale(), // 当前语言
    fallbackLocale: 'zh-CN', // 语言不存在时的备用语言
	messages: {
		"en-US":enUS,
		"zh-CN":zhCN,
		"th-TH":thTH
	},
});

// 暴露切换语言的方法
export const changeLanguage = (lang: string) => {
  const locale = i18n.global.locale
  locale.value = lang
  // 保存到本地存储
  // localStorage.setItem('app-locale', lang) // 非 UniApp 环境
  uni.setStorageSync('app-locale', lang)
}

export default i18n;
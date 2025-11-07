import '@/style/index.scss'
import '@/style/ttf/index.css'
import { VueQueryPlugin } from '@tanstack/vue-query'
import 'virtual:uno.css'
import { createSSRApp } from 'vue'

import App from './App.vue'
import { prototypeInterceptor, requestInterceptor, routeInterceptor } from './interceptors'
import store from './store'
import i18n from './locale'  //第一步  引入locale文件夹下的index
// window.wx = undefined
import 'animate.css'
// import { createI18n } from 'vue-i18n';

// console.log(createI18n)

export function createApp() {
	const app = createSSRApp(App)
	app.use(store)
	app.use(routeInterceptor)
	app.use(requestInterceptor)
	app.use(prototypeInterceptor)
	app.use(VueQueryPlugin)
	app.use(i18n)
	return {
		app,
	}
}
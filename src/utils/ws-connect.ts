// import { fetchGetNewsList } from '@/service/index'
import { useAuthStore, useUserStore } from '@/store'
import { useWebSocket } from '@vueuse/core'
import md5 from 'blueimp-md5'
import { getEnvBaseUrl } from './index'
import { httpGet } from './http'
import { getUnreadMessageCount } from './notify'
// import { baseURL } from '@/service/request/baseURL';

/** WebSocket 连接 */
export default function wsConnect() {

	const authStore = useAuthStore()
	const userStore = useUserStore()

	const userId = userStore.userInfo.id;
	const clientId = md5(authStore.token);

	const wsUrl = `ws${getEnvBaseUrl().replace(/^http/, '')}/websocket/${userId}_${clientId}`

	console.log("websocket连接")
	const { ws } = useWebSocket(wsUrl, {
		// 自动重连 (遇到错误最多重复连接10次)
		autoReconnect: {
			retries: 10,
			delay: 5000,
		},
		// 心跳检测
		heartbeat: {
			message: 'ping',
			interval: 50000,
			pongTimeout: 60000,
		},
		protocols: [authStore.token],
	})
	if (!ws.value)
		return null

	// 存储WebSocket实例到全局变量
	globalWebSocket = ws.value

	// 连接成功
	ws.value.onopen = () => {
		console.log('[WebSocket] 连接成功', ws.value)
	}

	// 连接错误
	ws.value.onerror = (error) => {
		console.error('[WebSocket] 连接错误', error)
		// 可以在这里添加重连逻辑或通知用户
	}

	// 连接关闭
	ws.value.onclose = (event) => {
		console.log('[WebSocket] 连接关闭', event)
		// 可以在这里添加重连逻辑或通知用户
	}

	// 使用全局监听器
	ws.value.onmessage = (e) => {
		globalMessageListener(e.data)
	}

	return ws.value
}

// 定义一个全局变量来存储WebSocket实例
let globalWebSocket : WebSocket | null = null

// 定义一个全局的消息监听器
function globalMessageListener(message : string) {
	const data = JSON.parse(message)
	console.log('[WebSocket] 接受消息', data)

	// 根据消息类型或内容进行分发
	switch (data.cmd) {
		case 'topic':
			handleChatMessage(data)
			break
		case 'user':
			handleNotification(data)
			break
		// 添加其他消息类型的处理
		default:
			console.log('未处理的消息类型:', data.type)
	}
}

// 处理聊天消息的函数
function handleChatMessage(data : any) {
	console.log('处理聊天消息:', data)
	// 这里可以添加处理聊天消息的逻辑
	sendSystemNews(data)
}

// 处理通知的函数
function handleNotification(data : any) {
	console.log('处理通知:', data)

	// 这里可以添加处理通知的逻辑
	getUnreadMessageCount()
}

// 移除全局监听器的函数（如果需要）
export function removeGlobalMessageListener() {
	// 由于我们只有一个全局监听器，这里不需要做任何操作
	// 但可以在这里添加一些清理逻辑或通知
	console.log('全局消息监听器已移除')
}

// 关闭WebSocket连接的函数
export function wxClose() {
	if (globalWebSocket && globalWebSocket.readyState === WebSocket.OPEN) {
		globalWebSocket.close()
		console.log('[WebSocket] 连接已主动关闭')
	}
	else {
		console.log('[WebSocket] 连接未打开或已关闭')
	}
}

async function sendSystemNews(_data : any) {

	// window.$message?.success($t('page.notification.mine.readAll'));
}
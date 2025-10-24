<script setup lang="ts">
	import { useAuthStore, useUserStore } from '@/store'
	import { onHide, onLaunch, onShow } from '@dcloudio/uni-app'
	import 'abortcontroller-polyfill/dist/abortcontroller-polyfill-only'
	import appUpdate from './utils/add-update'
	import { getEnvBaseUrl } from './utils'
	import wsConnect from './utils/ws-connect';

	const authStore = useAuthStore()
	const userStore = useUserStore()

	// wsConnect();

	function checkUserAuth() {
		// if (!authStore.isLoggedIn) {
			// 如果登录标识为空，跳转到登录页面
			// console.log('登录标识为空，请登录')
			// uni.navigateTo({
			// 	url: '/pages/index/index',
			// })
		// }
	}

	onLaunch(() => {
		console.log('App Launch')
		checkUserAuth()

		uni.setLocale('zh-Hans')

		// #ifdef APP-PLUS
		// appUpdate()
		// #endif
	})
	onShow(() => {
		console.log('App Show')
	})
	onHide(() => {
		console.log('App Hide')
	})
</script>

<style lang="scss">
	uni-page-wrapper {
		font-family: 'PingFang-SC-Regular' !important;
		background-color: #fff !important;
	}

	/* stylelint-disable selector-type-no-unknown */
	button::after {
		border: none;
	}

	swiper,
	scroll-view {
		flex: 1;
		height: 100%;
		overflow: hidden;
	}

	image {
		width: 100%;
		height: 100%;
		vertical-align: middle;
	}

	input[type='password']::-webkit-credentials-cramble-button {
		appearance: none;
	}

	input[type='password']::-ms-reveal {
		display: none;
	}

	// 单行省略，优先使用 unocss: text-ellipsis
	.ellipsis {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	// 两行省略
	.ellipsis-2 {
		display: -webkit-box;
		overflow: hidden;
		text-overflow: ellipsis;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	// 三行省略
	.ellipsis-3 {
		display: -webkit-box;
		overflow: hidden;
		text-overflow: ellipsis;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
	}
	.uni-tabbar-border{
		background-color: #fff !important;
		
	}
	.uni-tabbar {
		background-color: #fff !important;
	/*.uni-tabbar__item:nth-last-child(3) 修改倒数第三个 也就是中间的图标 我这边底部栏是五个*/
		.uni-tabbar__item:nth-last-child(3) {
			.uni-tabbar__bd {
			/*.uni-tabbar__icon 去掉原图标大小，强制为自适应宽高*/
				.uni-tabbar__icon {
					width: auto !important;
					height: auto !important;
				}
				/*图标大小 !important 强制覆盖*/
				img {
					height: 72rpx !important;
					width: 72rpx !important;
				}
			}
		}
	}
</style>

<style>
	.wd-checkbox__shape{
		width: 32rpx !important;
		height: 32rpx !important;
		font-size: 32rpx !important;
	}
	#app{
		overflow: hidden;
	}
</style>
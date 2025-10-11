<!-- <route lang="json5">
	{
	style: {
	navigationBarTitleText: '我的',
	},
	}
</route> -->

<template>
	<view class="flex flex-col overflow-hidden mine-container bg-#f9f9f9" :style="{ marginTop: safeAreaInsets?.top + 'px' }">
		<header class="flex flex-col mb-30rpx bg-#ffffff" style="box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px">
			<view class="flex items-center pt-3 px-3 pb-3">
				<wd-img style="width: 120rpx;height:120rpx" round src="../../static/mineImg/card.png" />
				<view class="flex flex-col ml-30rpx">
					<view class="flex items-center gap-20rpx">
						<view class="user-name">姓名</view>
						<!-- <text class="font-size-24rpx text-#999">No. {{ userStore.userInfo.workNo }}</text> -->
					</view>
					<view class="flex items-center gap-0">
						<view class="user-no">显示登录账号</view>
						<!-- <view class="w-3rpx bg-#666 h-25rpx ml-16rpx mr-16rpx"></view> -->
						<!-- <view class="font-size-28rpx text-#666">No. {{ userStore.userInfo.workNo }}</view> -->
					</view>
				</view>
				<view class="authentication-badge">
					基础认证
				</view>
			</view> 
		</header>

		<main class="flex-grow-1 relative info-main">
			<view class="pl-30rpx">
				<view class="alone-list-con" v-for="(item,i) in aloneList" :key="i" @click="jumpPage(item.page)">
					<view class="alone-list-con-img">
						<wd-img :src="item.icon" mode="图片" class="list-left-img"></wd-img> 
					</view>
					<view class="alone-list-con-text">
						{{ item.name }}
					</view>
					<view class="alone-list-con-icon">
						<wd-img src="../../static/images/righticon.png" mode="图片" class="list-right-icon"></wd-img> 
					</view>
				</view>
				<view class="bg-#ffffff list-con-radius">
					<view class="list-con" v-for="(item,i) in groupList" :key="i" @click="jumpPage(item.page)">
						<view class="alone-list-con-img">
							<wd-img :src="item.icon" mode="图片" class="list-left-img"></wd-img> 
						</view>
						<view class="alone-list-con-text">
							{{ item.name }}
						</view>
						<view class="alone-list-con-icon">
							<wd-img src="../../static/images/righticon.png" mode="图片" class="list-right-icon"></wd-img> 
						</view>
					</view>
				</view>
			</view>
			
			<view class="mine-btn">
				切换身份
			</view>
		</main>
	</view>
</template>

<script lang="ts" setup>
	import { useAuthStore } from '@/store/auth'
	import { useUserStore } from '@/store/user'
	import { useDashboardStore } from '@/store'
	import { useMessage } from 'wot-design-uni'

	const message = useMessage()
	const userStore = useUserStore()
	const authStore = useAuthStore()
	const dashboardStore = useDashboardStore()

	// 获取屏幕边界到安全区域距离
	const { safeAreaInsets } = uni.getSystemInfoSync()
	
	const aloneList = ref([
		{name: '个人认证', icon: '../../static/mineImg/card.png', page: '/pages/mine/authentication'},
		{name: '我的收藏', icon: '../../static/mineImg/collect.png', page: '/pages/collect/index'}
	])
	const groupList = ref([
		{name: '通知设置', icon: '../../static/mineImg/notice.png', page: '/pages/inform/index'},
		{name: '消息中心', icon: '../../static/mineImg/info.png', page: '/pages/notify/index'},
		{name: '客服支持', icon: '../../static/mineImg/service.png', page: '/pages/service/index'},
		{name: '设置', icon: '../../static/mineImg/setting.png', page: '/pages/setting/index'},
	])
	
	const jumpPage = (url) => {
		uni.navigateTo({
			url:url
		})
	}

	function handleLogout() {
		message
			.confirm({
				msg: '确定要退出登录嘛？',
			})
			.then(() => {
				// dashboardStore.clearDashboardData()
				authStore.logout()
				uni.navigateTo({ url: '/pages/login/index' })
				console.log('点击了确定按钮')
			})
			.catch(() => {
				console.log('点击了取消按钮')
			})
	}
</script>

<style lang="scss" scoped>
.mine-container{
	min-height: calc(100vh - 380rpx);
}
.info-main{
	height: calc(100vh - 380rpx);
}
.user-name{
	font-family: PingFang-SC-Bold;
	font-size: 46rpx;
	color: #333333;
}
.user-no{
	font-family: PingFang-SC-Regular;
	font-size: 24rpx;
	color: #666666;
}
.authentication-badge{
	// width: 132rpx;
	// height: 48rpx;
	padding: 9rpx 20rpx;
	background: #3355FF;
	border-radius: 24rpx;
	text-align: center;
	// line-height: 48rpx;
	margin-left: auto;
	font-family: PingFang-SC-Regular;
	font-size: 24rpx;
	color: #FFFFFF;
}
.mine-btn{
	width: calc(100vw - 30px);
	height: 88rpx;
	background: #FFFFFF;
	border-radius: 12rpx;
	font-family: PingFang-SC-Regular;
	font-size: 32rpx;
	color: #333333;
	text-align: center;
	line-height: 88rpx;
	position: absolute;
	bottom: 50rpx;
	left: 30rpx;
}	
.alone-list-con-img{
	margin-right: 20rpx;
	margin-top: 14rpx;
}
.list-left-img{
	width:42rpx;
	height:42rpx;
}
.alone-list-con-text{
	font-family: PingFang-SC-Bold;
	font-size: 28rpx;
	color: #333333;
}
.alone-list-con-icon{
	width: 12rpx;
	height:100%;
	margin-left: auto;
}
.list-right-icon{
	width: 12rpx;
	height: 24rpx;
}
.alone-list-con,.list-con{
	// font-family: PingFang-SC-Bold;
	width: calc(100vw - 120rpx);
	height: 98rpx;
	padding: 0 30rpx;
	line-height: 98rpx;
	display: flex;
}
.alone-list-con{
	border-radius: 12rpx;
	margin-bottom: 24rpx;
	background-color: #FFFFFF;
}
.list-con-radius{
	border-radius: 12rpx;
	background-color: #FFFFFF;
}
</style>
<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<view class="setting-con">
			<view class="bg-#ffffff list-con-radius">
				<view class="list-con" v-for="(item,i) in groupList" :key="i" @click="jumpPage(item.type,item.page)">
					<view class="alone-list-con-text">
						{{ item.name }}
					</view>
					<view class="alone-list-con-icon">
						<wd-img src="../../static/images/righticon.png" mode="图片" class="list-right-icon"></wd-img> 
					</view>
				</view>
			</view>
			<view class="bg-#ffffff list-con-radius">
				<view class="list-con" v-for="(item,i) in account" :key="i" @click="jumpPage(item.type,item.page)">
					<view class="alone-list-con-text">
						{{ item.name }}
					</view>
					<view class="alone-list-con-icon">
						<wd-img src="../../static/images/righticon.png" mode="图片" class="list-right-icon"></wd-img> 
					</view>
				</view>
			</view>
			<view class="out-login-bth">
				<view class="btn-style" @click="outLogin">
					退出登录
				</view>
			</view>
		</view>
		<wd-popup v-model="showOutLogin" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="showOutLogin = false">
		  <view class="custom-txt">确认退出登录吗</view>
		  <view class="flex">
		  	<view class="flex-btn" @click="jumpPage('url','/pages/login/index')">
		  		确认
		  	</view>
			<view class="flex-btn" @click="showOutLogin = false">
				再想想
			</view>
		  </view>
		</wd-popup>
	</view>
	<!-- 拒签 -->
	<wd-popup v-model="showRefusePopup" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
		<view class="flex flex-col h-full p-relative">
			<view class="flex popup-style justify-center items-center h-70px relative">
				<wd-text text="多语言设置" size="16px" bold />
		
				<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
					@click="showRefusePopup = false" />
			</view>
			
			<view class="w-100% px-15px pt-24px pb-24px box-border popup-bottom-btn">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText:'确定'}" @click="onConfirm"></SubmitBtn>
			</view>
		</view>
	</wd-popup>	
</template>

<script setup>
	import { ref } from "vue"
	
	const showRefusePopup = ref(false);
	const showOutLogin = ref(false); 
	const groupList = ref([
		{name: '头像', page: '/pages/mine/authentication',type:'url'},
		{name: '多语言',  page: '/pages/mine/authentication',type:'popup'},
		{name: '修改手机号',  page: '/pages/setting/editPhone',type:'url'},
		{name: '修改密码',  page: '/pages/setting/editPassword',type:'url'},
	])
	const account = ref([
		{name: '注销账号',  page: '/pages/setting/deleteAccount',type:'url'},
	])
	const headerObj = ref({
		name: '设置',
		url: "/pages/mine/index",
		isEmit: true
	});
	
	const outLogin = () => {
		showOutLogin.value = true;
	}
	const jumpPage = (val,url) => {
		if(val == 'url'){
			uni.navigateTo({
				url:url
			})
			return;
		}
		val == 'popup' ? settingLanguage() : '';
	}
	
	const settingLanguage = () => {
		showRefusePopup.value = true;
	}
	
	const switchPage = () => {
		uni.switchTab({
			url:'/pages/mine/index'
		})
	}
</script>

<style scoped>
	.container {
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		height: calc(100vh - 80rpx);
		/* min-height: 100vh; */
		overflow: hidden;
	}
	.setting-con{
		margin-top: 80rpx;
		height: calc(100vh - 120rpx);
		background-color: #F5F5F5;
		padding: 0 30rpx;
	}
	.list-con-radius{
		border-radius: 12rpx;
		background-color: #FFFFFF;
		margin-top: 30rpx;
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
		font-family: PingFang-SC-Bold;
		width: calc(100vw - 120rpx);
		height: 98rpx;
		padding: 0 30rpx;
		line-height: 98rpx;
		display: flex;
		position: relative;
	}
	
	.list-con:after {
		content: '';
		display: block;
		width: 630rpx; /* 设置边框长度 */
		height: 1px; /* 设置边框高度 */
		background-color: #DDDDDD; /* 设置边框颜色 */
		position: absolute;
		left: 30rpx;
		bottom: 0;
	}
	.list-con:last-child:after{
		height: 0;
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
	.out-login-bth{
		
	}
	.btn-style{
		width: calc(100vw - 60rpx);
		height: 88rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		font-family: PingFang-SC-Medium;
		font-size: 30rpx;
		color: #333333;
		text-align: center;
		line-height: 88rpx;
		position: fixed;
		bottom: 48rpx;
	}
	.custom-txt{
		font-family: PingFang-SC-Medium;
		font-size: 32rpx;
		text-align: center;
		width: 100%;
		height: 200rpx;
		line-height: 200rpx;
		border-bottom: 1px solid #DDDDDD;
		color: #333333;
	}
	.flex-btn{
		width: 50%;
		height: 99rpx;
		text-align: center;
		line-height: 99rpx;
		font-family: PingFang-SC-Regular;
		font-weight: 500;
		font-size: 32rpx;
		color: #666666;
	}
	.flex-btn:nth-child(1){
		color: #3355FF;
		border-right: 1px solid #DDDDDD;
	}
	.popup-style{
		background: #ffffff;
	}
	.popup-bottom-btn{
		position: fixed;
		bottom: 0;
		/* background-color: #ffffff; */
	}
</style>
<template>
	<view class="container-temp">
		<view class="top-bar">
		  <view class="user-info">
		    <wd-img class="avatar" src="../../static/images/profile.png"></wd-img>
		    <view class="user-text">
		      <text class="user-name">{{ userInfo.account }}</text>
		    </view>
		  </view>
		</view>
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
		<view class="out-login-bth">
			<view class="btn-style" @click="outLogin">
				{{ $t('auth.outLogin') }}
			</view>
		</view>
		<wd-popup v-model="showOutLogin" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="showOutLogin = false">
		  <view class="custom-txt">{{ $t('common.confirmOutLogin') }}</view>
		  <view class="flex">
		  	<view class="flex-btn" @click="confirmOutLogin()"><!--jumpPage('url','/pages/login/index')-->
		  		{{ $t('common.confirm') }}
		  	</view>
			<view class="flex-btn" @click="showOutLogin = false">
				{{ $t('common.thinking') }}
			</view>
		  </view>
		</wd-popup>
		<!-- 多语言设置 -->
		<wd-popup v-model="showRefusePopup" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
			<view class="flex flex-col h-full p-relative">
				<view class="flex popup-style justify-center items-center h-70px relative">
					<wd-text :text="$t('common.langSetting')" size="16px" bold />
					
					<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
						@click="showRefusePopup = false" />
				</view>
				<view class="bg-#ffffff list-con-radius">
					<view class="list-con" v-for="(item,i) in langList" :key="i" @click="showSelectLang(item)">
						<view class="alone-list-con-text">
							{{ item.name }}
						</view>
					</view>
				</view>
				<!-- <view class="w-100% px-15px pt-24px pb-24px box-border popup-bottom-btn">
					<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
				</view> -->
			</view>
		</wd-popup>	
		<!-- 确认切换语言 -->
		<wd-popup v-model="showSettingLang" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="showSettingLang = false">
		  <view class="popup-confirm-custom-txt">{{ $t('common.changeLanguages') + ':' + langInfo.name  }}</view>
		  <view class="flex">
		  	<view class="popup-confirm-flex-btn" @click="handleChange">
		  		{{ $t('common.confirm') }}
		  	</view>
			<view class="popup-confirm-flex-btn" @click="showSettingLang = false">
				{{ $t('common.thinking') }}
			</view>
		  </view>
		</wd-popup>
		<!-- 确认注销账号 -->
		<wd-popup v-model="showLogout" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="showLogout = false">
		  <view class="popup-confirm-custom-txt"
		  style="line-height: 40rpx;align-items: center;display: flex;justify-content: center;">{{ $t('auth.confirmLogout') }}</view>
		  <view class="flex">
		  	<view class="popup-confirm-flex-btn" @click="confirmLogout">
		  		{{ $t('common.confirm') }}
		  	</view>
			<view class="popup-confirm-flex-btn" @click="showLogout = false">
				{{ $t('common.thinking') }}
			</view>
		  </view>
		</wd-popup>
	</view>
</template>

<script setup>
import { onLoad, onShow } from '@dcloudio/uni-app';
import { ref } from "vue"

import { useAuthStore } from '@/store/auth'
const authStore = useAuthStore()

import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { langInfoData } from '@/utils/common'

// console.log(safeAreaInsets,'---')
import { changeLanguage } from '@/locale'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()
import { useToast } from 'wot-design-uni';
const toast = useToast()
import { cancelAccount } from '@/service/index' 

import { handleIsCode,handleTimestamp } from '@/utils/common'
//获取用户信息

const userInfo = ref({
	account: '',
})
const getInfo = () => {
	console.log(2)
	userInfo.value = userStore.userInfo
}

const langList = langInfoData();
const showOutLogin = ref(false); 
const outLogin = () => {
	showOutLogin.value = true;
}
const groupList = computed(() => {
	return [
		// {name: t('common.editPhone'),  page: '/pages/setting/editPhone',type:'url'},
		// {name: t('common.editPassword'),  page: '/pages/setting/editPassword',type:'url'},
		{name: t('contract.real'),  page: '/pages/contractModule/userInfo?type=mine',type:'url'},
		{name: t('common.langSetting'),  page: '/pages/contractModule/index',type:'popup'},
		{name: t('auth.logout'),  page: '/pages/contractModule/index',type:'logout'},
	]
})

//退出登录
const confirmOutLogin = () => {
	jumpPage('url','/pages/login/index')
	authStore.logout()
}

const jumpPage = (val,url) => {
	// uni.navigateTo({
	// 	url:url
	// })
	if(val == 'url'){
		uni.navigateTo({
			url:url
		})
		// authStore.logout()
		return;
	}
	val == 'popup' ? settingLanguage() : showLogoutModel();
}


const showRefusePopup = ref(false);

const showSettingLang = ref(false);
const langInfo = ref(null)
const showSelectLang = (obj) => {
	showSettingLang.value = true;
	langInfo.value = obj;
}

const settingLanguage = () => {
	showRefusePopup.value = true;
}
// 切换语言
const handleChange = () => { 
	showSettingLang.value = false;
	showRefusePopup.value = false;
	changeLanguage(langInfo.value.value)
}


//注销账号
const showLogout = ref(false);
const showLogoutModel = () => {
	showLogout.value = true;
}

const confirmLogout = async () => {
	console.log(userInfo.value)
	// const { code,msg } = await cancelAccount();
	// if(!handleIsCode(code)){
	// 	toast.show(msg)
	// 	return
	// };
	// toast.show(msg)
	jumpPage('url','/pages/login/index')
}

onLoad(() => {
	getInfo();
})	
</script>

<style scoped>
	.container-temp {
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		height: calc(100vh - 100rpx);
		/* min-height: 100vh; */
		overflow: hidden;
		padding-left: 24rpx;
		padding-right: 24rpx;
		background-color: #F5F5F5;
	}
	/* 顶部栏 */
	.top-bar {
	  display: flex;
	  align-items: center;
	}
	/* 用户信息 */
	.user-info {
	  display: flex;
	  align-items: center;
	  margin-right: 20rpx;
	}
	.avatar {
	  width: 80rpx;
	  height: 80rpx;
	  border-radius: 50%;
	  margin-right: 20rpx;
	}
	:deep(.wd-img__image){
		border-radius: 50%;
	}
	.user-text {
	  display: flex;
	  flex-direction: column;
	}
	.user-name {
	  font-size: 36rpx;
	  font-weight: bold;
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
		left: 30rpx;
		bottom: 200rpx;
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
	
</style>
<template>
	<view class="user-container-page">
		<view class="user-container-page-header-bar">
		  <view class="whole-header-card-user-info">
		    <wd-img class="whole-header-card-user-avatar" src="../../static/images/profile.png"></wd-img>
		    <view class="whole-header-card-user-text">
		      <text class="whole-header-card-user-name">{{ userInfo.account }}</text>
		    </view>
		  </view>
		</view>
		<view class="bg-#ffffff common-popup-list-con-radius">
			<view class="common-popup-alone-list-con" v-for="(item,i) in menuGroupArr" :key="i" @click="jumpPage(item.type,item.page)">
				<view class="">
					<wd-img class="common-popup-alone-icon" :src="item.icon"></wd-img>
				</view>
				<view class="common-popup-alone-list-con-text">
					{{ item.name }}
				</view>
				<view class="common-popup-alone-list-con-icon">
					<wd-img src="../../static/images/righticon.png" mode="图片" class="common-popup-list-right-icon"></wd-img> 
				</view>
			</view>
		</view>
		<view class="out-login-bth">
			<view class="common-white-btn" @click="outLogin">
				{{ $t('auth.outLogin') }}
			</view>
		</view>
		<wd-popup v-model="outLoginModel" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="outLoginModel = false">
		  <view class="popup-confirm-custom-txt">{{ $t('common.confirmOutLogin') }}</view>
		  <view class="flex">
		  	<view class="popup-confirm-flex-btn" @click="confirmOutLogin()"><!--jumpPage('url','/pages/login/index')-->
		  		{{ $t('common.confirm') }}
		  	</view>
			<view class="popup-confirm-flex-btn" @click="outLoginModel = false">
				{{ $t('common.thinking') }}
			</view>
		  </view>
		</wd-popup>
		<!-- 多语言设置 -->
		<wd-popup v-model="showRefusePopup" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
			<view class="flex flex-col h-full p-relative">
				<view class="flex bg-#ffffff justify-center items-center h-70px relative">
					<wd-text :text="$t('common.langSetting')" size="16px" bold />
					<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
						@click="showRefusePopup = false" />
				</view>
				<view class="bg-#ffffff common-popup-list-con-radius">
					<view class="common-popup-alone-list-con" v-for="(item,i) in langArr" :key="i" @click="showSelectLang(item)">
						<view class="common-popup-alone-list-con-text">
							{{ item.name }}
						</view>
					</view>
				</view>
			</view>
		</wd-popup>	
		<!-- 切换语言 -->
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
		<!-- 注销账号 -->
		<wd-popup v-model="showLogout" custom-style="width:80vw;height:300rpx;border-radius:24rpx;" @close="showLogout = false">
		  <view class="popup-confirm-custom-txt popup-confirm-custom-con">{{ $t('auth.confirmLogout') }}</view>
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
import { langData } from '@/utils/common'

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

const langArr = langData();
const outLoginModel = ref(false); 
const outLogin = () => {
	outLoginModel.value = true;
}
const commonUrl =  ref("../../static/mineImg/")
const menuGroupArr = computed(() => {
	return [
		{name: t('contract.real'), icon:commonUrl.value + 'card.png', page: '/pages/mine/user?type=mine',type:'url'},
		{name: t('common.langSetting'), icon:commonUrl.value + 'setting.png',  page: '/pages/home/index',type:'popup'},
		{name: t('auth.logout'), icon:commonUrl.value + 'setting.png',  page: '/pages/home/index',type:'logout'},
	]
})

//退出登录
const confirmOutLogin = () => {
	jumpPage('url','/')
	authStore.logout()
}

const jumpPage = (val,url) => {
	if(val == 'url'){
		uni.navigateTo({
			url:url
		})
		return;
	}
	val == 'popup' ? settingLangFunc() : showLogoutModel();
}


const showRefusePopup = ref(false);

const showSettingLang = ref(false);
const langInfo = ref(null)
const showSelectLang = (obj) => {
	showSettingLang.value = true;
	langInfo.value = obj;
}

const settingLangFunc = () => {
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
	const { code,msg } = await cancelAccount(userInfo.value);
	if(!handleIsCode(code)){
		toast.show(msg)
		return
	};
	toast.show(msg)
	jumpPage('url','/')
}

onLoad(() => {
	userInfo.value = userStore.userInfo
})	
</script>

<style scoped>
:deep(.whole-header-card-user-avatar .wd-img__image){
	border-radius: 50%;
}
</style>
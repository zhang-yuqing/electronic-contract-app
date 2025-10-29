<route lang="json5" type="page">
	{
		layout: 'default',
		style: {
			navigationBarTitleText: '', 
		},
	}
</route>
<template>
  <view class="register-container"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
    <Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
	<view class="">
		<wd-img src="../../static/images/lang.png" :mode="$t('common.img')" class="w-100 h-100 lang-img" @click="settingLanguage"></wd-img>
	</view>
    <view class="register-title">{{ $t('auth.login') }}</view>
	<!-- 登录表单区域 -->
    <view class="register-form">
      <!-- 切换选项：手机号/邮箱 -->
      <!-- <view class="register-tabs"> -->
        <!-- <wd-tab 
          v-model="activeTab" 
          :list="tabList" 
          @change="handleTabChange"
          :active-line-style="{ width: '50%', left: activeTab === 0 ? '0%' : '50%' }"
        ></wd-tab> -->
		<!-- <wd-tabs v-model="activeTab">
		  <block v-for="(item,i) in tabList" :key="i">
		    <wd-tab class="tab-item-text" :title="item.name"></wd-tab>
		  </block>
		</wd-tabs> -->
      <!-- </view> -->

      <!-- 手机号输入框 -->
      <view v-if="activeTab === 0" class="input-container">
        <view class="phone-prefix">
          <span>+ {{ areaCode }}</span>
          <wd-icon name="arrow-down" size="14" class="prefix-icon" />
        </view>
        <input 
          v-model="phoneNumber" 
          :placeholder="$t('common.placeholder') + $t('common.phone')" 
          type="number"
          class="phone-input"
          @input="validatePhone"
        ></input>
		<!-- <input
		  v-model="phoneNumber" 
		  :placeholder="$t('common.placeholder') + $t('common.phone')" 
		  type="number"
		  maxlength="11"
		  class="input"
		  @input="validatePhone"
		 /> -->
      </view>

      <!-- 邮箱输入框 -->
      <view v-if="activeTab === 1" class="input-container email-input">
        <input 
          v-model="email" 
          :placeholder="$t('common.placeholder') + $t('common.email')" 
          type="text"
          class="email-input-field"
          @input="validateEmail"
        ></input>
      </view>
	  
	  <view class="input-item">
	    <input 
	      type="password" 
	      v-model="password" 
	      :placeholder="$t('common.placeholder') + $t('auth.password')" 
		  autocomplete="off"
	      class="input"
	      @input="checkPasswordValidity"
	    />
	  </view>
		<!-- 忘记密码 -->
		<!-- <view class="text-right" @click="switchPage('')">
			{{ $t('auth.forgetPassword') }}
		</view> -->
      <!-- 协议同意选项 -->
      <view class="agreement">
        <wd-checkbox 
          v-model="agree" 
          shape="circle"
          class="agreement-checkbox"
        ></wd-checkbox>
        <text class="agreement-text">{{ $t('auth.tip1') }}</text>
        <text class="agreement-link" @click="showAgreement">{{ $t('auth.tip2') }}</text>
        <text class="agreement-text">{{ $t('auth.tip3') }}</text>
        <text class="agreement-link" @click="showPrivacy">{{ $t('auth.tip4') }}</text>
      </view>

      <!-- 登录按钮 -->
      <wd-button 
        class="next-btn" 
        :disabled="!canProceed"
        @click="goToNextStep"
      >
        {{$t('auth.login')}}
      </wd-button>

      <!-- 其他操作 -->
      <view class="flex mt-20rpx">
      	<view class="code" @click="jumpPage('/pages/login/codeLogin')">{{ $t('auth.codeLogin') }}</view>
      	<view class="text-right register" @click="jumpPage('/pages/register/index')">{{ $t('auth.register') }}</view>
      </view>
    </view>
	
    <!-- 企业注册按钮 -->
    <!-- <view class="enterprise-register">
      <wd-button 
        type="default" 
        shape="round"
        class="enterprise-btn"
        @click="goToEnterpriseRegister"
      >
        {{ $t('auth.enterpriseLogin') }}
      </wd-button>
    </view> -->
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
	<!-- 查看协议 -->
	<wd-popup v-model="agreement" custom-style="width:80vw;height:50vh;border-radius:24rpx;" @close="agreement = false">
		<!-- <rich-text :nodes="agreementUrl"></rich-text> -->
		<!-- // <web-view :src="agreementUrl"></web-view> -->
		<iframe :src="agreementUrl" frameborder="0" height="400"></iframe>
	</wd-popup>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { userLogin } from '@/service/index'
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { useAuthStore } from '@/store/auth'
import { useUserStore } from '@/store/user'
import { useToast } from 'wot-design-uni'
const toast = useToast()
const authStore = useAuthStore()
const userStore = useUserStore()

const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();
// console.log(safeAreaInsets,'---')
import { changeLanguage } from '../../locale'

import { langInfoData,handleIsCode } from '@/utils/common'



const headerObj = ref({
	name: '',
	url: "",
	isEmit: true
});
// 获取当前语言
// const { global } = useI18n()
// console.log(uni.getStorageSync('app-locale'))
// const currentLang = locale : { locale }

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

// 路由实例
const router = useRouter();

// 切换选项数据
const tabList = computed(() => {
	return [
		{ name: t('common.phone') },
		{ name: t('common.email') },
	]
}) ;

const langList = langInfoData();
const activeTab = ref(0);

// 表单数据
const phoneNumber = ref('');
const email = ref('');
const agree = ref(false);
// 密码数据
const password = ref('');
// 处理tab切换
const handleTabChange = (index) => {
  activeTab.value = index;
};

// 验证手机号
const validatePhone = (value) => {
  // 简单的手机号验证规则
  return value///^1[3-9]\d{9}$/.test(value);
};

// 验证邮箱
const validateEmail = (value) => {
  // 简单的邮箱验证规则
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

const checkPasswordValidity = () => {
	// console.log(!password.value)
	if(!password.value)return; 
}

// 计算是否可以登录
const canProceed = computed(() => {
  if (activeTab.value === 0) {
    return validatePhone(phoneNumber.value) && agree.value && password.value != '';
  } else {
    return validateEmail(email.value) && agree.value && password.value != '';
  }
});

// 导航返回
const jumpPage = (url) => {
  uni.navigateTo({
  	url:url,// '/pages/login/codeLogin'
  })
};


// 前往下一步
const goToNextStep = async() => {
	let type = activeTab.value === 0 ? 'phone' : 'email';
	let value = activeTab.value === 0 ? phoneNumber.value : email.value;
	// uni.switchTab({
	// 	url:'/pages/contractModule/index'
	// })
	let parame = {
		mobile: areaCode + phoneNumber.value,
		password: password.value,
		loginType: 1 ,//1-手机密码，2-手机验证码
	}
	const { code,data,msg } = await userLogin(parame)
	if(!handleIsCode(code)){ return }
	userStore.setUserInfo(data)
	authStore.setToken(data.token)
    uni.navigateTo({
		url: `/pages/contractModule/index`,
    });
};

// 前往密码登录
const goToPasswordLogin = () => {
    uni.navigateTo({
  		url: '/pages/login/index',
    });
};

// 前往企业注册
const goToEnterpriseRegister = () => {
  uni.navigateTo({
  	url: '/pages/login/index',
  });
};

const agreement = ref(false)
const agreementUrl = ref(false)
// 显示注册协议
const showAgreement = () => {
	agreement.value = true;
	agreementUrl.value = "http://www.passes.cc/termsService.html"
  // toast.show(t('auth.agreement'))
};

// 显示隐私协议
const showPrivacy = () => {
	agreement.value = true;
	agreementUrl.value = "http://www.passes.cc/privacy.html"
	// toast.show(t('auth.agreement'))
};

onLoad(() => {
	authStore.logout()
})
</script>

<style scoped lang="scss">

.lang-img{
	width: 40rpx;
	height: 40rpx;
	position: fixed;
	right: 30rpx;
	top: 170rpx;
}
.header-top{
	padding: 0 !important;
}
.register-container {
  padding-top: 80rpx;
  height: calc(100vh - 180rpx); // 100vh;
  overflow: hidden;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
}
.register-title{
	width: 100vw;
	height: 60rpx;
	padding: 0 30rpx;
	margin-top: 65rpx;
	font-family: PingFang-SC-Bold;
	font-size: 60rpx;
	color: #333333;
}
.register-form {
  flex: 1;
  padding: 80rpx 30rpx 0;
  box-sizing: border-box;
}
.code{
	color: #3355FF;
	font-size: 28rpx;
}
.register{
	font-size: 28rpx;
	margin-left: auto;
}
.register-tabs {
  height: 50rpx;
  font-family: PingFang-SC-Bold;
  font-size: 30rpx !important;
  color: #3355FF;
  line-height: 50rpx;
  margin-bottom: 70rpx;
  max-width: 32vw;
  ::v-deep .wd-tab {
    --wd-tab-active-color: #3355FF !important;
    --wd-tab-inactive-color: #86909c;
    --wd-tab-font-size: 32rpx;
    --wd-tab-active-line-height: 6rpx;
    --wd-tab-active-line-color: #3355FF !important;
  }
  ::v-deep .is-active{
	  color: #3355FF !important;
  }
  ::v-deep .wd-tabs__nav-item-text{
	  font-size: 30rpx;
  }
  ::v-deep .wd-tabs__line{
	  width: 40rpx !important;
	  margin-top: 24rpx !important;
	  background-color: #3355FF !important;
	  bottom: 0 !important;
  }
}

 .input-item {
   margin: 40rpx 0;
 }
 
 .input {
   width: 100%;
   height: 80rpx;
   border-bottom: 1px solid #eeeeee;
   font-size: 32rpx;
   padding: 0 10rpx;
 }
.input-no-bor{
	border-bottom: none !important;
}
.input-container {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 10rpx;
  // margin-top: 20rpx;
  .phone-prefix {
    display: flex;
    align-items: center;
    color: #333333;
    font-size: 32rpx;
    margin-right: 20rpx;
    
    .prefix-icon {
      margin-left: 10rpx;
      color: #86909c;
    }
  }
  
  .phone-input {
    flex: 1;
    font-size: 32rpx;
    ::v-deep .wd-input__control {
      font-size: 32rpx;
	  font-family: PingFang-SC-Medium;
      height: 48rpx;
      line-height: 48rpx;
    }
  }
}

.email-input {
  .email-input-field {
	  flex: 1;
	  font-size: 32rpx;
    ::v-deep .wd-input__control {
	  font-family: PingFang-SC-Medium;
      font-size: 32rpx;
      height: 48rpx;
      line-height: 48rpx;
    }
  }
}

.agreement {
  display: flex;
  align-items: center;
  margin-top: 40rpx;
  font-size: 26rpx;
  flex-wrap: wrap;
  
  .agreement-checkbox {
    margin-right: 0rpx;
    
    ::v-deep .wd-checkbox__icon {
      width: 28rpx;
      height: 28rpx;
    }
  }
  
  .agreement-text {
    color: #86909c;
    margin-right: 5rpx;
  }
  
  .agreement-link {
    color: #3355FF;
    margin-right: 5rpx;
  }
  ::v-deep .wd-checkbox__shape{
	    width:30rpx !important;
		height:30rpx !important;
		color: #3355FF !important; //#c9d0ff;
	}
}

.next-btn { 
  margin-top: 60rpx;
  width: 100%;
  height: 90rpx !important;
  line-height: 90rpx;
  font-size: 32rpx !important;
  background-color: #3355FF;
  color: #ffffff;
  border-radius: 10rpx !important;
  
  ::v-deep &.is-primary{
  	  background-color: #3355FF !important;
  }
  ::v-deep &.is-disabled {
    background-color: #3355FF; //#c9d0ff;
	opacity: 0.5;
  }
}

.other-login {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 30rpx;
  color: #86909c;
  font-size: 26rpx;
  
  .login-arrow {
    margin-left: 10rpx;
    color: #86909c;
  }
}

.enterprise-register {
  padding: 30rpx;
  padding-bottom: 48rpx;
  margin-top: auto;
  font-family: PingFang-SC-Medium;
  .enterprise-btn {
    width: 100%;
    height: 90rpx;
    line-height: 90rpx;
    font-size: 32rpx;
    border-radius: 10rpx;
    border: 1px solid #ddd;
    color: #303133;
    background-color: transparent;
  }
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
.alone-list-con,.list-con{
	font-family: PingFang-SC-Bold;
	width: calc(100vw - 120rpx);
	height: 98rpx;
	padding: 0 30rpx;
	line-height: 98rpx;
	display: flex;
	position: relative;
}
.alone-list-con-text{
	font-family: PingFang-SC-Bold;
	font-size: 28rpx;
	color: #333333;
}
</style>

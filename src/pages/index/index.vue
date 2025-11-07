<template>
  <view class="common-page-container1" :style="{ marginTop: safeAreaInsets?.top + 'px' }">
	<view class="language">
		<wd-img src="../../static/images/lang.png" :mode="$t('common.img')" class="w-100 h-100 login-lang-img" @click="settingLanguage"></wd-img>
	</view>
    <view class="common-page-title">{{ $t('auth.login') }}</view>
	<!-- 登录表单区域 -->
    <view class="common-page-from">

      <!-- 手机号输入框 -->
      <view class="login-input-container">
        <view class="login-input-phone-prefix">
          <span>+ {{ areaCode }}</span>
          <wd-icon name="arrow-down" size="14" class="login-input-prefix-icon" />
        </view>
        <input 
          v-model="phoneInfo" 
          :placeholder="$t('common.placeholder') + $t('common.phone')" 
          type="number"
          class="input-style"
          @input="validPhone"
        ></input> 
      </view>

	  <view class="common-input-item" v-if="!isLoginCode">
	    <input 
	      type="password" 
	      v-model="password" 
	      :placeholder="$t('common.placeholder') + $t('auth.password')" 
		  autocomplete="off"
	      class="common-input"
	      @input="passwordValid"
	    />
	  </view>
	  <view class="common-input-item p-relative" v-else>
	    <input 
	      type="input" 
	      v-model="password" 
	      :placeholder="$t('common.placeholder') + $t('auth.code')" 
	  		  autocomplete="off"
	      class="common-input"
	    />
	  		<view class="code-text-style" @click="getPhoneCode" 
	  		:style="isGetResCode == true ? 'top:0' : 'top:24rpx'">
	  			{{ isGetResCode == true ? countdownTime + codeCon : $t('auth.getCode')}}
	  		</view>
	  </view>
      <!-- 协议 -->
      <view class="agreement-con">
        <wd-checkbox 
          v-model="agree" 
          shape="circle"
          class="agreement-checkbox-style"
        ></wd-checkbox>
        <text class="agreement-con-style">{{ $t('auth.tip1') }}</text>
        <text class="agreement-btn-style" @click="openAgreement('terms')">{{ $t('auth.tip2') }}</text>
        <text class="agreement-con-style">{{ $t('auth.tip3') }}</text>
        <text class="agreement-btn-style" @click="openAgreement('privacy')">{{ $t('auth.tip4') }}</text>
      </view>

      <!-- 登录按钮 -->
      <wd-button 
        class="common-submit-btn" 
        :disabled="!isClickLogin"
        @click="loginFunc"
      >
        {{$t('auth.login')}}
      </wd-button>

      <!-- 其他操作 -->
      <view class="flex mt-20rpx">
      	<view class="font-size-blue-style" @click="isLoginCode == false ? (isLoginCode = true,password = '') : isLoginCode = false">{{ isLoginCode == true ? $t('auth.passwordLogin') : $t('auth.codeLogin') }}</view>
      	<view class="text-right row-right-con" @click="clickJumpPage('/pages/register/index')">{{ $t('auth.register') }}</view>
      </view>
    </view>
	
	<!-- 多语言 -->
	<wd-popup v-model="showLangModel" position="bottom" custom-style="height: 60vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
		<view class="flex flex-col h-full p-relative">
			<view class="flex popup-style justify-center items-center h-70px relative">
				<wd-text :text="$t('common.langSetting')" size="16px" bold />
				
				<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
					@click="showLangModel = false" />
			</view>
			<view class="bg-#ffffff list-con-radius">
				<view class="list-con" v-for="(item,i) in langList" :key="i" @click="showSelectLang(item)">
					<view class="alone-list-con-text">
						{{ item.name }}
					</view>
				</view>
			</view>
		</view>
	</wd-popup>	
	<!-- 切换语言 -->
	<wd-popup v-model="settingLangModel" custom-style="width:78vw;height:300rpx;border-radius:24rpx;" @close="settingLangModel = false">
	  <view class="popup-confirm-custom-txt">{{ $t('common.changeLanguages') + ':' + langObj.name  }}</view>
	  <view class="flex">
	  	<view class="popup-confirm-flex-btn" @click="switchLang">
	  		{{ $t('common.confirm') }}
	  	</view>
		<view class="popup-confirm-flex-btn" @click="settingLangModel = false">
			{{ $t('common.thinking') }}
		</view>
	  </view>
	</wd-popup>
	<!-- 协议 -->
	<wd-popup v-model="agreementModel" custom-style="width:85vw;height:70vh;border-radius:24rpx;" @close="agreementModel = false">
		<iframe :src="agreementUrl" frameborder="0" height="580" width="330"></iframe>
	</wd-popup>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { userLogin,getVerificationCode } from '@/service/index'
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

import { langData,handleIsCode } from '@/utils/common'

const langObj = ref(null)
const langList = langData();
const showLangModel = ref(false);
const settingLangModel = ref(false);
const showSelectLang = (obj) => {
	settingLangModel.value = true;
	langObj.value = obj;
}
const settingLanguage = () => {
	showLangModel.value = true;
}
// 切换语言
const switchLang = () => { 
	settingLangModel.value = false;
	showLangModel.value = false;
	changeLanguage(langObj.value.value)
}


// 表单
const phoneInfo = ref('');
const email = ref('');
const agree = ref(false);
const password = ref('');

// 验证手机号
const validPhone = (value) => {
  return value;
};

const passwordValid = () => {
	if(!password.value)return; 
}

// 是否可以登录
const isClickLogin = computed(() => {
    return validPhone(phoneInfo.value) && agree.value && password.value != '';
});

//登录方式密码&验证码
const isLoginCode = ref(false)

//验证码显示
const codeCon = ref(t('auth.timeCode'))

// 倒计时
const countdownTime = ref(60);
const isGetResCode = ref(false)
const startCountdownFunc = () => {
  const timer = setInterval(() => {
    if (countdownTime.value > 0) {
      countdownTime.value--;
    } else {
      clearInterval(timer);
    }
	if (countdownTime.value == 0){
		isGetResCode.value = false;
	}
  }, 1000);
};

const getPhoneCode = async () => {
	if(!phoneInfo.value){
		toast.show(t('common.placeholder') + t('auth.phone'))
		return
	}
	countdownTime.value = 60;	
	isGetResCode.value = true;	
	startCountdownFunc();
	const parame = {
		mobile: areaCode + phoneInfo.value,
		sceneId: 2, //1-注册，2-登录
	}
	const { code,data,msg } = await getVerificationCode(parame)
	if(!handleIsCode(code)){ return }
	toast.success(msg)
	password.value = data.verifyCode
}

const loginFunc = async() => {
	let parame = isLoginCode.value == false ? {
		mobile: areaCode + phoneInfo.value,
		password: password.value,
		loginType: 1,//1-手机密码，2-手机验证码
	} : {
		mobile: areaCode + phoneInfo.value,
		verifyCode: password.value,
		loginType: 2 ,//1-手机密码，2-手机验证码
	}
	const { code,data,msg } = await userLogin(parame)
	if(!handleIsCode(code)) return;
	userStore.setUserInfo(data)
	authStore.setToken(data.token)
    clickJumpPage(`/pages/contractModule/index`);
};

const agreementModel = ref(false)
const agreementUrl = ref(false)
const openAgreement = (type) => {
	agreementModel.value = true;
	agreementUrl.value = type == "terms" ? "http://www.passes.cc/termsService.html" : "http://www.passes.cc/privacy.html"
};
 
const clickJumpPage = (url) => {
	uni.navigateTo({
		url:url,
	})
};


onLoad(() => {
	authStore.logout()
})
</script>

<style scoped lang="scss">
.input-style {
    flex: 1;
    font-size: 32rpx;
    ::v-deep .wd-input__control {
      font-size: 32rpx;
	  font-family: PingFang-SC-Medium;
      height: 48rpx;
      line-height: 48rpx;
    }
}

.agreement-con {
  display: flex;
  align-items: center;
  margin-top: 40rpx;
  font-size: 26rpx;
  flex-wrap: wrap;
  
  ::v-deep .wd-checkbox__shape{
	    width:30rpx !important;
		height:30rpx !important;
		color: #3355FF !important; //#c9d0ff;
	}
}

.agreement-checkbox-style {
    margin-right: 0rpx;
    ::v-deep .wd-checkbox__icon {
      width: 28rpx;
      height: 28rpx;
    }
}
.agreement-con-style {
    color: #86909c;
    margin-right: 5rpx;
}
.agreement-btn-style {
    color: #3355FF;
    margin-right: 5rpx;
}
.common-submit-btn { 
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

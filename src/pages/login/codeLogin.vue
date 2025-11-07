<route lang="json5" type="page">
	{
		layout: 'default',
		style: {
			navigationBarTitleText: '', 
		},
	}
</route>
<template>
  <view class="common-page-container1"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
	<Header :headerInfo="headerObj" @headerEvent="goToPasswordLogin"></Header>
    <view class="common-page-title">{{ $t('auth.login') }}</view>
	<!-- 登录表单区域 -->
    <view class="common-page-from">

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
          maxlength="11"
          class="phone-input"
          @input="validatePhone"
        ></input><!--phone-input-->
      </view>

	  
	  <view class="input-item p-relative">
	    <input 
	      type="input" 
	      v-model="password" 
	      :placeholder="activeTab === 1 ? $t('common.placeholder')  + $t('auth.password') : $t('common.placeholder') + $t('auth.code')" 
		  autocomplete="off"
	      class="input"
	      @input="checkPasswordValidity"
	    />
		<view class="code-text-style" v-if="activeTab !== 1" @click="getCode" 
		:style="isGetRes == true ? 'top:0' : 'top:24rpx'">
			{{ isGetRes == true ? countdown + codeText : $t('auth.getCode')}}
		</view>
	  </view>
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
      	<view class="code w-50" @click="jumpPage('/pages/login/index')">{{ $t('auth.passwordLogin') }}</view>
      	<view class="text-right w-50 register" @click="jumpPage('/pages/register/index')">{{ $t('auth.register') }}</view>
      </view>
    </view>
    <!-- 查看协议 -->
    <wd-popup v-model="agreement" custom-style="width:80vw;height:50vh;border-radius:24rpx;" @close="agreement = false">
    	<iframe :src="agreementUrl" frameborder="0" height="400"></iframe>
    </wd-popup>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { userLogin,getVerificationCode } from '@/service/index'
import { useI18n } from 'vue-i18n';
import { handleIsCode } from '@/utils/common'
import { useToast } from 'wot-design-uni'
import { useAuthStore } from '@/store/auth'
import { useUserStore } from '@/store/user'
const toast = useToast()
const { t } = useI18n(); // 获取 t 函数

const authStore = useAuthStore()
const userStore = useUserStore()

const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
const headerObj = ref({
	name: '',
	url: "",
	isEmit: true
});
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();
// console.log(safeAreaInsets,'---')
// 路由实例
const router = useRouter();

// 切换选项数据
const tabList = computed(() => {
	return [
		{ name: t('common.phone') },
		{ name: t('common.email') },
	]
}) ;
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
  return value;
};

// 验证邮箱
const validateEmail = (value) => {
  // 简单的邮箱验证规则
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

const checkPasswordValidity = () => {
	if(!password.value)return; 
}

//验证码显示
const codeText = ref(t('auth.timeCode'))

// 倒计时
const countdown = ref(60);
const isGetRes = ref(false)
// 开始倒计时
const startCountdown = () => {
  const timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      clearInterval(timer);
    }
	if (countdown.value == 0){
		isGetRes.value = false;
	}
  }, 1000);
};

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
  	url: url,
  })
};

//获取验证码
const getCode = async () => {
	if(!phoneNumber.value){
		toast.show(t('common.placeholder') + t('auth.phone'))
		return
	}
	countdown.value = 60;	
	isGetRes.value = true;	
	startCountdown();
	const parame = {
		mobile: areaCode + phoneNumber.value,
		sceneId: 2, //1-注册，2-登录
	}
	const { code,data,msg } = await getVerificationCode(parame)
	if(!handleIsCode(code)){ return }
	toast.success(msg)
	password.value = data.verifyCode
}
// 前往下一步
const goToNextStep = async () => {
	let type = activeTab.value === 0 ? 'phone' : 'email';
	let value = activeTab.value === 0 ? phoneNumber.value : email.value;
	let parame = {
		mobile: areaCode + phoneNumber.value,
		verifyCode: password.value,
		loginType: 2 ,//1-手机密码，2-手机验证码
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
};

// 显示隐私协议
const showPrivacy = () => {
	agreement.value = true;
	agreementUrl.value = "http://www.passes.cc/privacy.html"
};

</script>

<style scoped lang="scss">
.header-top{
	padding: 0 !important;
}
 
.code{
	color: #3355FF;
	font-size: 28rpx;
}
.register{
	font-size: 28rpx;
}
//#1db954

 .input-item {
   margin: 40rpx 0;
 }
 .input-no-bor{
 	border-bottom: none !important;
 }
 .input {
   width: 100%;
   height: 80rpx;
   border-bottom: 1px solid #eeeeee;
   font-size: 32rpx;
   padding: 0 10rpx;
 }
 
.input-container {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding-bottom: 15rpx;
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

</style>

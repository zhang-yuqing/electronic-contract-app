<route lang="json5" type="page">
	{
		layout: 'default',
		style: {
			navigationBarTitleText: '', 
			BackgroundColor: "#fff"
		},
	}
</route>
<template>
  <view class="common-page-container1"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
    <Header :headerInfo="headerObj" @headerEvent="goToPasswordLogin"></Header>
	<view class="common-page-title"> {{ $t('auth.register') }} </view>
	<!-- 注册表单区域 -->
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
          class="phone-input"
          @input="validatePhone"
        ></input>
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

      <!-- 下一步按钮 -->
      <wd-button 
        class="next-btn" 
        :disabled="!canProceed"
        @click="goToNextStep"
      >
        {{ $t('common.next') }}
      </wd-button>

      <!-- 其他登录方式 -->
      <view class="other-login" @click="goToPasswordLogin">
        <text>{{ $t('auth.accountPassword') }}</text>
        <wd-icon name="arrow-right" size="16" class="login-arrow" />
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
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();
// console.log(safeAreaInsets,'---')
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
// 路由实例
const router = useRouter();
const headerObj = ref({
	name: '',
	url: "",
	isEmit: true
});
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

// 处理tab切换
const handleTabChange = (index) => {
  activeTab.value = index;
};

// 验证手机号
const validatePhone = (value) => {
  // 简单的手机号验证规则
  return value //^1[3-9]\d{9}$/.test(value);
};

// 验证邮箱
const validateEmail = (value) => {
  // 简单的邮箱验证规则
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

// 计算是否可以继续下一步
const canProceed = computed(() => {
  if (activeTab.value === 0) {
    return validatePhone(phoneNumber.value) && agree.value;
  } else {
    return validateEmail(email.value) && agree.value;
  }
});

// 导航返回
const navigateBack = () => {
  router.back();
};

// 处理语言切换
const handleLanguage = () => {
  uni.showToast('语言切换功能待实现');
};

// 前往下一步
const goToNextStep = () => {
	let type = activeTab.value === 0 ? 'phone' : 'email';
	let value = activeTab.value === 0 ? phoneNumber.value : email.value;
    uni.navigateTo({
		url: `/pages/register/verifyCode?type=${type}&account=${value}`,
    });
};

// 前往密码登录
const goToPasswordLogin = () => {
  uni.navigateTo({
  	url:'/pages/login/index'
  })
};

// 前往企业注册
const goToEnterpriseRegister = () => {
	uni.navigateTo({
		url:'/pages/login/index'
	})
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

onLoad(() => {
	
})
</script>

<style scoped lang="scss">
.header-top{
	padding: 0 !important;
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
    font-size: 30rpx;
    ::v-deep .wd-input__control {
      font-size: 30rpx;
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

</style>

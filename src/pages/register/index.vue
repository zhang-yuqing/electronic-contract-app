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
  <view class="register-container"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
    <Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
	<view class="register-title"> {{ $t('auth.register') }} </view>
	<!-- 注册表单区域 -->
    <view class="register-form">
      <!-- 切换选项：手机号/邮箱 -->
      <view class="register-tabs">
        <!-- <wd-tab 
          v-model="activeTab" 
          :list="tabList" 
          @change="handleTabChange"
          :active-line-style="{ width: '50%', left: activeTab === 0 ? '0%' : '50%' }"
        ></wd-tab> -->
		<wd-tabs v-model="activeTab">
		  <block v-for="(item,i) in tabList" :key="i">
		    <wd-tab :title="item.name"></wd-tab>
		  </block>
		</wd-tabs>
      </view>

      <!-- 手机号输入框 -->
      <view v-if="activeTab === 0" class="input-container">
        <view class="phone-prefix">
          <span>+86</span>
          <wd-icon name="arrow-down" size="14" class="prefix-icon" />
        </view>
        <input 
          v-model="phoneNumber" 
          :placeholder="$t('common.placeholder') + $t('common.phone')" 
          type="number"
          maxlength="11"
          class="phone-input"
          @input="validatePhone"
        ></input>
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

    <!-- 企业注册按钮 -->
    <view class="enterprise-register">
      <wd-button 
        type="default" 
        shape="round"
        class="enterprise-btn"
        @click="goToEnterpriseRegister"
      >
        {{ $t('auth.enterpriseLogin') }}
      </wd-button>
    </view>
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
  return /^1[3-9]\d{9}$/.test(value);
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

// 显示注册协议
const showAgreement = () => {
  uni.showToast('注册与使用协议待实现');
};

// 显示隐私协议
const showPrivacy = () => {
  uni.showToast('隐私协议待实现');
};

onLoad(() => {
	
})
</script>

<style scoped lang="scss">
.register-container {
  padding-top: 80rpx;
  height: calc(100vh - 80rpx); // 100vh;
  overflow: hidden;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
}
.header-top{
	padding: 0 !important;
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

.email-input {
  .email-input-field {
	  flex: 1;
	  font-size: 30rpx;
    ::v-deep .wd-input__control {
	  font-family: PingFang-SC-Medium;
      font-size: 30rpx;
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
</style>

<template>
  <view class="common-page-container1"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
    <Header :headerInfo="headerInfo" @headerEvent="jumpLogin" class="no-padding"></Header>
	<view class="common-page-title"> {{ $t('auth.register') }} </view>
    <view class="common-page-from">
      <view class="login-input-container">
        <view class="login-input-phone-prefix">
          <span>+ {{ areaCode }}</span>
          <wd-icon name="arrow-down" size="14" class="login-input-prefix-icon" />
        </view>
        <input 
          v-model="phoneValue" 
          :placeholder="$t('common.placeholder') + $t('common.phone')" 
          type="number"
          class="phone-input-con"
          @input="validPhoneFunc"
        ></input>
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

      <!-- 下一步 -->
      <wd-button 
        class="common-submit-btn" 
        :disabled="!isClickLogin"
        @click="nextGoPhoneCode"
      >
        {{ $t('common.next') }}
      </wd-button>

      <!-- 其他登录方式 -->
      <view class="common-other-login" @click="jumpLogin">
        <text>{{ $t('auth.accountPassword') }}</text>
        <wd-icon name="arrow-right" size="16" class="common-other-login-arrow" />
      </view>
    </view>

    <!-- 协议 -->
    <wd-popup v-model="agreementModel" custom-style="width:85vw;height:70vh;border-radius:24rpx;" @close="agreementModel = false">
    	<iframe :src="agreementUrl" frameborder="0" height="580" width="330"></iframe>
    </wd-popup>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
const { safeAreaInsets } = uni.getSystemInfoSync();
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
const router = useRouter();
const headerInfo = ref({
	name: '',
	url: "",
	isEmit: true
});

// 表单数据
const phoneValue = ref('');
const agree = ref(false);

const validPhoneFunc = (value) => {
  return value //^1[3-9]\d{9}$/.test(value);
};

const isClickLogin = computed(() => {
    return validPhoneFunc(phoneValue.value) && agree.value;
});

const nextGoPhoneCode = () => {
    uni.navigateTo({
		url: `/pages/register/phoneVerifyCode/index?type=phone&account=${phoneValue.value}`,
    });
};

const jumpLogin = () => {
  uni.navigateTo({
  	url:'/'
  })
};
 
const agreementModel = ref(false)
const agreementUrl = ref(false)
const openAgreement = (type) => {
	agreementModel.value = true;
	agreementUrl.value = type == "terms" ? "http://www.passes.cc/termsService.html" : "http://www.passes.cc/privacy.html"
};
 
</script>

<style scoped lang="scss">
.phone-input-con {
    flex: 1;
    font-size: 30rpx;
    ::v-deep .wd-input__control {
		font-size: 30rpx;
		font-family: PingFang-SC-Medium;
		height: 48rpx;
		line-height: 48rpx;
    }
}
.agreement-con {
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
.common-submit-btn { 
  ::v-deep &.is-primary{
  	  background-color: #3355FF !important;
  }
  ::v-deep &.is-disabled {
    background-color: #3355FF; //#c9d0ff;
	opacity: 0.5;
  }
}
</style>

<template>
  <view class="common-page-container1"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
	  <Header :headerInfo="headerObj" @headerEvent="switchPage"  class="no-padding"></Header>
    <view class="common-page-title">{{ pageTitle }}</view>
	<view class="register-tip mt-20rpx">
		{{ $t('auth.phoneCode') }} + {{ areaCode + phoneValue }}
	</view>
	<!-- 注册表单区域 -->
    <view class="common-register-form">
		<!-- 验证码输入框 --> 
		<VerificationCode 
		  :codeLength="6"
		  ref='resetCodeRef'
		  @complete="codeChangeComplete"
		/>
		<!-- 确认按钮 -->
		<SubmitBtn class="mt-60rpx" :btnInfo="{isdisabled:codeState,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
		
		<!-- 倒计时提示 -->
		<view class="countdown mt-20rpx" v-if="countdown > 0">
		  {{ countdown + $t('auth.timeCode')}} <!--秒后可重新获取验证码-->
		</view>
		<view class="resend mt-20rpx" v-else @click="onResend">
		  {{ $t('auth.regainCode') }}
		</view>
    </view>
  </view>
</template>

<script setup>
import { onLoad, onShow } from '@dcloudio/uni-app';
import { ref, computed, onMounted, watch, watchEffect,nextTick } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();
import { headerInfo } from 'wot-design-uni'
const toast = headerInfo()
import VerificationCode from '../../common/VerificationCode.vue';
import { handleIsCode } from '@/utils/common'
import { getVerificationCode } from '@/service/index'
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
const { safeAreaInsets } = uni.getSystemInfoSync();
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
const resetCodeRef = ref(null)
//标题
const pageTitle = computed(() => {
	return t('auth.phone')
})//('验证手机号');
 
const phoneValue = ref('******');
 
const switchPage = () => {
	router.push({
	  path: '/pages/register/index',
	});
};
const headerObj = ref({
 	name: '',
 	url: "/pages/register/index",
 	isEmit: true
});

const countdown = ref(60);
const codeState = ref(false);
const codeValue = ref('')

// 判断验证码完整性
const codeChangeComplete = (code,state) => {
	codeState.value = state;
	codeValue.value = code;
}


const onConfirm = () => {
	if (!codeState.value) return;
    uni.navigateTo({
    	url:`/pages/register/settingPwd/index?phone=${phoneValue.value}&code=${codeValue.value}`
    })
};

// 重新获取验证码
const onResend = () => {
  resetCodeRef.value.resetCode();
  // codeArray.value = ['', '', '', '', '', '']; 
  countdown.value = 60;
  countdownFunc();
  getCode(phoneValue.value)
};

// 倒计时
const countdownFunc = () => {
  const timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      clearInterval(timer);
    }
  }, 1000);
};

//获取验证码
const getCode = async (val) => {
	const { code,data,msg } = await getVerificationCode({sceneId: 1, mobile:areaCode + val})
	if(!handleIsCode(code)){return}
	toast.success(msg)
	nextTick(() => {
		codeValue.value = data.verifyCode;
		let codeData = data.verifyCode.split('')
		resetCodeRef.value.setCode(codeData)
		codeState.value = true
	})
}

onLoad(async (option) => {
	phoneValue.value = option.account;
	await getCode(option.account)
	countdownFunc();
})


</script>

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
    <view class="register-titles">{{ titleType }}</view>
	<view class="register-tip">
		{{ $t('auth.phoneCode') }} + {{ areaCode + accountInfo }}
	</view>
	<!-- 注册表单区域 -->
    <view class="register-form">
		<!-- 验证码输入框 --> 
		<VerificationCode 
		  :codeLength="6"
		  ref='resetVerificationCode'
		  @complete="onCodeComplete"
		/>
		<!-- 确认按钮 -->
		<SubmitBtn class="mt-60rpx" :btnInfo="{isdisabled:isCodeComplete,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
		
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

import { useToast } from 'wot-design-uni'
const toast = useToast()
import VerificationCode from '../common/VerificationCode.vue';

import { handleIsCode } from '@/utils/common'
import { getVerificationCode } from '@/service/index'
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();

const resetVerificationCode = ref(null)
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
//标题
const titleType = computed(() => {
	return t('auth.phone')
})//('验证手机号');
 
const accountInfo = ref('******');
 
// 导航返回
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
// 路由实例
const router = useRouter();

// 倒计时
const countdown = ref(60);

// 验证码是否填写完整
const isCodeComplete = ref(false);

//验证码
const codeValue = ref('')

// 监听验证码变化，判断是否填写完整
const onCodeComplete = (code,state) => {
	isCodeComplete.value = state;
	codeValue.value = code;
    // console.log('验证码输入完成:', code);
}


// 返回上一页
const onBack = () => {
  uni.navigateTo({
  	url:'/pages/register/index'
  })
};

// 确认按钮点击
const onConfirm = () => {
  if (isCodeComplete.value) {
	  
    // 这里可以添加验证码验证逻辑
    // console.log('验证码：', codeValue.value);
    // 验证成功后跳转到相应页面
    uni.navigateTo({
    	url:`/pages/register/setPassword?phone=${accountInfo.value}&code=${codeValue.value}`
    })
  }
};

// 重新获取验证码
const onResend = () => {
  // 重置验证码
  resetVerificationCode.value.resetCode();
  // codeArray.value = ['', '', '', '', '', '']; 
  // 重新开始倒计时
  countdown.value = 60;
  startCountdown();
  getCode(accountInfo.value)
  // 这里可以添加重新发送验证码的逻辑
  // console.log('重新发送验证码');
};

// 开始倒计时
const startCountdown = () => {
  const timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      clearInterval(timer);
    }
  }, 1000);
};

// 页面挂载时开始倒计时
onMounted(() => {
  startCountdown();
});

//获取验证码
const getCode = async (val) => {
	const { code,data,msg } = await getVerificationCode({sceneId: 1, mobile:areaCode + val})
	if(!handleIsCode(code)){return}
	toast.success(msg)
	nextTick(() => {
		codeValue.value = data.verifyCode;
		let codeData = data.verifyCode.split('')
		resetVerificationCode.value.setCode(codeData)
		isCodeComplete.value = true
	})
}

onLoad(async (option) => {
	titleType.value = option.type == 'phone' ? t('auth.phone') : t('auth.phone');	//'验证邮箱';
	accountInfo.value = option.account;
	await getCode(option.account)
})


</script>

<style scoped lang="scss">
.register-container {
  padding-top: 80rpx;
  height: calc(100vh - 150rpx); // 100vh;
  overflow: hidden;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
}
.header-top{
	padding: 0 !important;
}
.register-titles{
	width:calc(100vw - 60rpx);// 100vw;
	// height: 60rpx;
	padding: 0 30rpx;
	margin-top: 65rpx;
	font-family: PingFang-SC-Bold;
	font-size: 60rpx;
	display: block !important;
	color: #333333;
}
.register-tip{
	margin-top: 20rpx;
}
.container {
  display: flex;
  flex-direction: column;
  padding: 20rpx 30rpx;
  background-color: #ffffff;
  min-height: 100vh;
}
</style>

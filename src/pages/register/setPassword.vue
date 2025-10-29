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
    <view class="register-title">{{ titleType }}</view>
	<view class="register-tip">
		<!-- 请输入（密码规则） -->
		{{ $t('common.placeholder') + "(" + $t('auth.pwdRules') + ":" + $t('auth.passwordLength') + ")" }}
	</view>
	<!-- 注册表单区域 -->
    <view class="register-form">
		  <!-- 密码输入区域 -->
		     <view class="input-container">
		       <!-- 密码输入框 -->
		       <view class="input-item">
		         <input 
		           type="password" 
		           v-model="password" 
		          :placeholder="$t('auth.enterPassword')" 
		           class="input"
		           @input="checkPasswordValidity"
		         />
		       </view>
		       
		       <!-- 确认密码输入框 -->
		       <view class="input-item">
		         <input 
		           type="password" 
		           v-model="confirmPassword" 
		           :placeholder="$t('auth.confirmPassword')" 
		           class="input"
		           @input="checkPasswordMatch"
		         />
		       </view>
		       
		       <!-- 
		       <view v-if="password.length > 0" class="password-strength">
		         <view class="strength-label">密码强度：</view>
		         <view class="strength-bars">
		           <view 
		             class="strength-bar" 
		             :class="{'weak': strength >= 1, 'medium': strength >= 2, 'strong': strength >= 3}"
		           ></view>
		           <view 
		             class="strength-bar" 
		             :class="{'medium': strength >= 2, 'strong': strength >= 3}"
		           ></view>
		           <view 
		             class="strength-bar" 
		             :class="{'strong': strength >= 3}"
		           ></view>
		         </view>
		         <view class="strength-text">{{ strengthText }}</view>
		       </view>密码强度提示 -->
		       
		       <!-- 错误提示 -->
		       <view v-if="showError" class="error-message">
		         <!-- <uni-icons type="warn" size="16" color="#ff4d4f"></uni-icons> -->
		         <text>{{ errorMessage }}</text>
		       </view>
		     </view>
		<!-- 确认按钮 -->
		<SubmitBtn class="mt-60rpx" :btnInfo="{isdisabled:passwordsMatch,btnText: $t('common.confirm')}" @click="onConfirm"></SubmitBtn>
    </view>
  </view>
</template>

<script setup>
import { onLoad, onShow } from '@dcloudio/uni-app';
import { ref, computed, onMounted, watch, watchEffect } from 'vue';
import { useRouter } from 'vue-router';

import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数

import { useToast } from 'wot-design-uni'
const toast = useToast()

import { uaerRegister } from '@/service/index'

import { handleIsCode } from '@/utils/common'
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 

//标题
const titleType = computed(() => {
	return t('auth.settingPwd')
}) //ref('设置密码');
 
const accountInfo = ref('******');
 
// 导航返回
const switchPage = () => {
	uni.navigateTo({
		url: '/pages/register/index',
	});
};
 const headerObj = ref({
 	name: '',
 	url: "/pages/register/index",
 	isEmit: true
 });
// 路由实例
const router = useRouter();
const registerInfo = ref({
	mobile: null,
	password: null,
	verifyCode: null,
	password: "",
	confirmPassword: "",
})

// 密码数据
const password = ref('');
const confirmPassword = ref('');

// 密码验证状态
const passwordValid = ref(false);
const passwordsMatch = ref(false);
const showError = ref(false);
const errorMessage = ref('');
const strength = ref(0);
const strengthText = ref('');

// 检查密码强度
const checkPasswordValidity = () => {
  // 简单的密码强度检测逻辑
  let score = 0;
  
  // 长度检查
  if (password.value.length >= 6) score++;
  if (password.value.length >= 10) score++;
  
  // 复杂度检查
  if (/[A-Z]/.test(password.value) && /[a-z]/.test(password.value)) score++;
  if (/[0-9]/.test(password.value)) score++;
  if (/[^A-Za-z0-9]/.test(password.value)) score++;
  
  // 限制最高强度为3
  strength.value = Math.min(score, 3);
  
  // 设置强度文本
  switch(strength.value) {
    case 0:
      strengthText.value = '未输入';
      break;
    case 1:
      strengthText.value = '弱';
      break;
    case 2:
      strengthText.value = '中';
      break;
    case 3:
      strengthText.value = '强';
      break;
  }
  
  // 基本密码验证（至少6位）
  if (password.value.length < 6) {
    setError(t('auth.passwordLength'));//'密码长度不能少于6位'
    passwordValid.value = false;
  } else {
    passwordValid.value = true;
    // 如果已经输入了确认密码，检查是否匹配
    if (confirmPassword.value.length > 0) {
      checkPasswordMatch();
    } else {
      clearError();
    }
  }
};

// 检查密码是否匹配
const checkPasswordMatch = () => {
  if (password.value !== confirmPassword.value) {
    setError(t('auth.isPassword'));//'两次输入的密码不一致'
    passwordsMatch.value = false;
  } else {
    passwordsMatch.value = true;
    clearError();
  }
};

// 设置错误信息
const setError = (message) => {
  errorMessage.value = message;
  showError.value = true;
};

// 清除错误信息
const clearError = () => {
  showError.value = false;
  errorMessage.value = '';
};

// 能否提交（密码有效且两次输入一致）
const canSubmit = computed(() => {
  return passwordValid.value && passwordsMatch.value;
});


// 返回上一页
const onBack = () => {
  uni.navigateTo({
  	url:'/pages/register/index'
  })
};

// 确认按钮点击
const onConfirm = async () => {
	registerInfo.value.password = password.value
	registerInfo.value.confirmPassword = confirmPassword.value
	console.log(registerInfo.value)
	const { code,data,msg } = await uaerRegister(registerInfo.value)
	if(!handleIsCode(code)){ return }
    // 验证成功后跳转到相应页面
    uni.navigateTo({
    	url:'/pages/login/index'
    })
};

onLoad((query) => {
	registerInfo.value.mobile =  areaCode + query.phone
	registerInfo.value.verifyCode = query.code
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
	.register-tip{
		padding-right: 24rpx;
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
.container {
  display: flex;
  flex-direction: column;
  padding: 20rpx 30rpx;
  background-color: #ffffff;
  min-height: 100vh;
}

 .input-container {
   flex: 1;
 }
 
 .input-item {
   margin-bottom: 40rpx;
 }
 
 .input {
   width: 100%;
   height: 80rpx;
   border-bottom: 1px solid #eeeeee;
   font-size: 32rpx;
   padding: 0 10rpx;
 }
 
 .password-strength {
   margin: 20rpx 0 40rpx;
   font-size: 26rpx;
 }
 
 .strength-label {
   color: #666666;
   margin-bottom: 10rpx;
 }
 
 .strength-bars {
   display: flex;
   gap: 10rpx;
   margin-bottom: 10rpx;
 }
 
 .strength-bar {
   flex: 1;
   height: 8rpx;
   background-color: #eeeeee;
   border-radius: 4rpx;
 }
 
 .strength-bar.weak {
   background-color: #ff4d4f;
 }
 
 .strength-bar.medium {
   background-color: #faad14;
 }
 
 .strength-bar.strong {
   background-color: #52c41a;
 }
 
 .strength-text {
   color: #666666;
 }
 
 .error-message {
   color: #ff4d4f;
   font-size: 26rpx;
   display: flex;
   align-items: center;
   gap: 10rpx;
   margin-top: -20rpx;
   margin-bottom: 20rpx;
 }
 
 .confirm-btn {
   width: 100%;
   height: 98rpx;
   line-height: 98rpx;
   background-color: #9290fe;
   color: #ffffff;
   font-size: 34rpx;
   border-radius: 49rpx;
   margin-top: 60rpx;
   margin-bottom: 40rpx;
 }
 
 .confirm-btn:disabled {
   background-color: #c9c8f9;
   color: #f0f0f0;
 }
</style>

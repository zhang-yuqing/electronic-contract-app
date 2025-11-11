<template>
<view class="common-page-container1"  :style="{ marginTop: safeAreaInsets?.top + 'px' }">
	<Header :headerInfo="headerInfo" @headerEvent="switchPage" class="no-padding"></Header>
    <view class="common-page-title">{{ pageTitle }}</view>
	<view class="register-tip mt-30rpx">
		{{ $t('common.placeholder') + "(" + $t('auth.pwdRules') + ":" + $t('auth.passwordLength') + ")" }}
	</view>
    <view class="common-register-form">
		<view class="flex-1">
		    <view class="mb-30rpx">
				<input 
					type="password" 
					v-model="password" 
					:placeholder="$t('auth.enterPassword')" 
					class="common-input"
					@input="checkPasswordValidity"
				/>
		    </view>
		    <view class="mb-30rpx">
				<input 
					type="password" 
					v-model="confirmPassword" 
					:placeholder="$t('auth.confirmPassword')" 
					class="common-input"
					@input="checkPasswordMatch"
				/>
		    </view>
			<view v-if="showErrorInfo" class="common-error-message">
				<text>{{ errorTextMsg }}</text>
			</view>
		</view>
		<SubmitBtn class="mt-60rpx" :btnInfo="{isdisabled:pwdMatch,btnText: $t('common.confirm')}" @click="onConfirm"></SubmitBtn>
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

import { handleIsCode ,validatePasswordFunc } from '@/utils/common'
// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync();
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 

//标题
const pageTitle = computed(() => {
	return t('auth.settingPwd')
}) //ref('设置密码');
 
const accountInfo = ref('******');
 
// 导航返回
const switchPage = () => {
	uni.navigateTo({
		url: '/pages/register/index',
	});
};
 const headerInfo = ref({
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
const pwdValid = ref(false);
const pwdMatch = ref(false);
const showErrorInfo = ref(false);
const errorTextMsg = ref('');

// 检查密码
const checkPasswordValidity = () => {
  const result = validatePasswordFunc(password.value);
  if(!result.valid){
    setError(t('auth.passwordLength'));//'密码长度不能少于6位'
    pwdValid.value = false;
  } else {
    pwdValid.value = true;
    if (confirmPassword.value.length > 0) {
      checkPasswordMatch();
    } else {
      clearError();
    }
  }
};

// 密码是否匹配
const checkPasswordMatch = () => {
  if (password.value !== confirmPassword.value) {
    setError(t('auth.isPassword'));//'两次输入的密码不一致'
    pwdMatch.value = false;
  } else {
    pwdMatch.value = true;
    clearError();
  }
};

// 错误信息
const setError = (message) => {
  errorTextMsg.value = message;
  showErrorInfo.value = true;
};

// 清除错误信息
const clearError = () => {
  showErrorInfo.value = false;
  errorTextMsg.value = '';
};

// 确认按钮点击
const onConfirm = async () => {
	registerInfo.value.password = password.value
	registerInfo.value.confirmPassword = confirmPassword.value
	const { code,data,msg } = await uaerRegister(registerInfo.value)
	if(!handleIsCode(code)){ return }
    // 验证成功后跳转到相应页面
    uni.navigateTo({
    	url:'/'
    })
};

onLoad((query) => {
	registerInfo.value.mobile =  areaCode + query.phone
	registerInfo.value.verifyCode = query.code
})

</script>


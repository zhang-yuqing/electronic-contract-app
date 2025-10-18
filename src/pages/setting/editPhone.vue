<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="jumpPage('/pages/contractModule/index')"></Header>
		<view class="edit-con" v-if="isEdit">
			<view class="tip-con">
				当前手机号：15687465974
			</view>
			<view class="verify-code-style">
				<view class="input-item p-relative">
				  <input 
				    type="code" 
				    v-model="code" 
				    placeholder="请输入验证码" 
					autocomplete="off"
				    class="input"
				  />
				  <view class="code-text-style" @click="getCode">
				  		获取验证码
				  </view>
				</view>
			</view>
		<view class="sub-btn mt-60rpx">
			<SubmitBtn :btnInfo="{isdisabled:code != '' ? true:false,btnText:'下一步'}" @click="nextEvent" />
		</view>
		</view>
		<view class="edit-con" v-else>
			<view class="new-phone">
				绑定新手机号
			</view>
			<view class="verify-code-style">
				<view class="input-item p-relative">
				  <input 
				    type="code" 
				    v-model="phone" 
				    placeholder="请输入手机号" 
					autocomplete="off"
				    class="input"
				  />
				</view>
			</view>
			<view class="verify-code-style">
				<view class="input-item p-relative">
				  <input 
				    type="code" 
				    v-model="code" 
				    placeholder="请输入验证码" 
					autocomplete="off"
				    class="input"
				  />
				  <view class="code-text-style" @click="getCode">
				  		获取验证码
				  </view>
				</view>
				<view class="mt-60rpx">
					<SubmitBtn :btnInfo="{isdisabled:code != '' ? true:false,btnText:'下一步'}" @click="nextEvent" />
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import {ref} from 'vue'
const isEdit = ref(true);
const code = ref('')
const phone = ref('')
const headerObj = ref({
	name: '修改手机号',
	// url: "/pages/mine/index",
	url: "/pages/contractModule/index?type=mine",
	isEmit: true
})
// 验证手机号
const validatePhone = (value) => {
  // 简单的手机号验证规则
  return /^1[3-9]\d{9}$/.test(value);
};
const getCode = () => {
	code.value = 123;
	if(!phone.value)return;
	if(!validatePhone(phone.value)){
		uni.showToast('请输入正确的手机号')
	}
}

const nextEvent = () => {
	if(code.value !== ''){
		isEdit.value = false;
		code.value = '';
	}
}

const jumpPage = (val) => {
	if(!isEdit.value){
		isEdit.value = true;
		return;
	}
	uni.navigateTo({
		url:val
	})
}

</script>

<style scoped>
	.edit-con{
		margin-top: 80rpx;
		height: calc(100vh - 120rpx);
		padding: 0 30rpx;
	}
	.header-top{
		padding: 0 !important;
	}
	.tip-con{
		font-family: PingFang-SC-Regular;
		font-size: 26rpx;
		color: #333333;
	}
	.verify-code-style{
		margin-top: 50rpx;
	}
	
	.input {
	  width: 100%;
	  height: 80rpx;
	  border-bottom: 1px solid #eeeeee;
	  font-size: 32rpx;
	  padding: 0 10rpx;
	}
		
	.code-text-style{
		width: 150rpx;
		height: 25rpx;
		font-family: PingFang-SC-Regular;
		font-size: 26rpx;
		color: #3355FF;
		line-height: 36rpx;
		position:absolute;
		right: 0;
		top:24rpx;
	}
		
	.new-phone{ 
		font-family: PingFang-SC-Medium;
		font-size: 30rpx;
		color: #333333;
	}
</style>
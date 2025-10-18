<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="jumpPage('/pages/contractModule/index')"></Header>
		<view class="edit-con">
			<view class="tip-con">
				为了保障你的账户安全，请验证身份。验证成功 后进行下一步操作
			</view>
			<view class="phone-con">
				186****4876
			</view>
			<view class="sub-btn mt-60rpx">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText:'发送验证码'}" @click="sendCode" />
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
	name: '修改密码',
	url: "/pages/contractModule/index?type=mine",
	isEmit: true
})

const jumpPage = (val) => {
	uni.navigateTo({
		url:val
	})
}

const sendCode = () => {
	uni.navigateTo({
		url:"/pages/register/setPassword"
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
		font-size: 32rpx;
		color: #333333;
		line-height: 48rpx;
	}
	.phone-con{
		font-family: PingFang-SC-Regular;
		font-size: 40rpx;
		color: #333333;
		line-height: 48rpx;
		text-align: center;
		margin-top: 50rpx;
	}
</style>
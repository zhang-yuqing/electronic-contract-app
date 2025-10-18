<template>
<view class="header-top">
	<view class="header-back-icon" @click="backPage(headerInfo.isEmit,headerInfo.url)">
		<wd-img class="icon-img" src="../static/images/icon.png" mode=""></wd-img>
	</view>
	<view class="header-page-name">
		{{ headerInfo.name }}
	</view>
</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	const emit = defineEmits(['headerEvent']);  
	defineProps({
		headerInfo: {
			 type: Object,
			 default: () => ({})
		},
	})
	const backPage = (isEmit,url) => {
		if(isEmit){
			emit("headerEvent",url)
			return;
		}
		uni.navigateTo({
			url:url,//"/pages/contractType/signatureFile"
		})
	}
</script>

<style scoped>
	.icon-img{
		transform: rotate(0deg); /* 设置旋转角度 */
		width: 30rpx;
		height: 16rpx;
	}
</style>
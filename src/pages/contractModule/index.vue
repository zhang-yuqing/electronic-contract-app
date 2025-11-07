<template>
	<view class="containers">
		<view v-if="active == 'home'">
			<HomePage></HomePage>
		</view>
		<view v-else-if="active == 'contract'">
			<Contract></Contract>
		</view>
		<view v-else-if="active == 'initiate'">
			<Initiate></Initiate>
		</view>
		<view v-else>
			<MineTemp></MineTemp>
		</view>
		<view class="flex-bottom-row">
			<view class="bottom-btn-item" v-for="(item,i) in tabList" :key="i" @click="operateFunc(item.type)">
				<view class="bottom-btn-item-icon">
					<wd-img class="images" :src="active == item.type ? item.iconActive : item.icon" mode=""></wd-img>
				</view>
				<view class="bottom-btn-item-name">
					{{ item.title }}
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue"
import HomePage from './homePage.vue'
import Contract from './contract.vue'
import Initiate from './initiate.vue'
import MineTemp from './minePage.vue'

import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
	
const tabList = computed(() => {
	return [
		{title: t('common.homePage'),icon:'../../static/tabbar/home.png',iconActive:'../../static/tabbar/homeActive.png',type:'home'},
		{title: t('common.contract'),icon:'../../static/tabbar/contract.png',iconActive:'../../static/tabbar/contractActive.png',type:'contract'},
		// {title: t('common.initiate'),icon:'../../static/tabbar/Initiate.png',iconActive:'../../static/tabbar/Initiate.png',type:'initiate'},
		{title: t('common.mine'),icon:'../../static/tabbar/mine.png',iconActive:'../../static/tabbar/mineActive.png',type:'mine'},
	]
})
const active = ref('home')
const activeTab = ref(HomePage);
const urlType = ref(null)
const operateFunc = (val) => {
	// const options = uni.getLaunchOptionsSync();
	// console.log(val,options.query.type)
	
	active.value = val
	// if(urlType.value && val == 'home'){
	// 	uni.navigateTo({
	// 		url: '/pages/contractModule/index'
	// 	})
	// }
	// if(val == 'initiate'){
	// 	switchPage('/pages/contractModule/initiate');
	// 	return;
	// }
	// val == 'home' ? activeTab.value = HomePage :
	// val == 'contract' ? activeTab.value = Contract :
	// val == 'initiate' ? activeTab.value = Initiate :
	// activeTab.value = MineTemp
}

const switchPage = (url) => {
	uni.navigateTo({
		url: url
	})
}


onLoad((query) => {
	urlType.value = query.type
	active.value = query.type == undefined ? 'home' :  query.type	// == 'contract' ? query.type : 'home' //query.type == 'initiate' ? query.type  : 
})
</script>

<style scoped>
.container {
	padding-top: 80rpx;
	display: flex;
	flex-direction: column;
	height: calc(100vh - 80rpx);
	/* min-height: 100vh; */
	overflow: hidden;
}
.flex-bottom-row{
	height: 120rpx;
	width: 100%;
	background-color: #fff;
	padding-top: 24rpx;
	/* border-top: 1px solid rgba(51,51,51,0.2); */
	position: fixed;
	bottom: 0;
	display: flex;
}
.bottom-btn-item{
	width: 33.333%;
}
.bottom-btn-item-icon{
	width: 100%;
	text-align: center;
	/* padding-top: 24rpx; */
}
.images{
	margin: auto;
	width: 36rpx;
	height: 36rpx;
}
.bottom-btn-item-name{
	text-align: center;
	font-family: PingFang-SC-Bold;
	font-size: 28rpx;
	color: #333333;
}

</style>
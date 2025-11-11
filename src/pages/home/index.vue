<template>
	<view class="">
		<HomeComponentTemp v-if="active == 'home'"/>
		<ContractComponentTemp v-else-if="active == 'contract'" />
		<InitiateComponentTemp v-else-if="active == 'initiate'" />
		<MineTempComponentTemp v-else />
		<view class="flex-bottom-row">
			<view class="bottom-btn-item" v-for="(item,i) in footerData" :key="i" @click="operateFunc(item.type)">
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
import HomeComponentTemp from '../homeInfo/index.vue'
import ContractComponentTemp from '../contractList/index.vue'
import InitiateComponentTemp from '../initiateContract/index.vue'
import MineTempComponentTemp from '../mine/index.vue'

import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
const commonUrl =  ref("../../static/tabbar/")
const footerData = computed(() => {
	return [
		{title: t('common.homePage'),icon: commonUrl.value + 'home.png',iconActive:commonUrl.value + 'homeActive.png',type:'home'},
		{title: t('common.contract'),icon: commonUrl.value + 'contract.png',iconActive:commonUrl.value + 'contractActive.png',type:'contract'},
		{title: t('common.mine'),icon: commonUrl.value + 'mine.png',iconActive:commonUrl.value + 'mineActive.png',type:'mine'},
	]
})
const active = ref('home')
const activeTab = ref(HomeComponentTemp);
const urlType = ref(null)
const operateFunc = (val) => { 
	active.value = val 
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
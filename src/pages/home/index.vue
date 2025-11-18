<template>
	<view class="">
		<HomeComponentTemp v-if="active == 'home'"/>
		<ContractComponentTemp v-else-if="active == 'contract'" />
		<InitiateComponentTemp v-else-if="active == 'initiate'" />
		<MineTempComponentTemp v-else />
		<view class="common-footer-flex-bottom-row">
			<view class="common-footer-bottom-btn-item" v-for="(item,i) in footerData" :key="i" @click="switchTab(item.type)">
				<view class="common-footer-bottom-btn-item-icon">
					<wd-img class="common-footer-icon-images" :src="active == item.type ? item.iconActive : item.icon" mode=""></wd-img>
				</view>
				<view class="common-footer-bottom-btn-item-name">
					{{ item.footerText }}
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
		{footerText: t('common.homePage'),icon: commonUrl.value + 'home.png',iconActive:commonUrl.value + 'homeActive.png',type:'home'},
		{footerText: t('common.contract'),icon: commonUrl.value + 'contract.png',iconActive:commonUrl.value + 'contractActive.png',type:'contract'},
		{footerText: t('common.mine'),icon: commonUrl.value + 'mine.png',iconActive:commonUrl.value + 'mineActive.png',type:'mine'},
	]
})
const active = ref('home')
const urlType = ref(null)
const switchTab = (val) => { 
	active.value = val 
}

onLoad((query) => {
	urlType.value = query.type
	active.value = query.type == undefined ? 'home' :  query.type	// == 'contract' ? query.type : 'home' //query.type == 'initiate' ? query.type  : 
})
</script>

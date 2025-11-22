<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="jumpPage" class="p-0"></Header>
		<view class="common-from-temp">
			<view class="common-from-setting-item">
				<view class="section-title section-popup-title common-from-setting-item-label">
				  <text class="from-required">*</text>{{ t('contract.invitationCode') }}
				</view>
				<input
				  class="common-from-item-input common-from-popup-input" 
				  v-model="userSelectTemoInfo.code" 
				  :placeholder="t('common.placeholder')"
				  placeholder-class="placeholder-color"
				  @input="handleSearch" @clear="handleClear"
				/>
			</view>
			<view class="common-from-setting-item">
				<view class="section-title section-popup-title common-from-setting-item-label">
				  <text class="from-required">*</text>{{ t('contract.template') }}
				</view>
				<view class="w-50 initiate-contract-file-select" @click="selectTemplate">
					{{ userSelectTemoInfo.title == '' ? $t('common.selectPlaceholder') : userSelectTemoInfo.title }}
				</view>
			</view>
			<view class="initiate-contract-file-view">
				<view  v-for="(item,i) in imageList" :key="i" >
					<wd-img :src="viewFIleUrl + item" style="width:100%;height: 1000rpx;" :enable-preview="true" :preview-src="viewFIleUrl + item"></wd-img>
				</view>
				<wd-status-tip v-if="imageList.length == 0" image="content" :tip="$t('common.noData')" />
			</view>
			<view class="sub-btn mt-20rpx">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText: t('common.confirm')}" @click="submitInfo" />
			</view>
		</view>
		
		<!-- 合同模版 -->
		<wd-popup v-model="showTemplate" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
		  <view class="flex flex-col h-full p-relative">
		  	<view class="flex popup-style justify-center items-center h-70px relative">
		  		<wd-text :text="$t('contract.template')" size="16px" bold />
		  		
		  		<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
		  			@click="showTemplate = false" />
		  	</view>
		  	<view class="bg-#ffffff list-con-radius">
		  		<view class="common-popup-alone-list-con" v-for="(item,i) in tenantContractTempList" :key="i" @click="selectTempInfo(item)">
		  			<view class="alone-list-con-text">
		  				{{ item.title }}
		  			</view>
		  		</view>
				<wd-status-tip v-if="tenantContractTempList.length == 0" image="content" :tip="$t('common.noData')" />
		  	</view>
		  </view>
		</wd-popup>
	</view>
</template>

<script setup>
import { computed, ref } from "vue"
import { getContractTempList,setContractTempInfo } from '@/service/index' 
import { handleIsCode } from '@/utils/common'
import { debounce } from '@/utils/debounce'
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { useToast } from 'wot-design-uni';
const toast = useToast()
const viewFIleUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 

const headerObj = computed(() => {
	return {
		name: t('common.initiate'),
		url: "/pages/home/index?type=home",
		isEmit: true
	}
});

const tenantContractTempList = ref([]);
const showTemplate = ref(false);
const userSelectTemoInfo = ref({title: "",code:"",contractId: ""})
const selectTemplate = () => {
	if(!userSelectTemoInfo.value.code){
		toast.show(t('common.placeholder') + t('contract.invitationCode'))
		return;
	}
	showTemplate.value = true;
}
const imageList = ref([])
const selectTempInfo = (item)  => {
	let code = userSelectTemoInfo.value.code;
	imageList.value = [];
	imageList.value = item.imageUrls
	userSelectTemoInfo.value = item;
	userSelectTemoInfo.value.code = code;
	showTemplate.value = false; 
}

/** 邀请码输入防抖 */
const handleSearch = debounce(({ value }) => {
	getTenantContractTempList();
}, 1000);

//合同模版列表
const getTenantContractTempList = async() => {
	let parmas = {
		page: 1,
		pageSize: 9999,
		tenantCode: userSelectTemoInfo.value.code
	}
	const { code,data,msg } = await getContractTempList(parmas)
	if(!handleIsCode(code))return;
	tenantContractTempList.value = data.list || [];
}

//保存
const submitInfo = async() => {
	let parmas = {
		contractId: userSelectTemoInfo.value.id,
		tenantCode: userSelectTemoInfo.value.code,
	}
	const { code,data,msg } = await setContractTempInfo(parmas)
	if(!handleIsCode(code))return;
	jumpPage('/pages/home/index?type=contract')
}
const jumpPage = (url) => {
	uni.navigateTo({
		url: url
	})
}
</script>

<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<view class="container-temp">
			<view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>{{ t('contract.template') }}
				</view>
				<view class="w-50 select-contract" @click="selectTemplate">
					{{ tempInfo.title == '' ? $t('common.selectPlaceholder') : tempInfo.title }}
				</view>
				<!-- <input
				  class="contract-input contract-popup-input" 
				  v-model="tempInfo.name" 
				  :placeholder="t('common.selectPlaceholder')"
				  placeholder-class="placeholder-style"
				  :disabled="true"
				  
				/> -->
			</view>
			<view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>{{ t('contract.invitationCode') }}
				</view>
				<input
				  class="contract-input contract-popup-input" 
				  v-model="tempInfo.code" 
				  :placeholder="t('common.placeholder')"
				  placeholder-class="placeholder-style"
				/>
			</view>
			<view class="file-view">
				<view  v-for="(item,i) in imageList" :key="i" >
					<wd-img :src="fileUrl + item" style="width:100%;height: 1000rpx;" :enable-preview="true" :preview-src="fileUrl + item"></wd-img>
				</view>
				<wd-status-tip v-if="imageList.length == 0" image="content" :tip="$t('common.noData')" />
			</view>
			<view class="sub-btn mt-20rpx">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText: t('common.confirm')}" @click="submitInfo" />
			</view>
		</view>
		
		<!-- 合同模版选择 -->
		<wd-popup v-model="showTemplate" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
		  <view class="flex flex-col h-full p-relative">
		  	<view class="flex popup-style justify-center items-center h-70px relative">
		  		<wd-text :text="$t('contract.template')" size="16px" bold />
		  		
		  		<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
		  			@click="showTemplate = false" />
		  	</view>
		  	<view class="bg-#ffffff list-con-radius">
		  		<view class="list-con" v-for="(item,i) in templateList" :key="i" @click="selectTempInfo(item)">
		  			<view class="alone-list-con-text">
		  				{{ item.title }}
		  			</view>
		  		</view>
		  	</view>
		  	<!-- <view class="w-100% px-15px pt-24px pb-24px box-border popup-bottom-btn">
		  		<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
		  	</view> -->
		  </view>
		</wd-popup>
	</view>
</template>

<script setup>
import { computed, ref } from "vue"
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数

import { getContractTempList,setContractTempInfo } from '@/service/index' 
import { handleIsCode } from '@/utils/common'

import RichTextRenderer from './component/RichTextRenderer.vue';

import { useToast } from 'wot-design-uni';
const toast = useToast()

const fileUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 
const pdfEditor = ref(null)

// 配置 web-view 样式（非全屏）
const webviewStyles = ref({
  width: '100%',    // 宽度占满
  height: '400rpx', // 固定高度（非全屏）
  top: '100rpx',    // 距离顶部 100rpx（避开导航栏）
  background: '#f5f5f5' // 背景色
})


const headerObj = computed(() => {
	return {
		name: t('common.initiate'),
		url: "/pages/contractModule/index?type=home",
		isEmit: true
	}
});

const templateList = ref([{name:'测试合同'}]);

const showTemplate = ref(false);
const tempInfo = ref({title: "",code:"",contractId: ""})
const selectTemplate = () => {
	showTemplate.value = true;
}
const pdfURL = ref('')
const imageList = ref([])
const selectTempInfo = (item)  => {
	console.log(item)
	imageList.value = [];
	imageList.value = item.imageUrls
	tempInfo.value = item;
	showTemplate.value = false; 
}
console.log(imageList.value)
const switchPage = (url) => {
	uni.navigateTo({
		url: url
	})
}

//获取合同模版列表
const getList = async() => {
	let parmas = {
		page: 1,
		pageSize: 9999
	}
	const { code,data,msg } = await getContractTempList(parmas)
	if(!handleIsCode(code))return;
	templateList.value = data.list || [];
}

//保存信息
const submitInfo = async() => {
	let parmas = {
		contractId: tempInfo.value.id,
		tenantCode: tempInfo.value.code,
	}
	const { code,data,msg } = await setContractTempInfo(parmas)
	if(!handleIsCode(code))return;
	switchPage('/pages/contractModule/index?type=contract')
	// 
	
}

onLoad(() => {
	getList()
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
.header-top{
	padding: 0 !important;
}
.container-temp{
	padding: 0 24rpx;
	padding-top: 80rpx;
}

.setting-item {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1px solid #f5f5f5;
}
.p-relative{
	position: relative;
}
.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
 font-family: PingFang-SC-Bold;
 font-size: 28rpx;
 color: #333333;
 line-height: 36rpx;
}

.picker-view {
  font-size: 14px;
  color: #666;
}

.contract-input {
  width: 100%;
  height: 44px;
  /* border: 1px solid #e5e6eb; */
  font-family: PingFang-SC-Regular;
  font-size: 28rpx;
  color: #666666;
}
.contract-popup-input{
	width:50%;
	text-align: right;
	height: 0;
}
.placeholder-style {
  color: #c9cdD4;
  
}
.required {
  color: #ff4d4f;
  margin-right: 4px;
}
.list-con{
	font-family: PingFang-SC-Bold;
	width: calc(100vw - 120rpx);
	height: 98rpx;
	padding: 0 30rpx;
	line-height: 98rpx;
	display: flex;
	position: relative;
}
.file-view{
	height: 68vh;
	/* background-color: #eeeeee; */
	overflow: hidden;
	overflow-y: auto;
}
.select-contract{
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #666666;
	text-align: right;
}
</style>
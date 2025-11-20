<template>
	<view class="contain-tab-common-container-page">
		<view class="mb-20rpx">
			<wd-tabs v-model="tab" @click="getList" :slidable="always">
			  <block v-for="(item,index) in tabList" :key="index">
				<wd-tab :title="item.title"></wd-tab>
			  </block>
			</wd-tabs>
		</view>
		<view class="contain-tab-common-container-page-list-con">
			<view class="text-center mt-40rpx" v-if="isShowLoading">
				<wd-loading :size="30" />
				<view class="mt-20rpx">
					{{ $t('common.loading') }}
				</view>
			</view>
			<view v-else class="mt-20rpx animate__animated animate__fadeInUpBig" v-for="(item,i) in list" :key="i">
				<wd-card title="" @click="viewDetail(item)">
					<view class="flex">
						<view class="common-con-list-title">
							{{ item.contractTitle }}
						</view>
						<view class="common-con-list-right-icon">
							<wd-icon name="arrow-right" size="22px"></wd-icon>
						</view>
					</view>
					<view class="common-con-list-con">
						<view class="flex">
							{{ $t('contract.name') }} ：{{ item.contractTitle }}
						</view> 
						<view class="flex" >
							{{  $t('common.initiate') + $t('common.date') }} ： {{ item.createTime }} <!--{{ handleTimestamp(item.reviewTime) }}-->
						</view>
						<view class="flex" v-if="item.status == 4 || item.status == 8">
							{{ $t('contract.rejectionText') }} ：{{ item.reviewComment }}
						</view>
					</view>
					<view class="py-10rpx">
						<wd-tag :type="item.status == 1 ? 'primary' : 
						item.status == 2 ? 'warning': item.status == 3 ? 'success' : item.status == 4 ? 'danger' : 
						item.status == 5 ? 'primary' : item.status == 6 ? 'success' : item.status == 7 ? 'success' : 
						item.status == 8 ? 'danger' : item.status == 9 ? 'success' : item.status == 10 ? 'success' : 
						item.status == 11 ? 'danger' : 'success' " mark>
							{{ 
								item.status == 1 ? $t('contract.status1') : item.status == 2 ? $t('contract.status2') : 
								item.status == 3 ? $t('contract.status3') : item.status == 4 ? $t('contract.status4') : 
								item.status == 5 ? $t('contract.status5') : item.status == 6 ? $t('contract.status6') : 
								item.status == 7 ? $t('contract.status7') : item.status == 8 ? $t('contract.status8') :
								item.status == 9 ? $t('contract.status9') : item.status == 10 ? $t('contract.status10') : $t('contract.status11') 
							}}
						</wd-tag>
					</view>
				</wd-card>
			</view>
			<wd-status-tip v-if="list.length == 0" image="content" :tip="$t('common.noData')" />
		</view>
	</view>
</template>

<script setup>
import { ref,reactive,computed } from 'vue'
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { useToast } from 'wot-design-uni';
const toast = useToast()
import { getContractModelList } from '@/service/index' 

import { handleIsCode,handleTimestamp } from '@/utils/common'

const always = uni.getStorageSync("app-locale") == 'zh-CN' ? '' : 'always';
console.log(always)
const moduleTab = ref(t('contract.borrowing'))

const tabList = computed(() => {
	return [
		{title: t('contract.stateType1')},
		{title: t('contract.stateType2')},
		{title: t('contract.stateType6')},
		{title: t('contract.stateType3')},
	]	
})

const tab = ref(0)
// 签署信息数据
const list = ref([])
const isShowLoading = ref(true)
const containerScrollTop = ref(0)

onPullDownRefresh(async() =>{
	  isShowLoading.value = true;
	  console.log(222)
	  list.value  = [];
	  await getList()
})
//详情
const viewDetail = (obj) => {
	if(obj.status == 3 || obj.status >= 6) { //pages/contractModule/repayment || obj.status == 6 
		uni.navigateTo({
			url: `/pages/contractModule/repayment?id=${obj.id}&status=${tab.value}`
		})
		return
	};
	console.log(obj.signedContractImageUrls)
	if(obj.status == 1)return;
	let imgUrl = obj.status == 5 ? obj.signedContractImageUrls.join(',') : 
	obj.status == 4 ? obj.signedContractImageUrls.join(',') : 
	obj.status == 3 ? obj.signedContractImageUrls.join(',') : obj.originalContractImageUrls.join(',')
	uni.navigateTo({
		url: "/pages/contractModule/viewPDF?contractId=" + obj.contractId+"&id="+obj.id+"&status="+obj.status+"&url="+imgUrl+"&state="+tab.value
	})
}

//列表
const getList = async() => {
	isShowLoading.value = true;
	// 1 - 待处理 2 - 待签名 3 - 通过 4 - 签名无效
	let status = tab.value == 0 ? '' : tab.value == 1 ? 2 : tab.value == 2 ? 3 : 4
	let parmas = {
		status: status,
		page: 1,
		pageSize: 999
	}
	const { code,data,msg } = await getContractModelList(parmas)
	if(!handleIsCode(code)){
		isShowLoading.value = false;
		uni.stopPullDownRefresh()
		return
	};
	isShowLoading.value = false;
	uni.stopPullDownRefresh() // 停止下拉刷新
	list.value = data.list || [];
}

onLoad((query) => {
	tab.value = query.state != undefined ? Number(query.state) : ''
	getList();
})

</script>

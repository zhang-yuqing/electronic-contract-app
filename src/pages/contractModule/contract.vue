<template>
	<view class="container">
		<view class="header-con tabs">
			<wd-tabs v-model="tab" @click="getList" :slidable="always">
			  <block v-for="(item,index) in tabList" :key="index">
				<wd-tab :title="item.title"></wd-tab>
			  </block>
			</wd-tabs>
		</view>
		<!-- <scroll-view
		      class="list-container"
		      scroll-y
			  :refresher-enabled="true"
			  @refresherrefresh="onRefresherRefresh"
		      @scroll="onContainerScroll"
			   :refresher-triggered="isRefreshing" 
		      ref="scrollViewRef"
		    > -->
		<view class="list-container">
			<view class="" style="text-align: center;margin-top: 40rpx;" v-if="isReaset">
				<wd-loading :size="30" />
				<view class="mt-20rpx">
					{{ $t('common.loading') }}
				</view>
			</view>
			<view v-else class="list-con animate__animated animate__fadeInUpBig" v-for="(item,i) in list" :key="i">
				<wd-card title="" @click="viewDetail(item)">
					<view class="flex">
						<view class="list-item-title">
							{{ item.contractTitle }}
						</view>
						<view class="list-item-icon">
							<wd-icon name="arrow-right" size="22px"></wd-icon>
						</view>
					</view>
					<view class="list-item-con">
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
					<view class="list-item-state">
						<wd-tag :type="item.status == 1 ? 'primary' : 
						item.status == 2 ? 'warning':
						item.status == 3 ? 'success' : 
						item.status == 4 ? 'danger' : 
						item.status == 5 ? 'primary' : 
						item.status == 6 ? 'success' : 
						item.status == 7 ? 'success' : 
						item.status == 8 ? 'danger' : 
						item.status == 9 ? 'success' : 
						item.status == 10 ? 'success' : 
						item.status == 11 ? 'danger' : 
						'success' " mark>
							{{ 
								item.status == 1 ? $t('contract.status1') : 
								item.status == 2 ? $t('contract.status2') : 
								item.status == 3 ? $t('contract.status3') : 
								item.status == 4 ? $t('contract.status4') : 
								item.status == 5 ? $t('contract.status5') :
								item.status == 6 ? $t('contract.status6') : 
								item.status == 7 ? $t('contract.status7') :
								item.status == 8 ? $t('contract.status8') :
								item.status == 9 ? $t('contract.status9') :
								item.status == 10 ? $t('contract.status10') : $t('contract.status11') 
							}}
						</wd-tag>
					</view>
				</wd-card>
			</view>
			<wd-status-tip v-if="list.length == 0" image="content" :tip="$t('common.noData')" />
		</view>
		<!-- </scroll-view> -->
	</view>
</template>

<script setup>
import { ref,reactive,computed } from 'vue'
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
// import { onPullDownRefresh, onReachBottom } from "@dcloudio/uni-app"
import { useToast } from 'wot-design-uni';
const toast = useToast()
import { getContractModelList } from '@/service/index' 

import { handleIsCode,handleTimestamp } from '@/utils/common'

const always = uni.getStorageSync("app-locale") == 'zh-CN' ? '' : 'always';
console.log(always)
const moduleTab = ref(t('contract.borrowing'))

const tabList = computed(() => {
	return [
		// {title: t('contract.stateType')},
		{title: t('contract.stateType1')},
		{title: t('contract.stateType2')},
		{title: t('contract.stateType6')},
		// {title: t('contract.stateType5')},
		// {title: t('contract.stateType4')},
		{title: t('contract.stateType3')},
	]	
})

const tab = ref(0)
// 签署信息数据
const list = ref([])
const isReaset = ref(true)
const containerScrollTop = ref(0)
//下拉刷新
// onPullDownRefresh(async () => {
	
// })
// 监听容器滚动
const onContainerScroll = (e) => {
	containerScrollTop.value = e.detail.scrollTop;
	console.log("顶部距离",containerScrollTop.value)
}
const isRefreshing = ref(false)
const onRefresherRefresh = async() => {
	list.value  = [];
	await getList()
	isRefreshing.value = true; 
}
onPullDownRefresh(async() =>{
	 console.log("onPullDownRefresh 触发了",containerScrollTop.value); // 检查控制台是否输出
	console.log(1111)
    // 仅当容器处于顶部（scrollTop === 0）时才执行刷新，否则直接关闭
    // if (containerScrollTop.value  == 0) {
      // this.fetchData(true);
	  isReaset.value = true;
	  console.log(222)
	  list.value  = [];
	  await getList()
  //   } else {
		// console.log(3333)
  //     uni.stopPullDownRefresh(); // 非顶部，立即关闭刷新
  //   }
})
//查看详情
const viewDetail = (obj) => {
		// uni.navigateTo({
		// 	url: obj.fileUrl
		// })
	// if(obj.status >= 6){
		
	// 	return;
	// }
	if(obj.status == 3 || obj.status >= 6) { //pages/contractModule/repayment || obj.status == 6 
		uni.navigateTo({
			url: `/pages/contractModule/repayment?id=${obj.id}&status=${tab.value}`
		})
		return
	};
	console.log(obj.signedContractImageUrls)
	// if(!obj.signedContractImageUrls)return;
	if(obj.status == 1)return;
	let imgUrl = obj.status == 5 ? obj.signedContractImageUrls.join(',') : 
	obj.status == 4 ? obj.signedContractImageUrls.join(',') : 
	obj.status == 3 ? obj.signedContractImageUrls.join(',') : obj.originalContractImageUrls.join(',')
	uni.navigateTo({
		url: "/pages/contractModule/viewPDF?contractId=" + obj.contractId+"&id="+obj.id+"&status="+obj.status+"&url="+imgUrl+"&state="+tab.value
	})
}

//切换借款还款
const switchModuleFunc = async(e) => {
	// console.log(e.value)
	// e.value == t('contract.borrowing') ? tab.value = '' : tab.value = 0;
	await getList()
}

//获取列表
const getList = async() => {
	isReaset.value = true;
	// - `1` - 待处理：用户已提交申请，等待管理员处理
	// - `2` - 待签名：管理员已审核通过，等待用户签名
	// - `3` - 通过：用户已签名，合同生效
	// // - `4` - 签名无效：管理员拒绝或签名无效
	console.log(tab.value)
	let status = tab.value == 0 ? '' : tab.value == 1 ? 2 : tab.value == 2 ? 3 : 4
	 
	// console.log(status)
	// return;
	let parmas = {
		status: status,
		page: 1,
		pageSize: 999
	}
	const { code,data,msg } = await getContractModelList(parmas)
	if(!handleIsCode(code)){
		isReaset.value = false;
		isRefreshing.value = false;
		uni.stopPullDownRefresh() // 停止下拉刷新动画
		return
	};
	isReaset.value = false;
	isRefreshing.value = false;
	uni.stopPullDownRefresh() // 停止下拉刷新动画
	list.value = data.list || [];
	// data.list = data.list?.map(item => {
	// 	item.tags = JSON.parse(item.tags.replace(/'/g, '"'))
	// })
	// console.log(isRefreshing.value)
	// console.log(data.list)
}

onLoad((query) => {
	// moduleTab.value = query.module != undefined ? query.module : t('contract.borrowing')
	tab.value = query.state != undefined ? Number(query.state) : ''
	// console.log(tab.value)
	getList();
})

</script>

<style scoped>
	.container{
		padding-top: 80rpx;
		display: flex;
		flex-direction: column;
		height: calc(100vh - 80rpx);
		/* min-height: 100vh; */
		overflow: hidden;
		
	}
	.header-con{
		margin-bottom: 24rpx;
	}
	.list-container{
		height: calc(100vh - 80rpx);
		background-color: #f5f5f5;
		overflow-y: auto;
		margin-bottom: 150rpx;
	}
	.list-con{
		margin-top: 12rpx;
	}
	.flex{
		display: flex;
	}
	.list-item-title{
		line-height: 32px;
		width: 80%; 
		white-space: nowrap; 
		overflow: hidden; 
		text-overflow: ellipsis; 
		color: #303030;
		font-weight: bold;
	}
	.list-item-icon{
		width: 20%;
		text-align: right;
	}
	.list-item-con{
		padding: 24rpx 0;
		border-top: 1px solid #f5f5f5;
		border-bottom: 1px solid #f5f5f5;
	}
	.list-item-state{
		padding: 10rpx 0;
	}
	.segmented-style{
		background-color: #ffffff;
	}
	.is-active{
		background-color: #303030 !important;
	}
</style>
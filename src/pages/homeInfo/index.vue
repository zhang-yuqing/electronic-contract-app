<template>
  <view class="whole-page-container">
    <!-- 顶部信息栏 -->
    <view class="whole-header-card-top-bar">
      <view class="whole-header-card-user-info">
        <wd-img class="whole-header-card-user-avatar" src="../../static/images/profile.png"></wd-img>
        <view class="whole-header-card-user-text">
          <text class="whole-header-card-user-name">{{ userInfo.account }}</text>
		  <text class="whole-header-card-state" @click="switchPage('/pages/contractModule/userInfo?type=home')">
			<wd-tag :type="isUserAuth == 1 ? 'warning' : isUserAuth == 2 ? 'primary' : isUserAuth == 3 ? 'success' : 'danger'" mark  custom-class="common-status-text"> 
				{{ 
					isUserAuth  == 1 ? $t('contract.unverified'): 
					isUserAuth == 2 ? $t('contract.checking') : 
					isUserAuth == 3 ? $t('contract.verified') : 
					$t('contract.authFailure') 
				}} 
			</wd-tag>
		  </text>
        </view>
      </view>
    </view>
    <!-- 统计卡片  animate__animated animate__zoomIn-->
    <view class="common-stats-card">
      <view class="common-stats-item" @click="switchPage('/pages/contractModule/index?type=contract&state=0')">
        <text class="common-stats-number">
			<wd-count-to :endVal="contractCountSummary.totalContractCount" color="#2d5cf6" :fontSize="34"></wd-count-to>
		</text>
        <text class="common-stats-label">{{ tabInfo.initiate }}</text>
      </view>
      <view class="common-stats-divider"></view>
      <view class="common-stats-item" @click="switchPage('/pages/contractModule/index?type=contract&state=1')">
        <text class="common-stats-number">
			<wd-count-to :endVal="contractCountSummary.pendingSignatureCount" color="#2d5cf6" :fontSize="34"></wd-count-to>
		</text>
        <text class="common-stats-label">{{ tabInfo.dispose }}</text>
      </view>
    </view>
	
	<!-- 认证失败 -->
	<view class="common-status-reason-text animate__animated animate__slideInRight"  v-if="isUserAuth == 4">
		<wd-notice-bar type="danger">
			<template #prefix>
				{{ $t('contract.realFailureReason') }} : {{ userAuthMsg }}
			</template>
		</wd-notice-bar>
	</view>
	
	<!-- 发起签署 -->
	<view class="common-stats-card common-stats-initiate-con animate__animated animate__fadeInUpBig">
		<view title="" @click="isInitFunc"> <!--switchPage('/pages/contractModule/initiate')-->
			<wd-img class="common-stats-initiate" src="../../static/images/InitiateIcon.png"></wd-img>
			<view class="common-stats-initiate-title">
				{{$t('common.initiate') + $t('common.contract')}}
			</view>
		</view>
	</view>
  </view>
</template>

<script setup>
import { onLoad, onShow } from '@dcloudio/uni-app';
import { ref } from 'vue';
import { getUserRealInfo,getUserContractHomeCount } from '@/service/index' 
import { handleIsCode } from '@/utils/common'
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { useToast } from 'wot-design-uni'
const toast = useToast()
import { useUserStore } from '@/store/user'
const userStore = useUserStore()


//获取用户信息

const userInfo = ref({
	account: '',
})
const getInfo = () => {
	userInfo.value = userStore.userInfo
}

const tabInfo = computed(() => {
	return {
		initiate: t('contract.mineInitiate'),
		dispose: t('contract.mineUntreated')
	}
})

const isUserAuth = ref(1)

const switchPage = (url) => {
	uni.navigateTo({
		url: url
	})
}
const userAuthMsg = ref(null)
//获取用户实名认证信息
const getStatus = async () => {
	uni.stopPullDownRefresh() // 停止下拉刷新动画
	const { code,data,msg } = await getUserRealInfo()
	if(!handleIsCode(code)) return;
	//1.未认证，2.审核中，3.已认证，4.认证失败
	isUserAuth.value = data.data.status
	userAuthMsg.value = data.data.userAuthMsg
}

const contractCountSummary = ref({
	totalContractCount: 0,
	pendingSignatureCount: 0
})

//获取我发起的数量&待我处理数量
const getInitCount = async () => {
	uni.stopPullDownRefresh() // 停止下拉刷新动画
	const { code,data,msg } = await getUserContractHomeCount()
	if(!handleIsCode(code)) return;
	contractCountSummary.value.pendingSignatureCount = data.pendingSignatureCount || 0;
	contractCountSummary.value.totalContractCount = data.totalContractCount || 0
}


const isInitFunc = () => {
	if(isUserAuth.value == 1 && isUserAuth.value == 4){
		return
	}
	switchPage('/pages/contractModule/initiate')
	//1.未认证，2.审核中，3.已认证，4.认证失败
	// let msg = isUserAuth.value == 1 ? t('contract.realInfoTip') :
	// isUserAuth.value == 2 ? t('contract.checkRealInfoTip') : t('contract.realInfoFailTip');
	// toast.show(msg)
}
//下拉刷新
onPullDownRefresh(async () => {
	getInfo()
	getStatus()
	getInitCount();
})

onLoad(() => {
	getInfo()
	getStatus()
	getInitCount();
})

</script>

<style scoped>

:deep(.wd-img__image){
	border-radius: 50%;
}

</style>
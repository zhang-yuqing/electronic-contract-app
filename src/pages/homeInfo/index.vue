<template>
  <view class="whole-page-container">
    <!-- 顶部信息栏 -->
    <view class="top-bar">
      <view class="user-info">
        <wd-img class="avatar" src="../../static/images/profile.png"></wd-img>
        <view class="user-text">
          <text class="user-name">{{ userInfo.account }}</text>
		  <text class="package-count" @click="switchPage('/pages/contractModule/userInfo?type=home')">
			<wd-tag :type="isUserAuth == 1 ? 'warning' : isUserAuth == 2 ? 'primary' : isUserAuth == 3 ? 'success' : 'danger'" mark  custom-class="tag-style"> 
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
    <view class="stats-card">
      <view class="stats-item" @click="switchPage('/pages/contractModule/index?type=contract&state=0')">
        <text class="stats-number">
			<wd-count-to :endVal="contractCountSummary.totalContractCount" color="#2d5cf6" :fontSize="34"></wd-count-to>
		</text>
        <text class="stats-label">{{ tabInfo.initiate }}</text>
      </view>
      <view class="divider"></view>
      <view class="stats-item" @click="switchPage('/pages/contractModule/index?type=contract&state=1')">
        <text class="stats-number">
			<wd-count-to :endVal="contractCountSummary.pendingSignatureCount" color="#2d5cf6" :fontSize="34"></wd-count-to>
		</text>
        <text class="stats-label">{{ tabInfo.dispose }}</text>
      </view>
    </view>
	
	<!-- 认证失败 -->
	<view class="reject-reason animate__animated animate__slideInRight"  v-if="isUserAuth == 4">
		<wd-notice-bar type="danger">
			<template #prefix>
				{{ $t('contract.realFailureReason') }} : {{ userAuthMsg }}
			</template>
		</wd-notice-bar>
	</view>
	
	<!-- 发起签署 -->
	<view class="stats-card initiate-con animate__animated animate__fadeInUpBig">
		<view title="" @click="isInitFunc"> <!--switchPage('/pages/contractModule/initiate')-->
			<wd-img class="initiate" src="../../static/images/InitiateIcon.png"></wd-img>
			<view class="initiate-title">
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
	getInitCount	();
})

</script>

<style scoped>
/* 页面容器 */
.whole-page-container {
  background-color: #fff;
  min-height: 100vh;
}
/* 顶部栏 */
.top-bar {
  display: flex;
  align-items: center;
  background-color: #2d5cf6;
  padding: 150rpx 30rpx 30px 30px;
  border-radius: 0px 0px 20px 20px;
  color: #fff;
}
/* 用户信息 */
.user-info {
  display: flex;
  align-items: center;
  margin-right: 20rpx;
}
.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}
:deep(.wd-img__image){
	border-radius: 50%;
}

.user-text {
  display: flex;
  flex-direction: column;
}
.user-name {
  font-size: 36rpx;
  font-weight: bold;
}
.package-count {
  font-size: 28rpx;
  margin-top: 4rpx;
}
/* 切换身份按钮 */
.switch-identity-btn {
  background-color: transparent;
  border: 2rpx solid #fff;
  color: #fff;
  border-radius: 30rpx;
  padding: 10rpx 20rpx;
  font-size: 28rpx;
  display: flex;
  align-items: center;
}
.switch-identity-btn::before {
  content: '';
  display: inline-block;
  width: 24rpx;
  height: 24rpx;
  background-size: cover;
  margin-right: 10rpx;
}
/* 统计卡片 */
.stats-card {
  display: flex;
  justify-content: space-around;
  background-color: #fff;
  margin: 0 30rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
  padding: 30rpx 0;
  margin-top: -40rpx; /* 向上重叠，营造悬浮效果 */
  position: relative;
  z-index: 1;
}
.stats-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
}
.stats-number {
  font-size: 60rpx;
  font-weight: bold;
  color: #2d5cf6;
  margin-bottom: 10rpx;
}
.stats-label {
  font-size: 32rpx;
  color: #666;
}
/* 分割线 */
.divider {
  width: 2rpx;
  height: 80rpx;
  background-color: #eee;
}
.initiate-con{
	text-align: center;
	padding: 40rpx;
	margin-top: 80rpx
}
.initiate{
	width: 80rpx;
	height: 80rpx;
	text-align: center;
	margin: auto;
}
.initiate-title{
	text-align: center;
	margin: 24rpx;
}
.tag-style{
	font-size: 24rpx;
}
.reject-reason{
	padding: 24rpx 24rpx 0 24rpx;
}
</style>
<template>
<view class="container">
	<view class="top">
		<view class="back-icon" @click="jumpIndex"></view>
		<view class="page-name">
			合同详情
		</view>
	</view>
	<view class="detail-con">
		<!-- 合同内容区域 -->
		<scroll-view class="content" scroll-y style="padding-bottom: 80rpx;">
		  <!-- 合同名称 -->
		  <view class="section">
			<view class="section-title">合同名称</view>
			<view class="contract-name">展示合同名称</view>
		  </view>
	
		  <!-- 签署文件 -->
		  <view class="section p-relative">
			<view class="section-title">签署文件</view>
			<view class="file-info">
			  <view class="file-name">合同名称+后缀名</view>
			  <view class="contract-number">
				<text class="file-no">合同编号：6416546164az</text>
				<text class="copy-btn" @click="copyContractNumber">复制</text>
			  </view>
			</view>
			<view class="status-tag">进行中</view>
		  </view>
	
		  <!-- 合同信息 -->
		  <view class="section p-b-0">
			<view class="section-title">合同信息</view>
			<view class="info-item">
			  <text class="info-label">签署状态</text>
			  <text class="info-value">待我签署</text>
			</view>
			<view class="info-item">
			  <text class="info-label">发起时间</text>
			  <text class="info-value">2025-08-13</text>
			</view>
			<view class="info-item">
			  <text class="info-label">截止时间</text>
			  <text class="info-value">2025-08-20</text>
			</view>
		  </view>
	
		  <!-- 合同备注 -->
		  <view class="section">
			<view class="section-title">合同备注</view>
			<view class="remark-content">{{ remark }}</view>
			<view class="remark-actions">
			  <text class="edit-btn" @click="editRemark">编辑</text>
			  <text class="delete-btn" @click="deleteRemark">删除</text>
			</view>
		  </view>
	
		  <!-- 时间流程详情 -->
		  <view class="section p-relative">
			<view class="section-title">时间流程详情</view>
			
			<!-- 发起合同 -->
			<view class="timeline-item">
			  <view class="timeline-node">
				  <wd-img class="timeline-node-icon" src="../../static/images/InitiateIcon.png" mode=""></wd-img>
			  </view>
			  <view class="timeline-content">
				<view class="timeline-title">发起合同</view>
				<view class="timeline-desc">发起人</view>
			  </view>
			  <view class="timeline-time">2025-08-13</view>
			</view>
			<view class="timeline-line"></view>
			
			<!-- 签署 -->
			<view class="timeline-item">
			  <view class="timeline-node">
				  <wd-img class="timeline-node-icon" src="../../static/images/signIcon.png" mode=""></wd-img>
				<!-- <uni-icons type="person" size="16" color="#666"></uni-icons> -->
			  </view>
			  <view class="timeline-content p-relative">
				<view class="timeline-title mb-30rpx">签署</view>
				<view class="timeline-desc desc-location">2人无序签</view>
				<!-- 签署人 -->
				<view class="signer-item p-relative" v-for="(item,i) in signerList" :key="i">
				  <view class="signer-item-top">
					<view class="signer-item-radio"></view>
					<view class="signer-item-title">
						签署人
					</view>
				  </view>
				  <view class="signer-item-con">
				  	<view class="signer-info">
						<text class="signer-name">{{ item.name }}</text>
						<text class="signer-status">{{ item.status }}</text>
				  	</view>
				  	<view class="signer-time">{{ item.time }}</view>
				  </view>
				</view>
				<!-- <view class="timeline-time">2025-08-13</view> -->
			  </view>
			</view>
		  </view>
		  <view class="" style="height: 80rpx;"></view>
		</scroll-view>
	</view>
	<view class="flex-bottom-row">
		<view class="bottom-btn-item" v-for="(item,i) in tabList" :key="i" @click="operateFunc(item.type)">
			<view class="bottom-btn-item-icon">
				<wd-img class="images" :src="item.icon" mode=""></wd-img>
			</view>
			<view class="bottom-btn-item-name">
				{{ item.title }}
			</view>
		</view>
	</view>
</view>

<!-- 修改备注 -->
<wd-popup v-model="show" custom-style="width:80vw;height:650rpx;border-radius:24rpx;" @close="handleClose">
  <text class="custom-txt">
	  <view class="remark-title">
			修改合同备注
	  </view>
	  <wd-textarea v-model="remarkPopup" size="large" class="remark-textarea" placeholder="备注" />
  </text>
  <view class="popup-btn" @click="saveRemark">
  	保存
  </view>
</wd-popup>

<!-- 拒签 -->
<wd-popup v-model="showRefusePopup" position="bottom" custom-style="height: 70vh;background:#F5F5F5;border-top-right-radius: 18rpx;	border-top-left-radius: 18rpx;">
	<view class="flex flex-col h-full p-relative">
		<view class="flex popup-style justify-center items-center h-70px relative">
			<wd-text text="添加签署方" size="16px" bold />
	
			<wd-button class="!absolute left-10px" type="icon" icon="close" size="small"
				@click="showRefusePopup = false" />
		</view>
		<view class="mt-20rpx">
			<wd-collapse v-model="value" accordion class="mt-20rpx">
			  <wd-collapse-item title="选择拒签原因" name="item1">拒签原因列表</wd-collapse-item>
			</wd-collapse>
		</view>
		<view class="select-contract">
			<view class="select-contract-title">
				选择签署合同
			</view>
			<view class="select-contract-list">
				<view class="contract-list" v-for="(item,i) in contractList" :key="i" @click="selectContract(item.id)">
					{{ item.name + item.type }}
					<wd-img class="select-icon" v-if="contractId == item.id" src="../../static/images/select.png" mode=""></wd-img>
				</view>
			</view>
		</view>
		<view class="w-100% px-15px pt-24px pb-24px box-border popup-bottom-btn">
			<SubmitBtn :btnInfo="{isdisabled:true,btnText:'确定'}" @click="onConfirm"></SubmitBtn>
		</view>
	</view>
</wd-popup>	
</template>

<script setup>
import { ref,reactive } from 'vue'

const tab = ref(0);
const show = ref(false);
const remark = ref("备注信息展示");
const remarkPopup = ref("");
const showRefusePopup = ref(false);
const value = ref('');
const contractId = ref('');

const selectContract = (value) => {
	contractId.value = value;
}

const editRemark = () => {
	remarkPopup.value = remark.value;
	show.value = true;
}
const saveRemark = () => {
	remark.value = remarkPopup.value;
	show.value = false;
}

const deleteRemark = () => {
	remark.value = '';
}

const contractList = ref([
	{id:1,name:"合同名称",type:".pdf"},
	{id:2,name:"合同名称",type:".pdf"},
	{id:3,name:"合同名称",type:".pdf"},
	{id:4,name:"合同名称",type:".pdf"},
	{id:5,name:"合同名称",type:".pdf"},
	{id:6,name:"合同名称",type:".pdf"},
])

const tabList = reactive([
	{title:'下载',icon:'../../static/tabbar/downIcon.png',type:'down'},
	{title:'分享',icon:'../../static/tabbar/shareIcon.png',type:'share'},
	{title:'拒签',icon:'../../static/tabbar/refuseIcon.png',type:'refuse'},
	{title:'签署',icon:'../../static/tabbar/signIcon.png',type:'sign'},
])

const signerList = ref([
	{name:"姓名",status:"签署状态",time:"2025-08-13"},
	{name:"姓名",status:"签署状态",time:"2025-08-13"},
	{name:"姓名",status:"签署状态",time:"2025-08-13"},
	{name:"姓名",status:"签署状态",time:"2025-08-13"},
])

// 复制合同编号
const copyContractNumber = () => {
  uni.setClipboardData({
    data: '6416546164az',
    success: () => {
      showToast('复制成功');
    }
  });
};



const operateFunc = (type) => {
	switch (type){
		case "refuse":
			showRefusePopup.value = true
			break;
		case "sign":
			clickJump("/pages/contractType/demo")
			break;
	}
}

const clickJump = (url) => {
	uni.navigateTo({
		url:url,//"/pages/contractType/signatureFile"
	})
}

const jumpIndex = (url) => {
	uni.switchTab({   
		url:'../home/index'
	})
}
onLoad((query) => {
	if(query.type){
		console.log(query.type)
		tab.value = Number(query.type)
	}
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
.top{
	height: 50rpx;
	display: flex;
	line-height: 50rpx;
	text-align: center;
	position:fixed;
	width: 100%;
}
.back-icon{
	margin-left: 30rpx;
	position: absolute;
	width: 30rpx;
	height: 16rpx;
	background-size: 100%;
	margin-top: 5px;
	background-repeat: no-repeat;
	background-image: url('../../static/images/icon.png');
	transform: rotate(90deg); /* 设置旋转角度 */
}
.page-name{
	margin: auto;
	/* margin-left: 33%; */
	font-family: PingFang-SC-Bold;
	font-size: 32rpx;
}

.detail-con{
	margin-top: 80rpx;
	padding: 0;
	background-color: #f5f5f5;
	min-height: 90vh;
	margin-bottom: 180rpx;
}
.flex-bottom-row{
	height: 120rpx;
	width: 100%;
	background-color: #fff;
	position: fixed;
	bottom: 0;
	display: flex;
}
.bottom-btn-item{
	width: 25%;
}
.bottom-btn-item-icon{
	width: 100%;
	text-align: center;
	padding-top: 24rpx;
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

/* 内容区域样式 */
.content {
  flex: 1;
  margin-bottom: 180rpx !important; /* 为底部操作栏留出空间 */
}

.section {
  margin-bottom: 30rpx;
  padding: 30rpx;
  background-color: #fff;
}
.section:first-child {
	margin-top: 30rpx;
}

>>> .uni-scroll-view-content{
	padding-bottom: 200rpx !important;
}
.section-title {
  /* font-size: 14px;
  color: #999;
  margin-bottom: 12px; */
  font-family: PingFang-SC-Regular;
  font-size: 28rpx;
  color: #666666;
  line-height: 36rpx;
  margin-bottom: 20px;
}

/* 合同名称样式 */
.contract-name {
  font-size: 28rpx;
  font-family: PingFang-SC-Medium;
  color: #333333;
}

/* 文件信息样式 */
.file-info {
  position: relative;
}

.file-name {
  font-size: 28rpx;
  font-family: PingFang-SC-Medium;
  color: #333333;
}
.file-no{
	font-family: PingFang-SC-Regular;
	font-size: 22rpx;
	color: #666666;
	margin-top: 15rpx;
}
.contract-number {
  font-size: 14px;
  color: #666;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.copy-btn {
  font-family: PingFang-SC-Regular;
  font-size: 26rpx;
  color: #666666;
}

.status-tag {
	width: 134rpx;
	height: 60rpx;
	background: rgba(51,85,255,0.1);
	border-radius: 30rpx 0rpx 0rpx 30rpx;
	position: absolute;
	top: 24rpx;
	right: 0;
	border-top-left-radius: 24rpx;
	border-bottom-left-radius: 24rpx;
	font-size: 26rpx;
	color: #3355FF;
	text-align: center;
	line-height: 60rpx;
}

/* 信息项样式 */
.info-item {
  display: flex;
  justify-content: space-between;
  padding: 26rpx 0;
  border-bottom: 1px solid rgba(0,0,0,0.1);
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #666666;
}

.info-value {
  font-size: 28rpx;
  color: #333333;
  text-align: right;
  font-family: PingFang-SC-Medium;
}

/* 备注样式 */
.remark-content {
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #333333;
	line-height: 36rpx;
	margin-bottom: 20rpx;
	min-height: 36rpx;
}

.remark-actions {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
}

.edit-btn {
	font-family: PingFang-SC-Regular;
	color: #3355FF;
	font-size: 28rpx;
}

.delete-btn {
	font-family: PingFang-SC-Regular;
	color: #E63740;
	font-size: 28rpx;
}

/* 时间线样式 */
.timeline-item {
  display: flex;
  position: relative;
  padding-bottom: 30rpx;
}

.timeline-node {
  width: 50rpx;
  height: 50rpx;
  border-radius: 50%;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
  flex-shrink: 0;
}
.timeline-node-icon{
	width: 100%;
	height: 100%;
	border-radius: 50%;
}
.timeline-content {
  flex: 1;
}

.timeline-title {
 font-family: PingFang-SC-Medium;
 font-size: 28rpx;
 color: #333333;
 margin-bottom: 15rpx;
}

/* .timeline-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
} */
.desc-location{
	position: absolute;
	right: 0;
	top: 0;
}
.timeline-time,.timeline-desc {
  flex-shrink: 0;
  margin-left: 12rpx;
  font-family: PingFang-SC-Regular;
  font-weight: 400;
  font-size: 28rpx;
  color: #666666;
}

.timeline-line {
  position: absolute;
  left: 50rpx;
  top: 150rpx;
  width: 1rpx;
  height:100rpx;
  background-color: rgba(0, 0, 0, 0.1);
}

/* 签署人样式 */
.signer-item {
  padding: 24rpx;
  background-color: #f9f9f9;
  border-radius: 10rpx;
  margin-bottom: 16rpx;
}

.signer-item:last-child {
  margin-bottom: 0;
}
.signer-item-con{
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.signer-item-radio{
	width: 20rpx;
	height: 20rpx;
	background: #DDDDDD;
	border-radius: 10rpx;
	float: left;
	margin-top: 10rpx;
	margin-right: 20rpx;
}
.signer-item-title{
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #333333;
	margin-bottom: 24rpx;
}
.signer-info {
  display: flex;
  gap: 12px;
}

.signer-name {
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #666666;
	margin-left: 44rpx;
}

.signer-status {
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #3355FF;
}

.signer-time {
   font-family: PingFang-SC-Regular;
   font-size: 28rpx;
   color: #666666;
   position: absolute;
   right: 24rpx;
   top: 24rpx;
}
.remark-title{
	font-family: PingFang-SC-Regular;
	padding: 30rpx;
	font-size: 28rpx;
	color: #666666;
	line-height: 36rpx;
}
.custom-txt{
	padding: 30rpx;
	/* width: 80vw;
	height: 300rpx; */
}
.popup-btn{
	font-family: PingFang-SC-Regular;
	text-align: center;
	width: 280rpx;
	height: 72rpx;
	background: #3355FF;
	border-radius: 36rpx;
	font-size: 32rpx;
	color: #FFFFFF;
	line-height: 72rpx;
	margin: auto;
}
>>> .wd-textarea__value{
	padding: 30rpx 10rpx;
	background-color: #eeeeee !important;
}
.popup-bottom-btn{
	position: absolute;
	bottom: 0;
}
.popup-style{
	font-family: PingFang-SC-Medium;
	font-size: 30rpx;
	color: #333333;
	background: #fff;
}
>>> .wd-collapse-item__header{
	padding: 30rpx;
	font-family: PingFang-SC-Regular !important;
	font-size: 28rpx;
	color: #666666 !important;
}
>>> .wd-collapse-item__title{
	color: #666666 !important;
}
.select-contract{
	padding: 30rpx;
	margin-top: 24rpx;
	background-color: #ffffff;
}
.select-contract-title{
	font-size: 28rpx;
	font-family: PingFang-SC-Regular;
	color: #666666;
	line-height: 36rpx;
}
.select-contract-list{
	margin-top: 39rpx;
	font-family: PingFang-SC-Regular;
	font-size: 28rpx;
	color: #333333;
}
.contract-list{
	margin-bottom: 20rpx;
}
.contract-list:last-child{
	margin-bottom: 0rpx;
}
.select-icon{
	width: 30rpx;
	height: 30rpx;
	float: right;
	margin-top: 5rpx;
}
</style>
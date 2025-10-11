<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
  },
}
</route>
<template>
  <view class="container">
    <!-- 顶部信用信息区域 -->
    <view class="credit-header">
      <view class="location">
        <text class="location-text" @click="clickJump('/pages/demand/dingwei')">{{ address }}</text>
        <uni-icons type="arrowdown" size="14" color="#ffffff" />
      </view>

      <view class="credit-score">
        <text class="score">{{ score }}</text>
        <view class="credit-status">
          <text class="status-text">信用极好</text>
          <text class="evaluate-time">评估时间: {{ evaluateTime }}</text>
        </view>
        <view class="improve-btn" @click="clickJump('/pages/credit/index')">提升信用</view>
      </view>

      <!-- 信用评分进度条 -->
      <view class="score-progress">
        <view class="progress-bar" :style="{ width: (score / 900) * 100 + '%' }"></view>
        <view class="progress-markers">
          <text class="marker" v-for="marker in markers" :key="marker">{{ marker }}</text>
        </view>
      </view>
    </view>

    <!-- 功能快捷入口 -->
    <view class="function-grid">
      <!-- 第一行功能 -->
      <view class="grid-row mb-0">
        <view
          class="grid-item"
          v-for="(item, index) in topFunctions"
          :key="index"
          @click="clickJump(item.url)"
        >
          <view class="icon-wrapper">
            <!-- <uni-icons :type="item.icon" size="24" color="#ffffff" />  :style="{ backgroundColor: item.bgColor }"-->
            <wd-img :src="item.iconsrc" mode="图片" class="w-100 h-100"></wd-img>
          </view>
          <text class="function-name">{{ item.name }}</text>
        </view>
      </view>
    </view>
    <view class="function-grid">
      <!-- 第二行功能 -->
      <view class="grid-row">
        <view class="grid-item" v-for="(item, index) in middleFunctions" :key="index">
          <view class="icon-wrapper small-icon">
            <wd-img :src="item.iconsrc" mode="图片" class="w-100 h-100"></wd-img>
          </view>
          <text class="function-name">{{ item.name }}</text>
        </view>
      </view>

      <!-- 第三行功能 -->
      <view class="grid-row mb-0">
        <view class="grid-item" v-for="(item, index) in bottomFunctions" :key="index">
          <view class="icon-wrapper small-icon">
            <wd-img :src="item.iconsrc" mode="图片" class="w-100 h-100"></wd-img>
          </view>
          <text class="function-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- 市场动态 -->
    <view class="market-section">
      <text class="section-title">市场动态</text>
      <view class="news-cards">
        <view
          class="news-card"
          @click="clickJump('/pages/market/index')"
          v-for="(item, index) in marketNews"
          :key="index"
          :style="{ backgroundColor: item.bgColor, color: item.color }"
        >
          <view class="news-header">
            <text class="news-type">{{ item.type }}</text>
            <wd-img :src="item.iconsrc" mode="图片" style="width: 22rpx; height: 28rpx"></wd-img>
            <!-- <image src="/src/static/logo.svg" style="width:22rpx;height:28rpx;" mode=""></image> -->
            <!-- <uni-icons type="hotfill" size="5" color="#ff3b30" v-if="item.isHot" /> -->
          </view>
          <text class="news-content" :style="{ color: item.color }">{{ item.content }}</text>
        </view>
      </view>
    </view>

    <!-- 热门供需 -->
    <view class="demand-section">
      <text class="section-title">热门供需</text>
      <!-- 这里可以根据实际需求添加热门供需内容 -->
      <view class="flex">
        <view class="demand-list" v-for="(item, i) in demandList" :key="i">
          <view
            class="demand-list-item"
            v-if="item.type === '供应'"
            @click="clickJump('/pages/demand/homeDetail')"
          >
            <view class="demand-list-item-img"></view>
            <view class="demand-list-item-type">
              <view class="type-style">
                {{ item.type }}
              </view>
            </view>
            <view class="demand-list-item-desc">
              {{ item.desc }}
            </view>
            <view class="demand-list-item-user flex">
              <view class="list-item-user-img"></view>
              <view class="list-item-user-name">
                {{ item.name }}
              </view>
              <view class="list-item-user-state">
                {{ item.state }}
              </view>
            </view>
          </view>
          <view class="demand-list-item" v-else @click="clickJump('/pages/demand/collectDetail')">
            <view class="flex p-relative">
              <view class="demand-list-item-type demand-style">
                <view class="type-style">
                  {{ item.type }}
                </view>
              </view>
              <view class="demand-list-item-title">
                {{ item.desc }}
              </view>
            </view>
            <view class="demand-list-item-price">{{ item.price }} 元</view>
            <view class="demand-list-item-label">
              <view class="list-item-label" v-for="(obj, o) in item.data" :key="o">
                {{ obj.text }}
              </view>
            </view>
            <view class="demand-list-item-user flex">
              <view class="list-item-user-img"></view>
              <view class="list-item-user-name">
                {{ item.name }}
              </view>
              <view class="list-item-user-state">
                {{ item.state }}
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 信用评分数据
const score = ref(785)
const evaluateTime = ref('2025-08-10')
const markers = ref([150, 300, 450, 600, 750, 900])

//定位信息
const address = ref('定位');
const errorAddressMessage = ref('')

// 功能菜单数据
const topFunctions = ref([
  {
    name: '信用码',
    icon: 'creditcard',
    bgColor: '#52c41a',
    iconsrc: '../../static/images/code.png',
    url: '/pages/creditCode/index',
  },
  {
    name: '发需求',
    icon: 'compose',
    bgColor: '#1890ff',
    iconsrc: '../../static/images/demand.png',
    url: '/pages/demand/index',
  },
  {
    name: '建合同',
    icon: 'file-text',
    bgColor: '#fa8c16',
    iconsrc: '../../static/images/contract.png',
    url: '/pages/contract/index',
  },
  {
    name: '扫一扫',
    icon: 'scan',
    bgColor: '#722ed1',
    iconsrc: '../../static/images/scanCode.png',
    url: '/pages/creditCode/index',
  },
])

const middleFunctions = ref([
  { name: '找工作', icon: 'briefcase', bgColor: '#f5222d', iconsrc: '../../static/images/Job.png' },
  { name: '租房', icon: 'home', bgColor: '#fa8c16', iconsrc: '../../static/images/rent.png' },
  { name: '二手房', icon: 'house', bgColor: '#52c41a', iconsrc: '../../static/images/home.png' },
  { name: '二手车', icon: 'car', bgColor: '#1890ff', iconsrc: '../../static/images/car.png' },
  {
    name: '本地服务',
    icon: 'service',
    bgColor: '#eb2f96',
    iconsrc: '../../static/images/server.png',
  },
])

const bottomFunctions = ref([
  { name: '周边游', icon: 'map', bgColor: '#00b42a', iconsrc: '../../static/images/tourism.png' },
  { name: '酒店民宿', icon: 'hotel', bgColor: '#1296db', iconsrc: '../../static/images/hotel.png' },
  {
    name: '休闲娱乐',
    icon: 'music',
    bgColor: '#ff7d00',
    iconsrc: '../../static/images/amusement.png',
  },
  { name: '美食', icon: 'food', bgColor: '#f53f3f', iconsrc: '../../static/images/delicacies.png' },
  { name: '更多', icon: 'more', bgColor: '#86909c', iconsrc: '../../static/images/more.png' },
])

// 市场动态数据
const marketNews = ref([
  {
    type: '行业资讯',
    content: '描述语',
    isHot: true,
    color: '#3355FF',
    bgColor: 'rgba(51, 85, 255, 0.12)',
    iconsrc: '../../static/images/fire.png',
  },
  {
    type: '政策更新',
    content: '描述语',
    isHot: true,
    color: '#FF9500',
    bgColor: 'rgba(255, 149, 0, 0.12)',
    iconsrc: '../../static/images/medal.png',
  },
  {
    type: '成功案例',
    content: '描述语',
    isHot: false,
    color: '#FF0000',
    bgColor: 'rgba(255, 0, 0, 0.12)',
    iconsrc: '../../static/images/star.png',
  },
])

// 提升信用
const clickJump = (url) => {
  uni.navigateTo({
    url,
  })
}

// 供需列表
const demandList = ref([
  {
    img: '',
    type: '供应',
    desc: '发布的信息内容摘要',
    name: '发布人',
    state: '信用极好',
  },
  {
    type: '需求',
    desc: '标题内容标题内容 标题内容',
    name: '发布人',
    state: '信用极好',
    price: '5000-8000',
    data: [{ text: '标签' }],
  },
])

// 获取位置
const getCurrentLocation = () => {
	// 调用uniapp的定位API
	uni.getLocation({
	  type: 'gcj02', // 国测局坐标体系，适用于国内
	  altitude: false, // 是否获取高度信息
	  geocode: true, // 是否解析地址信息
	  highAccuracyExpireTime: 3000, // 高精度定位超时时间
	  success: (res) => {
		console.log(res)
	    address.value = res.address.poiName
	    
	    uni.showToast({
	      title: '定位成功',
	      icon: 'success'
	    });
	  },
	  fail: (err) => {
	    
	    // 根据错误码显示不同的错误信息
	    switch(err.errCode) {
	      case 1000:
	        errorAddressMessage.value = '未知错误';
	        break;
	      case 1001:
	        errorAddressMessage.value = '未授权定位权限';
	        break;
	      case 1002:
	        errorAddressMessage.value = '定位服务未开启';
	        break;
	      case 1003:
	        errorAddressMessage.value = '获取位置信息超时';
	        break;
	      case 1004:
	        errorAddressMessage.value = '位置信息不可用';
	        break;
	      default:
	        errorAddressMessage.value = `定位失败: ${err.errMsg}`;
	    }
	    
	    uni.showToast({
	      title: errorAddressMessage.value,
	      icon: 'none'
	    });
	    
	    console.error('定位失败:', err);
	  }
	});
}

onMounted(() => {
  // navigationStyle
  uni.setNavigationBarColor({
    backgroundColor: '#3355FF',
  })
  getCurrentLocation();
})
</script>

<style scoped>
.demand-list {
  width: calc(100vw - 60rpx);
  border-radius: 16rpx;
}
.demand-list-item {
  width: 100%;
  padding: 30rpx 0;
  background-color: #ffffff;
  border-radius: 16rpx;
  justify-content: space-between;
}
.demand-list-item-img {
  height: 450rpx;
}
.demand-list-item-type {
  padding: 20rpx 14rpx;
  position: relative;
  width: 55rpx;
}
.demand-style {
  float: left;
  position: absolute;
  top: 20rpx;
}
.demand-list-item-title {
  /* width: calc(100% - 80rpx); */
  padding: 0 14rpx;
  text-indent: 2em;
  font-family: PingFang-SC-Regular;
}
.demand-list-item-price {
  font-size: 32rpx;
  font-family: PingFang-SC-Medium;
  color: #3355ff;
  line-height: 38rpx;
  padding: 24rpx 14rpx;
}
.demand-list-item-label {
  padding: 0 14rpx;
}
.list-item-label {
  display: inline-block;
  border-radius: 16rpx;
  font-family: PingFang-SC-Regular;
  font-size: 22rpx;
  color: #333333;
  text-align: center;
  align-items: center;
  padding: 6rpx 20rpx;
  background-color: RGBA(51, 85, 255, 0.1);
}
.type-style {
  font-family: PingFang-SC-Medium;
  font-size: 28rpx;
  color: #333333;
  line-height: 38rpx;
  position: absolute;
  left: 14rpx;
  right: 0;
  bottom: 20rpx;
  z-index: 5;
}
.demand-list-item-type::after {
  content: '';
  position: absolute;
  width: 55rpx;
  left: 14rpx;
  right: 0;
  bottom: 20rpx;
  height: 20rpx;
  background-color: #ffb900;
}
.demand-list-item-desc {
  font-family: PingFang-SC-Regular;
  font-size: 24rpx;
  color: #333333;
  line-height: 38rpx;
  padding: 0 14rpx;
}
.demand-list-item-user {
  padding: 0 14rpx;
  margin-top: 15rpx;
}
.list-item-user-img {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background-color: #eeeeee;
  margin-right: 12rpx;
}
.list-item-user-name,
.list-item-user-state {
  font-family: PingFang-SC-Regular;
  font-size: 22rpx;
  color: #666666;
  line-height: 38rpx;
  width: 41%;
}
.list-item-user-state {
  color: #3355ff;
  text-align: right;
}
.demand-list:nth-child(odd) {
  margin-right: 8rpx;
}
.demand-list:nth-child(even) {
  margin-left: 8rpx;
}
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* 从上到下的渐变色，这里使用蓝色到紫色的渐变示例 */
  /* background: linear-gradient(to bottom, #3355FF 0%, #F5F5F5 85%, #F5F5F5 85%, #F5F5F5 100%); */
  background: linear-gradient(180deg, #3355ff 0%, #3355ff 29%, #f7f7f7 70%);
}

/* 顶部信用信息样式 */
.credit-header {
  padding: 20rpx 30rpx 50rpx;
  color: #ffffff;
  position: relative;
  padding-top: 0 !important;
}

.location {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.location-text {
  font-size: 32rpx;
  margin-right: 10rpx;
}

.credit-score {
  display: flex;
  align-items: flex-end;
  margin-bottom: 10rpx;
  position: relative;
}

.score {
  font-size: 98rpx;
  font-family: PingFang-Medium;
  line-height: 1;
  margin-right: 20rpx;
}

.credit-status {
  margin-bottom: 10rpx;
}

.status-text {
  font-size: 30rpx;
  font-family: PingFang-Medium;
  display: block;
  margin-bottom: 5rpx;
}

.evaluate-time {
  font-size: 24rpx;
  font-family: PingFang-SC-Regular;
}

.improve-btn {
  position: absolute;
  top: 10rpx;
  right: 0rpx;
  /* width: 148rpx; */
  border-radius: 50rpx;
  border: 1px solid #ffffff;
  /* height: 56rpx; */
  padding: 9rpx 16rpx;
  text-align: center;
  /* line-height: 56rpx; */
  font-family: PingFang-SC-Regular;
  /* background-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  border: none;
  border-radius: 30rpx;
  padding: 10rpx 20rpx;
  font-size: 24rpx; */
}

/* 评分进度条 */
.score-progress {
  margin-top: 40rpx;
  position: relative;
  height: 20rpx;
  border-top: 8rpx solid rgba(255, 255, 255, 0.2);
  /* background-color: rgba(255, 255, 255, 0.2); */
}

.progress-bar {
  height: 8rpx;
  background-color: rgba(255, 255, 255, 1);
  border-radius: 4rpx;
  margin-top: -8rpx;
}

.progress-markers {
  display: flex;
  justify-content: space-between;
  margin-top: 10rpx;
}

.marker {
  font-size: 24rpx;
  font-family: San Francisco Display;
}
.wd-img {
  width: 100%;
  height: 100%;
}

/* 功能网格样式 */
.function-grid {
  background-color: #ffffff;
  margin: 30rpx;
  border-radius: 20rpx;
  padding: 30rpx 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  padding-bottom: 0;
}

.grid-row {
  display: flex;
  justify-content: space-around;
  margin-bottom: 40rpx;
}

.grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 20%;
}

.icon-wrapper {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 15rpx;
}
.small-icon {
  width: 50rpx;
  height: 50rpx;
}
.function-name {
  font-size: 28rpx;
  color: #333333;
  font-family: PingFang-SC-Regular;
}

/* 市场动态样式 */
.market-section {
  /* background-color: #ffffff; */
  margin: 0 30rpx 30rpx;
  border-radius: 20rpx;
  font-size: 30rpx;
  font-family: PingFang-SC-Bold;
  color: #333333;
  padding: 30rpx 0;
  /* box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05); */
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 25rpx;
  display: block;
}

.news-cards {
  display: flex;
  justify-content: space-between;
  gap: 20rpx;
}

.news-card {
  flex: 1;
  border-radius: 10rpx;
  padding: 20rpx;
  /* opacity: 0.12; */
}

.news-header {
  /* opacity: 1; */
  display: flex;
  align-items: center;
  margin-bottom: 15rpx;
}

.news-type {
  font-size: 28rpx;
  font-family: PingFang-SC-Bold;
  margin-right: 10rpx;
}

.news-content {
  font-size: 24rpx;
  color: #3355ff;
  font-family: PingFang-SC-Regular;
}

/* 热门供需样式 */
.demand-section {
  /* background-color: #ffffff; */
  margin: 0 30rpx 30rpx;
  border-radius: 20rpx;
  padding: 30rpx 0;
  font-size: 30rpx;
  font-family: PingFang-SC-Bold;
  color: #333333;
  padding: 30rpx 0;
  /* box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05); */
  flex-grow: 1;
}
</style>

<style scoped>
.container {
  width: 100%;
  min-height: 100vh;
}
</style>

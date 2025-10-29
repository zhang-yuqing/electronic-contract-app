<route lang="json5" type="page">
{
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '广告',
  },
}
</route>
<template>
  <view class="splash-container">
    <!-- 广告内容区域 -->
    <view class="ad-content">
      <text class="ad-text">开屏广告</text>
    </view>
    
    <!-- 跳过按钮 -->
    <button 
      class="skip-btn" 
      @click="skipAd"
      :disabled="isSkipped"
    >
      {{ isSkipped ? '跳过' : `跳过 ${countDown}s` }}
    </button>
    
    <!-- 进度条 -->
    <view class="progress-bar" :style="{ width: progress + '%' }"></view>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

// 状态管理
const countDown = ref(5); // 倒计时秒数
const progress = ref(0); // 进度条百分比
const isSkipped = ref(false); // 是否已跳过广告
const timer = ref(null); // 计时器

// 路由实例
const router = useRouter();

// 跳过广告
const skipAd = () => {
	console.log("dianji")
  if (!isSkipped.value) {
    isSkipped.value = true;
    clearInterval(timer.value);
    goToHomePage();
  }
};

// 跳转到首页
const goToHomePage = () => {
  // 这里可以根据实际需求修改跳转的路由
  uni.navigateTo({ url: '/pages/login/index' })
};

// 进度更新
const updateProgress = () => {
  const totalSeconds = 5;
  const increment = 100 / (totalSeconds * 10); // 每100ms增加的进度
  
  timer.value = setInterval(() => {
    if (progress.value >= 100) {
      clearInterval(timer.value);
      goToHomePage();
      return;
    }
    
    progress.value += increment;
    
    // 更新倒计时
    if (Math.floor(progress.value / 20) !== countDown.value) {
      countDown.value = Math.floor(progress.value / 20);
    }
	console.log(countDown.value)
  }, 100);
};
onShow(() => {
	isSkipped.value = false;
})
// 生命周期钩子
onMounted(() => {
  updateProgress();
});

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value);
  }
});
</script>

<style scoped>
.splash-container {
  position: relative;
  width: 100%;
  height: 100vh;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.ad-content {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.ad-text {
  font-size: 36rpx;
  color: #333333;
  letter-spacing: 2rpx;
}

.skip-btn {
  position: absolute;
  top: 80rpx;
  right: 30rpx;
  width: 120rpx;
  height: 50rpx;
  line-height: 50rpx;
  text-align: center;
  font-size: 24rpx;
  color: #333333;
  background-color: rgba(51, 51, 51, 0.1) !important;
  border-radius: 25rpx;
  border: none;
  padding: 0;
}

.skip-btn::after {
  border: none;
}

.progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 4rpx;
  background-color: #007aff;
  transition: width 0.1s linear;
}
</style>

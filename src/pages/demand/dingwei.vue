<template>
  <view class="location-page">
    <view class="page-title">位置信息</view>
    
    <!-- 定位状态和信息展示 -->
    <view class="location-container">
      <view v-if="loading" class="loading-state">
        <uni-loading type="spinner" size="24"></uni-loading>
        <text class="loading-text">正在获取位置...</text>
      </view>
      
      <view v-if="errorMessage" class="error-state">
        <uni-icons type="warn" size="24" color="#ff3b30"></uni-icons>
        <text class="error-text">{{ errorMessage }}</text>
      </view>
      
      <view v-if="locationInfo && !loading && !errorMessage" class="location-info">
        <view class="info-item">
          <text class="info-label">经纬度：</text>
          <text class="info-value">{{ locationInfo.longitude }}, {{ locationInfo.latitude }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">地址：</text>
          <text class="info-value">{{ locationInfo.address }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">省份：</text>
          <text class="info-value">{{ locationInfo.province || '未知' }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">城市：</text>
          <text class="info-value">{{ locationInfo.city || '未知' }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">区/县：</text>
          <text class="info-value">{{ locationInfo.district || '未知' }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">街道：</text>
          <text class="info-value">{{ locationInfo.street || '未知' }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">精度：</text>
          <text class="info-value">{{ locationInfo.accuracy }} 米</text>
        </view>
        <view class="info-item">
          <text class="info-label">定位时间：</text>
          <text class="info-value">{{ formatTime(locationInfo.time) }}</text>
        </view>
      </view>
    </view>
    
    <!-- 操作按钮 -->
    <view class="button-group">
      <button 
        class="btn primary" 
        @click="getCurrentLocation"
        :loading="loading"
      >
        获取当前位置
      </button>
      
      <button 
        class="btn secondary" 
        @click="toggleContinuousLocation"
        :disabled="loading"
      >
        {{ isContinuousLocating ? '停止持续定位' : '开始持续定位' }}
      </button>
    </view>
    
    <!-- 定位历史记录 -->
    <view class="history-section" v-if="locationHistory.length > 0">
      <view class="history-title">定位历史</view>
      <view class="history-list">
        <view 
          class="history-item" 
          v-for="(item, index) in locationHistory" 
          :key="index"
        >
          <text class="history-time">{{ formatTime(item.time) }}</text>
          <text class="history-address">{{ item.address || '未知地址' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, onUnmounted } from 'vue';
// import { showToast, getLocation, stopLocationUpdate } from '@dcloudio/uni-app';

// 定位状态
const loading = ref(false);
const errorMessage = ref('');
const locationInfo = ref(null);
const locationHistory = ref([]);
const isContinuousLocating = ref(false);
let locationWatchId = null;

// 格式化时间
const formatTime = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
};

// 获取当前位置
const getCurrentLocation = () => {
  loading.value = true;
  errorMessage.value = '';
  
  // 调用uniapp的定位API
  uni.getLocation({
    type: 'gcj02', // 国测局坐标体系，适用于国内
    altitude: false, // 是否获取高度信息
    geocode: true, // 是否解析地址信息
    highAccuracyExpireTime: 3000, // 高精度定位超时时间
    success: (res) => {
      loading.value = false;
      
      // 补充时间信息
      const locationData = {
        ...res,
        time: Date.now()
      };
      
      locationInfo.value = locationData;
      locationHistory.value.unshift(locationData);
      
      // 限制历史记录数量
      if (locationHistory.value.length > 10) {
        locationHistory.value.pop();
      }
      
      uni.showToast({
        title: '定位成功',
        icon: 'success'
      });
    },
    fail: (err) => {
      loading.value = false;
      
      // 根据错误码显示不同的错误信息
      switch(err.errCode) {
        case 1000:
          errorMessage.value = '未知错误';
          break;
        case 1001:
          errorMessage.value = '未授权定位权限';
          break;
        case 1002:
          errorMessage.value = '定位服务未开启';
          break;
        case 1003:
          errorMessage.value = '获取位置信息超时';
          break;
        case 1004:
          errorMessage.value = '位置信息不可用';
          break;
        default:
          errorMessage.value = `定位失败: ${err.errMsg}`;
      }
      
      uni.showToast({
        title: errorMessage.value,
        icon: 'none'
      });
      
      console.error('定位失败:', err);
    }
  });
};

// 切换持续定位状态
const toggleContinuousLocation = () => {
  if (isContinuousLocating.value) {
    // 停止持续定位
    stopContinuousLocation();
  } else {
    // 开始持续定位
    startContinuousLocation();
  }
};

// 开始持续定位
const startContinuousLocation = () => {
  loading.value = true;
  errorMessage.value = '';
  
  // 调用uniapp的持续定位API
  locationWatchId = uni.watchPosition({
    type: 'gcj02',
    geocode: true,
    interval: 30000, // 定位间隔时间，30秒
    success: (res) => {
      loading.value = false;
      
      if (!isContinuousLocating.value) {
        isContinuousLocating.value = true;
      }
      
      // 补充时间信息
      const locationData = {
        ...res,
        time: Date.now()
      };
      
      locationInfo.value = locationData;
      locationHistory.value.unshift(locationData);
      
      // 限制历史记录数量
      if (locationHistory.value.length > 10) {
        locationHistory.value.pop();
      }
    },
    fail: (err) => {
      loading.value = false;
      isContinuousLocating.value = false;
      
      // 显示错误信息
      errorMessage.value = `持续定位失败: ${err.errMsg}`;
      uni.showToast({
        title: errorMessage.value,
        icon: 'none'
      });
      
      console.error('持续定位失败:', err);
    }
  });
};

// 停止持续定位
const stopContinuousLocation = () => {
  if (locationWatchId) {
    uni.stopLocationUpdate({
      watchId: locationWatchId,
      success: () => {
        isContinuousLocating.value = false;
        uni.showToast({
          title: '已停止持续定位',
          icon: 'none'
        });
      },
      fail: (err) => {
        console.error('停止持续定位失败:', err);
        uni.showToast({
          title: '停止定位失败',
          icon: 'none'
        });
      }
    });
  } else {
    isContinuousLocating.value = false;
  }
};

// 页面卸载时停止持续定位
onUnmounted(() => {
  if (isContinuousLocating.value) {
    stopContinuousLocation();
  }
});

// 页面加载时尝试获取一次定位
getCurrentLocation();
</script>

<style scoped>
.location-page {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
  box-sizing: border-box;
}

.page-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin: 30rpx 0 50rpx;
}

.location-container {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.loading-state, .error-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60rpx 0;
}

.loading-text, .error-text {
  margin-left: 15rpx;
  font-size: 28rpx;
}

.loading-text {
  color: #666;
}

.error-text {
  color: #ff3b30;
}

.location-info {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.info-item {
  display: flex;
  flex-wrap: wrap;
  padding: 10rpx 0;
  border-bottom: 1px solid #f5f5f5;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 28rpx;
  color: #666;
  width: 140rpx;
  flex-shrink: 0;
}

.info-value {
  font-size: 28rpx;
  color: #333;
  flex: 1;
}

.button-group {
  display: flex;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.btn {
  flex: 1;
  height: 90rpx;
  line-height: 90rpx;
  font-size: 30rpx;
  border-radius: 10rpx;
}

.primary {
  background-color: #007aff;
  color: #fff;
}

.secondary {
  background-color: #fff;
  color: #007aff;
  border: 1px solid #007aff;
}

.history-section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 20rpx 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.history-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 20rpx;
  padding-bottom: 15rpx;
  border-bottom: 1px solid #f5f5f5;
}

.history-list {
  max-height: 400rpx;
  overflow-y: auto;
}

.history-item {
  padding: 15rpx 0;
  border-bottom: 1px solid #f5f5f5;
}

.history-item:last-child {
  border-bottom: none;
}

.history-time {
  font-size: 24rpx;
  color: #999;
  display: block;
  margin-bottom: 5rpx;
}

.history-address {
  font-size: 26rpx;
  color: #333;
}
</style>

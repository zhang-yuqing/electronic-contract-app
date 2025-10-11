<template>
  <view class="signature-container">
    <!-- 签名标题 -->
    <view class="signature-title">请在此处签名</view>
    
    <!-- 签名画布区域 -->
    <view class="signature-pad" :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }">
      <canvas 
        type="2d"
        canvas-id="signatureCanvas"
        class="signature-canvas"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
      ></canvas>
      
      <!-- 签名提示（未签名时显示） -->
      <view v-if="!hasSignature" class="signature-hint">
        <text>请在上方区域签名</text>
      </view>
    </view>
    
    <!-- 操作按钮区域 -->
    <view class="signature-actions">
      <button 
        class="action-btn clear-btn" 
        @click="clearSignature"
      >
        <text class="btn-text">清除</text>
      </button>
      <button 
        class="action-btn save-btn" 
        @click="saveSignature"
        :disabled="!hasSignature"
      >
        <text class="btn-text">保存签名</text>
      </button>
    </view>
    
    <!-- 签名预览（保存后显示） -->
    <view v-if="signatureImage" class="signature-preview">
      <view class="preview-title">签名预览</view>
      <image 
        :src="signatureImage" 
        mode="widthFix"
        class="preview-image"
        :style="{ width: canvasWidth + 'px' }"
        alt="签名预览图"
      ></image>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useWindowSize } from '@/composables/useWindowSize';

// 获取窗口尺寸
const { windowWidth } = useWindowSize();

// 画布尺寸（宽度为屏幕宽度的90%，高度为宽度的60%）
const canvasWidth = computed(() => Math.floor(windowWidth.value * 0.9));
const canvasHeight = computed(() => Math.floor(canvasWidth.value * 0.6));

// 签名状态
const hasSignature = ref(false);
const signatureImage = ref('');
const isDrawing = ref(false);
const lastX = ref(0);
const lastY = ref(0);
let context = null;

// 初始化画布
const initCanvas = () => {
  // 获取canvas上下文
  context = uni.createCanvasContext('signatureCanvas', null);
  
  // 设置画笔样式
  context.setLineWidth(3);          // 线条宽度
  context.setLineCap('round');      // 线条端点样式
  context.setLineJoin('round');     // 线条连接处样式
  context.setStrokeStyle('#000000');// 线条颜色
  
  // 清空画布
  clearCanvas();
};

// 清空画布
const clearCanvas = () => {
  if (!context) return;
  
  context.clearRect(0, 0, canvasWidth.value, canvasHeight.value);
  context.draw();
  hasSignature.value = false;
  signatureImage.value = '';
};

// 触摸开始
const handleTouchStart = (e) => {
  isDrawing.value = true;
  
  // 获取触摸点在画布上的坐标
  const { x, y } = getCanvasCoordinates(e);
  lastX.value = x;
  lastY.value = y;
  
  // 开始绘制一个点
  context.beginPath();
  context.arc(x, y, 1, 0, 2 * Math.PI);
  context.fill();
  context.draw(true);
};

// 触摸移动
const handleTouchMove = (e) => {
  if (!isDrawing.value) return;
  
  // 获取当前触摸点坐标
  const { x, y } = getCanvasCoordinates(e);
  
  // 绘制线条
  context.beginPath();
  context.moveTo(lastX.value, lastY.value);
  context.lineTo(x, y);
  context.stroke();
  context.draw(true);
  
  // 更新上一个点的坐标
  lastX.value = x;
  lastY.value = y;
  hasSignature.value = true;
};

// 触摸结束
const handleTouchEnd = () => {
  isDrawing.value = false;
};

// 清除签名
const clearSignature = () => {
  uni.showModal({
    title: '提示',
    content: '确定要清除当前签名吗？',
    success: (res) => {
      if (res.confirm) {
        clearCanvas();
      }
    }
  });
};

// 保存签名
const saveSignature = () => {
  if (!hasSignature.value) return;
  
  uni.showLoading({
    title: '保存中...'
  });
  
  // 将画布内容保存为图片
  uni.canvasToTempFilePath({
    canvasId: 'signatureCanvas',
    width: canvasWidth.value,
    height: canvasHeight.value,
    destWidth: canvasWidth.value * 2,  // 提高清晰度
    destHeight: canvasHeight.value * 2,
    quality: 1,                        // 图片质量
    success: (res) => {
      uni.hideLoading();
      signatureImage.value = res.tempFilePath;
      
      // 可以在这里将签名图片上传到服务器
      // uploadSignature(res.tempFilePath);
      
      uni.showToast({
        title: '签名保存成功',
        icon: 'success',
        duration: 2000
      });
    },
    fail: (err) => {
      uni.hideLoading();
      console.error('保存签名失败:', err);
      uni.showToast({
        title: '保存失败，请重试',
        icon: 'none',
        duration: 2000
      });
    }
  }, null);
};

// 将触摸坐标转换为画布坐标
const getCanvasCoordinates = (e) => {
  // 获取画布的位置信息
  const rect = uni.createSelectorQuery().select('.signature-canvas').boundingClientRect();
  
  return new Promise((resolve) => {
    rect.exec((res) => {
      if (res && res[0]) {
        const { left, top } = res[0];
        // 计算触摸点在画布上的相对坐标
        const x = e.touches[0].clientX - left;
        const y = e.touches[0].clientY - top;
        resolve({ x, y });
      } else {
        resolve({ x: 0, y: 0 });
      }
    });
  });
};

// 组件挂载时初始化画布
onMounted(() => {
  // 等待DOM渲染完成后初始化画布
  setTimeout(initCanvas, 50);
});

// 暴露方法供父组件调用
defineExpose({
  clearSignature,
  saveSignature,
  getSignatureImage: () => signatureImage.value
});
</script>

<style scoped>
.signature-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.signature-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 30rpx;
}

.signature-pad {
  position: relative;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 30rpx;
}

.signature-canvas {
  position: relative;
  z-index: 1;
}

.signature-hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #ccc;
  font-size: 30rpx;
  z-index: 0;
}

.signature-actions {
  display: flex;
  justify-content: space-around;
  width: 100%;
  max-width: 600rpx;
  margin-bottom: 40rpx;
}

.action-btn {
  width: 240rpx;
  height: 80rpx;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  border: none;
}

.clear-btn {
  background-color: #f0f0f0;
  color: #666;
}

.save-btn {
  background-color: #007aff;
  color: #fff;
}

.save-btn:disabled {
  background-color: #ccc;
  color: #999;
  opacity: 0.7;
}

.signature-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.preview-title {
  font-size: 32rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.preview-image {
  border: 1px solid #eee;
  border-radius: 10rpx;
  margin-bottom: 20rpx;
}
</style>

<template>
	<view class="common-container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		 <!-- 文档预览区域 -->
		 <view class="" v-if="isHearder">
		 	<image
		 	  :src="signatureImage" 
		 	  mode="widthFix"
		 	  class="preview-image"
		 	  style="width:232rpx;height:150rpx"
		 	  alt="签名预览图"
		 	></image>
		 </view>
		<!-- 签名面板 (默认隐藏) -->
		<view class="signature-panel p-relative" v-else>
		  <view class="panel-header">
			<view class="panel-close" @click="closeSignaturePanel">
			  <uni-icons type="close" size="20" color="#666"></uni-icons>
			</view>
		  </view>
		  <view class="signature-canvas">
			<!-- 签名画布 -->
			<canvas 
			  type="2d"
			  canvas-id="signatureCanvas"
			  class="signature-canvas"
			  @touchstart="startDrawing"
			  @touchmove="draw"
			  @touchend="endDrawing"
			></canvas>
		  </view>
		  <view class="signature-actions">
			<view class="signature-btn reset-btn" @click="clearCanvas">重写</view>
			<view class="signature-btn save-btn" @click="saveSignature">保存</view>
		  </view>
		</view>
	</view>
	<view class="fixed-footer" v-if="isHearder">
		<view class="footer-left w-50">
			<view v-for="(item,i) in footerInfo" :key="i" class="footer-content" @click="handle(item.type)">
				<view class="footer-icon">
					<wd-img class="footer-icon" :src="item.icon" mode=""></wd-img>
				</view>
				<view class="footer-name">
					{{ item.name }}
				</view>
			</view>
			<!-- <view class="footer-content">
				<view class="footer-icon">
					<wd-img class="footer-icon-img" src="../../static/images/date.png" mode=""></wd-img>
				</view>
				<view class="footer-name">
					日期
				</view>
			</view> -->
		</view>
		<view class="footer-right w-50">
			<view class="footer-btn">
				确定签署
			</view>
		</view>
	</view>
</template>
<script setup>
	import { ref } from "vue"
	import SignaturePad from './components/SignaturePad.vue';
	import { useWindowSize } from './components/useWindowSize';
	
	const isHearder = ref(true)
	const headerObj = ref({
		name: '签署文件',
		url: "/pages/contractType/detail",
	});
	
	//底部导航
	const footerInfo = ref([
		{name:'签字',icon:'../../static/images/pen.png',type: 'pen'},
		{name:'日期',icon:'../../static/images/date.png',type: 'date'}
	])
	
	const handle = (val) => {
		val == 'pen' ? isHearder.value = false : isHearder.value = true;
		handlePage();
	}
	
	
	const closeSignaturePanel = () => {
	  showSignature.value = false;
	};
	
	const switchPage = () => {
		isHearder.value = true;
		handlePage();
	}
	const handlePage = () => {
		isHearder.value == true ? (console.log(12322),headerObj.value = Object.assign({name: '签署文件',
		url: "/pages/contractType/detail",})) : (console.log(123),headerObj.value = Object.assign({name: '添加手写签名',
		url: "/pages/contractType/detail",isEmit:true}));
	}
	
//绘制签名
// 签名图像
const signatureImage = ref('');

// 绘图状态
const isDrawing = ref(false);
const lastX = ref(0);
const lastY = ref(0);
const context = ref(null);

// 初始化画布
onMounted(() => {
  // 获取2D上下文
  context.value = uni.createCanvasContext('signatureCanvas', this);
  
  // 设置画笔样式
  context.value.setLineWidth(5);
  context.value.setLineCap('round');
  context.value.setLineJoin('round');
  context.value.setStrokeStyle('#000000');
  
  // 初始化画布背景为白色
  // context.value.setFillStyle('#ffffff');
  // context.value.fillRect(0, 0, canvasWidth.value, canvasHeight.value);
  context.value.draw();
});

// 开始绘制
const startDrawing = (e) => {
  isDrawing.value = true;
  
  // 获取触摸点在画布上的坐标
  const { x, y } = getPositionInCanvas(e);
  lastX.value = x;
  lastY.value = y;
};

// 绘制中
const draw = (e) => {
  if (!isDrawing.value) return;
  
  // 阻止触摸滑动时页面滚动
  e.preventDefault();
  
  const { x, y } = getPositionInCanvas(e);
  
  // 绘制线条
  context.value.beginPath();
  context.value.moveTo(lastX.value, lastY.value);
  context.value.lineTo(x, y);
  context.value.stroke();
  context.value.draw(true); // 保留之前的绘制
  
  // 更新上一个点的坐标
  lastX.value = x;
  lastY.value = y;
};

// 结束绘制
const endDrawing = () => {
  isDrawing.value = false;
};

// 清除画布
const clearCanvas = () => {
  // 清除画布并填充白色背景
  // context.value.setFillStyle('#ffffff');
  // context.value.fillRect(0, 0, canvasWidth.value, canvasHeight.value);
  context.value.draw();
  
  // 清除预览图
  signatureImage.value = '';
};

// 保存签名
const saveSignature = () => {
  uni.canvasToTempFilePath({
    canvasId: 'signatureCanvas',
    success: (res) => {
      signatureImage.value = res.tempFilePath;
      
      // 可以在这里添加上传服务器的逻辑
      // uploadSignature(res.tempFilePath);
      isHearder.value = true;
	  handlePage();
    },
    fail: (err) => {
      console.error('保存签名失败:', err);
      uni.showToast({
        title: '保存失败',
        icon: 'none',
        duration: 2000
      });
    }
  }, this);
};


const coordinates = ref('');
// 计算触摸点在画布上的相对坐标
const getPositionInCanvas = (e) => {
  // 获取画布位置信息
  const query = uni.createSelectorQuery().in(this);
  coordinates.value = "";
  
  // 使用同步方式获取位置信息
  query.select('.signature-canvas').boundingClientRect(data => {
      coordinates.value = data;
   }).exec();
   
   console.log(coordinates.value)
   
   // 计算相对坐标
   const x = e.touches[0].clientX - coordinates.value.left;
   const y = e.touches[0].clientY - coordinates.value.top;
   return { x, y };
};


// 上传签名到服务器 (示例方法)
const uploadSignature = (tempFilePath) => {
  uni.uploadFile({
    url: 'https://your-server.com/upload-signature', // 替换为你的服务器地址
    filePath: tempFilePath,
    name: 'signature',
    formData: {
      'user': 'some-user-id' // 可以添加额外的表单数据
    },
    success: (uploadFileRes) => {
      console.log('上传成功:', uploadFileRes.data);
    },
    fail: (err) => {
      console.error('上传失败:', err);
    }
  });
};
</script>
<style scoped>
	/* 文档容器样式 */
	.document-container {
	  flex: 1;
	  padding: 16rpx;
	}

	.document-content {
	  background-color: #fff;
	  border-radius: 16rpx;
	  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
	  overflow: hidden;
	}

	.document-placeholder {
	  min-height: 600rpx;
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  justify-content: flex-start;
	  padding: 40rpx 20rpx;
	  position: relative;
	}

	.document-title {
	  font-size: 20rpx;
	  font-weight: bold;
	  color: #333;
	  margin-bottom: 40rpx;
	  text-align: center;
	}

	/* 签名区域样式 */
	.preview-image{
		width: 232rpx !important;
		height: 150rpx !important;
		background: rgba(51,85,255,0.1);
		position:absolute;
		bottom: 250rpx;
		right: 94rpx;
	}
	.signature-panel{
		background-color: #F5F5F5;
		margin-top: 80rpx;
		height: 90vh;
	}
	.signature-canvas{
		width: calc(100vw - 130rpx);
		height: 90vh;
		position:absolute;
		right: 0;
	}
	.signature-actions{
		width: 130rpx;
		height: 90vh;
		background-color: #ffffff;
		position: absolute;
		top: 0;
	}
	.signature-btn{
		width: 130rpx;
		height: 72rpx;
		border-radius: 12rpx;
		font-family: PingFang-SC-Regular;
		font-size: 26rpx;
		color: #FFFFFF;
		transform: rotate(90deg);
		text-align: center;
		line-height: 72rpx;
	}
	.reset-btn{
		color: #333333;
		border: 1px solid #DDDDDD;
		position: absolute;
		bottom: 500rpx;
	}
	.save-btn{
		background: #3355FF;
		color: #ffffff;
		position: absolute;
		bottom: 300rpx;
	}
	>>> uni-image > img{
		width: 232rpx;
		height: 150rpx;
	}
	.fixed-footer{
		width: calc(100vw - 60rpx);
		display: flex;
		padding: 30rpx;
	}
	.footer-left{
		display: flex;
	}
	.footer-name{
		font-family: PingFang-SC-Regular;
		font-size: 22rpx;
		color: #333333;
	}
	.footer-content{
		padding-right: 72rpx;
	}
	.footer-icon{
		margin: auto;
		width: 36rpx;
		height: 36rpx;
		margin-bottom: 12rpx;
	}
	.footer-icon-img{
		width: 36rpx;
		height: 36rpx;
		margin: auto;
	}
	.footer-btn{
		width: 240rpx;
		height: 80rpx;
		margin-left: auto;
		text-align: center;
		line-height: 80rpx;
		background: #3355FF;
		border-radius: 12rpx;
		font-family: PingFang-SC-Regular;
		font-size: 28rpx;
		color: #FFFFFF;
	}
</style>
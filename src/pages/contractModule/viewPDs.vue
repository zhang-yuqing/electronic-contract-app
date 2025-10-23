<template>
	<view class="container">
		<Header v-if="signName" :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<Header v-else :headerInfo="{name:$t('contract.signature'),isEmit: true }"></Header>
		<view class="detail-con" v-if="signName">
		<!-- 	
				<web-view :src="pdfURL" :webview-styles="webviewStyles" style="position:absolute;top:0; width: 100%; height: 100%;"></web-view>
			</view> -->
			<!-- <iframe width="100%" height="100%"
				:src="`static/pdf/web/viewer.html?file=${pdfURL}`"></iframe> -->
			<!-- <PdfViewer :pdfUrl="pdfURL" /> -->
			<view  class="w-full" style="height:80vh; width: calc(100vw - 48rpx);">
				<canvas 
					canvas-id="canvasFile"
				    ref="canvasRef" 
					@touchstart="handleCanvasClick"
				    style="border: 1px solid #ccc;height:80vh; width: calc(100vw - 48rpx)"
				  ></canvas>
			</view>
			<view v-if="canvasImg" class="">
				<wd-img :width="100" :height="100" :src="canvasImg" />
			</view>
		</view>
		<view class="detail-con" v-else>
			<canvas
			   canvas-id="canvas"
			   class="canvas-inner"
			   disable-scroll="true"
			   @touchstart="touchStart"
			   @touchmove="touchMove"
			   @touchend="touchEnd"
			/>
			 <cover-view class="flex btn flex-end">
				 
				<!-- <cover-view class="clear btn-inner text-center" @click="clear">清空</cover-view>
				<cover-view class="confirm btn-inner text-center" @click="save">{{ $t('') }}</cover-view> -->
			</cover-view>
			<view class="flex" v-if="isSign">
				<!-- {{ $t('contract.signature') }} signature-->
				<view class="flex-btn pr-20rpx pl-0" @click="cancelFunc('cancel') ">
					{{ $t('common.cancel') }}
					 <!-- <SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.cancel')}" @click="cancel"></SubmitBtn> -->
				</view>
				<view class="flex-btn pr-20rpx" @click="cancelFunc('clear')">
					{{ $t('common.emptys') }}
					<!-- <SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.emptys')}" @click="clear"></SubmitBtn> -->
				</view>
				<view class="flex-btn" @click="save">
					{{ $t('common.save') }}
					<!-- <SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.save')}" @click="save"></SubmitBtn> -->
				</view>
			</view>
			 <!-- <Signature :title="$t('contract.signature')" 
			 :clearText="$t('common.emptys')" 
			 :cancelText="$t('common.cancel')"
			 :confirmText="$t('common.save')"
			 ref="refSign" v-model="signInfo"></Signature> -->
		</view>
		<view v-if="signName">
			<view class="btn-bottom p-20rpx flex" v-if="isSign">
				<!-- {{ $t('contract.signature') }} signature-->
				<view class="w-50">
					<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('contract.signature')}" @click="signFunc"></SubmitBtn>
				</view>
				<view class="w-50">
					<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.save')}" @click="canvasToPdf"></SubmitBtn>
				</view>
			</view>
		</view>
		<!-- <wd-fab :position="position" :direction="direction">
			{{ $t('contract.signature') }}
		</wd-fab> -->
		
	</view>
</template>

<script setup>
import { computed, ref, onMounted, getCurrentInstance, reactive} from "vue"
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { useToast } from 'wot-design-uni';
import { handleIsCode,useDrawSignature } from '@/utils/common'; 
import Signature from '@/components/sin-signature/sin-signature.vue'
const { isSigned, touchStart, touchMove, touchEnd, clear } = useDrawSignature('canvas')

// import jsPDF from 'jspdf';
const headerObj = computed(() => {
	return {
		name: t('common.view') +  t('common.file'),
		url: "/pages/contractModule/index?type=contract",
		isEmit: true
	}
});
const toast = useToast()
const pdfURL = ref('')
const imgRUL = ref('')
const isSign = ref(false)
const signName = ref(true)
const signFunc = () =>{
	headerObj.value.name = t('contract.signature')
	// refSign.value.showSignature()
	signName.value = false;
}
// const cancel = () => {
// 	signName.value = true;
// }
//签名
 const cancelFunc = (type) => {
	 if(type == "clear"){
		 clear();
		 return;
	 }
	signName.value = true;
	 headerObj.value = {
		name: t('common.view') +  t('common.file'),
		url: "/pages/contractModule/index?type=contract",
		isEmit: true
	}
 }
 const canvasRef = ref(null)
 const canvasImg = ref(null)
 // const canvasCtx = uni.createCanvasContext('canvasFile');
 // const ctx = uni.createCanvasContext("canvasFile");
 // const svgBase64 = ref("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTcgMTBoMTB2Mkg3VjEwem0wIDEwSDVWOGgxNHYyaC05em0xNCA0YzAgMS4xLS45IDItMiAySDVjLTEuMSAwLTItLjktMi0yVjhjMC0xLjEuOS0yIDItMmgxNGMxLjEgMCAyIC45IDIgMnY0YzAgMS4xLS45IDItMiAyeiIvPjwvc3ZnPg==");
const save = () => {
	if (!unref(isSigned)) {
		uni.showToast({
			title: t('contract.signature'),
			icon: 'none'
		})
		return
	}
	signName.value = true;
	uni.canvasToTempFilePath({
		canvasId: 'canvas',
		async success(res) {
		  let path = res.tempFilePath
		  console.log(path)
			uni.getImageInfo({
			  src: path,
			  success: (res) => {
			    // canvasCtx.drawImage(res.path, startPoint.value.X, startPoint.value.Y, 100, 100);
			    // canvasCtx.draw();
				// showPdf(svgBase64.value)
			  },
			  fail: (err) => {
			    console.error("加载 SVG 失败：", err);
			  }
			});
		}
	})
}

let ctx = null;
const startPoint = ref(null)
const canvasRect = ref({ left: 0, top: 0, width: 0, height: 0 }); // canvas 位置信息
// 处理Canvas点击事件
const handleCanvasClick = (e) => {
	// const canvasCtx = uni.createCanvasContext('canvasFile');
 if (!canvasCtx) return; // 确保上下文和图片已加载
 	// 获取 canvas 元素的布局信息（兼容多端）
 	startPoint.value = { X: e.changedTouches[0].x, Y: e.changedTouches[0].y }
	signFunc()
};
 

//保存
// Canvas 转 PDF 核心方法
const canvasToPdf = () => {
  // 1. 获取 Canvas 图片数据（base64）
  uni.canvasToTempFilePath({
    canvasId: 'canvasFile',
    success: (res) => {
		console.log(res.tempFilePath)
	
      // res.tempFilePath 为图片临时路径，需转为 base64
      uni.getFileSystemManager().readFile({
        filePath: res.tempFilePath,
        encoding: 'base64',
        success: (base64Res) => {
          const base64Data = base64Res.data;
          console.log(base64Data)
          // 2. 创建 PDF 并添加图片
          const pdf = new jsPDF('p', 'px', [300, 400]); // 宽高与 Canvas 一致
          const imgData = `data:image/png;base64,${base64Data}`;
          
          // 将图片绘制到 PDF（x=0, y=0, 宽度=300, 高度=400）
          pdf.addImage(imgData, 'PNG', 0, 0, 300, 400);
          
          // 3. 保存/下载 PDF
          if (process.env.VUE_APP_PLATFORM === 'h5') {
            // H5 端直接下载
            pdf.save('canvas2pdf.pdf');
          } else {
            // App 端保存到本地（需使用文件系统）
            // const pdfData = pdf.output('blob'); // 获取 PDF 二进制数据
            // const filePath = `${uni.env.USER_DATA_PATH}/canvas2pdf.pdf`;
            
          //   uni.getFileSystemManager().writeFile({
          //     filePath,
          //     data: pdfData,
          //     encoding: 'binary',
          //     success: () => {
          //       uni.showToast({ title: 'PDF 保存成功', icon: 'success' });
          //       // 可通过 uni.openDocument 打开文件
          //       uni.openDocument({ filePath });
          //     },
          //     fail: (err) => console.error('保存失败', err)
          //   });
          }
        },
        fail: (err) => console.error('获取 base64 失败', err)
      });
    },
    fail: (err) => console.error('获取 Canvas 图片失败', err)
  });
};
//渲染pdf

const showPdf = async(svgBase64) => {
	// 2. 解码 Base64 数据，得到 SVG 字符串
	console.log(1)
	const { system, screenWidth, screenHeight } = uni.getSystemInfoSync()
	console.log('系统环境：', system)
	console.log('屏幕宽度：', screenWidth)
	console.log('屏幕高度：', screenHeight)
	
}


onLoad((query) => {
	// if (!query.url) return
	isSign.value = query.status == 2 ? true : false;
	// 1. 定义 Base64 编码的 SVG 数据（替换为你的实际数据）
	showPdf()
	  // console.log(0)
})
const switchPage = (url) => {
	console.log(url)
	uni.navigateTo({
		url: url,
	})
}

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
.header-top{
	padding: 0 !important;
}
.detail-con{
	margin-top: 60rpx;
	padding: 24rpx;
}
/* .signature{
	position: fixed;
	right: 24rpx;
	bottom: 50rpx;
	background-color: #2d5cf6;
	color: #fff;
	padding: 24rpx;
	border-radius: 20%;
	z-index: 2000;
} */
.btn-bottom{
	padding: 0 24rpx;
}
.canvas-inner{
	width: calc(100vw - 68rpx);
	height: 20vh;
	padding: 10rpx;
	border: 1px solid #333;
	background-color: #eee;
}
.flex-end{
	padding-left: 0;
	margin-top: 24rpx;
	width: calc(100vw - 24rpx) !important;
}
.flex{
	gap: 20rpx;
}
.flex-btn{
	width: 30vw;
	background-color: #3355FF !important;
	text-align: center;
	line-height: 40rpx;
	font-size: 32rpx;
	padding: 24rpx;
	color: #fff;
	border-radius: 10rpx;
}
</style>
<template>
	<view class="container">
		<Header v-if="signName" :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<Header v-else :headerInfo="{name:$t('contract.signature'),isEmit: true }"></Header>
		<view class="detail-con" v-if="signName">
			<view  class="w-full imgs-con animate__animated animate__fadeInUpBig" style="position:relative; height:80vh; width: calc(100vw - 48rpx);">
				<view  v-for="(item,i) in imageList" :key="i" >
					<view v-if="i !== imageList.length - 1">
						<wd-img :src="fileUrl + item" style="width:100%;height: 1000rpx;" :enable-preview="true" :preview-src="fileUrl + item"></wd-img>
					</view>
					<view class="p-relative" v-else id="targetView" ref="viewImage">
						<movable-area  style="width:100%;height: 1000rpx;">
							<wd-img :src="fileUrl + item" style="width:100%;height: 1000rpx;"  :enable-preview="true" :preview-src="fileUrl + item" crossOrigin="Anonymous"></wd-img>
							<movable-view :x="x" :y="y" direction="all" v-if="canvasImg" @change="onChange">
								<img :width="200" :height="100" :src="canvasImg" />
							</movable-view>
						</movable-area>
					</view>
				</view>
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
			<view class="flex mt-20rpx" v-if="isSign">
				<view class="flex-btn pr-20rpx pl-0" @click="cancelFunc('cancel') ">
					{{ $t('common.cancel') }}
				</view>
				<view class="flex-btn pr-20rpx" @click="cancelFunc('clear')">
					{{ $t('common.emptys') }}
				</view>
				<view class="flex-btn" @click="save">
					{{ $t('common.save') }}
				</view>
			</view>
		</view>
		<view v-if="signName">
			<view class="btn-bottom p-20rpx flex" v-if="isSign">
				<!-- {{ $t('contract.signature') }} signature-->
				<view class="w-50">
					<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('contract.signature')}" @click="signFunc"></SubmitBtn>
				</view>
				<view class="w-50">
					<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.save')}" @click="saveContractFile"></SubmitBtn>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref, onMounted, getCurrentInstance, reactive} from "vue"
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { useToast } from 'wot-design-uni';
import { handleIsCode,useDrawSignature,base64ToFile,urlToBase64,allBase64ToFile } from '@/utils/common'; 
import Signature from '@/components/sin-signature/sin-signature.vue'
const { isSigned, touchStart, touchMove, touchEnd, clear } = useDrawSignature('canvas')

import { setContractSignImgInfo,setContractFileInfo } from '@/service/index' 
import axios from 'axios';
import qs from 'qs'

import { useAuthStore } from '@/store/auth'

const fileUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 
const requestUrl = reactive(import.meta.env.VITE_SERVER_BASEURL); 

// 图片拖动
const smallImagePosition = ref({ x: 50, y: 500 });
const onChange = (e) => {
	smallImagePosition.value = {
		x: e.detail.x,
		y: e.detail.y
	}
}
const headerObj = computed(() => {
	return {
		name: t('common.view') +  t('common.file'),
		url: "/pages/contractModule/index?type=contract",
		isEmit: true
	}
});
const toast = useToast()
const imgRUL = ref('')
const isSign = ref(false)
const signName = ref(true)
const signFunc = () =>{
	headerObj.value.name = t('contract.signature')
	signName.value = false;
}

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
 const canvasImg = ref("")//../../static/images/contract.png
 const canvasCtx = uni.createCanvasContext('canvasFile');
 const signatureFile = ref(null)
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
			uni.getImageInfo({
			  src: path,
			  success: (res) => {
				  // canvasImg.value = res.path;
				  // #ifdef H5
				  signatureFile.value = base64ToFile(res.path,'signature',"image/png");
				  setInfo()
				 // #endif
				 // #ifdef APP-PLUS
				  // signatureFile.value = allBase64ToFile(res.path,'signature',"image/png");
				  allBase64ToFile(res.path,'signature.png',function(path){
						console.log('result',res.path);
						 signatureFile.value = res.path
						 uni.uploadFile({
						    url: requestUrl + "/loan/contract/sign-with-template",
						    filePath: signatureFile.value,
						    name: 'signatureFile',
						 	header: {
						 	    'ithings-token': authStore.token
						 	},
						    formData: {
						 		contractId: saveSignInfo.value.contractId,
						 		contractImageUrl: fileUrl + saveSignInfo.value.url
						     },
						 	success: (uploadRes) => {
						 		 const {data} = JSON.parse(uploadRes.data);
						 		 console.log(data)
						 		imageList.value[imageList.value.length - 1] = data.signedContractUrl;
						 		signatureImageUrl.value = data.signatureImageUrl
						 		toast.show(t(data.message))
						 	},
						 	fail: (err) => {
						 		toast.show(t(data.message))
						 	}
						 })
						// plus.runtime.openFile(path); //用第三方程序打开文件
					})
					
					// #endif
			  },
			  fail: (err) => {
			    console.error("加载失败：", err);
			  }
			});
		}
	})
}

// let ctx = null;
// const startPoint = ref(null)
// const canvasRect = ref({ left: 0, top: 0, width: 0, height: 0 }); // canvas 位置信息
// // 处理Canvas点击事件
// const handleCanvasClick = (e) => {
// 	// const canvasCtx = uni.createCanvasContext('canvasFile');
//  if (!canvasCtx) return; // 确保上下文和图片已加载
//  	// 获取 canvas 元素的布局信息（兼容多端）
//  	startPoint.value = { X: e.changedTouches[0].x, Y: e.changedTouches[0].y }
// 	signFunc()
// };
 
 const saveSignInfo = ref({
	 contractId: "",
	 url: "",
	 id: "",
 })

const authStore = useAuthStore()
		
//保存签名图片
const signatureImageUrl = ref("")
const setInfo = async () => {
	// 提交请求
	axios({
		url: requestUrl + "/loan/contract/sign-with-template",
		method: 'POST',
		headers: {
			'ithings-token': authStore.token,
			'Content-Type': 'multipart/form-data' // 声明表单格式
		},
		data: {
			contractId: saveSignInfo.value.contractId,
			contractImageUrl: fileUrl + saveSignInfo.value.url,
			signatureFile: signatureFile.value
		}, // 使用 FormData 数据
	})
	.then(response => {
		if(!handleIsCode(response.data.code)){
			toast.show(t(response.data.data.message))
			return;
		}
	  // console.log('提交成功', response.data);
	  imageList.value[imageList.value.length - 1] = response.data.data.signedContractUrl;
	  signatureImageUrl.value = response.data.data.signatureImageUrl
	  toast.show(t(response.data.data.message))
	  // uni.showToast({ title: '提交成功', icon: 'success' }); // UniApp 提示
	})
	// .catch(error => {
	//   console.error('提交失败', error);
	//   toast.show(t(response.data.data.msg))
	// }); 
}

// Canvas 转 PDF 核心方法
const viewImage = ref(null)
const saveContractFile = async () => {
	if(!signatureFile.value) {
		toast.show(t("contract.status2"))
		return;
	}
	const parmas = {
		id: saveSignInfo.value.id,
		signatureImageUrl: "http://",
		signatureSiteUrl: fileUrl,
		signedContractImageUrls: imageList.value 
	}
	const { code,data,msg } = await setContractFileInfo(parmas)
	if(!handleIsCode(code))return;
	toast.show(msg);
	switchPage("/pages/contractModule/index?type=contract&state=0")
};

// 从后端获取的图片列表（示例结构）
const imageList = ref([]); 

onLoad((query) => {
	isSign.value = query.status == 2 ? true : false;// : query.status == 4 ? true 
	saveSignInfo.value.contractId = Number(query.contractId);
	if(!query.url)return;
	saveSignInfo.value.id = Number(query.id)
	imageList.value = query.url.split(",");
	saveSignInfo.value.url = imageList.value[imageList.value.length - 1];
	console.log(imageList.value)
	headerObj.value.url = `/pages/contractModule/index?type=contract&state=${query.state}`
})
const switchPage = (url) => {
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
	/* overflow-y: auto; */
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
.imgs-con{
	overflow: hidden;
	overflow-y: auto;
}

.move-img{
	position:absolute;
	height: 100%;
	width: 100%;
}

</style>
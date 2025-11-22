<template>
	<view class="contain-tab-common-container-page">
		<Header v-if="signName" :headerInfo="headerObj" @headerEvent="jumpPage" class="p-0"></Header>
		<Header v-else :headerInfo="{name:$t('contract.signature'),isEmit: true }" class="p-0"></Header>
		<view class="p-24rpx mt-60rpx" v-if="signName">
			<view  class="w-full user-sign-imgs-con" style="position:relative; height:80vh; width: calc(100vw - 48rpx);">
				<view  v-for="(item,i) in imgArr" :key="i" >
					<view v-if="i !== imgArr.length - 1">
						<wd-img :src="fileUrl + item" style="width:100%;height: 1000rpx;" :enable-preview="true" :preview-src="fileUrl + item"></wd-img>
					</view>
					<view class="p-relative" v-else id="targetView" ref="viewImage">
						<movable-area  style="width:100%;height: 1000rpx;">
							<wd-img :src="fileUrl + item" style="width:100%;height: 1000rpx;"  :enable-preview="true" :preview-src="fileUrl + item" crossOrigin="Anonymous"></wd-img>
							<movable-view :x="x" :y="y" direction="all" v-if="userSignImg" @change="onChange">
								<img :width="200" :height="100" :src="userSignImg" />
							</movable-view>
						</movable-area>
					</view>
				</view>
			</view>
		</view>
		<view class="p-24rpx mt-60rpx" v-else>
			<canvas
			   canvas-id="canvas"
			   class="user-sign-canvas-inner"
			   disable-scroll="true"
			   @touchstart="touchStart"
			   @touchmove="touchMove"
			   @touchend="touchEnd"
			/>
			<view class="flex mt-20rpx" v-if="isSign">
				<view class="row-three-flex-btn pr-20rpx pl-0" @click="cancelFunc('cancel') ">
					{{ $t('common.cancel') }}
				</view>
				<view class="row-three-flex-btn pr-20rpx" @click="cancelFunc('clear')">
					{{ $t('common.emptys') }}
				</view>
				<view class="row-three-flex-btn" @click="saveSignFunc">
					{{ $t('common.save') }}
				</view>
			</view>
		</view>
		<view v-if="signName">
			<view class="px-24rpx p-20rpx flex" v-if="isSign">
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
import { setContractSignImgInfo,setContractFileInfo } from '@/service/index';
import Signature from '@/components/sin-signature/sin-signature.vue';
import { handleIsCode,useDrawSignature,base64ToFile,allBase64ToFile } from '@/utils/common';
const { isSigned, touchStart, touchMove, touchEnd, clear } = useDrawSignature('canvas');
import axios from 'axios';
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); 
import { useToast } from 'wot-design-uni';
const toast = useToast()
import { useAuthStore } from '@/store/auth';
const authStore = useAuthStore();

const fileUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 
const requestUrl = reactive(import.meta.env.VITE_SERVER_BASEURL); 

// 图片拖动
const smallImgPosition = ref({ x: 50, y: 500 });
const onChange = (e) => {
	smallImgPosition.value = {
		x: e.detail.x,
		y: e.detail.y
	}
}
const headerObj = computed(() => {
	return {
		name: t('common.view') +  t('common.file'),
		url: "/pages/home/index?type=contract",
		isEmit: true
	}
});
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
		url: "/pages/home/index?type=contract",
		isEmit: true
	}
 }
 const canvasRef = ref(null)
 const userSignImg = ref("")//../../static/images/contract.png
 const canvasCtx = uni.createCanvasContext('canvasFile');
 const signatureFile = ref(null)
 const saveSignFunc = () => {
	if (!unref(isSigned)) {
		toast.show( t('contract.signature'));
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
				  // userSignImg.value = res.path;
				  // #ifdef H5
				  signatureFile.value = base64ToFile(res.path,'signature',"image/png");
				  setSignInfoFunc()
				 // #endif
				 // #ifdef APP-PLUS
				  allBase64ToFile(res.path,'signature.png',function(path){
						 signatureFile.value = res.path
						 uni.uploadFile({
						    url: requestUrl + "/loan/contract/sign-with-template",
						    filePath: signatureFile.value,
						    name: 'signatureFile',
						 	header: {
						 	    'ithings-token': authStore.token
						 	},
						    formData: {
						 		contractId: saveUserSignInfo.value.contractId,
						 		contractImageUrl: fileUrl + saveUserSignInfo.value.url
						     },
						 	success: (uploadRes) => {
						 		const {data} = JSON.parse(uploadRes.data);
						 		imgArr.value[imgArr.value.length - 1] = data.signedContractUrl;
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

const saveUserSignInfo = ref({
	contractId: "",
	url: "",
	id: "",
})

		
//保存签名图片
const signatureImageUrl = ref("")
const setSignInfoFunc = async () => {
	axios({
		url: requestUrl + "/loan/contract/sign-with-template",
		method: 'POST',
		headers: {
			'ithings-token': authStore.token,
			'Content-Type': 'multipart/form-data' // 声明表单格式
		},
		data: {
			contractId: saveUserSignInfo.value.contractId,
			contractImageUrl: fileUrl + saveUserSignInfo.value.url,
			signatureFile: signatureFile.value
		}, // 使用 FormData 数据
	})
	.then(response => {
		let data = response.data.data;
		if(!handleIsCode(response.data.code)){
			toast.show(t(data.message))
			return;
		}
	  imgArr.value[imgArr.value.length - 1] = data.signedContractUrl;
	  signatureImageUrl.value = data.signatureImageUrl
	  toast.show(t(data.message))
	})
}

// Canvas 转 PDF 核心方法
const viewImage = ref(null)
const saveContractFile = async () => {
	if(!signatureFile.value) {
		toast.show(t("contract.status2"))
		return;
	}
	const parmas = {
		id: saveUserSignInfo.value.id,
		signatureImageUrl: "http://",//signatureImageUrl.value,
		signatureSiteUrl: fileUrl,
		signedContractImageUrls: imgArr.value 
	}
	const { code,data,msg } = await setContractFileInfo(parmas)
	if(!handleIsCode(code))return;
	toast.show(msg);
	jumpPage("/pages/home/index?type=contract&state=0")
};

// 获取图片列表
const imgArr = ref([]); 

onLoad((query) => {
	isSign.value = query.status == 2 ? true : false;// : query.status == 4 ? true 
	saveUserSignInfo.value.contractId = Number(query.contractId);
	if(!query.url)return;
	saveUserSignInfo.value.id = Number(query.id)
	imgArr.value = query.url.split(",");
	saveUserSignInfo.value.url = imgArr.value[imgArr.value.length - 1];
	headerObj.value.url = `/pages/home/index?type=contract&state=${query.state}`
})
const jumpPage = (url) => {
	uni.navigateTo({
		url: url,
	})
}
</script>
 
<style scoped>
.flex{
	gap: 20rpx;
}
</style>
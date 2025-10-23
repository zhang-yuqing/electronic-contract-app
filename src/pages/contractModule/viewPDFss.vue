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
				<!-- 条件编译处理不同平台 -->
				<!-- #ifdef H5 -->
				<iframe width="100%" height="100%"
					:src="`static/pdf/web/viewer.html?file=${encodeURIComponent(pdfURL)}`"></iframe>
				<!-- #endif -->
				<!-- #ifdef APP-PLUS -->
				<iframe width="100%" height="100%"
					:src="`static/pdf/web/viewer.html?file=${encodeURIComponent('file://' + pdfURL)}`"></iframe>
				<!-- #endif -->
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
					<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.save')}" @click="onConfirm"></SubmitBtn>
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
import { onLoad } from '@dcloudio/uni-app';
import { useToast } from 'wot-design-uni';
import { handleIsCode,useDrawSignature } from '@/utils/common'; 
import Signature from '@/components/sin-signature/sin-signature.vue'
const { isSigned, touchStart, touchMove, touchEnd, clear } = useDrawSignature('canvas')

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
 
 const canvasImg = ref(null)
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
		  canvasImg.value = path
		}
	})
}


//保存

onLoad((query) => {
	if (!query.url) return
	isSign.value = query.status == 2 ? true : false;
	// pdfURL.value = query.url;
	// initCanvas();
	// const arrUrl = query.url?.split('.')
	// const type = arrUrl[arrUrl.length - 1]
	// if (type === 'pdf') {
	toast.loading({
		msg: '正在加载...',
		loadingType: 'ring',
		position: 'middle-top'
	})
	uni.downloadFile({	
		url: query.url,//"F:/project/asiapacificrongxinuniapp/src/pages/contractModule/cs.pdf",//
		success: (res) => {
			if (res.statusCode === 200) {
				// 关键修改：处理APP端本地路径
				let localPath = res.tempFilePath;
				// #ifdef APP-PLUS
				localPath = plus.io.convertLocalFileSystemURL(localPath);
				// #endif
				pdfURL.value = localPath;
				console.log('最终路径:', pdfURL.value);
			}
		},
		complete: () => toast.close()
	});
	// } else if (type === 'jpg' || type === 'png') {
	// 	imgRUL.value = query.url
	// }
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
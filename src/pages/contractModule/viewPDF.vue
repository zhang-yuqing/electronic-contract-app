<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<view class="detail-con">
			<view v-if="pdfURL" class="w-full" style="height: calc(100vh - 44px);">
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
			<view v-else class="flex flex-col">
				<wd-img width="100vw" mode="widthFix" :src="imgRUL" :enable-preview="true" />
			</view>
		</view>
		<view class="signature" @click="">
			{{ $t('contract.signature') }}
		</view>
		<!-- <wd-fab :position="position" :direction="direction">
			{{ $t('contract.signature') }}
		</wd-fab> -->
		
	</view>
</template>

<script setup>
import { computed, ref } from "vue"
import { useI18n } from 'vue-i18n';
const { t } = useI18n(); // 获取 t 函数
import { onLoad } from '@dcloudio/uni-app';
import { useToast } from 'wot-design-uni';
import { handleIsCode } from '@/utils/common'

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

onLoad((query) => {
	if (!query.url) return
	// initCanvas();
	const arrUrl = query.url?.split('.')
	const type = arrUrl[arrUrl.length - 1]
	if (type === 'pdf') {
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
	} else if (type === 'jpg' || type === 'png') {
		imgRUL.value = query.url
	}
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
.signature{
	position: fixed;
	right: 24rpx;
	bottom: 200rpx;
	background-color: #2d5cf6;
	color: #fff;
	padding: 24rpx;
	border-radius: 20%;
}
</style>
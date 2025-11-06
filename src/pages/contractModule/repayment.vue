<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<view class="container-temp">
				
			<view class="">
				<!-- <view class="photo-user-info " style="minWidth: 220rpx; height: 62rpx;margin-left:auto;">
				  	<view class="upload-area" @click="chooseImage()" style="minWidth: 198rpx;height: 40rpx;">
				  		<view class="upload-placeholder">
				  			<!-- <view class="camera-icon">
				  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
				  			<view class="upload-text">{{ $t('contract.repaymentTip')  }}</view>
				  		</view>
				  	</view>
				</view> -->
				<view class="" style="text-align: right;" v-if="from?.status != 7">
					<span class="upload-text-btn" @click="chooseImage()">
						{{ $t('contract.repaymentTip')  }}
					</span>
				</view>
				<view class="con-flex" v-if="repaymentProofUrls">
					<view class="photo-user-info p-relative mt-20rpx" v-for="(item,i) in repaymentProofUrls" :key="i">
					  	<view class="upload-area">
					  		<!-- 已上传图片预览 -->
					  		<wd-img
					  		:src="fileUrl + item" 
					  		class="preview-img"
					  		mode="aspectFill"
							 :enable-preview="true"
					  		/>
					  	</view>
						<wd-icon name="close" class="close-btn" size="18px" v-if="from?.status != 7" @click="dealFile(i)"></wd-icon>
					</view>
				</view>
			</view>
			<view class="mt-40rpx">
				<wd-cell-group border>
				  <wd-textarea :label="$t('contract.note')" label-width="60rpx" 
				   v-model="from.repaymentRemark" :placeholder="$t('common.placeholder') + $t('contract.note')" />
				</wd-cell-group>
			</view>
			<view class="mt-40rpx" v-if="from?.status == 8 || from?.status == 11">
				<wd-cell-group border>
				  <wd-textarea :label="$t('contract.rejectionText')" label-width="120rpx" 
				  disabled v-model="from.repaymentRejectionReason" :placeholder="$t('common.placeholder') + $t('contract.note')" />
				</wd-cell-group>
			</view>
			<view class="sub-btn" v-if="from?.status != 7">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
			</view>
			<view class="mt-30rpx text-right">
				<wd-text color="#3355FF" @click="showFile = true" :text="$t('common.view') + $t('common.contract') + $t('common.details')"></wd-text>
			</view>
		</view>
	</view>
	<!-- 查看合同内容 -->
	<wd-popup v-model="showFile" custom-style="width:90vw;height:80vh;border-radius:24rpx;" closable @close="showFile = false">
		<!-- <rich-text :nodes="agreementUrl"></rich-text> -->
		<!-- // <web-view :src="agreementUrl"></web-view> -->
		<!-- <iframe :src="" frameborder="0" height="400"></iframe> -->
		<view  v-for="(item,i) in fileUrls" :key="i" >
			<wd-img :src="fileUrl + item" style="width:100%;height: 1000rpx;" :enable-preview="true" :preview-src="fileUrl + item"></wd-img>
		</view>
	</wd-popup>
</template>


<script setup>
import { computed, ref, reactive } from "vue"
import { useI18n } from 'vue-i18n';
import { useToast } from 'wot-design-uni'
import { handleIsCode } from '@/utils/common'
import { setContractRepaymentCertificateInfo,getContractRepaymentCertificateInfo } from '@/service/index' 
import { useUserStore } from '@/store/user'

const toast = useToast()
const { t } = useI18n(); // 获取 t 函数
const userStore = useUserStore()

const headerObj = computed(() => {
	return {
		name: t('contract.repayment'),
		url: "/pages/contractModule/index?type=contract",
		isEmit: true
	}
});

const showFile = ref(false);
const fileUrls = ref([]);

let from = ref({
	id: "",
	repaymentRemark:"",
	repaymentProofUrls:[],
})

//删除还款证明
const dealFile = (val) => {
	repaymentProofUrls.value = repaymentProofUrls.value.filter((_, i) => i !== val);
	console.log(repaymentProofUrls.value)
}

//保存信息
const onConfirm = async() => {
	from.value.repaymentProofUrls = repaymentProofUrls.value;
	const { code,msg } = await setContractRepaymentCertificateInfo(from.value);
	if(!handleIsCode(code)) return;
	toast.show(msg)
	switchPage(headerObj.value.url)
}

const proveUrl = ref(''); // 
const repaymentProofUrls = ref([])
const loading = ref(false);
/**
 * 选择图片（拍照或从相册选择）
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const chooseImage = (type) => {
  // 显示操作菜单
  uni.showActionSheet({
    itemList: [t('common.selectAlbum'),t('common.photograph')],//['从相册选择', '拍照'],
    success: (res) => {
      if (res.tapIndex === 0) {
        // 从相册选择
        pickImageFromAlbum(type);
      } else if (res.tapIndex === 1) {
        // 拍照
        takePhoto(type);
      }
    }
  });
};

/**
 * 从相册选择图片
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const pickImageFromAlbum = (type) => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['album'],
    success: (res) => {
      const tempFilePath = res.tempFilePaths[0];
      handleImageSelected(type, tempFilePath);
    },
    fail: (err) => {
      console.error('选择图片失败', err);
      showToast({
        title: t('common.selectImgFail'),//'选择图片失败',
        icon: 'none'
      });
    }
  });
};

/**
 * 拍照
 * @param {string} type 类型：front-人像面，back-国徽面
 */
const takePhoto = (type) => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['camera'],
    success: (res) => {
      const tempFilePath = res.tempFilePaths[0];
      handleImageSelected(type, tempFilePath);
    },
    fail: (err) => {
      console.error('拍照失败', err);
      uni.showToast({
        title: t('common.photographFail'),//'拍照失败',
        icon: 'none'
      });
    }
  });
};

/**
 * 处理选择的图片
 * @param {string} type 类型：front-人像面，back-国徽面 id-手持身份证
 * @param {string} tempFilePath 临时文件路径
 */
const handleImageSelected = (type, tempFilePath) => {
  // 先显示本地预览
    proveUrl.value = tempFilePath;
  // 这里可以添加图片压缩处理
  
  // 上传到服务器（实际项目中调用）
  uploadToServer(type, tempFilePath);
};

/**
 * 重新上传
 * @param {string} type 类型：front-人像面，back-国徽面, id-手持身份证
 */
const reupload = (type) => {
    proveUrl.value = '';
	uni.chooseImage(type);
};

/**
 * 上传到服务器
 * @param {string} type 类型：front-人像面，back-国徽面
 * @param {string} tempFilePath 临时文件路径
 */

const fileUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 
const uploadToServer = (type, tempFilePath) => {
  loading.value = true;
  
  // 实际项目中替换为你的上传接口
  const uploadUrl =  import.meta.env.VITE_UPLOAD_REPAYMENT_BASEURL;//'https://your-server.com/upload/id-card';
  console.log(uploadUrl)
  uni.uploadFile({
    url: uploadUrl,
    filePath: tempFilePath,
    name: 'file',
	header: {
	    'Token': userStore.userInfo.token, // 携带 Token（格式通常为 Bearer + 空格 + Token）
	    // 其他自定义请求头（如 Content-Type 等，根据后端要求添加）
	},
    success: (uploadRes) => {
      loading.value = false;
      const res = JSON.parse(uploadRes.data);
      console.log("图片上传",res)
      if (handleIsCode(res.code)) {
		  console.log(repaymentProofUrls.value)
		console.log(res.data)
		repaymentProofUrls.value.push(res.data.url)
        // proveUrl.value
		// console.log(proveUrl.value)
      } else {
        uni.showToast({
          title: res.msg || t('common.uploadFail'),//'上传失败',
          icon: 'none'
        });
        // 上传失败，清除预览
          proveUrl.value = '';
      }
    },
    fail: (err) => {
      loading.value = false;
      console.error('上传失败', err);
      uni.showToast({
        title: t('common.uploadFail'),//'上传失败，请重试',
        icon: 'none'
      });
	  proveUrl.value = '';
    }
  });
};


const switchPage = (url) => {
	uni.navigateTo({
		url: url
	})
}

const getInfo = async(id) => {
	const { code,data,msg } = await getContractRepaymentCertificateInfo(id);
	if(!handleIsCode(code)) return;
	console.log(data)
	let info = data.data;
	info.repaymentProofUrls != undefined ? repaymentProofUrls.value = info.repaymentProofUrls : ''; 
	from.value = info;
	fileUrls.value = info.signedContractImageUrls;
	console.log(fileUrls.value)
}

onLoad((query) => {
	console.log(query)
	from.value.id = Number(query.id)
	getInfo(Number(query.id));
	headerObj.value.url = `/pages/contractModule/index?type=contract&module=${query.module}&status=${query.status}`
})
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
.container-temp{
	padding: 0 24rpx;
	padding-top: 80rpx;
}
.wd-cell-group{
	border: 1px solid #eee;
}
.photo-user-info{
	width: calc(48vw - 20rpx);
	height: 230rpx;
	/* width: calc(100vw - 48rpx) ;
	height: 460rpx; */
	border-radius: 8rpx;
	border: 1px solid #999999;
	/* margin: auto; */
}
.m-auto{
	margin: auto;
}
.upload-area {
	width: calc(48vw - 42rpx);
	height: 208rpx;
	/* width: calc(100vw - 70rpx) ;
	height: 438rpx; */
	background: rgba(51,85,255,0.1);
	border-radius: 8rpx;
	display: flex;
	justify-content: center;
	align-items: center;
	margin: 11rpx auto;
	position: relative;
	overflow: hidden;
}

.upload-placeholder {
  width: 100%;
  height: 100%;
  border: 2rpx dashed #ddd;
  border-radius: 12rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: all 0.3s;
}

.upload-placeholder:active {
  background-color: #f9f9f9;
}

.camera-icon {
	width: 94rpx;
	height: 94rpx;
	margin: 30rpx auto;
	margin-bottom: 24rpx;
}

.upload-text {
  font-family: PingFang-SC-Regular;
  font-size: 22rpx;
  color: #333333;
  /* margin-bottom: 32rpx; */
  text-align: center;
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12rpx;
}

.success-mark {
  position: absolute;
  top: 15rpx;
  right: 15rpx;
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
}

.reupload-btn {
  margin-top: 15rpx;
  background-color: transparent;
  color: #3355FF;
  font-size: 26rpx;
  padding: 0;
  height: auto;
  line-height: normal;
}
.sub-btn{
	margin-top: 48rpx;
}
.close-btn{
	position:absolute;
	right: 10rpx;
	top: 10rpx;
}
.con-flex{
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}
.upload-text-btn{
	/* float: right; */
	display: inline-block;
	text-align: center;
	border-radius: 10rpx;
	padding: 11rpx;
	color: #3355FF;
	border: 1px solid #3355FF;
	font-size: 26rpx;
}
</style>
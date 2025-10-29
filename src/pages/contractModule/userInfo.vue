<template>
	<view class="container">
		<Header :headerInfo="headerObj" @headerEvent="switchPage"></Header>
		<view class="container-temp">
			<view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>{{ t('contract.userName') }}
				</view>
				<input
				  class="contract-input contract-popup-input" 
				  v-model="userInfo.realName" 
				  :placeholder="t('common.placeholder')"
				  placeholder-class="placeholder-style"
				/>
			</view>
			  
			<view class="setting-item">
				<view class="section-title section-popup-title setting-label">
				  <text class="required">*</text>{{ t('contract.phone') }}
				</view>
				<view class="">
					{{ "+ " + userInfo.areaCode }}
				</view>
				<input
				  class="contract-input contract-popup-input" 
				  v-model="userInfo.phone" 
				  :placeholder="t('common.placeholder')"
				  placeholder-class="placeholder-style"
				  style="width: 40%"
				/>
			</view>
			<view class="card-tip-container">
			  	<view class="tip-title">
			  		{{ t('contract.tip1') }}
			  	</view>
			  	<view class="tip-info">
			  		{{ t('contract.tip2') }} 。<br/> {{ t('contract.tip3') }} 。  
			  	</view>
			</view>
			<view class="photo-user-info">
			  	<view class="upload-area" @click="chooseImage('front')">
			  		<!-- 已上传图片预览 -->
			  		<wd-img
			  		v-if="idCardFrontUrl" 
			  		:src="idCardFrontUrl" 
			  		class="preview-img"
			  		mode="aspectFill"
			  		/>
			  		<!-- 未上传状态 -->
			  		<view v-else class="upload-placeholder">
			  			<view class="camera-icon">
			  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
			  			</view>
			  			<view class="upload-text">{{ $t('contract.photo1') +'/'+ $t('contract.photo2')  }}</view>
			  		</view>
			  	</view>
			</view>
			<view class="photo-user-info mt-30rpx">
			  	<view class="upload-area" @click="chooseImage('back')">
			  		<!-- 已上传图片预览 -->
			  		<wd-img
			  		v-if="idCardBackUrl" 
			  		:src="idCardBackUrl" 
			  		class="preview-img"
			  		mode="aspectFill"
			  		/>
			  		<!-- 未上传状态 -->
			  		<view v-else class="upload-placeholder">
			  			<view class="camera-icon">
			  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
			  			</view>
			  			<view class="upload-text">{{ $t('contract.photo1') +'/'+ $t('contract.photo3')  }}</view>
			  		</view>
			  	</view>
			</view>
			<view class="photo-user-info mt-30rpx">
			  	<view class="upload-area" @click="chooseImage('id')">
			  		<!-- 已上传图片预览 -->
			  		<wd-img
			  		v-if="idCardIDUrl" 
			  		:src="idCardIDUrl" 
			  		class="preview-img"
			  		mode="aspectFill"
			  		/>
			  		<!-- 未上传状态 -->
			  		<view v-else class="upload-placeholder">
			  			<view class="camera-icon">
			  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
			  			</view>
			  			<view class="upload-text">{{ $t('contract.photo1') +'/'+ $t('contract.photo4')  }}</view>
			  		</view>
			  	</view>
			</view>
			<view class="sub-btn">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref, reactive } from "vue"
import { useI18n } from 'vue-i18n';
import { useToast } from 'wot-design-uni'
import { handleIsCode } from '@/utils/common'
import { setUserRealInfo,getUserRealInfo,editUserRealInfo } from '@/service/index' 
import { useUserStore } from '@/store/user'
const toast = useToast()
const { t } = useI18n(); // 获取 t 函数
const userStore = useUserStore()
const realStatus = ref(1)

const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 
const headerObj = computed(() => {
	return {
		name: t('contract.real'),
		url: "/pages/contractModule/index??type=mine",
		isEmit: true
	}
});


const switchPage = (url) => {
	uni.navigateTo({
		url: url
	})
}

//用户信息
const userInfo = ref({
	realName: "",
	phone: "",
	mobile: "",
	idCardFrontPhoto: "",
	idCardBackPhoto: "",
	holdingPhoto: "",
	areaCode: areaCode,
})


// 身份证图片路径
const idCardFrontUrl = ref(''); // 人像面
const idCardBackUrl = ref('');  // 国徽面
const idCardIDUrl = ref('');  // 手持身份证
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
  if (type === 'front') {
    idCardFrontUrl.value = tempFilePath;
  } else if(type == 'back'){
    idCardBackUrl.value = tempFilePath;
  }else{
	idCardIDUrl.value = tempFilePath;
  }
  
  // 这里可以添加图片压缩处理
  
  // 上传到服务器（实际项目中调用）
  uploadToServer(type, tempFilePath);
};

/**
 * 重新上传
 * @param {string} type 类型：front-人像面，back-国徽面, id-手持身份证
 */
const reupload = (type) => {
  if (type === 'front') {
    idCardFrontUrl.value = '';
  } else if (type === 'back'){
    idCardBackUrl.value = '';
  } else {
	idCardIDUrl.value = '';
  }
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
  const uploadUrl =  import.meta.env.VITE_UPLOAD_CARD_BASEURL;//'https://your-server.com/upload/id-card';
  console.log(uploadUrl)
  uni.uploadFile({
    url: uploadUrl,
    filePath: tempFilePath,
    name: 'file',
	header: {
	    'Token': userStore.userInfo.token, // 携带 Token（格式通常为 Bearer + 空格 + Token）
	    // 其他自定义请求头（如 Content-Type 等，根据后端要求添加）
	},

    formData: {
      type: type // 区分正反面
    },
    success: (uploadRes) => {
      loading.value = false;
      const data = JSON.parse(uploadRes.data);
      console.log("图片上传",data.code)
      if (handleIsCode(data.code)) {
        // uni.showToast({
        let title = type === 'front' ? t('contract.photo2') + t('common.success') : type === 'back' ?  t('contract.photo3') + t('common.success') : t('contract.photo4') + t('common.success');//type === 'front' ? '人像面上传成功' : type === 'back' ? '国徽面上传成功' : '手持身份证上传成功',
          // icon: none
        // });
		toast.show(title) 
		type == "front" ? (userInfo.value.idCardFrontPhoto = data.data.fileUrl,idCardFrontUrl.value = fileUrl + data.data.fileUrl) :
		type == "back" ? (userInfo.value.idCardBackPhoto = data.data.fileUrl,idCardBackUrl.value = fileUrl + data.data.fileUrl) :
		idCardIDUrl.value = (userInfo.value.holdingPhoto = data.data.fileUrl,fileUrl + data.data.fileUrl)
        // 可以在这里保存服务器返回的图片URL
		// console.log(idCardFrontUrl.value)
      } else {
        uni.showToast({
          title: data.msg || t('common.uploadFail'),//'上传失败',
          icon: 'none'
        });
        // 上传失败，清除预览
        if (type === 'front') {
          idCardFrontUrl.value = '';
        } else if(type === 'back'){
          idCardBackUrl.value = '';
        }else{
			idCardIDUrl.value = '';
		}
      }
    },
    fail: (err) => {
      loading.value = false;
      console.error('上传失败', err);
      uni.showToast({
        title: t('common.retryUploadFail'),//'上传失败，请重试',
        icon: 'none'
      });
      // 上传失败，清除预览
      if (type === 'front') {
        idCardFrontUrl.value = '';
      } else if(type === 'back'){
        idCardBackUrl.value = '';
      }else{
		  idCardIDUrl.value = '';
	  }
    }
  });
};

//提交实名认证信息
const isInfoEmpty = () => {
	let msg = '';
	let state = true;
	let info = userInfo.value;
	if(!info.realName){ state = false; 
	msg = t('common.pleaseFill') + t('contract.userName'); return  toast.show(msg) }
	if(!info.phone){ state = false; 
	msg = t('common.pleaseFill') + t('contract.phone');	return toast.show(msg) }
	if(!idCardFrontUrl.value){  state = false;  msg = t('contract.photo2'); return toast.show(msg)  }
	if(!idCardBackUrl.value){
		state = false;
		msg = t('contract.photo3');
		return  toast.show(msg)
	}
	if(!idCardIDUrl.value){
		state = false;
		msg = t('contract.photo4');
		return  toast.show(msg)
	}
	
	return state
}

const onConfirm = async() => {
	const parmes = userInfo.value;
	// if(!isInfoEmpty()) return;
	parmes.mobile = parmes.areaCode + parmes.phone;
	console.log(parmes)
	return;
	const { code,msg } = realStatus.value == 1 ? await setUserRealInfo(parmes) : await editUserRealInfo(parmes);
	if(!handleIsCode(code)) return;
	toast.show(msg)
	switchPage("/pages/contractModule/index?type=home")
	// const setTime = 
}
 
//获取用户实名认证信息
const getInfo = async () => {
	const { code,data,msg } = await getUserRealInfo()
	if(!handleIsCode(code)) {
			uni.stopPullDownRefresh() // 停止下拉刷新动画
		return
	};
	//1.未认证，2.审核中，3.已认证，4.认证失败
	let info = data.data
	realStatus.value = info.status
	userInfo.value = info
	userInfo.value.areaCode = areaCode;
	uni.stopPullDownRefresh() // 停止下拉刷新动画
	if(realStatus.value == 1) return;
	idCardIDUrl.value = fileUrl + info.holdingPhoto;
	idCardFrontUrl.value = fileUrl + info.idCardFrontPhoto;
	idCardBackUrl.value = fileUrl + info.idCardBackPhoto;
	userInfo.value.phone = info.mobile.replace(/^66/, "");
}
onPullDownRefresh(async () => {
	getInfo()
})
onLoad((query) => {
	headerObj.value.url = "/pages/contractModule/index??type=" + query.type;
	getInfo();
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

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 0;
  border-bottom: 1px solid #f5f5f5;
}
.p-relative{
	position: relative;
}
.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
 font-family: PingFang-SC-Bold;
 font-size: 28rpx;
 color: #333333;
 line-height: 36rpx;
}

.picker-view {
  font-size: 14px;
  color: #666;
}

.contract-input {
  width: 100%;
  height: 44px;
  /* border: 1px solid #e5e6eb; */
  font-family: PingFang-SC-Regular;
  font-size: 28rpx;
  color: #666666;
}
.contract-popup-input{
	width:50%;
	text-align: right;
	height: 0;
}
.placeholder-style {
  color: #c9cdD4;
  
}
.required {
  color: #ff4d4f;
  margin-right: 4px;
}
.tip-title{
	margin: 24rpx 0;
	width: 100%;
	font-family: PingFang-SC-Medium;
	font-size: 28rpx;
	color: #333333;
}
.list-tip{
	text-align: right;
	/* margin-left: auto; */
}
.tip-info{
	margin-bottom: 24rpx;
	font-family: PingFang-SC-Regular;
	font-size: 22rpx;
	color: #666666;
	line-height: 33rpx;
}
.photo-user-info{
	width: 350rpx;
	height: 230rpx;
	border-radius: 8rpx;
	border: 1px solid #999999;
	margin: auto;
}
.upload-area {
	width: 328rpx;
	height: 208rpx;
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
  margin-bottom: 32rpx;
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
  color: #007aff;
  font-size: 26rpx;
  padding: 0;
  height: auto;
  line-height: normal;
}
.sub-btn{
	margin-top: 48rpx;
}
</style>
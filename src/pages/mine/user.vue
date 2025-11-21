<template>
	<view class="contain-tab-common-container-page">
		<Header :headerInfo="headerObj" @headerEvent="switchPage" class="p-0"></Header>
		<view class="common-from-temp">
			<view class="common-from-setting-item">
				<view class="section-title section-popup-title common-from-setting-item-label">
				  <text class="from-required">*</text>{{ t('contract.userName') }}
				</view>
				<input
				  class="common-from-item-input common-from-popup-input" 
				  v-model="userInfo.realName" 
				  :placeholder="t('common.placeholder')"
				  placeholder-class="placeholder-color"
				/>
			</view>
			  
			<view class="common-from-setting-item">
				<view class="section-title section-popup-title common-from-setting-item-label">
				  <text class="from-required">*</text>{{ t('contract.phone') }}
				</view>
				<view class="">
					{{ "+ " + userInfo.areaCode }}
				</view>
				<input
				  class="common-from-item-input common-from-popup-input" 
				  v-model="userInfo.phone" 
				  :placeholder="t('common.placeholder')"
				  placeholder-class="placeholder-color"
				  style="width: 40%"
				/>
			</view>
			<view class="card-tip-container">
			  	<view class="user-page-tip-title">
			  		{{ t('contract.tip1') }}
			  	</view>
			  	<view class="user-page-tip-info">
			  		{{ t('contract.tip2') }} 。<br/> {{ t('contract.tip3') }} 。  
			  	</view>
			</view>
			<view class="photo-user-img-info">
			  	<view class="upload-img-area" @click="chooseImage('front')">
			  		<!-- 图片预览 -->
			  		<wd-img
			  		v-if="idCardFrontUrl" 
			  		:src="idCardFrontUrl" 
			  		class="photo-camera-preview-img"
			  		mode="aspectFill"
			  		/>
			  		<!-- 未上传 -->
			  		<view v-else class="upload-info-placeholder">
			  			<view class="photo-camera-icon">
			  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
			  			</view>
			  			<view class="photo-camera-upload-text">{{ $t('contract.photo1') +'/'+ $t('contract.photo2')  }}</view>
			  		</view>
			  	</view>
			</view>
			<view class="photo-user-img-info mt-30rpx">
			  	<view class="upload-img-area" @click="chooseImage('back')">
			  		<!-- 图片预览 -->
			  		<wd-img
			  		v-if="idCardBackUrl" 
			  		:src="idCardBackUrl" 
			  		class="photo-camera-preview-img"
			  		mode="aspectFill"
			  		/>
			  		<!-- 未上传 -->
			  		<view v-else class="upload-info-placeholder">
			  			<view class="photo-camera-icon">
			  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
			  			</view>
			  			<view class="photo-camera-upload-text">{{ $t('contract.photo1') +'/'+ $t('contract.photo3')  }}</view>
			  		</view>
			  	</view>
			</view>
			<view class="photo-user-img-info mt-30rpx">
			  	<view class="upload-img-area" @click="chooseImage('id')">
			  		<!-- 图片预览 -->
			  		<wd-img
			  		v-if="idCardIDUrl" 
			  		:src="idCardIDUrl" 
			  		class="photo-camera-preview-img"
			  		mode="aspectFill"
			  		/>
			  		<!-- 未上传 -->
			  		<view v-else class="upload-info-placeholder">
			  			<view class="photo-camera-icon">
			  				<wd-img style="width: 94rpx;height:94rpx" round src="../../static/images/photo.png" />
			  			</view>
			  			<view class="photo-camera-upload-text">{{ $t('contract.photo1') +'/'+ $t('contract.photo4')  }}</view>
			  		</view>
			  	</view>
			</view>
			<view class="mt-48rpx">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref, reactive } from "vue";
import { handleIsCode } from '@/utils/common';
import { setUserRealInfo,getUserRealInfo,editUserRealInfo } from '@/service/index'; 
import { useToast } from 'wot-design-uni'
const toast = useToast();
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
import { useUserStore } from '@/store/user';
const userStore = useUserStore();
const realStatus = ref(1);
const areaCode = reactive(import.meta.env.VITE_APP_AREA_CODE); 

const headerObj = computed(() => {
	return {
		name: t('contract.real'),
		url: "/pages/home/index?type=mine",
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
  uni.showActionSheet({
    itemList: [t('common.selectAlbum'),t('common.photograph')],//['从相册选择', '拍照'],
    success: (res) => {
      if (res.tapIndex === 0) {
        pickImageFromAlbum(type);
      } else if (res.tapIndex === 1) {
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
		toast.show(t('common.selectImgFail'))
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
	  toast.show(t('common.photographFail'))
    }
  });
};

/**
 * 处理选择的图片
 * @param {string} type 类型：front-人像面，back-国徽面 id-手持身份证
 * @param {string} tempFilePath 临时文件路径
 */
const handleImageSelected = (type, tempFilePath) => {
  // 本地预览
  switch (type){
  	case 'front':
  		idCardFrontUrl.value = tempFilePath;
  		break;
  	case 'back':
  		idCardBackUrl.value = tempFilePath;
  		break;
  	default:
  		idCardIDUrl.value = tempFilePath;
  		break;
  }
  // 上传
  uploadToServer(type, tempFilePath);
};

/**
 * 重新上传
 * @param {string} type 类型：front-人像面，back-国徽面, id-手持身份证
 */
const reupload = (type) => {
	clearUserImg(type);
  uni.chooseImage(type);
};

const clearUserImg = (type) => {
	switch (type){
		case 'front':
			idCardFrontUrl.value = '';
			break;
		case 'back':
			idCardBackUrl.value = '';
			break;
		default:
			idCardIDUrl.value = '';
			break;
	}
}

/**
 * 上传到服务器
 * @param {string} type 类型：front-人像面，back-国徽面
 * @param {string} tempFilePath 临时文件路径
 */

const fileUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 
const uploadToServer = (type, tempFilePath) => {
  loading.value = true;
  const uploadUrl =  import.meta.env.VITE_UPLOAD_CARD_BASEURL;
  console.log(uploadUrl)
  uni.uploadFile({
    url: uploadUrl,
    filePath: tempFilePath,
    name: 'file',
	header: {
	    'Token': userStore.userInfo.token,
	},
    formData: {
      type: type // 区分正反面
    },
    success: (uploadRes) => {
      loading.value = false;
      const data = JSON.parse(uploadRes.data);
      if (handleIsCode(data.code)) {
        let title = type === 'front' ? t('contract.photo2') + t('common.success') : type === 'back' ?  t('contract.photo3') + t('common.success') : t('contract.photo4') + t('common.success');//type === 'front' ? '人像面上传成功' : type === 'back' ? '国徽面上传成功' : '手持身份证上传成功',
		toast.show(title) 
		type == "front" ? (userInfo.value.idCardFrontPhoto = data.data.fileUrl,idCardFrontUrl.value = fileUrl + data.data.fileUrl) :
		type == "back" ? (userInfo.value.idCardBackPhoto = data.data.fileUrl,idCardBackUrl.value = fileUrl + data.data.fileUrl) :
		idCardIDUrl.value = (userInfo.value.holdingPhoto = data.data.fileUrl,fileUrl + data.data.fileUrl)
      } else {
        uni.showToast({
          title: data.msg || t('common.uploadFail'),//'上传失败',
          icon: 'none'
        });
        // 上传失败，清除预览
		clearUserImg(type);
      }
    },
    fail: (err) => {
      loading.value = false;
	  toast.show(t('common.retryUploadFail'))
      // 上传失败，清除预览
	  clearUserImg(type);
    }
  });
};

//提交实名认证信息
const isInfoEmpty = () => {
	let errorMsg = '';
	let state = true;
	let info = userInfo.value;
	if(!info.realName){ state = false; 
	errorMsg = t('common.pleaseFill') + t('contract.userName'); return  toast.show(errorMsg) }
	if(!info.phone){ state = false; 
	errorMsg = t('common.pleaseFill') + t('contract.phone');	return toast.show(errorMsg) }
	if(!idCardFrontUrl.value){  state = false;  errorMsg = t('contract.photo2'); return toast.show(errorMsg)  }
	if(!idCardBackUrl.value){
		state = false;
		errorMsg = t('contract.photo3');
		return  toast.show(errorMsg)
	}
	if(!idCardIDUrl.value){
		state = false;
		errorMsg = t('contract.photo4');
		return  toast.show(errorMsg)
	}
	return state
}

const onConfirm = async() => {
	const parmes = userInfo.value;
	if(!isInfoEmpty()) return;
	parmes.mobile = parmes.areaCode + parmes.phone;
	const { code,msg } = realStatus.value == 1 ? await setUserRealInfo(parmes) : await editUserRealInfo(parmes);
	if(!handleIsCode(code)) return;
	toast.show(msg)
	switchPage("/pages/home/index?type=home")
}
 
//获取用户实名认证信息
const getInfo = async () => {
	const { code,data,msg } = await getUserRealInfo()
	if(!handleIsCode(code)) {
		uni.stopPullDownRefresh() 
		return
	};
	//1.未认证，2.审核中，3.已认证，4.认证失败
	let info = data.data
	realStatus.value = info.status
	userInfo.value = info
	userInfo.value.areaCode = areaCode;
	uni.stopPullDownRefresh()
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
	headerObj.value.url = "/pages/home/index?type=" + query.type;
	getInfo();
})
</script>

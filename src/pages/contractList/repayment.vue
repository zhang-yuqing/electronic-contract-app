<template>
	<view class="contain-tab-common-container-page">
		<Header :headerInfo="headerObj" @headerEvent="jumpPage" class="p-0"></Header>
		<view class="p-24rpx mt-60rpx animate__animated animate__backInUp">
			<view class="">
				<view class="" style="text-align: right;" v-if="from?.status != 7">
					<span class="repayment-upload-text-btn" @click="chooseImage()">
						{{ $t('contract.repaymentTip')  }}
					</span>
				</view>
				<view class="common-con-flex" v-if="repaymentProofUrls">
					<view class="repayment-photo-user-info p-relative mt-20rpx" v-for="(item,i) in repaymentProofUrls" :key="i">
					  	<view class="repayment-upload-area">
					  		<wd-img
					  		:src="fileUrl + item" 
					  		class="photo-camera-preview-img"
					  		mode="aspectFill"
							 :enable-preview="true"
					  		/>
					  	</view>
						<wd-icon name="close" class="repayment-close-btn" size="18px" v-if="from?.status != 7" @click="dealFile(i)"></wd-icon>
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
			<view class="mt-48rpx" v-if="from?.status != 7">
				<SubmitBtn :btnInfo="{isdisabled:true,btnText:$t('common.confirm')}" @click="onConfirm"></SubmitBtn>
			</view>
			<view class="mt-30rpx text-right">
				<wd-text color="#3355FF" @click="showFile = true" :text="$t('common.view') + $t('common.contract') + $t('common.details')"></wd-text>
			</view>
		</view>
	</view>
	<!-- 合同 -->
	<wd-popup v-model="showFile" custom-style="width:90vw;height:80vh;border-radius:24rpx;" closable @close="showFile = false">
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
		url: "/pages/home/index?type=contract",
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

//删除
const dealFile = (val) => {
	repaymentProofUrls.value = repaymentProofUrls.value.filter((_, i) => i !== val);
	console.log(repaymentProofUrls.value)
}

//保存
const onConfirm = async() => {
	from.value.repaymentProofUrls = repaymentProofUrls.value;
	const { code,msg } = await setContractRepaymentCertificateInfo(from.value);
	if(!handleIsCode(code)) return;
	toast.show(msg)
	jumpPage(headerObj.value.url)
}

const proveUrl = ref(''); // 
const repaymentProofUrls = ref([])
const loading = ref(false);
/**
 * 选择图片（拍照或从相册选择）
 * @param {string} type 类型
 */
const chooseImage = (type) => {
  // 显示操作菜单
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
 * @param {string} type 类型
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
	  toast.show(t('common.selectImgFail'));
    }
  });
};

/**
 * 拍照
 * @param {string} type 类型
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
      toast.show(t('common.selectImgFail'));
    }
  });
};

/**
 * 处理选择的图片
 * @param {string} type 类型
 * @param {string} tempFilePath 临时文件路径
 */
const handleImageSelected = (type, tempFilePath) => {
  proveUrl.value = tempFilePath;
  uploadToServer(type, tempFilePath);
};

/**
 * 重新上传
 * @param {string} type 类型
 */
const reupload = (type) => {
    proveUrl.value = '';
	uni.chooseImage(type);
};

const fileUrl = reactive(import.meta.env.VITE_UPLOAD_DOWNFILE_BASEURL); 
const uploadToServer = (type, tempFilePath) => {
  loading.value = true;
  const uploadUrl =  import.meta.env.VITE_UPLOAD_REPAYMENT_BASEURL;
  uni.uploadFile({
    url: uploadUrl,
    filePath: tempFilePath,
    name: 'file',
	header: {
	    'Token': userStore.userInfo.token,
	},
    success: (uploadRes) => {
      loading.value = false;
      const res = JSON.parse(uploadRes.data);
      if (handleIsCode(res.code)) {
		repaymentProofUrls.value.push(res.data.url)
      } else {
        uni.showToast({
          title: res.msg || t('common.uploadFail'),
          icon: 'none'
        });
        proveUrl.value = '';
      }
    },
    fail: (err) => {
      loading.value = false;
      toast.show(t('common.selectImgFail'));
	  proveUrl.value = '';
    }
  });
};


const jumpPage = (url) => {
	uni.navigateTo({
		url: url
	})
}

const getInfo = async(id) => {
	const { code,data,msg } = await getContractRepaymentCertificateInfo(id);
	if(!handleIsCode(code)) return;
	let info = data.data;
	info.repaymentProofUrls != undefined ? repaymentProofUrls.value = info.repaymentProofUrls : ''; 
	from.value = info;
	fileUrls.value = info.signedContractImageUrls;
	console.log(fileUrls.value)
}

onLoad((query) => {
	from.value.id = Number(query.id)
	getInfo(Number(query.id));
	headerObj.value.url = `/pages/home/index?type=contract&state=${query.status}`
})
</script>

<style scoped>
.wd-cell-group{
	border: 1px solid #eee;
}
</style>
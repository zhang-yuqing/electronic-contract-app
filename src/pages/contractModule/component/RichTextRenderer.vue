<template>
  <view class="rich-text-container">
    <!-- 使用UniApp的rich-text组件展示处理后的富文本 -->
	<view class="" @click="handleRichTextClick">
		<rich-text 
		  :nodes="stringCon" 
		  :space="space"
		  @click="handleClick"
		></rich-text>
	</view>
  </view>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

// 接收父组件传递的参数
const props = defineProps({
  // 原始富文本内容
  content: {
    type: String,
    default: ''
  },
  // 占位符数据对象，格式如：{ [占位符键]: 替换值 }
  placeholders: {
    type: Object,
    default: () => ({})
  },
  // 空格处理方式
  space: {
    type: String,
    default: 'nbsp'
  }
});

// 处理后的富文本内容
const processedContent = ref([]);
const stringCon = ref('')
// 处理富文本和占位符替换
const processRichText = (html, placeholders) => {
  if (!html) return [];
  
  // 1. 替换占位符
  let processedHtml = html;
  Object.entries(placeholders).forEach(([key, value]) => {
    // 假设占位符格式为 {{key}}
    const placeholderReg = new RegExp(`{{${key}}}`, 'g');
    processedHtml = processedHtml.replace(placeholderReg, value);
  });
  
  // 2. 将HTML转换为rich-text需要的nodes格式
  return [{
    name: 'div',
    attrs: {
      class: 'rich-text-content'
    },
    children: [{
      type: 'html',
      text: processedHtml
    }]
  }];
};

// 计算属性处理内容
const computedContent = computed(() => {
  return processRichText(props.content, props.placeholders);
});
console.log(props.content)
// 监听内容变化，更新处理后的富文本
watch(
  computedContent,
  (newVal) => {
	console.log(computedContent)
    processedContent.value = newVal;
	stringCon.value = newVal[0].children[0].text
  },
  { immediate: true }
);
console.log( processedContent.value)
// 处理富文本中的点击事件
const handleClick = (e) => {
	console.log("点击事件")
  // 可以在这里处理富文本中的链接点击等事件
  console.log('点击了富文本元素', e);
  // 例如处理锚点跳转、电话拨打等
};
</script>

<style scoped>
.rich-text-container {
  width: 100%;
  box-sizing: border-box;
  padding: 16rpx;
}

/* 可以在这里添加富文本内容的全局样式 */
::v-deep .rich-text-content {
  line-height: 1.6;
}

::v-deep .rich-text-content img {
  max-width: 100%;
  height: auto;
}

::v-deep .rich-text-content p {
  margin-bottom: 16rpx;
}
</style>

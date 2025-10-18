<template>
  <view class="verification-code">
    <view class="input-group">
      <!-- 循环生成4个输入框 -->
      <input
        v-for="(item, index) in codeLength"
        :key="index"
        v-model="codeArray[index]"
        :focus="currentIndex === index"
        class="code-input"
		:class="{ active: currentIndex === index }"
        type="number"
        maxlength="1"
        @input="handleInput(index)"
        @keydown.delete="handleDelete(index)"
        @focus="handleFocus(index)"
      />
    </view>
  </view>
</template>

<script>
import { emit } from 'process';

export default {
  name: 'VerificationCode',
  props: {
    // 验证码长度，默认4位
    codeLength: {
      type: Number,
      default: 6
    }
  },
  data() {
    return {
      codeArray: [], // 存储验证码的数组
      currentIndex: 0 // 当前激活的输入框索引
    };
  },
  created() {
    // 初始化验证码数组
    this.codeArray = new Array(this.codeLength).fill('');
  },
  methods: {
    // 处理输入事件
    handleInput(index) {
      // 如果当前输入框有值，并且不是最后一个，则跳到下一个
      if (this.codeArray[index] && index < this.codeLength - 1) {
        this.currentIndex = index + 1;
      }
      
      // 检查是否输入完成
      this.checkComplete();
    },
    
    // 处理删除事件
    handleDelete(index) {
      // 如果当前输入框为空，且不是第一个，则跳到上一个
      if (!this.codeArray[index] && index > 0) {
        this.currentIndex = index - 1;
        // 清空上一个输入框的值
        this.codeArray[index - 1] = '';
      }
    },
    
    // 处理聚焦事件
    handleFocus(index) {
      this.currentIndex = index;
    },
    
    // 检查是否输入完成
    checkComplete() {
      const code = this.codeArray.join('');
      if (code.length === this.codeLength) {
        // 输入完成，向父组件发送验证码
        this.$emit('complete', code,true);
        return;
	  }
	  this.$emit('complete', code,false);
    },
	//验证码赋值
	setCode(data){
		console.log('验证码赋值')
		this.codeArray = data
	},
 	//清空验证码
	resetCode () {
		this.codeArray = [];
		this.currentIndex = 0 
	}
  }
};
</script>

<style scoped>
.verification-code {
  display: flex;
  justify-content: center;
  padding: 20rpx;
}

.input-group {
  display: flex;
  gap: 16rpx;
}

.code-input {
  width: 72rpx;
  height: 72rpx;
  margin: 0 2vw;
  border-radius: 4rpx;
  text-align: center;
  font-size: 48rpx;
  border-bottom: 8rpx solid #DDDDDD;
}
.code-input.active {
  border-bottom-color: #6366f1;
}
.code-input:focus {
  border-color: #007aff !important;
  background-color: #fff;
  outline: none;
}
</style>

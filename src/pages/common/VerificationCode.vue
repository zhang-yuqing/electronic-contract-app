<template>
  <view class="user-register-verify-code">
    <view class="user-register-verify-code-input-group">
      <input
        v-for="(item, index) in codeLength"
        :key="index"
        v-model="codeArray[index]"
        :focus="currentIndex === index"
        class="user-register-verify-code-input"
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
    codeLength: {
      type: Number,
      default: 6
    }
  },
  data() {
    return {
      codeArray: [], // 验证码数组
      currentIndex: 0 // 激活的输入框索引
    };
  },
  created() {
    // 初始化数组
    this.codeArray = new Array(this.codeLength).fill('');
  },
  methods: {
    // 输入事件
    handleInput(index) {
      // 当前输入框有值，并且不是最后一个，则跳到下一个
      if (this.codeArray[index] && index < this.codeLength - 1) {
        this.currentIndex = index + 1;
      }
      // 检查是否完成
      this.checkComplete();
    },
    
    // 删除事件
    handleDelete(index) {
      // 当前输入框为空，且不是第一个，则跳到上一个
      if (!this.codeArray[index] && index > 0) {
        this.currentIndex = index - 1;
        // 清空上一个输入框
        this.codeArray[index - 1] = '';
      }
    },
    
    // 聚焦事件
    handleFocus(index) {
      this.currentIndex = index;
    },
    
    // 检查输入完成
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

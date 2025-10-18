<template>
  <view class="skeleton-content">
    <view class="skeleton-title skeleton"></view>
    <view
      class="van-skeleton-row skeleton"
      v-for="(it, i) in rows"
      :key="i"
    ></view>
  </view>
</template>

<script>
export default {
  props: {
    rows: {
      type: Number,
      default: 3,
    },
  },
};
</script>

<style lang="scss" scoped>
.skeleton {
  background: linear-gradient(90deg, #f1f2f4 25%, #e6e6e6 37%, #f1f2f4 50%);
  width: 100%;
  list-style: none;
  background-size: 400% 100%;
  background-position: 100% 50%;
  animation: skeletonAni 1.4s ease infinite;
}

@keyframes skeletonAni {
  0% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0 50%;
  }
}
.skeleton-content {
  padding-top: 16rpx;
  .skeleton-title {
    width: 40%;
    height: 32rpx;
  }
  .van-skeleton-row {
    height: 32rpx;
    margin-top: 24rpx;
    &:last-child {
      width: 60%;
    }
  }
}
</style>

<template>
  <div
    class="jhk-carousel"
    :style="{
      '--indicatorColor': indicatorColor,
      '--indicatorActiveColor': indicatorActiveColor,
    }"
  >
    <van-swipe
      ref="jhkSwipeRef"
      class="jhk-swipe"
      :autoplay="autoplay"
      :duration="duration"
      :initial-swipe="initialSwipe"
      :width="getRealPixel(width)"
      :height="getRealPixel(height)"
      :loop="loop"
      @change="onChange"
    >
      <slot />
      <!-- 自定义指示器样式 -->
      <template #indicator>
        <slot name="indicator" />
      </template>
    </van-swipe>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { getRealPixel } from '../utils/tools';
defineProps({
  // 自动轮播间隔，单位为 ms
  autoplay: {
    type: [Number, String],
    default: '0',
  },
  // 动画时长，单位为 ms
  duration: {
    type: [Number, String],
    default: '500',
  },
  // 初始位置索引值
  initialSwipe: {
    type: [Number, String],
    default: '0',
  },
  // 滑块宽度，单位为 px
  width: {
    type: [Number, String],
    default: 'auto',
  },
  // 滑块高度，单位为 px
  height: {
    type: [Number, String],
    default: 'auto',
  },
  // 是否开启循环播放
  loop: {
    type: Boolean,
    default: false,
  },
  // 指示器颜色
  indicatorColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.3)',
  },
  // 指示器激活状态颜色
  indicatorActiveColor: {
    type: String,
    default: 'rgba(0, 0, 0, 0.5)',
  },
});
const emit = defineEmits(['onChange']);
const onChange = (index) => {
  emit('onChange', index);
};
const jhkSwipeRef = ref();
// 切换到上一轮播
const prev = () => {
  jhkSwipeRef.value.prev();
};
// 切换到下一轮播
const next = () => {
  jhkSwipeRef.value.next();
};
// 切换到指定位置
const swipeTo = (index) => {
  jhkSwipeRef.value.swipeTo(index);
};
// 外层元素大小或组件显示状态变化时，可以调用此方法来触发重绘
const resize = () => {
  jhkSwipeRef.value.resize();
};
defineExpose({ prev, next, swipeTo, resize });
</script>
<style lang="less" scoped>
.jhk-carousel {
  min-height: 16px;
  background: #fff;
}
/deep/ .van-swipe__indicators {
  bottom: 6px;
}
/deep/ .van-swipe__indicator {
  margin-right: 4px;
  width: 4px;
  height: 4px;
  border-radius: 4px;
  background: var(--indicatorColor);
}
/deep/ .van-swipe__indicator--active {
  width: 8px;
  background: var(--indicatorActiveColor);
}
</style>

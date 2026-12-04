<template>
  <div
    class="jhk-carousel-scroll"
    :style="{
      '--scrollBarBgWidth': `${getRealPixel(width)}px`,
      '--scrollBarWidth': `${getRealPixel(width / 2)}px`,
      '--bottom': `${getRealPixel(bottom)}px`,
    }"
  >
    <div ref="scrollRef" class="scoll-container" @scroll="onScroll">
      <slot />
    </div>
    <div class="scroll-bar" v-if="show">
      <div class="scroll-bar-track" :style="{ background: scrollBarBgColor }">
        <div
          class="scroll-bar-btn"
          :style="{
            'margin-left': barLeft + 'px',
            background: scrollBarColor,
          }"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { getRealPixel } from '../utils/tools';
import { onMounted } from 'vue';
const props = defineProps({
  // 是否展示滑动条
  show: {
    type: Boolean,
    default: true,
  },
  // 滚动条颜色
  scrollBarColor: {
    type: String,
    default: 'var(--component-system-high-light)',
  },
  // 滚动条背景色
  scrollBarBgColor: {
    type: String,
    default: 'rgba(0,0,0,0.12)',
  },
  // 滚动条宽度
  width: {
    type: [Number, String],
    default: '24',
  },
  // 滑动条底部距离
  bottom: {
    type: [Number, String],
    default: '6',
  },
  // 记录左移标志
  recordLeftMark: {
    type: String,
    default: '',
  },
});
import { ref } from 'vue';
const barLeft = ref();
const scrollRef = ref();
const onScroll = (e) => {
  const scrollLeft = e.srcElement.scrollLeft;
  // 当前滚动条位置占比
  const radio = Math.ceil(scrollLeft * 100) / (e.srcElement.scrollWidth - e.srcElement.clientWidth);
  barLeft.value = (props.width / 2) * (radio / 100);
  // 如果存在左移标志，则需记忆住
  if (props.recordLeftMark) {
    window.sessionStorage.setItem(props.recordLeftMark, scrollLeft);
  }
};
onMounted(() => {
  if (props.recordLeftMark) {
    scrollRef.value.scrollLeft = window.sessionStorage.getItem(props.recordLeftMark) || 0;
  }
});
</script>
<style lang="less" scoped>
.jhk-carousel-scroll {
  position: relative;
  width: 100%;
  min-height: 16px;

  .scoll-container {
    overflow-x: scroll;
    overflow-y: hidden;
    display: flex;
    flex-direction: row;
  }

  .scroll-bar {
    display: flex;
    justify-content: center;

    .scroll-bar-track {
      position: absolute;
      bottom: var(--bottom);
      width: var(--scrollBarBgWidth);
      height: 4px;
      border-radius: 2.5px;

      .scroll-bar-btn {
        width: var(--scrollBarWidth);
        height: 4px;
        border-radius: 2.5px;
      }
    }
  }
}
</style>

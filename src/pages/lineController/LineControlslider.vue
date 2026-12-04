<template>
  <div class="lineControlslder" :class="{ 'is-auto': isAuto }">
    <!-- 档位重叠叠层：右边盖住左边，左侧圆弧向左 -->
    <div class="track-segments" aria-hidden="true">
      <div
        v-for="(seg, index) in segments"
        :key="`${seg.color}-${index}`"
        class="track-segment"
        :style="{
          background: seg.color,
          zIndex: index + 1,
        }"
      />
    </div>
    <van-slider
      :max="Math.max(sliderLength - 1, 0)"
      min="0"
      step="1"
      active-color="transparent"
      inactive-color="transparent"
      v-model="value"
      bar-height="10"
      @change="onChange"
    >
      <template #button>
        <div class="slider-thumb" @click.stop="clickSliderBtn">
          <span class="grip" />
          <span class="grip" />
          <span class="grip" />
        </div>
      </template>
    </van-slider>
  </div>
</template>
<script setup>
import { computed } from 'vue';

const props = defineProps({
  itemInfo: {
    type: Object,
    default: () => ({}),
  },
  sliderValue: {
    type: Number,
    default: 1,
  },
  sliderLength: {
    type: Number,
    default: 1,
  },
  sliderBarImg: {
    type: String,
    default: '',
  },
  isAuto: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['updateValue', 'change']);

// 约克黄实色渐变，从暗到亮；最多支持 8 档（段数 = 档位数 - 1）
const SEGMENT_COLORS = ['#433F3C', '#544D42', '#695C4B', '#7C6A52', '#967D5C', '#AF9065', '#CEA871', '#EDBF7D'];

/**
 * 生成约克黄纵向渐变背景（实色）
 * @param {string} color 基础颜色（十六进制）
 * @returns {string} CSS 颜色值
 */
const yorkYellowGradient = (color) => {
  // 直接返回纯色，不加立体感
  return color;
};

const segments = computed(() => {
  const count = Math.max(props.sliderLength - 1, 1);
  const maxSeg = SEGMENT_COLORS.length;
  return Array.from({ length: count }, (_, index) => {
    // 不足/超过 8 段时按比例映射到 8 级颜色，保证首暗末亮
    const colorIndex = count <= 1 ? maxSeg - 1 : Math.min(maxSeg - 1, Math.round((index / (count - 1)) * (maxSeg - 1)));
    return {
      color: yorkYellowGradient(SEGMENT_COLORS[colorIndex]),
    };
  });
});

const value = computed({
  get() {
    return props.sliderValue;
  },
  set(newVal) {
    emit('updateValue', newVal);
  },
});

const onChange = (val) => {
  emit('change', val);
};
const clickSliderBtn = () => {
  emit('change', props.sliderValue);
};
</script>
<style lang="less" scoped>
.lineControlslder {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  height: 36px;

  &.is-auto {
    opacity: 0.55;
  }
}

.track-segments {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 10px;
  transform: translateY(-50%);
  display: flex;
  align-items: stretch;
  pointer-events: none;
  z-index: 1;
}

.track-segment {
  flex: 1;
  height: 100%;
  min-width: 0;
  border-radius: 999px;
  /* 重叠量约等于轨道高度，形成明显向左圆弧 */
  margin-left: -10px;
  position: relative;

  &:first-child {
    margin-left: 0;
  }
}

.van-slider {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 10px !important;
  border-radius: 999px;
  background: transparent !important;
}

/deep/ .van-slider__bar {
  background: transparent !important;
  border-radius: 999px;
}

/deep/ .van-slider__button-wrapper {
  z-index: 12;
}
</style>

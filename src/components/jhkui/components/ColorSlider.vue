<template>
  <div class="color-slider-container">
    <div class="color-slider-bar" :style="barStyle" />
    <VantSlider
      v-model="sliderValue"
      :min="min"
      :max="max"
      :step="step"
      :bar-height="barHeight"
      :disabled="disabled"
      class="color-slider__vant"
      :vertical="false"
      @input="handleInput"
      @change="handleChange"
      @drag-start="handleDragStart"
      @drag-end="handleDragEnd"
    >
      <template #button>
        <div class="color-slider-button-view">
          <div class="color-slider-button" @click="handleChange" />
          <div class="color-slider-button-circle">
            <div class="color-slider-button-bar" :style="sliderButtonBarStyle" />
          </div>
        </div>
      </template>
    </VantSlider>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Slider as VantSlider } from 'vant';
import { getRealPixel } from '../utils/tools';

const props = defineProps({
  disabled: Boolean,
  step: {
    type: [Number, String],
    default: 1,
  },
  /**
   * value 仅支持数字
   */
  value: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 100,
  },
  min: {
    type: Number,
    default: 0,
  },
  /**
   * 颜色定义
   */
  colors: {
    type: Array,
  },
  barWidth: {
    type: Number,
    default: 0,
  },
  barHeight: {
    type: Number,
    default: 4,
  },
  windowWidth: {
    type: Number,
    default: 0,
  },
});

const emit = defineEmits(['updateValue', 'input', 'change', 'drag-start', 'drag-end']);

const DEFAULT_COLOR = '#FFFFFF';

function parseColor(color) {
  if (typeof color === 'string') {
    return [color, ''];
  }
  return [color.color, color.hint];
}

function fixColors(colors) {
  if (!Array.isArray(colors)) {
    return [parseColor(DEFAULT_COLOR)];
  }

  const fixedColors = colors.map((color) => parseColor(color));

  return fixedColors;
}
/**
 * 根据颜色数组生成线性渐变背景样式
 * @param {Array} colors 颜色数组
 * @param {string} background 额外背景样式
 * @returns {string} 渐变背景 CSS 字符串
 */
function buildLinearGradient(colors, background = ' ') {
  const linearGradient = `${colors.map((color) => color.join(' ')).join(',')}`;
  const webkitGradient = `-webkit-linear-gradient(left,${linearGradient})`;
  const standardGradient = `linear-gradient(90deg,${linearGradient})`;
  return `background:${webkitGradient}${background};background:${standardGradient}${background};`;
}

const DESIGN_PIXIL_WIDTH = 375;

function limitIn(value, [min, max]) {
  return Math.min(max, Math.max(value, min));
}

// 滑动 button 内部的颜色条左右边距
// 用来扩大展示，规避边界的空白
const BUTTON_INNER_BAR_OFFSET = getRealPixel(24, DESIGN_PIXIL_WIDTH, 0);

const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    }
    return props.value ?? props.min;
  },
  set(newV) {
    emit('updateValue', newV);
  },
});
const handleInput = (val) => {
  emit('input', val);
};
const handleChange = (val) => {
  emit('change', val);
};
const handleDragStart = () => {
  emit('drag-start');
};
const handleDragEnd = () => {
  emit('drag-end', sliderValue.value);
};

const linearGradientStyle = computed(() => {
  return `${buildLinearGradient(fixColors(props.colors), ' left center / 100% 100% no-repeat')};`;
});

const barSizeStyle = computed(() => {
  return `width:100%;height:${props.barHeight}px;border-radius:${props.barHeight / 2}px;`;
});

const sliderButtonBarSizeStyle = computed(() => {
  return `width:${props.barWidth + BUTTON_INNER_BAR_OFFSET * 2}px;`;
});

const barStyle = computed(() => {
  return barSizeStyle.value + linearGradientStyle.value;
});

const minOffset = computed(() => {
  return -(props.barWidth + BUTTON_INNER_BAR_OFFSET);
});

const buttonOffset = computed(() => {
  const { max, min } = props;
  const length = max - min;
  const precent = (props.value - min) / length;
  const offset = -(getRealPixel(props.barWidth * precent) + BUTTON_INNER_BAR_OFFSET);
  const maxOffset = -BUTTON_INNER_BAR_OFFSET;
  return limitIn(offset, [minOffset.value, maxOffset]);
});

const sliderButtonBarStyle = computed(() => {
  return `transform:translateX(${buttonOffset.value}px);${sliderButtonBarSizeStyle.value}${linearGradientStyle.value}`;
});
</script>

<style lang="less" scoped>
.color-slider {
  &-container {
    width: 100%;
    position: relative;

    /deep/ .van-slider {
      background: none;
    }

    /deep/ .van-slider__bar {
      background: transparent;
    }
  }

  &-bar {
    width: 100%;
    height: 100%;
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    margin: auto;
  }

  &-button-view {
    width: 44px;
    height: 34px;
    position: relative;
  }

  &-button {
    width: 100%;
    height: 100%;
    position: absolute;
    background: url('../assets/images/colors-slider-bar.png') center center / 100% 100% no-repeat;
    z-index: 2;
  }

  &-button-circle {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    margin: auto;
    width: 26px;
    height: 15px;
    overflow: hidden;
    border-radius: 8px;
    z-index: 1;
  }

  &-button-bar {
    width: 100%;
    height: 100%;
  }
}
</style>

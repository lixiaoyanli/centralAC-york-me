<template>
  <div class="slider-container">
    <div :class="[hasAuto ? 'content-info' : 'noBtn-info']">
      <div class="min-max-btn">
        <slot name="minBtn" />
      </div>
      <div class="slider-value" :class="BgClass">
        <div class="circleContainer">
          <div class="insert" v-for="(i, index) in windList.length" :key="index" :class="BgClass">
            <div :class="getIndex(index)" />
          </div>
        </div>
        <van-slider
          v-model="sliderValue"
          :min="min"
          :max="max"
          :step="step"
          :active-color="activeColor"
          :bar-height="barHeight(5)"
          :disabled="disabledSlider"
          @change="change"
          @drag-start="dragStart"
          @drag-end="dragEnd"
        >
          <template #button>
            <img class="slider-bar" :src="sliderBarImg || BAR_GREEN" @click="clickSliderBtn" />
          </template>
        </van-slider>
      </div>
    </div>
    <div :class="[hasAuto ? 'footer-info' : 'noBtn-footer']">
      <slot name="footer">
        <div class="flex-spacebetween-center" v-if="showFooterBar && max">
          <div class="value-info" v-for="(item, index) in windList" :key="index">
            <span>{{ item.name.slice(0, 2) }}</span>
          </div>
        </div>
      </slot>
    </div>
  </div>
</template>
<script setup>
import { useStore } from '@/hooks/vueApi.js';
import { ref, computed, watch } from 'vue';
import BAR_GREEN from '../assets/images/slider_bar.png';
import { getRealPixel } from '../../utils/style-tools';

const props = defineProps({
  min: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 100,
  },
  step: {
    type: Number,
    default: 1,
  },
  suffix: {
    type: String,
    default: '',
  },
  showMinMaxBtn: {
    type: Boolean,
    default: true,
  },
  showFooterBar: {
    type: Boolean,
    default: false,
  },
  value: {
    type: Number,
    default: 0,
    required: true,
  },
  disabledSlider: {
    type: Boolean,
    default: false,
  },
  windList: {
    type: Array,
  },
  hasAuto: {
    type: Boolean,
    default: false,
  },
  sliderBarImg: {
    type: String,
    default: '',
  },
  activeColor: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['clickSubtractBtn', 'clickAddBtn', 'updateValue', 'change']);
/**
 * 将设计稿高度转为实际像素样式
 * @param {number} heightValue 设计稿高度
 * @returns {string} 带 px 的高度字符串
 */
const barHeight = (heightValue) => {
  const height = getRealPixel(heightValue);
  return `${height}px`;
};
const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    } else if (props.value == 0) {
      return props.value;
    }
    return props.value || props.max;
  },
  set(newV) {
    emit('updateValue', newV);
  },
});
// 支持拖拽、点击
const dragFlag = ref(false);
const change = (value) => {
  if (!dragFlag.value) {
    emit('change', value);
  }
};
const dragStart = () => {
  dragFlag.value = true;
};
const dragEnd = () => {
  dragFlag.value = false;
  emit('change', sliderValue.value);
};
const clickSliderBtn = () => {
  emit('change', sliderValue.value);
};
const store = useStore();
const powerOnOff = computed(() => {
  return store.getters.powerOnOff;
});
// 滑条背景样式
const BgClass = computed(() => {
  const onOffText = powerOnOff.value ? 'on' : 'off';
  return `slider-${onOffText}-bg`;
});
const getIndex = (index) => {
  const num = sliderValue.value;
  if (index + 1 < num) {
    return 'circle';
  } else {
    return 'no-circle';
  }
};
watch(
  () => sliderValue.value,
  () => {
    getIndex();
  },
);
</script>
<style lang="less" scoped>
.slider-container {
  color: #ffffff;

  .content-info {
    padding-top: 27.5px;
    padding-left: 16px;
    padding-right: 17px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .min-max-btn {
      width: 39px;
      height: 39px;
    }
    .btn-bg {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 39px;
      height: 39px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.14);
      .min-value,
      .max-value {
        width: 30px;
        height: 30px;
      }
    }
    .btn-bg-off {
      background: @icon-background-poweroff;
      border: 1px solid transparent;
    }
    .btn-disabled {
      opacity: 40%;
    }
  }
  .noBtn-info {
    padding-top: 27.5px;
    padding-left: 16px;
    padding-right: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .slider-value {
    display: flex;
    align-items: center;
    width: 248px;
    height: 11.5px;
    background: #6590b1;
    border-radius: 12px;
    margin: 8.5px 5px 8.5px 0px;
    padding: 0 5px 0 9px;
    position: relative;
    .circleContainer {
      width: 265px;
      height: 18px;
      position: absolute;
      top: -3px;
      left: 0px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .insert {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #6590b1;
        display: flex;
        justify-content: center;
        align-items: center;
        .circle {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #ffffff;
        }
        .no-circle {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: transparent;
        }
      }
    }
    ::v-deep .van-slide_bar {
      background-color: rgba(241, 249, 255, 0.9) !important;
    }
    .slider-bar {
      display: inline-block;
      width: 23px;
      height: 23px;
      margin-top: 4px;
    }
  }

  .slider-on-bg {
    background: #6590b1 !important;
  }
  .slider-off-bg {
    background: #6e707f !important;
  }

  .footer-info {
    width: 281.5px;
    height: 18.5px;
    line-height: 18.5px;
    margin-top: 4px;
    margin-left: auto;
    margin-right: 11px;
    font-size: 13px;
    font-family: @PingFangSC-Regular;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.6);
  }
  .noBtn-footer {
    height: 13px;
    width: 282px;
    margin: 4px auto 0 auto;
    font-size: 13px;
    font-family: @PingFangSC-Regular;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.6);
  }
  .value-info {
    width: 30px;
    display: inline-block;
    text-align: center;
    position: relative;
    z-index: -2;
  }
  .img-info {
    width: 137px;
    height: 8px;
    margin: 0 5px;
  }
  .value-gear {
    display: inline-block;
    width: 220px;
    &-low {
      margin-left: 20px;
    }
    &-middle {
      margin-left: 58px;
    }
    &-high {
      margin-left: 16px;
    }
  }
}
</style>

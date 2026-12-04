<template>
  <div class="slider-container">
    <div class="flex-spacebetween-center content-info">
      <div class="min-max-btn">
        <slot name="minBtn">
          <div
            v-if="showMinMaxBtn"
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMin,
            }"
          >
            <img class="min-value" src="../assets/images/minus.png" @click="clickSubtractBtn" />
          </div>
        </slot>
      </div>

      <div class="slider-value" :class="sliderBgClass">
        <div class="slider-cover">
          <div class="slider-cover-center">
            <div class="slider-recommend-range" />
            <div class="slider-cover-tip-line">
              <div class="slider-cover-tip slider-recommend-range">
                <!-- 暂时保留以供后续追加滑条底部文本 -->
              </div>
            </div>
          </div>
        </div>
        <div class="slider-wrapper" ref="sliderWrapper">
          <van-slider
            v-model="sliderValue"
            :min="min"
            :max="max"
            :step="step"
            bar-height="1.85vw"
            :disabled="disabledSlider"
            @change="change"
            @drag-start="dragStart"
            @drag-end="dragEnd"
          >
            <template #button>
              <img class="slider-bar" :src="sliderBarImg || SLIDER_BAR" @click="clickSliderBtn" />
            </template>
          </van-slider>
        </div>
      </div>
      <div class="min-max-btn">
        <slot name="maxBtn">
          <div
            v-if="showMinMaxBtn"
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMax,
            }"
          >
            <img class="max-value" src="../assets/images/plus.png" @click="clickAddBtn" />
          </div>
        </slot>
      </div>
    </div>
    <div class="footer-info">
      <slot name="footer">
        <!-- 无极：showGear：显示低中高 -->
        <div class="flex-spacebetween-center" v-if="showFooterBar">
          <div class="value-info">
            <span>{{ min }}</span>
            <span>{{ suffix }}</span>
          </div>
          <div v-if="showGear" class="value-gear">
            <span class="value-gear-low">低风</span>
            <span class="value-gear-middle">中风</span>
            <span class="value-gear-high">高风</span>
          </div>
          <div class="value-info">
            <span>{{ max }}</span>
            <span class="suffix-info">{{ suffix }}</span>
          </div>
        </div>
      </slot>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import { useDisabledSlider } from '../utils/sliderHook';
import SLIDER_BAR from '../assets/images/slider_bar.png';

const props = defineProps({
  value: {
    type: Number,
    default: 0,
    required: true,
  },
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
  disabledSlider: {
    type: Boolean,
    default: false,
  },
  disabledMinMaxBtn: {
    type: Boolean,
    default: false,
  },
  // 风速相关展示档位
  showGear: {
    type: Boolean,
    default: false,
  },
  sliderBarImg: {
    type: String,
    default: '',
  },
  powerOnOff: {
    type: Boolean,
    default: true,
  },
});
const emit = defineEmits(['clickSubtractBtn', 'clickAddBtn', 'updateValue', 'change']);

const sliderWrapper = useDisabledSlider(props, emit);
const sliderValue = computed({
  get() {
    return props.value || props.min;
  },
  set(newV) {
    emit('updateValue', newV);
  },
});
const disabledMin = computed(() => {
  return sliderValue.value <= props.min;
});
const disabledMax = computed(() => {
  return sliderValue.value >= props.max;
});
const clickSubtractBtn = () => {
  if (!disabledMin.value) {
    emit('clickSubtractBtn');
  }
};
const clickAddBtn = () => {
  if (!disabledMax.value) {
    emit('clickAddBtn');
  }
};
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
  if (props.disabledSlider) {
    return;
  }
  emit('change', sliderValue.value);
};

// 滑条背景样式
const sliderBgClass = computed(() => {
  const onOffText = props.powerOnOff ? 'on' : 'off';
  if (props.showGear) {
    return `slider-${onOffText}-bg`;
  }
  return '';
});
</script>
<style lang="less" scoped>
.slider-container {
  color: #ffffff;

  .content-info {
    padding-top: 27.5px;
    padding-left: 16px;
    padding-right: 16px;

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

    .slider-value {
      width: 220px;
      height: 21px;
      background: rgba(0, 0, 0, 0.14);
      border-radius: 12px;
      margin: 8.5px 5px;
      padding: 0 8px;
      box-sizing: border-box;

      .slider-wrapper {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: none;
        transform: translateY(-100%);

        .color-slider-container {
          display: flex;
          align-items: center;
          justify-content: center;

          .color-slider-bar {
            flex: auto;
          }

          /deep/ .color-slider-button-view {
            transform: scale(1.08);
          }
        }
      }

      .slider-cover {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: visible;

        .slider-cover-center {
          position: absolute;
          left: 0;
          top: 50%;
          height: 1px;
          width: 100%;
          transform: translateY(-50%);
          display: flex;
          justify-content: flex-start;
          align-items: center;

          .slider-recommend-range {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            height: 1px;
            flex: none;
            overflow: visible;
          }

          .slider-cover-tip-line {
            position: absolute;
            width: 100%;
            height: 1px;
            display: flex;
            align-items: center;
            justify-content: center;
            left: 0;
            top: 30px;

            .slider-cover-tip {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              height: 1px;
              flex: none;
              overflow: visible;
              display: flex;
              align-items: center;
              justify-content: center;
              white-space: nowrap;
              font-size: 12px;
              line-height: 16.5px;
              color: rgba(255, 255, 255, 0.7);
              letter-spacing: 0;
              text-align: center;
              font-weight: 400;
              box-sizing: border-box;
            }
          }
        }
      }

      .slider-bar {
        width: 28px;
        height: 28px;
        transform: translateY(1.5px);
      }
    }

    .slider-on-bg {
      background: linear-gradient(90deg, #6994b5 0%, #6994b5 44%, #5c86a6 44%, #5c86a6 79%, #50799a 79%, #50799a 100%);
    }

    .slider-off-bg {
      background: linear-gradient(90deg, #7f8091 0%, #7f8091 44%, #737587 44%, #737587 79%, #6c6f80 79%, #6c6f80 100%);
    }
  }

  .footer-info {
    width: 234px;
    height: 13px;
    line-height: 13px;
    margin-top: 4px;
    margin-left: auto;
    margin-right: auto;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.6);

    .value-info {
      width: 30px;
      display: inline-block;
      text-align: center;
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
}
</style>

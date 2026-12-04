<template>
  <div class="slider-new-container">
    <!-- 第1行：减号、数值和label、加号 -->
    <div class="flex-spacebetween-center row-top">
      <div class="min-max-btn minus slider-btn">
        <slot name="minBtn">
          <div
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMin,
            }"
            v-if="showMinMaxBtn"
          >
            <img class="min-value" :src="MINUS_BTN_IMG" alt="" @click="clickSubtractBtn" />
          </div>
        </slot>
      </div>

      <div class="slider-display">
        <slot name="display">
          <span class="display-value">
            {{ sliderValue }}
            <span class="display-suffix">{{ suffix }}</span>
          </span>
        </slot>
        <div class="slider-label" v-if="label">
          <slot name="label">
            <span>{{ label }}</span>
          </slot>
        </div>
      </div>
      <div class="min-max-btn plus slider-btn">
        <slot name="maxBtn">
          <div
            class="btn-bg"
            :class="{
              'btn-bg-off': disabledMinMaxBtn,
              'btn-disabled': disabledMax,
            }"
            v-if="showMinMaxBtn"
          >
            <img class="max-value" :src="PLUS_BTN_IMG" alt="" @click="clickAddBtn" />
          </div>
        </slot>
      </div>
    </div>

    <!-- 第2行：滑条 -->
    <div class="row-slider">
      <div class="slider-value">
        <van-slider
          v-model="sliderValue"
          :min="min"
          :max="max"
          :active-color="activeColor"
          :step="step"
          :bar-height="barHeight(barValue)"
          :disabled="disabledSlider"
          @change="change"
          @drag-start="dragStart"
          @drag-end="dragEnd"
        >
          <template #button>
            <div class="slider-bar-content">
              <img class="slider-bar" :src="sliderBarImg || BAR_GREEN" alt="" @click="clickSliderBtn" />
            </div>
          </template>
        </van-slider>
      </div>
    </div>

    <!-- 第3行：范围 -->
    <div class="row-footer">
      <slot name="footer">
        <div class="flex-spacebetween-center" v-if="showFooterBar && max">
          <div class="value-info">
            <span>{{ min }}</span>
            <span>{{ suffix }}</span>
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
import { getRealPixil } from '@/utils/style-tools';
import MINUS_BTN_IMG from '@/assets/images/common/minus-active.png';
import PLUS_BTN_IMG from '@/assets/images/common/plus-active.png';
import BAR_GREEN from '@/assets/images/common/slider-bar-w.png';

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
  label: {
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
  disabledMinMaxBtn: {
    type: Boolean,
    default: false,
  },
  barValue: {
    type: Number,
    default: 4,
  },
  activeColor: {
    type: String,
    default: '#17DCE0',
  },
  sliderBarImg: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['clickSubtractBtn', 'clickAddBtn', 'updateValue', 'change']);
const barHeight = (heightValue) => {
  const height = getRealPixil(heightValue);
  return `${height}px`;
};

const sliderValue = computed({
  get() {
    if (props.value < props.min) {
      return props.min;
    } else if (props.value > props.max) {
      return props.max;
    }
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
</script>

<style lang="less" scoped>
.slider-new-container {
  color: #333333;
  font-family: @PingFangSC-Regular;

  // 第1行：减号、数值和label、加号
  .row-top {
    align-items: center;

    .min-max-btn {
      width: 44px;
      height: 44px;
      flex-shrink: 0;
    }

    .btn-bg {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 39px;
      height: 39px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.04);

      .min-value,
      .max-value {
        width: 30px;
        height: 30px;
      }
    }

    .btn-disabled {
      opacity: 40%;
    }

    .slider-display {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .display-value {
        font-family: @Oswald;
        font-size: 30px;
        // font-weight: 700;
        color: #1a1a1a;
        line-height: 35px;
        height: 35px;
        display: block;
        margin-left: 3px;
      }

      .display-suffix {
        font-size: 14px;
        color: rgba(26, 26, 26, 0.7);
        margin-left: 2px;
        line-height: 36px;
        font-weight: 400;
      }
    }

    .slider-label {
      font-size: 12px;
      color: #666666;
      height: 16px;
      line-height: normal;
      display: flex;
      align-items: center;
    }
  }

  // 第2行：滑条
  .row-slider {
    padding-top: 8px;

    .slider-value {
      display: flex;
      align-items: center;
      width: 100%;
      height: 28px;

      /deep/ .van-slider {
        background-color: #d9dee0;
        border-radius: 12px;
        height: 12px !important;
      }

      /deep/ .van-slider__bar {
        border-radius: 12px;
        // height: 12px !important;
        background-color: #17dce0 !important;
      }

      .slider-btn {
        width: 28px;
        height: 28px;
        background: #ffffff;
        border-radius: 50%;
        box-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.12);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;

        .slider-btn-line {
          width: 2px;
          height: 10px;
          background: #e0e0e0;
          border-radius: 1px;
        }
      }
    }
  }

  // 第3行：范围
  .row-footer {
    margin-top: 4px;
    font-size: 11px;
    color: #666666;
    line-height: 15px;
    height: 15px;
    align-items: center;

    .value-info {
      display: inline-block;
      text-align: center;
    }
  }

  .slider-bar-content {
    height: 35px;
    width: 40px;

    img {
      width: 100%;
      margin-top: 1px;
    }
  }
}

.slider-btn {
  display: flex;
  align-items: center;
}
</style>
